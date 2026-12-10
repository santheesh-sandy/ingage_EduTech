// Website forms: Contact, Apply, Careers, Internships, course and Centre of Excellence enquiries, program registrations.
// Every submission is saved in MongoDB (form_submissions); an attached CV goes to GridFS bucket form-files (staff only).
// Staff get an email for each one (FORM_NOTIFY_EMAIL). A program registration can go on to a CCAvenue payment.
import { randomUUID, createHash } from 'node:crypto';
import { Readable } from 'node:stream';
import mongoose from 'mongoose';
import { bucket } from '../config/database.js';
import { FormSubmission, Rate } from '../models/index.js';
import { ApiError } from '../utils/errors.js';
import { okEmail } from '../utils/helpers.js';

export const FORM_TYPES = ['contact', 'apply', 'career', 'internship', 'course_enquiry', 'coe', 'program_registration', 'other'];
const STATUSES = ['new', 'contacted', 'closed', 'spam'];
// what the website's upload fields accept (CVs: PDF/DOC/DOCX; Contact also takes a picture)
const FILE_TYPES = { pdf: 'application/pdf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg' };
const MAX_FILE = 10 * 1024 * 1024;
const clip = (v, n) => String(v ?? '').trim().slice(0, n);
const pick = (fields, re) => { const k = Object.keys(fields).find((x) => re.test(x)); return k ? fields[k] : ''; };

function view(d, { full = false } = {}) {
  const o = {
    id: d._id, type: d.type, subject: d.subject, page: d.page || '', name: d.name || '', email: d.email || '', phone: d.phone || '',
    status: d.status, note: d.note || '', attachment: d.attachment ? { name: d.attachment.name, size: d.attachment.size, type: d.attachment.type } : null,
    payment: d.payment || null, createdAt: d.created_at, updatedAt: d.updated_at,
  };
  if (full) o.fields = d.fields || {};
  return o;
}

export function createFormService({ config, mailer, payments }) {
  // at most FORM_RATE_LIMIT (default 30) submissions per 10 minutes from one address: stops floods, while a college lab
  // where many students share one internet address can still register together
  async function limit(ip) {
    const key = 'form:' + createHash('sha256').update(String(ip || '?')).digest('hex').slice(0, 32);
    const doc = await Rate.findOneAndUpdate({ _id: key }, { $inc: { n: 1 }, $setOnInsert: { expires_at: new Date(Date.now() + 600e3) } }, { upsert: true, new: true, lean: true });
    if (doc.expires_at < new Date()) { await Rate.deleteOne({ _id: key }); return; }
    if (doc.n > config.formRateLimit) throw new ApiError(429, 'Too many submissions. Please try again in a few minutes.', 'rate_limited');
  }

  function clean(body) {
    const type = FORM_TYPES.includes(body.type) ? body.type : 'other';
    const src = body.fields && typeof body.fields === 'object' && !Array.isArray(body.fields) ? body.fields : null;
    if (!src) throw new ApiError(400, 'fields is required: { "Label": "value", … }', 'bad_request');
    const fields = {};
    for (const [k, v] of Object.entries(src).slice(0, 40)) {
      const key = clip(k, 100).replace(/[.$]/g, '_'), val = clip(typeof v === 'object' ? JSON.stringify(v) : v, 5000);
      if (key && val) fields[key] = val;
    }
    const email = clip(body.email || pick(fields, /e-?mail/i), 320).toLowerCase();
    const phone = clip(body.phone || pick(fields, /phone|mobile|whatsapp|contact no/i), 30);
    const name = clip(body.name || pick(fields, /^(full )?name$|your name|student name|contact person|^name/i), 120);
    if (email && !okEmail(email)) throw new ApiError(400, 'Please enter a valid email address.', 'bad_email');
    if (!email && !phone) throw new ApiError(400, 'Please give an email address or a phone number.', 'no_contact');
    if (!Object.keys(fields).length) throw new ApiError(400, 'The form is empty.', 'bad_request');
    return { type, fields, email, phone, name, subject: clip(body.subject, 200) || type, page: clip(body.page, 300) };
  }

  async function saveFile(id, f) {
    if (!f) return null;
    const name = clip(f.name, 150).replace(/[\\/\0]/g, '_');
    const ext = (name.split('.').pop() || '').toLowerCase();
    if (!FILE_TYPES[ext]) throw new ApiError(415, 'Please attach a PDF, DOC, DOCX, PNG or JPG file.', 'bad_file');
    const data = Buffer.from(String(f.data || '').replace(/^data:[^,]*,/, ''), 'base64');
    if (!data.length) throw new ApiError(400, 'The attached file is empty.', 'bad_file');
    if (data.length > MAX_FILE) throw new ApiError(413, 'The file must be under 10 MB.', 'file_too_large');
    const gb = bucket('form-files'), up = gb.openUploadStream(id + '/' + name, { contentType: FILE_TYPES[ext], metadata: { form: id } });
    await new Promise((ok, bad) => Readable.from(data).pipe(up).on('finish', ok).on('error', bad));
    return { id: String(up.id), name, size: data.length, type: FILE_TYPES[ext] };
  }

  function notify(d) {
    if (!config.formNotifyTo) return;
    const lines = Object.entries(d.fields).map(([k, v]) => `${k}: ${v}`);
    if (d.attachment) lines.push(`Attachment: ${d.attachment.name} (download it from the API: GET /api/forms/${d._id}/attachment)`);
    if (d.payment) lines.push(`Payment: ₹${d.payment.amount} by CCAvenue, order ${d.payment.order} (status ${d.payment.status})`);
    mailer.send({ to: config.formNotifyTo, replyTo: d.email || undefined, subject: `[Website] ${d.subject}`, text: lines.join('\n') + `\n\nPage: ${d.page || '-'}\nId: ${d._id}` })
      .catch((e) => console.error('form email failed:', e.message));
  }

  async function submit(ctx, body = {}, ip) {
    if (clip(body.company_website || body.honeypot, 200)) return { id: null, ok: true }; // bots fill the hidden field
    const c = clean(body);
    await limit(ip);
    const id = randomUUID(), now = new Date();
    const attachment = await saveFile(id, body.attachment);
    const d = { _id: id, ...c, attachment, status: 'new', created_at: now, updated_at: now, user_id: ctx.uid || null };
    let pay = null;
    // ₹499 program registration: start a CCAvenue payment when online payments are set up
    if (c.type === 'program_registration' && payments.status().ccavenue && config.programFee > 0) {
      pay = await payments.createProgramOrder({ submission: id, name: c.name, email: c.email, phone: c.phone, program: pick(c.fields, /^program$/i) || c.subject, college: pick(c.fields, /college|institution/i) });
      d.payment = { order: pay.orderId, amount: pay.amount, status: 'initiated' };
    }
    await FormSubmission.create(d);
    notify(d);
    return { id, ok: true, ...(pay ? { payment: { orderId: pay.orderId, amount: pay.amount, payUrl: pay.payUrl } } : {}) };
  }

  async function list(q = {}) {
    const f = {};
    if (FORM_TYPES.includes(q.type)) f.type = q.type;
    if (STATUSES.includes(q.status)) f.status = q.status;
    if (q.q) { const re = new RegExp(String(q.q).slice(0, 100).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'); f.$or = [{ name: re }, { email: re }, { phone: re }, { subject: re }]; }
    const lim = Math.min(Math.max(parseInt(q.limit, 10) || 50, 1), 200), skip = Math.max(parseInt(q.offset, 10) || 0, 0);
    const [rows, total] = await Promise.all([FormSubmission.find(f).sort({ created_at: -1 }).skip(skip).limit(lim).lean(), FormSubmission.countDocuments(f)]);
    return { data: rows.map((d) => view(d)), total, limit: lim, offset: skip };
  }

  async function get(id) {
    const d = await FormSubmission.findById(String(id)).lean();
    if (!d) throw new ApiError(404, 'Submission not found', 'not_found');
    return view(d, { full: true });
  }

  async function update(ctx, id, body = {}) {
    const set = { updated_at: new Date(), updated_by: ctx.uid };
    if (body.status !== undefined) { if (!STATUSES.includes(body.status)) throw new ApiError(400, 'status must be one of ' + STATUSES.join(', '), 'bad_status'); set.status = body.status; }
    if (body.note !== undefined) set.note = clip(body.note, 2000);
    const d = await FormSubmission.findByIdAndUpdate(String(id), { $set: set }, { new: true, lean: true });
    if (!d) throw new ApiError(404, 'Submission not found', 'not_found');
    return view(d, { full: true });
  }

  async function remove(id) {
    const d = await FormSubmission.findByIdAndDelete(String(id)).lean();
    if (!d) throw new ApiError(404, 'Submission not found', 'not_found');
    if (d.attachment) await bucket('form-files').delete(new mongoose.Types.ObjectId(d.attachment.id)).catch(() => {});
    return { ok: true };
  }

  async function openFile(id) {
    const d = await FormSubmission.findById(String(id)).lean();
    if (!d || !d.attachment) throw new ApiError(404, 'No attachment', 'not_found');
    const gb = bucket('form-files'), f = (await gb.find({ filename: d._id + '/' + d.attachment.name }).limit(1).toArray())[0];
    if (!f) throw new ApiError(404, 'No attachment', 'not_found');
    return { stream: gb.openDownloadStream(f._id), name: d.attachment.name, type: d.attachment.type, size: f.length };
  }

  async function stats() {
    const rows = await FormSubmission.aggregate([{ $group: { _id: { type: '$type', status: '$status' }, n: { $sum: 1 } } }]);
    const out = {};
    for (const r of rows) { (out[r._id.type] ||= { total: 0 }); out[r._id.type][r._id.status] = r.n; out[r._id.type].total += r.n; }
    return out;
  }

  return { submit, list, get, update, remove, openFile, stats };
}
