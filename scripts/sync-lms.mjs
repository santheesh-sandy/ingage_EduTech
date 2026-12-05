// Copies the ingage EduTech learning portal (the site at skillingwithingage.com) into public/lms/ so the Courses page
// (/courses) can show it. The portal is one self-contained HTML file built from the portal/ folder of this repo:
//   cd portal && npm run build      → portal/dist/index.html
//   npm run sync-lms                → public/lms/index.html (+ embed.css / embed.js wired in)
// Set LMS_SRC to use another path: LMS_SRC=C:/path/to/dist/index.html npm run sync-lms
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// portal/ in this repo; the older side-by-side folder layout (../../ingage_EduTech) still works
const inRepo = join(root, 'portal/dist/index.html'), sideBySide = join(root, '../../ingage_EduTech/dist/index.html');
const src = resolve(process.env.LMS_SRC || (existsSync(inRepo) || !existsSync(sideBySide) ? inRepo : sideBySide));
let html = readFileSync(src, 'utf8');
if (!/<\/head>/i.test(html) || !/<\/body>/i.test(html)) throw new Error('Not a full HTML page: ' + src);

// Embed layer (kept in this project): embed-early.js runs before the portal's scripts, embed.css / embed.js after them.
const VER = Date.now().toString(36);
html = html
  .replace(/<head>/i, () => `<head>\n<script src="embed-early.js?v=${VER}"></script>`)
  .replace(/<\/head>/i, () => `<link rel="stylesheet" href="embed.css?v=${VER}">\n</head>`)
  .replace(/<\/body>(?![\s\S]*<\/body>)/i, () => `<script src="embed.js?v=${VER}"></script>\n</body>`)
  .replace(/<title>[^<]*<\/title>/i, '<title>Courses – InGage EduTech</title>');

const out = join(root, 'public/lms/index.html');
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, html);
console.log('learning portal copied: ' + src + ' → public/lms/index.html (' + Math.round(html.length / 1024) + ' KB)');
