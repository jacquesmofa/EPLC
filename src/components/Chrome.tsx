import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LANGS, useLang, useSwitchLang, localize } from '../lib/i18n';
import { site, timeText, pageFor } from '../lib/content';
import { withBase } from '../lib/base';
import Icon from './Icon';

type NavItem = { to: string; key: string; children?: { to: string; key: string }[] };
const NAV: NavItem[] = [
  { to: '/about', key: 'nav.about', children: [{ to: '/about', key: 'nav.aboutUs' }, { to: '/board', key: 'nav.board' }, { to: '/partners', key: 'nav.partners' }] },
  { to: '/programs', key: 'nav.programs' },
  { to: '/events', key: 'nav.events' },
  { to: '/gallery', key: 'nav.gallery' },
  { to: '/faq', key: 'nav.faq' },
  { to: '/contact', key: 'nav.contact' },
];

/** The four languages as plain links to the same page (every language is a real address). */
function Languages({ className = '', tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  const { lang, base, t } = useLang();
  const switchLang = useSwitchLang();
  const { search, hash } = useLocation();
  return (
    <nav aria-label={t('ui.language')} className={`flex items-center gap-1 ${className}`}>
      {LANGS.map((l) => {
        const on = l.code === lang;
        return (
          <a key={l.code} href={withBase(localize(pageFor(base) ? base : '/', l.code)) + (pageFor(base) ? search + hash : '')} lang={l.locale} dir={l.dir} hrefLang={l.code} aria-current={on ? 'true' : undefined}
            onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); switchLang(l.code); }}
            className={`rounded-full px-2.5 py-1 text-[.82rem] transition ${on
              ? (tone === 'light' ? 'font-bold text-white underline decoration-gold decoration-2 underline-offset-[6px]' : 'bg-olive font-bold text-[#fbf7ee]')
              : (tone === 'light' ? 'text-[#efe6d6] hover:text-white' : 'text-ink hover:bg-sand')}`}>
            {l.name}
          </a>
        );
      })}
    </nav>
  );
}

export function Header() {
  const { t, to, base } = useLang();
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const btn = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [menuTop, setMenuTop] = useState(0);

  useEffect(() => { setOpen(false); setDrop(false); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 60);
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open && !drop) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setDrop(false); btn.current?.focus(); } };
    addEventListener('keydown', key);
    document.documentElement.classList.toggle('overflow-hidden', open);
    if (open && bar.current) setMenuTop(Math.max(0, bar.current.getBoundingClientRect().bottom));
    return () => { removeEventListener('keydown', key); document.documentElement.classList.remove('overflow-hidden'); };
  }, [open, drop]);

  const active = (n: NavItem) => (n.children ? n.children.some((c) => c.to === base) : base === n.to || base.startsWith(n.to + '/'));

  return (
    <>
      <a href="#main" className="skip">{t('ui.skip')}</a>
      <aside aria-label={t('ui.language')} className="bg-cocoa text-[#efe6d6]">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2">
          <p className="top-line hidden min-w-0 flex-1 truncate text-[.72rem] uppercase tracking-[.14em] sm:block">{t('top.line')}</p>
          <Languages className="-ms-2.5 sm:ms-0" />
        </div>
      </aside>
      <header ref={bar} className={`sticky top-0 z-50 bg-parchment/95 transition-shadow ${scrolled || open ? 'shadow-[0_8px_24px_-18px_rgb(43_35_28/.5)]' : ''}`}>
        <div className="wrap">
          <div className={`flex items-center justify-between gap-6 transition-[padding] duration-300 ${scrolled ? 'py-2.5' : 'py-4 lg:py-6'}`}>
            <Link to={to('/')} className="flex min-w-0 items-center gap-3.5" aria-label={`${site.name}, ${t('nav.home')}`}>
              <img src={site.logo} alt="" width={160} height={160} className={`shrink-0 transition-all duration-300 ${scrolled ? 'h-11 w-11' : 'h-12 w-12 lg:h-[3.9rem] lg:w-[3.9rem]'}`} />
              <span className={`font-[Cormorant] font-bold leading-[.95] transition-all duration-300 ${scrolled ? 'text-[1.35rem] lg:text-[1.6rem]' : 'text-[1.15rem] sm:text-[1.6rem] lg:text-[1.9rem] xl:text-[2.35rem]'} whitespace-nowrap`} dir="ltr" lang="en">
                Eritrean Parents<br /><em className="font-semibold text-olive">Liaison Council</em>
              </span>
            </Link>
            <nav aria-label={t('nav.main')} className="hidden items-center gap-1 lg:flex">
              {NAV.map((n) => n.children ? (
                <div key={n.key} className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
                  <button type="button" aria-expanded={drop} aria-controls="menu-about" onClick={() => setDrop((d) => !d)}
                    className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 text-[.9rem] font-semibold hover:text-ember xl:px-3 xl:text-[.95rem] ${active(n) ? 'text-ember' : ''}`}>
                    {t(n.key)}<Icon name="down" className={`h-3.5 w-3.5 transition ${drop ? 'rotate-180' : ''}`} />
                  </button>
                  <div id="menu-about" hidden={!drop} className="absolute start-0 top-full z-10 pt-2">
                    <ul className="min-w-56 rounded-[4px] border border-line bg-paper p-2 shadow-[0_20px_40px_-20px_rgb(43_35_28/.35)]">
                      {n.children.map((c) => (
                        <li key={c.to}><NavLink to={to(c.to)} end className={({ isActive }) => `block rounded-[3px] px-3 py-2.5 text-[.95rem] font-semibold hover:bg-sand ${isActive ? 'text-ember' : ''}`}>{t(c.key)}</NavLink></li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <NavLink key={n.key} to={to(n.to)} className={() => `whitespace-nowrap rounded-full px-2 py-2 text-[.9rem] font-semibold hover:text-ember xl:px-3 xl:text-[.95rem] ${active(n) ? 'text-ember' : ''}`}>{t(n.key)}</NavLink>
              ))}
              <Link to={to('/donate')} className="btn btn-ember ms-2 whitespace-nowrap !px-5 !py-3 xl:ms-3 xl:!px-6">{t('nav.donate')}</Link>
            </nav>
            <div className="flex items-center gap-2 lg:hidden">
              <Link to={to('/donate')} className="btn btn-ember !px-4 !py-2.5 !text-[.85rem] max-[380px]:!hidden">{t('nav.donate')}</Link>
              <button ref={btn} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="phone-menu" aria-label={open ? t('nav.closeMenu') : t('nav.menu')}
                className="grid h-11 w-11 place-items-center rounded-full border border-cocoa-rule/50 text-ink">
                <Icon name={open ? 'close' : 'menu'} />
              </button>
            </div>
          </div>
          <div className="rule-double" />
        </div>
      </header>
      {/* Phone menu: a sibling of the header (never inside it), solid, under the bar. */}
      <div id="phone-menu" hidden={!open} style={{ top: menuTop }} className="!fixed inset-x-0 bottom-0 z-40 !overflow-y-auto bg-parchment lg:!hidden">
        <nav aria-label={t('nav.main')} className="wrap pb-12 pt-6">
          <ul className="divide-y divide-line border-b border-line">
            {[{ to: '/', key: 'nav.home' }, ...NAV.flatMap((n) => n.children ?? [n])].map((n) => (
              <li key={n.to + n.key}>
                <NavLink to={to(n.to)} end className={({ isActive }) => `display flex items-center justify-between py-4 text-[1.7rem] ${isActive ? 'text-ember' : ''}`}>
                  {t(n.key)}<Icon name="right" className="flip h-5 w-5 text-gold-line" />
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to={to('/donate')} className="btn btn-ember mt-8 w-full justify-center">{t('nav.donate')}</Link>
          <div className="mt-8 space-y-2 text-muted">
            <a href={`tel:${site.phone.tel}`} className="flex items-center gap-2 font-semibold text-ink"><Icon name="phone" className="h-4 w-4 text-olive" /><span dir="ltr">{site.phone.display}</span></a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 font-semibold text-ink"><Icon name="mail" className="h-4 w-4 text-olive" />{site.email}</a>
          </div>
          <Languages tone="dark" className="mt-8 flex-wrap" />
        </nav>
      </div>
    </>
  );
}

export function Footer() {
  const { t, to, lang } = useLang();
  const links = [['/about', 'nav.aboutUs'], ['/board', 'nav.board'], ['/partners', 'nav.partners'], ['/programs', 'nav.programs'], ['/events', 'nav.events'], ['/gallery', 'nav.gallery'], ['/faq', 'nav.faq'], ['/donate', 'nav.donate'], ['/contact', 'nav.contact']];
  return (
    <footer className="bg-cocoa text-[#f1e8d8]">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3.5">
            <img src={site.logo} alt="" width={160} height={160} className="h-14 w-14 rounded-full bg-white p-0.5" />
            <p className="font-[Cormorant] text-[1.7rem] font-bold leading-[.95] text-white" dir="ltr" lang="en">Eritrean Parents<br /><em className="font-semibold text-gold-soft">Liaison Council</em></p>
          </div>
          <p className="display mt-8 text-[2.2rem] text-white">{t('footer.tagline')}</p>
          <p className="mt-3 max-w-md">{t('footer.about')}</p>
          <Link to={to('/donate')} className="btn btn-gold mt-7">{t('footer.donateCta')}</Link>
        </div>
        <div className="lg:col-span-3">
          <h2 className="kicker !text-gold-soft">{t('footer.explore')}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 lg:grid-cols-1">
            {links.map(([p, k]) => <li key={p}><Link to={to(p)} className="hover:text-white hover:underline">{t(k)}</Link></li>)}
          </ul>
        </div>
        <div className="lg:col-span-4">
          <h2 className="kicker !text-gold-soft">{t('footer.visit')}</h2>
          <address className="mt-5 space-y-3 not-italic">
            <a href={site.map} target="_blank" rel="noopener" className="flex gap-2.5 hover:text-white"><Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-gold" /><span dir="ltr" className="text-start">{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postal}</span></a>
            <a href={`tel:${site.phone.tel}`} className="flex gap-2.5 hover:text-white"><Icon name="phone" className="h-5 w-5 shrink-0 text-gold" /><span dir="ltr">{site.phone.display}</span></a>
            <a href={`mailto:${site.email}`} className="flex gap-2.5 break-all hover:text-white"><Icon name="mail" className="h-5 w-5 shrink-0 text-gold" />{site.email}</a>
          </address>
          <h3 className="mt-7 font-[family-name:var(--font-text)] text-sm font-bold text-white">{t('ui.hours')}</h3>
          <dl className="mt-2 space-y-1 text-[.95rem]">
            {site.hours.map((h) => <div key={h.days} className="flex justify-between gap-4"><dt>{t(`days.${h.days}`)}</dt><dd dir="ltr">{timeText(h.open, lang)} – {timeText(h.close, lang)}</dd></div>)}
          </dl>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6 text-sm">
          <p>© {new Date().getFullYear()} {site.name}. {t('ui.rights')}</p>
          <div className="flex gap-5"><Link to={to('/privacy')} className="hover:text-white">{t('ui.privacy')}</Link><Link to={to('/accessibility')} className="hover:text-white">{t('ui.accessibility')}</Link></div>
        </div>
      </div>
    </footer>
  );
}
