import { ExternalLink, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, COMPLIANCE_NORMS } from '../data/telecomData';

const CORPORATE_REGULARITY = [
  {
    label: 'CNPJ Regular e Ativo',
    value: COMPANY_INFO.cnpj,
    detail: 'Cadastro apto para homologação em portais de compras de Operadoras e TowerCos.',
  },
  {
    label: 'Faturamento B2B',
    value: 'Emissão de NFS-e',
    detail: 'Conformidade tributária completa para medições de obra civil, elétrica e contratos de O&M.',
  },
  {
    label: 'Documentação de Campo',
    value: 'PGR · PCMSO · ASO',
    detail: 'Integração ágil de equipes com certificados NR-10, NR-18 e NR-35 atualizados.',
  },
];

const PARTNER_SPECIALTIES = [
  'Equipes de obras civis para bases de concreto armado, muros e pátios Greenfield',
  'Montadores e escaladores certificados (NR-35) para torres autoportantes, estaiadas e Rooftop',
  'Eletricistas habilitados (NR-10) para padrões de entrada, QGBT, malha de aterramento e SPDA',
  'Equipes volantes de O&M para roçagem, pintura aeronáutica, balizamento noturno e climatização',
];

export function ComplianceAndPartners() {
  return (
    <section
      id="conformidade-normas"
      className="bg-white py-20 lg:py-28 border-b border-slate-200"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part 1: Safety, Technical Standards & Regulatory Compliance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 mb-12 border-b border-slate-200">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs font-medium text-[#F97316] mb-3">
              Segurança, Normas Técnicas e Regularidade Corporativa
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] text-balance">
              Rigor Normativo Exigido pelas Grandes Detentoras de Torres e Operadoras
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] text-slate-600 leading-relaxed">
              Cada frente de trabalho segue protocolos documentados de segurança ocupacional,
              engenharia elétrica, proteção atmosférica e sinalização aeronáutica para liberação
              imediata em campo.
            </p>
          </div>
        </div>

        {/* Compliance Norms Structured Matrix (No Pill Sandwiches, No Left Thick Borders) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border border-slate-200 divide-y md:divide-y-0 md:divide-x divide-slate-200 bg-[#F8FAFC] mb-12">
          {COMPLIANCE_NORMS.map((norm) => (
            <div key={norm.code} className="p-6 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-3">
                  <span className="font-display text-xl font-extrabold text-[#0B192C] tracking-tight">
                    {norm.code}
                  </span>
                </div>
                <p className="font-mono-tech text-[11px] font-medium text-[#F97316] mb-2">
                  {norm.area}
                </p>
                <h3 className="font-display text-sm font-bold text-[#0B192C] leading-snug mb-2.5">
                  {norm.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {norm.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Corporate Regularity Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-20 mb-20 border-b border-slate-200">
          {CORPORATE_REGULARITY.map((item) => (
            <div
              key={item.label}
              className="bg-[#F8FAFC] border border-slate-200 rounded-sm p-6"
            >
              <p className="font-mono-tech text-xs text-slate-500 mb-1.5">{item.label}</p>
              <p className="font-display text-lg font-bold text-[#0B192C] font-mono-tech mb-2">
                {item.value}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Part 2: Dedicated Subcontractors & Technical Crews Registration (Mãos em Obra) */}
        <div className="bg-[#0B192C] bg-engineering-grid-dark text-[#F8FAFC] rounded-sm border border-[#1E293B] p-8 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs font-medium text-[#F97316] mb-3">
                Ecossistema de Campo · Rede Nacional de Subempreiteiros
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC] text-balance mb-4">
                Cadastro de Subempreiteiros e Equipes Técnicas via Plataforma Mãos em Obra
              </h3>
              <p className="text-sm sm:text-[15px] text-[#F8FAFC]/80 leading-relaxed mb-6 max-w-2xl">
                Expandimos nossa capacidade de mobilização simultânea na Bahia, Nordeste e em todo
                o Brasil integrando empreiteiras qualificadas e profissionais especializados através
                do nosso ecossistema oficial{' '}
                <strong className="text-white font-semibold">Mãos em Obra</strong>.
              </p>

              <ul className="space-y-2.5">
                {PARTNER_SPECIALTIES.map((specialty) => (
                  <li
                    key={specialty}
                    className="flex items-start gap-2.5 text-sm text-[#F8FAFC]/85 leading-snug"
                  >
                    <ShieldCheck
                      className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{specialty}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-[#1E293B]/90 border border-white/12 rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="font-mono-tech text-xs text-[#F97316] mb-2">
                  Portal Oficial de Credenciamento
                </p>
                <h4 className="font-display text-xl font-bold text-white mb-2">
                  Mãos em Obra ({COMPANY_INFO.maosEmObraDomain})
                </h4>
                <p className="text-sm text-[#F8FAFC]/75 leading-relaxed">
                  Cadastre sua empresa, equipe de obra civil, montagem metálica ou elétrica NR-10/NR-35
                  para receber convites de mobilização em sites 4G/5G na sua região.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={COMPANY_INFO.maosEmObraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-sm bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8FAFC]"
                >
                  <span>Cadastrar Equipe no Mãos em Obra</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <p className="font-mono-tech text-[11px] text-[#F8FAFC]/60 text-center">
                  Abre {COMPANY_INFO.maosEmObraUrl} em nova aba
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


