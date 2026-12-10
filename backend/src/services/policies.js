// Access rules per collection for the data API (/rest/v1/<table>): who may read, add, change and delete what.
//   read(ctx)          → a MongoDB filter added to every read / update / delete (null = no rows)
//   insert(ctx, row)   → fill defaults and check a new row (throw to refuse)
//   update(ctx)        → the columns that may be changed (null = not allowed)
//   remove(ctx)        → true when deleting is allowed (rows are still limited by read())
// ctx: { uid, email, role: 'anon' | 'authenticated', isStaff() }
import { randomUUID } from 'node:crypto';
import { ApiError } from '../utils/errors.js';

const NONE = null;
const own = (key) => (ctx) => (ctx.uid ? { [key]: ctx.uid } : NONE);
const deny = (m = 'Not allowed') => { throw new ApiError(403, m, '42501'); };
const str = (v, max, name, { required = false } = {}) => {
  if (v === undefined || v === null || v === '') { if (required) throw new ApiError(400, `${name} is required`, '23502'); return v ?? null; }
  if (typeof v !== 'string' || v.length > max) throw new ApiError(400, `${name} is too long`, '23514');
  return v;
};
const size = (v, max, name) => { if (JSON.stringify(v ?? null).length > max) throw new ApiError(400, `${name} is too large`, '23514'); return v; };
const now = () => new Date();

async function staffOrOwn(ctx, key) {
  if (await ctx.isStaff()) return {};
  return ctx.uid ? { [key]: ctx.uid } : NONE;
}
async function staffOnly(ctx) { return (await ctx.isStaff()) ? {} : NONE; }

export const POLICIES = {
  staff: {
    read: (ctx) => staffOrOwn(ctx, '_id'),
    insert: () => deny('Staff are added by the site owner (npm run make-admin).'),
    update: () => NONE,
    remove: () => false,
  },

  profiles: {
    read: (ctx) => staffOrOwn(ctx, '_id'),
    insert: (ctx, r) => {
      if (!ctx.uid || (r.id ?? ctx.uid) !== ctx.uid) deny();
      return clean(r, { id: ctx.uid }, ['email', 'full_name', 'phone', 'situation', 'goal', 'hours_per_week', 'education', 'resume_path', 'resume_name', 'resume_fields'], profileCheck);
    },
    update: (ctx) => (ctx.uid ? ['email', 'full_name', 'phone', 'situation', 'goal', 'hours_per_week', 'education', 'resume_path', 'resume_name', 'resume_fields', 'updated_at'] : NONE),
    writeFilter: own('_id'),
    check: profileCheck,
    remove: () => false,
  },

  learner_state: {
    read: (ctx) => staffOrOwn(ctx, '_id'),
    insert: (ctx, r) => {
      if (!ctx.uid || (r.user_id ?? ctx.uid) !== ctx.uid) deny();
      return clean(r, { user_id: ctx.uid, enrollments: {}, lms: {} }, ['enrollments', 'lms', 'updated_at'], stateCheck);
    },
    update: (ctx) => (ctx.uid ? ['enrollments', 'lms', 'updated_at'] : NONE),
    writeFilter: own('_id'),
    check: stateCheck,
    remove: () => false,
  },

  doubts: {
    read: (ctx) => staffOrOwn(ctx, 'user_id'),
    insert: (ctx, r) => {
      if (!ctx.uid || (r.user_id ?? ctx.uid) !== ctx.uid || r.answer || r.answered_by) deny();
      const row = clean(r, { user_id: ctx.uid, source: 'chat', created_at: now() }, ['course', 'question', 'source'], null);
      str(row.question, 2000, 'question', { required: true }); str(row.course, 120, 'course');
      if (!['chat', 'lms'].includes(row.source)) throw new ApiError(400, 'source must be chat or lms', '23514');
      return row;
    },
    update: async (ctx) => ((await ctx.isStaff()) ? ['answer', 'answered_at', 'answered_by'] : NONE),
    writeFilter: staffOnly,
    check: (r) => { str(r.answer, 4000, 'answer'); },
    remove: (ctx) => ctx.isStaff(),
  },

  site_courses: {
    read: () => ({}), // everyone, signed in or not
    insert: async (ctx, r) => {
      if (!(await ctx.isStaff())) deny();
      if (!Number.isInteger(+r.id) || +r.id <= 0) throw new ApiError(400, 'id must be a positive whole number', '23514');
      return clean(r, { id: +r.id, data: {}, deleted: false, updated_at: now(), updated_by: ctx.uid }, ['data', 'deleted'], (x) => size(x.data, 2e6, 'course'));
    },
    update: async (ctx) => ((await ctx.isStaff()) ? ['data', 'deleted', 'updated_at', 'updated_by'] : NONE),
    writeFilter: staffOnly,
    remove: (ctx) => ctx.isStaff(),
  },

  payment_requests: {
    read: (ctx) => staffOrOwn(ctx, 'user_id'),
    insert: (ctx, r) => {
      if (!ctx.uid || (r.user_id ?? ctx.uid) !== ctx.uid) deny();
      if ((r.status && r.status !== 'pending') || r.decided_at || r.decided_by || r.note) deny();
      const row = clean(r, { id: randomUUID(), user_id: ctx.uid, status: 'pending', bill: {}, created_at: now() }, ['email', 'course', 'course_title', 'amount', 'utr', 'bill'], null);
      str(row.email, 320, 'email', { required: true }); str(row.course_title, 200, 'course_title');
      if (!Number.isInteger(+row.course) || +row.course < 1 || +row.course > 10000) throw new ApiError(400, 'course is not valid', '23514');
      row.course = +row.course;
      if (!(+row.amount > 0 && +row.amount < 1e6)) throw new ApiError(400, 'amount is not valid', '23514');
      row.amount = Math.round(+row.amount * 100) / 100;
      if (!/^[0-9]{12}$/.test(String(row.utr))) throw new ApiError(400, 'UTR must be 12 digits', '23514');
      size(row.bill, 4000, 'bill');
      return row;
    },
    update: async (ctx) => ((await ctx.isStaff()) ? ['status', 'note', 'decided_at', 'decided_by'] : NONE),
    writeFilter: staffOnly,
    check: (r) => {
      if (r.status !== undefined && !['pending', 'approved', 'rejected'].includes(r.status)) throw new ApiError(400, 'status is not valid', '23514');
      str(r.note, 500, 'note');
    },
    remove: () => false,
  },

  hub_records: {
    read: async (ctx) => {
      if (await ctx.isStaff()) return {};
      const or = [{ kind: 'course', status: 'active', deleted: false }];
      if (ctx.uid && ctx.email) or.push({ kind: 'student', deleted: false, email: ctx.email });
      return { $or: or };
    },
    insert: async (ctx, r) => {
      const staff = await ctx.isStaff();
      if (!staff && !(['registration', 'college', 'readiness'].includes(r.kind) && (r.status ?? 'pending') === 'pending' && !r.deleted)) deny();
      return clean(r, { id: randomUUID(), status: 'pending', deleted: false, data: {}, created_at: now(), updated_at: now() }, ['kind', 'status', 'deleted', 'data', 'created_at'], hubCheck, true);
    },
    update: async (ctx) => ((await ctx.isStaff()) ? ['kind', 'status', 'deleted', 'data'] : NONE),
    writeFilter: staffOnly,
    check: hubCheck,
    touch: true, // updated_at = now on every change
    // the "email" column is worked out from data.email (a generated column in Postgres)
    derive: (row) => { if (row.data !== undefined) row.email = String((row.data && row.data.email) || '').trim().toLowerCase() || null; },
    remove: (ctx) => ctx.isStaff(),
  },
};

// keep only allowed columns, add defaults; the primary key may be given by the caller
function clean(r, defaults, cols, check, keepId = false) {
  const out = { ...defaults };
  for (const c of cols) if (r[c] !== undefined) out[c] = r[c];
  if (keepId && r.id != null) out.id = String(r.id);
  if (check) check(out);
  return out;
}

const SITUATIONS = ['school', 'college', 'graduate', 'working', 'career_break', 'other'];
function profileCheck(r) {
  str(r.full_name, 120, 'full_name'); str(r.phone, 20, 'phone'); str(r.goal, 300, 'goal'); str(r.education, 120, 'education');
  if (r.situation != null && !SITUATIONS.includes(r.situation)) throw new ApiError(400, 'situation is not valid', '23514');
  if (r.hours_per_week != null && !(Number.isInteger(+r.hours_per_week) && +r.hours_per_week >= 0 && +r.hours_per_week <= 80)) throw new ApiError(400, 'hours_per_week is not valid', '23514');
  if (r.resume_fields != null) size(r.resume_fields, 50000, 'resume');
}
function stateCheck(r) { size({ a: r.enrollments, b: r.lms }, 500000, 'learner_state'); }
const KINDS = ['registration', 'college', 'student', 'user', 'course', 'batch', 'readiness'];
function hubCheck(r) {
  if (r.kind !== undefined && !KINDS.includes(r.kind)) throw new ApiError(400, 'kind is not valid', '23514');
  if (r.status !== undefined && (typeof r.status !== 'string' || !r.status.length || r.status.length > 40)) throw new ApiError(400, 'status is not valid', '23514');
  if (r.data !== undefined && (typeof r.data !== 'object' || Array.isArray(r.data) || r.data === null)) throw new ApiError(400, 'data must be an object', '23514');
  if (r.data !== undefined) size(r.data, 32000, 'record');
}
