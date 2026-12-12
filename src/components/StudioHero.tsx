import React from 'react';
import { ArrowDownRight, ArrowUpRight, Sparkle } from '@phosphor-icons/react';
import { studioProfile } from '../data/studioData';

const DISCIPLINES = [
  { label: 'Computer Vision & Jetson', href: '#experience', metric: 'YOLOv9 · ONNX' },
  { label: 'Agentic RAG Pipelines', href: '#work', metric: '0.88 MRR · 12 ms' },
  { label: 'Spectrogram & Speech NLP', href: '#work', metric: '0.974 SSIM' },
  { label: 'PipesHub Open Source', href: '#ledger', metric: 'Merged #3828' },
] as const;

const MARQUEE_TOKENS = [
  'YOLOV9 EDGE DETECTION',
  'NVIDIA JETSON ORIN',
  'ONNX & DEEPSTREAM',
  'AGENTIC RAG (0.88 MRR)',
  '12MS REDIS CACHING',
  'CONV2D VAE (0.974 SSIM)',
  'FINEXPLAIN 100% FAITHFULNESS',
  'PIPESHUB AI PR #3290',
];

export const StudioHero: React.FC = () => {
  return (
    <section aria-label="Studio Introduction" className="pt-20 border-b border-rule overflow-x-clip">
      <div className="max-w-[82rem] mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14 pb-14 sm:pb-20">
        {/* Top Editorial Masthead Row (cydstumpel + motionin.design hybrid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-12 sm:pb-16 border-b border-rule">
          <div className="lg:col-span-5 space-y-5" data-hero-item>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-ok bg-emerald-soft px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-ok" aria-hidden="true" />
              <span>AI/ML Engineering Intern @ {studioProfile.company}</span>
            </div>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-md">
              Final-year Computer Engineering builder designing deterministic RAG systems,
              high-throughput FastAPI backends, and edge computer vision models targeting
              NVIDIA Jetson Orin.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#work"
                data-cursor="EXPLORE"
                className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-klein text-klein-ink font-sans text-sm font-medium hover:opacity-95 transition-opacity"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight size={16} weight="bold" aria-hidden="true" />
              </a>
              <a
                href={studioProfile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 h-11 rounded-full border border-rule bg-canvas text-ink-primary font-mono text-xs hover:border-klein transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Center-Right: Motionin.design style interactive Index List */}
          <div className="lg:col-span-4 lg:border-l lg:border-rule lg:pl-8 space-y-3" data-hero-item>
            <div className="font-mono text-[11px] text-ink-muted uppercase tracking-wider">
              Focus Index
            </div>
            <ul className="divide-y divide-rule">
              {DISCIPLINES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group py-2.5 flex items-baseline justify-between gap-3 text-sm text-ink-primary hover:text-klein transition-colors"
                  >
                    <span className="font-medium group-hover:translate-x-1 transition-transform">
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted tabular-nums shrink-0">
                      {item.metric}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Far-Right: Cyd Stumpel inspired asymmetric portrait anchor */}
          <div className="lg:col-span-3 flex lg:justify-end" data-hero-item data-hero-parallax>
            <figure className="w-56 sm:w-60 bg-canvas border border-rule p-2.5 rounded-2xl shadow-sm">
              <div className="aspect-[4/5] rounded-xl overflow-hidden bg-stone">
                <picture>
                  <source srcSet="/Samadhan_Prof.webp" type="image/webp" />
                  <img
                    src="/Samadhan_Prof.jpg"
                    alt="Portrait of Samadhan Mane"
                    width={480}
                    height={586}
                    className="w-full h-full object-cover"
                  />
                </picture>
              </div>
              <figcaption className="pt-2.5 px-1 flex items-center justify-between font-mono text-[10px] text-ink-muted tabular-nums">
                <span>PUNE · IN</span>
                <span>{studioProfile.coords}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Bottom Monumental Type Statement (General Sans + Instrument Serif) */}
        <div className="pt-10 sm:pt-14 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <Sparkle size={13} className="text-klein" aria-hidden="true" />
              <span>{studioProfile.fullName}</span>
            </span>
            <span className="tabular-nums">Neobim ’26 Winner · INR 1.8L</span>
          </div>

          <h1 className="studio-display text-ink-primary">
            <span className="block overflow-hidden">
              <span data-hero-line className="inline-block">
                AI systems crafted
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-line className="inline-block">
                with{' '}
                <em className="font-serif italic font-normal text-klein pr-2">
                  kinetic rigor
                </em>{' '}
                for edge
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-line className="inline-block">
                &amp; retrieval reality.
              </span>
            </span>
          </h1>
        </div>
      </div>

      {/* Velocity Kinetic Marquee Strip */}
      <div className="border-t border-rule bg-stone/60 py-3 overflow-hidden marquee-wrap" aria-hidden="true">
        <div className="marquee-track font-mono text-xs text-ink-primary gap-10">
          {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, idx) => (
            <span key={idx} className="inline-flex items-center gap-10 whitespace-nowrap">
              <span>{token}</span>
              <span className="text-klein">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudioHero;
