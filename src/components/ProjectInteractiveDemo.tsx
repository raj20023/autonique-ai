import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Bot, Languages, ScanFace, Mic, BookOpen, MessageSquare, Radio, FileSearch } from 'lucide-react';
import type { DemoType } from '../data/siteData';

interface ProjectInteractiveDemoProps {
  demoType: DemoType;
}

export function ProjectInteractiveDemo({ demoType }: ProjectInteractiveDemoProps) {
  switch (demoType) {
    case 'dm-automation':
      return <DmAutomationDemo />;
    case 'comic-translation':
      return <ComicTranslationDemo />;
    case 'multi-agent':
      return <MultiAgentDemo />;
    case 'course-generator':
      return <CourseGeneratorDemo />;
    case 'face-clustering':
      return <FaceClusteringDemo />;
    case 'offline-translator':
      return <OfflineTranslatorDemo />;
    case 'voxxwire':
      return <VoxxwireDemo />;
    case 'offline-ocr':
      return <OfflineOcrDemo />;
  }
}

function DmAutomationDemo() {
  const scenarios = [
    {
      query: 'Hi! What are your pricing tiers for enterprise?',
      similarity: '0.96',
      route: 'AUTO_RAG_REPLY',
      reply: 'Enterprise plans include custom SLA & dedicated vector indexing. Sharing our overview and scheduling link now.',
    },
    {
      query: 'Can you integrate with our custom Shopify webhook?',
      similarity: '0.91',
      route: 'AUTO_RAG_REPLY',
      reply: 'Yes — our webhook engine supports Shopify, Meta Graph API, and custom REST endpoints out of the box.',
    },
    {
      query: 'We need a signed NDA before sharing proprietary data.',
      similarity: '0.41',
      route: 'HUMAN_HANDOFF',
      reply: 'Confidence below threshold (0.41). Escalated to Solutions Engineer with full conversation context.',
    },
  ];
  const [selected, setSelected] = useState(0);
  const current = scenarios[selected];

  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0b0e] p-4 space-y-3">
      <div className="flex items-center justify-between font-mono-tech text-[11px] text-zinc-300">
        <span className="flex items-center gap-1.5">
          <MessageSquare className="h-3.5 w-3.5 text-[#d4a359]" /> WEBHOOK + EMBEDDING ROUTER
        </span>
        <span className="text-zinc-500">Select an inquiry</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {scenarios.map((s, idx) => (
          <button
            key={s.query}
            type="button"
            onClick={() => setSelected(idx)}
            className={`rounded-lg px-2.5 py-1.5 text-left text-xs transition-all border ${
              selected === idx
                ? 'border-[#d4a359]/60 bg-[#d4a359]/10 text-white'
                : 'border-white/10 bg-zinc-900/70 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Inquiry #{idx + 1}: &ldquo;{s.query.slice(0, 32)}...&rdquo;
          </button>
        ))}
      </div>
      <div className="rounded-lg border border-white/10 bg-zinc-950/90 p-3 font-mono-tech text-xs space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="text-zinc-400">
            COSINE_SIMILARITY: <strong className="text-[#e6c68a]">{current.similarity}</strong>
          </span>
          <span
            className={`rounded px-2 py-0.5 text-[10px] ${
              current.route === 'HUMAN_HANDOFF'
                ? 'bg-amber-500/15 text-amber-300'
                : 'bg-white/10 text-zinc-200'
            }`}
          >
            {current.route}
          </span>
        </div>
        <p className="text-zinc-200 leading-relaxed font-sans">{current.reply}</p>
      </div>
    </div>
  );
}

function ComicTranslationDemo() {
  const [split, setSplit] = useState(55);
  const [targetLang, setTargetLang] = useState<'EN' | 'ES' | 'FR'>('EN');

  const translatedBubble: Record<'EN' | 'ES' | 'FR', string> = {
    EN: '"THE SYSTEM IS NOW ONLINE."',
    ES: '"EL SISTEMA ESTÁ EN LÍNEA."',
    FR: '"LE SYSTÈME EST EN LIGNE."',
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0b0e] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px]">
        <span className="flex items-center gap-1.5 text-zinc-300">
          <Languages className="h-3.5 w-3.5 text-[#d4a359]" /> OCR DETECTION → INPAINTING → RENDERING
        </span>
        <div className="flex gap-1.5">
          {(['EN', 'ES', 'FR'] as const).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setTargetLang(lang)}
              className={`rounded px-2 py-0.5 text-[10px] border ${
                targetLang === lang
                  ? 'border-[#d4a359] bg-[#d4a359]/15 text-white'
                  : 'border-white/15 text-zinc-400'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-36 rounded-lg border border-white/10 overflow-hidden bg-zinc-950 select-none">
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 p-4">
          <div className="rounded-2xl border-2 border-dashed border-zinc-400 bg-white px-4 py-2 text-zinc-950 font-bold text-sm shadow">
            「システムが起動しました。」
          </div>
          <span className="absolute bottom-2 left-3 font-mono-tech text-[10px] text-zinc-400">
            RAW_JP · BBOX [124, 48, 310, 110]
          </span>
        </div>

        <div
          style={{ width: `${split}%` }}
          className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-[#d4a359] bg-zinc-950 flex items-center justify-center"
        >
          <div className="min-w-[260px] text-center px-4">
            <div className="inline-block rounded-2xl border-2 border-[#d4a359] bg-white px-4 py-2 text-zinc-950 font-heading font-bold text-xs sm:text-sm shadow">
              {translatedBubble[targetLang]}
            </div>
          </div>
          <span className="absolute bottom-2 left-3 font-mono-tech text-[10px] text-[#e6c68a] whitespace-nowrap">
            RENDERED_{targetLang}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 font-mono-tech text-[11px] text-zinc-400">
        <span>SPLIT_INSPECT:</span>
        <input
          type="range"
          min={10}
          max={90}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          className="w-full accent-[#d4a359] cursor-pointer"
          aria-label="Comparison split slider"
        />
        <span className="text-[#e6c68a]">{split}%</span>
      </div>
    </div>
  );
}

function MultiAgentDemo() {
  const [step, setStep] = useState(0);
  const stages = [
    { label: 'Supervisor Agent', status: 'Decomposing brief into 4 parallel research tracks...' },
    { label: 'Trend & Competitor Agents', status: 'Gathering market signals, pricing & TAM data...' },
    { label: 'Synthesis & Citation', status: 'Verifying sources & compiling executive report.' },
  ];

  const runSimulation = () => {
    setStep(1);
    setTimeout(() => setStep(2), 650);
    setTimeout(() => setStep(3), 1300);
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0b0e] p-4 space-y-3">
      <div className="flex items-center justify-between font-mono-tech text-[11px]">
        <span className="flex items-center gap-1.5 text-zinc-300">
          <Bot className="h-3.5 w-3.5 text-[#d4a359]" /> MULTI-AGENT WORKFLOW PREVIEW
        </span>
        <button
          type="button"
          onClick={runSimulation}
          className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-2.5 py-1 text-zinc-950 font-medium hover:bg-white transition-colors"
        >
          <Play className="h-3 w-3" /> Run Workflow
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {stages.map((s, idx) => {
          const active = step >= idx + 1;
          return (
            <motion.div
              key={s.label}
              animate={{
                borderColor: active ? 'rgba(212, 163, 89, 0.6)' : 'rgba(255, 255, 255, 0.08)',
                backgroundColor: active ? 'rgba(212, 163, 89, 0.08)' : 'rgba(24, 24, 27, 0.6)',
              }}
              className="rounded-lg border p-3 font-mono-tech text-[11px]"
            >
              <div className="text-[#e6c68a] font-semibold mb-1">
                0{idx + 1}. {s.label}
              </div>
              <div className="text-zinc-400 leading-snug font-sans">{s.status}</div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function CourseGeneratorDemo() {
  const tracks = {
    'Applied LLMs': ['Module 1: Tokenization & Attention', 'Module 2: Hybrid RAG & Reranking', 'Module 3: Agent Evals & Guardrails'],
    'Computer Vision': ['Module 1: Spatial Features & CNNs', 'Module 2: Detection Pipelines', 'Module 3: Vector Face Clustering'],
  } as const;
  const [topic, setTopic] = useState<keyof typeof tracks>('Applied LLMs');

  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0b0e] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px]">
        <span className="flex items-center gap-1.5 text-zinc-300">
          <BookOpen className="h-3.5 w-3.5 text-[#d4a359]" /> CURRICULUM STRUCTURE GENERATOR
        </span>
        <div className="flex gap-1.5">
          {(Object.keys(tracks) as (keyof typeof tracks)[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTopic(key)}
              className={`rounded px-2.5 py-1 text-[10px] border ${
                topic === key ? 'border-zinc-100 bg-zinc-100 text-zinc-950' : 'border-white/15 text-zinc-400'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-1.5 font-mono-tech text-xs">
        {tracks[topic].map((mod, i) => (
          <div
            key={mod}
            className="flex items-center justify-between rounded-lg border border-white/10 bg-zinc-950/80 px-3 py-2 text-zinc-200"
          >
            <span>{mod}</span>
            <span className="text-[10px] text-[#e6c68a]">+ Assessment #{i + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FaceClusteringDemo() {
  const [selectedCluster, setSelectedCluster] = useState(0);
  const clusters = [
    { name: 'Reference Selfie #A', matches: 42, sim: '97.4%' },
    { name: 'Reference Selfie #B', matches: 28, sim: '95.8%' },
    { name: 'Reference Selfie #C', matches: 63, sim: '98.1%' },
  ];

  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0b0e] p-4 space-y-3">
      <div className="flex items-center justify-between font-mono-tech text-[11px] text-zinc-300">
        <span className="flex items-center gap-1.5">
          <ScanFace className="h-3.5 w-3.5 text-[#d4a359]" /> 512-D IDENTITY CLUSTERING
        </span>
        <span className="text-zinc-500">Select reference query</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {clusters.map((c, idx) => (
          <button
            key={c.name}
            type="button"
            onClick={() => setSelectedCluster(idx)}
            className={`rounded-lg border p-2.5 text-left font-mono-tech text-[11px] transition-all ${
              selectedCluster === idx
                ? 'border-[#d4a359] bg-[#d4a359]/10 text-white'
                : 'border-white/10 bg-zinc-900/70 text-zinc-400'
            }`}
          >
            <div className="font-semibold">{c.name}</div>
            <div className="text-[10px] text-[#e6c68a] mt-1">{c.matches} photos · {c.sim}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function OfflineTranslatorDemo() {
  const phrases = [
    { src: 'System check complete. Proceed safely.', out: 'Vérification système terminée. Procédez en sécurité.', lang: 'EN → FR' },
    { src: 'Zero cloud packets transmitted.', out: 'Cero paquetes enviados a la nube.', lang: 'EN → ES' },
  ];
  const [idx, setIdx] = useState(0);
  const active = phrases[idx];

  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0b0e] p-4 space-y-3">
      <div className="flex items-center justify-between font-mono-tech text-[11px]">
        <span className="flex items-center gap-1.5 text-zinc-300">
          <Mic className="h-3.5 w-3.5 text-[#d4a359]" /> ON-DEVICE QUANTIZED NMT
        </span>
        <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-zinc-200">
          OFFLINE · 0 CLOUD CALLS
        </span>
      </div>
      <div className="flex gap-2">
        {phrases.map((p, i) => (
          <button
            key={p.lang}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-md border px-2.5 py-1 font-mono-tech text-[11px] ${
              idx === i ? 'border-zinc-100 bg-zinc-100 text-zinc-950' : 'border-white/10 text-zinc-400'
            }`}
          >
            {p.lang}
          </button>
        ))}
      </div>
      <div className="rounded-lg border border-white/10 bg-zinc-950/90 p-3 font-mono-tech text-xs space-y-1.5">
        <div className="text-zinc-400">INPUT: {active.src}</div>
        <div className="text-[#e6c68a]">OUTPUT (38ms): {active.out}</div>
      </div>
    </div>
  );
}

function VoxxwireDemo() {
  const [channel, setChannel] = useState<'A' | 'B'>('A');
  const [gateActive, setGateActive] = useState(true);

  const channels = {
    A: {
      title: 'Channel A · Microphone (EN → HI)',
      vad: 'Silero VAD: Speech Detected (0.94)',
      asr: 'faster-whisper: "Let us review the Q3 deployment timeline."',
      translated: 'Argos NMT → "आइए Q3 डिप्लॉयमेंट टाइमलाइन की समीक्षा करें।"',
      tts: 'Piper ONNX (hi_IN-rohan-medium) · Loopback muted (+200ms gate)',
    },
    B: {
      title: 'Channel B · WASAPI Loopback (JA → EN)',
      vad: 'Silero VAD: Remote Audio Active (0.91)',
      asr: 'faster-whisper: 「来週までにテスト環境を準備します。」',
      translated: 'Argos NMT → "We will prepare the test environment by next week."',
      tts: 'Piper ONNX (en_US-lessac-medium) · Subtitles + Audio Stream',
    },
  }[channel];

  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0b0e] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px]">
        <span className="flex items-center gap-1.5 text-zinc-300">
          <Radio className="h-3.5 w-3.5 text-[#d4a359]" /> VOXXWIRE DUAL-CHANNEL PIPELINE
        </span>
        <button
          type="button"
          onClick={() => setGateActive((prev) => !prev)}
          className={`rounded px-2 py-0.5 text-[10px] border transition-colors ${
            gateActive
              ? 'border-[#d4a359]/50 bg-[#d4a359]/10 text-[#e6c68a]'
              : 'border-white/15 bg-zinc-900 text-zinc-400'
          }`}
        >
          {gateActive ? 'FEEDBACK_GATE: 200ms ON' : 'FEEDBACK_GATE: BYPASSED'}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setChannel('A')}
          className={`rounded-md border px-2.5 py-1.5 font-mono-tech text-[11px] transition-all ${
            channel === 'A'
              ? 'border-zinc-100 bg-zinc-100 text-zinc-950'
              : 'border-white/10 bg-zinc-900/70 text-zinc-400'
          }`}
        >
          Channel A: Mic (EN → HI)
        </button>
        <button
          type="button"
          onClick={() => setChannel('B')}
          className={`rounded-md border px-2.5 py-1.5 font-mono-tech text-[11px] transition-all ${
            channel === 'B'
              ? 'border-zinc-100 bg-zinc-100 text-zinc-950'
              : 'border-white/10 bg-zinc-900/70 text-zinc-400'
          }`}
        >
          Channel B: System Audio (JA → EN)
        </button>
      </div>

      <div className="rounded-lg border border-white/10 bg-zinc-950/90 p-3 font-mono-tech text-xs space-y-1.5">
        <div className="text-[10px] text-zinc-500">{channels.title} · {channels.vad}</div>
        <div className="text-zinc-300">{channels.asr}</div>
        <div className="text-[#e6c68a]">{channels.translated}</div>
        <div className="text-[11px] text-zinc-400 pt-1 border-t border-white/10">{channels.tts}</div>
      </div>
    </div>
  );
}

function OfflineOcrDemo() {
  const [mode, setMode] = useState<'bbox' | 'rag'>('bbox');
  const [selectedField, setSelectedField] = useState<'vendor' | 'tax' | 'total'>('tax');

  const fields = {
    vendor: { label: 'Vendor', value: 'Kuroda Robotics Co., Ltd.', box: 'top-3 left-3 w-44 h-6', check: 'Vendor Memory Match: 0.99' },
    tax: { label: 'Tax ID', value: 'T1234567890123 (JP Qualified)', box: 'top-11 left-3 w-48 h-5', check: 'Checksum Valid · Offline Guard OK' },
    total: { label: 'Grand Total', value: '¥148,500 (135,000 + 13,500 tax)', box: 'bottom-3 right-3 w-36 h-6', check: 'Arithmetic Exact Match (100%)' },
  }[selectedField];

  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0b0e] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px]">
        <span className="flex items-center gap-1.5 text-zinc-300">
          <FileSearch className="h-3.5 w-3.5 text-[#d4a359]" /> LEDGERLENS · RAPIDOCR + LOCAL VAULT
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('bbox')}
            className={`rounded px-2 py-0.5 text-[10px] border ${
              mode === 'bbox' ? 'border-zinc-100 bg-zinc-100 text-zinc-950' : 'border-white/15 text-zinc-400'
            }`}
          >
            Bounding-Box Review
          </button>
          <button
            type="button"
            onClick={() => setMode('rag')}
            className={`rounded px-2 py-0.5 text-[10px] border ${
              mode === 'rag' ? 'border-zinc-100 bg-zinc-100 text-zinc-950' : 'border-white/15 text-zinc-400'
            }`}
          >
            Cited Vault Q&amp;A
          </button>
        </div>
      </div>

      {mode === 'bbox' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            {(['vendor', 'tax', 'total'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedField(key)}
                className={`w-full text-left rounded-lg border px-3 py-2 font-mono-tech text-[11px] transition-all ${
                  selectedField === key
                    ? 'border-[#d4a359] bg-[#d4a359]/10 text-white'
                    : 'border-white/10 bg-zinc-900/70 text-zinc-400'
                }`}
              >
                Inspect {key.toUpperCase()} Span →
              </button>
            ))}
          </div>

          <div className="relative h-32 rounded-lg border border-white/15 bg-zinc-950 p-3 font-mono-tech text-[10px] text-zinc-500">
            <div>KURODA ROBOTICS CO., LTD.</div>
            <div className="mt-2">REG_NO: T1234567890123</div>
            <div className="mt-6 text-right text-zinc-400">TOTAL: ¥148,500</div>
            <motion.div
              key={selectedField}
              initial={{ opacity: 0.4, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`absolute ${fields.box} rounded border-2 border-[#d4a359] bg-[#d4a359]/15 pointer-events-none`}
            />
          </div>

          <div className="sm:col-span-2 rounded-lg border border-white/10 bg-zinc-950/90 px-3 py-2 font-mono-tech text-[11px] flex flex-wrap items-center justify-between gap-2">
            <span className="text-white">{fields.label}: <span className="text-[#e6c68a]">{fields.value}</span></span>
            <span className="text-zinc-300">{fields.check}</span>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-white/10 bg-zinc-950/90 p-3 font-mono-tech text-xs space-y-2">
          <div className="text-zinc-400">QUERY: &ldquo;Total JPY tax paid to Kuroda Robotics in Q3?&rdquo;</div>
          <div className="text-white font-sans">
            ANSWER: ¥13,500 across 1 verified invoice (subtotal ¥135,000 · zero FX mixing).
          </div>
          <div className="text-[10px] text-[#e6c68a]">
            CITATION: [inv_kuroda_2026_09.pdf · page 1] · FTS5 + sqlite-vec · 0.02s · OFFLINE_GUARD_ACTIVE
          </div>
        </div>
      )}
    </div>
  );
}
