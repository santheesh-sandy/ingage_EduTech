// Export every course (details, modules, lessons with their S3 links, quizzes, capstones) from the portal's
// built-in course files to ../backend/data/courses.json, which `npm run seed` (in ../backend/) loads into MongoDB.
//   node scripts/export-courses.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadSite } from '../tests/helpers.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, '..', 'backend', 'data', 'courses.json');
const site = await loadSite(), w = site.w, close = () => site.close();
try {
  const C = w.eval('typeof C !== "undefined" ? C : null');
  if (!Array.isArray(C)) throw new Error('Course list (C) not found in the portal');
  const caps = w.CAPS || {};
  const rows = C.map((c) => {
    const data = JSON.parse(JSON.stringify(c));
    delete data.i;
    if (caps[c.i]) data.caps = JSON.parse(JSON.stringify(caps[c.i]));
    if (c.i === 1 && w.DRIVE_MEDIA && w.DRIVE_MEDIA.s3) data.mediaBase = w.DRIVE_MEDIA.s3;
    return { id: c.i, data };
  });
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(rows, null, 1));
  const lessons = rows.reduce((n, r) => n + (Array.isArray(r.data.cur) ? r.data.cur.reduce((k, m) => k + ((m.ls && m.ls.length) || 0), 0) : 0), 0);
  const s3 = (JSON.stringify(rows).match(/amazonaws\.com/g) || []).length;
  console.log(`Wrote ${rows.length} courses, ${lessons} lessons, ${s3} S3 links → ${out}`);
} finally { close && close(); }
