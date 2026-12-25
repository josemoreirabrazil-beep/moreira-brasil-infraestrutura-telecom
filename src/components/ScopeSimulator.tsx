import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Mail,
  MessageSquare,
  RotateCcw,
} from 'lucide-react';
import {
  buildEmailDispatchUrl,
  buildWhatsAppDispatchUrl,
  COMPANY_INFO,
  ESTIMATED_HEIGHTS,
  formatTechnicalBrief,
  getApplicableNorms,
  MOBILIZATION_DEADLINES,
  type ScopeFormData,
  SITE_MODALITIES,
  type SiteModality,
  STRUCTURE_TYPES,
  TURNKEY_40M_SCHEDULE,
  TURNKEY_40M_SCOPE_ITEMS,
} from '../data/telecomData';

interface ScopeSimulatorProps {
  preselectedModality: SiteModality | null;
  preselectNonce: number;
}

interface ValidationErrors {
  location?: string;
  companyName?: string;
  contact?: string;
}

function generateProtocolCode(): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `MB-${y}${m}${d}-${suffix}`;
}

function isValidContact(value: string): boolean {
  const trimmed = value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const digitsOnly = trimmed.replace(/\D/g, '');
  return emailPattern.test(trimmed) || digitsOnly.length >= 10;
}

export function ScopeSimulator({
  preselectedModality,
  preselectNonce,
}: ScopeSimulatorProps) {
  const [formData, setFormData] = useState<ScopeFormData>({
    modality: 'Torre 40m Completa (4G/5G Rádio + Fibra)',
    structureType: 'Torre Autoportante',
    estimatedHeight: '40m (Turnkey 4G/5G)',
    location: '',
    mobilizationDeadline: 'Até 15 dias',
    companyName: '',
    contact: '',
    siteNotes: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [generatedBrief, setGeneratedBrief] = useState<{
    protocol: string;
    text: string;
    snapshot: ScopeFormData;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const summaryPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (preselectedModality) {
      setFormData((prev) => ({
        ...prev,
        modality: preselectedModality,
        estimatedHeight:
          preselectedModality === 'Adequação Elétrica / Aterramento'
            ? 'Não se aplica'
            : preselectedModality === 'Torre 40m Completa (4G/5G Rádio + Fibra)'
              ? '40m (Turnkey 4G/5G)'
              : prev.estimatedHeight === 'Não se aplica'
                ? '30m a 60m'
                : prev.estimatedHeight,
      }));
      setGeneratedBrief(null);
    }
  }, [preselectedModality, preselectNonce]);

  const liveNorms = getApplicableNorms(formData);
  const isTurnkey40m =
    formData.modality === 'Torre 40m Completa (4G/5G Rádio + Fibra)' ||
    formData.estimatedHeight === '40m (Turnkey 4G/5G)';

  function validateForm(data: ScopeFormData): ValidationErrors {
    const nextErrors: ValidationErrors = {};
    if (data.location.trim().length < 3) {
      nextErrors.location = 'Informe a cidade e o estado do site (ex.: Salvador / BA).';
    }
    if (data.companyName.trim().length < 2) {
      nextErrors.companyName = 'Informe o nome da empresa, operadora ou TowerCo.';
    }
    if (!isValidContact(data.contact)) {
      nextErrors.contact = 'Informe um WhatsApp com DDD ou e-mail corporativo válido.';
    }
    return nextErrors;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validation = validateForm(formData);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    const protocol = generateProtocolCode();
    const text = formatTechnicalBrief(formData, protocol);

    setGeneratedBrief({
      protocol,
      text,
      snapshot: { ...formData },
    });
    setCopied(false);

    if (window.innerWidth < 1024 && summaryPanelRef.current) {
      summaryPanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  async function handleCopyBrief() {
    if (!generatedBrief) return;
    try {
      await navigator.clipboard.writeText(generatedBrief.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function handleResetBrief() {
    setGeneratedBrief(null);
    setCopied(false);
  }

  const whatsAppUrl = generatedBrief
    ? buildWhatsAppDispatchUrl(generatedBrief.text)
    : '';
  const emailUrl = generatedBrief
    ? buildEmailDispatchUrl(
        generatedBrief.snapshot,
        generatedBrief.text,
        generatedBrief.protocol
      )
    : '';

  return (
    <section
      id="cotacao-b2b"
      className="bg-[#F8FAFC] bg-engineering-grid py-20 lg:py-28 border-b border-slate-200"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <p className="font-mono-tech text-xs font-medium text-[#F97316] mb-3">
            Simulador de Escopo Técnico · RFx / Cotação Rápida B2B
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] text-balance mb-4">
            Estruture o Escopo da Obra e Acione Nossa Engenharia
          </h2>
          <p className="text-[15px] text-slate-600 leading-relaxed">
            Configure os parâmetros técnicos do site abaixo. Ao confirmar, geramos o memorial
            resumido de RFx com cronograma físico-financeiro pronto para envio imediato via
            WhatsApp Comercial ou E-mail Corporativo.
          </p>
        </div>

        {/* 2-Column Balanced Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Interactive Engineering Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white border border-slate-200 rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-7"
          >
            <div className="space-y-7">
              {/* 1. Modalidade do Site */}
              <fieldset>
                <legend className="font-display text-sm font-bold text-[#0B192C] mb-3">
                  01. Modalidade do Site
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SITE_MODALITIES.map((option) => {
                    const active = formData.modality === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            modality: option,
                            estimatedHeight:
                              option === 'Torre 40m Completa (4G/5G Rádio + Fibra)'
                                ? '40m (Turnkey 4G/5G)'
                                : prev.estimatedHeight,
                          }));
                          setGeneratedBrief(null);
                        }}
                        className={`text-left px-4 py-3 min-h-[44px] rounded-sm border text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                          active
                            ? 'bg-[#0B192C] border-[#0B192C] text-[#F8FAFC]'
                            : 'bg-[#F8FAFC] border-slate-200 text-[#1E293B] hover:border-slate-400'
                        }`}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span>{option}</span>
                          {active && (
                            <Check className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* 2. Tipo de Estrutura */}
              <fieldset>
                <legend className="font-display text-sm font-bold text-[#0B192C] mb-3">
                  02. Tipo de Estrutura
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {STRUCTURE_TYPES.map((option) => {
                    const active = formData.structureType === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, structureType: option }));
                          setGeneratedBrief(null);
                        }}
                        className={`text-left px-4 py-3 min-h-[44px] rounded-sm border text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                          active
                            ? 'bg-[#0B192C] border-[#0B192C] text-[#F8FAFC]'
                            : 'bg-[#F8FAFC] border-slate-200 text-[#1E293B] hover:border-slate-400'
                        }`}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span>{option}</span>
                          {active && (
                            <Check className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* 3. Altura Estimada & Prazo de Mobilização */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <fieldset>
                  <legend className="font-display text-sm font-bold text-[#0B192C] mb-3">
                    03. Altura Estimada
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    {ESTIMATED_HEIGHTS.map((option) => {
                      const active = formData.estimatedHeight === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, estimatedHeight: option }));
                            setGeneratedBrief(null);
                          }}
                          className={`px-3 py-2.5 min-h-[44px] rounded-sm border text-xs sm:text-[13px] font-medium text-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                            active
                              ? 'bg-[#0B192C] border-[#0B192C] text-[#F8FAFC]'
                              : 'bg-[#F8FAFC] border-slate-200 text-[#1E293B] hover:border-slate-400'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="font-display text-sm font-bold text-[#0B192C] mb-3">
                    04. Prazo de Mobilização
                  </legend>
                  <div className="flex flex-col gap-2">
                    {MOBILIZATION_DEADLINES.map((option) => {
                      const active = formData.mobilizationDeadline === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, mobilizationDeadline: option }));
                            setGeneratedBrief(null);
                          }}
                          className={`px-3.5 py-2.5 min-h-[40px] rounded-sm border text-xs sm:text-[13px] font-medium text-left flex items-center justify-between transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                            active
                              ? 'bg-[#0B192C] border-[#0B192C] text-[#F8FAFC]'
                              : 'bg-[#F8FAFC] border-slate-200 text-[#1E293B] hover:border-slate-400'
                          }`}
                        >
                          <span>{option}</span>
                          {active && (
                            <Check className="w-3.5 h-3.5 text-[#F97316] shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>

              {/* 5. Localização, Empresa e Contato */}
              <div className="pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="rfx-location"
                    className="block font-display text-sm font-bold text-[#0B192C] mb-1.5"
                  >
                    05. Localização do Site (Cidade / Estado) *
                  </label>
                  <input
                    id="rfx-location"
                    type="text"
                    required
                    placeholder="Ex.: Feira de Santana / BA ou Ilhéus / BA"
                    value={formData.location}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, location: e.target.value }));
                      if (errors.location) setErrors((prev) => ({ ...prev, location: undefined }));
                    }}
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={errors.location ? 'rfx-location-error' : undefined}
                    className={`w-full px-3.5 py-3 min-h-[44px] rounded-sm border bg-[#F8FAFC] text-sm text-[#0B192C] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] ${
                      errors.location ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.location && (
                    <p
                      id="rfx-location-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.location}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rfx-company"
                    className="block font-display text-sm font-bold text-[#0B192C] mb-1.5"
                  >
                    Nome da Empresa / Operadora *
                  </label>
                  <input
                    id="rfx-company"
                    type="text"
                    required
                    placeholder="Ex.: TowerCo, Operadora ou Provedor"
                    value={formData.companyName}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, companyName: e.target.value }));
                      if (errors.companyName)
                        setErrors((prev) => ({ ...prev, companyName: undefined }));
                    }}
                    aria-invalid={Boolean(errors.companyName)}
                    aria-describedby={errors.companyName ? 'rfx-company-error' : undefined}
                    className={`w-full px-3.5 py-3 min-h-[44px] rounded-sm border bg-[#F8FAFC] text-sm text-[#0B192C] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] ${
                      errors.companyName ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.companyName && (
                    <p
                      id="rfx-company-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.companyName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rfx-contact"
                    className="block font-display text-sm font-bold text-[#0B192C] mb-1.5"
                  >
                    Contato (WhatsApp ou E-mail) *
                  </label>
                  <input
                    id="rfx-contact"
                    type="text"
                    required
                    placeholder="(73) 99999-9999 ou engenharia@empresa.com.br"
                    value={formData.contact}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, contact: e.target.value }));
                      if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                    }}
                    aria-invalid={Boolean(errors.contact)}
                    aria-describedby={errors.contact ? 'rfx-contact-error' : undefined}
                    className={`w-full px-3.5 py-3 min-h-[44px] rounded-sm border bg-[#F8FAFC] text-sm text-[#0B192C] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] ${
                      errors.contact ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.contact && (
                    <p
                      id="rfx-contact-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.contact}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="rfx-notes"
                    className="block font-display text-sm font-semibold text-[#1E293B] mb-1.5"
                  >
                    Observações Técnicas / ID do Site ou Quantidade de Sites (Opcional)
                  </label>
                  <textarea
                    id="rfx-notes"
                    rows={2}
                    placeholder="Ex.: Lote de 4 sites na região Sul da Bahia, padrão trifásico Coelba, entrega com laudo de aterramento NBR 5419."
                    value={formData.siteNotes}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, siteNotes: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-sm border border-slate-300 bg-[#F8FAFC] text-sm text-[#0B192C] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-slate-500">
                Resposta técnica inicial para Operadoras e TowerCos com emissão de proposta formal
                e cronograma físico-financeiro.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-sm bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B192C]"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Enviar Escopo para Engenharia</span>
              </button>
            </div>
          </form>

          {/* Right Column: Live Technical Summary & Direct Dispatch Panel */}
          <div
            ref={summaryPanelRef}
            className="lg:col-span-5 bg-[#0B192C] text-[#F8FAFC] border border-[#1E293B] rounded-sm p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 pb-5 mb-6 border-b border-white/12">
                <div>
                  <p className="font-mono-tech text-[11px] text-[#F97316] mb-1">
                    {generatedBrief
                      ? `Memorial RFx Gerado · ${generatedBrief.protocol}`
                      : 'Pré-visualização do Memorial Técnico'}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                    {generatedBrief
                      ? 'Escopo Pronto para Envio Imediato'
                      : 'Resumo Técnico da Cotação B2B'}
                  </h3>
                </div>

                {generatedBrief && (
                  <button
                    type="button"
                    onClick={handleResetBrief}
                    className="inline-flex items-center gap-1.5 text-xs text-[#F8FAFC]/75 hover:text-[#F8FAFC] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F97316]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ajustar</span>
                  </button>
                )}
              </div>

              {/* Structured Parameter Table */}
              <dl className="divide-y divide-white/10 text-sm mb-6">
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#F8FAFC]/65 shrink-0">Modalidade</dt>
                  <dd className="font-medium text-right text-[#F8FAFC]">{formData.modality}</dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#F8FAFC]/65 shrink-0">Estrutura</dt>
                  <dd className="font-medium text-right text-[#F8FAFC]">
                    {formData.structureType}
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#F8FAFC]/65 shrink-0">Altura Estimada</dt>
                  <dd className="font-mono-tech font-medium text-right text-[#F8FAFC]">
                    {formData.estimatedHeight}
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#F8FAFC]/65 shrink-0">Mobilização</dt>
                  <dd className="font-medium text-right text-[#F97316]">
                    {formData.mobilizationDeadline}
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#F8FAFC]/65 shrink-0">Localização</dt>
                  <dd className="font-medium text-right text-[#F8FAFC]">
                    {formData.location.trim() || 'A definir no formulário'}
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#F8FAFC]/65 shrink-0">Solicitante</dt>
                  <dd className="font-medium text-right text-[#F8FAFC]">
                    {formData.companyName.trim() || 'A definir no formulário'}
                  </dd>
                </div>
              </dl>

              {/* Auto-Mapped Standards */}
              <div className="pt-4 border-t border-white/12 mb-6">
                <p className="font-mono-tech text-[11px] text-[#F8FAFC]/60 mb-2.5">
                  Normas Técnicas Vinculadas ao Escopo
                </p>
                <ul className="space-y-1.5 text-xs text-[#F8FAFC]/85">
                  {liveNorms.map((norm) => (
                    <li key={norm} className="flex items-center gap-2">
                      <span className="text-[#F97316] font-mono-tech" aria-hidden="true">
                        —
                      </span>
                      <span>{norm}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Escopo & Cronograma Físico-Financeiro Torre 40m 4G/5G */}
              {isTurnkey40m && (
                <div className="pt-4 border-t border-white/12 mb-6 space-y-4">
                  <div>
                    <p className="font-mono-tech text-[11px] text-[#F97316] uppercase tracking-wider mb-2">
                      Escopo Turnkey · Torre 40m (4G/5G Rádio + Fibra)
                    </p>
                    <ul className="space-y-1.5 text-[11px] text-[#F8FAFC]/85 leading-relaxed">
                      {TURNKEY_40M_SCOPE_ITEMS.map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-[#F97316] font-mono-tech shrink-0">0{index + 1}.</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#1E293B]/80 border border-white/10 rounded-sm p-3.5">
                    <div className="flex items-center justify-between mb-2.5">
                      <p className="font-mono-tech text-[11px] font-bold text-[#F8FAFC]">
                        CRONOGRAMA FÍSICO-FINANCEIRO (60 DIAS)
                      </p>
                      <span className="font-mono-tech text-[10px] px-2 py-0.5 bg-[#F97316]/20 text-[#F97316] rounded-sm">
                        100% TURNKEY
                      </span>
                    </div>
                    <div className="space-y-2">
                      {TURNKEY_40M_SCHEDULE.map((m) => (
                        <div
                          key={m.stage}
                          className="text-[11px] border-b border-white/10 pb-1.5 last:border-b-0 last:pb-0"
                        >
                          <div className="flex items-center justify-between font-medium text-[#F8FAFC]">
                            <span>{m.stage}</span>
                            <span className="font-mono-tech text-[#F97316]">
                              {m.period} · {m.weightPercent}%
                            </span>
                          </div>
                          <p className="text-[#F8FAFC]/70 text-[10px] mt-0.5 leading-snug">
                            {m.deliverable}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Formatted Brief Box Once Generated */}
              {generatedBrief && (
                <div className="mb-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A34A]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Resumo Técnico Formatado</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-1.5 text-xs text-[#F8FAFC]/80 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F97316]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#16A34A]" aria-hidden="true" />
                          <span>Resumo copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copiar texto</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="bg-[#1E293B] border border-white/12 rounded-sm p-4 font-mono-tech text-[11px] leading-relaxed text-[#F8FAFC]/90 whitespace-pre-wrap break-words max-h-56 overflow-y-auto">
                    {generatedBrief.text}
                  </pre>
                </div>
              )}
            </div>

            {/* Dispatch Actions */}
            <div className="pt-5 border-t border-white/12">
              {generatedBrief ? (
                <div className="space-y-3">
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[48px] rounded-sm bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8FAFC]"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Enviar via WhatsApp Direto</span>
                  </a>

                  <a
                    href={emailUrl}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[48px] rounded-sm bg-[#1E293B] hover:bg-white/15 border border-white/25 text-[#F8FAFC] font-semibold text-sm whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                  >
                    <Mail className="w-4 h-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                    <span>Enviar por E-mail Corporativo</span>
                  </a>

                  <p className="text-[11px] text-[#F8FAFC]/60 text-center">
                    Canal direto: {COMPANY_INFO.whatsappDisplay} · {COMPANY_INFO.email}
                  </p>
                </div>
              ) : (
                <div className="bg-[#1E293B]/70 border border-white/10 rounded-sm p-4">
                  <p className="text-xs text-[#F8FAFC]/80 leading-relaxed">
                    Preencha a localização, empresa e contato no formulário ao lado e clique em{' '}
                    <strong className="text-white font-semibold">
                      Enviar Escopo para Engenharia
                    </strong>{' '}
                    para liberar os botões de envio direto via WhatsApp Comercial e E-mail
                    Corporativo com o resumo técnico e cronograma preenchidos automaticamente.
                  </p>
                </div>
              )}

              <a
                href="https://maosemobra.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-sm bg-transparent hover:bg-white/10 border border-[#F97316]/60 text-[#F97316] font-semibold text-xs sm:text-sm whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                <span>Cadastrar Equipe no Mãos em Obra</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



