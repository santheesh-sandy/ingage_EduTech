// The site's data API (/rest/v1/<table>): select / insert / upsert / update / delete on one collection, with the
// access rules in policies.js applied to every request. Requests look like
//   { action, columns, filters: [[column, op, value]], order: [[column, ascending]], limit, offset, values, returning, single }
import { TABLES, nextId } from '../models/index.js';
import { POLICIES } from './policies.js';
import { ApiError } from '../utils/errors.js';

const DATE_COLS = new Set(['created_at', 'updated_at', 'answered_at', 'decided_at']);
const OPS = { eq: '$eq', neq: '$ne', gt: '$gt', gte: '$gte', lt: '$lt', lte: '$lte', in: '$in' };
const COL = /^[a-z_][a-z0-9_]*$/;

function toDoc(table, row) {
  const pk = TABLES[table].pk, d = {};
  for (const [k, v] of Object.entries(row)) {
    if (!COL.test(k)) throw new ApiError(400, `Unknown column ${k}`, 'PGRST204');
    d[k === pk ? '_id' : k] = DATE_COLS.has(k) && typeof v === 'string' && v ? new Date(v) : v;
  }
  return d;
}
export function toRow(table, doc, columns) {
  const pk = TABLES[table].pk, r = {};
  for (const [k, v] of Object.entries(doc)) r[k === '_id' ? pk : k] = v instanceof Date ? v.toISOString() : v;
  if (!columns || columns === '*') return r;
  const out = {};
  for (const c of columns.split(',').map((s) => s.trim()).filter(Boolean)) out[c] = r[c] === undefined ? null : r[c];
  return out;
}
function field(table, col) {
  if (!COL.test(String(col))) throw new ApiError(400, `Unknown column ${col}`, '42703');
  return col === TABLES[table].pk ? '_id' : col;
}
function filterOf(table, filters = []) {
  const and = [];
  for (const [col, op, val] of filters) {
    const f = field(table, col);
    if (op === 'is') { and.push({ [f]: val === null || val === 'null' ? null : val }); continue; }
    if (!OPS[op]) throw new ApiError(400, `Unsupported filter ${op}`, 'PGRST100');
    if (op === 'in' && !Array.isArray(val)) throw new ApiError(400, 'in() needs a list', 'PGRST100');
    const v = DATE_COLS.has(col) && typeof val === 'string' ? new Date(val) : val;
    and.push({ [f]: { [OPS[op]]: v } });
  }
  return and;
}
const all = (parts) => { const p = parts.filter((x) => x && Object.keys(x).length); return p.length ? { $and: p } : {}; };

export function createDataService({ courses }) {
  async function run(table, ctx, b = {}) {
    const T = TABLES[table], pol = POLICIES[table];
    if (!T || !pol) throw new ApiError(404, `Unknown table ${table}`, '42P01');
    const Model = T.model;
    const readF = await pol.read(ctx);
    const userF = filterOf(table, b.filters);
    const action = b.action || 'select';
    // course data saved by Admin: keep permanent S3 addresses, never the short-lived media links staff were given
    if (table === 'site_courses' && b.values) {
      const fix = (v) => (v && typeof v === 'object' && v.data ? { ...v, data: courses.toStored(v.data) } : v);
      b = { ...b, values: Array.isArray(b.values) ? b.values.map(fix) : fix(b.values) };
    }
    let rows = null;
    const fetchIds = async (ids) => (await Model.find({ _id: { $in: ids } }).lean()).map((d) => toRow(table, d, b.columns));

    if (action === 'select') {
      if (readF === null) rows = [];
      else {
        let q = Model.find(all([readF, ...userF]));
        if (Array.isArray(b.order) && b.order.length) q = q.sort(Object.fromEntries(b.order.map(([c, asc]) => [field(table, c), asc === false ? -1 : 1])));
        if (b.offset) q = q.skip(Math.max(0, +b.offset | 0));
        rows = (await q.limit(Math.min(+b.limit || 5000, 5000)).lean()).map((d) => toRow(table, d, b.columns));
      }
    } else if (action === 'insert' || action === 'upsert') {
      const list = Array.isArray(b.values) ? b.values : [b.values];
      if (!list.length || list.length > 1000) throw new ApiError(400, 'Send 1 to 1000 rows', 'PGRST100');
      const done = [];
      for (const v of list) {
        if (!v || typeof v !== 'object') throw new ApiError(400, 'Each row must be an object', 'PGRST100');
        let key = v[T.pk];
        if (key === undefined && (table === 'profiles' || table === 'learner_state')) key = ctx.uid;
        const existing = action === 'upsert' && key != null ? await Model.exists({ _id: key }) : null;
        if (existing) {
          // upsert onto an existing row = update of that row
          const cols = await pol.update(ctx);
          if (!cols) throw new ApiError(403, 'Not allowed to change this row', '42501');
          const wf = pol.writeFilter ? await pol.writeFilter(ctx) : {};
          if (readF === null || wf === null || !(await Model.exists(all([{ _id: key }, readF, wf])))) throw new ApiError(403, 'new row violates row-level security policy', '42501');
          const set = {};
          for (const [k, val] of Object.entries(v)) if (k !== T.pk && cols.includes(k)) set[k] = val;
          if (pol.check) pol.check(set);
          if (pol.derive) pol.derive(set);
          if (pol.touch || cols.includes('updated_at')) set.updated_at = set.updated_at || new Date().toISOString();
          await Model.updateOne({ _id: key }, { $set: toDoc(table, set) });
          done.push(key);
        } else {
          const row = await pol.insert(ctx, v);
          if (pol.derive) pol.derive(row);
          if (table === 'doubts' && row.id == null) row.id = await nextId('doubts');
          try { await Model.collection.insertOne(toDoc(table, row)); } catch (e) {
            if (e && e.code === 11000) throw new ApiError(409, 'duplicate key value violates unique constraint', '23505');
            throw e;
          }
          done.push(row[T.pk]);
        }
      }
      if (b.returning) rows = await fetchIds(done);
    } else if (action === 'update') {
      const cols = await pol.update(ctx);
      if (!cols) throw new ApiError(403, 'Not allowed to change these rows', '42501');
      const v = b.values || {};
      for (const k of Object.keys(v)) if (!cols.includes(k)) throw new ApiError(403, `Not allowed to change ${k}`, '42501');
      if (!userF.length) throw new ApiError(400, 'UPDATE requires a WHERE clause', '21000');
      const wf = pol.writeFilter ? await pol.writeFilter(ctx) : {};
      if (readF === null || wf === null) rows = [];
      else {
        const set = { ...v };
        if (pol.check) pol.check(set);
        if (pol.derive) pol.derive(set);
        if (pol.touch) set.updated_at = new Date().toISOString();
        const ids = (await Model.find(all([readF, wf, ...userF]), { _id: 1 }).lean()).map((d) => d._id);
        if (ids.length) await Model.updateMany({ _id: { $in: ids } }, { $set: toDoc(table, set) });
        if (b.returning) rows = await fetchIds(ids);
      }
    } else if (action === 'delete') {
      if (!(await pol.remove(ctx))) throw new ApiError(403, 'Not allowed to delete', '42501');
      if (!userF.length) throw new ApiError(400, 'DELETE requires a WHERE clause', '21000');
      const gone = readF === null ? [] : await Model.find(all([readF, ...userF])).lean();
      if (gone.length) await Model.deleteMany({ _id: { $in: gone.map((d) => d._id) } });
      if (b.returning) rows = gone.map((d) => toRow(table, d, b.columns));
    } else throw new ApiError(400, 'Unknown action', 'PGRST100');

    // course files: links only for enrolled learners and staff
    if (table === 'site_courses' && rows) rows = await courses.viewRows(rows, ctx);

    if (b.single && action === 'select') {
      if (rows.length > 1 || (b.single === 'one' && rows.length === 0)) throw new ApiError(406, 'JSON object requested, multiple (or no) rows returned', 'PGRST116');
      return rows[0] || null;
    }
    return rows;
  }

  // GET /rest/v1/site_courses?select=id,data,deleted: the course list every visitor loads
  async function courseRows(ctx, columns) {
    const docs = await TABLES.site_courses.model.find({}).sort({ _id: 1 }).lean();
    return courses.viewRows(docs.map((d) => toRow('site_courses', d, columns)), ctx);
  }

  return { run, courseRows };
}
