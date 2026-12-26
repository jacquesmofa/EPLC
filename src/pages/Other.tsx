import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { site, photos, services, priorities, archive, gallery, photoUrl, yearText, dateText, timeText } from '../lib/content';
import { PageHero, SectionHead, JoinBand } from '../components/Bits';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import Lightbox from '../components/Lightbox';

function AskStrip({ title, text }: { title: string; text: string }) {
  const { t, to } = useLang();
  return (
    <div className="flex flex-wrap items-center justify-between gap-6 rounded-[4px] bg-sand p-8 sm:p-10" data-reveal>
      <div className="max-w-2xl"><h2 className="text-[2.1rem]">{title}</h2><p className="mt-3 text-muted">{text}</p></div>
      <div className="flex flex-wrap gap-3">
        <a href={`tel:${site.phone.tel}`} className="btn btn-olive"><Icon name="phone" className="h-4 w-4" /><span dir="ltr">{site.phone.display}</span></a>
        <Link to={to('/contact')} className="btn btn-ring">{t('nav.contact')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
      </div>
    </div>
  );
}

export function Programs() {
  const { t } = useLang();
  return (
    <>
      <PageHero kicker={t('programs.kicker')} title={t('programs.title')} lead={t('programs.lead')} image={photos.programs} imageAlt={t('gallery.alt.library-workshop')} />
      <section className="wrap pb-8">
        <div className="rule-double" />
        <div className="grid gap-6 pt-10 lg:grid-cols-12">
          <h2 className="text-[2rem] lg:col-span-4" data-reveal>{t('programs.whoTitle')}</h2>
          <p className="display text-[1.45rem] leading-snug lg:col-span-8" data-reveal>{t('programs.who')}</p>
        </div>
      </section>
      <section className="wrap py-16 lg:py-20">
        <SectionHead kicker={t('programs.servicesKicker')} a={t('programs.servicesTitle')} />
        <div className="mt-12 space-y-16 lg:space-y-20">
          {services.map((s, i) => (
            <article key={s.id} id={s.id} className="grid scroll-mt-32 items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className={`photo-hover rounded-[4px] lg:col-span-5 ${i % 2 ? 'lg:order-2 lg:col-start-8' : ''}`} data-reveal="zoom">
                <Photo src={s.photo} alt={t(`gallery.alt.${s.photo.match(/([\w-]+)\.webp$/)![1]}`)} sizes="(min-width:1024px) 38vw, 100vw" className="aspect-[4/3] w-full object-cover" />
              </div>
              <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7'}`} data-reveal>
                <div className="flex items-center gap-4"><span className="display text-[3.4rem] leading-none text-ember">{String(i + 1).padStart(2, '0')}</span><Icon name={s.icon} className="h-7 w-7 text-olive" /></div>
                <h3 className="mt-4 text-[2.3rem] sm:text-[2.7rem]">{t(`services.${s.id}.name`)}</h3>
                <p className="mt-4 text-[1.1rem] text-muted">{t(`services.${s.id}.body`)}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-olive py-20 text-[#fbf7ee] lg:py-24">
        <div className="wrap">
          <div className="max-w-3xl" data-reveal>
            <p className="kicker kicker-dark">{t('programs.prioritiesKicker')}</p>
            <h2 className="mt-3 text-[2.4rem] sm:text-5xl">{t('programs.prioritiesTitle')}</h2>
            <p className="mt-4 text-lg text-[#f7f2e7]">{t('programs.prioritiesLead')}</p>
          </div>
          <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {priorities.map((p, i) => (
              <li key={p} className="border-t border-[#fbf7ee]/30 py-6" data-reveal style={{ ['--d' as string]: `${(i % 3) * 70}ms` }}>
                <h3 className="flex items-baseline gap-3 text-[1.6rem] font-bold"><span className="text-[1rem] text-gold">◆</span>{t(`priorities.${p}.t`)}</h3>
                <p className="mt-2 text-[#f7f2e7]">{t(`priorities.${p}.d`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap py-20"><AskStrip title={t('programs.askTitle')} text={t('programs.askText')} /></section>
      <JoinBand />
    </>
  );
}

export function Events() {
  const { t, tv, info } = useLang();
  const [view, setView] = useState<number | null>(null);
  const shots = archive.map((e) => ({ src: e.poster, alt: `${t(`events.list.${e.id}.title`)} (${yearText(e.year, info.locale)})` }));
  return (
    <>
      <PageHero kicker={t('events.kicker')} title={t('events.title')} lead={t('events.lead')} image={photos.events} imageAlt={t('gallery.alt.conference-hall')} />
      <section className="wrap pb-16">
        <div className="rule-double" />
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-[4px] bg-olive p-8 text-[#fbf7ee] sm:p-10" data-reveal>
          <div className="max-w-2xl"><p className="kicker kicker-dark">{t('events.nextTitle')}</p><p className="display mt-3 text-[1.6rem] leading-snug">{t('events.nextText')}</p></div>
          <a href={`mailto:${site.email}?subject=${encodeURIComponent('EPLC events')}`} className="btn btn-gold"><Icon name="calendar" className="h-4 w-4" />{t('events.nextCta')}</a>
        </div>
      </section>
      <section className="wrap pb-20 lg:pb-24">
        <SectionHead kicker={t('events.archiveKicker')} a={t('events.archiveTitle')} lead={t('events.archiveLead')} />
        <ol className="mt-12">
          {archive.map((e, i) => (
            <li key={e.id} id={e.id} className="grid scroll-mt-32 gap-8 border-t border-ink py-10 md:grid-cols-[10rem_1fr_13rem] md:gap-10" data-reveal>
              <p className="display text-[4rem] font-semibold leading-none text-ember">{yearText(e.year, info.locale)}</p>
              <div>
                <h3 className="text-[1.9rem] leading-tight sm:text-[2.3rem]">{t(`events.list.${e.id}.title`)}</h3>
                <dl className="mt-5 grid gap-2 text-[.98rem]">
                  <div className="flex gap-2.5"><dt><Icon name="calendar" className="h-5 w-5 text-olive" /></dt><dd>{dateText(e.date, t, tv)}{'end' in e && e.end ? ` – ${dateText(e.end as string, t, tv)}` : ''} · {t(`events.list.${e.id}.time`)}</dd></div>
                  <div className="flex gap-2.5"><dt><Icon name="pin" className="h-5 w-5 text-olive" /></dt><dd dir="ltr" className="text-start">{e.venue}, Toronto</dd></div>
                </dl>
                <p className="mt-5 max-w-2xl text-muted">{t(`events.list.${e.id}.text`)}</p>
                <p className="mt-4 inline-flex rounded-full bg-sand px-3.5 py-1.5 text-[.82rem] font-semibold text-olive-deep">{t('events.freeNote')}</p>
              </div>
              <button type="button" onClick={() => setView(i)} className="group w-40 self-start md:w-full" aria-label={`${t('ui.viewPoster')}: ${t(`events.list.${e.id}.title`)}`}>
                <div className="rounded-[4px] border border-line bg-paper p-2 shadow-[0_12px_26px_-14px_rgb(107_82_66/.35)] transition group-hover:-translate-y-1">
                  <Photo src={e.poster} alt="" sizes="208px" className="aspect-[300/389] w-full object-cover object-top" />
                </div>
                <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-olive-deep"><Icon name="expand" className="h-4 w-4" />{t('ui.viewPoster')}</span>
              </button>
            </li>
          ))}
        </ol>
      </section>
      {view !== null && <Lightbox shots={shots} index={view} onIndex={setView} onClose={() => setView(null)} />}
      <JoinBand />
    </>
  );
}

const CATS = ['all', 'conferences', 'workshops', 'youth', 'community'] as const;
export function Gallery() {
  const { t, info } = useLang();
  const [cat, setCat] = useState<(typeof CATS)[number]>('all');
  const [view, setView] = useState<number | null>(null);
  const list = gallery.filter((g) => cat === 'all' || g.cat === cat);
  const shots = list.map((g) => ({ src: photoUrl(g.id), alt: t(`gallery.alt.${g.id}`) }));
  return (
    <>
      <PageHero kicker={t('gallery.kicker')} title={t('gallery.title')} lead={t('gallery.lead')} />
      <section className="wrap pb-20 lg:pb-24">
        <div className="rule-double" />
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t('gallery.filters')}>
            {CATS.map((c) => <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{t(`gallery.cats.${c}`)}</button>)}
          </div>
          <p className="text-sm text-soft" aria-live="polite">{t('gallery.count', { n: yearText(list.length, info.locale) })}</p>
        </div>
        <div className="mt-8 columns-2 gap-3 sm:columns-3 lg:columns-4 lg:gap-4">
          {list.map((g, i) => (
            <button key={g.id} type="button" onClick={() => setView(i)} className="photo-hover group relative mb-3 block w-full break-inside-avoid rounded-[4px] lg:mb-4" aria-label={`${t('ui.zoom')}: ${t(`gallery.alt.${g.id}`)}`}>
              <Photo src={photoUrl(g.id)} alt={t(`gallery.alt.${g.id}`)} sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw" className={`w-full object-cover ${i % 5 === 1 ? 'aspect-[3/4]' : i % 5 === 3 ? 'aspect-square' : 'aspect-[4/3]'}`} />
              <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2b231c]/75 to-transparent p-3 pt-10 text-start text-[.8rem] text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">{t(`gallery.alt.${g.id}`)}</span>
            </button>
          ))}
        </div>
      </section>
      {view !== null && <Lightbox shots={shots} index={view} onIndex={setView} onClose={() => setView(null)} />}
      <JoinBand />
    </>
  );
}

export function Faq() {
  const { t, tv } = useLang();
  const items = tv<{ q: string; a: string }[]>('faq.items');
  const links = tv<{ t: string; d: string; u: string }[]>('faq.links');
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHero kicker={t('faq.kicker')} title={t('faq.title')} lead={t('faq.lead')} image={photos.faq} imageAlt={t('gallery.alt.parent-conversation')} />
      <section className="wrap grid gap-14 pb-20 lg:grid-cols-12 lg:pb-24">
        <div className="lg:col-span-8">
          <div className="rule-double" />
          <ul>
            {items.map((it, i) => {
              const on = open === i;
              return (
                <li key={it.q} className="border-b border-line">
                  <h2 className="font-[family-name:var(--font-text)] text-base">
                    <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(on ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-6 text-start">
                      <span className="display text-[1.55rem] font-semibold leading-snug sm:text-[1.8rem]">{it.q}</span>
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-cocoa-rule/40 transition ${on ? 'rotate-45 bg-olive text-[#fbf7ee]' : ''}`}><Icon name="plus" className="h-4 w-4" /></span>
                    </button>
                  </h2>
                  <div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!on} className="pb-7 pe-14 text-[1.07rem] text-muted">{it.a}</div>
                </li>
              );
            })}
          </ul>
        </div>
        <aside className="self-start lg:col-span-4">
          <div className="rounded-[4px] bg-sand p-7" data-reveal>
            <h2 className="text-[1.9rem]">{t('faq.linksTitle')}</h2>
            <ul className="mt-5 space-y-4">
              {links.map((l) => (
                <li key={l.u}><a href={l.u} target="_blank" rel="noopener" className="group block"><span className="flex items-center gap-1.5 font-bold group-hover:text-ember" dir="auto">{l.t}<Icon name="arrowUp" className="flip h-3.5 w-3.5" /></span><span className="text-[.92rem] text-muted">{l.d}</span></a></li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
      <section className="wrap pb-20"><AskStrip title={t('programs.askTitle')} text={t('programs.askText')} /></section>
    </>
  );
}

export function Donate() {
  const { t, tv } = useLang();
  const steps = tv<{ t: string; d: string }[]>('donate.steps');
  const where = tv<string[]>('donate.where');
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* not allowed */ } };
  return (
    <>
      <PageHero kicker={t('donate.kicker')} title={t('donate.title')} lead={t('donate.lead')} image={photos.donate} imageAlt={t('gallery.alt.friends-smiling')} round />
      <section className="wrap pb-20 lg:pb-24">
        <div className="rule-double" />
        <div className="grid gap-12 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-[2.4rem] sm:text-5xl" data-reveal>{t('donate.howTitle')}</h2>
            <ol className="mt-8 space-y-6">
              {steps.map((s, i) => (
                <li key={s.t} className="flex gap-5" data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
                  <span className="display grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ember text-[1.5rem] font-bold text-[#fff7ec]">{i + 1}</span>
                  <div><h3 className="text-[1.6rem] font-bold">{s.t}</h3><p className="mt-1 text-muted">{s.d}</p></div>
                </li>
              ))}
            </ol>
            <div className="mt-10 rounded-[4px] border-2 border-gold-line bg-paper p-6 sm:p-8" data-reveal>
              <p className="kicker">{t('donate.emailLabel')}</p>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <p className="display break-all text-[1.9rem] font-bold sm:text-[2.3rem]" dir="ltr">{site.email}</p>
                <button type="button" onClick={copy} className="btn btn-ring !py-2.5"><Icon name={copied ? 'check' : 'copy'} className="h-4 w-4" />{copied ? t('ui.copied') : t('ui.copy')}</button>
              </div>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent(t('donate.mailSubject'))}`} className="link-line mt-6 text-olive-deep">{t('donate.mailCta')}<Icon name="arrow" className="flip h-4 w-4" /></a>
            </div>
          </div>
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-[4px] bg-olive p-8 text-[#fbf7ee]" data-reveal>
              <h2 className="text-[2rem]">{t('donate.whereTitle')}</h2>
              <ul className="mt-5 space-y-3">{where.map((w) => <li key={w} className="flex gap-3"><Icon name="leaf" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />{w}</li>)}</ul>
            </div>
            <div className="rounded-[4px] bg-sand p-8" data-reveal>
              <h2 className="text-[2rem]">{t('donate.volunteerTitle')}</h2>
              <p className="mt-3 text-muted">{t('donate.volunteerText')}</p>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent(t('donate.volunteerSubject'))}`} className="btn btn-olive mt-6">{t('donate.volunteerCta')}</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export function Contact() {
  const { t, lang } = useLang();
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get('website')) return; // bot
    const body = `${f.get('message')}\n\n${f.get('name')}\n${f.get('email')}${f.get('phone') ? `\n${f.get('phone')}` : ''}`;
    if (site.formKey) {
      setState('sending');
      try {
        const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ access_key: site.formKey, subject: `EPLC website: ${f.get('subject')}`, from_name: f.get('name'), email: f.get('email'), phone: f.get('phone'), message: f.get('message') }) });
        setState(r.ok ? 'sent' : 'error');
        if (r.ok) e.currentTarget.reset();
      } catch { setState('error'); }
      return;
    }
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(String(f.get('subject') || 'EPLC'))}&body=${encodeURIComponent(body)}`;
  };
  return (
    <>
      <PageHero kicker={t('contact.kicker')} title={t('contact.title')} lead={t('contact.lead')} image={photos.contact} imageAlt={t('gallery.alt.warm-welcome')} />
      <section className="wrap pb-20 lg:pb-24">
        <div className="rule-double" />
        <div className="grid gap-12 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-[2.4rem]" data-reveal>{t('contact.formTitle')}</h2>
            <form onSubmit={submit} className="relative mt-7 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-semibold">{t('contact.name')}<input name="name" required autoComplete="name" className="field" /></label>
              <label className="grid gap-1.5 text-sm font-semibold">{t('contact.email')}<input name="email" type="email" required autoComplete="email" dir="ltr" className="field" /></label>
              <label className="grid gap-1.5 text-sm font-semibold">{t('contact.phone')}<input name="phone" type="tel" autoComplete="tel" dir="ltr" className="field" /></label>
              <label className="grid gap-1.5 text-sm font-semibold">{t('contact.subject')}<input name="subject" required className="field" /></label>
              <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">{t('contact.message')}<textarea name="message" required rows={6} className="field" /></label>
              <label className="form-guard" aria-hidden>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <button type="submit" disabled={state === 'sending'} className="btn btn-olive">{state === 'sending' ? t('contact.sending') : t('contact.send')}<Icon name="arrow" className="flip h-4 w-4" /></button>
                {!site.formKey && <p className="text-sm text-soft">{t('contact.formNote')}</p>}
              </div>
              {state === 'sent' && <p role="status" className="font-semibold text-olive-deep sm:col-span-2">{t('contact.sent')}</p>}
              {state === 'error' && <p role="alert" className="font-semibold text-ember-deep sm:col-span-2">{t('contact.error')}</p>}
            </form>
          </div>
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-[4px] bg-sand p-8" data-reveal>
              <h2 className="text-[2rem]">{t('contact.detailsTitle')}</h2>
              <ul className="mt-6 space-y-5">
                <li className="flex gap-3.5"><Icon name="pin" className="mt-1 h-5 w-5 shrink-0 text-olive" /><div><p className="text-sm font-bold">{t('ui.address')}</p><p dir="ltr" className="text-start">{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postal}</p><a href={site.map} target="_blank" rel="noopener" className="mt-1 inline-block text-sm font-bold text-olive-deep underline">{t('ui.openMap')}</a></div></li>
                <li className="flex gap-3.5"><Icon name="phone" className="mt-1 h-5 w-5 shrink-0 text-olive" /><div><p className="text-sm font-bold">{t('ui.phone')}</p><a href={`tel:${site.phone.tel}`} dir="ltr" className="text-[1.15rem] font-semibold hover:text-ember">{site.phone.display}</a></div></li>
                <li className="flex gap-3.5"><Icon name="mail" className="mt-1 h-5 w-5 shrink-0 text-olive" /><div className="min-w-0"><p className="text-sm font-bold">{t('ui.email')}</p><a href={`mailto:${site.email}`} className="break-all text-[1.05rem] font-semibold hover:text-ember">{site.email}</a></div></li>
              </ul>
            </div>
            <div className="rounded-[4px] bg-olive p-8 text-[#fbf7ee]" data-reveal>
              <h2 className="text-[2rem]">{t('contact.visitTitle')}</h2>
              <p className="mt-3 text-[#f7f2e7]">{t('contact.visitText')}</p>
              <h3 className="mt-6 font-[family-name:var(--font-text)] text-sm font-bold text-[#fbf7ee] underline decoration-gold decoration-2 underline-offset-4">{t('ui.hours')}</h3>
              <dl className="mt-2 space-y-1.5">{site.hours.map((h) => <div key={h.days} className="flex justify-between gap-4 border-b border-white/15 pb-1.5"><dt>{t(`days.${h.days}`)}</dt><dd dir="ltr">{timeText(h.open, lang)} – {timeText(h.close, lang)}</dd></div>)}</dl>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export function Legal({ k }: { k: 'privacy' | 'accessibility' }) {
  const { t, tv } = useLang();
  return (
    <>
      <PageHero title={t(`legal.${k}Title`)} lead={t(`legal.${k}Lead`)} />
      <section className="wrap pb-24"><div className="rule-double" /><div className="max-w-3xl space-y-5 pt-10 text-[1.08rem] text-muted">{tv<string[]>(`legal.${k}`).map((p) => <p key={p}>{p}</p>)}</div></section>
    </>
  );
}

export function NotFound() {
  const { t, to } = useLang();
  return (
    <section className="wrap py-28 text-center">
      <p className="display text-[7rem] leading-none text-gold-line">404</p>
      <h1 className="mt-4 text-5xl">{t('notFound.title')}</h1>
      <p className="mx-auto mt-4 max-w-lg text-muted">{t('notFound.text')}</p>
      <Link to={to('/')} className="btn btn-olive mt-8">{t('ui.backHome')}</Link>
    </section>
  );
}
