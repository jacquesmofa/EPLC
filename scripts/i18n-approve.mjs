#!/usr/bin/env node
/**
 * Records the current hand-written translations as approved by a person, so the translation robot keeps them.
 * Run after editing src/content/i18n/<code>.json by hand: node scripts/i18n-approve.mjs
 * (Texts still identical to English, e.g. names, are also kept as they are.)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const fp = (s) => createHash('sha1').update(s).digest('base64url').slice(0, 10);
const flat = (o, p = '', out = {}) => { if (typeof o === 'string') out[p] = o; else if (Array.isArray(o)) o.forEach((v, i) => flat(v, p ? `${p}.${i}` : String(i), out)); else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) flat(v, p ? `${p}.${k}` : k, out); return out; };
const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const en = flat(read('src/content/i18n/en.json'));
const langs = read('src/content/languages.json').languages.map((l) => l.code).filter((c) => c !== 'en');
const mem = (() => { try { return read('translations/memory.json'); } catch { return {}; } })();
let n = 0;
for (const l of langs) {
  const d = flat(read(`src/content/i18n/${l}.json`)); const m = (mem[l] ||= {});
  for (const k of Object.keys(en)) if (d[k] !== undefined) { m[k] = [fp(en[k]), fp(d[k]), 'h']; n++; }
  for (const k of Object.keys(m)) if (!(k in en)) delete m[k];
}
writeFileSync('translations/memory.json', JSON.stringify(mem) + '\n');
console.log(`Approved ${n} hand-written texts in ${langs.join(', ')}.`);
