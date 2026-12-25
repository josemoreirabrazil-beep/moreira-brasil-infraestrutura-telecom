import { useState } from 'react';
import { Menu, MessageSquare, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/telecomData';

const NAV_ITEMS = [
  { label: 'Soluções Greenfield & Rooftop', href: '#solucoes-greenfield' },
  { label: 'Engenharia & Elétrica', href: '#engenharia-eletrica' },
  { label: 'Operação & Manutenção (O&M)', href: '#operacao-manutencao' },
  { label: 'Conformidade & Normas', href: '#conformidade-normas' },
  { label: 'Cotação B2B', href: '#cotacao-b2b' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#0B192C]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 xl:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          className="font-display text-sm sm:text-[15px] font-bold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316]"
        >
          {COMPANY_INFO.shortBrand}
          <span className="text-[#F97316] mx-2 font-normal" aria-hidden="true">
            |
          </span>
          <span className="font-medium text-[#F8FAFC]/85 hidden sm:inline">
            {COMPANY_INFO.brandSuffix}
          </span>
          <span className="font-medium text-[#F8FAFC]/85 sm:hidden">
            Torres Telecom
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden xl:flex items-center gap-6 text-[13px] font-medium text-[#F8FAFC]/80"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#F8FAFC] hover:border-[#F97316] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary WhatsApp Commercial Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={COMPANY_INFO.whatsappDefaultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-sm bg-[#16A34A] hover:bg-[#15803D] text-white text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8FAFC]"
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp Comercial</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-white/15 text-[#F8FAFC] hover:bg-white/10 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#F97316]"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Menu móvel"
          className="xl:hidden bg-[#0B192C] border-t border-white/10 px-4 sm:px-6 py-4"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-sm font-medium text-[#F8FAFC]/90 hover:text-[#F97316] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

