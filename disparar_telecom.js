import fs from 'fs';
import path from 'path';

// Carrega variaveis do .env ou .env.local se existirem
for (const envFile of ['.env', '.env.local']) {
  if (fs.existsSync(envFile)) {
    const lines = fs.readFileSync(envFile, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match && !process.env[match[1]]) {
        process.env[match[1]] = (match[2] || '').replace(/^['"]|['"]$/g, '');
      }
    }
  }
}

const RESEND_API_KEY = process.env.RESEND_API_KEY;
if (!RESEND_API_KEY) {
  console.error('[ERRO] Variavel RESEND_API_KEY nao encontrada no .env ou .env.local');
  process.exit(1);
}

const CSV_FILE = 'leads_telecom.csv';
const SENT_LOG = 'enviados_telecom.txt';

const sentEmails = new Set(
  fs.existsSync(SENT_LOG)
    ? fs.readFileSync(SENT_LOG, 'utf8').split(/\r?\n/).map((e) => e.trim().toLowerCase()).filter(Boolean)
    : []
);

const rows = fs.readFileSync(CSV_FILE, 'utf8')
  .split(/\r?\n/)
  .slice(1)
  .map((line) => line.split(','))
  .filter((cols) => cols.length >= 2 && cols[1].includes('@'));

const pending = rows.filter(([, email]) => !sentEmails.has(email.trim().toLowerCase()));
console.log(`Novos leads telecom ineditos para disparo: ${pending.length}`);

async function sendInvite(empresa, email, categoria) {
  const html = `
    <div style="font-family: Arial, sans-serif; color: #0B192C; max-width: 620px; line-height: 1.6;">
      <h2 style="color: #0B192C; border-bottom: 2px solid #F97316; padding-bottom: 8px;">
        Infraestrutura Telecom &amp; Implantação Turnkey (4G/5G Rádio + Fibra)
      </h2>
      <p>Prezados da equipe de Engenharia / Suprimentos da <strong>${empresa}</strong>,</p>
      <p>
        Apresentamos a <strong><div style="margin:16px 0;padding:12px 14px;background:#f0fdf4;border-left:4px solid #16a34a;color:#14532d;font-size:13px;"><strong>Conformidade Trabalhista &amp; SST:</strong> Todas as nossas obras são executadas com <strong>equipe própria 100% registrada no eSocial (CLT)</strong>, com dossiê completo de NR-10, NR-18, NR-35 e ASOs prontos para auditoria e acesso imediato aos sites.</div>
Moreira Brazil Construções</strong> (Moreira Brasil Construções e Serviços Ltda), 
        especializada em engenharia de infraestrutura de telecomunicações com mobilização rápida na Bahia, Nordeste e em todo o Brasil:
      </p>
      <ul>
        <li><strong>Torre 40m Completa (Turnkey 4G/5G Rádio + Fibra):</strong> Fundação, montagem metálica, elétrica, SPDA NBR 5419 e entrega comissionada em até 60 dias.</li>
        <li><strong>Obras Civis Greenfield &amp; Rooftop:</strong> Bases de concreto, cercamento, acesso e reforço estrutural.</li>
        <li><strong>Manutenção Preventiva &amp; Corretiva (O&amp;M):</strong> Equipes certificadas NR-10 e NR-35.</li>
      </ul>
      <p>
        Estruturamos um <strong>Simulador de Escopo Técnico RFx</strong> para gerar memorial descritivo e cronograma físico-financeiro imediato:
      </p>
      <p style="margin: 24px 0;">
        <a href="https://moreirabrasilsrvicos.com.br" 
           style="background-color: #F97316; color: #FFFFFF; padding: 12px 22px; text-decoration: none; font-weight: bold; border-radius: 4px;">
          Solicitar Cotação B2B / Simular Escopo RFx
        </a>
      </p>
      <hr style="border: none; border-top: 1px solid #E2E8F0; margin: 24px 0;" />
      <p style="font-size: 12px; color: #475569;">
        <strong><div style="margin:16px 0;padding:12px 14px;background:#f0fdf4;border-left:4px solid #16a34a;color:#14532d;font-size:13px;"><strong>Conformidade Trabalhista &amp; SST:</strong> Todas as nossas obras são executadas com <strong>equipe própria 100% registrada no eSocial (CLT)</strong>, com dossiê completo de NR-10, NR-18, NR-35 e ASOs prontos para auditoria e acesso imediato aos sites.</div>
Moreira Brazil Construções</strong> — Moreira Brasil Construções e Serviços Ltda<br/>
        CNPJ: 68.603.032/0001-15<br/>
        Endereço Comercial: Av. Tancredo Neves, 2539, Edif. CEO Salvador Shopping, Torre Londres, Sala 2609, Caminho das Árvores, Salvador - BA, CEP 41820-021<br/>
        Contato: contato@moreirabrasilservicos.com.br | Portal: https://moreirabrasilsrvicos.com.br
      </p>
    </div>
  `;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Moreira Brasil Infraestrutura <contato@moreirabrasilservicos.com.br>',
      to: [email.trim()],
      reply_to: 'josemoreirabrazil@gmail.com',
      subject: `Homologação & Cotação RFx — Infraestrutura Telecom / Torre 40m (${empresa})`,
      html,
    }),
  });

  if (response.ok) {
    fs.appendFileSync(SENT_LOG, `${email.trim().toLowerCase()}\n`, 'utf8');
    const resJson = await response.json(); console.log(`[ENVIADO] ${empresa} (${email.trim()}) -> ID: ${resJson.id}`);
  } else {
    const errText = await response.text();
    console.error(`[FALHA] ${empresa} (${email.trim()}) -> ${errText}`);
  }
}

for (const [empresa, email, categoria] of pending) {
  await sendInvite(empresa, email, categoria);
  await new Promise((r) => setTimeout(r, 600));
}

console.log('Processo de disparo telecom concluido.');








