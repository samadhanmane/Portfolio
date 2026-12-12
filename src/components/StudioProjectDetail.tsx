import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CaretLeft,
  CaretRight,
  CheckCircle,
  GithubLogo,
  Trophy,
  X,
} from '@phosphor-icons/react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { studioProjects } from '../data/studioData';
import StudioNav from './StudioNav';
import StudioFooter from './StudioFooter';

export const StudioProjectDetail: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [imgIdx, setImgIdx] = useState(0);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const pIndex = studioProjects.findIndex((p) => p.id === projectId);
  const project = pIndex >= 0 ? studioProjects[pIndex] : undefined;
  const prev = pIndex >= 0 ? studioProjects[(pIndex - 1 + studioProjects.length) % studioProjects.length] : undefined;
  const next = pIndex >= 0 ? studioProjects[(pIndex + 1) % studioProjects.length] : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
    setImgIdx(0);
    document.title = project
      ? `${project.title} — Study | Samadhan Mane`
      : 'Study Not Found | Samadhan Mane';
    return () => {
      document.title = 'Samadhan Mane — AI Systems & Computer Vision Studio';
    };
  }, [projectId, project]);

  if (!project) {
    return (
      <div className="min-h-screen bg-plaster text-ink-primary flex flex-col">
        <StudioNav />
        <main id="studio-main" tabIndex={-1} className="flex-1 max-w-[82rem] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-36 pb-24 space-y-5 outline-none">
          <div className="font-mono text-xs text-klein">HTTP 404</div>
          <h1 className="studio-h2">Case study not found.</h1>
          <button
            type="button"
            onClick={() => navigate('/#work')}
            className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-klein text-klein-ink font-mono text-xs font-medium"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Selected Work</span>
          </button>
        </main>
        <StudioFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-plaster text-ink-primary flex flex-col">
      <StudioNav />

      <main
        id="studio-main"
        tabIndex={-1}
        className="flex-1 outline-none pt-24 sm:pt-28 pb-16 max-w-[82rem] w-full mx-auto px-4 sm:px-6 lg:px-10 space-y-12"
      >
        <div>
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary hover:text-klein transition-colors"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Return to Studio Index</span>
          </Link>
        </div>

        <header className="pb-12 border-b border-rule space-y-6">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="text-klein font-semibold">{project.index} · {project.discipline}</span>
            <span className="text-ink-muted tabular-nums">{project.year}</span>
            {project.award && (
              <span className="inline-flex items-center gap-1.5 text-emerald-ok bg-emerald-soft px-3 py-1 rounded-full font-medium">
                <Trophy size={13} weight="fill" aria-hidden="true" />
                <span>{project.award}</span>
              </span>
            )}
          </div>

          <h1 className="studio-display text-ink-primary">{project.title}</h1>
          <p className="font-serif italic text-2xl sm:text-3xl text-ink-secondary">{project.subtitle}</p>
          <p className="text-base sm:text-lg text-ink-secondary max-w-3xl leading-relaxed">
            {project.longDescription}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-klein text-klein-ink font-mono text-xs font-medium"
              >
                <span>Open Live Deployment</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 h-11 rounded-full border border-rule bg-canvas text-ink-primary font-mono text-xs hover:border-klein transition-colors"
            >
              <GithubLogo size={15} aria-hidden="true" />
              <span>View Repository</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </header>

        <section aria-label="Benchmarks" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {project.metrics.map((m) => (
            <div key={m.label} className="bg-canvas border border-rule rounded-2xl p-5 space-y-1.5">
              <div className="text-2xl sm:text-3xl font-semibold text-ink-primary tabular-nums">{m.value}</div>
              <div className="font-mono text-xs text-klein font-medium">{m.label}</div>
              <div className="text-xs text-ink-muted leading-snug">{m.note}</div>
            </div>
          ))}
        </section>

        {project.images && project.images.length > 0 && (
          <section aria-label="Interface Gallery" className="space-y-4">
            <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
              <span>Production UI Captures</span>
              <span className="tabular-nums">{imgIdx + 1} / {project.images.length}</span>
            </div>

            <div className="relative bg-canvas border border-rule rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => dialogRef.current?.showModal()}
                aria-label={`Open full preview of screen ${imgIdx + 1}`}
                className="block w-full aspect-[16/9] bg-stone"
              >
                <img src={project.images[imgIdx]} alt={`${project.title} screen ${imgIdx + 1}`} className="w-full h-full object-contain" />
              </button>
              <button
                type="button"
                onClick={() => setImgIdx((p) => (p - 1 + project.images!.length) % project.images!.length)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-canvas/90 border border-rule flex items-center justify-center"
              >
                <CaretLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => setImgIdx((p) => (p + 1) % project.images!.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-canvas/90 border border-rule flex items-center justify-center"
              >
                <CaretRight size={16} />
              </button>
            </div>
          </section>
        )}

        <section aria-label="Pipeline Steps" className="space-y-5">
          <div className="font-mono text-xs text-klein">Execution Stages</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {project.steps.map((s) => (
              <div key={s.code} className="bg-canvas border border-rule rounded-2xl p-5 space-y-2">
                <div className="font-mono text-xs text-klein tabular-nums">{s.code}</div>
                <div className="font-semibold text-ink-primary">{s.title}</div>
                <p className="text-sm text-ink-secondary leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-rule">
          <div className="lg:col-span-6 space-y-3">
            <div className="font-mono text-xs text-klein">Verified Outcomes</div>
            <ul className="space-y-2.5 text-sm sm:text-base text-ink-secondary">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <CheckCircle size={18} weight="fill" className="text-emerald-ok shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 space-y-3">
            <div className="font-mono text-xs text-klein">Core Stack</div>
            <div className="flex flex-wrap gap-2" translate="no">
              {project.stack.map((tech) => (
                <span key={tech} className="font-mono text-xs px-3 py-1.5 rounded-full bg-canvas border border-rule text-ink-primary">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {prev && next && (
          <nav aria-label="Next case studies" className="pt-8 border-t border-rule grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link to={`/projects/${prev.id}`} className="p-5 rounded-2xl bg-canvas border border-rule hover:border-klein transition-colors space-y-1">
              <div className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted">
                <ArrowLeft size={13} aria-hidden="true" /> Previous
              </div>
              <div className="font-semibold text-ink-primary">{prev.title}</div>
            </Link>
            <Link to={`/projects/${next.id}`} className="p-5 rounded-2xl bg-canvas border border-rule hover:border-klein transition-colors space-y-1 sm:text-right">
              <div className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted sm:justify-end">
                Next <ArrowRight size={13} aria-hidden="true" />
              </div>
              <div className="font-semibold text-ink-primary">{next.title}</div>
            </Link>
          </nav>
        )}
      </main>

      {project.images && project.images.length > 0 && (
        <dialog
          ref={dialogRef}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') setImgIdx((p) => (p + 1) % project.images!.length);
            if (e.key === 'ArrowLeft') setImgIdx((p) => (p - 1 + project.images!.length) % project.images!.length);
          }}
          className="m-auto max-w-[92vw] max-h-[90vh] bg-canvas text-ink-primary border border-rule rounded-2xl p-4 sm:p-6 backdrop:bg-black/80"
        >
          <div className="flex items-center justify-between pb-3 border-b border-rule mb-4">
            <span className="font-mono text-xs tabular-nums">
              {project.title} — Screen {imgIdx + 1} / {project.images.length}
            </span>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close lightbox"
              className="w-9 h-9 rounded-full border border-rule flex items-center justify-center"
            >
              <X size={16} />
            </button>
          </div>
          <img
            src={project.images[imgIdx]}
            alt={`${project.title} expanded ${imgIdx + 1}`}
            className="max-h-[72vh] w-auto object-contain rounded-lg"
          />
        </dialog>
      )}

      <StudioFooter />
    </div>
  );
};

export default StudioProjectDetail;
