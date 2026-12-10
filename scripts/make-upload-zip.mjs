// GoDaddy cPanel upload zip: `npm run zip:godaddy` (after `npm run build`).
// Packs the CONTENTS of dist/ (index.html, .htaccess, lms/, static/ …) into ingage-edutech-upload.zip with Linux
// permissions that shared hosting expects: folders 755 (rwxr-xr-x), files 644 (rw-r--r--). Group/world-writable
// files (775/777) make Apache answer "500 Internal Server Error"; unreadable ones give "403 Forbidden".
// cPanel File Manager → Upload → Extract keeps these permissions. Paths use forward slashes; names are UTF-8.
// Node only (zlib), no extra packages. Also warns about file names that break on Linux servers.
import { readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const out = join(root, process.argv[2] || 'ingage-edutech-upload.zip');
const DIR = 0o040755, FILE = 0o100644;
// left out of the upload: stray screenshots in public/ that no page uses (their names have spaces)
const SKIP = /(^|\/)Screenshot [^/]*$/;
const STORE = /\.(mp4|m4v|webm|mov|mp3|jpe?g|png|webp|avif|gif|zip|gz|br|woff2?|pdf)$/i; // already compressed

function walk(d, list = []) {
  for (const e of readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = join(d, e.name);
    if (e.isDirectory()) { list.push({ p, dir: true }); walk(p, list); }
    else if (e.isFile() && !SKIP.test(relative(dist, p).split('\\').join('/'))) list.push({ p, dir: false });
  }
  return list;
}
function dosTime(t) {
  const d = new Date(t);
  return { time: (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1),
    date: ((Math.max(1980, d.getFullYear()) - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate() };
}

let st;
try { st = statSync(join(dist, 'index.html')); } catch { console.error('dist/index.html not found: run `npm run build` first.'); process.exit(1); }
try { statSync(join(dist, '.htaccess')); } catch { console.error('dist/.htaccess is missing (public/.htaccess): links like /courses would 404 on GoDaddy.'); process.exit(1); }

const items = walk(dist), locals = [], centrals = [], warn = [];
let off = 0, files = 0, dirs = 0;
for (const it of items) {
  let name = relative(dist, it.p).split('\\').join('/');
  if (/[\s#%?&]|[^\x20-\x7e]/.test(name)) warn.push(name);
  if (it.dir) name += '/';
  const nameB = Buffer.from(name, 'utf8'), { time, date } = dosTime(statSync(it.p).mtimeMs);
  let data = Buffer.alloc(0), method = 0, crc = 0, size = 0;
  if (!it.dir) {
    const raw = readFileSync(it.p); size = raw.length; crc = zlib.crc32(raw) >>> 0; data = raw;
    if (!STORE.test(name) && raw.length > 64) { const z = zlib.deflateRawSync(raw, { level: 9 }); if (z.length < raw.length) { data = z; method = 8; } }
    files++;
  } else dirs++;
  const lh = Buffer.alloc(30);
  lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(0x0800, 6); lh.writeUInt16LE(method, 8);
  lh.writeUInt16LE(time, 10); lh.writeUInt16LE(date, 12); lh.writeUInt32LE(crc, 14); lh.writeUInt32LE(data.length, 18);
  lh.writeUInt32LE(size, 22); lh.writeUInt16LE(nameB.length, 26); lh.writeUInt16LE(0, 28);
  const ch = Buffer.alloc(46);
  ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE((3 << 8) | 20, 4); /* made by Unix: permissions below are used */
  ch.writeUInt16LE(20, 6); ch.writeUInt16LE(0x0800, 8); ch.writeUInt16LE(method, 10); ch.writeUInt16LE(time, 12); ch.writeUInt16LE(date, 14);
  ch.writeUInt32LE(crc, 16); ch.writeUInt32LE(data.length, 20); ch.writeUInt32LE(size, 24); ch.writeUInt16LE(nameB.length, 28);
  ch.writeUInt16LE(0, 30); ch.writeUInt16LE(0, 32); ch.writeUInt16LE(0, 34); ch.writeUInt16LE(0, 36);
  ch.writeUInt32LE((((it.dir ? DIR : FILE) << 16) | (it.dir ? 0x10 : 0)) >>> 0, 38); ch.writeUInt32LE(off, 42);
  locals.push(lh, nameB, data); centrals.push(ch, nameB);
  off += lh.length + nameB.length + data.length;
}
const cd = Buffer.concat(centrals), end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(items.length, 8); end.writeUInt16LE(items.length, 10);
end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(off, 16);
writeFileSync(out, Buffer.concat([...locals, cd, end]));
console.log(`GoDaddy upload zip: ${relative(root, out)} (${(statSync(out).size / 1048576).toFixed(1)} MB) · ${files} files (644) · ${dirs} folders (755) · built ${new Date(st.mtimeMs).toLocaleString()}`);
if (warn.length) console.warn('⚠ File names with spaces or special characters (rename them for Linux hosting):\n  ' + warn.join('\n  '));
