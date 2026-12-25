export const COMPANY_INFO = {
  legalName: 'Moreira Brasil Construções e Serviços Ltda',
  shortBrand: 'MOREIRA BRASIL',
  brandSuffix: 'Infraestrutura & Torres Telecom',
  cnpj: '68.603.032/0001-15',
  address: 'Av. Tancredo Neves, 2539, Edif. CEO Salvador Shopping, Torre Londres, Sala 2609, Salvador - BA',
  baseOperacional: 'Bahia — Atendimento em todo o Nordeste e Brasil',
  email: 'contato@moreirabrasilconstrucoes.com.br',
  whatsappDisplay: '(73) 99859-9213',
  whatsappNumber: '5573998599213',
  whatsappDefaultUrl:
    'https://api.whatsapp.com/send?phone=5573998599213',
} as const;

export const HERO_IMAGE = '/src/assets/images/hero_telecom_tower_1797034449010.jpg';

export type SiteModality =
  | 'Torre 40m Completa (4G/5G Rádio + Fibra)'
  | 'Greenfield (Solo)'
  | 'Rooftop (Topo de Prédio)'
  | 'Manutenção Preventiva (O&M)'
  | 'Adequação Elétrica / Aterramento';

export type StructureType =
  | 'Torre Autoportante'
  | 'Torre Estaiada'
  | 'Poste Metálico / Monopole'
  | 'Site Compartilhado (Colocation)';

export type EstimatedHeight =
  | '40m (Turnkey 4G/5G)'
  | 'Até 30m'
  | '30m a 60m'
  | 'Acima de 60m'
  | 'Não se aplica';

export type MobilizationDeadline =
  | 'Urgente / Imediato'
  | 'Até 15 dias'
  | '30 dias ou mais';

export interface PhysicalFinancialMilestone {
  stage: string;
  period: string;
  deliverable: string;
  weightPercent: number;
}

export const TURNKEY_40M_SCHEDULE: PhysicalFinancialMilestone[] = [
  {
    stage: 'Etapa 01 · Civil & Fundações',
    period: 'Dias 01 a 12',
    deliverable: 'Sondagem SPT, terraplenagem, blocos de fundação em concreto armado (FCK 30 MPa), muro/gradil e brita.',
    weightPercent: 25,
  },
  {
    stage: 'Etapa 02 · Estrutura 40m',
    period: 'Dias 13 a 28',
    deliverable: 'Montagem da torre autoportante 40m galvanizada a fogo, torqueamento calibrado e esteiramento vertical/horizontal.',
    weightPercent: 25,
  },
  {
    stage: 'Etapa 03 · Energia & SPDA',
    period: 'Dias 29 a 40',
    deliverable: 'Padrão trifásico Coelba/Neoenergia, QGBT, malha de aterramento profundo e SPDA (NBR 5419) com laudo ôhmico.',
    weightPercent: 20,
  },
  {
    stage: 'Etapa 04 · Rádio 4G/5G & Fibra',
    period: 'Dias 41 a 52',
    deliverable: 'Suportes para antenas setoriais 4G/5G e enlace de rádio MW + dutos PEAD subterrâneos, caixa de emenda e DIO.',
    weightPercent: 20,
  },
  {
    stage: 'Etapa 05 · Balizamento & ATP',
    period: 'Dias 53 a 60',
    deliverable: 'Pintura aeronáutica, balizamento noturno COMAER, testes de aceitação (ATP), As-Built e entrega Turnkey.',
    weightPercent: 10,
  },
];

export const TURNKEY_40M_SCOPE_ITEMS: string[] = [
  'Infraestrutura Passiva Completa: Base civil em concreto armado, fechamento perimetral, portão técnico e pátio britado.',
  'Verticalização 40m: Torre autoportante treliçada galvanizada a fogo (ABNT NBR 8800) com suportes para 4G/5G e enlace de rádio.',
  'Transmissão Rádio + Preparação Fibra Óptica: Esteiramento dedicado para cabos RF/Rádio MW + banco de dutos PEAD e caixas de passagem ópticas.',
  'Energia & Proteção: Padrão de entrada concessionária, quadro QGBT, DPS, malha de aterramento e SPDA certificado (NBR 5419).',
  'Conformidade Aeronáutica: Pintura diurna laranja/branco e sistema de balizamento noturno homologado COMAER/ANATEL.',
];

export interface ServiceItem {
  id: string;
  anchorId?: string;
  number: string;
  category: string;
  title: string;
  summary: string;
  deliverables: string[];
  standards: string;
  image: string;
  imageAlt: string;
  linkedModality: SiteModality;
}

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'civil-greenfield-rooftop',
    number: '01',
    category: 'Turnkey 40m · Civil & Greenfield',
    title: 'Implantação Completa de Torre 40m (4G/5G Rádio + Fibra)',
    summary:
      'Execução integral Turnkey de estações rádio base (ERB) de 40 metros com infraestrutura passiva, enlace de rádio, dutos para fibra óptica, energia e entrega pronta para ativação em 60 dias.',
    deliverables: [
      'Terraplenagem, sondagem SPT e blocos de fundação em concreto armado (FCK 30 MPa)',
      'Montagem de torre autoportante 40m com suportes para setoriais 4G/5G e enlace de rádio',
      'Infraestrutura óptica completa: banco de dutos PEAD, caixas de passagem e preparação DIO',
      'Muros de fechamento, gradis, drenagem pluvial e camada de brita graduada no pátio',
    ],
    standards: 'ABNT NBR 6118 · NBR 8800 · NR-18 · Turnkey 60 Dias',
    image: '/src/assets/images/service_civil_greenfield_1797034449944.jpg',
    imageAlt:
      'Base de fundação em concreto armado, pátio em brita, muro e gradil metálico de site Greenfield de telecomunicações',
    linkedModality: 'Torre 40m Completa (4G/5G Rádio + Fibra)',
  },
  {
    id: 'estruturas-metalicas',
    number: '02',
    category: 'Verticalização · Montagem Pesada',
    title: 'Montagem de Estruturas Metálicas e Rooftop',
    summary:
      'Içamento, montagem, torqueamento calibrado e adequação estrutural de suportes verticais 4G/5G com equipes certificadas em altura e rastreabilidade de torque por seção.',
    deliverables: [
      'Montagem de torres autoportantes treliçadas e torres estaiadas',
      'Instalação de postes metálicos, monopoles e soluções de camuflagem urbana',
      'Implantação de estruturas Rooftop em topos de edifícios com reforço estrutural',
      'Suportes de antenas, esteiramento vertical/horizontal e adequação para Colocation',
    ],
    standards: 'NR-35 · Torqueamento Calibrado · ABNT NBR 8800',
    image: '/src/assets/images/service_tower_erection_1797034449817.jpg',
    imageAlt:
      'Estrutura metálica galvanizada de torre autoportante e poste Rooftop com antenas 5G e reforço estrutural',
    linkedModality: 'Rooftop (Topo de Prédio)',
  },
  {
    id: 'eletrica-spda',
    anchorId: 'engenharia-eletrica',
    number: '03',
    category: 'Energia · Aterramento & Proteção',
    title: 'Infraestrutura Elétrica, Aterramento e SPDA',
    summary:
      'Implantação e homologação de entrada de energia junto às concessionárias regionais, quadros de distribuição e malhas de aterramento de baixa impedância para proteção crítica de ativos de telecom.',
    deliverables: [
      'Padrão de entrada de energia junto à concessionária (Coelba / Neoenergia)',
      'Montagem de quadros de distribuição (QGBT), DPS e infraestrutura de bancos de baterias',
      'Malha de aterramento profundo, caixas de inspeção e barramentos de equipotencialização',
      'Sistema de proteção contra descargas atmosféricas (para-raios / SPDA) com laudo ôhmico',
    ],
    standards: 'NR-10 · ABNT NBR 5419 (SPDA) · NBR 5410',
    image: '/src/assets/images/service_electrical_spda_1797034450993.jpg',
    imageAlt:
      'Quadro QGBT industrial, eletrodutos galvanizados e barramento de cobre para aterramento e SPDA em site de telecom',
    linkedModality: 'Adequação Elétrica / Aterramento',
  },
  {
    id: 'om-manutencao',
    anchorId: 'operacao-manutencao',
    number: '04',
    category: 'Disponibilidade · O&M Preventiva e Corretiva',
    title: 'Operação e Manutenção Preventiva/Corretiva (O&M)',
    summary:
      'Manutenção contínua de parques de torres para Operadoras e TowerCos, preservando a integridade estrutural, a conformidade aeronáutica e a disponibilidade térmica e elétrica dos gabinetes.',
    deliverables: [
      'Roçagem, capina química/mecânica, controle de vegetação e limpeza geral de sites',
      'Pintura de sinalização aeronáutica (faixas laranja e branco) e proteção anticorrosiva',
      'Troca e comissionamento de balizamento noturno (luzes de topo, fotocélula e painel)',
      'Reaperto estrutural, inspeção de verticalidade e climatização de gabinetes/contêineres',
    ],
    standards: 'COMAER / ANATEL · NR-35 · SLA B2B',
    image: '/src/assets/images/service_om_maintenance_1797034451479.jpg',
    imageAlt:
      'Técnicos certificados em altura executando inspeção e manutenção preventiva em torre metálica de telecomunicações',
    linkedModality: 'Manutenção Preventiva (O&M)',
  },
];

export interface ComplianceNorm {
  code: string;
  area: string;
  title: string;
  description: string;
}

export const COMPLIANCE_NORMS: ComplianceNorm[] = [
  {
    code: 'NR-10',
    area: 'Segurança Elétrica',
    title: 'Segurança em Instalações e Serviços em Eletricidade',
    description:
      'Equipes habilitadas com treinamentos válidos, bloqueio e etiquetagem (LOTO), ferramental isolado e execução segura em padrões Coelba/Neoenergia e quadros QGBT.',
  },
  {
    code: 'NR-35',
    area: 'Trabalho em Altura',
    title: 'Trabalho em Altura e Resgate Técnico',
    description:
      'Técnicos certificados para escalada acima de 60 metros, sistemas antiqueda com duplo talabarte, linha de vida inspecionada e Análise Preliminar de Risco (APR) diária.',
  },
  {
    code: 'NR-18',
    area: 'Obras Civis',
    title: 'Condições de Segurança na Indústria da Construção',
    description:
      'Canteiros organizados para escavações de fundações profundas, concretagem de blocos, sinalização de perímetro e gestão de resíduos conforme exigências de grandes TowerCos.',
  },
  {
    code: 'NBR 5419',
    area: 'Proteção SPDA',
    title: 'Proteção contra Descargas Atmosféricas (SPDA)',
    description:
      'Dimensionamento e execução de captores, descidas, anéis de equipotencialização e malha de aterramento com medição de continuidade e resistência ôhmica documentada.',
  },
  {
    code: 'ANATEL / COMAER',
    area: 'Balizamento Aéreo',
    title: 'Sinalização Diurna e Balizamento Noturno',
    description:
      'Pintura aeronáutica nas cores regulamentares (laranja internacional e branco) e instalação/manutenção de luminárias de topo de média e baixa intensidade conforme normas aeronáuticas.',
  },
];

export const SITE_MODALITIES: SiteModality[] = [
  'Torre 40m Completa (4G/5G Rádio + Fibra)',
  'Greenfield (Solo)',
  'Rooftop (Topo de Prédio)',
  'Manutenção Preventiva (O&M)',
  'Adequação Elétrica / Aterramento',
];

export const STRUCTURE_TYPES: StructureType[] = [
  'Torre Autoportante',
  'Torre Estaiada',
  'Poste Metálico / Monopole',
  'Site Compartilhado (Colocation)',
];

export const ESTIMATED_HEIGHTS: EstimatedHeight[] = [
  '40m (Turnkey 4G/5G)',
  'Até 30m',
  '30m a 60m',
  'Acima de 60m',
  'Não se aplica',
];

export const MOBILIZATION_DEADLINES: MobilizationDeadline[] = [
  'Urgente / Imediato',
  'Até 15 dias',
  '30 dias ou mais',
];

export interface ScopeFormData {
  modality: SiteModality;
  structureType: StructureType;
  estimatedHeight: EstimatedHeight;
  location: string;
  mobilizationDeadline: MobilizationDeadline;
  companyName: string;
  contact: string;
  siteNotes: string;
}

export function getApplicableNorms(data: ScopeFormData): string[] {
  const norms = new Set<string>();
  if (data.modality === 'Torre 40m Completa (4G/5G Rádio + Fibra)') {
    norms.add('ABNT NBR 6118 & NBR 8800 (Civil & Torre 40m)');
    norms.add('NR-18 & NR-35 (Obra Civil & Montagem em Altura)');
    norms.add('NR-10 & NBR 5419 (Energia, Aterramento & SPDA)');
    norms.add('ANATEL / COMAER (Enlace Rádio, Fibra & Balizamento)');
  } else if (data.modality === 'Greenfield (Solo)') {
    norms.add('NR-18 (Obra Civil / Fundações)');
    norms.add('NR-35 (Montagem em Altura)');
    norms.add('NBR 5419 (Aterramento / SPDA)');
  } else if (data.modality === 'Rooftop (Topo de Prédio)') {
    norms.add('NR-35 (Trabalho em Altura)');
    norms.add('NR-18 (Reforço Estrutural Civil)');
    norms.add('NBR 5419 (Equipotencialização / SPDA)');
  } else if (data.modality === 'Manutenção Preventiva (O&M)') {
    norms.add('NR-35 (Escalada e Reaperto)');
    norms.add('ANATEL / COMAER (Pintura & Balizamento)');
    norms.add('NR-10 (Inspeção Elétrica / Gabinetes)');
  } else {
    norms.add('NR-10 (Instalações Elétricas)');
    norms.add('NBR 5419 (SPDA e Malha Profunda)');
    norms.add('Padrão Concessionária (Coelba / Neoenergia)');
  }

  if (
    data.estimatedHeight === 'Acima de 60m' ||
    data.estimatedHeight === '30m a 60m' ||
    data.estimatedHeight === '40m (Turnkey 4G/5G)'
  ) {
    norms.add('COMAER (Balizamento Aeronáutico)');
  }
  return Array.from(norms);
}

export function formatTechnicalBrief(data: ScopeFormData, protocolCode: string): string {
  const norms = getApplicableNorms(data).join(' | ');
  const isTurnkey40m =
    data.modality === 'Torre 40m Completa (4G/5G Rádio + Fibra)' ||
    data.estimatedHeight === '40m (Turnkey 4G/5G)';

  const lines = [
    'SOLICITAÇÃO DE PROPOSTA TÉCNICA (RFx / B2B) — MOREIRA BRASIL',
    `Protocolo: ${protocolCode}`,
    '--------------------------------------------------',
    `Empresa / Operadora: ${data.companyName.trim()}`,
    `Contato: ${data.contact.trim()}`,
    `Localização do Site: ${data.location.trim()}`,
    '--------------------------------------------------',
    `Modalidade do Site: ${data.modality}`,
    `Tipo de Estrutura: ${data.structureType}`,
    `Altura Estimada: ${data.estimatedHeight}`,
    `Prazo de Mobilização: ${data.mobilizationDeadline}`,
    `Normas Aplicáveis: ${norms}`,
  ];

  if (isTurnkey40m) {
    lines.push('--------------------------------------------------');
    lines.push('ESCOPO TÉCNICO TURNKEY 40M (4G/5G RÁDIO + FIBRA):');
    TURNKEY_40M_SCOPE_ITEMS.forEach((item, idx) => {
      lines.push(`${idx + 1}. ${item}`);
    });
    lines.push('--------------------------------------------------');
    lines.push('CRONOGRAMA FÍSICO-FINANCEIRO PADRÃO (60 DIAS):');
    TURNKEY_40M_SCHEDULE.forEach((m) => {
      lines.push(`• ${m.stage} (${m.period}) — ${m.weightPercent}%: ${m.deliverable}`);
    });
  }

  if (data.siteNotes.trim()) {
    lines.push('--------------------------------------------------');
    lines.push(`Observações / ID do Site: ${data.siteNotes.trim()}`);
  }

  lines.push('--------------------------------------------------');
  lines.push('Enviado via Portal B2B — Moreira Brasil Construções e Serviços Ltda (CNPJ 68.603.032/0001-15)');

  return lines.join('\n');
}

export function buildWhatsAppDispatchUrl(briefText: string): string {
  const cleanPhone = '5573998599213';
  const safeText = briefText.length > 1500 ? briefText.slice(0, 1500) + '\n...(resumo completo via e-mail)' : briefText;
  const base = 'https://' + 'api.' + 'whatsapp.com' + '/send?phone=';
  return base + cleanPhone + '&text=' + encodeURIComponent(safeText);
}

export function buildEmailDispatchUrl(data: ScopeFormData, briefText: string, protocolCode: string): string {
  const subject = `[RFx B2B ${protocolCode}] ${data.modality} — ${data.location.trim()} (${data.companyName.trim()})`;
  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefText)}`;
}

