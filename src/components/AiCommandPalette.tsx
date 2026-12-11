import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, ArrowRight, Command, X, Calendar } from 'lucide-react';
import { PROJECTS, SITE_LINKS } from '../data/siteData';

interface AiCommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
}

const SUGGESTED_PROMPTS = [
  'Show multi-agent AI systems',
  'Do you build offline / privacy AI?',
  'Document OCR & invoice automation',
  'Book a consultation call',
];

export function AiCommandPalette({ open, onClose, onSelectProject }: AiCommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const normalized = query.trim().toLowerCase();

  const matchedProjects = useMemo(() => {
    if (!normalized) return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(normalized) ||
        p.tag.toLowerCase().includes(normalized) ||
        p.summary.toLowerCase().includes(normalized) ||
        p.stack.some((s) => s.toLowerCase().includes(normalized)) ||
        (normalized.includes('offline') && (p.id === 'modal-6' || p.id === 'modal-7' || p.id === 'modal-8')) ||
        (normalized.includes('privacy') && (p.id === 'modal-6' || p.id === 'modal-7' || p.id === 'modal-8')) ||
        ((normalized.includes('vox') || normalized.includes('speech') || normalized.includes('tts') || normalized.includes('open source') || normalized.includes('open-source') || normalized.includes('free')) && p.id === 'modal-7') ||
        ((normalized.includes('ocr') || normalized.includes('invoice') || normalized.includes('ledger')) && p.id === 'modal-8') ||
        (normalized.includes('agent') && p.id === 'modal-3') ||
        (normalized.includes('vision') && (p.id === 'modal-2' || p.id === 'modal-5' || p.id === 'modal-8'))
    );
  }, [normalized]);

  const aiInsight = useMemo(() => {
    if (!normalized) {
      return 'Search our production AI portfolio, filter by capability, or jump directly to any case study.';
    }
    if (normalized.includes('offline') || normalized.includes('privacy') || normalized.includes('edge')) {
      return 'We engineer private on-device AI systems — including Voxxwire (10,000+ downloads) and LedgerLens Offline OCR — with zero cloud dependency.';
    }
    if (normalized.includes('agent') || normalized.includes('rag') || normalized.includes('llm')) {
      return 'We build Supervisor-Worker multi-agent workflows and hybrid vector RAG pipelines with deterministic guardrails and human handoff.';
    }
    if (normalized.includes('vision') || normalized.includes('ocr') || normalized.includes('invoice') || normalized.includes('face')) {
      return 'Our computer vision work spans RapidOCR invoice extraction, ArcFace identity clustering, and automated localization pipelines.';
    }
    if (normalized.includes('book') || normalized.includes('call') || normalized.includes('price') || normalized.includes('contact')) {
      return 'Book a 1:1 technical consultation via Calendly or reach out directly by email or WhatsApp.';
    }
    return `Matched ${matchedProjects.length} relevant case stud${matchedProjects.length === 1 ? 'y' : 'ies'} from AutoniqueAI’s portfolio.`;
  }, [normalized, matchedProjects.length]);

  const jumpToSection = (href: string) => {
    onClose();
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-md pt-20 px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl glass-panel rounded-2xl border border-white/20 shadow-2xl overflow-hidden"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-[#d4a359] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search case studies, capabilities, or ask a question..."
                className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-white/10 p-1 text-zinc-400 hover:text-white"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Insight Banner */}
            <div className="border-b border-white/10 bg-[#d4a359]/[0.06] px-4 py-3 flex items-start gap-2.5">
              <Sparkles className="h-4 w-4 text-[#d4a359] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">{aiInsight}</p>
            </div>

            {/* Suggested Prompts */}
            {!normalized && (
              <div className="px-4 pt-3 pb-2 flex flex-wrap gap-1.5">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setQuery(prompt)}
                    className="rounded-md border border-white/10 bg-zinc-900/70 px-2.5 py-1 text-[11px] text-zinc-300 hover:border-white/30 hover:text-white transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Matched Systems */}
            <div className="max-h-72 overflow-y-auto p-3 space-y-1.5">
              <div className="px-2 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-zinc-500">
                Case Studies ({matchedProjects.length})
              </div>
              {matchedProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProject(project.id);
                    document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full text-left rounded-xl border border-transparent hover:border-white/15 hover:bg-white/[0.04] px-3 py-2.5 flex items-center justify-between gap-3 transition-all group"
                >
                  <div>
                    <div className="text-sm font-medium text-white group-hover:text-[#e6c68a]">{project.title}</div>
                    <div className="text-xs text-zinc-400 line-clamp-1">{project.subtitle}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="rounded bg-zinc-800 px-2 py-0.5 font-mono-tech text-[10px] text-[#e6c68a]">
                      {project.tag}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-zinc-500 group-hover:text-white" />
                  </div>
                </button>
              ))}
            </div>

            {/* Quick Actions Footer */}
            <div className="border-t border-white/10 bg-zinc-950/90 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => jumpToSection('#intro')}
                  className="rounded-md border border-white/10 px-2.5 py-1 text-zinc-300 hover:text-white"
                >
                  Intro Video
                </button>
                <button
                  type="button"
                  onClick={() => jumpToSection('#portfolio')}
                  className="rounded-md border border-white/10 px-2.5 py-1 text-zinc-300 hover:text-white"
                >
                  Portfolio
                </button>
                <button
                  type="button"
                  onClick={() => jumpToSection('#capabilities')}
                  className="rounded-md border border-white/10 px-2.5 py-1 text-zinc-300 hover:text-white"
                >
                  Capabilities
                </button>
                <button
                  type="button"
                  onClick={() => jumpToSection('#process')}
                  className="rounded-md border border-white/10 px-2.5 py-1 text-zinc-300 hover:text-white"
                >
                  Process
                </button>
              </div>
              <a
                href={SITE_LINKS.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-3 py-1 font-medium text-zinc-950 hover:bg-white"
              >
                <Calendar className="h-3.5 w-3.5" />
                Book Consultation
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function FloatingTerminalHint({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="fixed bottom-5 right-5 z-40 hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-950/90 px-4 py-2.5 text-xs text-zinc-200 shadow-lg shadow-black/50 backdrop-blur-xl hover:border-white/35 hover:text-white transition-all"
    >
      <Command className="h-3.5 w-3.5 text-[#d4a359]" />
      <span>Quick Search</span>
      <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono-tech text-[10px] text-zinc-400">Ctrl+K</kbd>
    </button>
  );
}
