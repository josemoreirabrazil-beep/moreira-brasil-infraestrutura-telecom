import React from 'react';
import { CheckCircle2, FileCheck2, ShieldCheck, Users } from 'lucide-react';

export function ESocialComplianceBadge() {
  return (
    <section
      id="conformidade-esocial"
      className="bg-[#0B192C] text-[#F8FAFC] border-t border-b border-white/10 py-14 lg:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Coluna Esquerda: Selo e Titulo */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#16A34A]/15 border border-[#16A34A]/40 text-[#4ADE80] font-mono-tech text-xs font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Homologação Trabalhista &amp; SST · 100% eSocial</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Equipe Própria 100% Registrada no eSocial (CLT)
            </h2>

            <p className="text-[15px] text-slate-300 leading-relaxed max-w-2xl">
              Todas as obras e implantações de infraestrutura da{' '}
              <strong className="text-white">Moreira Brasil Construções e Serviços Ltda</strong>{' '}
              são executadas com quadro técnico próprio, devidamente registrado no{' '}
              <strong className="text-white">eSocial</strong> e em total conformidade com as exigências de
              auditoria de Operadoras, TowerCos e integradoras.
            </p>
          </div>

          {/* Coluna Direita: Cards de Garantia */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="bg-[#1E293B]/80 border border-white/10 rounded-sm p-4">
              <div className="flex items-center gap-2 text-[#F97316] font-display text-sm font-bold mb-1.5">
                <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Vínculo CLT Ativo</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Zero terceirização informal. Equipe de campo registrada e regularizada para acesso imediato aos sites.
              </p>
            </div>

            <div className="bg-[#1E293B]/80 border border-white/10 rounded-sm p-4">
              <div className="flex items-center gap-2 text-[#F97316] font-display text-sm font-bold mb-1.5">
                <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Dossiê SST Completo</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                PGR, PCMSO, ASOs, fichas de EPI e certificações NR-10, NR-18 e NR-35 prontos para liberação de obra.
              </p>
            </div>

            <div className="sm:col-span-2 bg-[#1E293B]/80 border border-white/10 rounded-sm p-4 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-white block mb-0.5">
                  Histórico Comprovado em Infraestrutura Telecom
                </strong>
                Execução integral de sites (fundação civil, montagem metálica, aterramento/SPDA e elétrica) com entrega documentada para grandes contratantes e integradoras de engenharia.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}