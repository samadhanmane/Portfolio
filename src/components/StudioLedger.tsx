import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CaretDown, CaretUp } from '@phosphor-icons/react';
import { studioLedger } from '../data/studioData';

export const StudioLedger: React.FC = () => {
  const [openId, setOpenId] = useState<string>('pipeshub');

  return (
    <section
      id="ledger"
      tabIndex={-1}
      className="relative z-10 py-16 sm:py-24 border-b border-rule max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-10"
    >
      <div className="bg-plaster/95 backdrop-blur-md border border-rule-strong/40 rounded-[24px] p-6 sm:p-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-rule">
        <div className="space-y-3 max-w-2xl">
          <div className="font-mono text-xs text-klein">03 / Open Source &amp; Recognition</div>
          <h2 className="studio-h2 text-ink-primary">
            Upstream fixes &amp;{' '}
            <em className="font-serif italic font-normal text-klein">verified wins</em>.
          </h2>
        </div>
        <span className="font-mono text-xs text-ink-muted">Expand row for patch verification</span>
      </div>

      <div className="divide-y divide-rule border-b border-rule">
        {studioLedger.map((entry) => {
          const isOpen = openId === entry.id;
          return (
            <div key={entry.id} className="py-7 sm:py-8">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : entry.id)}
                aria-expanded={isOpen}
                className="w-full text-left flex flex-col lg:flex-row lg:items-baseline gap-2 lg:gap-4 group"
              >
                <div className="flex items-baseline gap-3 shrink-0">
                  <span className="font-mono text-xs text-klein">{entry.kind}</span>
                  <span className="text-lg sm:text-2xl font-semibold text-ink-primary group-hover:text-klein transition-colors">
                    {entry.title}
                  </span>
                </div>
                <span className="hidden lg:block flex-1 h-px dotted-rule mb-1.5" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs shrink-0 tabular-nums">
                  <span className="text-emerald-ok font-medium">{entry.status}</span>
                  <span className="text-ink-muted">{entry.date}</span>
                  {isOpen ? (
                    <CaretUp size={15} className="text-ink-primary" aria-hidden="true" />
                  ) : (
                    <CaretDown size={15} className="text-ink-muted" aria-hidden="true" />
                  )}
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <p className="lg:col-span-5 text-sm sm:text-base text-ink-secondary leading-relaxed">
                        {entry.summary}
                      </p>
                      <div className="lg:col-span-7 space-y-4">
                        <ul className="space-y-2 text-sm text-ink-primary">
                          {entry.details.map((d) => (
                            <li key={d} className="flex items-start gap-2.5">
                              <span className="text-klein font-mono text-xs mt-1">—</span>
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-3 font-mono text-xs pt-1">
                          <a
                            href={entry.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-klein text-klein-ink font-medium"
                          >
                            <span>Primary Verification Link</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                          <a
                            href={entry.secondaryLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full border border-rule text-ink-primary hover:border-klein transition-colors"
                          >
                            <span>{entry.secondaryLabel}</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
};

export default StudioLedger;
