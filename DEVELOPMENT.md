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
- Preview: GitHub Pages, https://jacquesmofa.github.io/EPLC/ (noindex), `.github/workflows/github-pages.yml`.
- Live: EPLC's own HostGator hosting (cPanel user eritreanpare): see docs/DEPLOY.md. Not switched yet.
