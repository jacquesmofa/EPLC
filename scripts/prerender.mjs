#!/usr/bin/env node
/**
 * Prerendering: every page in every language (English, French, Arabic, Tigrinya) becomes real HTML (dist/about.html, dist/fr/about.html, dist/ar/about.html...),
 * with its title, description, language/direction, links to every other language (hreflang), share preview and Google data.
 * Also writes 404.html, sitemap.xml and robots.txt. Titles come from the language files (src/content/i18n).
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const out = resolve(root, 'dist');
const ssr = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);
const { render, tFor, PAGES: ALL, titleOf, descOf, site, LANGS, localize, BASE, isHidden } = ssr;
const PAGES = ALL.filter((p) => !isHidden(p.path)); // hidden pages: not published, not in the sitemap
const SITE = (process.env.SITE_URL || site.url).replace(/\/+$/, '');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const url = (p) => SITE + (p === '/' ? '/' : p);
const abs = (u) => (/^https?:/.test(u) ? u : SITE + (BASE && u.startsWith(BASE + '/') ? u.slice(BASE.length) : u));

const template = readFileSync(resolve(out, 'index.html'), 'utf8');
const [before, rest] = template.split('<!--seo:start-->');
const after = rest.split('<!--seo:end-->')[1];
const assets = readdirSync(resolve(out, 'assets'));
const fonts = assets.filter((f) => /^(cormorant-latin-600-normal|schibsted-grotesk-latin-400-normal)-.*\.woff2$/.test(f)).map((f) => `${BASE}/assets/${f}`);
const org = {
  '@context': 'https://schema.org', '@type': 'NGO', '@id': `${SITE}/#org`,
  name: site.name, alternateName: ['EPLC'], url: `${SITE}/`, logo: `${SITE}/media/brand/eplc-logo-512.png`, image: abs(site.share),
  email: site.email, telephone: site.phone.tel, foundingDate: String(site.founded),
  address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.postal, addressCountry: 'CA' },
  areaServed: ['Greater Toronto Area', 'Ontario'], knowsLanguage: ['en', 'fr', 'ar', 'ti', 'tig'],
  openingHoursSpecification: site.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days === 'weekdays' ? ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] : [h.days === 'saturday' ? 'Saturday' : 'Sunday'], opens: h.open, closes: h.close })),
};
const pages = [];
for (const L of LANGS) {
  const t = tFor(L.code);
  for (const page of PAGES) {
    const path = localize(page.path, L.code);
    const title = titleOf(t, page), description = descOf(t, page);
    const ld = [];
    if (page.path === '/') ld.push({ ...org, description: t('home.metaDesc') });
    else {
      const crumbs = [{ name: t('nav.home'), item: url(localize('/', L.code)) }];
      if (page.parent) crumbs.push({ name: t('nav.about'), item: url(localize(page.parent, L.code)) });
      crumbs.push({ name: title.split(' | ')[0], item: url(path) });
      ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })) });
    }
    const head = [
      `<title>${esc(title)}</title>`,
      `<meta name="description" content="${esc(description)}" />`,
      `<link rel="canonical" href="${url(path)}" />`,
      ...LANGS.map((o) => `<link rel="alternate" hreflang="${o.code}" href="${url(localize(page.path, o.code))}" />`),
      `<link rel="alternate" hreflang="x-default" href="${url(page.path)}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="Eritrean Parents Liaison Council" />`,
      `<meta property="og:title" content="${esc(title)}" />`,
      `<meta property="og:description" content="${esc(description)}" />`,
      `<meta property="og:url" content="${url(path)}" />`,
      `<meta property="og:image" content="${esc(abs(page.image || site.share))}" />`,
      `<meta property="og:locale" content="${L.locale.replace('-', '_')}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      ...fonts.map((f) => `<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin />`),
      ...ld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
    ].map((l) => `    ${l}`).join('\n');
    const html = before.replace('<html lang="en-CA" dir="ltr">', `<html lang="${L.locale}" dir="${L.dir}">`) + head.trimStart() + after.replace('<div id="root"></div>', `<div id="root" data-path="${esc(path)}">${render(path)}</div>`);
    const file = resolve(out, path === '/' ? 'index.html' : `${path.slice(1)}.html`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
    pages.push({ path, base: page.path });
  }
}
const t = tFor('en');
writeFileSync(resolve(out, '404.html'), before + `<title>404 | EPLC</title>\n    <meta name="robots" content="noindex" />` + after.replace('<div id="root"></div>', `<div id="root">${render('/404-not-found')}</div>`));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pages.map((p) => `  <url><loc>${url(p.path)}</loc>${LANGS.map((o) => `<xhtml:link rel="alternate" hreflang="${o.code}" href="${url(localize(p.base, o.code))}"/>`).join('')}</url>`).join('\n')}\n</urlset>\n`;
writeFileSync(resolve(out, 'sitemap.xml'), sitemap);
writeFileSync(resolve(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered ${pages.length} pages in ${LANGS.length} languages + 404 for ${SITE} (${t('home.metaTitle')})`);
