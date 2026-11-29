import {StrictMode, useCallback, useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {Theme} from '@astryxdesign/core/theme';
import {themes, defaultThemeSlug} from './astryx-themes';
import App from './App.tsx';
import type {Mode} from './ui';

const KEY = 'souba-mode';

function Root() {
  const [mode, setMode] = useState<Mode>(() => (localStorage.getItem(KEY) === 'light' ? 'light' : 'dark'));
  const toggle = useCallback(() => setMode((m) => (m === 'dark' ? 'light' : 'dark')), []);

  useEffect(() => {
    localStorage.setItem(KEY, mode);
    document.documentElement.style.colorScheme = mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'dark' ? '#070b1a' : '#e8ebfa');
  }, [mode]);

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      <App mode={mode} onToggleMode={toggle} />
    </Theme>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
