# EPLC website: development notes

## Stack
Vite + React 19 + TypeScript + Tailwind 4 + React Router 7, prerendered: every page in English, French, Arabic
(right to left) and Tigrinya is a real HTML file with its own title, description, share preview and hreflang links.
Engine shared with jacquesmofa/WORI and Dar_Wadai_Organization (languages, prerender, translation robot); the design is
EPLC's own (brand-dna.md).

- `npm ci && npm run build` → dist/ (vite build, SSR build, scripts/prerender.mjs: 48 pages + 404, sitemap.xml, robots.txt).
- `npm run type-check`.
- Pages: / · /about · /board · /partners · /programs · /events · /gallery · /faq · /donate · /contact · /privacy ·
  /accessibility. French under /fr, Arabic under /ar, Tigrinya under /ti.
- Old addresses of the earlier sites (/board-of-directors, /affiliates, /services, /events-cal, /nura-aman, ...) forward to
  the new pages: public/.htaccess (HostGator) and scripts/pages-redirects.mjs (GitHub Pages preview).

## Content
- Texts: `src/content/i18n/en.json` (English master), `fr.json`, `ar.json`, `ti.json`, written by hand and recorded as
  approved in translations/memory.json. After editing a translation by hand, run `node scripts/i18n-approve.mjs`.
  When an English text changes, the robot (.github/workflows/website-robot.yml) re-translates only that text; hand
  corrections are kept.
- Facts: `src/content/site.json` (contact, hours, services, programs, board, affiliates, funders, gallery, event archive,
  testimonials). Contact details appear only there.
- Photos: `public/media/photos/<name>.webp` (max 1600 px) + `<name>-sm.webp` (560 px), sizes in src/lib/photo-sizes.json.
  Logos of affiliates and funders: public/media/logos. The organization's original files are kept in source-photos/
  (demo = the 6axism demo site, live = the earlier eritreanparentslc.ca, folder = EriParent-main); they are not published.
- Dates and times are written by src/lib/content.ts (not Intl), so server and browser match in every language.

## Publishing
- LIVE since 26 Dec 2026 at https://eritreanparentslc.ca (EPLC's own HostGator hosting, cPanel user eritreanpare,
  folder /home2/eritreanpare/public_html). `.github/workflows/deploy.yml`: every save to main is built, the server
  folder is backed up (Actions → run → artifact "server-backup-N", 90 days; zips left on the server), uploaded by FTPS
  (account deploy@eritreanparentslc.ca, secrets FTP_SERVER / FTP_USERNAME / FTP_PASSWORD) and every sitemap page is checked.
- The GitHub Pages preview was used before launch and is now unpublished.
- public/static/js/main.96e29bc1.js: browsers still holding the old site's page get the new page once.

## Launch checklist (26 Dec 2026)
- Icons: favicon.ico (16/32/48: the logo's family figure in its ring), favicon-32/96.png, apple-touch-icon.png (180),
  icon-192/512 + maskable 192/512, site.webmanifest (name, colours, icons).
- Share previews: public/social/<lang>/<page>.jpg (1200 × 630, made by `node scripts/share-cards.mjs`; run it again
  after changing a page title or photo). Every page has og:* (image size/type/alt, locale + alternates) and twitter:* tags.
- Search: titles "<page> | <organization>" in each language, hand-written descriptions (meta.* in the language files),
  canonical + hreflang (+ x-default), robots meta max-image-preview:large, sitemap with lastmod, languages and images,
  robots.txt. Google data: NGO + WebSite (home), BreadcrumbList, FAQPage, Event (archive), Person list (board),
  ImageGallery, ContactPage, DonateAction.
- IndexNow (Bing, Yandex, Seznam, Naver): deploy.yml sends every sitemap address after each upload (key file in public/).
- Server (public/.htaccess): https + no www, clean addresses, old and common addresses forwarded, zip/backup files and
  WordPress paths blocked, gzip, caching, security headers (CSP, HSTS, nosniff, referrer, frame, permissions).
  .well-known/security.txt.
- Checks: axe-core WCAG 2.1 AA on all 48 pages at 1440 and 390 px: 0 issues. Lighthouse: 98–100 in every category.
- Print styles: pages print as clean black text on white.
