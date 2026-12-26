import raw from '../content/site.json';
import { deepBase } from './base';

const data = deepBase(raw);

export const { site, photos, services, priorities, board, affiliates, funders, gallery, archive, voices } = data;

export type Shot = (typeof gallery)[number];
export const photoUrl = (id: string) => `${data.site.share.replace(/[^/]+\.webp$/, '')}${id}.webp`;
export const isHidden = (_path: string) => false;

/**
 * Every page: English address + the keys of its title and description in the language files
 * (looked up in the visitor's language; English is the fallback).
 */
export type PageDef = { path: string; title: string; desc: string; image?: string; kind?: string; parent?: string };
const ORG = 'EPLC';
export const PAGES: PageDef[] = [
  { path: '/', title: 'home.metaTitle', desc: 'home.metaDesc', image: site.share },
  { path: '/about', title: 'about.title', desc: 'about.lead', image: photos.about },
  { path: '/board', title: 'board.title', desc: 'board.lead', image: photos.board, parent: '/about' },
  { path: '/partners', title: 'partners.title', desc: 'partners.lead', image: photos.partners, parent: '/about' },
  { path: '/programs', title: 'programs.title', desc: 'programs.lead', image: photos.programs },
  { path: '/events', title: 'events.title', desc: 'events.lead', image: photos.events },
  { path: '/gallery', title: 'gallery.title', desc: 'gallery.lead', image: photos.gallery },
  { path: '/faq', title: 'faq.title', desc: 'faq.lead', image: photos.faq },
  { path: '/donate', title: 'donate.title', desc: 'donate.lead', image: photos.donate },
  { path: '/contact', title: 'contact.title', desc: 'contact.lead', image: photos.contact },
  { path: '/privacy', title: 'legal.privacyTitle', desc: 'legal.privacyLead' },
  { path: '/accessibility', title: 'legal.accessibilityTitle', desc: 'legal.accessibilityLead' },
];
export const pageFor = (base: string): PageDef | undefined => PAGES.find((x) => x.path === base);
export const titleOf = (t: (k: string) => string, p?: PageDef) => (p ? (p.path === '/' ? t(p.title) : `${t(p.title)} | ${ORG}`) : `404 | ${ORG}`);
export const descOf = (t: (k: string) => string, p?: PageDef) => {
  const d = p ? t(p.desc) : '';
  return d.length > 160 ? d.slice(0, 157).replace(/\s+\S*$/, '') + '…' : d;
};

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
