import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, GithubLogo, ShieldCheck, Trophy } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import { studioProjects } from '../data/studioData';

const WAVE_HEIGHTS = [26, 44, 68, 52, 86, 62, 92, 74, 48, 82, 90, 56, 40, 72, 64, 34];

export const StudioProjects: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [abyssStepIdx, setAbyssStepIdx] = useState(6); // 07 CACHE (12 ms)
  const [bookImgIdx, setBookImgIdx] = useState(0);
  const navigate = useNavigate();

  const active = studioProjects[activeIdx];

  return (
    <section
      id="work"
      tabIndex={-1}
      className="py-20 sm:py-28 border-b border-rule max-w-[82rem] mx-auto px-4 sm:px-6 lg:px-10"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-rule" data-reveal-section>
        <div className="space-y-3 max-w-2xl">
          <div className="font-mono text-xs text-klein">02 / Selected Systems</div>
          <h2 className="studio-h2 text-ink-primary">
            Interactive architecture{' '}
            <em className="font-serif italic font-normal text-klein">workbench</em>.
          </h2>
        </div>
        <p className="font-mono text-xs text-ink-muted max-w-xs">
          Select or hover any system row to inspect live telemetry, then open its full case study.
        </p>
      </div>

      {/* Desktop Split Interactive Stage */}
      <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Project List Selector */}
        <div className="lg:col-span-5 min-w-0 divide-y divide-rule border-t border-b border-rule">
          {studioProjects.map((project, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <div
                key={project.id}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`py-5 transition-colors ${isSelected ? 'bg-canvas/70 px-3 sm:px-4 sm:-mx-4 rounded-xl' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-expanded={isSelected}
                  data-cursor="INSPECT"
                  className="w-full text-left space-y-2 focus-visible:outline-none"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-klein font-semibold' : 'text-ink-muted'
                        }`}
                      >
                        {project.index}
                      </span>
                      <span className="text-xl sm:text-2xl font-semibold tracking-tight text-ink-primary">
                        {project.title}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                      {project.year}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 pl-7">
                    <span className="text-xs sm:text-sm text-ink-secondary">{project.subtitle}</span>
                    <span className="font-mono text-[11px] text-klein shrink-0 tabular-nums">
                      {project.headlineMetric}
                    </span>
                  </div>
                </button>

                {isSelected && (
                  <div className="mt-4 pl-7 space-y-3">
                    <p className="text-sm text-ink-secondary leading-relaxed">{project.summary}</p>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs pt-1">
                      <button
                        type="button"
                        onClick={() => navigate(`/projects/${project.id}`)}
                        data-cursor="VIEW STUDY"
                        className="inline-flex items-center gap-1.5 text-klein font-semibold hover:underline underline-offset-4"
                      >
                        <span>Full Case Study</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-ink-primary hover:text-klein"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-ink-muted hover:text-ink-primary"
                      >
                        <GithubLogo size={14} aria-hidden="true" />
                        <span>Code</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Sticky Bespoke Specimen Canvas */}
        <div className="lg:col-span-7 min-w-0 lg:sticky lg:top-24">
          <div className="bg-canvas border border-rule rounded-2xl p-6 sm:p-8 shadow-sm min-h-[28rem] flex flex-col justify-between gap-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                className="space-y-6"
              >
                {/* Stage Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-rule">
                  <div className="space-y-0.5">
                    <div className="font-mono text-xs text-klein">{active.discipline}</div>
                    <h3 className="text-2xl font-semibold text-ink-primary">{active.title}</h3>
                  </div>
                  {active.award ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-ok bg-emerald-soft px-3 py-1 rounded-full font-medium">
                      <Trophy size={13} weight="fill" aria-hidden="true" />
                      <span>{active.award}</span>
                    </span>
                  ) : (
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      Specimen {active.index} / 05
                    </span>
                  )}
                </div>

                {/* Bespoke Visual Mode Per System */}
                {active.id === 'abyss' && (
                  <div className="space-y-4">
                    <div className="bg-plaster border border-rule rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                        <span>Redis Cached Query Speedup</span>
                        <span className="text-klein font-semibold tabular-nums">3,700 ms → 12 ms</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-3 font-mono text-[11px]">
                          <span className="w-20 text-ink-muted">Uncached</span>
                          <div className="flex-1 h-2 rounded-full bg-stone overflow-hidden">
                            <div className="h-full w-full bg-ink-primary/35 rounded-full" />
                          </div>
                          <span className="w-16 text-right tabular-nums text-ink-secondary">~3.7 s</span>
                        </div>
                        <div className="flex items-center gap-3 font-mono text-[11px]">
                          <span className="w-20 text-klein font-semibold">Redis Hit</span>
                          <div className="flex-1 h-2 rounded-full bg-stone overflow-hidden">
                            <div className="h-full w-[4%] min-w-[10px] bg-klein rounded-full" />
                          </div>
                          <span className="w-16 text-right tabular-nums text-klein font-semibold">12 ms</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {active.steps.map((s, sIdx) => (
                        <button
                          key={s.code}
                          type="button"
                          onClick={() => setAbyssStepIdx(sIdx)}
                          className={`p-2.5 rounded-lg border text-left font-mono transition-colors ${
                            abyssStepIdx === sIdx
                              ? 'border-klein bg-klein-soft text-ink-primary'
                              : 'border-rule bg-plaster text-ink-muted hover:text-ink-primary'
                          }`}
                        >
                          <div className="text-[10px] opacity-70 tabular-nums">{s.code}</div>
                          <div className="text-[11px] font-semibold truncate">{s.title}</div>
                        </button>
                      ))}
                    </div>
                    <p className="text-xs font-mono text-ink-secondary bg-plaster border border-rule rounded-lg px-3.5 py-2.5">
                      <span className="text-klein font-semibold mr-2">
                        {active.steps[abyssStepIdx].code}:
                      </span>
                      {active.steps[abyssStepIdx].detail}
                    </p>
                  </div>
                )}

                {active.id === 'mom-ai' && (
                  <div className="bg-plaster border border-rule rounded-xl p-5 space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                      <span>Log-Mel Conv2D AE / VAE Spectrum</span>
                      <span className="text-klein font-semibold tabular-nums">0.974 SSIM · 14 ms</span>
                    </div>
                    <svg viewBox="0 0 320 72" className="w-full h-20" role="img" aria-label="Audio spectrum">
                      {WAVE_HEIGHTS.map((h, i) => (
                        <rect
                          key={i}
                          x={8 + i * 19.5}
                          y={66 - h * 0.65}
                          width="11"
                          height={h * 0.65}
                          rx="2"
                          fill={h > 70 ? 'var(--studio-accent)' : 'currentColor'}
                          fillOpacity={h > 70 ? 0.9 : 0.25}
                        />
                      ))}
                    </svg>
                    <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                      <div className="p-3 rounded-lg bg-canvas border border-rule">
                        <div className="text-[10px] text-ink-muted">ASR Router</div>
                        <div className="font-semibold text-ink-primary mt-0.5">Whisper ↔ Sarvam AI</div>
                      </div>
                      <div className="p-3 rounded-lg bg-canvas border border-rule">
                        <div className="text-[10px] text-ink-muted">ChromaDB RAG</div>
                        <div className="font-semibold text-klein mt-0.5 tabular-nums">-65% Context Tokens</div>
                      </div>
                    </div>
                  </div>
                )}

                {active.id === 'bookmyhall' && active.images && (
                  <div className="space-y-3">
                    <div className="aspect-video rounded-xl overflow-hidden bg-stone border border-rule">
                      <img
                        src={active.images[bookImgIdx]}
                        alt={`BookMyHall UI frame ${bookImgIdx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {active.images.map((src, i) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setBookImgIdx(i)}
                          aria-label={`Inspect BookMyHall screenshot ${i + 1}`}
                          className={`aspect-video rounded-lg overflow-hidden border ${
                            bookImgIdx === i ? 'border-klein ring-1 ring-klein' : 'border-rule opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img src={src} alt="" aria-hidden="true" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {active.id === 'finexplain' && (
                  <div className="bg-plaster border border-rule rounded-xl p-5 space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="inline-flex items-center gap-1.5 text-emerald-ok font-medium">
                        <ShieldCheck size={15} weight="fill" aria-hidden="true" />
                        <span>Credit Agreement &amp; KFS Audit</span>
                      </span>
                      <span className="text-klein font-semibold tabular-nums">100% Faithfulness</span>
                    </div>
                    <div className="p-3.5 rounded-lg bg-canvas border border-rule font-mono text-xs space-y-2">
                      <div className="text-ink-muted">Extracted Deterministic Covenant Check:</div>
                      <div className="text-ink-primary">
                        Prepayment penalty calculated via Python module (
                        <code className="px-1.5 py-0.5 rounded bg-plaster border border-rule">
                          2.0% + 18% GST
                        </code>
                        ), linked to{' '}
                        <span className="text-klein">[Sanction Letter, Page 14, Sec 4.2]</span>.
                      </div>
                      <div className="text-[11px] text-emerald-ok">
                        ✓ InjectionGuard &amp; PiiGuard passed · Confidence &gt; 70% threshold
                      </div>
                    </div>
                  </div>
                )}

                {active.id === 'researchmind' && (
                  <div className="bg-plaster border border-rule rounded-xl p-5 space-y-3">
                    <div className="font-mono text-xs text-ink-muted">Multi-Agent Stage Topology</div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {active.steps.map((s) => (
                        <div key={s.code} className="p-3 rounded-lg bg-canvas border border-rule space-y-1">
                          <div className="font-mono text-[10px] text-klein tabular-nums">{s.code}</div>
                          <div className="font-mono text-xs font-semibold text-ink-primary">{s.title}</div>
                          <div className="text-[11px] text-ink-secondary leading-snug">{s.detail}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Metrics Strip */}
                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-rule">
                  {active.metrics.map((m) => (
                    <div key={m.label} className="space-y-0.5">
                      <dt className="font-mono text-[10px] text-ink-muted">{m.label}</dt>
                      <dd className="font-mono text-lg font-semibold text-ink-primary tabular-nums">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </AnimatePresence>

            <div className="pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
              <div className="flex flex-wrap gap-1.5 text-[11px] text-ink-muted" translate="no">
                {active.stack.slice(0, 5).map((s) => (
                  <span key={s} className="px-2 py-0.5 rounded bg-plaster border border-rule">
                    {s}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => navigate(`/projects/${active.id}`)}
                data-cursor="OPEN STUDY"
                className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-klein text-klein-ink font-medium shrink-0"
              >
                <span>Inspect Architecture</span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioProjects;
