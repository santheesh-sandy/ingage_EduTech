// Mongoose models: one per MongoDB collection. Each document's _id is the record's id, so data moved from the old
// database keeps its ids. Schemas list the known fields; "strict: false" keeps extra fields the site stores (course
// data, learner dashboard data) without losing them.
import mongoose from 'mongoose';

const opts = (collection) => ({ collection, versionKey: false, strict: false, autoIndex: false, minimize: false });
const { Mixed } = mongoose.Schema.Types;

// ---------- accounts ----------
const userSchema = new mongoose.Schema({
  _id: String, // UUID
  email: { type: String, required: true, unique: true },
  password_hash: String,
  user_metadata: { type: Mixed, default: {} },
  app_metadata: { type: Mixed, default: {} },
  identities: { type: [Mixed], default: [] },
  created_at: Date, last_sign_in_at: Date, email_confirmed_at: Date,
}, opts('users'));

const refreshTokenSchema = new mongoose.Schema({
  hash: { type: String, unique: true }, user_id: String, created_at: Date,
  expires_at: { type: Date, expires: 0 },
}, opts('refresh_tokens'));

const emailTokenSchema = new mongoose.Schema({
  hash: { type: String, unique: true }, user_id: String, type: String, redirect_to: String,
  expires_at: { type: Date, expires: 0 },
}, opts('email_tokens'));

const staffSchema = new mongoose.Schema({ _id: String, role: { type: String, enum: ['admin', 'mentor'] }, created_at: Date }, opts('staff'));

// ---------- learners ----------
const profileSchema = new mongoose.Schema({
  _id: String, email: String, full_name: String, phone: String, situation: String, goal: String,
  hours_per_week: Number, education: String, resume_path: String, resume_name: String, resume_fields: Mixed, updated_at: Date,
}, opts('profiles'));

const learnerStateSchema = new mongoose.Schema({
  _id: String, // user id
  enrollments: { type: Mixed, default: {} }, // { "<course id>": { txn, inv, date, amt, pm, done: [...] } }
  lms: { type: Mixed, default: {} },
  updated_at: Date,
}, opts('learner_state'));

const doubtSchema = new mongoose.Schema({
  _id: Number, user_id: String, course: String, question: String, source: String,
  answer: String, answered_at: Date, answered_by: String, created_at: Date,
}, opts('doubts'));
doubtSchema.index({ user_id: 1, created_at: -1 });

// ---------- courses ----------
const siteCourseSchema = new mongoose.Schema({
  _id: Number, // course id (999999 = job listings)
  data: { type: Mixed, default: {} }, // the whole course: title, fee, modules, lessons (S3 links), quizzes, capstones
  deleted: { type: Boolean, default: false },
  builtin: Boolean, updated_at: Date, updated_by: String,
}, opts('site_courses'));

// ---------- payments ----------
const paymentRequestSchema = new mongoose.Schema({ // "Scan QR & pay": UTR checked by staff
  _id: String, user_id: String, email: String, course: Number, course_title: String, amount: Number,
  utr: { type: String, unique: true }, bill: Mixed, status: String, note: String,
  created_at: Date, decided_at: Date, decided_by: String,
}, opts('payment_requests'));
paymentRequestSchema.index({ user_id: 1, course: 1 }, { unique: true, partialFilterExpression: { status: 'pending' } });
paymentRequestSchema.index({ created_at: -1 });

const paymentSchema = new mongoose.Schema({ // CCAvenue online payments
  _id: String, // order id
  kind: { type: String, enum: ['course', 'registration', 'program'], default: 'course' },
  registration: Mixed, bill: Mixed, // the form's details (registration) / billing address (course)
  user_id: String, email: String, course: Number, course_title: String, amount: Number,
  status: { type: String, enum: ['initiated', 'paid', 'failed', 'cancelled'] },
  tracking_id: String, bank_ref: String, mode: String, message: String,
  created_at: Date, decided_at: Date,
}, opts('payments'));
paymentSchema.index({ user_id: 1, created_at: -1 });

// ---------- career hub ----------
const hubRecordSchema = new mongoose.Schema({
  _id: String, kind: String, status: String, deleted: { type: Boolean, default: false },
  email: String, data: { type: Mixed, default: {} }, created_at: Date, updated_at: Date,
}, opts('hub_records'));
hubRecordSchema.index({ kind: 1, created_at: -1 });
hubRecordSchema.index({ kind: 1, email: 1 });

// ---------- website forms (Contact, Apply, Careers, Internships, course / CoE enquiries, program registrations) ----------
const formSubmissionSchema = new mongoose.Schema({
  _id: String, type: String, subject: String, page: String,
  name: String, email: String, phone: String, fields: { type: Mixed, default: {} },
  attachment: Mixed, // { id, name, size, type } in GridFS bucket form-files
  status: { type: String, enum: ['new', 'contacted', 'closed', 'spam'], default: 'new' }, note: String,
  payment: Mixed, // program registrations: { order, amount, status }
  created_at: Date, updated_at: Date, updated_by: String,
}, opts('form_submissions'));
formSubmissionSchema.index({ type: 1, created_at: -1 });
formSubmissionSchema.index({ status: 1, created_at: -1 });
formSubmissionSchema.index({ email: 1 });

// ---------- server-only ----------
const rateSchema = new mongoose.Schema({ _id: String, n: Number, expires_at: { type: Date, expires: 0 } }, opts('rate'));
const counterSchema = new mongoose.Schema({ _id: String, n: Number }, opts('counters'));

const model = (name, schema) => mongoose.models[name] || mongoose.model(name, schema);
export const User = model('User', userSchema);
export const RefreshToken = model('RefreshToken', refreshTokenSchema);
export const EmailToken = model('EmailToken', emailTokenSchema);
export const Staff = model('Staff', staffSchema);
export const Profile = model('Profile', profileSchema);
export const LearnerState = model('LearnerState', learnerStateSchema);
export const Doubt = model('Doubt', doubtSchema);
export const SiteCourse = model('SiteCourse', siteCourseSchema);
export const PaymentRequest = model('PaymentRequest', paymentRequestSchema);
export const Payment = model('Payment', paymentSchema);
export const HubRecord = model('HubRecord', hubRecordSchema);
export const Rate = model('Rate', rateSchema);
export const Counter = model('Counter', counterSchema);
export const FormSubmission = model('FormSubmission', formSubmissionSchema);

export const ALL_MODELS = [User, RefreshToken, EmailToken, Staff, Profile, LearnerState, Doubt, SiteCourse, PaymentRequest, Payment, HubRecord, Rate, Counter, FormSubmission];

// the collections the site reads and writes through /rest/v1/<table>, with the id column name the site uses
export const TABLES = {
  profiles: { model: Profile, pk: 'id' },
  learner_state: { model: LearnerState, pk: 'user_id' },
  staff: { model: Staff, pk: 'user_id' },
  doubts: { model: Doubt, pk: 'id' },
  site_courses: { model: SiteCourse, pk: 'id' },
  payment_requests: { model: PaymentRequest, pk: 'id' },
  hub_records: { model: HubRecord, pk: 'id' },
};

// next number of a sequence (doubt ids)
export async function nextId(name) {
  const r = await Counter.findOneAndUpdate({ _id: name }, { $inc: { n: 1 } }, { upsert: true, new: true, lean: true });
  return (r && r.n) || 1;
}
