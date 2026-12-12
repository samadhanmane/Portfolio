import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Precision studio pointer follower enabled exclusively on desktop fine pointers
 * when reduced-motion is off. Surfaces contextual pills on `[data-cursor]` targets.
 */
export const StudioCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>('');
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion || !cursorRef.current) return;

    const el = cursorRef.current;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]');
      const cursorTag = target?.getAttribute('data-cursor') || '';
      setLabel(cursorTag);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none hidden lg:flex items-center justify-center transition-[width,height,background-color] duration-150"
    >
      {label ? (
        <span className="px-3 py-1 rounded-full bg-klein text-klein-ink font-mono text-[11px] font-medium tracking-wide shadow-md whitespace-nowrap">
          {label}
        </span>
      ) : (
        <span className="w-2.5 h-2.5 rounded-full border border-ink-primary/60 bg-klein/70 block" />
      )}
    </div>
  );
};

export default StudioCursor;
