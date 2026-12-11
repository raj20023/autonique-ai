import { useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, ArrowRight } from 'lucide-react';
import { PROCESS_NODES } from '../data/siteData';

export function ProcessPipelineSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeNode = PROCESS_NODES[activeIdx];

  return (
    <section id="process" className="relative py-24 sm:py-32 border-t border-white/10 bg-[#0b0b0e]">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#d4a359]">
            Delivery Methodology
          </span>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Concept-to-Production Process
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            A structured four-stage engineering workflow with clear deliverables and quality gates at every step.
          </p>
        </motion.div>

        {/* Interactive Stage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          {PROCESS_NODES.map((node, index) => {
            const isSelected = activeIdx === index;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveIdx(index)}
                className={`text-left glass-panel rounded-2xl p-5 transition-all relative ${
                  isSelected
                    ? 'border-[#d4a359]/60 bg-[#d4a359]/[0.06]'
                    : 'hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-tech text-xs font-bold text-[#d4a359]">STAGE {node.number}</span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isSelected ? 'bg-[#d4a359]' : 'bg-zinc-700'
                    }`}
                  />
                </div>
                <h3 className="font-heading text-lg font-semibold text-white">{node.title}</h3>
                <div className="font-mono-tech text-[10px] text-zinc-500 mt-1">{node.stage}</div>
                <p className="mt-2.5 text-xs text-zinc-400 leading-relaxed">{node.description}</p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Inspector */}
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 glass-panel rounded-2xl p-6 font-mono-tech text-xs"
        >
          <div className="flex items-center gap-2 text-[#e6c68a] mb-4">
            <GitBranch className="h-4 w-4" />
            <span>STAGE {activeNode.number}: {activeNode.title.toUpperCase()}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-white/10 bg-zinc-950/80 p-4">
              <div className="text-[10px] text-zinc-500 mb-1">INPUT_ARTIFACT</div>
              <div className="text-zinc-200 font-sans text-sm">{activeNode.inputArtifact}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-zinc-950/80 p-4 flex items-center justify-between gap-2">
              <div>
                <div className="text-[10px] text-zinc-500 mb-1">OUTPUT_ARTIFACT</div>
                <div className="text-white font-sans text-sm">{activeNode.outputArtifact}</div>
              </div>
              <ArrowRight className="h-4 w-4 text-[#d4a359] shrink-0 hidden sm:block" />
            </div>
            <div className="rounded-xl border border-[#d4a359]/30 bg-[#d4a359]/[0.06] p-4">
              <div className="text-[10px] text-[#d4a359] mb-1">QUALITY_GATE</div>
              <div className="text-zinc-100 font-sans text-sm">{activeNode.gateMetric}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
