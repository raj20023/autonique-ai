import { motion } from 'framer-motion';
import { Check, Mail, Phone, Calendar, Cpu } from 'lucide-react';
import { STATS, WHY_POINTS, SITE_LINKS } from '../data/siteData';

export function WhyContactFooter() {
  return (
    <>
      {/* Why Choose Section */}
      <section id="why-choose" className="relative py-24 sm:py-32 border-t border-white/10">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#d4a359]">Why Us</span>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Why Businesses Partner With AutoniqueAI
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              {WHY_POINTS.map((point, idx) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="glass-panel rounded-2xl p-5 flex gap-4 items-start"
                >
                  <div className="h-8 w-8 rounded-lg border border-[#d4a359]/35 bg-[#d4a359]/10 flex items-center justify-center text-[#e6c68a] shrink-0 mt-0.5">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-white">{point.title}</h3>
                    <p className="mt-1 text-sm text-zinc-400 leading-relaxed">{point.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.07 }}
                  className="glass-panel glass-panel-hover rounded-2xl p-6 text-center flex flex-col justify-between"
                >
                  <span className="font-mono-tech text-[10px] tracking-widest text-zinc-500">{stat.code}</span>
                  <div className="my-3 font-heading text-3xl sm:text-4xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-zinc-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact / CTA Section */}
      <section id="contact" className="relative py-24 sm:py-32 border-t border-white/10 bg-[#0b0b0e] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-75" />
        <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-3xl p-8 sm:p-12 lg:p-14 border border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 text-left">
              <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#d4a359]">
                Get In Touch
              </span>
              <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                Start Your AI Project
              </h2>
              <p className="mt-4 text-zinc-400 max-w-xl text-base sm:text-lg">
                Ready to build something dependable and intelligent? Let&apos;s discuss your goals and scope the right
                architecture.
              </p>
              <div className="mt-8">
                <a
                  href={SITE_LINKS.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-zinc-100 px-8 py-4 text-sm font-semibold text-zinc-950 hover:bg-white transition-all"
                >
                  <Calendar className="h-4 w-4" />
                  Schedule a Strategy Call
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <a
                href={`mailto:${SITE_LINKS.email}`}
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-zinc-950/80 p-5 text-left hover:border-white/30 transition-colors"
              >
                <div className="h-10 w-10 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#e6c68a] shrink-0">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-zinc-500">Email Us</div>
                  <div className="text-sm font-medium text-white">{SITE_LINKS.email}</div>
                </div>
              </a>

              <a
                href={SITE_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-zinc-950/80 p-5 text-left hover:border-white/30 transition-colors"
              >
                <div className="h-10 w-10 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#e6c68a] shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-zinc-500">WhatsApp</div>
                  <div className="text-sm font-medium text-white">Chat with us</div>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#070709] py-12">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-2">
              <a href="#home" className="inline-flex items-center gap-2">
                <Cpu className="h-4 w-4 text-[#d4a359]" />
                <span className="font-heading text-lg font-bold text-white">
                  Autonique<span className="text-[#d4a359]">AI</span>
                </span>
              </a>
              <p className="mt-3 max-w-md text-sm text-zinc-400 leading-relaxed">
                AI Software Development &amp; Intelligent Systems Engineering. We build production-ready AI systems that
                solve real-world business problems.
              </p>
            </div>

            <div>
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-zinc-300 mb-3">Navigation</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="#home" className="hover:text-white">Home</a></li>
                <li><a href="#intro" className="hover:text-white">Intro</a></li>
                <li><a href="#portfolio" className="hover:text-white">Portfolio</a></li>
                <li><a href="#capabilities" className="hover:text-white">Capabilities</a></li>
                <li><a href="#services" className="hover:text-white">Services</a></li>
                <li><a href="#process" className="hover:text-white">Process</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-zinc-300 mb-3">Contact</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li>
                  <a href={`mailto:${SITE_LINKS.email}`} className="hover:text-white">
                    {SITE_LINKS.email}
                  </a>
                </li>
                <li>
                  <a href={SITE_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={SITE_LINKS.calendly} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    Book a Call
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono-tech">
            <p>&copy; 2026 AutoniqueAI. All rights reserved.</p>
            <p>Engineered with precision.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
