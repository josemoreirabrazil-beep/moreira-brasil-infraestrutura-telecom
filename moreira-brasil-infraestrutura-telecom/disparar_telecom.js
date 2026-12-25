import fs from 'fs';
import { Resend } from 'resend';
import dotenv from 'dotenv';

dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);
const csvData = fs.readFileSync('leads_telecom.csv', 'utf8').trim().split('\n').slice(1);
const logFile = 'enviados_telecom_log.txt';

if (!fs.existsSync(logFile)) fs.writeFileSync(logFile, '', 'utf8');
const enviados = fs.readFileSync(logFile, 'utf8').split('\n').map(e => e.trim());

async function dispararConvites() {
  console.log(`Iniciando envio de convites corporativos (${csvData.length} empresas)...\n`);

  for (const linha of csvData) {
    if (!linha.trim()) continue;
    const [nome, email] = linha.split(',').map(item => item.trim());

    if (enviados.includes(email)) {
      console.log(`[PULADO] Já enviado para: ${nome} (${email})`);
      continue;
    }

    const htmlConvite = `
      <div style="font-family: Arial, Helvetica, sans-serif; color: #1f2937; max-width: 640px; margin: 0 auto; line-height: 1.6; border: 1px solid #e5e7eb; border-radius: 8px; padding: 28px;">
        <h2 style="color: #0f172a; margin-top: 0;">Convite Corporativo: Parceria Estratégica em Infraestrutura e Implantação de Torres Telecom</h2>
        
        <p>Prezados Diretores e Equipe de Engenharia / Expansão da <strong>${nome}</strong>,</p>
        
        <p>A <strong>Moreira Brasil Construções e Serviços Ltda</strong> convida sua organização a integrar nosso ecossistema corporativo de parceiros homologados para <strong>construção civil, engenharia de sites e implantação de infraestrutura de telecomunicações</strong> no Brasil.</p>
        
        <p>Com foco em agilidade operacional, rigor técnico e previsibilidade financeira, oferecemos soluções completas para expansão de redes e sites:</p>
        
        <ul style="background-color: #f8fafc; padding: 16px 24px; border-radius: 6px; border-left: 4px solid #0284c7;">
          <li><strong>Implantação de Torres e Sites Telecom:</strong> Terraplanagem, fundações especiais, bases de concreto armado, cercamento e infraestrutura civil completa (Greenfield & Rooftop).</li>
          <li><strong>Tecnologia e Gestão de Canteiro:</strong> Monitoramento físico-financeiro em tempo real, compliance documental e cumprimento rigoroso de cronogramas de ativação.</li>
          <li><strong>Infraestrutura para Redes Ópticas e Energia:</strong> Dutos subterrâneos, abrigos técnicos, aterramento e adequação predial para data centers e estações rádio-base (5G / D2C).</li>
        </ul>

        <p>Gostaria de convidar sua equipe de suprimentos e engenharia a conhecer nossa estrutura e cadastrar a <strong>${nome}</strong> em nosso portal para futuras demandas de implantação e parcerias estratégicas.</p>

        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
        
        <p style="font-size: 13px; color: #4b5563; margin-bottom: 4px;"><strong>Moreira Brasil Construções e Serviços Ltda</strong></p>
        <p style="font-size: 12px; color: #6b7280; margin: 2px 0;">CNPJ: 68.603.032/0001-15</p>
        <p style="font-size: 12px; color: #6b7280; margin: 2px 0;">Endereço Comercial: Av. Tancredo Neves, 2539, Edif. CEO Salvador Shopping, Torre Londres, Sala 2609, Caminho das Árvores, Salvador - BA, CEP 41820-021</p>
        <p style="font-size: 12px; color: #6b7280; margin: 2px 0;">Contato: contato@moreirabrasilservicos.com.br | WhatsApp: +55 (73) 99859-9213</p>
      </div>
    `;

    try {
      const data = await resend.emails.send({
        from: 'Moreira Brasil Infraestrutura <contato@moreirabrasilservicos.com.br>',
        to: [email],
        subject: `Convite Corporativo: Tecnologias de Construção e Implantação de Infraestrutura Telecom — ${nome}`,
        html: htmlConvite,
      });

      if (data.error) {
        console.error(`[ERRO] ${nome} (${email}):`, data.error.message);
      } else {
        console.log(`[ENVIADO] ${nome} (${email}) -> ID: ${data.data.id}`);
        fs.appendFileSync(logFile, `${email}\n`, 'utf8');
      }
    } catch (err) {
      console.error(`[FALHA] ${nome} (${email}):`, err.message);
    }

    // Intervalo de 1.5 segundo entre envios para evitar bloqueio de limite por segundo (rate limit)
    await new Promise(resolve => setTimeout(resolve, 1500));
  }

  console.log('\nProcesso de disparo concluído!');
}

dispararConvites();
