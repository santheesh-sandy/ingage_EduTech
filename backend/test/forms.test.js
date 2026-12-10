// Website forms API (/api/forms) and program registration payments, against a temporary in-memory MongoDB:  npm test
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { connect } from '../src/config/database.js';
import { readConfig } from '../src/config/env.js';
import { createApp } from '../src/app.js';
import { createMailer } from '../src/services/mail.service.js';
import { encrypt } from '../src/services/payment.service.js';
import { Staff, Rate } from '../src/models/index.js';

const ORIGIN = 'http://localhost:5173';
const WK = 'ABCDEF0123456789ABCDEF0123456789';
let mongo, client, server, base, config, mailer, staff, learner;

before(async () => {
  mongo = await MongoMemoryServer.create();
  ({ client } = await connect(mongo.getUri(), 'ingage_forms'));
  config = readConfig({
    JWT_SECRET: 'z'.repeat(40), ALLOWED_ORIGINS: ORIGIN, PUBLIC_API_URL: 'http://127.0.0.1:0', SITE_URL: 'https://site.test', FORM_NOTIFY_EMAIL: 'team@example.test',
    CCAVENUE_MERCHANT_ID: '123456', CCAVENUE_ACCESS_CODE: 'AVTEST00AA00AA', CCAVENUE_WORKING_KEY: WK, FORM_RATE_LIMIT: '8',
  });
  mailer = createMailer(config, () => {});
  const { app } = createApp({ config, mailer, log: () => {} });
  server = app.listen(0);
  await new Promise((r) => server.once('listening', r));
  base = 'http://127.0.0.1:' + server.address().port;
  config.publicUrl = base;
});
after(async () => { server && server.close(); client && (await client.close()); mongo && (await mongo.stop()); });

async function call(path, { method = 'POST', body, token, form, raw = false } = {}) {
  const h = { Origin: ORIGIN };
  if (token) h.Authorization = 'Bearer ' + token;
  let b;
  if (form) { h['Content-Type'] = 'application/x-www-form-urlencoded'; b = new URLSearchParams(form).toString(); }
  else if (body !== undefined) { h['Content-Type'] = 'application/json'; b = JSON.stringify(body); }
  const r = await fetch(base + path, { method, headers: h, body: b, redirect: 'manual' });
  if (raw) return { status: r.status, headers: r.headers, buf: Buffer.from(await r.arrayBuffer()) };
  const t = await r.text();
  let j; try { j = JSON.parse(t); } catch { j = t; }
  return { status: r.status, body: j, headers: r.headers };
}
const signup = async (email) => (await call('/auth/v1/signup', { body: { email, password: 'Passw0rd1' } })).body.session;

test('contact form: anyone submits; staff are emailed; it is saved', async () => {
  staff = await signup('admin@example.test');
  learner = await signup('someone@example.test');
  await Staff.create({ _id: staff.user.id, role: 'admin', created_at: new Date() });
  const r = await call('/api/forms', { body: { type: 'contact', subject: 'Contact – Asha', page: '/contact-us', fields: { 'Full name': 'Asha K', Email: 'asha@example.test', Phone: '9876543210', Message: 'Need details on PCB course' } } });
  assert.equal(r.status, 201);
  assert.ok(r.body.id);
  const mail = mailer.sent.at(-1);
  assert.equal(mail.to, 'team@example.test');
  assert.equal(mail.replyTo, 'asha@example.test');
  assert.match(mail.text, /PCB course/);
});

test('forms: bad input is refused with a clear message', async () => {
  assert.equal((await call('/api/forms', { body: { type: 'contact' } })).status, 400, 'no fields');
  assert.equal((await call('/api/forms', { body: { type: 'contact', fields: { Message: 'hi' } } })).status, 400, 'no email or phone');
  const bad = await call('/api/forms', { body: { type: 'contact', fields: { Email: 'not-an-email', Message: 'x' } } });
  assert.equal(bad.status, 400); assert.match(bad.body.message, /valid email/);
  const file = await call('/api/forms', { body: { type: 'apply', fields: { Email: 'a@example.test' }, attachment: { name: 'cv.exe', data: 'TVo=' } } });
  assert.equal(file.status, 415);
  const pic = await call('/api/forms', { body: { type: 'contact', fields: { Email: 'pic@example.test', Message: 'see picture' }, attachment: { name: 'Screen shot.JPG', data: Buffer.from([0xff, 0xd8, 0xff]).toString('base64') } } });
  assert.equal(pic.status, 201, 'Contact accepts a picture, as the website allows');
  // a bot that fills the hidden field gets "ok" and nothing is stored
  const bot = await call('/api/forms', { body: { type: 'contact', company_website: 'spam.biz', fields: { Email: 'bot@example.test' } } });
  assert.equal(bot.status, 201); assert.equal(bot.body.id, null);
});

test('apply form with a CV: staff can list, open, download, update; others cannot', async () => {
  const pdf = Buffer.from('%PDF-1.4\n% test cv\n');
  const r = await call('/api/forms', { body: { type: 'apply', subject: 'Application – Ravi', fields: { Name: 'Ravi', Email: 'Ravi@Example.test', 'Position': 'Intern' }, attachment: { name: 'Ravi CV.pdf', data: pdf.toString('base64') } } });
  assert.equal(r.status, 201);
  for (const tok of [undefined, learner.access_token]) {
    assert.ok([401, 403].includes((await call('/api/forms', { method: 'GET', token: tok })).status), 'inbox is staff only');
    assert.ok([401, 403].includes((await call('/api/forms/' + r.body.id + '/attachment', { method: 'GET', token: tok })).status));
  }
  assert.equal((await call('/storage/v1/object/sign/form-files/' + r.body.id + '/Ravi%20CV.pdf', { body: { expiresIn: 60 }, token: learner.access_token })).status, 404, 'not reachable through the storage API');
  const list = await call('/api/forms?type=apply', { method: 'GET', token: staff.access_token });
  assert.equal(list.status, 200);
  assert.equal(list.body.total, 1);
  assert.equal(list.body.data[0].email, 'ravi@example.test');
  assert.equal(list.body.data[0].attachment.name, 'Ravi CV.pdf');
  const one = await call('/api/forms/' + r.body.id, { method: 'GET', token: staff.access_token });
  assert.equal(one.body.fields.Position, 'Intern');
  const dl = await call('/api/forms/' + r.body.id + '/attachment', { method: 'GET', token: staff.access_token, raw: true });
  assert.equal(dl.status, 200); assert.equal(dl.headers.get('content-type'), 'application/pdf'); assert.ok(dl.buf.equals(pdf));
  const up = await call('/api/forms/' + r.body.id, { method: 'PATCH', token: staff.access_token, body: { status: 'contacted', note: 'Called on Monday' } });
  assert.equal(up.status, 200); assert.equal(up.body.status, 'contacted');
  assert.equal((await call('/api/forms/' + r.body.id, { method: 'PATCH', token: staff.access_token, body: { status: 'weird' } })).status, 400);
  const stats = await call('/api/forms/stats', { method: 'GET', token: staff.access_token });
  assert.equal(stats.body.apply.contacted, 1);
  const search = await call('/api/forms?q=ravi', { method: 'GET', token: staff.access_token });
  assert.equal(search.body.total, 1);
  assert.equal((await call('/api/forms/' + r.body.id, { method: 'DELETE', token: staff.access_token })).status, 200);
  assert.equal((await call('/api/forms/' + r.body.id, { method: 'GET', token: staff.access_token })).status, 404);
});

test('program registration: saved, ₹499 CCAvenue order, pay page posts to CCAvenue, success marks it paid', async () => {
  const r = await call('/api/forms', { body: { type: 'program_registration', subject: 'Program Registration – Google Data Analytics Program – Meena', fields: { Program: 'Google Data Analytics Program', 'Full name': 'Meena', Email: 'meena@example.test', 'WhatsApp number': '9876501234', 'College / Institution': 'ABC College' } } });
  assert.equal(r.status, 201);
  assert.equal(r.body.payment.amount, 499);
  assert.match(r.body.payment.payUrl, /\/api\/payments\/ccavenue\/pay\/ING/);
  const page = await call(new URL(r.body.payment.payUrl).pathname, { method: 'GET' });
  assert.equal(page.status, 200);
  assert.match(page.body, /action="https:\/\/test\.ccavenue\.com/);
  assert.match(page.body, /name="encRequest" value="[0-9a-f]+"/);
  assert.match(page.headers.get('content-security-policy'), /form-action https:\/\/\*\.ccavenue\.com/);
  const enc = encrypt(new URLSearchParams({ order_id: r.body.payment.orderId, order_status: 'Success', amount: '499.00', currency: 'INR', tracking_id: '3130001', payment_mode: 'UPI' }).toString(), WK);
  const back = await call('/api/payments/ccavenue/response', { form: { encResp: enc } });
  assert.equal(back.status, 303);
  assert.match(back.headers.get('location'), /^https:\/\/site\.test\/payment-success\?order_id=ING\w+&kind=program$/);
  const one = await call('/api/forms/' + r.body.id, { method: 'GET', token: staff.access_token });
  assert.equal(one.body.payment.status, 'paid');
  assert.equal(one.body.payment.tracking_id, '3130001');
  assert.equal((await call(new URL(r.body.payment.payUrl).pathname, { method: 'GET' })).status, 410, 'a paid order cannot be paid again');
  assert.equal((await call('/api/payments/ccavenue/pay/NOPE', { method: 'GET' })).status, 404);
});

test('forms: one address cannot flood the inbox', async () => {
  await Rate.deleteMany({});
  let last;
  for (let i = 0; i < 9; i++) last = await call('/api/forms', { body: { type: 'contact', fields: { Email: `f${i}@example.test`, Message: 'x' } } });
  assert.equal(last.status, 429);
  await Rate.deleteMany({});
});

test('form types are listed for clients', async () => {
  const t = await call('/api/forms/types', { method: 'GET' });
  assert.ok(t.body.types.includes('program_registration'));
});
