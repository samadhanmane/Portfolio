import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ArrowUpRight, GithubLogo, ShieldCheck, Trophy } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import { studioProjects, StudioProject } from '../data/studioData';

gsap.registerPlugin(useGSAP, ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const WAVE_BARS = [24, 48, 70, 52, 88, 64, 94, 72, 46, 82, 90, 54, 38, 70, 62, 32];

interface ProjectSlabProps {
  project: StudioProject;
}

const ProjectSlab: React.FC<ProjectSlabProps> = ({ project }) => {
  const navigate = useNavigate();
  const cardRef = useRef<HTMLElement | null>(null);
  const [abyssStage, setAbyssStage] = useState(6);
  const [bookImgIdx, setBookImgIdx] = useState(0);
  const [finImgIdx, setFinImgIdx] = useState(0);

  const handle3DTilt = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !cardRef.current) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -5;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
    cardRef.current.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const reset3DTilt = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = '';
  };

  return (
    <article
      ref={cardRef}
      data-slab-card
      onMouseMove={handle3DTilt}
      onMouseLeave={reset3DTilt}
      className="w-[86vw] sm:w-[580px] lg:w-[780px] lg:max-w-[78vw] shrink-0 bg-canvas/95 backdrop-blur-md border border-rule-strong/50 rounded-[20px] sm:rounded-[22px] p-3.5 sm:p-6 flex flex-col justify-between gap-2 sm:gap-3.5 transition-transform duration-200 ease-out transform-3d"
    >
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 pb-1.5 sm:pb-2.5 border-b border-rule">
        <div className="flex items-center gap-2 sm:gap-2.5 font-mono text-[11px] sm:text-xs">
          <span className="text-klein font-semibold tabular-nums">{project.index} / 05</span>
          <span className="text-ink-muted truncate">{project.discipline}</span>
        </div>
        {project.award ? (
          <span className="inline-flex items-center gap-1 font-mono text-[10px] sm:text-[11px] text-emerald-ok bg-emerald-soft px-2 sm:px-2.5 py-0.5 rounded-full">
            <Trophy size={11} weight="fill" aria-hidden="true" />
            <span className="truncate max-w-[170px] sm:max-w-none">{project.award}</span>
          </span>
        ) : (
          <span className="font-mono text-[11px] sm:text-xs text-ink-muted tabular-nums">{project.year}</span>
        )}
      </div>

      {/* Headline & Concise Prose */}
      <div className="space-y-0.5 sm:space-y-1">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xl sm:text-[34px] font-semibold tracking-tight text-ink-primary leading-tight">
            {project.title}
          </h3>
          <span className="font-mono text-[11px] sm:text-xs text-klein tabular-nums">{project.headlineMetric}</span>
        </div>
        <p className="font-serif italic text-base sm:text-xl text-ink-secondary leading-snug line-clamp-1 sm:line-clamp-none">
          {project.subtitle}
        </p>
        <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed max-w-2xl line-clamp-2">
          {project.summary}
        </p>
      </div>

      {/* Live Preview + Interactive Telemetry Specimen per Project */}
      {project.id === 'abyss' && (
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-3 items-stretch">
          {project.images?.[0] && (
            <div className="sm:col-span-5 aspect-[16/9] max-h-24 sm:max-h-none sm:aspect-auto sm:h-full rounded-lg sm:rounded-xl overflow-hidden border border-rule bg-[#000000]">
              <img
                src={project.images[0]}
                alt="ABYSS AI Due Diligence branding splash"
                loading="eager"
                className="w-full h-full object-contain"
              />
            </div>
          )}
          <div
            role="group"
            aria-label="ABYSS 8-stage state machine"
            className="sm:col-span-7 bg-stone/70 border border-rule rounded-lg sm:rounded-xl p-2 sm:p-3 space-y-1.5 sm:space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-[10px] sm:text-[11px]">
              <span className="text-ink-muted">8-Stage FSM</span>
              <span className="text-klein font-semibold tabular-nums">3,700 ms → 12 ms</span>
            </div>
            <div className="grid grid-cols-4 gap-1">
              {project.steps.map((s, sIdx) => (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setAbyssStage(sIdx)}
                  className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md border text-left font-mono transition-colors ${
                    abyssStage === sIdx
                      ? 'border-klein bg-klein-soft text-ink-primary'
                      : 'border-rule bg-canvas/80 text-ink-muted hover:text-ink-primary'
                  }`}
                >
                  <div className="hidden sm:block text-[9px] opacity-70 tabular-nums">{s.code}</div>
                  <div className="text-[9px] sm:text-[10px] font-semibold truncate">{s.title}</div>
                </button>
              ))}
            </div>
            <p className="text-[10px] sm:text-[11px] font-mono text-ink-primary truncate">
              <span className="text-klein mr-1">{project.steps[abyssStage].code}:</span>
              {project.steps[abyssStage].detail}
            </p>
          </div>
        </div>
      )}

      {project.id === 'mom-ai' && (
        <div className="bg-stone/70 border border-rule rounded-lg sm:rounded-xl p-2.5 sm:p-3.5 space-y-1.5 sm:space-y-2">
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] text-ink-muted">
            <span className="truncate">Log-Mel VAE · Whisper ↔ Sarvam</span>
            <span className="text-klein font-semibold tabular-nums shrink-0">0.974 SSIM · 14 ms</span>
          </div>
          <svg viewBox="0 0 320 56" className="w-full h-10 sm:h-14" role="img" aria-label="MOM-ai spectrum">
            {WAVE_BARS.map((h, i) => (
              <rect
                key={i}
                x={8 + i * 19.5}
                y={52 - h * 0.5}
                width="10"
                height={h * 0.5}
                rx="2"
                fill={h > 70 ? 'var(--studio-accent)' : 'currentColor'}
                fillOpacity={h > 70 ? 0.92 : 0.28}
              />
            ))}
          </svg>
        </div>
      )}

      {project.id === 'bookmyhall' && project.images && (
        <div className="space-y-1.5 sm:space-y-2">
          <div className="aspect-[16/9] max-h-24 sm:max-h-36 w-full rounded-lg sm:rounded-xl overflow-hidden border border-rule bg-stone">
            <img
              src={project.images[bookImgIdx]}
              alt={`BookMyHall UI frame ${bookImgIdx + 1}`}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-5 gap-1 sm:gap-1.5">
            {project.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setBookImgIdx(i)}
                aria-label={`View BookMyHall UI screen ${i + 1}`}
                className={`aspect-video rounded-md overflow-hidden border ${
                  bookImgIdx === i ? 'border-klein ring-1 ring-klein' : 'border-rule opacity-65 hover:opacity-100'
                }`}
              >
                <img src={src} alt="" aria-hidden="true" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {project.id === 'finexplain' && (
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-3 items-stretch">
          {project.images && project.images.length > 0 && (
            <div className="sm:col-span-6 space-y-1 sm:space-y-1.5">
              <div className="aspect-video max-h-24 sm:max-h-32 w-full rounded-lg sm:rounded-xl overflow-hidden border border-rule bg-stone">
                <img
                  src={project.images[finImgIdx]}
                  alt={`FinExplain live UI screen ${finImgIdx + 1}`}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px]">
                {['Hero Overview', 'Conflict Analyzer'].map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setFinImgIdx(idx)}
                    className={`px-2 py-0.5 rounded border ${
                      finImgIdx === idx
                        ? 'border-klein bg-klein-soft text-ink-primary'
                        : 'border-rule text-ink-muted hover:text-ink-primary'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="sm:col-span-6 bg-stone/70 border border-rule rounded-lg sm:rounded-xl p-2 sm:p-3 space-y-1 sm:space-y-1.5 font-mono text-xs flex flex-col justify-center">
            <div className="flex items-center justify-between text-emerald-ok text-[11px] sm:text-xs">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} weight="fill" aria-hidden="true" />
                KFS Citation Audit
              </span>
              <span className="text-klein font-semibold tabular-nums">100% Faithful</span>
            </div>
            <p className="text-ink-primary leading-relaxed text-[10px] sm:text-[11px]">
              Deterministic Python math + cite{' '}
              <span className="text-klein">[Page 8 · Sec 4.2]</span> with{' '}
              <code className="px-1 py-0.5 rounded bg-canvas border border-rule">&lt;70%</code> HITL routing.
            </p>
          </div>
        </div>
      )}

      {project.id === 'researchmind' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
          {project.steps.map((s) => (
            <div key={s.code} className="p-2 sm:p-2.5 rounded-lg sm:rounded-xl bg-stone/70 border border-rule space-y-0.5 sm:space-y-1">
              <div className="font-mono text-[9px] sm:text-[10px] text-klein tabular-nums">{s.code}</div>
              <div className="font-mono text-[11px] sm:text-xs font-semibold text-ink-primary">{s.title}</div>
              <div className="text-[10px] sm:text-[11px] text-ink-secondary leading-snug line-clamp-1 sm:line-clamp-2">{s.detail}</div>
            </div>
          ))}
        </div>
      )}

      {/* Footer Actions & Metrics */}
      <div className="pt-2 sm:pt-2.5 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] sm:text-xs">
          {project.metrics.slice(0, 3).map((m, mIdx) => (
            <div key={m.label} className={mIdx === 2 ? 'hidden sm:block' : ''}>
              <span className="text-ink-primary font-semibold tabular-nums mr-1">{m.value}</span>
              <span className="text-ink-muted text-[10px] sm:text-[11px]">{m.label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 font-mono text-[11px] sm:text-xs">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-3 sm:px-3.5 h-8 sm:h-9 rounded-full border border-rule hover:border-klein text-ink-primary transition-colors"
            >
              <span>Live</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-3 sm:px-3.5 h-8 sm:h-9 rounded-full border border-rule hover:border-klein text-ink-muted hover:text-ink-primary transition-colors"
          >
            <GithubLogo size={14} aria-hidden="true" />
            <span>Code</span>
          </a>
          <button
            type="button"
            onClick={() => navigate(`/projects/${project.id}`)}
            data-cursor="OPEN STUDY"
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 h-8 sm:h-9 rounded-full bg-klein text-klein-ink font-medium"
          >
            <span>Case Study</span>
            <ArrowRight size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};

export const StudioProjectsStage: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Unified Pinned Horizontal 3D Cover-Flow Corridor across Desktop, Tablet, and Mobile
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const track = trackRef.current;
        const pinEl = pinRef.current;
        if (!track || !pinEl) return;

        const updateCardTransforms = () => {
          const vw = window.innerWidth;
          const centerX = vw * 0.5;
          const maxTilt = vw < 640 ? 6 : 10;
          const spread = vw < 640 ? vw * 0.85 : vw * 0.55;
          const cards = track.querySelectorAll<HTMLElement>('[data-slab-card]');
          cards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            const cardCenter = rect.left + rect.width * 0.5;
            const normDist = Math.max(-1, Math.min(1, (cardCenter - centerX) / spread));
            const rotY = -normDist * maxTilt;
            const scale = 1 - Math.abs(normDist) * 0.05;
            card.style.transform = `perspective(1200px) rotateY(${rotY.toFixed(
              2
            )}deg) scale(${scale.toFixed(3)})`;
            card.style.opacity = `${(1 - Math.abs(normDist) * 0.28).toFixed(2)}`;
          });
        };

        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinEl,
            pin: true,
            scrub: 0.65,
            start: 'top top',
            end: () => `+=${Math.max(850, getScrollDistance() * 1.1)}`,
            invalidateOnRefresh: true,
            onRefresh: () => updateCardTransforms(),
            onUpdate: (self) => {
              triggerRef.current = self;
              const idx = Math.min(
                studioProjects.length - 1,
                Math.round(self.progress * (studioProjects.length - 1))
              );
              setActiveSlide(idx);
              updateCardTransforms();
            },
          },
        });

        triggerRef.current = tween.scrollTrigger ?? null;
        updateCardTransforms();

        return () => {
          tween.kill();
          triggerRef.current = null;
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const jumpToSlide = (idx: number) => {
    setActiveSlide(idx);
    const st = triggerRef.current;
    if (st) {
      const targetY = st.start + (st.end - st.start) * (idx / (studioProjects.length - 1));
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }
    const cards = sectionRef.current?.querySelectorAll<HTMLElement>('[data-slab-card]');
    cards?.[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      tabIndex={-1}
      aria-label="Selected Systems 3D Corridor"
      className="relative z-10 border-b border-rule"
    >
      <div
        ref={pinRef}
        className="h-[100svh] motion-reduce:h-auto flex flex-col justify-start pt-[68px] sm:pt-[74px] pb-3 lg:pt-[76px] lg:pb-6 overflow-hidden"
      >
        <div className="max-w-[84rem] w-full mx-auto px-4 sm:px-6 lg:px-10 mb-2.5 sm:mb-4 flex flex-wrap items-end justify-between gap-2.5 sm:gap-4 shrink-0">
          <div className="space-y-0.5 sm:space-y-1">
            <div className="font-mono text-[11px] sm:text-xs text-klein">02 / Pinned Spatial Corridor</div>
            <h2 className="text-xl sm:text-4xl font-semibold tracking-tight text-ink-primary leading-tight">
              Five production{' '}
              <em className="font-serif italic font-normal text-klein">architectures</em>.
            </h2>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 font-mono text-[11px] sm:text-xs tabular-nums">
            {studioProjects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => jumpToSlide(idx)}
                aria-label={`Jump to ${p.title}`}
                className={`px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border transition-colors ${
                  activeSlide === idx
                    ? 'border-klein bg-klein text-klein-ink font-semibold'
                    : 'border-rule bg-canvas/80 text-ink-muted hover:text-ink-primary'
                }`}
              >
                {p.index}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex flex-row motion-reduce:flex-col gap-4 sm:gap-6 lg:gap-10 px-[7vw] sm:px-[max(1rem,calc(50vw-290px))] lg:px-[max(1rem,calc(50vw-min(39vw,390px)))] items-stretch perspective-stage motion-reduce:overflow-visible"
        >
          {studioProjects.map((project) => (
            <ProjectSlab key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudioProjectsStage;
