import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
// Fonts served from this site (nothing loaded from other servers). Browsers download only the letters a page uses.
import '@fontsource/cormorant/500.css';
import '@fontsource/cormorant/600.css';
import '@fontsource/cormorant/700.css';
import '@fontsource/cormorant/500-italic.css';
import '@fontsource/cormorant/600-italic.css';
import '@fontsource/schibsted-grotesk/400.css';
import '@fontsource/schibsted-grotesk/500.css';
import '@fontsource/schibsted-grotesk/600.css';
import '@fontsource/schibsted-grotesk/700.css';
import '@fontsource/schibsted-grotesk/800.css';
import '@fontsource/amiri/400.css';
import '@fontsource/amiri/700.css';
import '@fontsource/noto-kufi-arabic/400.css';
import '@fontsource/noto-kufi-arabic/600.css';
import '@fontsource/noto-kufi-arabic/700.css';
import '@fontsource/noto-serif-ethiopic/400.css';
import '@fontsource/noto-serif-ethiopic/600.css';
import '@fontsource/noto-serif-ethiopic/700.css';
import './index.css';
import App from './App';
import { langOf, loadLang } from './lib/i18n';
import { BASE } from './lib/base';

const root = document.getElementById('root')!;
const path = (BASE && window.location.pathname.startsWith(BASE) ? window.location.pathname.slice(BASE.length) : window.location.pathname).replace(/\/+$/, '') || '/';
// Load this page's language first, then take over the prerendered HTML.
loadLang(langOf(path)).then(() => {
  const app = <StrictMode><App /></StrictMode>;
  if (root.hasChildNodes() && root.dataset.path === path) hydrateRoot(root, app);
  else { root.replaceChildren(); createRoot(root).render(app); }
});
