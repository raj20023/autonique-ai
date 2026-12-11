import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroVideoSection } from './components/IntroVideoSection';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessPipelineSection } from './components/ProcessPipelineSection';
import { WhyContactFooter } from './components/WhyContactFooter';
import { AiCommandPalette, FloatingTerminalHint } from './components/AiCommandPalette';

export function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  useEffect(() => {
    const handleGlobalShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalShortcut);
    return () => window.removeEventListener('keydown', handleGlobalShortcut);
  }, []);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-200 relative">
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <main>
        <HeroSection onOpenPalette={() => setPaletteOpen(true)} />
        <IntroVideoSection />
        <PortfolioSection
          externalSelectedId={selectedProjectId}
          onClearExternalSelection={() => setSelectedProjectId(null)}
        />
        <CapabilitiesBento />
        <ServicesSection />
        <ProcessPipelineSection />
        <WhyContactFooter />
      </main>
      <AiCommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={(id) => setSelectedProjectId(id)}
      />
      <FloatingTerminalHint onOpen={() => setPaletteOpen(true)} />
    </div>
  );
}

export default App;
