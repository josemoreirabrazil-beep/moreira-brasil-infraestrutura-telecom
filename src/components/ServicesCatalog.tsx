import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES_CATALOG, type SiteModality } from '../data/telecomData';
import { ResilientImage } from './ResilientImage';

interface ServicesCatalogProps {
  onSelectServiceModality: (modality: SiteModality) => void;
}

export function ServicesCatalog({ onSelectServiceModality }: ServicesCatalogProps) {
  return (
    <section
      id="solucoes-greenfield"
      className="bg-[#F8FAFC] py-20 lg:py-28 border-b border-slate-200"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 mb-12 border-b border-slate-200">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs font-medium text-[#F97316] mb-3">
              Catálogo Técnico de Engenharia · Escopo Turn-Key e O&amp;M
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] text-balance">
              Soluções Completas de Obra Civil, Estruturas Metálicas, Elétrica e Manutenção
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] text-slate-600 leading-relaxed">
              Atuamos em todas as frentes construtivas e de campo exigidas por Operadoras móveis,
              TowerCos e provedores regionais — da sondagem do terreno ao balizamento aeronáutico
              noturno.
            </p>
          </div>
        </div>

        {/* Technical Service Divisions (2x2 Architectural Grid with Rich Deliverables) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SERVICES_CATALOG.map((service) => (
            <article
              key={service.id}
              id={service.anchorId}
              className="group bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col transition-colors duration-200 hover:border-slate-300"
            >
              {/* 4:3 High-Fidelity Engineering Photograph */}
              <div className="relative aspect-[16/10] bg-[#1E293B] overflow-hidden border-b border-slate-200">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/55 via-transparent to-transparent"
                />
                <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-xs text-[#F8FAFC]">
                  <span className="font-mono-tech font-semibold tracking-wide">
                    {service.number}. {service.category}
                  </span>
                </div>
              </div>

              {/* Technical Specifications & Deliverables */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B192C] tracking-tight mb-3 text-balance">
                  {service.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-6">
                  {service.summary}
                </p>

                <div className="border-t border-slate-100 pt-5 mb-6 flex-1">
                  <p className="font-mono-tech text-[11px] font-semibold text-slate-500 mb-3">
                    Escopo Técnico Executado
                  </p>
                  <ul className="space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#1E293B] leading-snug"
                      >
                        <Check
                          className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Unboxed Norm Metadata + Action to Pre-Fill Simulator */}
                <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="font-mono-tech text-xs text-slate-500">
                    {service.standards}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectServiceModality(service.linkedModality)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-sm bg-[#0B192C] hover:bg-[#1E293B] text-[#F8FAFC] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                  >
                    <span>Cotar este Escopo</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

