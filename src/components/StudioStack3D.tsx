import React, { useState } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { studioDomains, studioExploring } from '../data/studioData';

export const StudioStack3D: React.FC = () => {
  const [activeRow, setActiveRow] = useState<string>('01');

  return (
    <section
      id="stack"
      tabIndex={-1}
      className="relative z-10 py-20 sm:py-28 border-b border-rule max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-rule">
        <div className="space-y-3 max-w-2xl">
          <div className="font-mono text-xs text-klein">04 / Technical Domains</div>
          <h2 className="studio-h2 text-ink-primary">
            From{' '}
            <em className="font-serif italic font-normal text-klein">training loops</em> to
            embedded targets.
          </h2>
        </div>
        <span className="font-mono text-xs text-ink-muted">
          Hover or select band to elevate deployed tooling
        </span>
      </div>

      {/* Spatial Typography Bands (Zero Card Boxes) */}
      <div className="divide-y divide-rule border-b border-rule perspective-stage">
        {studioDomains.map((domain) => {
          const isActive = activeRow === domain.index;
          return (
            <div
              key={domain.index}
              onMouseEnter={() => setActiveRow(domain.index)}
              onClick={() => setActiveRow(domain.index)}
              className={`py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center cursor-pointer transition-all duration-300 ${
                isActive ? 'lg:translate-x-2 opacity-100' : 'opacity-55 hover:opacity-90'
              }`}
            >
              <div className="lg:col-span-5 flex items-baseline gap-4">
                <span
                  className={`font-serif italic text-3xl sm:text-4xl tabular-nums transition-colors ${
                    isActive ? 'text-klein' : 'text-ink-muted'
                  }`}
                >
                  {domain.index}
                </span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-ink-primary">
                    {domain.name}
                  </h3>
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted mt-1">
                    <span>Shipped in: {domain.usedIn}</span>
                    {isActive && <ArrowUpRight size={12} className="text-klein" aria-hidden="true" />}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs sm:text-[13px]" translate="no">
                {domain.skills.map((skill, idx) => (
                  <span
                    key={skill}
                    className={`transition-colors ${
                      isActive ? 'text-ink-primary' : 'text-ink-muted'
                    }`}
                  >
                    {skill}
                    {idx < domain.skills.length - 1 && (
                      <span className="ml-4 text-rule-strong" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Currently Exploring Continuous Line */}
      <div className="pt-10 flex flex-col lg:flex-row lg:items-baseline justify-between gap-4 font-mono text-xs">
        <span className="text-klein shrink-0">Active Research Vectors →</span>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-ink-secondary">
          {studioExploring.map((topic, idx) => (
            <span key={topic} className="inline-flex items-center gap-2">
              <span className="text-klein opacity-70 tabular-nums">0{idx + 1}</span>
              <span className="text-ink-primary">{topic}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudioStack3D;
