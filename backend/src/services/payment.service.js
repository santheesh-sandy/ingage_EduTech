// CCAvenue online payments (cards, UPI, net banking, wallets). Two kinds of order:
//   course        a signed-in learner buys a course in the portal; on success the course is added to their enrolments
//   registration  the Registration & payment form (no sign-in): on success a registration is saved for Admin to verify
// 1. createOrder: the fee is read from MongoDB (the course, or the program's price), never from the browser; the order is
//    saved as "initiated" and the request is encrypted with the CCAvenue working key. The browser then posts
//    { encRequest, access_code } to CCAvenue's payment page.
// 2. handleResponse: CCAvenue posts the encrypted result back (redirect_url / cancel_url). It is decrypted and checked
//    against the saved order (order id, amount, currency). Each order is settled once.
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { SiteCourse, Payment, LearnerState, HubRecord, FormSubmission } from '../models/index.js';
import { ApiError } from '../utils/errors.js';

// CCAvenue's encryption: AES-128-CBC, key = MD5(working key), fixed IV 0x00…0x0f, hex text
const IV = Buffer.from([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);
const keyOf = (workingKey) => createHash('md5').update(workingKey).digest();
export function encrypt(text, workingKey) {
  const c = createCipheriv('aes-128-cbc', keyOf(workingKey), IV);
  return Buffer.concat([c.update(text, 'utf8'), c.final()]).toString('hex');
}
export function decrypt(hex, workingKey) {
  const d = createDecipheriv('aes-128-cbc', keyOf(workingKey), IV);
  return Buffer.concat([d.update(Buffer.from(String(hex), 'hex')), d.final()]).toString('utf8');
}
export const CCAVENUE_URLS = {
  test: 'https://test.ccavenue.com/transaction/transaction.do?command=initiateTransaction',
  live: 'https://secure.ccavenue.com/transaction/transaction.do?command=initiateTransaction',
};

// built-in program prices (the same list the portal falls back to), used when the database has no programs yet
let BUILTIN = [];
try { BUILTIN = JSON.parse(readFileSync(new URL('../../data/programs.json', import.meta.url), 'utf8')); } catch { /* no file */ }
const clip = (v, n) => String(v == null ? '' : v).trim().slice(0, n);
const okMail = (e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e) && e.length <= 320;

// fee of a program or course chosen by name in the registration form: null = not sold online
async function feeByTitle(title) {
  const h = await HubRecord.findOne({ kind: 'course', status: 'active', deleted: false, 'data.title': title }).lean();
  const b = BUILTIN.find((p) => p.title === title);
  const price = h ? h.data.price : b ? b.price : undefined;
  if (price !== undefined) return price === '' || price == null || !(+price > 0) ? null : Math.round(+price);
  const c = await SiteCourse.findOne({ 'data.t': title, deleted: { $ne: true } }).lean();
  return c && +c.data.f > 0 && !c.data.soon && !c.data.hid ? Math.round(+c.data.f) : null;
}

export function createPaymentService({ config }) {
  const cc = config.ccavenue;
  const ready = () => !!(cc.merchantId && cc.accessCode && cc.workingKey);
  const returnUrl = () => config.publicUrl + '/api/payments/ccavenue/response';

  function status() {
    return { ccavenue: ready(), mode: cc.live ? 'live' : 'test', qr: true };
  }

  const newId = () => 'ING' + Date.now().toString(36).toUpperCase() + randomBytes(3).toString('hex').toUpperCase();
  function request(o, billing, params) {
    const p = {
      merchant_id: cc.merchantId, order_id: o._id, currency: 'INR', amount: o.amount.toFixed(2),
      redirect_url: returnUrl(), cancel_url: returnUrl(), language: 'EN',
      billing_name: clip(billing.name, 60), billing_email: clip(billing.email, 70), billing_tel: String(billing.phone || '').replace(/[^\d+]/g, '').slice(0, 15),
      billing_address: clip(billing.address, 150), billing_city: clip(billing.city, 30), billing_state: clip(billing.state, 30), billing_zip: clip(billing.zip, 15), billing_country: 'India',
      ...params,
    };
    const plain = Object.entries(p).map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
    return { orderId: o._id, amount: o.amount, url: CCAVENUE_URLS[cc.live ? 'live' : 'test'], encRequest: encrypt(plain, cc.workingKey), accessCode: cc.accessCode };
  }

  // Registration & payment form: { registration: { name, email, phone, college, course (title) } }
  async function createRegistrationOrder(ctx, r) {
    const reg = { name: clip(r.name, 120), email: clip(r.email, 320).toLowerCase(), phone: clip(r.phone, 20), college: clip(r.college, 200), course: clip(r.course, 200) };
    if (!reg.name || !okMail(reg.email) || !/^[+\d][\d\s-]{7,}$/.test(reg.phone) || !reg.college || !reg.course) throw new ApiError(400, 'Please fill in the name, email, phone, college and course.');
    const fee = await feeByTitle(reg.course);
    if (!fee) throw new ApiError(400, 'This course cannot be paid online. Please use the QR code.');
    const o = { _id: newId(), kind: 'registration', user_id: ctx.uid || null, email: reg.email, course: null, course_title: reg.course, amount: fee, registration: reg, status: 'initiated', created_at: new Date() };
    await Payment.create(o);
    return request(o, { ...reg, address: r.address }, { merchant_param1: 'registration', merchant_param3: reg.college.slice(0, 100) });
  }

  // website program registration (₹PROGRAM_FEE): the order is made with the form; the learner opens payUrl,
  // a page on this server that sends them on to CCAvenue (a form post the website's own page could not make)
  async function createProgramOrder(r) {
    const reg = { name: clip(r.name, 120), email: clip(r.email, 320).toLowerCase(), phone: clip(r.phone, 20), college: clip(r.college, 200), course: clip(r.program, 200), submission: r.submission };
    const o = { _id: newId(), kind: 'program', user_id: null, email: reg.email, course: null, course_title: reg.course, amount: config.programFee, registration: reg, status: 'initiated', created_at: new Date() };
    await Payment.create(o);
    return { orderId: o._id, amount: o.amount, payUrl: config.publicUrl + '/api/payments/ccavenue/pay/' + o._id };
  }

  // HTML page that posts the order to CCAvenue (orders still unpaid and under 2 hours old)
  async function payPage(orderId) {
    if (!ready()) throw new ApiError(503, 'Online payment is not set up yet.', 'payments_off');
    const o = await Payment.findById(String(orderId)).lean();
    if (!o || o.kind !== 'program') throw new ApiError(404, 'Order not found', 'not_found');
    if (o.status !== 'initiated' || Date.now() - new Date(o.created_at) > 2 * 3600e3) throw new ApiError(410, 'This payment link has expired. Please register again.', 'expired');
    const r = request(o, o.registration || {}, { merchant_param1: 'program', merchant_param3: String((o.registration || {}).college || '').slice(0, 100) });
    const esc = (v) => String(v).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Secure payment</title></head>'
      + '<body style="font-family:system-ui,sans-serif;text-align:center;padding:48px 16px"><p>Taking you to CCAvenue secure payment for ₹' + esc(o.amount) + '…</p>'
      + '<form id="f" method="post" action="' + esc(r.url) + '"><input type="hidden" name="encRequest" value="' + esc(r.encRequest) + '"><input type="hidden" name="access_code" value="' + esc(r.accessCode) + '">'
      + '<noscript><button type="submit">Continue to payment</button></noscript></form><script>document.getElementById("f").submit()</script></body></html>';
  }

  async function createOrder(ctx, body = {}) {
    if (!ready()) throw new ApiError(503, 'Online payment is not set up yet. Please use Scan QR & pay.', 'payments_off');
    if (body.registration && typeof body.registration === 'object') return createRegistrationOrder(ctx, body.registration);
    const { course, billing = {} } = body;
    if (!ctx.uid) throw new ApiError(401, 'Please log in to pay', 'no_session');
    const id = Number(course);
    const row = Number.isInteger(id) && id > 0 ? await SiteCourse.findOne({ _id: id, deleted: { $ne: true } }).lean() : null;
    const d = (row && row.data) || {};
    const list = Math.round(Number(d.f));
    if (!list || list <= 0 || d.soon || d.hid) throw new ApiError(400, 'This course cannot be bought online yet.');
    // a discount code, as in the portal's checkout: fee = list price less the discount, never below the minimum fee
    const code = String(body.coupon || '').trim().toUpperCase();
    if (code && !config.coupons[code]) throw new ApiError(400, 'Invalid coupon code.');
    const fee = Math.max(Math.min(config.minFee, list), Math.floor((list * (100 - (config.coupons[code] || 0))) / 100));
    const already = await LearnerState.exists({ _id: ctx.uid, ['enrollments.' + id]: { $exists: true } });
    if (already) throw new ApiError(409, 'You are already enrolled in this course.', 'already_enrolled');
    const o = { _id: newId(), kind: 'course', user_id: ctx.uid, email: ctx.email, course: id, course_title: d.t || '', amount: fee, list_price: list, coupon: code || null, bill: billing && typeof billing === 'object' ? JSON.parse(JSON.stringify(billing).slice(0, 4000)) : {}, status: 'initiated', created_at: new Date() };
    await Payment.create(o);
    return request(o, { ...billing, email: ctx.email }, { merchant_param1: String(id), merchant_param2: ctx.uid });
  }

  // returns the site address to send the learner to
  async function handleResponse({ encResp }) {
    const site = config.siteUrl;
    let f;
    try { f = Object.fromEntries(new URLSearchParams(decrypt(encResp || '', cc.workingKey))); } catch { return site + '/payment-failed?status=failed'; }
    const o = await Payment.findById(f.order_id).lean();
    if (!o) return site + '/payment-failed?status=failed';
    const ok = f.order_status === 'Success' && Number(f.amount) === o.amount && f.currency === 'INR';
    const st = ok ? 'paid' : f.order_status === 'Aborted' ? 'cancelled' : 'failed';
    // settle once: only an order still "initiated" changes (a repeated post cannot pay twice or undo a payment)
    const won = await Payment.findOneAndUpdate({ _id: o._id, status: 'initiated' },
      { $set: { status: st, tracking_id: f.tracking_id || null, bank_ref: f.bank_ref_no || null, mode: f.payment_mode || null, message: f.status_message || f.failure_message || null, decided_at: new Date() } },
      { new: true, lean: true });
    if (won && o.kind === 'program') {
      await FormSubmission.updateOne({ _id: (o.registration || {}).submission }, { $set: { 'payment.status': st, 'payment.tracking_id': f.tracking_id || null, 'payment.mode': f.payment_mode || null, updated_at: new Date() } });
    } else if (won && ok && o.kind === 'registration') {
      // a registration for Admin → Registrations, paid online (Admin verifies, then invites the student)
      const r = o.registration || {}, now = new Date();
      await HubRecord.collection.insertOne({ _id: randomUUID(), kind: 'registration', status: 'pending', deleted: false, email: r.email || null, created_at: now, updated_at: now,
        data: { ...r, amount: o.amount, payee: r.name, paid: now.toISOString().slice(0, 10), txn: f.tracking_id || o._id, utr: f.bank_ref_no || '', gateway: 'CCAvenue' + (cc.live ? '' : ' (test)'), test: !cc.live, method: f.payment_mode || '', order: o._id, source: 'Fee payment form' } });
    } else if (won && ok) {
      // same shape as an enrolment the portal makes itself (done = finished lesson ids; date as shown on the invoice)
      const en = { txn: f.tracking_id, inv: o._id, date: new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' }), done: [], amt: o.amount, list: o.list_price, cp: o.coupon || '', pm: 'CCAvenue' + (f.payment_mode ? ' · ' + f.payment_mode : ''), t: o.course_title, bill: o.bill || {} };
      await LearnerState.updateOne({ _id: o.user_id }, { $set: { ['enrollments.' + o.course]: en, updated_at: new Date() } }, { upsert: true });
    }
    const paid = ok || o.status === 'paid';
    return site + (paid ? '/payment-success' : '/payment-failed') + '?order_id=' + encodeURIComponent(o._id) + (o.course ? '&course=' + o.course : '') + '&kind=' + (o.kind || 'course') + (paid ? '' : '&status=' + st);
  }

  async function getOrder(ctx, orderId) {
    if (!ctx.uid) throw new ApiError(401, 'Please log in', 'no_session');
    const o = await Payment.findById(String(orderId)).lean();
    if (!o || (o.user_id !== ctx.uid && !(await ctx.isStaff()))) throw new ApiError(404, 'Order not found');
    return { orderId: o._id, kind: o.kind || 'course', course: o.course, courseTitle: o.course_title, amount: o.amount, status: o.status, trackingId: o.tracking_id || null, mode: o.mode || null, createdAt: o.created_at };
  }

  async function listOrders(ctx, { status: st, limit = 200 } = {}) {
    if (!(await ctx.isStaff())) {
      if (!ctx.uid) throw new ApiError(401, 'Please log in', 'no_session');
      return Payment.find({ user_id: ctx.uid }).sort({ created_at: -1 }).limit(100).lean();
    }
    return Payment.find(st ? { status: String(st) } : {}).sort({ created_at: -1 }).limit(Math.min(+limit || 200, 1000)).lean();
  }

  return { status, createOrder, createProgramOrder, payPage, handleResponse, getOrder, listOrders };
}
