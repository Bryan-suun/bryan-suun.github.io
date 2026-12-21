// Publish-time date stamp. Never use a visitor's current date.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const root = fileURLToPath(new URL('../dist/', import.meta.url));
const now = new Date();
const opts = { timeZone: 'Asia/Shanghai', year: 'numeric', month: 'long', day: 'numeric' };
const human = new Intl.DateTimeFormat('en-US', opts).format(now);
const fields = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {...opts, month:'2-digit', day:'2-digit'}).formatToParts(now).map(({type,value})=>[type,value]));
const iso = [fields.year, fields.month, fields.day].join('-');
let count = 0;
for (const name of readdirSync(root).filter(n=>n.endsWith('.html'))) {
  const file = join(root, name);
  const old = readFileSync(file, 'utf8');
  const next = old.replace(/(Last updated\s*<time datetime=")[^"]+(">)[^<]*(<\/time>)/g, '$1'+iso+'$2'+human+'$3');
  if (next !== old) writeFileSync(file, next);
  if (next.includes('Last updated <time datetime="'+iso+'">'+human+'</time>')) count++;
}
if (!count) throw new Error('No update-date elements were found.');
console.log('Stamped '+count+' pages: '+human);
