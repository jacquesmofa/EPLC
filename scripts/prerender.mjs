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
const { render, tFor, tvFor, PAGES: ALL, titleOf, descOf, site, LANGS, localize, BASE, isHidden, archive, board, gallery, shareCard } = ssr;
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
const OG_LOCALE = { en: 'en_CA', fr: 'fr_CA', ar: 'ar_AR', ti: 'ti_ER' };
const today = new Date().toISOString().slice(0, 10);
const photo = (id) => `${SITE}/media/photos/${id}.webp`;
const place = { '@type': 'Place', name: site.name, address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.postal, addressCountry: 'CA' } };
const org = {
  '@context': 'https://schema.org', '@type': 'NGO', '@id': `${SITE}/#org`, nonprofitStatus: 'Nonprofit',
  name: site.name, alternateName: ['EPLC'], url: `${SITE}/`, logo: `${SITE}/media/brand/eplc-logo-512.png`, image: abs(site.share),
  email: site.email, telephone: site.phone.tel, foundingDate: String(site.founded),
  address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.postal, addressCountry: 'CA' },
  areaServed: ['Greater Toronto Area', 'Ontario'], knowsLanguage: ['en', 'fr', 'ar', 'ti', 'tig'],
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', telephone: site.phone.tel, email: site.email, availableLanguage: ['English', 'French', 'Arabic', 'Tigrinya', 'Tigre'] },
  hasMap: site.map,
  openingHoursSpecification: site.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days === 'weekdays' ? ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] : [h.days === 'saturday' ? 'Saturday' : 'Sunday'], opens: h.open, closes: h.close })),
};
const pages = [];
for (const L of LANGS) {
  const t = tFor(L.code);
  for (const page of PAGES) {
    const path = localize(page.path, L.code);
    const title = titleOf(t, page), description = descOf(t, page);
    const tv = tvFor(L.code);
    const ld = [];
    const ref = { '@id': `${SITE}/#org` };
    if (page.path === '/') {
      ld.push({ ...org, description: description });
      ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: site.name, alternateName: 'EPLC', publisher: ref, inLanguage: LANGS.map((o) => o.locale) });
    } else {
      const crumbs = [{ name: t('nav.home'), item: url(localize('/', L.code)) }];
      if (page.parent) crumbs.push({ name: t('nav.about'), item: url(localize(page.parent, L.code)) });
      crumbs.push({ name: t(page.title), item: url(path) });
      ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })) });
    }
    if (page.path === '/faq') ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: L.locale, mainEntity: tv('faq.items').map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })) });
    if (page.path === '/events') for (const e of archive) ld.push({ '@context': 'https://schema.org', '@type': 'Event', name: t(`events.list.${e.id}.title`), description: t(`events.list.${e.id}.text`), startDate: e.date, endDate: e.end || e.date, eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', isAccessibleForFree: true, inLanguage: L.locale, image: abs(e.poster), location: { '@type': 'Place', name: e.venue.split(',')[0], address: { '@type': 'PostalAddress', streetAddress: e.venue.split(',').slice(1).join(',').trim(), addressLocality: 'Toronto', addressRegion: 'ON', addressCountry: 'CA' } }, organizer: { '@type': 'NGO', name: site.name, url: `${SITE}/` } });
    if (page.path === '/board') ld.push({ '@context': 'https://schema.org', '@type': 'ItemList', name: t('board.title'), itemListElement: board.map((b, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Person', name: b.name, jobTitle: t(`board.people.${b.id}.role`), description: t(`board.people.${b.id}.short`), image: abs(b.photo), worksFor: { '@type': 'NGO', name: site.name, url: `${SITE}/` }, url: `${url(path)}#${b.id}` } })) });
    if (page.path === '/gallery') ld.push({ '@context': 'https://schema.org', '@type': 'ImageGallery', name: t('gallery.title'), description, inLanguage: L.locale, image: gallery.map((g) => ({ '@type': 'ImageObject', contentUrl: photo(g.id), caption: t(`gallery.alt.${g.id}`), creditText: site.name, copyrightHolder: { '@type': 'NGO', name: site.name } })) });
    if (page.path === '/contact') ld.push({ '@context': 'https://schema.org', '@type': 'ContactPage', name: title, url: url(path), inLanguage: L.locale, about: ref, mainEntity: { ...org, '@context': undefined } });
    if (page.path === '/donate') ld.push({ '@context': 'https://schema.org', '@type': 'DonateAction', name: t('donate.howTitle'), description, recipient: { '@type': 'NGO', name: site.name, email: site.email, url: `${SITE}/` } });
    const card = abs(shareCard(page, L.code));
    const cardAlt = `${site.name}: ${t(page.title)}`;
    const head = [
      `<title>${esc(title)}</title>`,
      `<meta name="description" content="${esc(description)}" />`,
      `<link rel="canonical" href="${url(path)}" />`,
      ...LANGS.map((o) => `<link rel="alternate" hreflang="${o.code}" href="${url(localize(page.path, o.code))}" />`),
      `<link rel="alternate" hreflang="x-default" href="${url(page.path)}" />`,
      `<meta name="robots" content="index, follow, max-image-preview:large" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${esc(site.name)}" />`,
      `<meta property="og:title" content="${esc(title)}" />`,
      `<meta property="og:description" content="${esc(description)}" />`,
      `<meta property="og:url" content="${url(path)}" />`,
      `<meta property="og:image" content="${esc(card)}" />`,
      `<meta property="og:image:secure_url" content="${esc(card)}" />`,
      `<meta property="og:image:type" content="image/jpeg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${esc(cardAlt)}" />`,
      `<meta property="og:locale" content="${OG_LOCALE[L.code]}" />`,
      ...LANGS.filter((o) => o.code !== L.code).map((o) => `<meta property="og:locale:alternate" content="${OG_LOCALE[o.code]}" />`),
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${esc(title)}" />`,
      `<meta name="twitter:description" content="${esc(description)}" />`,
      `<meta name="twitter:image" content="${esc(card)}" />`,
      `<meta name="twitter:image:alt" content="${esc(cardAlt)}" />`,
      ...fonts.map((f) => `<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin />`),
      ...ld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
    ].filter(Boolean).map((l) => `    ${l}`).join('\n');
    const html = before.replace('<html lang="en-CA" dir="ltr">', `<html lang="${L.locale}" dir="${L.dir}">`) + head.trimStart() + after.replace('<div id="root"></div>', `<div id="root" data-path="${esc(path)}">${render(path)}</div>`);
    const file = resolve(out, path === '/' ? 'index.html' : `${path.slice(1)}.html`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
    pages.push({ path, base: page.path });
  }
}
const t = tFor('en');
writeFileSync(resolve(out, '404.html'), before + `<title>${esc(t('notFound.title'))} | ${esc(site.name)}</title>\n    <meta name="robots" content="noindex" />` + after.replace('<div id="root"></div>', `<div id="root">${render('/404-not-found')}</div>`));
const IMAGES = { '/': ['youth-on-stage'], '/gallery': gallery.map((g) => g.id), '/board': board.map((b) => b.photo.match(/([\w-]+)\.webp$/)[1]), '/events': archive.map((e) => e.poster.match(/([\w-]+)\.webp$/)[1]) };
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${pages.map((p) => `  <url><loc>${url(p.path)}</loc><lastmod>${today}</lastmod>${LANGS.map((o) => `<xhtml:link rel="alternate" hreflang="${o.code}" href="${url(localize(p.base, o.code))}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${url(p.base)}"/>${(IMAGES[p.base] || []).map((id) => `<image:image><image:loc>${photo(id)}</image:loc></image:image>`).join('')}</url>`).join('\n')}\n</urlset>\n`;
writeFileSync(resolve(out, 'sitemap.xml'), sitemap);
writeFileSync(resolve(out, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /static/\nDisallow: /*.zip$\n\nSitemap: ${SITE}/sitemap.xml\n`);
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered ${pages.length} pages in ${LANGS.length} languages + 404 for ${SITE} (${t('home.metaTitle')})`);
