import { ExternalLink, Mail, MapPin, MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data/telecomData';

const FOOTER_LINKS = [
  { label: 'Soluções Greenfield & Rooftop', href: '#solucoes-greenfield' },
  { label: 'Engenharia & Elétrica', href: '#engenharia-eletrica' },
  { label: 'Operação & Manutenção (O&M)', href: '#operacao-manutencao' },
  { label: 'Conformidade & Normas', href: '#conformidade-normas' },
  { label: 'Simulador de Cotação B2B', href: '#cotacao-b2b' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B192C] text-[#F8FAFC]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Corporate Identity */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#inicio"
              className="inline-block font-display text-base font-bold tracking-tight text-[#F8FAFC]"
            >
              {COMPANY_INFO.shortBrand}
              <span className="text-[#F97316] mx-2 font-normal" aria-hidden="true">
                |
              </span>
              <span className="font-medium text-[#F8FAFC]/85">
                {COMPANY_INFO.brandSuffix}
              </span>
            </a>

            <div className="space-y-1.5 text-sm text-[#F8FAFC]/80">
              <p className="font-semibold text-[#F8FAFC]">{COMPANY_INFO.legalName}</p>
              <p className="font-mono-tech text-xs text-[#F8FAFC]/75">
                CNPJ: {COMPANY_INFO.cnpj}
              </p>
              <p className="flex items-start gap-2 pt-1 text-[#F8FAFC]/75">
                <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Base Operacional: {COMPANY_INFO.baseOperacional}</span>
              </p>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <h2 className="font-display text-xs font-semibold tracking-wider text-[#F8FAFC]/60 mb-4">
              Navegação Técnica
            </h2>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F8FAFC]/80 hover:text-[#F97316] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Channels */}
          <div className="md:col-span-4">
            <h2 className="font-display text-xs font-semibold tracking-wider text-[#F8FAFC]/60 mb-4">
              Canais Oficiais B2B
            </h2>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-2.5 text-[#F8FAFC]/85 hover:text-[#F97316] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#F8FAFC]/85 hover:text-[#16A34A] transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#16A34A] shrink-0" aria-hidden="true" />
                  <span className="font-mono-tech">
                    WhatsApp Comercial: {COMPANY_INFO.whatsappDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.maosEmObraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#F8FAFC]/85 hover:text-[#F97316] transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
                  <span>Ecossistema: {COMPANY_INFO.maosEmObraDomain}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F8FAFC]/55">
          <p>
            © {currentYear} {COMPANY_INFO.legalName}. Todos os direitos reservados.
          </p>
          <p className="font-mono-tech">
            Infraestrutura Civil, Elétrica, SPDA (NBR 5419) e O&amp;M para Torres 4G/5G
          </p>
        </div>
      </div>
    </footer>
  );
}

