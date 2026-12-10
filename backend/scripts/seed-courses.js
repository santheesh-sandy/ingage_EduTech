// Load the courses and programs (with their S3 lesson links) from data/courses.json into MongoDB (collection site_courses).
//   npm run seed             adds courses that are not in the database yet (Admin edits are kept)
//   npm run seed -- --force  overwrites every course with the file (Admin edits to those courses are lost)
// data/courses.json is made from the portal's course files with:  node scripts/export-courses.mjs  (in the portal folder)
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { randomUUID } from 'node:crypto';
import { SiteCourse, HubRecord } from '../src/models/index.js';

const DATA = join(dirname(fileURLToPath(import.meta.url)), '..', 'data');
const FILE = join(DATA, 'courses.json');

// InGage + Google programs (Career Hub → Programs), added only when the database has none yet
export async function seedPrograms({ quiet = false } = {}) {
  if (await HubRecord.exists({ kind: 'course' })) return 0;
  const list = JSON.parse(readFileSync(join(DATA, 'programs.json'), 'utf8'));
  const now = new Date();
  await HubRecord.collection.insertMany(list.map((data) => ({ _id: randomUUID(), kind: 'course', status: 'active', deleted: false, email: null, data, created_at: now, updated_at: now })));
  if (!quiet) console.log(`Programs: ${list.length} added.`);
  return list.length;
}

export async function seedCourses({ force = false, quiet = false, file = FILE } = {}) {
  const rows = JSON.parse(readFileSync(file, 'utf8'));
  let added = 0, replaced = 0;
  for (const r of rows) {
    const doc = { data: r.data, deleted: false, builtin: true, updated_at: new Date(), updated_by: null };
    if (force) {
      const x = await SiteCourse.collection.replaceOne({ _id: r.id }, doc, { upsert: true });
      if (x.upsertedCount) added++; else replaced++;
    } else {
      const x = await SiteCourse.collection.updateOne({ _id: r.id }, { $setOnInsert: doc }, { upsert: true });
      if (x.upsertedCount) added++;
    }
  }
  await seedPrograms({ quiet });
  if (!quiet) console.log(`Courses: ${added} added, ${replaced} replaced, ${rows.length - added - replaced} kept as they are.`);
  return { added, replaced, total: rows.length };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { loadDotEnv, readConfig } = await import('../src/config/env.js');
  const { connect } = await import('../src/config/database.js');
  loadDotEnv();
  const config = readConfig();
  const { client } = await connect(config.mongoUri, config.dbName);
  try { await seedCourses({ force: process.argv.includes('--force') }); } finally { await client.close(); }
}
