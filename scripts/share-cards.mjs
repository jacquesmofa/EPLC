#!/usr/bin/env node
/**
 * Share pictures for Facebook, WhatsApp, LinkedIn, X and messages: one 1200 × 630 JPG per page and language
 * (public/social/<lang>/<slug>.jpg), with EPLC's own photo, logo, colours and the page title in that language.
 * Run after changing a page title or photo:  node scripts/share-cards.mjs
 * Needs Chrome and playwright-core (CHROME=/path/to/chrome, PLAYWRIGHT=/path/to/playwright-core/index.mjs).
 * Fonts and photos are embedded as data: URLs, so nothing is loaded from the internet.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright-core');
const read = (p) => JSON.parse(readFileSync(resolve(root, p), 'utf8'));
const pages = read('src/content/pages.json').pages;
const langs = read('src/content/languages.json').languages;
const data = (p, type) => `data:${type};base64,${readFileSync(resolve(root, p)).toString('base64')}`;
const font = (pkg, file) => data(`node_modules/@fontsource/${pkg}/files/${file}`, 'font/woff2');
const get = (o, k) => k.split('.').reduce((a, p) => (a == null ? a : a[p]), o);

const css = `
@font-face { font-family: C; font-weight: 600; src: url(${font('cormorant', 'cormorant-latin-600-normal.woff2')}); }
@font-face { font-family: C; font-weight: 700; src: url(${font('cormorant', 'cormorant-latin-700-normal.woff2')}); }
@font-face { font-family: C; font-weight: 600; font-style: italic; src: url(${font('cormorant', 'cormorant-latin-600-italic.woff2')}); }
@font-face { font-family: S; font-weight: 500; src: url(${font('schibsted-grotesk', 'schibsted-grotesk-latin-500-normal.woff2')}); }
@font-face { font-family: S; font-weight: 700; src: url(${font('schibsted-grotesk', 'schibsted-grotesk-latin-700-normal.woff2')}); }
@font-face { font-family: A; font-weight: 700; src: url(${font('amiri', 'amiri-arabic-700-normal.woff2')}); }
@font-face { font-family: K; font-weight: 600; src: url(${font('noto-kufi-arabic', 'noto-kufi-arabic-arabic-600-normal.woff2')}); }
@font-face { font-family: E; font-weight: 600; src: url(${font('noto-serif-ethiopic', 'noto-serif-ethiopic-ethiopic-600-normal.woff2')}); }
@font-face { font-family: E; font-weight: 700; src: url(${font('noto-serif-ethiopic', 'noto-serif-ethiopic-ethiopic-700-normal.woff2')}); }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body { display: flex; background: #f6f0e4; color: #2b231c; font-family: S, K, E, sans-serif; }
.photo { width: 520px; height: 630px; position: relative; flex: none; }
.photo img { width: 100%; height: 100%; object-fit: cover; }
.photo::after { content: ''; position: absolute; inset: 0; box-shadow: inset 0 0 0 14px #f6f0e4; }
.text { flex: 1; padding: 54px 64px 46px 60px; display: flex; flex-direction: column; }
.brand { display: flex; align-items: center; gap: 18px; direction: ltr; }
.brand img { width: 78px; height: 78px; }
.word { font-family: C; font-weight: 700; font-size: 34px; line-height: .95; }
.word i { font-weight: 600; font-style: italic; color: #557245; }
.rule { margin-top: 26px; border-top: 3px solid #2b231c; position: relative; }
.rule::after { content: ''; position: absolute; left: 0; right: 0; top: 3px; border-top: 1px solid #c9a04a; }
.kicker { margin-top: 40px; font-weight: 700; font-size: 18px; letter-spacing: .18em; text-transform: uppercase; color: #b85234; }
h1 { margin-top: 14px; font-family: C, A, E, serif; font-weight: 700; font-size: 66px; line-height: 1.02; letter-spacing: -.01em; }
.foot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; font-weight: 500; font-size: 21px; color: #5c5044; direction: ltr; }
.foot b { color: #3f5733; font-weight: 700; }
.leaves { display: flex; gap: 6px; }
.leaves span { width: 11px; height: 24px; border-radius: 50%; background: #6e8b4e; transform: rotate(var(--r)); }
.leaves span:nth-child(2) { background: #d7a84a; width: 9px; height: 9px; align-self: center; }
html[dir=rtl] body { flex-direction: row-reverse; }
html[dir=rtl] .text { padding: 54px 60px 46px 64px; text-align: right; }
html[lang^=ar] .kicker, html[lang^=ti] .kicker { letter-spacing: 0; font-size: 22px; }
html[lang^=ar] h1 { font-family: A, C, serif; font-size: 64px; line-height: 1.3; letter-spacing: 0; }
html[lang^=ti] h1 { font-family: E, C, serif; font-size: 52px; line-height: 1.25; letter-spacing: 0; }
`;

const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
const logo = data('public/media/brand/eplc-logo-192.png', 'image/png');
let n = 0;
for (const L of langs) {
  const t = read(`src/content/i18n/${L.code}.json`);
  mkdirSync(resolve(root, `public/social/${L.code}`), { recursive: true });
  for (const p of pages) {
    const isHome = p.path === '/';
    const title = isHome ? `${get(t, 'home.titleA')} ${get(t, 'home.titleB')}` : get(t, p.title);
    const kicker = isHome ? get(t, 'home.kicker') : (typeof get(t, `${p.slug}.kicker`) === 'string' ? get(t, `${p.slug}.kicker`) : 'EPLC');
    const html = `<!doctype html><html lang="${L.locale}" dir="${L.dir}"><head><meta charset="utf-8"><style>${css}</style></head><body>
      <div class="photo"><img src="${data(`public/media/photos/${p.image}.webp`, 'image/webp')}" alt=""></div>
      <div class="text">
        <div class="brand" lang="en"><img src="${logo}" alt=""><div class="word">Eritrean Parents<br><i>Liaison Council</i></div></div>
        <div class="rule"></div>
        <p class="kicker">${kicker}</p>
        <h1 style="${isHome && L.code !== 'ar' ? 'font-size:' + (L.code === 'ti' ? 44 : 54) + 'px' : ''}">${title}</h1>
        <div class="foot"><span><b>eritreanparentslc.ca</b></span><span class="leaves"><span style="--r:-30deg"></span><span></span><span style="--r:30deg"></span></span></div>
      </div></body></html>`;
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    // Long titles shrink until they fit above the footer.
    await page.evaluate(() => { const h = document.querySelector('h1'); const f = document.querySelector('.foot'); let s = parseFloat(getComputedStyle(h).fontSize); while (h.getBoundingClientRect().bottom > f.getBoundingClientRect().top - 18 && s > 30) { s -= 2; h.style.fontSize = s + 'px'; } });
    writeFileSync(resolve(root, `public/social/${L.code}/${p.slug}.jpg`), await page.screenshot({ type: 'jpeg', quality: 84 }));
    n++;
  }
}
await browser.close();
console.log(`Share pictures: ${n} (public/social/<lang>/<page>.jpg)`);
