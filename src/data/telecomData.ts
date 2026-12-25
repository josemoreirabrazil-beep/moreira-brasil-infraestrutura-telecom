export const COMPANY_INFO = {
  legalName: 'Moreira Brasil Construções e Serviços Ltda',
  shortBrand: 'MOREIRA BRASIL',
  brandSuffix: 'Infraestrutura & Torres Telecom',
  cnpj: '68.603.032/0001-15',
  baseOperacional: 'Bahia — Atendimento em todo o Nordeste e Brasil',
  email: 'contato@moreirabrasilconstrucoes.com.br',
  whatsappDisplay: '(73) 99859-9213',
  whatsappNumber: '5573998599213',
  whatsappDefaultUrl:
    'https://wa.me/5573998599213?text=Ol%C3%A1%2C%20gostaria%20de%20cotar%20uma%20obra%20de%20infraestrutura%20de%20torre%20de%20telecomunica%C3%A7%C3%B5es.',
  maosEmObraUrl: 'https://maosemobra.com.br',
  maosEmObraDomain: 'maosemobra.com.br',
} as const;

export const HERO_IMAGE = '/src/assets/images/hero_telecom_tower_1797034449010.jpg';

export type SiteModality =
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
  | 'Até 30m'
  | '30m a 60m'
  | 'Acima de 60m'
  | 'Não se aplica';

export type MobilizationDeadline =
  | 'Urgente / Imediato'
  | 'Até 15 dias'
  | '30 dias ou mais';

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
    category: 'Obras Civis · Greenfield & Rooftop',
    title: 'Implantação Civil de Sites (Greenfield e Rooftop)',
    summary:
      'Execução integral da infraestrutura civil para implantação de estações rádio base (ERB) em áreas rurais, rodovias e centros urbanos, com controle tecnológico de concreto e entrega pronta para ativação.',
    deliverables: [
      'Terraplenagem, sondagem SPT e acesso viário técnico',
      'Execução de bases, estacas e blocos de fundação em concreto armado',
      'Muros de fechamento em alvenaria estrutural, gradis, concertina e portões',
      'Drenagem pluvial, pavimentação e camada de brita graduada no pátio do site',
    ],
    standards: 'ABNT NBR 6118 · NR-18 · Controle FCK',
    image: '/src/assets/images/service_civil_greenfield_1797034449944.jpg',
    imageAlt:
      'Base de fundação em concreto armado, pátio em brita, muro e gradil metálico de site Greenfield de telecomunicações',
    linkedModality: 'Greenfield (Solo)',
  },
  {
    id: 'estruturas-metalicas',
    number: '02',
    category: 'Verticalização · Montagem Pesada',
    title: 'Montagem de Estruturas Metálicas e Camuflagem',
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
  if (data.modality === 'Greenfield (Solo)') {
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

  if (data.estimatedHeight === 'Acima de 60m' || data.estimatedHeight === '30m a 60m') {
    norms.add('COMAER (Balizamento Aeronáutico)');
  }
  return Array.from(norms);
}

export function formatTechnicalBrief(data: ScopeFormData, protocolCode: string): string {
  const norms = getApplicableNorms(data).join(' | ');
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

  if (data.siteNotes.trim()) {
    lines.push(`Observações / ID do Site: ${data.siteNotes.trim()}`);
  }

  lines.push('--------------------------------------------------');
  lines.push('Enviado via Portal B2B — Moreira Brasil Construções e Serviços Ltda (CNPJ 68.603.032/0001-15)');

  return lines.join('\n');
}

export function buildWhatsAppDispatchUrl(briefText: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(briefText)}`;
}

export function buildEmailDispatchUrl(data: ScopeFormData, briefText: string, protocolCode: string): string {
  const subject = `[RFx B2B ${protocolCode}] ${data.modality} — ${data.location.trim()} (${data.companyName.trim()})`;
  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefText)}`;
}
