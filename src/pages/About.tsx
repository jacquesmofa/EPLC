import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { photos, board, affiliates, funders, site } from '../lib/content';
import { PageHero, SectionHead, JoinBand, Wreath } from '../components/Bits';
import Photo from '../components/Photo';
import Icon from '../components/Icon';

export function About() {
  const { t, tv, to } = useLang();
  const story = tv<string[]>('about.story');
  const values = tv<{ t: string; d: string }[]>('about.values');
  const objectives = tv<string[]>('about.objectives');
  const strategic = tv<string[]>('about.strategic');
  const guided = tv<string[]>('about.guided');
  return (
    <>
      <PageHero kicker={t('about.kicker')} title={t('about.title')} lead={t('about.lead')} image={photos.about} imageAlt={t('gallery.alt.families-and-children')} round />

      {/* Story */}
      <section className="border-t border-line">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <SectionHead kicker={t('about.storyKicker')} a={t('about.storyTitleA')} b={t('about.storyTitleB')} />
            <div className="mt-10 grid grid-cols-2 gap-3">
              {photos.aboutStory.map((p, i) => <Photo key={p} src={p} alt={t(`gallery.alt.${i ? 'settlement-worker' : 'conference-hall'}`)} sizes="(min-width:1024px) 18vw, 45vw" className={`aspect-[4/5] w-full rounded-[4px] object-cover ${i ? 'mt-10' : ''}`} />)}
            </div>
          </div>
          <div className="space-y-6 text-[1.13rem] text-muted lg:col-span-6 lg:col-start-7 lg:pt-16">
            {story.map((p, i) => <p key={i} data-reveal className={i === 0 ? 'display text-[1.6rem] leading-snug text-ink sm:text-[1.9rem]' : ''}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* Vision / mission / tagline */}
      <section className="bg-olive text-[#fbf7ee]">
        <div className="wrap grid gap-10 py-20 md:grid-cols-3 lg:py-24">
          {(['vision', 'mission', 'tagline'] as const).map((k, i) => (
            <div key={k} className="border-t border-[#fbf7ee]/40 pt-5" data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
              <p className="kicker !text-gold">{t(`about.${k}Kicker`)}</p>
              <p className={`display mt-4 leading-snug ${k === 'mission' ? 'text-[1.55rem]' : 'text-[1.9rem]'}`}>{k !== 'mission' ? <em>{t(`about.${k}`)}</em> : t(`about.${k}`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="wrap py-20 lg:py-24">
        <SectionHead kicker={t('about.valuesKicker')} a={t('about.valuesTitle')} />
        <ol className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <li key={v.t} className="flex gap-5 border-t border-line py-6" data-reveal style={{ ['--d' as string]: `${(i % 3) * 70}ms` }}>
              <span className="display w-9 shrink-0 text-[1.7rem] font-semibold text-ember">{String(i + 1).padStart(2, '0')}</span>
              <div><h3 className="text-[1.65rem] font-bold">{v.t}</h3><p className="mt-1.5 text-[.97rem] text-muted">{v.d}</p></div>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[4px] bg-sand px-6 py-5" data-reveal>
          <p className="font-bold">{t('about.guidedTitle')}</p>
          {guided.map((g) => <span key={g} className="display flex items-center gap-2 text-[1.45rem]"><span className="text-[.8rem] text-gold">◆</span>{g}</span>)}
        </div>
      </section>

      {/* Objectives + languages */}
      <section className="bg-sand">
        <div className="wrap grid gap-14 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <SectionHead kicker={t('about.objectivesKicker')} a={t('about.objectivesTitle')} />
            <ul className="mt-8 space-y-4">
              {objectives.map((o) => <li key={o} className="flex gap-3.5 text-[1.05rem]" data-reveal><Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-olive" />{o}</li>)}
            </ul>
          </div>
          <aside className="self-start rounded-[4px] bg-paper p-8 lg:col-span-5" data-reveal>
            <p className="kicker">{t('about.languagesKicker')}</p>
            <h3 className="mt-3 text-[2rem]">{t('about.languagesTitle')}</h3>
            <p className="mt-4 text-muted">{t('about.languagesText')}</p>
            <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[1.35rem]">
              <span lang="ar" dir="rtl" className="font-['Amiri']">العربية</span><span lang="ti" className="font-['Noto_Serif_Ethiopic'] text-[1.15rem]">ትግርኛ</span><span lang="tig" className="font-['Noto_Serif_Ethiopic'] text-[1.15rem]">ትግሬ</span><span className="display">English</span><span className="display italic">Français</span>
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <Link to={to('/board')} className="link-line w-fit text-olive-deep">{t('about.boardLink')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
              <Link to={to('/partners')} className="link-line w-fit text-olive-deep">{t('about.partnersLink')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Strategic priorities */}
      <section className="wrap py-20 lg:py-24">
        <SectionHead kicker={t('about.prioritiesKicker')} a={t('about.prioritiesTitle')} lead={t('about.prioritiesLead')} />
        <ol className="mt-10 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
          {strategic.map((s, i) => (
            <li key={s} className="flex gap-4 border-t border-line py-4" data-reveal>
              <span className="display text-[1.3rem] font-semibold text-gold-line">{String(i + 1).padStart(2, '0')}</span><span>{s}</span>
            </li>
          ))}
        </ol>
      </section>
      <JoinBand />
    </>
  );
}

export function Board() {
  const { t, tv, to } = useLang();
  const [open, setOpen] = useState<string | null>(null);
  const intro = tv<string[]>('board.intro');
  return (
    <>
      <PageHero kicker={t('board.kicker')} title={t('board.title')} lead={t('board.lead')} crumbs={[{ to: to('/about'), label: t('nav.about') }]} />
      <section className="wrap pb-6">
        <div className="rule-double" />
        <div className="grid gap-8 pt-10 text-[1.08rem] text-muted md:grid-cols-2">{intro.map((p) => <p key={p} data-reveal>{p}</p>)}</div>
      </section>
      <section className="wrap py-16 lg:py-20">
        {/* Founder, set apart in the wreath */}
        <article id={board[0].id} className="grid scroll-mt-32 items-center gap-10 border-b border-line pb-16 lg:grid-cols-12">
          <div className="mx-auto w-full max-w-[22rem] lg:col-span-4"><Wreath src={board[0].photo} alt={board[0].name} /></div>
          <div className="lg:col-span-8">
            <p className="kicker">{t(`board.people.${board[0].id}.role`)}</p>
            <h2 className="mt-3 text-5xl sm:text-6xl" dir="ltr">{board[0].name}</h2>
            <div className="mt-6 space-y-4 text-[1.05rem] text-muted">{tv<string[]>(`board.people.${board[0].id}.bio`).map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        </article>
        <div className="grid gap-x-10 gap-y-14 pt-16 md:grid-cols-2">
          {board.slice(1).map((p) => {
            const bio = tv<string[]>(`board.people.${p.id}.bio`);
            const isOpen = open === p.id;
            return (
              <article key={p.id} id={p.id} className="grid scroll-mt-32 gap-6 sm:grid-cols-[11rem_1fr]" data-reveal>
                <Photo src={p.photo} alt={p.name} sizes="176px" className="aspect-square w-40 rounded-[4px] object-cover sm:w-full" />
                <div>
                  <p className="kicker">{t(`board.people.${p.id}.role`)}</p>
                  <h2 className="mt-2 text-[2.2rem]" dir="ltr">{p.name}</h2>
                  <p className="mt-2 font-semibold text-ink">{t(`board.people.${p.id}.short`)}</p>
                  <div className="mt-3 space-y-3 text-muted">{(isOpen ? bio : bio.slice(0, 1)).map((b) => <p key={b}>{b}</p>)}</div>
                  {bio.length > 1 && <button type="button" onClick={() => setOpen(isOpen ? null : p.id)} aria-expanded={isOpen} className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-olive-deep hover:text-ember">{isOpen ? t('ui.hideBio') : t('ui.readBio')}<Icon name="down" className={`h-4 w-4 transition ${isOpen ? 'rotate-180' : ''}`} /></button>}
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <JoinBand />
    </>
  );
}

function LogoWall({ list }: { list: { name: string; logo: string; url?: string }[] }) {
  const { t } = useLang();
  return (
    <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {list.map((p) => {
        const inner = <><img src={p.logo} alt="" width={250} height={125} loading="lazy" className="mx-auto h-20 w-auto object-contain mix-blend-multiply" /><span className="mt-3 block text-center text-[.88rem] font-semibold leading-snug" dir="ltr">{p.name}</span></>;
        return (
          <li key={p.name} data-reveal>
            {p.url ? <a href={p.url} target="_blank" rel="noopener" className="block h-full rounded-[4px] border border-line bg-paper p-5 transition hover:-translate-y-0.5 hover:border-gold-line" aria-label={`${p.name} (${t('ui.visitSite')})`}>{inner}</a>
              : <div className="h-full rounded-[4px] border border-line bg-paper p-5">{inner}</div>}
          </li>
        );
      })}
    </ul>
  );
}

export function Partners() {
  const { t, to } = useLang();
  return (
    <>
      <PageHero kicker={t('partners.kicker')} title={t('partners.title')} lead={t('partners.lead')} image={photos.partners} imageAlt={t('gallery.alt.resource-table')} crumbs={[{ to: to('/about'), label: t('nav.about') }]} />
      <section className="wrap pb-16">
        <div className="rule-double" />
        <div className="grid gap-6 pt-10 lg:grid-cols-12"><h2 className="text-4xl sm:text-5xl lg:col-span-4" data-reveal>{t('partners.affiliatesTitle')}</h2><p className="text-[1.08rem] text-muted lg:col-span-7 lg:col-start-6" data-reveal>{t('partners.affiliatesText')}</p></div>
        <LogoWall list={affiliates} />
      </section>
      <section className="bg-sand py-16 lg:py-20">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12"><h2 className="text-4xl sm:text-5xl lg:col-span-4" data-reveal>{t('partners.fundersTitle')}</h2><p className="text-[1.08rem] text-muted lg:col-span-7 lg:col-start-6" data-reveal>{t('partners.fundersText')}</p></div>
          <LogoWall list={funders} />
        </div>
      </section>
      <section className="wrap py-20">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-ink pt-8" data-reveal>
          <div className="max-w-2xl"><h2 className="text-[2.2rem]">{t('partners.joinTitle')}</h2><p className="mt-3 text-muted">{t('partners.joinText')}</p></div>
          <a href={`mailto:${site.email}?subject=${encodeURIComponent('Partnership with EPLC')}`} className="btn btn-olive"><Icon name="mail" className="h-4 w-4" />{t('ui.writeUs')}</a>
        </div>
      </section>
    </>
  );
}
