import { motion } from 'framer-motion';
import { Bot, Eye, Cpu, Layers, MessageSquareCode, ShieldCheck } from 'lucide-react';
import { TECH_STACK } from '../data/siteData';

export function CapabilitiesBento() {
  return (
    <section id="capabilities" className="relative py-24 sm:py-32 border-t border-white/10 bg-[#0b0b0e]">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="max-w-3xl mb-14"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#d4a359]">
            Technical Capabilities
          </span>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Engineered Across the Full AI &amp; ML Stack
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg leading-relaxed">
            AutoniqueAI bridges applied research and enterprise software engineering — turning models, retrieval
            pipelines, and autonomous workflows into dependable business infrastructure.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {/* Card 1: Multi-Agent & RAG */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-4 glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between overflow-hidden relative"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 text-[#e6c68a] mb-4">
                  <Bot className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-white">
                  Generative AI, RAG &amp; Multi-Agent Systems
                </h3>
                <p className="mt-2 text-sm text-zinc-400 max-w-lg">
                  Supervisor-worker orchestration, hybrid dense and lexical retrieval, structured tool execution, and
                  predictable human-in-the-loop escalation.
                </p>
              </div>
              <span className="hidden sm:inline-block rounded-md border border-white/10 bg-zinc-900 px-2.5 py-1 font-mono-tech text-[10px] tracking-wider text-zinc-300">
                ORCHESTRATION
              </span>
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-[#09090b] p-4 font-mono-tech text-[11px]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="rounded-lg border border-[#d4a359]/40 bg-[#d4a359]/10 px-3 py-1.5 text-[#e6c68a]">
                  Supervisor_Agent
                </div>
                <div className="flex-1 h-[1px] bg-white/15 relative min-w-[40px]">
                  <motion.span
                    animate={{ left: ['0%', '100%'] }}
                    transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
                    className="absolute -top-1 h-2 w-2 rounded-full bg-[#e6c68a]"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded border border-white/10 bg-zinc-900 px-2.5 py-1 text-zinc-300">
                    Retriever_Node
                  </span>
                  <span className="rounded border border-white/10 bg-zinc-900 px-2.5 py-1 text-zinc-300">
                    Tool_Executor
                  </span>
                  <span className="rounded border border-white/20 bg-zinc-800 px-2.5 py-1 text-white">
                    Verified_Output
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Computer Vision */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="md:col-span-2 glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 text-[#e6c68a] mb-4">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-white">Computer Vision &amp; OCR</h3>
              <p className="mt-2 text-sm text-zinc-400">
                Document layout parsing, RapidOCR ONNX extraction, ArcFace identity clustering, and visual localization.
              </p>
            </div>
            <div className="mt-5 rounded-xl border border-white/10 bg-[#09090b] p-3 font-mono-tech text-[11px]">
              <div className="flex items-center justify-between text-zinc-300 mb-1.5">
                <span>FIELD_F1_EVAL</span>
                <span className="text-[#e6c68a]">98.4%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                <motion.div
                  initial={{ width: '25%' }}
                  whileInView={{ width: '94%' }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="h-full bg-[#d4a359]"
                />
              </div>
            </div>
          </motion.div>

          {/* Card 3: Custom ML & Deep Learning */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-2 glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 text-[#e6c68a] mb-4">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-white">Machine &amp; Deep Learning</h3>
              <p className="mt-2 text-sm text-zinc-400">
                Custom neural architectures, domain fine-tuning, representation learning, and automated eval suites.
              </p>
            </div>
            <div className="mt-5 rounded-xl border border-white/10 bg-[#09090b] p-3">
              <div className="flex justify-between font-mono-tech text-[10px] text-zinc-400 mb-1">
                <span>VAL_LOSS CONVERGENCE</span>
                <span className="text-[#e6c68a]">0.084</span>
              </div>
              <svg viewBox="0 0 200 48" className="w-full h-11 overflow-visible">
                <motion.path
                  d="M 4 8 Q 42 12, 70 28 T 135 38 T 196 42"
                  fill="none"
                  stroke="#d4a359"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: 'easeOut' }}
                />
              </svg>
            </div>
          </motion.div>

          {/* Card 4: Edge & On-Device AI */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="md:col-span-2 glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 text-[#e6c68a] mb-4">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-white">On-Device &amp; Air-Gapped AI</h3>
              <p className="mt-2 text-sm text-zinc-400">
                Quantized speech, OCR, and translation models running offline with zero cloud data exposure.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-[#09090b] px-3.5 py-2.5 font-mono-tech text-[11px]">
              <span className="text-zinc-500">CLOUD_EGRESS</span>
              <span className="rounded bg-white/10 px-2 py-0.5 text-zinc-200">0 BYTES · LOCAL</span>
            </div>
          </motion.div>

          {/* Card 5: NLP & Intelligent Automation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 text-[#e6c68a] mb-4">
                <MessageSquareCode className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-white">NLP &amp; Business Automation</h3>
              <p className="mt-2 text-sm text-zinc-400">
                Real-time webhook responders, semantic FAQ matching, multilingual NMT, and reliable CRM workflows.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-[#09090b] px-3.5 py-2.5 font-mono-tech text-[11px]">
              <span className="text-zinc-500">RESPONSE_TIME</span>
              <span className="text-[#e6c68a]">-80% LATENCY</span>
            </div>
          </motion.div>
        </div>

        {/* Core Tech Stack Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 glass-panel rounded-2xl p-5"
        >
          <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-zinc-400 mb-3.5">
            <Cpu className="h-3.5 w-3.5 text-[#d4a359]" />
            Core ML &amp; Engineering Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-zinc-900/70 px-3 py-1.5 font-mono-tech text-xs text-zinc-300 hover:border-white/30 hover:text-white transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
