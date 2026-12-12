import React, { useRef } from 'react';
import { ArrowDownRight, ArrowUpRight, Sparkle } from '@phosphor-icons/react';
import { studioProfile } from '../data/studioData';

const MARQUEE_ITEMS = [
  'YOLOV9 EDGE VISION',
  'NVIDIA JETSON ORIN',
  'ONNX & DEEPSTREAM',
  'AGENTIC RAG (0.88 MRR)',
  '12MS REDIS CACHE',
  'CONV2D VAE (0.974 SSIM)',
  'FINEXPLAIN 100% FAITHFULNESS',
  'PIPESHUB AI PR #3828',
];

export const StudioHero: React.FC = () => {
  const portraitRef = useRef<HTMLDivElement | null>(null);

  const handlePortraitTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !portraitRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -12;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 14;
    portraitRef.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(8px)`;
  };

  const resetPortraitTilt = () => {
    if (!portraitRef.current) return;
    portraitRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
  };

  return (
    <section
      aria-label="Spatial Hero"
      className="relative z-10 min-h-[100svh] flex flex-col justify-between pt-[64px] border-b border-rule overflow-x-clip"
    >
      {/* Top Coordinates Strip */}
      <div className="max-w-[84rem] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-5 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-ink-muted">
        <div className="inline-flex items-center gap-2 text-emerald-ok">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-ok" aria-hidden="true" />
          <span>AI4M · AI/ML Engineering Intern</span>
        </div>
        <div className="flex items-center gap-5 tabular-nums">
          <span>
            {studioProfile.coords} · {studioProfile.location}
          </span>
        </div>
      </div>

      {/* Main Monumental Typographic Statement (Sized to fit 800px laptop + 900px desktop cleanly) */}
      <div className="relative max-w-[84rem] w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-4 inset-y-2 -z-10 rounded-3xl"
          style={{
            background:
              'linear-gradient(90deg, color-mix(in srgb, var(--studio-bg) 72%, transparent) 0%, color-mix(in srgb, var(--studio-bg) 38%, transparent) 55%, transparent 90%)',
          }}
        />

        <div className="lg:col-span-9 min-w-0 space-y-5 sm:space-y-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted" data-hero-item>
            <Sparkle size={13} className="text-klein" aria-hidden="true" />
            <span>{studioProfile.fullName} — Computer Engineering ’27</span>
          </div>

          <h1 className="text-[clamp(2.5rem,1.2rem+4.8vw,5.75rem)] leading-[0.95] tracking-[-0.036em] font-semibold text-ink-primary">
            <span className="block overflow-hidden">
              <span data-hero-line className="inline-block">
                Engineering{' '}
                <em className="font-serif italic font-normal text-klein pr-2">
                  perception
                </em>
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-line className="inline-block">
                from neural weights
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-line className="inline-block">
                to{' '}
                <em className="font-serif italic font-normal text-klein pr-2">
                  production
                </em>{' '}
                edges.
              </span>
            </span>
          </h1>

          <div
            data-hero-item
            className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-rule"
          >
            <p className="text-sm sm:text-base text-ink-primary/85 max-w-lg leading-relaxed">
              YOLOv9 detection &amp; ONNX pipelines on NVIDIA Jetson Orin, hybrid retrieval
              agents (<strong className="text-ink-primary font-medium">0.88 MRR, 12 ms</strong>{' '}
              Redis cache), and low-latency FastAPI systems.
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#work"
                data-cursor="PROJECTS"
                className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-klein text-klein-ink font-sans text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                <span>Explore Projects</span>
                <ArrowDownRight size={16} weight="bold" aria-hidden="true" />
              </a>
              <a
                href={studioProfile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 h-11 rounded-full border border-rule-strong/50 bg-canvas hover:border-klein font-mono text-xs text-ink-primary transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Floating 3D Perspective Portrait Cutout */}
        <div
          className="lg:col-span-3 flex lg:justify-end"
          data-hero-item
          data-hero-parallax
          onMouseMove={handlePortraitTilt}
          onMouseLeave={resetPortraitTilt}
        >
          <div
            ref={portraitRef}
            className="w-44 sm:w-52 transition-transform duration-200 ease-out will-change-transform"
          >
            <div className="aspect-[4/5] rounded-t-full rounded-b-2xl overflow-hidden border border-rule-strong/60 bg-stone/30 backdrop-blur-sm">
              <picture>
                <source srcSet="/Samadhan_Prof.webp" type="image/webp" />
                <img
                  src="/Samadhan_Prof.jpg"
                  alt="Samadhan Mane"
                  width={480}
                  height={586}
                  className="w-full h-full object-cover"
                />
              </picture>
            </div>
            <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-ink-muted tabular-nums">
              <span>YOLOv9 · RAG · ONNX</span>
              <span className="text-klein">1ST NEOBIM ’26</span>
            </div>
          </div>
        </div>
      </div>

      {/* Seamless Marquee Telemetry Ribbon */}
      <div
        className="border-t border-rule bg-canvas/85 backdrop-blur-sm py-2.5 overflow-hidden marquee-wrap"
        aria-hidden="true"
      >
        <div className="marquee-track font-mono text-xs text-ink-secondary gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-10 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-klein">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudioHero;
