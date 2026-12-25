import { ArrowDownRight, ExternalLink } from 'lucide-react';
import { COMPANY_INFO, HERO_IMAGE } from '../data/telecomData';
import { ResilientImage } from './ResilientImage';

const CREDIBILITY_INDICATORS = [
  {
    index: '01',
    title: 'Atendimento Greenfield & Rooftop',
    detail: 'Execução turn-key de solo e topo de prédio na Bahia, Nordeste e Brasil',
  },
  {
    index: '02',
    title: 'Conformidade NR-10, NR-35 e NBR 5419 (SPDA)',
    detail: 'Equipes certificadas, laudos ôhmicos e sinalização aeronáutica COMAER',
  },
  {
    index: '03',
    title: 'Emissão de NFS-e e Mobilização Rápida',
    detail: 'Regularidade fiscal ativa (CNPJ 68.603.032/0001-15) para Operadoras e TowerCos',
  },
];

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative bg-[#0B192C] text-[#F8FAFC] pt-16 overflow-hidden"
    >
      {/* Background High-Impact 16:9 Architectural Tower Photography */}
      <div className="absolute inset-0">
        <ResilientImage
          src={HERO_IMAGE}
          alt="Torre metálica autoportante 4G/5G com pintura de sinalização aeronáutica laranja e branco na Bahia"
          fallbackTitle="Moreira Brasil — Infraestrutura de Torres Telecom 4G/5G"
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
        {/* Measured contrast scrim ensuring > 7:1 readability across left copy column */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/95 via-[#0B192C]/82 to-[#0B192C]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-transparent to-[#0B192C]/45"
        />
      </div>

      {/* Main Content Area */}
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="max-w-3xl">
          {/* Unboxed clean metadata kicker (Zero-Pill Discipline) */}
          <p className="font-mono-tech text-xs sm:text-[13px] tracking-wide text-[#F97316] mb-5">
            Engenharia Pesada em Telecomunicações · Bahia, Nordeste e Brasil · CNPJ {COMPANY_INFO.cnpj}
          </p>

          <h1 className="font-display font-bold tracking-tight text-[#F8FAFC] text-balance text-[clamp(2.15rem,4.1vw,3.6rem)] leading-[1.08] mb-6">
            Infraestrutura Completa para Implantação de Torres e Sites de Transmissão Móvel (4G/5G)
          </h1>

          <p className="text-base sm:text-lg text-[#F8FAFC]/85 leading-relaxed max-w-2xl mb-10 tracking-[0.008em]">
            Execução civil, fundações, malha de aterramento, entrada de energia e manutenção
            preventiva (O&amp;M) para Operadoras, TowerCos e Provedores em toda a Bahia e Nordeste.
          </p>

          {/* Primary & Secondary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#cotacao-b2b"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-sm bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm sm:text-[15px] whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8FAFC]"
            >
              <span>Solicitar Proposta Técnica (B2B)</span>
              <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={COMPANY_INFO.maosEmObraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-sm bg-[#1E293B]/90 hover:bg-[#1E293B] border border-white/25 text-[#F8FAFC] font-medium text-sm sm:text-[15px] whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
            >
              <span>Portal de Equipes &amp; Parceiros (Mãos em Obra)</span>
              <ExternalLink className="w-4 h-4 shrink-0 text-[#F97316]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Full-Width Structural Credibility Strip */}
      <div className="relative border-t border-white/12 bg-[#0B192C]/90 backdrop-blur-sm">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/12">
            {CREDIBILITY_INDICATORS.map((item) => (
              <div key={item.index} className="py-6 md:px-6 first:md:pl-0 last:md:pr-0">
                <div className="flex items-baseline gap-3 mb-1.5">
                  <span className="font-mono-tech text-xs font-semibold text-[#F97316]">
                    {item.index}
                  </span>
                  <h2 className="font-display text-sm sm:text-[15px] font-semibold text-[#F8FAFC] tracking-[0.01em]">
                    {item.title}
                  </h2>
                </div>
                <p className="text-xs sm:text-[13px] text-[#F8FAFC]/70 leading-relaxed pl-7">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

