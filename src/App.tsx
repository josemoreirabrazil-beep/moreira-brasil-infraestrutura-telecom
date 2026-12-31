import { EngenheiroIA } from './components/EngenheiroIA';
import { ESocialComplianceBadge } from './components/ESocialComplianceBadge';
import { PwaInstallBanner } from './components/PwaInstallBanner';
import { useState } from 'react';
import { ComplianceAndPartners } from './components/ComplianceAndPartners';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ScopeSimulator } from './components/ScopeSimulator';
import { ServicesCatalog } from './components/ServicesCatalog';
import type { SiteModality } from './data/telecomData';

export default function App() {
  const [preselectedModality, setPreselectedModality] = useState<SiteModality | null>(null);
  const [preselectNonce, setPreselectNonce] = useState(0);

  function handleSelectServiceModality(modality: SiteModality) {
    setPreselectedModality(modality);
    setPreselectNonce((n) => n + 1);
    const target = document.getElementById('cotacao-b2b');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B192C]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesCatalog onSelectServiceModality={handleSelectServiceModality} />
        <ScopeSimulator
          preselectedModality={preselectedModality}
          preselectNonce={preselectNonce}
        />
        <ComplianceAndPartners />
      <EngenheiroIA />
</main>
      <ESocialComplianceBadge />
      <Footer />
          <PwaInstallBanner />
    </div>
  );
}


