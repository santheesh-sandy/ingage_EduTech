// Courses with S3 videos (who gets links) and CCAvenue payments, against a temporary in-memory MongoDB:  npm test
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { connect } from '../src/config/database.js';
import { readConfig } from '../src/config/env.js';
import { createApp } from '../src/app.js';
import { createMailer } from '../src/services/mail.service.js';
import { encrypt, decrypt } from '../src/services/payment.service.js';
import { seedCourses } from '../scripts/seed-courses.js';
import { LearnerState, Staff, Payment } from '../src/models/index.js';

const ORIGIN = 'http://localhost:5173';
const WK = 'ABCDEF0123456789ABCDEF0123456789'; // test working key
let mongo, client, server, base, config;

before(async () => {
  mongo = await MongoMemoryServer.create();
  ({ client } = await connect(mongo.getUri(), 'ingage_test2'));
  config = readConfig({
    JWT_SECRET: 'y'.repeat(40), ALLOWED_ORIGINS: ORIGIN, PUBLIC_API_URL: 'http://127.0.0.1:0', SITE_URL: 'https://site.test',
    CCAVENUE_MERCHANT_ID: '123456', CCAVENUE_ACCESS_CODE: 'AVTEST00AA00AA', CCAVENUE_WORKING_KEY: WK,
    AWS_ACCESS_KEY_ID: 'AKIATESTTESTTESTTEST', AWS_SECRET_ACCESS_KEY: 'testsecret/testsecret/testsecret12345678', AWS_S3_BUCKET: 'ingage-lms', AWS_REGION: 'ap-south-1',
  });
  const { app } = createApp({ config, mailer: createMailer(config, () => {}), log: () => {} });
  server = app.listen(0);
  await new Promise((r) => server.once('listening', r));
  base = 'http://127.0.0.1:' + server.address().port;
  config.publicUrl = base;
  await seedCourses({ quiet: true });
});
after(async () => { server && server.close(); client && (await client.close()); mongo && (await mongo.stop()); });

async function call(path, { method = 'POST', body, token, form } = {}) {
  const h = { Origin: ORIGIN };
  if (token) h.Authorization = 'Bearer ' + token;
  let b;
  if (form) { h['Content-Type'] = 'application/x-www-form-urlencoded'; b = new URLSearchParams(form).toString(); }
  else if (body !== undefined) { h['Content-Type'] = 'application/json'; b = JSON.stringify(body); }
  const r = await fetch(base + path, { method, headers: h, body: b, redirect: 'manual' });
  const t = await r.text();
  let j; try { j = JSON.parse(t); } catch { j = t; }
  return { status: r.status, body: j, headers: r.headers };
}
const signup = async (email) => (await call('/auth/v1/signup', { body: { email, password: 'Passw0rd1' } })).body.session;
const s3Links = (x) => (JSON.stringify(x).match(/amazonaws\.com/g) || []).length;
const mediaLinks = (x) => JSON.stringify(x).match(/\/api\/media\/[^"]+/g) || [];

let learner, other, staff;

test('seed: every course is in MongoDB, seeding again keeps edits', async () => {
  const again = await seedCourses({ quiet: true });
  assert.equal(again.added, 0, 'second seed adds nothing');
  const list = await call('/api/courses', { method: 'GET' });
  assert.equal(list.status, 200);
  assert.ok(list.body.data.length >= 20);
  const pcb = list.body.data.find((c) => c.id === 2);
  assert.match(pcb.title, /PCB/); assert.ok(pcb.lessons > 10); assert.ok(pcb.fee > 0);
  learner = await signup('learner@example.test');
  other = await signup('other@example.test');
  staff = await signup('staff@example.test');
  await Staff.create({ _id: staff.user.id, role: 'admin', created_at: new Date() });
});

test('videos: no S3 link for visitors or learners not enrolled; titles and quizzes still shown', async () => {
  for (const tok of [undefined, other.access_token]) {
    const rows = await call('/rest/v1/site_courses?select=id,data,deleted', { method: 'GET', token: tok });
    assert.equal(rows.status, 200);
    assert.match(rows.headers.get('cache-control'), /no-store/, 'answer differs per learner: never cached');
    assert.equal(s3Links(rows.body), 0, 'no S3 address leaks');
    assert.equal(mediaLinks(rows.body).length, 0);
    const pcb = rows.body.find((r) => r.id === 2);
    assert.ok(pcb.data.cur[0].ls[0].t, 'lesson title kept');
    assert.equal(pcb.data.cur[0].ls[0].url, '', 'lesson link empty');
    const one = await call('/api/courses/2', { method: 'GET', token: tok });
    assert.equal(s3Links(one.body), 0);
    // the POST data API hides them too
    const q = await call('/rest/v1/site_courses', { body: { action: 'select', columns: 'id,data', filters: [['id', 'eq', 1]] }, token: tok });
    assert.equal(q.body.data[0].data.mediaBase, '');
  }
});

test('videos: an enrolled learner gets server media links that open S3 through a signed link', async () => {
  await LearnerState.updateOne({ _id: learner.user.id }, { $set: { enrollments: { 2: { txn: 't', amt: 1 } } } }, { upsert: true });
  const rows = await call('/rest/v1/site_courses?select=id,data,deleted', { method: 'GET', token: learner.access_token });
  const pcb = rows.body.find((r) => r.id === 2), ev = rows.body.find((r) => r.id === 8);
  assert.equal(s3Links(pcb), 0, 'still no raw S3 address');
  const links = mediaLinks(pcb);
  assert.ok(links.length > 10, 'PCB lessons have media links');
  assert.equal(mediaLinks(ev).length, 0, 'not enrolled in EV: no links there');
  const video = links.find((l) => /Videos/.test(l));
  const open = await call(video, { method: 'GET' });
  assert.equal(open.status, 302);
  const to = new URL(open.headers.get('location'));
  assert.equal(to.host, 'ingage-lms.s3.ap-south-1.amazonaws.com');
  assert.ok(to.searchParams.get('X-Amz-Signature'), 'signed S3 link (AWS keys set)');
  assert.match(decodeURIComponent(to.pathname), /^\/PCB Design\/Videos\//, 'key decoded from the link');
  // the token only opens this course's folder, and an edited / bad token is refused
  const token = video.split('/')[3];
  assert.equal((await call(`/api/media/${token}/Cyber+Security/x.mp4`, { method: 'GET' })).status, 403);
  assert.equal((await call(`/api/media/${token}x/PCB+Design/x.mp4`, { method: 'GET' })).status, 403);
  assert.equal((await call(`/api/media/${token}/PCB+Design/../Cyber/x.mp4`, { method: 'GET' })).status, 403);
  assert.equal((await call(`/api/media/${token}/PCB+Design/%2e%2e/Cyber/x.mp4`, { method: 'GET' })).status, 403, 'encoded .. refused');
  assert.ok([400, 403].includes((await call(`/api/media/${token}/PCB+Design/%E0%A4%A/x.mp4`, { method: 'GET' })).status), 'bad encoding refused');
});

test('videos: staff get links for every course (Admin)', async () => {
  const rows = await call('/rest/v1/site_courses?select=id,data,deleted', { method: 'GET', token: staff.access_token });
  assert.ok(mediaLinks(rows.body.find((r) => r.id === 8)).length > 0);
  assert.match(rows.body.find((r) => r.id === 1).data.mediaBase, /\/api\/media\/.+\/IT\+Network\+System\+Administrator\/$/);
});

test('Admin saving a course keeps the permanent S3 addresses', async () => {
  const rows = await call('/rest/v1/site_courses?select=id,data,deleted', { method: 'GET', token: staff.access_token });
  const pcb = rows.body.find((r) => r.id === 2);
  pcb.data.t = 'PCB Design & Testing (edited)';
  const up = await call('/rest/v1/site_courses', { body: { action: 'upsert', values: { id: 2, data: pcb.data, deleted: false } }, token: staff.access_token });
  assert.equal(up.status, 200);
  const { SiteCourse } = await import('../src/models/index.js');
  const saved = await SiteCourse.findById(2).lean();
  assert.equal(saved.data.t, 'PCB Design & Testing (edited)');
  assert.equal(JSON.stringify(saved.data).includes('/api/media/'), false, 'no media links stored');
  assert.ok(s3Links(saved.data) > 10, 'S3 addresses kept');
});

test('CCAvenue: encryption matches the kit (AES-128-CBC, MD5 key, fixed IV)', () => {
  const enc = encrypt('order_id=1&amount=10.00', WK);
  assert.match(enc, /^[0-9a-f]+$/);
  assert.equal(decrypt(enc, WK), 'order_id=1&amount=10.00');
});

test('CCAvenue: order, then a paid response enrols the learner once', async () => {
  const cfg = await call('/api/payments/config', { method: 'GET' });
  assert.deepEqual(cfg.body, { ccavenue: true, mode: 'test', qr: true });
  assert.equal((await call('/api/payments/ccavenue/order', { body: { course: 8 } })).status, 401, 'log in first');
  assert.equal((await call('/api/payments/ccavenue/order', { body: { course: 2 }, token: learner.access_token })).status, 409, 'already enrolled');
  assert.equal((await call('/api/payments/ccavenue/order', { body: { course: 3 }, token: other.access_token })).status, 400, 'coming-soon / no fee');
  const o = await call('/api/payments/ccavenue/order', { body: { course: 8, amount: 1, billing: { name: 'Other', phone: '9876543210' } }, token: other.access_token });
  assert.equal(o.status, 200);
  assert.match(o.body.url, /^https:\/\/test\.ccavenue\.com\//);
  assert.equal(o.body.accessCode, 'AVTEST00AA00AA');
  const req = Object.fromEntries(new URLSearchParams(decrypt(o.body.encRequest, WK)));
  assert.equal(req.merchant_id, '123456'); assert.equal(req.order_id, o.body.orderId);
  assert.ok(+req.amount > 1, 'fee comes from the course, not the browser');
  assert.equal(req.redirect_url, base + '/api/payments/ccavenue/response');

  // discount codes: the same rule as the portal (list price less the discount, at least ₹499)
  assert.equal((await call('/api/payments/ccavenue/order', { body: { course: 9, coupon: 'NOPE' }, token: other.access_token })).status, 400);
  const oc = await call('/api/payments/ccavenue/order', { body: { course: 9, coupon: 'ingage10' }, token: other.access_token });
  const list9 = (await call('/api/courses', { method: 'GET' })).body.data.find((c) => c.id === 9).fee;
  assert.equal(oc.body.amount, Math.max(499, Math.floor((list9 * 90) / 100)));

  // a tampered amount is refused (marked failed, no enrolment)
  const o2 = await call('/api/payments/ccavenue/order', { body: { course: 9 }, token: other.access_token });
  const bad = encrypt(new URLSearchParams({ order_id: o2.body.orderId, order_status: 'Success', amount: '1.00', currency: 'INR' }).toString(), WK);
  const r2 = await call('/api/payments/ccavenue/response', { form: { encResp: bad } });
  assert.equal(r2.status, 303); assert.match(r2.headers.get('location'), /^https:\/\/site\.test\/payment-failed/);
  assert.equal((await Payment.findById(o2.body.orderId).lean()).status, 'failed');

  const paid = encrypt(new URLSearchParams({ order_id: o.body.orderId, order_status: 'Success', amount: req.amount, currency: 'INR', tracking_id: '1100000001', bank_ref_no: 'B1', payment_mode: 'UPI' }).toString(), WK);
  const r = await call('/api/payments/ccavenue/response', { form: { encResp: paid } });
  assert.equal(r.status, 303);
  assert.match(r.headers.get('location'), /^https:\/\/site\.test\/payment-success\?order_id=/);
  const st = await LearnerState.findById(other.user.id).lean();
  assert.equal(st.enrollments['8'].pm, 'CCAvenue · UPI');
  assert.deepEqual(st.enrollments['8'].done, [], 'no lessons finished yet (the portal needs the list)');
  assert.match(st.enrollments['8'].date, /^\d{1,2}\/\d{1,2}\/\d{4}$/); assert.equal(st.enrollments['8'].txn, '1100000001');
  assert.equal(st.enrollments['9'], undefined);
  // the same response posted again changes nothing
  const again = encrypt(new URLSearchParams({ order_id: o.body.orderId, order_status: 'Failure', amount: req.amount, currency: 'INR' }).toString(), WK);
  await call('/api/payments/ccavenue/response', { form: { encResp: again } });
  assert.equal((await Payment.findById(o.body.orderId).lean()).status, 'paid');
  // garbage is refused
  assert.match((await call('/api/payments/ccavenue/response', { form: { encResp: 'zz' } })).headers.get('location'), /payment-failed/);

  // the order: owner and staff only
  const mine = await call('/api/payments/' + o.body.orderId, { method: 'GET', token: other.access_token });
  assert.equal(mine.body.status, 'paid');
  assert.equal((await call('/api/payments/' + o.body.orderId, { method: 'GET', token: learner.access_token })).status, 404);
  const all = await call('/api/payments', { method: 'GET', token: staff.access_token });
  assert.equal(all.body.data.length, 3, 'course 8, coupon order, tampered order');
  // now enrolled: the EV videos come with links
  const rows = await call('/rest/v1/site_courses?select=id,data,deleted', { method: 'GET', token: other.access_token });
  assert.ok(mediaLinks(rows.body.find((x) => x.id === 8)).length > 0);
});

test('CCAvenue: Registration & payment form (no sign-in): price from the program, registration saved when paid', async () => {
  const bad = await call('/api/payments/ccavenue/order', { body: { registration: { name: 'Ravi', email: 'ravi@example.test', phone: '9876543210', college: 'ABC College', course: 'Google Data Analytics Program' } } });
  assert.equal(bad.status, 400, 'a free program is not paid online');
  const o = await call('/api/payments/ccavenue/order', { body: { registration: { name: 'Ravi', email: 'Ravi@Example.test', phone: '9876543210', college: 'ABC College', course: 'Google Generative AI Program' }, amount: 1 } });
  assert.equal(o.status, 200);
  const req = Object.fromEntries(new URLSearchParams(decrypt(o.body.encRequest, WK)));
  assert.equal(req.amount, '999.00', 'program price from the server');
  assert.equal(req.billing_email, 'ravi@example.test');
  const r = await call('/api/payments/ccavenue/response', { form: { encResp: encrypt(new URLSearchParams({ order_id: o.body.orderId, order_status: 'Success', amount: '999.00', currency: 'INR', tracking_id: '1100000009', bank_ref_no: 'UTR123', payment_mode: 'Net Banking' }).toString(), WK) } });
  assert.match(r.headers.get('location'), /payment-success\?order_id=ING.+&kind=registration/);
  const { HubRecord } = await import('../src/models/index.js');
  const reg = await HubRecord.findOne({ kind: 'registration', email: 'ravi@example.test' }).lean();
  assert.equal(reg.status, 'pending');
  assert.equal(reg.data.txn, '1100000009'); assert.equal(reg.data.gateway, 'CCAvenue (test)'); assert.equal(reg.data.course, 'Google Generative AI Program');
});

test('CCAvenue off: clear message, QR still offered', async () => {
  const off = readConfig({ JWT_SECRET: 'z'.repeat(40) });
  const { createPaymentService } = await import('../src/services/payment.service.js');
  const p = createPaymentService({ config: off });
  assert.deepEqual(p.status(), { ccavenue: false, mode: 'test', qr: true });
  await assert.rejects(p.createOrder({ uid: 'u' }, { course: 8 }), /Scan QR/);
});
