import React, { useEffect, useState } from 'react';
import { StudioTheme, StudioThemeContext } from '../hooks/useStudioTheme';

const THEME_STORAGE_KEY = 'sm-studio-night-default';

const applyThemeToDom = (next: StudioTheme, animateLock: boolean) => {
  const root = document.documentElement;
  if (animateLock) root.classList.add('theme-switching');
  root.setAttribute('data-theme', next);
  root.classList.toggle('dark', next === 'dark');
  root.style.colorScheme = next;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', next === 'dark' ? '#09090B' : '#DDD5C5');
  }

  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // ignore storage error
  }

  if (animateLock) {
    void root.offsetHeight;
    requestAnimationFrame(() => root.classList.remove('theme-switching'));
  }
};

export const StudioThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<StudioTheme>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    applyThemeToDom(theme, true);
  }, [theme]);

  useEffect(() => {
    const syncFromStorage = () => {
      try {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        const resolved: StudioTheme = saved === 'light' ? 'light' : 'dark';
        setTheme(resolved);
      } catch {
        // ignore storage error
      }
    };
    window.addEventListener('storage', syncFromStorage);
    window.addEventListener('pageshow', syncFromStorage);
    return () => {
      window.removeEventListener('storage', syncFromStorage);
      window.removeEventListener('pageshow', syncFromStorage);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: StudioTheme = prev === 'dark' ? 'light' : 'dark';
      // Persist and sync DOM immediately before any fast reload / bfcache capture
      applyThemeToDom(next, false);
      return next;
    });
  };

  return (
    <StudioThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </StudioThemeContext.Provider>
  );
};

export default StudioThemeProvider;
