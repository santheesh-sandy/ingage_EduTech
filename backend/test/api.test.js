// End-to-end API tests against a temporary in-memory MongoDB:  npm test
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { connect } from '../src/config/database.js';
import { readConfig } from '../src/config/env.js';
import { createApp } from '../src/app.js';
import { createMailer } from '../src/services/mail.service.js';

let mongo, client, db, server, base, mailer;
const ORIGIN = 'http://localhost:5173';

before(async () => {
  mongo = await MongoMemoryServer.create();
  ({ client, db } = await connect(mongo.getUri(), 'ingage_test'));
  const config = readConfig({ JWT_SECRET: 'x'.repeat(40), ALLOWED_ORIGINS: ORIGIN, PUBLIC_API_URL: 'http://127.0.0.1:0' });
  mailer = createMailer(config, () => {});
  const { app } = createApp({ config, mailer, log: () => {} });
  server = app.listen(0);
  await new Promise((r) => server.once('listening', r));
  base = 'http://127.0.0.1:' + server.address().port;
  config.publicUrl = base;
});
after(async () => { server && server.close(); client && (await client.close()); mongo && (await mongo.stop()); });

async function call(path, { method = 'POST', body, token, headers = {}, raw } = {}) {
  const h = { Origin: ORIGIN, ...headers };
  if (token) h.Authorization = 'Bearer ' + token;
  if (body !== undefined && !raw) h['Content-Type'] = 'application/json';
  const r = await fetch(base + path, { method, headers: h, body: raw ? body : body === undefined ? undefined : JSON.stringify(body), redirect: 'manual' });
  const t = await r.text();
  let j = null; try { j = JSON.parse(t); } catch { j = t; }
  return { status: r.status, body: j, headers: r.headers };
}
const q = (table, b, token) => call('/rest/v1/' + table, { body: b, token });
const signup = (email, password = 'Passw0rd1', data = {}) => call('/auth/v1/signup', { body: { email, password, data } });

let alice, bob, admin;

test('sign up, duplicate refused, log in, refresh', async () => {
  const a = await signup('Alice@Example.test', 'Passw0rd1', { full_name: 'Alice', phone: '9876543210' });
  assert.equal(a.status, 200);
  assert.equal(a.body.user.email, 'alice@example.test');
  assert.ok(a.body.session.access_token.startsWith('eyJ'));
  alice = a.body.session;
  const dup = await signup('alice@example.test');
  assert.equal(dup.status, 400); assert.match(dup.body.message, /already registered/);
  const bad = await call('/auth/v1/token?grant_type=password', { body: { email: 'alice@example.test', password: 'wrongpass1' } });
  assert.equal(bad.status, 400);
  const ok = await call('/auth/v1/token?grant_type=password', { body: { email: 'alice@example.test', password: 'Passw0rd1' } });
  assert.equal(ok.status, 200);
  const rf = await call('/auth/v1/token?grant_type=refresh_token', { body: { refresh_token: ok.body.refresh_token } });
  assert.equal(rf.status, 200);
  const again = await call('/auth/v1/token?grant_type=refresh_token', { body: { refresh_token: ok.body.refresh_token } });
  assert.equal(again.status, 401, 'a refresh token works once');
  bob = (await signup('bob@example.test')).body.session;
  admin = (await signup('admin@example.test')).body.session;
  await db.collection('staff').insertOne({ _id: admin.user.id, role: 'admin', created_at: new Date() });
  const me = await call('/auth/v1/user', { method: 'GET', token: alice.access_token });
  assert.equal(me.body.email, 'alice@example.test');
});

test('profiles: made at sign-up, own row only, staff see all', async () => {
  const own = await q('profiles', { action: 'select', columns: 'id,full_name,phone', filters: [['id', 'eq', alice.user.id]], single: 'maybe' }, alice.access_token);
  assert.equal(own.body.data.full_name, 'Alice');
  const other = await q('profiles', { action: 'select', filters: [['id', 'eq', alice.user.id]] }, bob.access_token);
  assert.deepEqual(other.body.data, []);
  const up = await q('profiles', { action: 'upsert', values: { id: alice.user.id, email: 'alice@example.test', situation: 'college', goal: 'Job' } }, alice.access_token);
  assert.equal(up.status, 200);
  const hack = await q('profiles', { action: 'upsert', values: { id: alice.user.id, goal: 'x' } }, bob.access_token);
  assert.equal(hack.status, 403);
  const all = await q('profiles', { action: 'select', columns: 'id,email' }, admin.access_token);
  assert.equal(all.body.data.length, 3);
  const anon = await q('profiles', { action: 'select' });
  assert.deepEqual(anon.body.data, []);
});

test('learner_state: enrolments saved per learner', async () => {
  const s = await q('learner_state', { action: 'upsert', values: { user_id: alice.user.id, enrollments: { 1: { txn: 'T1', done: [] } }, lms: {}, updated_at: new Date().toISOString() } }, alice.access_token);
  assert.equal(s.status, 200);
  const s2 = await q('learner_state', { action: 'upsert', values: { user_id: alice.user.id, enrollments: { 1: { txn: 'T1', done: ['a'] }, 2: {} }, lms: { x: 1 } } }, alice.access_token);
  assert.equal(s2.status, 200);
  const r = await q('learner_state', { action: 'select', columns: 'enrollments,lms', filters: [['user_id', 'eq', alice.user.id]], single: 'maybe' }, alice.access_token);
  assert.deepEqual(Object.keys(r.body.data.enrollments), ['1', '2']);
  const b = await q('learner_state', { action: 'select', filters: [['user_id', 'eq', alice.user.id]], single: 'maybe' }, bob.access_token);
  assert.equal(b.body.data, null);
});

test('doubts: learners ask, staff answer and delete', async () => {
  const ins = await q('doubts', { action: 'insert', values: [{ user_id: alice.user.id, question: 'What is VLAN?', course: 'Network', source: 'chat' }] }, alice.access_token);
  assert.equal(ins.status, 200);
  const mine = await q('doubts', { action: 'select', columns: 'id,question,answer', filters: [['user_id', 'eq', alice.user.id]], order: [['created_at', false]], limit: 100 }, alice.access_token);
  assert.equal(mine.body.data.length, 1);
  const id = mine.body.data[0].id;
  assert.equal(typeof id, 'number');
  const no = await q('doubts', { action: 'update', values: { answer: 'x' }, filters: [['id', 'eq', id]] }, alice.access_token);
  assert.equal(no.status, 403);
  const yes = await q('doubts', { action: 'update', values: { answer: 'A virtual LAN', answered_at: new Date().toISOString(), answered_by: admin.user.id }, filters: [['id', 'eq', id]] }, admin.access_token);
  assert.equal(yes.status, 200);
  const del = await q('doubts', { action: 'delete', filters: [['id', 'in', [id]]], returning: true, columns: 'id' }, admin.access_token);
  assert.deepEqual(del.body.data, [{ id }]);
});

test('site_courses: everyone reads, only staff write', async () => {
  const no = await q('site_courses', { action: 'upsert', values: [{ id: 7, data: { t: 'X' } }] }, alice.access_token);
  assert.equal(no.status, 403);
  const yes = await q('site_courses', { action: 'upsert', values: [{ id: 7, data: { t: 'Robotics' }, deleted: false }] }, admin.access_token);
  assert.equal(yes.status, 200);
  const pub = await call('/rest/v1/site_courses?select=id,data,deleted&order=id', { method: 'GET' });
  assert.deepEqual(pub.body, [{ id: 7, data: { t: 'Robotics' }, deleted: false }]);
});

test('payment_requests: UTR once, one pending per course, staff decide', async () => {
  const v = { email: 'alice@example.test', course: 3, course_title: 'IoT', amount: 4999, utr: '123456789012', bill: { n: 'Alice' } };
  assert.equal((await q('payment_requests', { action: 'insert', values: v }, alice.access_token)).status, 200);
  const dupUtr = await q('payment_requests', { action: 'insert', values: { ...v, course: 4 } }, alice.access_token);
  assert.equal(dupUtr.status, 409);
  const badUtr = await q('payment_requests', { action: 'insert', values: { ...v, utr: '12' } }, alice.access_token);
  assert.equal(badUtr.status, 400);
  const selfApprove = await q('payment_requests', { action: 'insert', values: { ...v, utr: '999999999999', status: 'approved' } }, alice.access_token);
  assert.equal(selfApprove.status, 403);
  const list = await q('payment_requests', { action: 'select', columns: 'id,status', order: [['created_at', false]], limit: 1000 }, admin.access_token);
  assert.equal(list.body.data.length, 1);
  const dec = await q('payment_requests', { action: 'update', values: { status: 'approved', decided_at: new Date().toISOString(), decided_by: admin.user.id }, filters: [['id', 'eq', list.body.data[0].id]] }, admin.access_token);
  assert.equal(dec.status, 200);
  const bobs = await q('payment_requests', { action: 'select' }, bob.access_token);
  assert.deepEqual(bobs.body.data, []);
});

test('hub_records: public forms, programs, own student record, staff all', async () => {
  const form = await q('hub_records', { action: 'insert', values: { kind: 'registration', status: 'pending', data: { name: 'Bob', email: 'Bob@Example.test', course: 'Data Analytics', amount: 3000 } } });
  assert.equal(form.status, 200);
  const sneaky = await q('hub_records', { action: 'insert', values: { kind: 'student', status: 'active', data: { email: 'x@y.z' } } });
  assert.equal(sneaky.status, 403);
  const staffRows = await q('hub_records', { action: 'upsert', values: [
    { kind: 'course', status: 'active', deleted: false, data: { title: 'Data Analytics' } },
    { kind: 'student', status: 'active', deleted: false, data: { code: 'ING-000001', email: 'bob@example.test', courses: ['Data Analytics'] } },
  ] }, admin.access_token);
  assert.equal(staffRows.status, 200);
  const anon = await q('hub_records', { action: 'select', columns: 'kind,data' });
  assert.deepEqual(anon.body.data.map((r) => r.kind), ['course']);
  const mine = await q('hub_records', { action: 'select', columns: 'data', filters: [['kind', 'eq', 'student'], ['email', 'eq', 'bob@example.test']], limit: 1 }, bob.access_token);
  assert.equal(mine.body.data[0].data.code, 'ING-000001');
  const notMine = await q('hub_records', { action: 'select', filters: [['kind', 'eq', 'student']] }, alice.access_token);
  assert.deepEqual(notMine.body.data, []);
  const all = await q('hub_records', { action: 'select', columns: 'id,kind,status,email', order: [['created_at', false]], offset: 0, limit: 1000 }, admin.access_token);
  assert.equal(all.body.data.length, 3);
  const reg = all.body.data.find((r) => r.kind === 'registration');
  assert.equal(reg.email, 'bob@example.test', 'email worked out from data.email');
  // Admin verifies → invited; the student sets a password → hub_password_set
  await q('hub_records', { action: 'upsert', values: [{ id: reg.id, kind: 'registration', status: 'invited', deleted: false, data: { name: 'Bob', email: 'bob@example.test' } }] }, admin.access_token);
  const n = await call('/rest/v1/rpc/hub_password_set', { body: {}, token: bob.access_token });
  assert.equal(n.body.data, 1);
  const after = await q('hub_records', { action: 'select', columns: 'status', filters: [['id', 'eq', reg.id]], single: 'one' }, admin.access_token);
  assert.equal(after.body.data.status, 'password');
  const del = await q('hub_records', { action: 'delete', filters: [['id', 'in', [reg.id]]] }, alice.access_token);
  assert.equal(del.status, 403);
});

test('rpc: is_staff, hub_accounts (staff only)', async () => {
  assert.equal((await call('/rest/v1/rpc/is_staff', { body: {}, token: admin.access_token })).body.data, true);
  assert.equal((await call('/rest/v1/rpc/is_staff', { body: {}, token: alice.access_token })).body.data, false);
  assert.equal((await call('/rest/v1/rpc/hub_accounts', { body: {}, token: alice.access_token })).status, 403);
  const acc = await call('/rest/v1/rpc/hub_accounts', { body: {}, token: admin.access_token });
  assert.equal(acc.body.data.length, 3);
  assert.ok(!('password_hash' in acc.body.data[0]));
  assert.equal(acc.body.data.find((u) => u.email === 'admin@example.test').staff_role, 'admin');
});

test('storage: resumes, receipts, course media rules and signed links', async () => {
  const pdf = Buffer.from('%PDF-1.4 test');
  const up = (bucket, path, token, type = 'application/pdf', upsert = false) => call(`/storage/v1/object/${bucket}/${path}`, { body: pdf, raw: true, token, headers: { 'Content-Type': type, 'x-upsert': String(upsert) } });
  assert.equal((await up('resumes', `${alice.user.id}/resume.pdf`, alice.access_token, 'application/pdf', true)).status, 200);
  assert.equal((await up('resumes', `${alice.user.id}/resume.pdf`, alice.access_token, 'application/pdf', true)).status, 200, 'replace own resume');
  assert.equal((await up('resumes', `${alice.user.id}/resume.pdf`, bob.access_token)).status, 403);
  assert.equal((await up('receipts', 'registration/r1.pdf')).status, 200, 'anyone uploads a receipt');
  assert.equal((await up('receipts', 'registration/r1.pdf')).status, 409, 'no overwrite');
  assert.equal((await up('receipts', 'other/r1.pdf')).status, 403);
  assert.equal((await up('receipts', 'registration/x.exe', null, 'application/x-msdownload')).status, 415);
  assert.equal((await up('course-media', 'c1/intro.pdf', alice.access_token)).status, 403);
  assert.equal((await up('course-media', 'c1/intro.pdf', admin.access_token)).status, 200);
  const sign = (bucket, path, token) => call(`/storage/v1/object/sign/${bucket}/${path}`, { body: { expiresIn: 600 }, token });
  assert.equal((await sign('receipts', 'registration/r1.pdf', alice.access_token)).status, 400, 'learners cannot open receipts');
  const s1 = await sign('receipts', 'registration/r1.pdf', admin.access_token);
  assert.equal(s1.status, 200);
  const file = await fetch(s1.body.signedUrl);
  assert.equal(file.status, 200); assert.equal(await file.text(), '%PDF-1.4 test');
  assert.equal((await sign('course-media', 'c1/intro.pdf', alice.access_token)).status, 200, 'alice is enrolled in course 1');
  assert.equal((await sign('course-media', 'c1/intro.pdf', bob.access_token)).status, 400, 'bob is not');
  assert.equal((await sign('resumes', `${alice.user.id}/resume.pdf`, admin.access_token)).status, 200, 'staff read resumes');
  const part = await fetch(s1.body.signedUrl, { headers: { Range: 'bytes=0-3' } });
  assert.equal(part.status, 206); assert.equal(await part.text(), '%PDF');
});

test('email links: invite (new account), sign in once, set password; password reset', async () => {
  const inv = await call('/auth/v1/otp', { body: { email: 'new.student@example.test', create_user: true, data: { full_name: 'New Student' }, redirect_to: ORIGIN + '/set-password' } });
  assert.equal(inv.status, 200);
  const link = mailer.sent.at(-1).text.match(/https?:\/\/\S+/)[0];
  const v = await fetch(link, { redirect: 'manual' });
  assert.equal(v.status, 302);
  const loc = v.headers.get('location');
  assert.ok(loc.startsWith(ORIGIN + '/set-password#access_token='), loc);
  const p = new URLSearchParams(loc.split('#')[1]);
  assert.equal(p.get('type'), 'magiclink');
  const used = await fetch(link, { redirect: 'manual' });
  assert.match(used.headers.get('location'), /#error=access_denied/, 'a link works once');
  const pw = await call('/auth/v1/user', { method: 'PUT', body: { password: 'NewPass123' }, token: p.get('access_token') });
  assert.equal(pw.status, 200);
  assert.equal((await call('/auth/v1/token?grant_type=password', { body: { email: 'new.student@example.test', password: 'NewPass123' } })).status, 200);
  assert.equal((await call('/auth/v1/otp', { body: { email: 'nobody@example.test' } })).status, 400, 'no account made without create_user');
  const rec = await call('/auth/v1/recover', { body: { email: 'alice@example.test', redirect_to: 'https://evil.example/' } });
  assert.equal(rec.status, 200);
  const rl = mailer.sent.at(-1).text.match(/https?:\/\/\S+/)[0];
  const back = (await fetch(rl, { redirect: 'manual' })).headers.get('location');
  assert.ok(back.startsWith(ORIGIN), 'never redirects to a site that is not allowed: ' + back);
  assert.match(back, /type=recovery/);
});

test('settings, CORS and unknown tables', async () => {
  const s = await call('/auth/v1/settings', { method: 'GET' });
  assert.equal(s.body.external.email, true);
  assert.equal(s.headers.get('access-control-allow-origin'), ORIGIN);
  const evil = await fetch(base + '/auth/v1/settings', { headers: { Origin: 'https://evil.example' } });
  assert.equal(evil.headers.get('access-control-allow-origin'), null);
  assert.equal((await q('users', { action: 'select' }, admin.access_token)).status, 404, 'accounts are never readable as a table');
  assert.equal((await q('staff', { action: 'insert', values: { user_id: alice.user.id, role: 'admin' } }, alice.access_token)).status, 403);
});
