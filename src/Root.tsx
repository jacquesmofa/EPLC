import { useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { CODES } from './lib/i18n';
import { Header, Footer } from './components/Chrome';
import { HeadSync, useReveal, ScrollProgress } from './components/Bits';
import Home from './pages/Home';
import { About, Board, Partners } from './pages/About';
import { Programs, Events, Gallery, Faq, Donate, Contact, Legal, NotFound } from './pages/Other';

const PAGES: [string, React.ReactNode][] = [
  ['', <Home />], ['/about', <About />], ['/board', <Board />], ['/partners', <Partners />], ['/programs', <Programs />],
  ['/events', <Events />], ['/gallery', <Gallery />], ['/faq', <Faq />], ['/donate', <Donate />], ['/contact', <Contact />],
  ['/privacy', <Legal k="privacy" />], ['/accessibility', <Legal k="accessibility" />],
];

export default function Root() {
  useReveal();
  // After the first page, each new page fades in (the first one is already on screen from the prerendered HTML).
  const { pathname } = useLocation();
  const first = useRef(pathname);
  const moved = useRef(false);
  if (pathname !== first.current) moved.current = true;
  return (
    <>
      <HeadSync />
      <ScrollProgress />
      <Header />
      <main id="main" tabIndex={-1} key={moved.current ? pathname : undefined} className={`outline-none ${moved.current ? 'page-in' : ''}`}>
        <Routes>
          {PAGES.flatMap(([p, el]) => CODES.map((l) => <Route key={l + p} path={l === 'en' ? p || '/' : `/${l}${p}`} element={el} />))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
