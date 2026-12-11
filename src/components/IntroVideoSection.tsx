import { motion } from 'framer-motion';
import { Play, ArrowDownRight, ExternalLink } from 'lucide-react';
import { SITE_LINKS } from '../data/siteData';

export function IntroVideoSection() {
  return (
    <section id="intro" className="relative py-20 sm:py-28 border-t border-white/10 bg-[#0b0b0e]">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Embedded YouTube Introduction Video */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-8"
          >
            <div className="glass-panel rounded-2xl p-3 sm:p-4 border border-white/15 shadow-2xl shadow-black/60">
              <div className="flex items-center justify-between px-1 pb-3 mb-3 border-b border-white/10">
                <div className="flex items-center gap-2 font-mono-tech text-xs text-zinc-300">
                  <Play className="h-3.5 w-3.5 fill-[#d4a359] text-[#d4a359]" />
                  <span>AutoniqueAI — Studio Introduction</span>
                </div>
                <a
                  href={SITE_LINKS.introVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
                >
                  Open on YouTube
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                <iframe
                  src={SITE_LINKS.introVideoEmbed}
                  title="AutoniqueAI Introduction"
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Intro Context & Direct Jump to Portfolio */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-4 space-y-5"
          >
            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#d4a359]">
              Introduction
            </span>

            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
              How We Turn Complex AI Into Reliable Business Software
            </h2>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Watch a concise walkthrough of our engineering approach — spanning open-source desktop software with
              10,000+ downloads to custom enterprise RAG, document OCR, and automation platforms.
            </p>

            <div className="rounded-xl border border-white/10 bg-zinc-950/80 p-4 text-xs space-y-2.5">
              <div className="flex justify-between text-zinc-400">
                <span>Flagship Open Source</span>
                <span className="text-[#e6c68a] font-medium">Voxxwire · 10,000+ Downloads</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Core Focus</span>
                <span className="text-zinc-200">LLMs · Vision &amp; OCR · Edge AI</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Track Record</span>
                <span className="text-zinc-200">8+ Production AI Systems</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-3 text-xs sm:text-sm font-semibold text-zinc-950 hover:bg-white transition-all"
              >
                Explore Portfolio
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href={SITE_LINKS.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-zinc-900 px-4 py-3 text-xs sm:text-sm font-medium text-white hover:border-white/30 transition-all"
              >
                Book a Call
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
