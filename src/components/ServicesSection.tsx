import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/siteData';

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-32 border-t border-white/10">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#d4a359]">What We Do</span>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Engineering Services
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            End-to-end AI systems engineering — from rapid feasibility validation to scalable production platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className="glass-panel glass-panel-hover rounded-2xl p-7 flex flex-col justify-between relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-tech text-2xl font-bold text-[#d4a359]">{service.number}</span>
                  <span className="rounded-md border border-white/10 bg-zinc-900 px-2.5 py-1 font-mono-tech text-[10px] tracking-wider text-zinc-300">
                    {service.architectureTag}
                  </span>
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">{service.description}</p>
              </div>

              <div className="border-t border-white/10 pt-4 space-y-2">
                {service.highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
                    <CheckCircle2 className="h-4 w-4 text-[#d4a359] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
