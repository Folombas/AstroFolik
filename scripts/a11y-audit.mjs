/* Аудит собранного сайта: базовая доступность. Советующий, с --strict становится гейтом. */
import fs from 'node:fs';
import path from 'node:path';

const root = 'dist';
const strict = process.argv.includes('--strict');
if (!fs.existsSync(root)) { console.error('Нет dist/. Сначала npm run build'); process.exit(1); }

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

let issues = 0;
const pages = walk(root);
for (const file of pages) {
  const s = fs.readFileSync(file, 'utf8');
  const add = (m) => { issues++; console.log('WARN ' + file + ': ' + m); };
  if (!/<html[^>]+lang=/.test(s)) add('нет lang у html');
  if (!/<main[\s>]/.test(s)) add('нет landmark main');
  if ((s.match(/<h1\b/g) || []).length !== 1) add('h1 не ровно один');
  for (const t of s.match(/<img\b[^>]*>/g) || []) if (!/\balt=/.test(t)) add('img без alt');
  for (const t of s.match(/<input\b[^>]*>/g) || []) {
    if (/type="(hidden|submit|button|checkbox|radio)"/.test(t)) continue;
    const id = (t.match(/id="([^"]+)"/) || [])[1];
    if (!((id && s.includes('for="' + id + '"')) || /aria-label=/.test(t))) add('input без label');
  }
  for (const t of s.match(/<canvas\b[^>]*>/g) || []) {
    const id = (t.match(/id="([^"]+)"/) || [])[1];
    if (!/aria-label=/.test(t) && !(id && s.includes('for="' + id + '"'))) add('canvas без текстовой альтернативы');
  }
}
console.log('Страниц: ' + pages.length + (issues ? ', замечаний: ' + issues : ', замечаний нет'));
if (strict && issues) process.exit(1);
