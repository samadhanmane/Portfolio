import React, { useState } from 'react';
import { Briefcase, GraduationCap } from '@phosphor-icons/react';
import { studioExperience, studioProfile } from '../data/studioData';

export const StudioExperience: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState(1);

  return (
    <section
      id="experience"
      tabIndex={-1}
      className="py-20 sm:py-28 border-b border-rule max-w-[82rem] mx-auto px-4 sm:px-6 lg:px-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Sticky Typographic Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6" data-reveal-section>
          <div className="font-mono text-xs text-klein">01 / Experience &amp; Academics</div>
          <h2 className="studio-h2 text-ink-primary">
            Applied vision on{' '}
            <em className="font-serif italic font-normal text-klein">embedded silicon</em>.
          </h2>
          <p className="text-base text-ink-secondary leading-relaxed max-w-md">
            {studioExperience.summary}
          </p>

          {/* Education Specification Card */}
          <div className="pt-6 border-t border-rule space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
              <GraduationCap size={16} className="text-klein" aria-hidden="true" />
              <span>Undergraduate Foundation</span>
            </div>
            <div className="text-lg font-semibold text-ink-primary">
              {studioProfile.education.school}
            </div>
            <div className="text-sm text-ink-secondary">{studioProfile.education.degree}</div>
            <div className="flex items-center justify-between pt-1 font-mono text-xs text-ink-muted tabular-nums">
              <span>{studioProfile.education.period}</span>
              <span className="text-ink-primary font-semibold">
                CGPA {studioProfile.education.cgpa}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Role Card + 3-Stage Calibration Dial */}
        <div className="lg:col-span-7 space-y-6" data-reveal-section>
          <article className="bg-canvas border border-rule rounded-2xl p-6 sm:p-8 space-y-7">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-rule">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-klein font-medium">
                  <Briefcase size={15} aria-hidden="true" />
                  <span>{studioExperience.location}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-ink-primary">
                  {studioExperience.organization} — {studioExperience.role}
                </h3>
              </div>
              <div className="text-left sm:text-right space-y-1">
                <div className="font-mono text-xs font-medium text-ink-primary tabular-nums">
                  {studioExperience.period}
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-ok bg-emerald-soft px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-ok" aria-hidden="true" />
                  Active Role
                </span>
              </div>
            </div>

            {/* Interactive Stage Accordion Selector */}
            <div className="space-y-3">
              {studioExperience.stages.map((stage, idx) => {
                const open = selectedStage === idx;
                return (
                  <button
                    key={stage.code}
                    type="button"
                    onClick={() => setSelectedStage(idx)}
                    aria-expanded={open}
                    className={`w-full text-left p-5 rounded-xl border transition-colors ${
                      open
                        ? 'bg-plaster border-klein'
                        : 'bg-canvas border-rule hover:border-rule-strong'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-klein font-semibold tabular-nums">
                          {stage.code}
                        </span>
                        <span className="font-semibold text-base text-ink-primary">
                          {stage.title}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-ink-muted">{stage.tool}</span>
                    </div>
                    {open && (
                      <p className="mt-3 pt-3 border-t border-rule text-sm text-ink-secondary leading-relaxed">
                        {stage.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {studioExperience.stack.map((tech) => (
                <span
                  key={tech}
                  translate="no"
                  className="font-mono text-xs px-3 py-1 rounded-full bg-stone/70 border border-rule text-ink-primary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default StudioExperience;
