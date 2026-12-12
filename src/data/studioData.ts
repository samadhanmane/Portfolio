import AbyssMain from '../assets/AbyssMain.webp';
import AbyssLive from '../assets/AbyssLive.webp';
import BookMyHall1 from '../assets/BookMyHall1.webp';
import BookMyHall2 from '../assets/BookMyHall2.webp';
import BookMyHall3 from '../assets/BookMyHall3.webp';
import BookMyHall4 from '../assets/BookMyHall4.webp';
import BookMyHall5 from '../assets/BookMyHall5.webp';
import FinExplainLive from '../assets/FinExplainLive.webp';
import FinExplainExamples from '../assets/FinExplainExamples.webp';

export const studioProfile = {
  name: 'Samadhan Mane',
  fullName: 'Samadhan Mane',
  monogram: 'SM / 26',
  role: 'AI/ML Engineering Intern',
  company: 'AI4M',
  location: 'Pune, India',
  coords: '18.52°N 73.85°E',
  timezone: 'IST UTC+5:30',
  email: 'samadhanmane2324@gmail.com',
  github: 'https://github.com/samadhanmane',
  linkedin: 'https://linkedin.com/in/samadhan-mane',
  resumePath: '/Samadhan_Mane_AIML_Resume.pdf',
  education: {
    degree: 'B.Tech in Computer Engineering',
    school: 'MIT Academy of Engineering, Pune',
    period: '2023 – 2027',
    cgpa: '7.49 / 10',
  },
};

export const studioExperience = {
  id: 'ai4m',
  organization: 'AI4M',
  role: 'AI/ML Intern',
  period: 'Oct 2026 – Present',
  location: 'Computer Vision & Edge Deployment',
  summary:
    'Developing OpenCV image preprocessing pipelines, training and benchmarking YOLOv9 object detection models, and initiating embedded deployment workflows on NVIDIA Jetson Orin via ONNX and DeepStream.',
  stages: [
    {
      code: '01',
      title: 'Dataset Curation',
      tool: 'Python · OpenCV',
      detail:
        'Built reproducible image preprocessing pipelines to normalize lighting, resolution, and annotation schemas before training.',
    },
    {
      code: '02',
      title: 'YOLOv9 Benchmarking',
      tool: 'PyTorch · YOLOv9',
      detail:
        'Trained custom detection weights and evaluated precision, recall, F1-score, and mAP curves across domain edge cases.',
    },
    {
      code: '03',
      title: 'Edge Runtime Export',
      tool: 'ONNX · Jetson Orin · DeepStream',
      detail:
        'Exported trained YOLOv9 checkpoints to ONNX and assessed NVIDIA DeepStream compatibility and throughput constraints on Jetson Orin.',
    },
  ],
  stack: ['Python', 'PyTorch', 'OpenCV', 'YOLOv9', 'ONNX', 'NVIDIA Jetson Orin', 'DeepStream', 'FastAPI'],
};

export interface StudioProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  discipline: string;
  award?: string;
  headlineMetric: string;
  summary: string;
  longDescription: string;
  stack: string[];
  github: string;
  live?: string;
  images?: string[];
  metrics: { label: string; value: string; note: string }[];
  steps: { code: string; title: string; detail: string }[];
  highlights: string[];
}

export const studioProjects: StudioProject[] = [
  {
    id: 'abyss',
    index: '01',
    title: 'ABYSS',
    subtitle: 'AI Due Diligence & Agentic RAG',
    year: '2026',
    discipline: 'Agentic RAG',
    award: '1st Place — Neobim Hackathon 2026 (INR 1.8L)',
    headlineMetric: '0.88 MRR · 12 ms Cache',
    summary:
      'Multi-tenant due diligence engine replacing brittle RAG chains with an 8-stage finite state machine, async OCR across 15+ file formats, Pinecone hybrid reranking (0.88 MRR), and Redis caching cutting repeat latency from ~3.7 s to 12 ms.',
    longDescription:
      'Built across a 4-member hackathon-winning team where I led ingestion and retrieval architecture: asynchronous PyMuPDF + Tesseract OCR parsing, MiniLM embeddings indexed in Pinecone with reranking (0.88 MRR, 94% recall), claim verification tying output spans to exact page citations, and reviewer feedback loops driving +23% domain relevance without retraining.',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Pinecone', 'Redis', 'PostgreSQL', 'Gemini 3.5 Flash Lite', 'Docker'],
    github: 'https://github.com/samadhanmane/Abyss-ai',
    live: 'https://abyss-ai-gray.vercel.app/',
    images: [AbyssMain, AbyssLive],
    metrics: [
      { label: 'Retrieval MRR', value: '0.88', note: 'Hybrid search + reranking over MiniLM Pinecone vectors' },
      { label: 'Cached Response', value: '12 ms', note: 'Redis cache down from ~3.7 s uncached traversal' },
      { label: 'Retrieval Recall', value: '94%', note: 'Semantic chunking across 15+ ingested file types' },
      { label: 'Relevance Lift', value: '+23%', note: 'Reviewer-edit prompt feedback loop without retraining' },
    ],
    steps: [
      { code: '01', title: 'INGEST', detail: 'Async PyMuPDF + Tesseract OCR normalizing 15+ business file formats.' },
      { code: '02', title: 'REWRITE', detail: 'Intent decomposition and multi-tenant scope routing.' },
      { code: '03', title: 'RETRIEVE', detail: 'MiniLM vector + hybrid Pinecone search with reranker (0.88 MRR).' },
      { code: '04', title: 'COMPLETE', detail: 'Coverage check verifying evidence density prior to synthesis.' },
      { code: '05', title: 'REASON', detail: 'Structured multi-clause reasoning over verified spans.' },
      { code: '06', title: 'AUDIT', detail: 'Claim-to-span source verification enforcing grounded outputs.' },
      { code: '07', title: 'CACHE', detail: 'Redis layer serving repeat queries in 12 ms.' },
      { code: '08', title: 'FEEDBACK', detail: 'Reviewer edits refine prompt weights (+23% relevance).' },
    ],
    highlights: [
      'Awarded 1st Place (INR 1.8 Lakh prize pool) at Neobim Hackathon 2026.',
      'Dual live Vercel deployments running over containerized FastAPI + Redis + Pinecone backend.',
      '94% retrieval recall and 0.88 MRR measured over real business due-diligence corpora.',
    ],
  },
  {
    id: 'mom-ai',
    index: '02',
    title: 'MOM-ai',
    subtitle: 'Multilingual Meeting Speech & VAE Audio Intelligence',
    year: '2026',
    discipline: 'Speech, Audio & NLP',
    headlineMetric: '0.974 SSIM · -65% Tokens',
    summary:
      'Routes English to Whisper and Indian Hinglish accents to Sarvam AI, trims prompt context tokens ~65% via ChromaDB RAG, and benchmarks custom PyTorch Conv2D Autoencoder/VAE models on log-Mel spectrograms (0.974 SSIM, 14 ms inference).',
    longDescription:
      'End-to-end acoustic-to-structured-summary pipeline combining acoustic enhancement research (PyTorch Conv2D Autoencoder and VAE reconstructing noisy log-Mel spectrograms at 0.974 SSIM and 25.34 dB PSNR in 14 ms) with practical multilingual routing across Whisper and Sarvam AI, ChromaDB context pruning (~65% token reduction), and FLAN-T5 / Mistral extraction (0.864 BERTScore).',
    stack: ['PyTorch', 'Whisper', 'Sarvam AI', 'LangChain', 'ChromaDB', 'FLAN-T5', 'Mistral', 'Streamlit'],
    github: 'https://github.com/samadhanmane/MOM-ai',
    live: 'https://meeting-assistant-mom.streamlit.app/',
    metrics: [
      { label: 'Reconstruction SSIM', value: '0.974', note: 'Log-Mel spectrogram denoising via Conv2D AE & VAE' },
      { label: 'Inference Speed', value: '14 ms', note: 'Measured acoustic pass per spectrogram frame' },
      { label: 'Token Reduction', value: '~65%', note: 'ChromaDB semantic RAG context compression' },
      { label: 'Summary BERTScore', value: '0.864', note: 'FLAN-T5 & Mistral structured minutes accuracy' },
    ],
    steps: [
      { code: '01', title: 'AUDIO / VAE', detail: 'PyTorch Conv2D Autoencoder & VAE denoising log-Mel inputs (0.974 SSIM).' },
      { code: '02', title: 'ASR ROUTE', detail: 'Switches dynamically between Whisper and Sarvam AI for Hinglish speech.' },
      { code: '03', title: 'RAG PRUNE', detail: 'LangChain + ChromaDB compresses transcript chunks by ~65% tokens.' },
      { code: '04', title: 'EXTRACT', detail: 'FLAN-T5 & Mistral synthesize structured summaries & action items (0.864 BERTScore).' },
    ],
    highlights: [
      'Live deployed on Streamlit Community Cloud with bilingual Hinglish transcript support.',
      'Reaches 25.34 dB PSNR and 0.974 SSIM in 14 ms acoustic reconstruction.',
    ],
  },
  {
    id: 'bookmyhall',
    index: '03',
    title: 'BookMyHall',
    subtitle: 'LangGraph Tool-Calling Campus Operations Platform',
    year: '2025',
    discipline: 'Full-Stack & Agents',
    headlineMetric: '10 RBAC Tiers · 5 min Locks',
    summary:
      'Transactional LangGraph + Gemini tool-calling assistant automating hall bookings, institutional vehicles, canteen pre-orders, and maintenance tickets—protected by 5-minute atomic slot locks and 10-tier per-organization RBAC.',
    longDescription:
      'Built an institutional multi-tenant platform (React, Node.js, Express, MongoDB, JWT) paired with a LangGraph agent using structured Gemini tool calling so natural-language booking requests map directly into atomic 5-minute held reservations, vehicle dispatches, canteen orders, and maintenance workflows with zero race collisions.',
    stack: ['React', 'LangGraph', 'Gemini Tool Calling', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
    github: 'https://github.com/samadhanmane/BookMyHall',
    live: 'https://book-my-hall.vercel.app/',
    images: [BookMyHall1, BookMyHall2, BookMyHall3, BookMyHall4, BookMyHall5],
    metrics: [
      { label: 'RBAC Depth', value: '10', note: 'Hierarchical approval & tenant isolation tiers' },
      { label: 'Slot Lock TTL', value: '5 min', note: 'Atomic lock preventing concurrent collision' },
      { label: 'Tool Workflows', value: '4', note: 'Halls, vehicles, canteen orders & maintenance' },
      { label: 'Race Collisions', value: '0', note: 'Transaction-guarded Express + MongoDB writes' },
    ],
    steps: [
      { code: '01', title: 'AUTH SCOPE', detail: 'JWT verification + 10-tier organization-level permission boundary.' },
      { code: '02', title: 'LANGGRAPH', detail: 'Gemini tool calling extracts dates, capacity, vehicles, and catering params.' },
      { code: '03', title: 'ATOMIC HOLD', detail: '5-minute distributed slot lock blocks duplicate reservations.' },
      { code: '04', title: 'COMMIT', detail: 'Confirms allocation across approval chains with email dispatch.' },
    ],
    highlights: [
      'Zero double-bookings under simultaneous multi-user reservation requests.',
      'Covers seminars, campus vehicles, catering, and maintenance in one unified RBAC architecture.',
    ],
  },
  {
    id: 'finexplain',
    index: '04',
    title: 'FinExplain',
    subtitle: 'Zero-Hallucination Credit & Loan Agreement RAG',
    year: '2026',
    discipline: 'Financial RAG',
    headlineMetric: '100% Faithfulness · 67 Tests',
    summary:
      'Parses credit agreements, loan contracts, Key Fact Statements, and sanction letters—decoupling deterministic Python math (EMI, APR, penalties) from cited Gemini explanations with <70% HITL escalation.',
    longDescription:
      'Designed specifically for high-stakes credit contracts where LLMs drop qualifiers ("+ 18% GST", lock-in terms, notice periods) or invent compound math. Runs InjectionGuard + PiiGuard, computes financial math strictly in Python, attaches per-sentence source coordinates (90.7% citation accuracy, 100% faithfulness across 25 benchmark queries), and passes 67 automated tests.',
    stack: ['Python 3.11', 'FastAPI', 'React 18', 'TypeScript', 'Pinecone Serverless', 'Gemini 3.5 Flash Lite'],
    github: 'https://github.com/samadhanmane/FinExplain',
    live: 'https://finexplain-ai.vercel.app/',
    images: [FinExplainLive, FinExplainExamples],
    metrics: [
      { label: 'Faithfulness', value: '100%', note: '25 benchmark credit-agreement evaluation queries' },
      { label: 'Citation Accuracy', value: '90.7%', note: 'Per-sentence [Document, Page X, Section Y] links' },
      { label: 'Condition Recall', value: '88.5%', note: 'Preserves fine-print GST, lock-in & notice terms' },
      { label: 'Test Suite', value: '67', note: 'Passing automated unit & safety tests' },
    ],
    steps: [
      { code: '01', title: 'GUARD', detail: 'SlowAPI limits, InjectionGuard & PII masking before LLM egress.' },
      { code: '02', title: 'INDEX', detail: 'Clause & fine-print qualifier chunking into Pinecone.' },
      { code: '03', title: 'PYTHON MATH', detail: 'Deterministic EMI, APR & broken-period interest formulas.' },
      { code: '04', title: 'CITE / HITL', detail: 'Per-sentence provenance check; escalates <70% confidence answers.' },
    ],
    highlights: [
      'Zero LLM math hallucinations via deterministic Python calculation module.',
      'Protects PAN/Aadhaar/mobile identifiers via PiiGuard prior to API inference.',
    ],
  },
  {
    id: 'researchmind',
    index: '05',
    title: 'ResearchMind',
    subtitle: 'Multi-Agent Web Research Synthesizer',
    year: '2026',
    discipline: 'Multi-Agent NLP',
    headlineMetric: '4 Agent Stages · CLI & UI',
    summary:
      'Modular LangChain + Mistral + Tavily multi-agent research workflow dividing live discovery, clean URL extraction, report drafting, and automated Critic validation across CLI and Streamlit interfaces.',
    longDescription:
      'Implements four cleanly decoupled stages—Search (Tavily API), Reader (web URL scraper isolating core article bodies from boilerplate), Writer (Mistral markdown synthesis), and Critic (rubric evaluation producing scores and actionable revision notes).',
    stack: ['Python', 'LangChain', 'Mistral', 'Tavily Search API', 'Streamlit'],
    github: 'https://github.com/samadhanmane/ResearchMind',
    metrics: [
      { label: 'Agent Stages', value: '4', note: 'Search → Reader → Writer → Critic' },
      { label: 'Run Modes', value: '2', note: 'Interactive Streamlit UI & headless CLI' },
      { label: 'Critique Loop', value: 'Auto', note: 'Draft rubric scoring & revision notes' },
      { label: 'Architecture', value: 'Modular', note: 'Swappable LLM & retriever modules' },
    ],
    steps: [
      { code: '01', title: 'SEARCH', detail: 'Tavily web search surfaces live authoritative sources.' },
      { code: '02', title: 'READER', detail: 'Scrapes and strips navigation chrome into clean prose bodies.' },
      { code: '03', title: 'WRITER', detail: 'Mistral chain synthesizes cited structured reports.' },
      { code: '04', title: 'CRITIC', detail: 'Evaluates draft accuracy and flags missing coverage.' },
    ],
    highlights: [
      'Clean separation between URL extraction, synthesis, and quality critique.',
      'Supports both interactive Streamlit exploration and automated CLI runs.',
    ],
  },
];

export const studioLedger = [
  {
    id: 'pipeshub',
    kind: 'Open Source Contribution',
    title: 'PipesHub AI — Reasoning-Effort Defaults for LLM Models',
    status: 'Merged Upstream (PR #3828 ← #3290)',
    date: '2026',
    link: 'https://github.com/pipeshub-ai/pipeshub-ai/pull/3290',
    secondaryLink: 'https://github.com/pipeshub-ai/pipeshub-ai/pull/3828',
    secondaryLabel: 'Merged PR #3828',
    summary:
      'Resolved a production crash on reasoning-capable models when no effort level was provided due to a hardcoded "high" default.',
    details: [
      'Introduced 3-tier resolution precedence: Request Override → Model-Level Default → Platform Fallback.',
      'Patched _reasoning_effort_kwargs() in app/utils/aimodels.py with unit tests and "none" → "low" safety clamping.',
      'Maintainers incorporated and credited #3290 inside merged PR #3828 with schema persistence and Bedrock checks.',
    ],
  },
  {
    id: 'neobim',
    kind: 'National Recognition',
    title: '1st Place — Neobim Hackathon 2026',
    status: 'INR 1.8 Lakh Prize Pool',
    date: 'Apr 2026',
    link: 'https://github.com/samadhanmane/Abyss-ai',
    secondaryLink: 'https://abyss-ai-gray.vercel.app/',
    secondaryLabel: 'Live Winning App',
    summary:
      'Won 1st Place nationally leading Ingestion & Hybrid Retrieval for ABYSS across a 4-member engineering team.',
    details: [
      'Delivered async OCR across 15+ document formats, Pinecone hybrid reranking (0.88 MRR), and 94% recall.',
      'Cut repeat due-diligence query latency from ~3.7 s to 12 ms via Redis caching.',
    ],
  },
];

export const studioDomains = [
  {
    index: '01',
    name: 'Computer Vision & Edge AI',
    usedIn: 'AI4M Internship · MOM-ai',
    skills: ['OpenCV', 'YOLOv9', 'ONNX', 'NVIDIA Jetson Orin', 'NVIDIA DeepStream', 'Log-Mel Spectrograms'],
  },
  {
    index: '02',
    name: 'AI & Representation Learning',
    usedIn: 'MOM-ai VAE · AI4M Detection',
    skills: ['PyTorch', 'TensorFlow', 'Keras', 'Scikit-learn', 'Deep Learning', 'Hugging Face', 'Fine-tuning', 'NumPy', 'Pandas'],
  },
  {
    index: '03',
    name: 'Agentic AI & Hybrid Retrieval',
    usedIn: 'ABYSS · FinExplain · BookMyHall · ResearchMind',
    skills: ['LangGraph', 'LangChain', 'Agentic AI', 'LLM Tool Calling', 'RAG', 'Reranking', 'Whisper', 'Sarvam AI', 'FLAN-T5', 'Mistral', 'Gemini API'],
  },
  {
    index: '04',
    name: 'Full-Stack & Async Backends',
    usedIn: 'ABYSS · BookMyHall · FinExplain',
    skills: ['Python', 'FastAPI', 'TypeScript', 'React', 'Node.js', 'Express.js', 'JWT / RBAC', 'Streamlit', 'Tailwind CSS'],
  },
  {
    index: '05',
    name: 'Infrastructure & Vector Stores',
    usedIn: 'ABYSS 12ms Cache · PipesHub OSS',
    skills: ['Pinecone', 'ChromaDB', 'Redis', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'Linux', 'Git & GitHub'],
  },
];

export const studioExploring = [
  'Agentic AI State Machines',
  'Computer Vision on Jetson Orin',
  'ONNX Graph Quantization',
  'Multi-Provider LLM Routing',
  'Zero-Hallucination Citation RAG',
];
