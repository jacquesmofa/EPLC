import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { pageFor, titleOf, descOf } from '../lib/content';
import Photo from './Photo';
import Icon from './Icon';

/** Thin olive-to-gold line at the very top showing how far down the page you are. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const set = () => { raf = 0; const h = document.documentElement.scrollHeight - innerHeight; ref.current?.style.setProperty('--p', String(h > 0 ? Math.min(1, scrollY / h) : 0)); };
    const on = () => { if (!raf) raf = requestAnimationFrame(set); };
    set(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} aria-hidden className="progress" />;
}

/** Elements with data-reveal (and the wreath) fade in when they reach the screen, including ones added later. */
export function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add('js');
    const sel = '[data-reveal]:not(.is-in), .wreath:not(.is-in)';
    const show = (e: Element) => e.classList.add('is-in');
    if (!('IntersectionObserver' in window)) { document.querySelectorAll(sel).forEach(show); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    const scan = (root: ParentNode) => root.querySelectorAll<HTMLElement>(sel).forEach((e) => io.observe(e));
    scan(document);
    const mo = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => {
      if (!(n instanceof HTMLElement)) return;
      if (n.matches(sel)) io.observe(n);
      scan(n);
    })));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}

/** Language, direction, title and description follow every page change. */
export function HeadSync() {
  const { lang, dir, base, t, info } = useLang();
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const p = pageFor(base);
    document.documentElement.lang = info.locale;
    document.documentElement.dir = dir;
    document.title = titleOf(t, p);
    document.querySelector('meta[name="description"]')?.setAttribute('content', descOf(t, p));
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    else document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [pathname, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/* ---- Signature: the olive wreath around a round photo ---- */
const LEAVES: [number, number, number][] = [
  [62, 330, -35], [44, 270, -15], [42, 205, 8], [62, 142, 30], [100, 92, 52], [150, 56, 70], [104, 392, -55], [166, 432, -75],
  [418, 330, 35], [436, 270, 15], [438, 205, -8], [418, 142, -30], [380, 92, -52], [330, 56, -70], [376, 392, 55], [314, 432, 75],
];
export function Wreath({ src, alt, seal, className = '', priority = false }: { src: string; alt: string; seal?: { big: string; small: string }; className?: string; priority?: boolean }) {
  return (
    <div className={`wreath relative aspect-square w-full ${className}`}>
      <svg viewBox="0 0 480 480" aria-hidden className="absolute inset-0 h-full w-full" style={{ direction: 'ltr' }}>
        <g fill="none" stroke="#557245" strokeWidth="2.2" strokeLinecap="round">
          <path className="wreath-stem" d="M240 456 C120 450 34 360 32 240 C30 140 96 60 186 34" />
          <path className="wreath-stem" d="M240 456 C360 450 446 360 448 240 C450 140 384 60 294 34" />
        </g>
        <g fill="#6e8b4e">
          {LEAVES.map(([x, y, r], i) => <ellipse key={i} className="wreath-leaf" style={{ ['--i' as string]: i % 8 }} cx={x} cy={y} rx="9" ry="22" transform={`rotate(${r} ${x} ${y})`} />)}
        </g>
        <g fill="#d7a84a"><circle cx="80" cy="370" r="5" /><circle cx="400" cy="370" r="5" /><circle cx="122" cy="72" r="5" /><circle cx="358" cy="72" r="5" /></g>
      </svg>
      <div className="absolute inset-[14.6%] overflow-hidden rounded-full">
        <Photo src={src} alt={alt} priority={priority} sizes="(min-width:1024px) 22rem, 70vw" className="h-full w-full object-cover" />
      </div>
      {seal && (
        <div className="absolute bottom-[6%] end-[1%] grid aspect-square w-[25%] place-content-center rounded-full bg-ember text-center text-[#fff7ec] shadow-[0_0_0_6px_var(--color-parchment)]">
          <span className="display block text-[clamp(1.6rem,3.2vw,2.5rem)] leading-none">{seal.big}</span>
          <span className="display mt-0.5 block px-2 text-[clamp(.7rem,1vw,.9rem)] leading-tight">{seal.small}</span>
        </div>
      )}
    </div>
  );
}

/** Section heading: kicker, display title (second part in olive italic), optional lead and link. */
export function SectionHead({ kicker, a, b, lead, link, className = '', as: H = 'h2' }: { kicker?: string; a: string; b?: string; lead?: string; link?: { to: string; label: string }; className?: string; as?: 'h1' | 'h2' }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-4 ${className}`} data-reveal>
      <div className="max-w-3xl">
        {kicker && <p className="kicker">{kicker}</p>}
        <H className={`${kicker ? 'mt-3' : ''} text-[2.4rem] sm:text-5xl lg:text-[3.5rem]`}>{a}{b && <> <em className="text-olive">{b}</em></>}</H>
        {lead && <p className="mt-4 text-lg text-muted">{lead}</p>}
      </div>
      {link && <Link to={link.to} className="link-line text-olive-deep">{link.label}<Icon name="arrow" className="flip h-4 w-4" /></Link>}
    </div>
  );
}

/** Top of every inner page: breadcrumb, kicker, a front-page headline and a photo with its caption. */
export function PageHero({ kicker, title, lead, image, imageAlt = '', crumbs = [], round = false, children }: {
  kicker?: string; title: string; lead?: string; image?: string; imageAlt?: string; crumbs?: { to: string; label: string }[]; round?: boolean; children?: React.ReactNode;
}) {
  const { t, to } = useLang();
  return (
    <section className="wrap pb-14 pt-8 sm:pt-10 lg:pb-20">
      <nav aria-label={t('ui.breadcrumb')} className="flex flex-wrap items-center gap-2 text-sm text-soft">
        <Link to={to('/')} className="hover:text-ink">{t('nav.home')}</Link>
        {crumbs.map((c) => <span key={c.to} className="flex items-center gap-2"><Icon name="right" className="flip h-3.5 w-3.5 text-gold-line" /><Link to={c.to} className="hover:text-ink">{c.label}</Link></span>)}
        <span className="flex items-center gap-2"><Icon name="right" className="flip h-3.5 w-3.5 text-gold-line" /><span aria-current="page" className="text-ink">{title}</span></span>
      </nav>
      <div className={`mt-8 grid items-center gap-10 ${image ? 'lg:grid-cols-12' : ''}`}>
        <div className={image ? 'lg:col-span-7' : 'max-w-4xl'}>
          {kicker && <p className="kicker" data-reveal>{kicker}</p>}
          <h1 className="mt-4 text-[2.9rem] sm:text-6xl lg:text-[5rem]" data-reveal style={{ ['--d' as string]: '80ms' }}>{title}</h1>
          {lead && <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl" data-reveal style={{ ['--d' as string]: '160ms' }}>{lead}</p>}
          {children}
        </div>
        {image && (round ? (
          <div className="mx-auto w-full max-w-[22rem] lg:col-span-5 lg:max-w-[26rem]"><Wreath src={image} alt={imageAlt} priority /></div>
        ) : (
          <figure className="lg:col-span-5" data-reveal="zoom">
            <div className="overflow-hidden rounded-[4px]"><Photo src={image} alt={imageAlt} priority sizes="(min-width:1024px) 34vw, 100vw" className="aspect-[4/3] w-full object-cover" /></div>
            {imageAlt && <figcaption className="mt-2.5 border-s-[3px] border-ember ps-2.5 text-[.8rem] text-soft">{imageAlt}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}

/** "Join our mission" band near the end of pages. */
export function JoinBand() {
  const { t, to } = useLang();
  return (
    <section className="wrap pb-20 lg:pb-28">
      <div className="relative overflow-hidden rounded-[4px] bg-olive px-6 py-14 text-[#fbf7ee] sm:px-12 lg:px-16" data-reveal>
        <svg aria-hidden viewBox="0 0 200 200" className="absolute -bottom-16 end-[-3rem] h-72 w-72 opacity-20" style={{ direction: 'ltr' }}>
          <path d="M100 190 C40 186 12 140 12 100 C12 58 40 26 78 14" fill="none" stroke="#fbf7ee" strokeWidth="2" />
          {[[26, 138, -35], [16, 104, -10], [24, 70, 20], [44, 42, 45]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx="6" ry="15" transform={`rotate(${r} ${x} ${y})`} fill="#d7a84a" />)}
        </svg>
        <div className="relative max-w-3xl">
          <p className="kicker kicker-dark">{t('home.joinKicker')}</p>
          <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl">{t('home.joinTitleA')} <em>{t('home.joinTitleB')}</em></h2>
          <p className="mt-5 max-w-2xl text-lg text-[#f7f2e7]">{t('home.joinText')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={to('/donate')} className="btn btn-gold"><Icon name="heart" className="h-4 w-4" />{t('home.joinDonate')}</Link>
            <Link to={to('/contact')} className="btn border-[1.5px] border-[#fbf7ee] text-[#fbf7ee] hover:bg-[#fbf7ee] hover:text-olive-deep">{t('home.joinVolunteer')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A small "since 2006" figure written in the reader's digits. */
export const yearsSince = (y: number) => Math.max(1, new Date().getFullYear() - y);
