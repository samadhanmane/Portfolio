import React, { useState } from 'react';
import { Briefcase, GraduationCap } from '@phosphor-icons/react';
import { studioExperience, studioProfile } from '../data/studioData';

export const StudioExperienceTimeline: React.FC = () => {
  const [activeStage, setActiveStage] = useState(1);

  return (
    <section
      id="experience"
      tabIndex={-1}
      className="relative z-10 py-14 sm:py-20 border-b border-rule max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-10"
    >
      <div className="bg-plaster/95 backdrop-blur-md border border-rule-strong/40 rounded-[24px] p-6 sm:p-10">
      {/* Top Unboxed Editorial Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-14 border-b border-rule">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-klein">
            <Briefcase size={15} aria-hidden="true" />
            <span>01 / Active Internship · {studioExperience.period}</span>
          </div>
          <h2 className="studio-h2 text-ink-primary">
            {studioExperience.organization} —{' '}
            <em className="font-serif italic font-normal text-klein">{studioExperience.role}</em>
          </h2>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
            {studioExperience.summary}
          </p>
        </div>

        {/* Academic Anchor cleanly beside headline */}
        <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-8 space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
            <GraduationCap size={16} className="text-klein" aria-hidden="true" />
            <span>Education</span>
          </div>
          <div className="text-xl font-semibold text-ink-primary">
            {studioProfile.education.school}
          </div>
          <div className="text-sm text-ink-secondary">{studioProfile.education.degree}</div>
          <div className="flex items-center justify-between pt-2 font-mono text-xs text-ink-muted tabular-nums">
            <span>{studioProfile.education.period}</span>
            <span className="text-emerald-ok font-semibold">CGPA {studioProfile.education.cgpa}</span>
          </div>
        </div>
      </div>

      {/* Horizontal Ruled 3-Stage Calibration Spine (Zero Rounded Box Cards) */}
      <div className="pt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {studioExperience.stages.map((stage, idx) => {
          const isCurrent = activeStage === idx;
          return (
            <button
              key={stage.code}
              type="button"
              onClick={() => setActiveStage(idx)}
              aria-pressed={isCurrent}
              className="text-left group border-t pt-6 transition-colors space-y-3"
              style={{
                borderColor: isCurrent ? 'var(--studio-accent)' : 'var(--studio-border)',
              }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span
                  className={`font-serif italic text-4xl sm:text-5xl tabular-nums transition-colors ${
                    isCurrent ? 'text-klein' : 'text-ink-muted group-hover:text-ink-primary'
                  }`}
                >
                  {stage.code}
                </span>
                <span className="font-mono text-[11px] text-ink-muted">{stage.tool}</span>
              </div>
              <h3 className="text-xl font-semibold text-ink-primary">{stage.title}</h3>
              <p className="text-sm text-ink-secondary leading-relaxed">{stage.detail}</p>
            </button>
          );
        })}
      </div>

      <div className="pt-10 flex flex-wrap gap-3 font-mono text-xs text-ink-muted" translate="no">
        <span className="text-ink-primary mr-2">Edge Targets:</span>
        {studioExperience.stack.map((tech, idx) => (
          <span key={tech}>
            {tech}
            {idx < studioExperience.stack.length - 1 ? ' ·' : ''}
          </span>
        ))}
      </div>
      </div>
    </section>
  );
};

export default StudioExperienceTimeline;
