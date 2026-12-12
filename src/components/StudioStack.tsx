import React, { useState } from 'react';
import { studioDomains, studioExploring } from '../data/studioData';

export const StudioStack: React.FC = () => {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  return (
    <section
      id="stack"
      tabIndex={-1}
      className="py-20 sm:py-28 border-b border-rule max-w-[82rem] mx-auto px-4 sm:px-6 lg:px-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-rule" data-reveal-section>
        <div className="space-y-3 max-w-2xl">
          <div className="font-mono text-xs text-klein">04 / Capabilities &amp; Stack</div>
          <h2 className="studio-h2 text-ink-primary">
            Focused stack from{' '}
            <em className="font-serif italic font-normal text-klein">tensors to edge</em>.
          </h2>
        </div>
        <span className="font-mono text-xs text-ink-muted">Hover row to spotlight domain</span>
      </div>

      {/* ped.ro inspired focus-dimming rows */}
      <div className="divide-y divide-rule border-b border-rule">
        {studioDomains.map((dom) => {
          const dimmed = hoveredRow !== null && hoveredRow !== dom.index;
          return (
            <div
              key={dom.index}
              onMouseEnter={() => setHoveredRow(dom.index)}
              onMouseLeave={() => setHoveredRow(null)}
              className={`py-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-baseline transition-opacity duration-150 ${
                dimmed ? 'opacity-45' : 'opacity-100'
              }`}
            >
              <div className="lg:col-span-4 space-y-1">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-klein tabular-nums">{dom.index}</span>
                  <h3 className="text-xl font-semibold text-ink-primary">{dom.name}</h3>
                </div>
                <p className="font-mono text-xs text-ink-muted pl-7">Applied: {dom.usedIn}</p>
              </div>
              <div className="lg:col-span-8 flex flex-wrap gap-2" translate="no">
                {dom.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs px-3 py-1.5 rounded-full bg-canvas border border-rule text-ink-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Currently Exploring Horizon */}
      <div className="pt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="font-mono text-xs text-ink-muted shrink-0">Currently Exploring →</div>
        <div className="flex flex-wrap gap-2.5">
          {studioExploring.map((topic) => (
            <span
              key={topic}
              className="font-mono text-xs px-3.5 py-1.5 rounded-full bg-klein-soft text-klein font-medium"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudioStack;
