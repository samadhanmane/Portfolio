import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Compass, Cpu, Code, Database, Eye, Lightning } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { studioDomains, studioExploring } from '../data/studioData';

interface ToolDetail {
  role: string;
}

const TOOL_ROLES: Record<string, ToolDetail> = {
  OpenCV: { role: 'Dataset normalization @ AI4M' },
  YOLOv9: { role: 'Detection training & mAP benchmarking' },
  ONNX: { role: 'Cross-runtime model export graph' },
  'NVIDIA Jetson Orin': { role: 'Embedded edge inference target' },
  'NVIDIA DeepStream': { role: 'Streaming pipeline compatibility' },
  'Log-Mel Spectrograms': { role: 'VAE acoustic bottleneck input' },
  PyTorch: { role: 'Conv2D Autoencoder / VAE & YOLOv9' },
  TensorFlow: { role: 'Classification & tabular workflows' },
  Keras: { role: 'Rapid layer prototyping' },
  'Scikit-learn': { role: 'Baseline eval & cross-validation' },
  'Deep Learning': { role: 'Vision & representation architectures' },
  'Hugging Face': { role: 'Pretrained encoders & MiniLM' },
  'Fine-tuning': { role: 'Domain-specific weights tuning' },
  NumPy: { role: 'Tensor transforms & financial arrays' },
  Pandas: { role: 'Benchmark evaluation tabular runs' },
  LangGraph: { role: 'Transactional tool state graphs' },
  LangChain: { role: 'RAG & multi-agent orchestrator' },
  'Agentic AI': { role: '8-stage FSM & verification loops' },
  'LLM Tool Calling': { role: 'Booking & vehicle schema execution' },
  RAG: { role: 'Hybrid search + provenance linking' },
  Reranking: { role: 'Cross-encoder 0.88 MRR scoring' },
  Whisper: { role: 'English ASR transcription path' },
  'Sarvam AI': { role: 'Hinglish accent ASR routing' },
  'FLAN-T5': { role: 'Structured meeting minute extraction' },
  Mistral: { role: 'Multi-agent synthesis & critique' },
  'Gemini API': { role: 'Grounded inference & tool schemas' },
  Python: { role: 'Async FastAPI & deterministic math' },
  FastAPI: { role: 'High-throughput OCR & RAG endpoints' },
  TypeScript: { role: 'Type-safe frontend contracts' },
  React: { role: 'Interactive dashboards & UIs' },
  'Node.js': { role: 'BookMyHall transaction services' },
  'Express.js': { role: 'Atomic lock & RBAC middleware' },
  'JWT / RBAC': { role: '10-tier organization isolation' },
  Streamlit: { role: 'MOM-ai & ResearchMind apps' },
  'Tailwind CSS': { role: 'Design token styling' },
  Pinecone: { role: 'Serverless vector index (0.88 MRR)' },
  ChromaDB: { role: 'Local RAG pruning (~65% savings)' },
  Redis: { role: '12 ms cached RAG response store' },
  PostgreSQL: { role: 'Multi-tenant VDR relational store' },
  MongoDB: { role: 'Reservation & workflow persistence' },
  Docker: { role: 'Reproducible service containers' },
  AWS: { role: 'Cloud storage & workload hosting' },
  Linux: { role: 'Jetson Orin & production shells' },
  'Git & GitHub': { role: 'Upstream PRs (PipesHub AI #3290)' },
};

const DOMAIN_ICONS: Record<string, React.ReactNode> = {
  '01': <Eye size={18} aria-hidden="true" />,
  '02': <Cpu size={18} aria-hidden="true" />,
  '03': <Lightning size={18} aria-hidden="true" />,
  '04': <Code size={18} aria-hidden="true" />,
  '05': <Database size={18} aria-hidden="true" />,
};

const DOMAIN_CASE_LINKS: Record<string, { label: string; to: string }> = {
  '01': { label: 'Inspect AI4M Pipeline', to: '/#experience' },
  '02': { label: 'MOM-ai VAE Study', to: '/projects/mom-ai' },
  '03': { label: 'ABYSS FSM Case Study', to: '/projects/abyss' },
  '04': { label: 'BookMyHall RBAC Study', to: '/projects/bookmyhall' },
  '05': { label: 'FinExplain Citations Study', to: '/projects/finexplain' },
};

export const StudioStack3D: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<string>('01');
  const activeDomain = studioDomains.find((d) => d.index === selectedIndex) ?? studioDomains[0];
  const jumpLink = DOMAIN_CASE_LINKS[activeDomain.index];

  return (
    <section
      id="stack"
      tabIndex={-1}
      className="relative z-10 py-20 sm:py-28 border-b border-rule max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-10"
    >
      {/* Solid Opaque Architectural Chamber (Completely isolates typography from background WebGL particles) */}
      <div className="bg-plaster/95 backdrop-blur-md border border-rule-strong/40 rounded-[24px] p-6 sm:p-10 space-y-10 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-rule">
          <div className="space-y-2.5 max-w-2xl">
            <div className="font-mono text-xs text-klein">04 / Capabilities &amp; Technical Matrix</div>
            <h2 className="studio-h2 text-ink-primary">
              Interactive{' '}
              <em className="font-serif italic font-normal text-klein">systems stack</em>.
            </h2>
          </div>
          <p className="text-sm text-ink-secondary max-w-sm leading-relaxed">
            Select a capability pillar to inspect exact production tooling and concrete engineering roles.
          </p>
        </div>

        {/* Two-Pane High-Contrast Specification Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Vertical Pillar Tabs */}
          <div
            role="tablist"
            aria-label="Capability domains"
            className="lg:col-span-5 flex flex-col gap-2"
          >
            {studioDomains.map((dom) => {
              const isSelected = dom.index === selectedIndex;
              return (
                <button
                  key={dom.index}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIndex(dom.index)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-canvas border-klein text-ink-primary'
                      : 'bg-transparent border-rule text-ink-secondary hover:bg-canvas/50 hover:text-ink-primary'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                        isSelected
                          ? 'bg-klein text-klein-ink border-klein'
                          : 'bg-canvas text-klein border-rule'
                      }`}
                    >
                      {DOMAIN_ICONS[dom.index]}
                    </span>
                    <div className="min-w-0">
                      <div className="font-semibold text-base truncate">{dom.name}</div>
                      <div className="font-mono text-[11px] text-ink-muted truncate">
                        {dom.usedIn}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`font-serif italic text-2xl tabular-nums shrink-0 ${
                      isSelected ? 'text-klein' : 'text-ink-muted'
                    }`}
                  >
                    {dom.index}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Solid Annotated Tool Breakdown */}
          <div className="lg:col-span-7 bg-canvas border border-rule rounded-2xl p-6 sm:p-7 space-y-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeDomain.index}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-rule">
                  <div>
                    <div className="font-mono text-xs text-klein">
                      Domain {activeDomain.index} · {activeDomain.skills.length} Verified Tools
                    </div>
                    <h3 className="text-2xl font-semibold text-ink-primary mt-0.5">
                      {activeDomain.name}
                    </h3>
                  </div>

                  {jumpLink.to.startsWith('/#') ? (
                    <a
                      href={jumpLink.to}
                      className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full bg-klein text-klein-ink font-mono text-xs font-medium shrink-0"
                    >
                      <span>{jumpLink.label}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      to={jumpLink.to}
                      className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full bg-klein text-klein-ink font-mono text-xs font-medium shrink-0"
                    >
                      <span>{jumpLink.label}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeDomain.skills.map((skill) => (
                    <div
                      key={skill}
                      className="p-3.5 rounded-xl bg-stone/70 border border-rule flex flex-col justify-between gap-1"
                    >
                      <div className="font-mono text-sm font-semibold text-ink-primary" translate="no">
                        {skill}
                      </div>
                      <div className="text-xs text-ink-secondary">
                        {TOOL_ROLES[skill]?.role ?? activeDomain.usedIn}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Exploring Frontier Track on Solid Surface */}
        <div className="pt-8 border-t border-rule space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-klein">
            <Compass size={15} aria-hidden="true" />
            <span>Active R&amp;D Frontiers</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {studioExploring.map((topic, idx) => (
              <div
                key={topic}
                className="p-4 rounded-xl bg-canvas border border-rule space-y-1.5"
              >
                <div className="font-mono text-[10px] text-klein tabular-nums">
                  VECTOR 0{idx + 1}
                </div>
                <div className="text-sm font-semibold text-ink-primary leading-snug">{topic}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioStack3D;
