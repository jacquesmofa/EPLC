import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LANGS, useLang } from '../lib/i18n';
import { site, photos, services, gallery, archive, board, voices, affiliates, funders, yearText, photoUrl } from '../lib/content';
import { Wreath, SectionHead, JoinBand, yearsSince } from '../components/Bits';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import Lightbox from '../components/Lightbox';

const CATS = ['all', 'conferences', 'workshops', 'youth', 'community'] as const;

export default function Home() {
  const { t, tv, to, info } = useLang();
  const [cat, setCat] = useState<(typeof CATS)[number]>('all');
  const [view, setView] = useState<number | null>(null);
  const shots = gallery.filter((g) => cat === 'all' || g.cat === cat).slice(0, 11);
  const lb = shots.map((g) => ({ src: photoUrl(g.id), alt: t(`gallery.alt.${g.id}`) }));
  const values = tv<{ t: string; d: string }[]>('home.values');
  const years = yearsSince(site.founded);

  return (
    <>
      {/* Lead story: front-page headline + the olive wreath */}
      <section className="wrap grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:pb-24">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1" data-reveal>
            <span className="kicker">{t('home.kicker')}</span>
            <span lang="ti" className="font-['Noto_Serif_Ethiopic'] text-[.95rem] text-soft">{LANGS.find((l) => l.code === 'ti')?.welcome}</span>
          </div>
          <h1 className="hero-title mt-5 text-[3.1rem] sm:text-7xl lg:text-[5.6rem] xl:text-[6rem]" data-reveal style={{ ['--d' as string]: '80ms' }}>
            {t('home.titleA')} <em className="text-olive">{t('home.titleB')}</em>
          </h1>
          <p className="mt-7 max-w-[38rem] text-lg text-muted sm:text-[1.2rem]" data-reveal style={{ ['--d' as string]: '160ms' }}>{t('home.lead')}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4" data-reveal style={{ ['--d' as string]: '240ms' }}>
            <Link to={to('/programs')} className="btn btn-olive">{t('home.ctaSupport')}</Link>
            <Link to={to('/events')} className="link-line text-olive-deep">{t('home.ctaEvents')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
          </div>
        </div>
        <figure className="mx-auto w-full max-w-[25rem] sm:max-w-[30rem] lg:col-span-5">
          <Wreath src={photos.hero} alt={t('home.heroCaption')} priority seal={{ big: yearText(years, info.locale), small: t('home.sealYears') }} />
          <figcaption className="mx-auto mt-3 w-fit border-s-[3px] border-ember ps-2.5 text-[.8rem] text-soft">{t('home.heroCaption')}</figcaption>
        </figure>
      </section>

      {/* Vision + three values */}
      <section className="border-b border-line">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7" data-reveal>
            <p className="kicker">{t('home.visionKicker')}</p>
            <p className="display mt-4 text-[2.2rem] leading-[1.12] sm:text-[2.9rem]">“{t('home.visionA')} <em className="text-olive">{t('home.visionB')}</em>”</p>
          </div>
          <div className="grid content-end gap-6 sm:grid-cols-3 lg:col-span-5">
            {values.map((v, i) => (
              <div key={v.t} className="border-t-2 border-cocoa-rule pt-3" data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
                <p className="display text-[1.7rem] font-bold">{v.t}</p>
                <p className="mt-1 text-[.92rem] text-muted">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Numbered services */}
      <section className="wrap py-20 lg:py-24">
        <SectionHead a={t('home.servicesTitleA')} b={t('home.servicesTitleB')} link={{ to: to('/programs'), label: t('ui.allPrograms') }} />
        <div className="mt-10 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((s, i) => (
            <article key={s.id} className="group border-t border-ink pt-5" data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
              <p className="display text-[3.6rem] leading-none text-ember">{yearText(i + 1, info.locale).padStart(2, yearText(0, info.locale))}</p>
              <h3 className="mt-3 text-[1.9rem] font-bold">{t(`services.${s.id}.short`)}</h3>
              <p className="mt-2 text-muted">{t(`services.${s.id}.teaser`)}</p>
              <Link to={`${to('/programs')}#${s.id}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-olive-deep group-hover:text-ember">{t(`services.${s.id}.name`)}<Icon name="arrow" className="flip h-3.5 w-3.5" /></Link>
            </article>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="wrap pb-20 lg:pb-24">
        <div className="rule-top flex flex-wrap items-end justify-between gap-5 pt-5">
          <div data-reveal>
            <p className="kicker">{t('home.galleryKicker')}</p>
            <h2 className="mt-3 text-[2.4rem] sm:text-5xl lg:text-[3.5rem]">{t('home.galleryTitleA')} <em className="text-olive">{t('home.galleryTitleB')}</em></h2>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label={t('gallery.filters')}>
            {CATS.map((c) => <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{t(`gallery.cats.${c}`)}</button>)}
          </div>
        </div>
        <div className="mt-7 grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] md:grid-cols-4 lg:auto-rows-[14.5rem] lg:gap-3.5">
          {shots.map((g, i) => (
            <button key={g.id} type="button" onClick={() => setView(i)} aria-label={`${t('ui.zoom')}: ${t(`gallery.alt.${g.id}`)}`}
              className={`photo-hover rounded-[4px] ${cat === 'all' && i === 0 ? 'col-span-2 row-span-2' : ''} ${cat === 'all' && i === 3 ? 'md:col-span-2' : ''}`}>
              <Photo src={photoUrl(g.id)} alt={t(`gallery.alt.${g.id}`)} sizes="(min-width:768px) 25vw, 50vw" className="h-full w-full object-cover" />
            </button>
          ))}
          <div className={`flex flex-col justify-end rounded-[4px] bg-olive p-5 text-[#fbf7ee] ${cat === 'all' ? 'col-span-2 md:col-span-1' : 'col-span-2'}`}>
            <p className="card-quote text-[1.45rem] leading-snug">{t('home.galleryQuote')}</p>
          </div>
        </div>
        <div className="mt-8 flex justify-center"><Link to={to('/gallery')} className="btn btn-ring">{t('ui.openGallery')}<Icon name="arrow" className="flip h-4 w-4" /></Link></div>
      </section>
      {view !== null && <Lightbox shots={lb} index={view} onIndex={setView} onClose={() => setView(null)} />}

      {/* Archive of event posters */}
      <section className="bg-sand py-20 lg:py-24">
        <div className="wrap">
          <SectionHead a={t('home.archiveTitleA')} b={t('home.archiveTitleB')} lead={t('home.archiveLead')} link={{ to: to('/events'), label: t('nav.events') }} />
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {[...archive].reverse().map((e, i) => (
              <Link key={e.id} to={`${to('/events')}#${e.id}`} className="group block" data-reveal style={{ ['--d' as string]: `${i * 70}ms` }}>
                <div className="rounded-[4px] border border-line bg-paper p-2.5 shadow-[0_12px_26px_-14px_rgb(107_82_66/.35)] transition group-hover:-translate-y-1">
                  <Photo src={e.poster} alt={`${t(`events.list.${e.id}.title`)}, ${yearText(e.year, info.locale)}`} sizes="(min-width:1024px) 15vw, 45vw" className="aspect-[300/389] w-full object-cover object-top" />
                </div>
                <p className="display mt-3 text-[1.9rem] font-bold leading-none text-ember">{yearText(e.year, info.locale)}</p>
                <p className="mt-1 font-bold leading-snug">{t(`events.list.${e.id}.title`).split(':')[0]}</p>
                <p className="text-[.82rem] text-soft">{e.venue.split(',')[0]}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="wrap py-20 lg:py-24">
        <div className="flex flex-wrap items-center gap-10 rounded-[4px] bg-sand p-8 sm:p-12" data-reveal>
          <div className="mx-auto w-44 shrink-0 sm:w-52"><Photo src={board[0].photo} alt={board[0].name} sizes="208px" className="aspect-square w-full rounded-full object-cover shadow-[0_0_0_6px_var(--color-sand),0_0_0_8px_var(--color-leaf)]" /></div>
          <blockquote className="min-w-[16rem] flex-1">
            <p className="card-quote text-[1.6rem] leading-snug sm:text-[2rem]">{t('home.founderQuote')}</p>
            <footer className="mt-5"><p className="font-bold">{board[0].name}</p><p className="text-sm text-soft">{t('home.founderRole')}</p></footer>
          </blockquote>
        </div>
      </section>

      {/* Voices */}
      <section className="wrap pb-20 lg:pb-24">
        <SectionHead kicker={t('home.voicesKicker')} a={t('home.voicesTitleA')} b={t('home.voicesTitleB')} />
        <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">
          {voices.map((v, i) => (
            <figure key={v.id} className={`border-t border-ink pt-6 ${i % 2 ? 'md:mt-14' : ''}`} data-reveal style={{ ['--d' as string]: `${(i % 2) * 100}ms` }}>
              <span aria-hidden className="display block text-[4.5rem] leading-[.6] text-gold">“</span>
              <blockquote className="card-quote mt-3 text-[1.45rem] leading-snug sm:text-[1.65rem]">{t(`voices.${v.id}.quote`)}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                {v.photo ? <Photo src={v.photo} alt="" sizes="48px" className="h-12 w-12 rounded-full object-cover" /> : <span aria-hidden className="display grid h-12 w-12 place-items-center rounded-full bg-sand text-xl font-bold text-olive-deep">{v.name[0]}</span>}
                <span><span className="block font-bold" dir="ltr">{v.name}</span><span className="block text-sm text-soft">{t(`voices.${v.id}.role`)}</span></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Board strip */}
      <section className="wrap pb-20 lg:pb-24">
        <div className="flex flex-wrap items-end gap-10">
          <div className="min-w-[16rem] flex-1" data-reveal>
            <p className="kicker">{t('home.boardKicker')}</p>
            <h2 className="mt-3 text-[2.2rem] leading-[1.08] sm:text-[2.8rem]">{t('home.boardTitle')}</h2>
          </div>
          <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4 lg:w-auto lg:flex-[2]">
            {board.slice(1, 4).map((p) => (
              <Link key={p.id} to={`${to('/board')}#${p.id}`} className="group" data-reveal>
                <div className="photo-hover rounded-[4px]"><Photo src={p.photo} alt={p.name} sizes="(min-width:1024px) 12vw, 45vw" className="aspect-square w-full object-cover" /></div>
                <p className="mt-2 font-bold" dir="ltr">{p.name}</p>
                <p className="text-[.82rem] text-soft">{t(`board.people.${p.id}.role`)}</p>
              </Link>
            ))}
            <Link to={to('/board')} className="flex aspect-square flex-col justify-end rounded-[4px] border border-gold-line p-4 hover:bg-sand">
              <span className="display text-[1.5rem] font-bold leading-tight">{t('home.boardAll')}</span>
              <span className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-olive-deep">{t('nav.board')}<Icon name="arrow" className="flip h-3.5 w-3.5" /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* Affiliates & funders */}
      <section className="border-y border-line bg-paper py-16">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
            <div><p className="kicker">{t('home.partnersKicker')}</p><h2 className="mt-3 max-w-2xl text-[1.9rem] leading-tight sm:text-[2.3rem]">{t('home.partnersTitle')}</h2></div>
            <Link to={to('/partners')} className="link-line text-olive-deep">{t('nav.partners')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
          </div>
          <div className="logo-rows mt-10 space-y-5" dir="ltr">
            {[[...funders, ...affiliates.slice(0, 3)], affiliates.slice(3)].map((row, r) => (
              <div key={r} className="logo-mask overflow-hidden">
                <ul className={`logo-track flex w-max items-center ${r ? 'logo-track-rev' : ''}`}>
                  {[0, 1].map((copy) => row.map((p) => (
                    <li key={`${copy}-${p.name}`} className="shrink-0 px-3" aria-hidden={copy ? true : undefined}>
                      {p.url ? (
                        <a href={p.url} target="_blank" rel="noopener" tabIndex={copy ? -1 : undefined} title={p.name}
                          className="grid h-24 w-52 place-items-center rounded-[4px] border border-line bg-white px-5 transition hover:-translate-y-0.5 hover:border-gold-line hover:shadow-[0_10px_24px_-16px_rgb(107_82_66/.5)]">
                          <img src={p.logo} alt={copy ? '' : `${p.name} (${t('ui.visitSite')})`} width={250} height={125} loading="lazy" className="max-h-16 w-auto object-contain" />
                        </a>
                      ) : (
                        <span title={p.name} className="grid h-24 w-52 place-items-center rounded-[4px] border border-line bg-white px-5">
                          <img src={p.logo} alt={copy ? '' : p.name} width={250} height={125} loading="lazy" className="max-h-16 w-auto object-contain" />
                        </span>
                      )}
                    </li>
                  )))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-20 lg:pt-24"><JoinBand /></div>
    </>
  );
}
