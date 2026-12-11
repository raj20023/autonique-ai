export type DemoType =
  | 'dm-automation'
  | 'comic-translation'
  | 'multi-agent'
  | 'course-generator'
  | 'face-clustering'
  | 'offline-translator'
  | 'voxxwire'
  | 'offline-ocr';

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  category: 'Agents & LLMs' | 'Computer Vision' | 'Edge & Audio' | 'AI Automation';
  summary: string;
  overview: string;
  steps: { index: string; title: string; detail: string }[];
  metrics: { value: string; label: string }[];
  stack: string[];
  telemetry: string;
  demoType: DemoType;
  liveUrl?: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  architectureTag: string;
  highlights: string[];
}

export interface ProcessNode {
  id: string;
  number: string;
  title: string;
  stage: string;
  description: string;
  inputArtifact: string;
  outputArtifact: string;
  gateMetric: string;
}

export const SITE_LINKS = {
  calendly: 'https://calendly.com/autonique-ai',
  email: 'autonique.ai@gmail.com',
  whatsapp: 'https://wa.me/917698257397',
  domain: 'https://autonique.in',
  introVideoUrl: 'https://youtu.be/98Cby4bKiBk?si=UmrZgdo1iem6j3Fx',
  introVideoEmbed: 'https://www.youtube.com/embed/98Cby4bKiBk?rel=0&modestbranding=1',
};

export const HERO_TELEMETRY_LOGS = [
  { time: '00:00.042', module: 'SUPERVISOR_AGENT', msg: 'Orchestrating 4 parallel research workers via tool-graph', status: 'OK' },
  { time: '00:00.118', module: 'VECTOR_INDEX', msg: 'Cosine similarity match 0.964 -> FAQ intent resolved', status: '96.4%' },
  { time: '00:00.205', module: 'VISION_CLUSTER', msg: 'ArcFace embeddings grouped 1,420 event frames cleanly', status: '1.8s' },
  { time: '00:00.319', module: 'EDGE_ASR_NMT', msg: 'Quantized ONNX translator running offline · 0 cloud calls', status: 'LOCAL' },
  { time: '00:00.402', module: 'OCR_INPAINT', msg: 'Detected speech bubbles -> rendered localized typography', status: 'READY' },
];

export const TECH_STACK = [
  'PyTorch',
  'LangGraph',
  'OpenAI / Anthropic / Gemini',
  'Hugging Face',
  'FastAPI',
  'OpenCV & YOLO',
  'Qdrant / pgvector',
  'ONNX / TensorRT',
  'Whisper & Edge ASR',
  'Next.js & React',
  'Docker & Kubernetes',
  'MLflow & Eval Pipelines',
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Custom AI Model Development',
    description:
      'Build tailored machine learning and deep learning models designed to solve complex business problems with high accuracy and production-grade reliability.',
    architectureTag: 'PYTORCH · FINE-TUNING · EVALS',
    highlights: ['Domain-specific training & quantization', 'Computer vision & embeddings', 'Automated benchmark harnesses'],
  },
  {
    number: '02',
    title: 'Generative AI & Multi-Agent Systems',
    description:
      'Development of AI chatbots, hybrid RAG pipelines, AI copilots, and autonomous multi-agent workflows that transform how businesses interact with data and customers.',
    architectureTag: 'RAG · TOOL-USE · ORCHESTRATION',
    highlights: ['Supervisor + worker agent graphs', 'Semantic retrieval & citations', 'Deterministic guardrails & handoff'],
  },
  {
    number: '03',
    title: 'AI SaaS Engineering',
    description:
      'End-to-end engineering of AI-powered software products using modern, scalable architectures — from rapid MVP to high-throughput production platform.',
    architectureTag: 'STREAMING · MULTI-TENANT · API',
    highlights: ['Low-latency streaming UX', 'Metered billing & multi-account', 'Observability & cost routing'],
  },
  {
    number: '04',
    title: 'AI Research & Rapid Prototyping',
    description:
      'Focused experimentation and proof-of-concept AI systems for startups and innovative enterprises validating frontier capabilities before full rollout.',
    architectureTag: 'POC · FEASIBILITY · BENCHMARKS',
    highlights: ['2-week technical validation', 'Model & latency tradeoffs', 'Clear path to production'],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'modal-7',
    title: 'Voxxwire',
    subtitle: 'Free & Open-Source Real-Time Offline Speech Translator · 10,000+ Downloads',
    tag: 'Open-Source · 10K+ Downloads',
    category: 'Edge & Audio',
    summary:
      'Free, open-source two-channel Windows meeting translator with 10,000+ downloads — capturing Mic + WASAPI Loopback via Silero VAD, faster-whisper ASR, Argos NMT, and Piper ONNX TTS with a 200ms feedback gate.',
    overview:
      'Voxxwire is our flagship free & open-source desktop AI platform with over 10,000 downloads. Built for live bilingual calls on Zoom, Teams, and Google Meet completely offline with zero cloud APIs, Channel A translates your microphone speech (EN → HI/JA), while Channel B translates incoming system audio (JA/HI → EN) with real-time subtitles and spoken Piper TTS protected by an acoustic feedback suppression gate.',
    steps: [
      { index: '01', title: 'Dual Capture + Silero VAD', detail: 'Concurrent Microphone & WASAPI loopback voice activity gating' },
      { index: '02', title: 'Streaming faster-whisper ASR', detail: 'CTranslate2 local speech-to-text with low-latency chunking' },
      { index: '03', title: 'Argos Offline Translation', detail: 'Local EN↔HI and EN↔JA neural machine translation' },
      { index: '04', title: 'Piper ONNX TTS + Feedback Gate', detail: 'Spoken voice synthesis with 200ms loopback mute window' },
    ],
    metrics: [
      { value: '10,000+', label: 'Open-source downloads' },
      { value: '2-Ch', label: 'Mic + WASAPI loopback' },
      { value: '100% Free', label: 'Open-source & offline' },
    ],
    stack: ['Open Source', 'faster-whisper', 'Silero VAD', 'Piper ONNX TTS'],
    telemetry: '10,000+ DOWNLOADS · OPEN SOURCE · OFFLINE',
    demoType: 'voxxwire',
    liveUrl: 'https://voxxwire.com/',
  },
  {
    id: 'modal-1',
    title: 'AutoniqueAI DM Automation',
    subtitle: 'AI-Powered Instagram DM Automation',
    tag: 'AI Automation',
    category: 'AI Automation',
    summary:
      'Real-time webhook integration, AI FAQ matching using embeddings and LLMs, and smart human handoff. Achieved 80% reduction in response time.',
    overview:
      'A 24/7 automated Instagram DM response system that captures every customer inquiry, turns conversations into sales, and maintains a consistent brand voice across all chats.',
    steps: [
      { index: '01', title: 'Real-Time Webhook Integration', detail: 'Instant Instagram DM capture with zero polling lag' },
      { index: '02', title: 'AI FAQ Matching', detail: 'Hybrid vector embeddings + LLM intent grounding' },
      { index: '03', title: 'Smart Human Handoff', detail: 'Confidence-threshold escalation to live agents' },
      { index: '04', title: 'Multi-Account Analytics', detail: 'Unified telemetry dashboard across workspaces' },
    ],
    metrics: [
      { value: '80%', label: 'Reduction in response time' },
      { value: '24/7', label: 'Automated responses' },
      { value: '100%', label: 'Lead capture rate' },
    ],
    stack: ['Vector Embeddings', 'LLM Routing', 'Webhooks', 'FastAPI'],
    telemetry: 'COSINE SIM > 0.89 · HANDOFF < 120ms',
    demoType: 'dm-automation',
  },
  {
    id: 'modal-2',
    title: 'Comic Translation System',
    subtitle: 'AI-Powered Global Publishing Solution',
    tag: 'Computer Vision & NLP',
    category: 'Computer Vision',
    summary:
      'End-to-end visual translation pipeline — detection, context-aware translation, inpainting, and stylized rendering — helping publishers go global fast.',
    overview:
      'Helping publication houses go global by enabling faster, more efficient comic translation through AI-powered visual processing — supporting multi-language output with context-aware quality.',
    steps: [
      { index: '01', title: 'Input Ingestion', detail: 'High-resolution comic page & panel parsing' },
      { index: '02', title: 'Bubble & Text Detection', detail: 'Vision detector localizes speech regions & masks' },
      { index: '03', title: 'Context-Aware Translation', detail: 'Character & tone-preserving LLM localization' },
      { index: '04', title: 'Inpainting & Rendering', detail: 'Clean background fill & matched comic typography' },
      { index: '05', title: 'Publish-Ready Output', detail: 'Print-grade multi-language export' },
    ],
    metrics: [
      { value: 'Global', label: 'Multi-language support' },
      { value: '10x', label: 'Faster localization workflow' },
      { value: 'Context', label: 'Character-aware translation' },
    ],
    stack: ['Object Detection', 'OCR', 'Diffusion Inpainting', 'LLM NMT'],
    telemetry: '5-STAGE CV+NLP PIPELINE · BUBBLE MASKING',
    demoType: 'comic-translation',
  },
  {
    id: 'modal-3',
    title: 'Market Research Intelligence',
    subtitle: 'AI-Powered Multi-Agent Research System',
    tag: 'Multi-Agent AI',
    category: 'Agents & LLMs',
    summary:
      'Multi-agent research system generating comprehensive market reports in minutes. A Supervisor Agent orchestrates specialized research agents and live APIs.',
    overview:
      'An AI-driven multi-agent system that generates comprehensive market research reports in minutes. A central Supervisor Agent orchestrates the entire research process, coordinating specialized agents and external APIs.',
    steps: [
      { index: '01', title: 'Market Trends', detail: 'Automated industry signals & demand forecasting' },
      { index: '02', title: 'Competitive Landscape', detail: 'Rival positioning, pricing, and feature matrix' },
      { index: '03', title: 'Consumer Insights', detail: 'Sentiment & behavioral pattern synthesis' },
      { index: '04', title: 'Market Size Estimation', detail: 'Bottom-up TAM / SAM / SOM modeling' },
    ],
    metrics: [
      { value: 'Minutes', label: 'Not days for reports' },
      { value: 'Multi-Agent', label: 'Orchestrated research' },
      { value: 'Cited', label: 'Decision-ready insights' },
    ],
    stack: ['LangGraph', 'Supervisor Pattern', 'Live Search APIs', 'Structured Output'],
    telemetry: '1 SUPERVISOR · 4 PARALLEL WORKER AGENTS',
    demoType: 'multi-agent',
  },
  {
    id: 'modal-4',
    title: 'Advanced Course Generator',
    subtitle: 'AI Curriculum Automation Platform',
    tag: 'Generative AI',
    category: 'Agents & LLMs',
    summary:
      'Curriculum automation platform generating structured courses with learning objectives, prerequisites, assessments, and analytics — web-enhanced and deploy-ready.',
    overview:
      'An AI-powered platform that automatically creates structured, professional-quality courses based on topic, audience, and difficulty level. Combines AI generation with web-enhanced research for comprehensive programs.',
    steps: [
      { index: '01', title: 'Syllabus Architecture', detail: 'Complete module hierarchy & pacing tree' },
      { index: '02', title: 'Objectives & Prerequisites', detail: 'Bloom-aligned outcomes & learner readiness' },
      { index: '03', title: 'Assessments & Rubrics', detail: 'Auto-generated quizzes & evaluation criteria' },
      { index: '04', title: 'Analytics & Export', detail: 'Content distribution & LMS-ready telemetry' },
    ],
    metrics: [
      { value: 'Auto', label: 'Web-grounded content' },
      { value: 'Structured', label: 'Module-based learning' },
      { value: 'Deploy-Ready', label: 'Complete programs' },
    ],
    stack: ['Structured JSON', 'Web Grounding', 'RAG', 'React / SaaS'],
    telemetry: 'DAG CURRICULUM GRAPH · PEDAGOGY EVAL',
    demoType: 'course-generator',
  },
  {
    id: 'modal-5',
    title: 'Face-Based Image Grouping',
    subtitle: 'AI-Powered Event Photo Management Platform',
    tag: 'Computer Vision',
    category: 'Computer Vision',
    summary:
      'Event photo indexing platform using facial embeddings for bulk ingestion, unsupervised clustering, and instant selfie-to-database retrieval.',
    overview:
      'A platform that automatically groups and indexes thousands of event images based on facial similarity using AI-powered face recognition models, eliminating manual photo sorting.',
    steps: [
      { index: '01', title: 'Bulk Ingestion', detail: 'Organizers upload thousands of raw event photos' },
      { index: '02', title: 'Embedding & Clustering', detail: '512-d facial vectors grouped automatically' },
      { index: '03', title: 'Selfie Query', detail: 'Attendees upload a single reference selfie' },
      { index: '04', title: 'Instant Retrieval', detail: 'Sub-second vector search returns every match' },
    ],
    metrics: [
      { value: 'Events', label: 'Large-scale gatherings' },
      { value: 'Conferences', label: 'Corporate summits' },
      { value: 'Weddings', label: 'Instant guest albums' },
    ],
    stack: ['InsightFace / ArcFace', 'Vector DB', 'HDBSCAN Clustering', 'FastAPI'],
    telemetry: '512-D EMBEDDINGS · SUB-SECOND ANN SEARCH',
    demoType: 'face-clustering',
  },
  {
    id: 'modal-6',
    title: 'Real-Time Offline AI Translator',
    subtitle: 'On-Device Multilingual Communication Engine',
    tag: 'On-Device AI',
    category: 'Edge & Audio',
    summary:
      'Privacy-first speech-to-text and neural translation engine running 100% offline with ultra-low latency and zero cloud data leakage.',
    overview:
      'Real-time speech and text translation without internet dependency. Ensures secure and low-latency multilingual communication using quantized on-device AI models with zero cloud dependency.',
    steps: [
      { index: '01', title: 'Live Audio / Text Capture', detail: 'Streaming microphone VAD & buffer framing' },
      { index: '02', title: 'On-Device Speech-to-Text', detail: 'Quantized local ASR transcription' },
      { index: '03', title: 'Neural Machine Translation', detail: 'Compact transformer inference in-memory' },
      { index: '04', title: 'Instant Local Output', detail: 'Zero network calls, zero data leakage' },
    ],
    metrics: [
      { value: 'Enterprise', label: 'Confidential meetings' },
      { value: 'Defense', label: 'Air-gapped operations' },
      { value: 'Remote', label: 'Zero-connectivity zones' },
    ],
    stack: ['Whisper Quantized', 'ONNX Runtime', 'CTranslate2', 'Edge Inference'],
    telemetry: '0 CLOUD CALLS · INT8 QUANTIZED EDGE',
    demoType: 'offline-translator',
  },
  {
    id: 'modal-8',
    title: 'LedgerLens — Offline OCR',
    subtitle: '100% Offline Financial Invoice OCR & Cited Vault Q&A',
    tag: 'Document AI & Local RAG',
    category: 'Computer Vision',
    summary:
      'Offline Windows desktop software extracting invoice line items via pdfplumber + RapidOCR (ONNX), verifying tax IDs and totals, mapping clickable bounding boxes, and exporting to Tally, QuickBooks, and Xero.',
    overview:
      'LedgerLens processes vendor invoices, receipts, and bank statements entirely locally behind an OfflineNetworkGuard. Built with a .NET 10 WPF + React 19 shell and a Python OCR/RAG sidecar, it pairs deterministic parsers and optional local GGUF LLM fallback with SQLite FTS5 + sqlite-vec cited Q&A and AES-256-GCM vault encryption.',
    steps: [
      { index: '01', title: 'Hybrid PDF + RapidOCR Ingest', detail: 'pdfplumber native layer + OpenCV & RapidOCR ONNX fallback' },
      { index: '02', title: 'Bounding-Box Review & Memory', detail: 'Click any field to highlight OCR word spans + vendor memory' },
      { index: '03', title: 'Tax & Anomaly Validation', detail: 'Verifies GSTIN, EU VAT, JP T-No., duplicates & MAD outliers' },
      { index: '04', title: 'Cited Vault RAG & 8 Exports', detail: 'FTS5 + sqlite-vec Q&A and Tally/QuickBooks/Xero/OFX export' },
    ],
    metrics: [
      { value: '100%', label: 'Core Field F1 (eval)' },
      { value: '0.02s', label: 'Avg latency / document' },
      { value: '8 Formats', label: 'Tally · QB · Xero · OFX' },
    ],
    stack: ['RapidOCR ONNX', 'sqlite-vec + FTS5', '.NET 10 + React 19', 'AES-256-GCM'],
    telemetry: 'OFFLINE_NETWORK_GUARD · 44 TESTS PASSING',
    demoType: 'offline-ocr',
    liveUrl: 'https://raj20023.github.io/offline-ocr/',
  },
];

export const PROCESS_NODES: ProcessNode[] = [
  {
    id: 'node-discovery',
    number: '01',
    title: 'Discovery',
    stage: 'DATA_AUDIT & SCOPING',
    description: 'Understanding business goals, auditing available data, defining AI feasibility, and setting clear ROI metrics.',
    inputArtifact: 'Business KPIs + Raw Data Sample',
    outputArtifact: 'AI Feasibility Spec & Success Metrics',
    gateMetric: 'Target accuracy & latency SLA locked',
  },
  {
    id: 'node-design',
    number: '02',
    title: 'Solution Design',
    stage: 'ARCHITECTURE & MODEL_SELECT',
    description: 'Designing the end-to-end system topology, retrieval strategy, agent graph, and optimal model/cost trade-offs.',
    inputArtifact: 'Feasibility Spec',
    outputArtifact: 'System Topology + Eval Dataset',
    gateMetric: 'Cost-per-inference & guardrail blueprint',
  },
  {
    id: 'node-dev',
    number: '03',
    title: 'Development',
    stage: 'TRAIN · WIRE · EVALUATE',
    description: 'Building, fine-tuning, and integrating AI pipelines with automated evaluation suites and rapid iteration.',
    inputArtifact: 'Eval Dataset + Model Weights',
    outputArtifact: 'Production Candidate API & UI',
    gateMetric: 'Eval benchmark pass >= 95%',
  },
  {
    id: 'node-deploy',
    number: '04',
    title: 'Deployment',
    stage: 'INFERENCE & OBSERVABILITY',
    description: 'Deploying scalable, containerized AI systems with live telemetry, drift monitoring, and continuous support.',
    inputArtifact: 'Containerized Inference Build',
    outputArtifact: 'Live 24/7 Production AI System',
    gateMetric: '24/7 uptime + trace observability',
  },
];

export const WHY_POINTS = [
  {
    title: 'Production-Grade AI Systems',
    description: 'We engineer AI that thrives outside notebooks — quantized, evaluated, observable, and ready for real traffic from day one.',
  },
  {
    title: 'Full-Stack ML Depth',
    description: 'Spanning classical ML, deep learning, computer vision, multi-agent orchestration, and edge deployment.',
  },
  {
    title: 'Custom-Built Architectures',
    description: 'No cookie-cutter wrappers. Every pipeline, prompt, vector index, and model choice is engineered around your constraints.',
  },
  {
    title: 'Measurable Business Impact',
    description: '80% faster responses, reports in minutes instead of days, and air-gapped reliability where privacy matters.',
  },
];

export const STATS = [
  { value: '8+', label: 'AI Products Built', code: 'SHIPPED_SYSTEMS' },
  { value: '10+', label: 'Projects Delivered', code: 'CLIENT_DEPLOYMENTS' },
  { value: '100%', label: 'Custom Architectures', code: 'ZERO_TEMPLATES' },
  { value: '24/7', label: 'AI Systems Running', code: 'PROD_UPTIME' },
];
