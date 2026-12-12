import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { useLocation } from 'react-router-dom';
import SpatialCanvas from '../components/SpatialCanvas';
import StudioNav from '../components/StudioNav';
import StudioHero from '../components/StudioHero';
import StudioExperienceTimeline from '../components/StudioExperienceTimeline';
import StudioProjectsStage from '../components/StudioProjectsStage';
import StudioLedger from '../components/StudioLedger';
import StudioStack3D from '../components/StudioStack3D';
import StudioContact from '../components/StudioContact';
import StudioFooter from '../components/StudioFooter';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const StudioHome: React.FC = () => {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef(0);
  const scrollVelocityRef = useRef(0);
  const location = useLocation();

  // Lenis inertial smooth scroll synced tightly to GSAP ScrollTrigger & Three.js uniforms
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      const onNativeScroll = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        scrollProgressRef.current = window.scrollY / max;
      };
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', onNativeScroll);
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', (data: { progress: number; velocity: number }) => {
      scrollProgressRef.current = data.progress;
      scrollVelocityRef.current = data.velocity;
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    if (target) {
      window.setTimeout(() => target.scrollIntoView(), 80);
    }
  }, [location.hash]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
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

        gsap.to('[data-hero-parallax]', {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-hero-parallax]',
            start: 'top 25%',
            end: 'bottom top',
            scrub: 0.9,
          },
        });

        document.fonts?.ready?.then(() => {
          ScrollTrigger.refresh();
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef }
  );

  return (
    <div ref={scopeRef} className="relative min-h-screen bg-plaster text-ink-primary flex flex-col">
      <SpatialCanvas
        scrollProgressRef={scrollProgressRef}
        scrollVelocityRef={scrollVelocityRef}
      />
      <StudioNav />
      <main id="studio-main" tabIndex={-1} className="relative z-10 flex-1 outline-none">
        <StudioHero />
        <StudioExperienceTimeline />
        <StudioProjectsStage />
        <StudioLedger />
        <StudioStack3D />
        <StudioContact />
      </main>
      <StudioFooter />
    </div>
  );
};

export default StudioHome;
