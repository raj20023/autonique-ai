import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Activity, Cpu, Eye, Bot } from 'lucide-react';
import { NeuralCanvas3D, type NeuralFocusMode } from './NeuralCanvas3D';
import { HERO_TELEMETRY_LOGS, SITE_LINKS } from '../data/siteData';

interface HeroSectionProps {
  onOpenPalette: () => void;
}

const FOCUS_MODES: { id: NeuralFocusMode; label: string; icon: typeof Cpu; hint: string }[] = [
  { id: 'all', label: 'Full Stack', icon: Cpu, hint: 'End-to-end machine learning, RAG & production software' },
  { id: 'agents', label: 'Multi-Agent', icon: Bot, hint: 'Supervisor orchestration, tool use & autonomous workflows' },
  { id: 'vision', label: 'Vision & OCR', icon: Eye, hint: 'Document OCR, face clustering & localization pipelines' },
  { id: 'edge', label: 'On-Device', icon: Activity, hint: 'Private offline speech, translation & local execution' },
];

export function HeroSection({ onOpenPalette }: HeroSectionProps) {
  const [focusMode, setFocusMode] = useState<NeuralFocusMode>('all');
  const [activeLogIndex, setActiveLogIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveLogIndex((prev) => (prev + 1) % HERO_TELEMETRY_LOGS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const currentMode = FOCUS_MODES.find((m) => m.id === focusMode)!;

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-neural-grid">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
      <NeuralCanvas3D focusMode={focusMode} />

      {/* Subtle readability gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090b]/95 via-[#09090b]/65 to-transparent" />

      <div className="relative z-10 mx-auto max-w-[1600px] w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Headline & Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4a359]" />
              <span className="font-mono-tech text-[11px] tracking-widest text-zinc-300 uppercase">
                AI Engineering Studio · Applied Machine Learning
              </span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.07]">
              Engineering{' '}
              <span className="text-[#e6c68a]">Intelligent</span>{' '}
              AI Systems for Real&#8209;World Businesses
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed">
              We partner with founders and enterprises to build production machine learning systems, multi-agent
              automation, computer vision pipelines, and private on-device AI that deliver measurable ROI.
            </p>

            {/* Domain Focus Switcher */}
            <div className="space-y-2.5">
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-zinc-500">
                Core Specializations
              </div>
              <div className="flex flex-wrap gap-2">
                {FOCUS_MODES.map((mode) => {
                  const Icon = mode.icon;
                  const isActive = focusMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setFocusMode(mode.id)}
                      className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-all border ${
                        isActive
                          ? 'text-zinc-950 border-zinc-100 bg-zinc-100 shadow-sm'
                          : 'text-zinc-400 border-white/10 bg-zinc-900/70 hover:text-white hover:border-white/25'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {mode.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-zinc-400">{currentMode.hint}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={SITE_LINKS.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-lg bg-zinc-100 px-6 py-3.5 text-sm font-semibold text-zinc-950 hover:bg-white transition-all"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#intro"
                className="inline-flex items-center gap-2 rounded-lg border border-[#d4a359]/40 bg-[#d4a359]/10 px-5 py-3.5 text-sm font-medium text-[#e6c68a] hover:border-[#d4a359]/70 transition-all"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Watch Intro
              </a>

              <button
                type="button"
                onClick={onOpenPalette}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-zinc-900/70 px-5 py-3.5 text-sm font-medium text-zinc-200 hover:border-white/30 hover:text-white transition-all"
              >
                Explore Case Studies
              </button>
            </div>
          </motion.div>

          {/* Right Executive System Architecture Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-5 sm:p-6 shadow-2xl shadow-black/60">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-4">
                <div>
                  <div className="font-heading text-sm font-semibold text-white">Production Systems Overview</div>
                  <div className="font-mono-tech text-[11px] text-zinc-500">Deployed Architectures &amp; Metrics</div>
                </div>
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[10px] tracking-wider text-[#e6c68a]">
                  8+ SYSTEMS
                </span>
              </div>

              <div className="space-y-2.5 font-mono-tech text-xs">
                {HERO_TELEMETRY_LOGS.map((log, idx) => {
                  const isCurrent = idx === activeLogIndex;
                  return (
                    <motion.div
                      key={log.module}
                      animate={{
                        opacity: isCurrent ? 1 : 0.58,
                        borderColor: isCurrent ? 'rgba(212, 163, 89, 0.45)' : 'rgba(255, 255, 255, 0.07)',
                        backgroundColor: isCurrent ? 'rgba(212, 163, 89, 0.06)' : 'rgba(24, 24, 27, 0.45)',
                      }}
                      className="rounded-xl border p-3 transition-colors"
                    >
                      <div className="flex items-center justify-between text-[10px] mb-1">
                        <span className="text-zinc-500">{log.time}</span>
                        <span className="text-zinc-200 font-semibold">{log.module}</span>
                        <span className="rounded bg-white/[0.07] px-2 py-0.5 text-[#e6c68a]">{log.status}</span>
                      </div>
                      <p className="text-[11px] text-zinc-300 leading-snug font-sans">{log.msg}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between font-mono-tech text-[11px] text-zinc-500">
                <span>CUSTOM BUILT · ZERO TEMPLATES</span>
                <span className="text-zinc-300">ENTERPRISE READY</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
