// Build supabase/setup-all.sql: every migration in order plus the admin staff row, to paste once into
// Supabase → SQL Editor. Every migration is safe to run again.   npm run setup-sql
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'supabase', 'migrations');
const ADMIN = 'santheeshthor@gmail.com';
const files = readdirSync(dir).filter((f) => f.endsWith('.sql')).sort();
let out = '-- ingage EduTech: the whole database setup in one file.\n' +
  '-- Supabase dashboard -> SQL Editor -> New query -> paste ALL of this -> Run. Safe to run again (every step checks first).\n' +
  '-- It creates the tables the site needs, including public.hub_records for the College registration, Career Readiness\n' +
  `-- and Fee payment forms, and makes ${ADMIN} an admin (create that user first in Authentication -> Users).\n` +
  '-- Generated from supabase/migrations/*.sql by: npm run setup-sql\n\n';
for (const f of files) out += `-- ===================== ${f} =====================\n` + readFileSync(join(dir, f), 'utf8').trim() + '\n\n';
out += '-- ===================== staff: your admin account =====================\n' +
  `insert into public.staff (user_id, role)\nselect id, 'admin' from auth.users where lower(email) = '${ADMIN}'\non conflict (user_id) do update set role = 'admin';\n\n` +
  "-- reload the API so the new tables are visible at once\nnotify pgrst, 'reload schema';\n";
writeFileSync(join(root, 'supabase', 'setup-all.sql'), out);
console.log(`supabase/setup-all.sql: ${files.length} migrations`);
