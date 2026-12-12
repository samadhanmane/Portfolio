import React, { useEffect, useState } from 'react';
import { StudioTheme, StudioThemeContext } from '../hooks/useStudioTheme';

export const StudioThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<StudioTheme>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('theme-switching');
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#09090B' : '#EFECE4');
    }

    try {
      localStorage.setItem('sm-studio-night-default', theme);
    } catch {
      // ignore storage error
    }

    void root.offsetHeight;
    const raf = requestAnimationFrame(() => root.classList.remove('theme-switching'));
    return () => cancelAnimationFrame(raf);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <StudioThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </StudioThemeContext.Provider>
  );
};

export default StudioThemeProvider;
