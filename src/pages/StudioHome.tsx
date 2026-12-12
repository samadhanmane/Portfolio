import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useLocation } from 'react-router-dom';
import StudioNav from '../components/StudioNav';
import StudioHero from '../components/StudioHero';
import StudioExperience from '../components/StudioExperience';
import StudioProjects from '../components/StudioProjects';
import StudioLedger from '../components/StudioLedger';
import StudioStack from '../components/StudioStack';
import StudioContact from '../components/StudioContact';
import StudioFooter from '../components/StudioFooter';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const StudioHome: React.FC = () => {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    if (target) {
      window.setTimeout(() => target.scrollIntoView(), 60);
    }
  }, [location.hash]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Monumental masked line upward reveal (cydstumpel / dennissnellenberg feel)
        gsap.from('[data-hero-line]', {
          yPercent: 105,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power4.out',
          clearProps: 'transform',
        });

        gsap.from('[data-hero-item]', {
          y: 22,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        // Subtle portrait vertical scrub parallax
        gsap.to('[data-hero-parallax]', {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-hero-parallax]',
            start: 'top 25%',
            end: 'bottom top',
            scrub: 0.9,
          },
        });

        // Editorial chapter section entrances
        gsap.utils.toArray<HTMLElement>('[data-reveal-section]').forEach((el) => {
          gsap.from(el, {
            y: 26,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef }
  );

  return (
    <div ref={scopeRef} className="min-h-screen bg-plaster text-ink-primary flex flex-col">
      <StudioNav />
      <main id="studio-main" tabIndex={-1} className="flex-1 outline-none">
        <StudioHero />
        <StudioExperience />
        <StudioProjects />
        <StudioLedger />
        <StudioStack />
        <StudioContact />
      </main>
      <StudioFooter />
    </div>
  );
};

export default StudioHome;
