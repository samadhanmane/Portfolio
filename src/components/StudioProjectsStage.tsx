import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ArrowUpRight, GithubLogo, ShieldCheck, Trophy } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import { studioProjects, StudioProject } from '../data/studioData';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const WAVE_BARS = [24, 48, 70, 52, 88, 64, 94, 72, 46, 82, 90, 54, 38, 70, 62, 32];

interface ProjectSlabProps {
  project: StudioProject;
  index: number;
}

const ProjectSlab: React.FC<ProjectSlabProps> = ({ project, index }) => {
  const navigate = useNavigate();
  const cardRef = useRef<HTMLElement | null>(null);
  const [abyssStage, setAbyssStage] = useState(6);
  const [bookImgIdx, setBookImgIdx] = useState(0);

  const handle3DTilt = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !cardRef.current) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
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
      className="w-full lg:w-[74vw] lg:max-w-[820px] shrink-0 bg-canvas/90 backdrop-blur-md border border-rule-strong/40 rounded-[24px] p-6 sm:p-9 flex flex-col justify-between gap-6 transition-transform duration-200 ease-out transform-3d"
    >
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-rule">
        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-klein font-semibold tabular-nums">
            {project.index} / 05
          </span>
          <span className="text-ink-muted">{project.discipline}</span>
        </div>
        {project.award ? (
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-ok bg-emerald-soft px-3 py-1 rounded-full">
            <Trophy size={13} weight="fill" aria-hidden="true" />
            <span>{project.award}</span>
          </span>
        ) : (
          <span className="font-mono text-xs text-ink-muted tabular-nums">{project.year}</span>
        )}
      </div>

      {/* Headline & Prose */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink-primary">
            {project.title}
          </h3>
          <span className="font-mono text-xs text-klein tabular-nums">{project.headlineMetric}</span>
        </div>
        <p className="font-serif italic text-xl sm:text-2xl text-ink-secondary">
          {project.subtitle}
        </p>
        <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-2xl">
          {project.summary}
        </p>
      </div>

      {/* Bespoke Interactive Telemetry Stage per Project */}
      {project.id === 'abyss' && (
        <div className="bg-stone/50 border border-rule rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span className="text-ink-muted">8-Stage Agentic FSM · Redis 12 ms Cache</span>
            <span className="text-klein tabular-nums">3,700 ms → 12 ms</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {project.steps.map((s, sIdx) => (
              <button
                key={s.code}
                type="button"
                onClick={() => setAbyssStage(sIdx)}
                className={`px-2.5 py-2 rounded-lg border text-left font-mono transition-colors ${
                  abyssStage === sIdx
                    ? 'border-klein bg-klein-soft text-ink-primary'
                    : 'border-rule bg-canvas/60 text-ink-muted hover:text-ink-primary'
                }`}
              >
                <div className="text-[10px] opacity-70 tabular-nums">{s.code}</div>
                <div className="text-[11px] font-semibold truncate">{s.title}</div>
              </button>
            ))}
          </div>
          <p className="text-xs font-mono text-ink-secondary">
            <span className="text-klein mr-1.5">{project.steps[abyssStage].code}:</span>
            {project.steps[abyssStage].detail}
          </p>
        </div>
      )}

      {project.id === 'mom-ai' && (
        <div className="bg-stone/50 border border-rule rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted">
            <span>PyTorch Log-Mel VAE Spectrum · Whisper ↔ Sarvam AI</span>
            <span className="text-klein font-semibold tabular-nums">0.974 SSIM · 14 ms</span>
          </div>
          <svg viewBox="0 0 320 64" className="w-full h-16" role="img" aria-label="MOM-ai spectrum">
            {WAVE_BARS.map((h, i) => (
              <rect
                key={i}
                x={8 + i * 19.5}
                y={60 - h * 0.58}
                width="10"
                height={h * 0.58}
                rx="2"
                fill={h > 70 ? 'var(--studio-accent)' : 'currentColor'}
                fillOpacity={h > 70 ? 0.92 : 0.28}
              />
            ))}
          </svg>
        </div>
      )}

      {project.id === 'bookmyhall' && project.images && (
        <div className="space-y-2.5">
          <div className="aspect-[16/9] max-h-56 w-full rounded-xl overflow-hidden border border-rule bg-stone">
            <img
              src={project.images[bookImgIdx]}
              alt={`BookMyHall UI frame ${bookImgIdx + 1}`}
              loading={index === 0 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {project.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setBookImgIdx(i)}
                aria-label={`View BookMyHall UI screen ${i + 1}`}
                className={`aspect-video rounded-md overflow-hidden border ${
                  bookImgIdx === i ? 'border-klein ring-1 ring-klein' : 'border-rule opacity-60 hover:opacity-100'
                }`}
              >
                <img src={src} alt="" aria-hidden="true" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {project.id === 'finexplain' && (
        <div className="bg-stone/50 border border-rule rounded-xl p-4 space-y-2.5 font-mono text-xs">
          <div className="flex items-center justify-between text-emerald-ok">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={14} weight="fill" aria-hidden="true" />
              Credit &amp; KFS Audit Provenance
            </span>
            <span className="text-klein font-semibold tabular-nums">100% Faithfulness · 67 Tests</span>
          </div>
          <p className="text-ink-primary leading-relaxed">
            Deterministic Python fee computation + verbatim cite{' '}
            <span className="text-klein">[Sanction Letter, p.14 · Sec 4.2]</span> with{' '}
            <code className="px-1.5 py-0.5 rounded bg-canvas border border-rule">&lt;70%</code> HITL escalation.
          </p>
        </div>
      )}

      {project.id === 'researchmind' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {project.steps.map((s) => (
            <div key={s.code} className="p-3 rounded-xl bg-stone/50 border border-rule space-y-1">
              <div className="font-mono text-[10px] text-klein tabular-nums">{s.code}</div>
              <div className="font-mono text-xs font-semibold text-ink-primary">{s.title}</div>
              <div className="text-[11px] text-ink-secondary leading-snug">{s.detail}</div>
            </div>
          ))}
        </div>
      )}

      {/* Footer Actions & Metrics */}
      <div className="pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
          {project.metrics.slice(0, 3).map((m) => (
            <div key={m.label}>
              <span className="text-ink-primary font-semibold tabular-nums mr-1.5">{m.value}</span>
              <span className="text-ink-muted text-[11px]">{m.label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-3.5 h-9 rounded-full border border-rule hover:border-klein text-ink-primary transition-colors"
            >
              <span>Live</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-3.5 h-9 rounded-full border border-rule hover:border-klein text-ink-muted hover:text-ink-primary transition-colors"
          >
            <GithubLogo size={14} aria-hidden="true" />
            <span>Code</span>
          </a>
          <button
            type="button"
            onClick={() => navigate(`/projects/${project.id}`)}
            data-cursor="OPEN 3D STUDY"
            className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-klein text-klein-ink font-medium"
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
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const track = trackRef.current;
        const wrapper = wrapperRef.current;
        if (!track || !wrapper) return;

        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 40);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            pin: true,
            scrub: 0.85,
            start: 'top top',
            end: () => `+=${Math.max(800, getScrollDistance())}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(
                studioProjects.length - 1,
                Math.floor(self.progress * studioProjects.length)
              );
              setActiveSlide(idx);

              // Continuous 3D Cover-Flow Perspective based on viewport-center distance
              const centerX = window.innerWidth * 0.5;
              const cards = track.querySelectorAll<HTMLElement>('[data-slab-card]');
              cards.forEach((card) => {
                const rect = card.getBoundingClientRect();
                const cardCenter = rect.left + rect.width * 0.5;
                const normDist = Math.max(-1, Math.min(1, (cardCenter - centerX) / (window.innerWidth * 0.65)));
                const rotY = -normDist * 11;
                const scale = 1 - Math.abs(normDist) * 0.06;
                card.style.transform = `perspective(1200px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
                card.style.opacity = `${(1 - Math.abs(normDist) * 0.25).toFixed(2)}`;
              });
            },
          },
        });

        return () => {
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: wrapperRef }
  );

  return (
    <section
      id="work"
      ref={wrapperRef}
      tabIndex={-1}
      aria-label="Selected Systems 3D Corridor"
      className="relative z-10 border-b border-rule lg:min-h-screen flex flex-col justify-center pt-24 pb-16 lg:pt-24 lg:pb-12 overflow-hidden"
    >
      {/* Corridor Header */}
      <div className="max-w-[84rem] w-full mx-auto px-4 sm:px-6 lg:px-10 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="font-mono text-xs text-klein">02 / Pinned Spatial Corridor</div>
          <h2 className="studio-h2 text-ink-primary">
            Five production{' '}
            <em className="font-serif italic font-normal text-klein">architectures</em>.
          </h2>
        </div>

        {/* Interactive Stage Progress Pips */}
        <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
          {studioProjects.map((p, idx) => (
            <span
              key={p.id}
              className={`px-2.5 py-1 rounded-full border transition-colors ${
                activeSlide === idx
                  ? 'border-klein bg-klein-soft text-klein font-semibold'
                  : 'border-rule text-ink-muted'
              }`}
            >
              {p.index}
            </span>
          ))}
        </div>
      </div>

      {/* Horizontal 3D Corridor Track on Desktop / Clean Vertical Flow on Mobile */}
      <div
        ref={trackRef}
        className="flex flex-col lg:flex-row gap-6 lg:gap-8 px-4 sm:px-6 lg:px-[10vw] items-stretch perspective-stage"
      >
        {studioProjects.map((project, idx) => (
          <ProjectSlab key={project.id} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
};

export default StudioProjectsStage;
