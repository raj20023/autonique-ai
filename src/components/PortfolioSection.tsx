import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Cpu, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/siteData';
import { ProjectInteractiveDemo } from './ProjectInteractiveDemo';

const CATEGORIES = ['All', 'Agents & LLMs', 'Computer Vision', 'AI Automation', 'Edge & Audio'] as const;

interface PortfolioSectionProps {
  externalSelectedId: string | null;
  onClearExternalSelection: () => void;
}

export function PortfolioSection({ externalSelectedId, onClearExternalSelection }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    if (externalSelectedId) {
      const found = PROJECTS.find((p) => p.id === externalSelectedId);
      if (found) {
        setSelectedProject(found);
      }
      onClearExternalSelection();
    }
  }, [externalSelectedId, onClearExternalSelection]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered =
    activeCategory === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-24 sm:py-32 border-t border-white/10">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#d4a359]">
              Selected Work
            </span>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Portfolio &amp; Case Studies
            </h2>
            <p className="mt-4 text-zinc-400 text-base sm:text-lg">
              Select any system below to review its architecture, business impact, and interactive workflow preview.
            </p>
          </motion.div>

          {/* Animated Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-zinc-950'
                      : 'text-zinc-400 hover:text-white border border-white/10 bg-zinc-900/60'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolioFilterPill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-zinc-100"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="rounded-md border border-[#d4a359]/30 bg-[#d4a359]/10 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#e6c68a]">
                      {project.tag}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <h3 className="font-heading text-xl font-semibold text-white group-hover:text-[#e6c68a] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">{project.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-zinc-900 border border-white/10 px-2 py-0.5 font-mono-tech text-[10px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between font-mono-tech text-[10px] text-zinc-500">
                    <span>{project.telemetry}</span>
                    <span className="text-zinc-200 underline-offset-4 group-hover:underline">Case Study →</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Interactive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-zinc-900 text-zinc-300 hover:text-white hover:border-white/35"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center justify-between gap-3 pr-10">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#d4a359]/35 bg-[#d4a359]/10 px-2.5 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-[#e6c68a]">
                  <Cpu className="h-3 w-3" /> {selectedProject.tag}
                </span>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:border-[#d4a359]/60 transition-colors"
                  >
                    Visit Project Site
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <h3 className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-white pr-10">
                {selectedProject.title}
              </h3>
              <p className="text-sm text-[#d4a359] mt-1">{selectedProject.subtitle}</p>

              <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">{selectedProject.overview}</p>

              {/* Interactive Workflow Preview */}
              <div className="mt-6">
                <div className="font-mono-tech text-[11px] uppercase tracking-widest text-zinc-500 mb-2">
                  Interactive Architecture Preview
                </div>
                <ProjectInteractiveDemo demoType={selectedProject.demoType} />
              </div>

              {/* Pipeline Steps */}
              <div className="mt-6">
                <div className="font-mono-tech text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
                  System Execution Pipeline
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProject.steps.map((step) => (
                    <div
                      key={step.index}
                      className="rounded-xl border border-white/10 bg-zinc-950/75 p-3.5 flex gap-3 items-start"
                    >
                      <span className="font-mono-tech text-xs font-bold text-[#d4a359] pt-0.5">{step.index}</span>
                      <div>
                        <div className="text-sm font-semibold text-white">{step.title}</div>
                        <div className="text-xs text-zinc-400 mt-0.5">{step.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                {selectedProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/10 bg-zinc-900/70 p-3.5 text-center"
                  >
                    <div className="font-heading text-lg sm:text-2xl font-bold text-white">{m.value}</div>
                    <div className="text-[11px] text-zinc-400 mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
