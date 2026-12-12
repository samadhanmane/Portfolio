import React, { useEffect, useRef, useState } from 'react';
import { DownloadSimple, List, Moon, Sun, X } from '@phosphor-icons/react';
import { useLocation, useNavigate } from 'react-router-dom';
import { studioProfile } from '../data/studioData';
import { useStudioTheme } from '../hooks/useStudioTheme';

const CHAPTERS = [
  { num: '01', label: 'Experience', id: 'experience' },
  { num: '02', label: 'Work', id: 'work' },
  { num: '03', label: 'Ledger', id: 'ledger' },
  { num: '04', label: 'Stack', id: 'stack' },
  { num: '05', label: 'Contact', id: 'contact' },
] as const;

export const StudioNav: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const { theme, toggleTheme } = useStudioTheme();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, y / max)));
      if (y < 220) {
        setActiveId('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveId('');
      return;
    }
    const els = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (e): e is HTMLElement => Boolean(e)
    );
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const jump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 80);
      return;
    }
    document.getElementById(id)?.scrollIntoView();
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <>
      <a href="#studio-main" className="skip-link">
        Skip to content
      </a>

      <header className="fixed top-0 inset-x-0 z-50 bg-plaster/90 backdrop-blur-md border-b border-rule">
        {/* rauno.me inspired top ruler progress ticks */}
        <div className="relative h-1.5 w-full bg-stone/70 overflow-hidden" aria-hidden="true">
          <div
            className="h-full bg-klein origin-left"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        <div className="max-w-[82rem] mx-auto px-4 sm:px-6 lg:px-10 h-14 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              if (location.pathname !== '/') {
                navigate('/');
              } else {
                window.scrollTo({ top: 0 });
                history.replaceState(null, '', '/');
              }
            }}
            className="inline-flex items-center gap-2.5 font-mono text-xs font-medium text-ink-primary hover:text-klein transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-klein" aria-hidden="true" />
            <span translate="no">{studioProfile.monogram}</span>
            <span className="hidden sm:inline text-ink-muted">· {studioProfile.name}</span>
          </a>

          <nav aria-label="Primary chapters" className="hidden md:flex items-center gap-6">
            {CHAPTERS.map((c) => {
              const isCurrent = activeId === c.id;
              return (
                <a
                  key={c.id}
                  href={`/#${c.id}`}
                  onClick={(e) => jump(e, c.id)}
                  aria-current={isCurrent ? 'location' : undefined}
                  className={`font-mono text-xs transition-colors py-1 ${
                    isCurrent ? 'text-klein font-semibold' : 'text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  <span className="opacity-50 mr-1 tabular-nums">{c.num}</span>
                  <span>{c.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark studio mode' : 'Switch to plaster light mode'}
              className="w-9 h-9 rounded-full border border-rule bg-canvas flex items-center justify-center text-ink-primary hover:border-klein transition-colors"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <a
              href={studioProfile.resumePath}
              download="Samadhan_Mane_AIML_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full border border-rule bg-canvas font-mono text-xs text-ink-primary hover:border-klein hover:text-klein transition-colors"
            >
              <DownloadSimple size={14} aria-hidden="true" />
              <span>CV</span>
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-expanded={mobileOpen}
              aria-controls="studio-mobile-drawer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden w-9 h-9 rounded-full border border-rule bg-canvas flex items-center justify-center text-ink-primary"
            >
              {mobileOpen ? <X size={17} /> : <List size={17} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            id="studio-mobile-drawer"
            className="md:hidden border-t border-rule bg-plaster px-5 py-5 space-y-4"
          >
            <nav aria-label="Mobile chapters" className="flex flex-col divide-y divide-rule">
              {CHAPTERS.map((c) => (
                <a
                  key={c.id}
                  href={`/#${c.id}`}
                  onClick={(e) => jump(e, c.id)}
                  className="py-3 flex items-center justify-between font-mono text-sm text-ink-primary hover:text-klein"
                >
                  <span>{c.label}</span>
                  <span className="text-ink-muted text-xs tabular-nums">{c.num}</span>
                </a>
              ))}
            </nav>
            <a
              href={studioProfile.resumePath}
              download="Samadhan_Mane_AIML_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 w-full h-11 rounded-full bg-klein text-klein-ink font-mono text-xs font-medium"
            >
              <DownloadSimple size={15} aria-hidden="true" />
              <span>Download Resume PDF</span>
            </a>
          </div>
        )}
      </header>
    </>
  );
};

export default StudioNav;
