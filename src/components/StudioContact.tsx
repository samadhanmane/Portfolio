import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, PaperPlaneTilt } from '@phosphor-icons/react';
import { studioProfile } from '../data/studioData';

export const StudioContact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(studioProfile.email);
      setCopied(true);
      setStatus('Email copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus(studioProfile.email);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const link = `mailto:${studioProfile.email}?subject=${encodeURIComponent(
      `Portfolio Inquiry — ${form.name}`
    )}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`;
    window.location.href = link;
    setStatus('Opened default mail client with draft.');
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="py-20 sm:py-28 max-w-[82rem] mx-auto px-4 sm:px-6 lg:px-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-6 space-y-6" data-reveal-section>
          <div className="font-mono text-xs text-klein">05 / Connect</div>
          <h2 className="studio-display text-ink-primary leading-none">
            Let’s build something{' '}
            <em className="font-serif italic font-normal text-klein">measured</em>.
          </h2>
          <p className="text-base text-ink-secondary leading-relaxed max-w-md">
            Available for AI/ML engineering roles, edge vision deployments, and production RAG collaborations.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-4 h-11 rounded-full bg-canvas border border-rule hover:border-klein font-mono text-xs text-ink-primary transition-colors"
            >
              {copied ? <Check size={15} className="text-emerald-ok" /> : <Copy size={15} />}
              <span>{copied ? 'Copied Email' : studioProfile.email}</span>
            </button>
            <a
              href={studioProfile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 h-11 rounded-full border border-rule bg-canvas font-mono text-xs text-ink-primary hover:border-klein transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={studioProfile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 h-11 rounded-full border border-rule bg-canvas font-mono text-xs text-ink-primary hover:border-klein transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 bg-canvas border border-rule rounded-2xl p-6 sm:p-8 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="st-name" className="block font-mono text-xs text-ink-muted mb-1.5">
                Name
              </label>
              <input
                id="st-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Alex Rivera"
                className="w-full px-3.5 py-2.5 rounded-xl bg-plaster border border-rule-strong text-base text-ink-primary focus:border-klein"
              />
            </div>
            <div>
              <label htmlFor="st-email" className="block font-mono text-xs text-ink-muted mb-1.5">
                Email
              </label>
              <input
                id="st-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="alex@company.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-plaster border border-rule-strong text-base text-ink-primary focus:border-klein"
              />
            </div>
          </div>

          <div>
            <label htmlFor="st-msg" className="block font-mono text-xs text-ink-muted mb-1.5">
              Message
            </label>
            <textarea
              id="st-msg"
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              placeholder="Share details on the role, problem scope, or collaboration…"
              className="w-full px-3.5 py-2.5 rounded-xl bg-plaster border border-rule-strong text-base text-ink-primary focus:border-klein resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="submit"
              data-cursor="SEND"
              className="inline-flex items-center gap-2 px-6 h-11 rounded-full bg-klein text-klein-ink font-mono text-xs font-medium hover:opacity-95"
            >
              <PaperPlaneTilt size={15} aria-hidden="true" />
              <span>Compose Note</span>
            </button>
            <p role="status" aria-live="polite" className="font-mono text-xs text-emerald-ok">
              {status}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default StudioContact;
