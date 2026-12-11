import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Command, Cpu, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenPalette: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#intro', label: 'Intro' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ onOpenPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#09090b]/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/40'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className="h-[1.5px] w-full origin-left bg-gradient-to-r from-zinc-500 via-[#d4a359] to-zinc-200"
      />

      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-16">
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-zinc-900 text-[#e6c68a] group-hover:border-[#d4a359]/60 transition-colors">
            <Cpu className="h-4 w-4" />
          </div>
          <span className="font-heading text-lg font-bold tracking-tight text-white">
            Autonique<span className="text-[#d4a359]">AI</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-widest text-zinc-400 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-zinc-900/90 px-3 py-1.5 text-xs text-zinc-300 hover:border-white/35 hover:text-white transition-all"
            aria-label="Open Quick Search"
          >
            <Command className="h-3.5 w-3.5 text-[#d4a359]" />
            <span className="hidden sm:inline">Quick Search</span>
            <kbd className="hidden lg:inline rounded bg-zinc-800 px-1.5 py-0.5 font-mono-tech text-[10px] text-zinc-400">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-zinc-900 text-zinc-300"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-white/10 bg-[#0c0d10]/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
