import {StrictMode, Suspense, lazy, useCallback, useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {Theme} from '@astryxdesign/core/theme';
import {themes, defaultThemeSlug} from './astryx-themes';
import App from './App.tsx';
import type {Mode} from './ui';

const KEY = 'souba-mode';

// /links is a separate, light page for the link in bio. Everything else is the portfolio.
const LinksPage = lazy(() => import('./LinksPage'));
const isLinksPage = window.location.pathname.replace(/\/+$/, '') === '/links';

// Storage can be blocked (privacy settings); fall back to memory instead of crashing.
function readMode(): Mode {
  try {
    return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function Root() {
  const [mode, setMode] = useState<Mode>(readMode);
  const toggle = useCallback(() => setMode((m) => (m === 'dark' ? 'light' : 'dark')), []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, mode);
    } catch {
      // Not persisted; the switch still works for this visit.
    }
    document.documentElement.style.colorScheme = mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'dark' ? '#070b1a' : '#e8ebfa');
  }, [mode]);

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      {isLinksPage ? (
        <Suspense fallback={null}>
          <LinksPage mode={mode} onToggleMode={toggle} />
        </Suspense>
      ) : (
        <App mode={mode} onToggleMode={toggle} />
      )}
    </Theme>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
