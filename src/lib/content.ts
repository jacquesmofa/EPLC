import raw from '../content/site.json';
import pagesRaw from '../content/pages.json';
import { deepBase } from './base';

const data = deepBase(raw);

export const { site, photos, services, priorities, board, affiliates, funders, gallery, archive, voices } = data;

export type Shot = (typeof gallery)[number];
export const photoUrl = (id: string) => `${data.site.share.replace(/[^/]+\.webp$/, '')}${id}.webp`;
export const isHidden = (_path: string) => false;

/**
 * Every page (src/content/pages.json): English address, title key, share-card slug and photo.
 * Titles read "<page> | <organization name in the visitor's language>"; descriptions come from meta.<slug>.
 */
export type PageDef = { path: string; slug: string; title: string; desc: string; image?: string; parent?: string; card?: string };
export const PAGES: PageDef[] = pagesRaw.pages;
export const pageFor = (base: string): PageDef | undefined => PAGES.find((x) => x.path === base);
export const titleOf = (t: (k: string) => string, p?: PageDef) => (p ? (p.path === '/' ? t(p.title) : `${t(p.title)} | ${t('meta.org')}`) : `404 | ${t('meta.org')}`);
export const descOf = (t: (k: string) => string, p?: PageDef) => (p ? t(`meta.${p.slug}`) : '');
/** The share picture of a page, made by scripts/share-cards.mjs (1200 × 630 JPG, one per page and language). */
export const shareCard = (p: PageDef | undefined, lang: string) => `/social/${lang}/${p?.slug ?? 'home'}.jpg`;

/** Numbers, dates and times written the same way on the server and in every browser (no Intl differences). */
export const yearText = (y: number, _locale?: string) => String(y);
export function dateText(iso: string, t: (k: string) => string, tv: <T>(k: string) => T) {
  const [y, m, d] = iso.split('-').map(Number);
  return t('dates.format').replace('{d}', String(d)).replace('{m}', tv<string[]>('dates.months')[m - 1]).replace('{y}', String(y));
}
export function timeText(hhmm: string, lang: string) {
  const [h, m] = hhmm.split(':').map(Number);
  if (lang === 'fr') return `${h} h${m ? ` ${String(m).padStart(2, '0')}` : ''}`;
  const am = { en: ['a.m.', 'p.m.'], ar: ['ص', 'م'], ti: ['ቅ.ቀ.', 'ድ.ቀ.'] }[lang] ?? ['a.m.', 'p.m.'];
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? am[0] : am[1]}`;
}
