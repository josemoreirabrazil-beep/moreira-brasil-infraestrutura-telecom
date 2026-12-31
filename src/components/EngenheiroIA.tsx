import { useState } from 'react';
import { Bot, Send, X } from 'lucide-react';

const KB = [
  { keys: ['40m', 'torre', 'prazo', 'turnkey'], ans: 'Implantamos Torre 40m Turnkey (4G/5G Rádio + Fibra) com fundação, montagem, SPDA NBR 5419 e entrega em até 60 dias.' },
  { keys: ['esocial', 'clt', 'nr', 'seguranca'], ans: 'Equipe própria 100% CLT no eSocial com certificações NR-10, NR-18 e NR-35 prontas para auditoria.' },
  { keys: ['greenfield', 'rooftop', 'civil'], ans: 'Executamos bases Greenfield NBR 6118, cercamento e reforço estrutural Rooftop com mobilização em até 15 dias.' },
  { keys: ['energia', 'coelba', 'spda', 'aterramento'], ans: 'Instalamos padrão trifásico Coelba/Neoenergia, QGBT, DPS e malha de aterramento abaixo de 5 Ohms.' },
];

export function EngenheiroIA() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [msgs, setMsgs] = useState([{ r: 'ai', t: 'Olá! Sou o Engenheiro IA da Moreira Brasil. Pergunte sobre Torre 40m, prazos, normas NBR/NR ou cotações.' }]);

  function ask(e: React.FormEvent) {
    e.preventDefault();
    if (!q.trim()) return;
    const low = q.toLowerCase();
    const hit = KB.find((item) => item.keys.some((k) => low.includes(k)));
    const reply = hit ? hit.ans : 'Atendemos obras Greenfield, Rooftop, Torre 40m 4G/5G e O&M na Bahia e em todo o Brasil (CNPJ 68.603.032/0001-15). Use o Simulador RFx na página ou chame no WhatsApp (73) 99859-9213.';
    setMsgs((prev) => [...prev, { r: 'user', t: q }, { r: 'ai', t: reply }]);
    setQ('');
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button onClick={() => setOpen(true)} className="flex items-center gap-2 bg-[#F97316] text-white px-4 py-3 rounded-full shadow-lg font-semibold text-sm cursor-pointer">
          <Bot className="w-5 h-5" /> Engenheiro IA Telecom
        </button>
      ) : (
        <div className="w-80 sm:w-96 bg-[#0B192C] text-white border border-slate-700 rounded-md shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 bg-[#1E293B] border-b border-slate-700">
            <span className="font-bold text-sm text-[#F97316]">Engenheiro IA · Infra Telecom</span>
            <button onClick={() => setOpen(false)} className="text-slate-300 hover:text-white cursor-pointer"><X className="w-4 h-4" /></button>
          </div>
          <div className="p-3 h-64 overflow-y-auto space-y-2 text-xs">
            {msgs.map((m, i) => (
              <div key={i} className={`p-2.5 rounded ${m.r === 'ai' ? 'bg-[#1E293B] text-slate-100' : 'bg-[#F97316] text-white ml-8'}`}>{m.t}</div>
            ))}
          </div>
          <form onSubmit={ask} className="flex border-t border-slate-700">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ex: Prazo torre 40m ou normas..." className="flex-1 bg-[#0B192C] px-3 py-2.5 text-xs text-white focus:outline-none" />
            <button type="submit" className="bg-[#F97316] px-3 text-white cursor-pointer"><Send className="w-4 h-4" /></button>
          </form>
        </div>
      )}
    </div>
  );
}
