// Courses and their videos.
// Course content lives in MongoDB (collection site_courses: details, modules, lessons, quizzes, capstones).
// Lesson files are in Amazon S3. Learners never get an S3 address in the course data:
//   - enrolled learners and staff get links to this server, /api/media/<token>/<file>, which check the token
//     (course, learner, expiry) and then send the browser to the file on S3 (a signed S3 link when AWS keys are set);
//   - everyone else gets the course details, module and lesson titles and quizzes, with every file link empty.
import jwt from 'jsonwebtoken';
import { SiteCourse, LearnerState } from '../models/index.js';
import { ApiError } from '../utils/errors.js';

const MEDIA_KEYS = new Set(['url', 'ev', 'pdf', 'video', 'v', 'src']);
const isImage = (s) => s.startsWith('data:image/') || /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(s);

export function createCourseService({ config, s3 }) {
  // course ids this caller may watch: 'all' for staff, else the signed-in learner's enrolments
  async function watchable(ctx) {
    if (await ctx.isStaff()) return 'all';
    if (!ctx.uid) return new Set();
    const s = await LearnerState.findById(ctx.uid, { enrollments: 1 }).lean();
    return new Set(Object.keys((s && s.enrollments) || {}).map(String));
  }
  const canWatch = (can, id) => can === 'all' || (can && can.has(String(id)));

  // top S3 folders used by a course (a media token only opens files in these folders)
  function folders(node, out = new Set()) {
    if (typeof node === 'string') { const p = s3.parse(node); if (p) out.add(p.keyPath.split('/')[0]); }
    else if (Array.isArray(node)) node.forEach((x) => folders(x, out));
    else if (node && typeof node === 'object') Object.values(node).forEach((x) => folders(x, out));
    return out;
  }
  function mediaToken(courseId, uid, dirs) {
    return jwt.sign({ c: courseId, u: uid || null, p: [...dirs] }, config.jwtSecret, { algorithm: 'HS256', expiresIn: Math.round(config.mediaLinkHours * 3600) });
  }
  // S3 links → this server's media links (enrolled), or empty (not enrolled)
  function rewrite(node, token) {
    if (Array.isArray(node)) return node.map((x) => rewrite(x, token));
    if (!node || typeof node !== 'object') return node;
    const out = {};
    for (const [k, v] of Object.entries(node)) {
      if (typeof v === 'string') {
        const p = s3.parse(v);
        if (token) out[k] = p ? `${config.publicUrl}/api/media/${token}/${p.keyPath}` : v;
        else out[k] = (MEDIA_KEYS.has(k) && !isImage(v)) || p ? '' : v;
      } else out[k] = rewrite(v, token);
    }
    return out;
  }

  // one site_courses row ({ id, data, … }) as this caller may see it
  function viewRow(row, can, ctx) {
    if (!row || !row.data || typeof row.data !== 'object' || (!row.data.cur && !row.data.mediaBase)) return row;
    const data = { ...row.data };
    if (canWatch(can, row.id)) {
      const dirs = folders([data.cur, data.mediaBase]);
      if (!dirs.size) return row;
      const token = mediaToken(row.id, ctx.uid, dirs);
      if (data.cur) data.cur = rewrite(data.cur, token);
      if (data.mediaBase) { const p = s3.parse(data.mediaBase); data.mediaBase = p ? `${config.publicUrl}/api/media/${token}/${p.keyPath}` : data.mediaBase; }
    } else {
      if (data.cur) data.cur = rewrite(data.cur, null);
      if (data.mediaBase) data.mediaBase = '';
    }
    return { ...row, data };
  }
  async function viewRows(rows, ctx) {
    if (!rows || !rows.length) return rows;
    const can = await watchable(ctx);
    return rows.map((r) => viewRow(r, can, ctx));
  }

  // catalogue: every visible course, short form
  async function list() {
    const docs = await SiteCourse.find({ deleted: { $ne: true }, _id: { $ne: 999999 } }).sort({ _id: 1 }).lean();
    return docs.map(({ _id, data = {} }) => ({
      id: _id, title: data.t || null, category: data.d || null, hours: data.h ?? null, fee: data.f ?? null,
      summary: data.s || null, status: data.hid ? 'hidden' : data.soon ? 'coming_soon' : 'open',
      modules: Array.isArray(data.cur) ? data.cur.length : null,
      lessons: Array.isArray(data.cur) ? data.cur.reduce((n, m) => n + ((m && m.ls && m.ls.length) || 0), 0) : null,
    })).filter((c) => c.status !== 'hidden');
  }
  async function get(id, ctx) {
    const d = await SiteCourse.findOne({ _id: +id, deleted: { $ne: true } }).lean();
    if (!d) throw new ApiError(404, 'Course not found');
    const [row] = await viewRows([{ id: d._id, data: d.data, updated_at: d.updated_at }], ctx);
    return row;
  }

  // GET /api/media/<token>/<file>: where to send the browser (throws when the token or file is not allowed)
  async function openMedia(token, keyPath) {
    let p;
    try { p = jwt.verify(String(token || ''), config.jwtSecret, { algorithms: ['HS256'] }); } catch { throw new ApiError(403, 'This video link has expired. Reload the page.', 'media_expired'); }
    const parts = String(keyPath || '').split('/');
    // every part must be a real name: no empty, "." or ".." parts, also when encoded (%2e%2e), and valid encoding
    const ok = parts.length > 1 && parts.every((x) => { try { const d = decodeURIComponent(x.replace(/\+/g, ' ')); return d !== '' && d !== '.' && d !== '..' && !/[\\\0]/.test(d); } catch { return false; } });
    if (!ok || !Array.isArray(p.p) || !p.p.includes(parts[0])) throw new ApiError(403, 'Not allowed', 'media_forbidden');
    return s3.openUrl(keyPath);
  }

  // course data being saved (Admin): this server's media links back to the permanent S3 address
  const MEDIA_LINK = /https?:\/\/[^"\/\s]+\/api\/media\/[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\//g;
  function toStored(data) {
    if (!data || typeof data !== 'object') return data;
    const s = JSON.stringify(data);
    if (!s.includes('/api/media/')) return data;
    return JSON.parse(s.replace(MEDIA_LINK, `https://${config.aws.bucket}.s3.${config.aws.region}.amazonaws.com/`));
  }

  return { watchable, viewRows, list, get, openMedia, toStored };
}
