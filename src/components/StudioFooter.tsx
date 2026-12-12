import React from 'react';
import { ArrowUp } from '@phosphor-icons/react';
import { studioProfile } from '../data/studioData';

export const StudioFooter: React.FC = () => {
  return (
    <footer className="border-t border-rule bg-plaster py-12 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[82rem] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="text-sm font-semibold text-ink-primary" translate="no">
            {studioProfile.fullName}
          </div>
          <div className="font-mono text-xs text-ink-muted tabular-nums">
            {studioProfile.location} · {studioProfile.coords} · © 2026
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-ink-secondary">
          <a href={studioProfile.github} target="_blank" rel="noreferrer" className="hover:text-klein transition-colors">
            GitHub ↗
          </a>
          <a href={studioProfile.linkedin} target="_blank" rel="noreferrer" className="hover:text-klein transition-colors">
            LinkedIn ↗
          </a>
          <a href={`mailto:${studioProfile.email}`} className="hover:text-klein transition-colors">
            Email ↗
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            aria-label="Scroll to top"
            className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full border border-rule bg-canvas text-ink-primary hover:border-klein transition-colors"
          >
            <span>Top</span>
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default StudioFooter;
