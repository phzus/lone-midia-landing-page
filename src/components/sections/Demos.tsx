import { Check } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { CONVERSA_EXEMPLO, JORNADA_LEAD, RELATORIO_EXEMPLO, type Demo } from "@/lib/content";

// Cada frente mostrada funcionando, no lugar de foto. Dados fictícios, sempre rotulados.

function Cartao({ titulo, rotulo, children }: { titulo: string; rotulo: string; children: React.ReactNode }) {
  return (
    <figure className="rounded-2xl bg-white p-5 text-night shadow-[0_24px_48px_-20px_rgba(0,0,0,0.7)] sm:p-6">
      <div className="flex items-center justify-between gap-4 border-b border-[#e3e8f5] pb-4">
        <p className="font-display text-xl font-bold uppercase">{titulo}</p>
        <span className="shrink-0 rounded bg-[#eaf0ff] px-2.5 py-1 text-xs font-semibold text-brand">
          {rotulo}
        </span>
      </div>
      {children}
    </figure>
  );
}

function Relatorio() {
  const total = RELATORIO_EXEMPLO.reduce((s, r) => s + r.leads, 0);
  return (
    <Cartao titulo="Relatório da semana" rotulo="Exemplo">
      <table className="mt-4 w-full text-left text-sm">
        <thead className="text-xs uppercase tracking-[0.06em] text-[#5a6380]">
          <tr>
            <th className="pb-2 font-semibold">Campanha</th>
            <th className="pb-2 text-right font-semibold">Leads</th>
            <th className="pb-2 text-right font-semibold">Custo por lead</th>
          </tr>
        </thead>
        <tbody className="tabular-nums">
          {RELATORIO_EXEMPLO.map((r) => (
            <tr key={r.campanha} className="border-t border-[#eef1f8]">
              <td className="py-2.5 font-medium">{r.campanha}</td>
              <td className="py-2.5 text-right">{r.leads}</td>
              <td className="py-2.5 text-right">{r.custo}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-white">
        {total} leads na semana, com a origem de cada um no CRM
      </p>
    </Cartao>
  );
}

function Calendario() {
  // Outubro/2026 começa numa quinta. Posts em segunda, quarta e sexta; 12/10 é Dia das Crianças.
  const vazios = 3;
  const dias = Array.from({ length: 31 }, (_, i) => i + 1);
  const post = (d: number) => [0, 2, 4].includes((d + vazios - 1) % 7);
  return (
    <Cartao titulo="Outubro" rotulo="Exemplo">
      <div className="mt-4 grid grid-cols-7 gap-1.5 text-center text-xs">
        {["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => (
          <span key={i} className="pb-1 font-semibold text-[#5a6380]">
            {d}
          </span>
        ))}
        {Array.from({ length: vazios }, (_, i) => (
          <span key={`v${i}`} />
        ))}
        {dias.map((d) => (
          <span
            key={d}
            className={`grid aspect-square place-items-center rounded-md font-semibold tabular-nums ${
              d === 12
                ? "bg-night text-white"
                : post(d)
                  ? "bg-brand text-white"
                  : "bg-[#f1f4fb] text-[#5a6380]"
            }`}
          >
            {d}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#3d4560]">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-brand" /> Post no feed
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-night" /> 12/10 · Dia das Crianças na pauta
        </span>
      </div>
    </Cartao>
  );
}

function Conversa() {
  return (
    <Cartao titulo="Atendimento no WhatsApp" rotulo="Exemplo de script">
      <div className="mt-4 space-y-2.5 rounded-xl bg-[#eef2f7] p-3">
        {CONVERSA_EXEMPLO.map((m, i) => (
          <p
            key={i}
            className={`max-w-[85%] rounded-xl px-3.5 py-2 text-sm leading-snug ${
              m.de === "loja"
                ? "ml-auto rounded-br-sm bg-brand text-white"
                : "rounded-bl-sm bg-white text-night"
            }`}
          >
            {m.texto}
          </p>
        ))}
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs font-medium text-[#3d4560]">
        <WhatsAppIcon className="h-4 w-4 text-[#1a9e55]" />
        Pergunta antes do preço: o cliente recebe a opção certa, não a tabela.
      </p>
    </Cartao>
  );
}

function Jornada() {
  return (
    <Cartao titulo="Lead #1284 · Carla Mendes" rotulo="Exemplo">
      <ol className="mt-5">
        {JORNADA_LEAD.map((e, i) => {
          const venda = "venda" in e && e.venda;
          return (
            <li key={e.evento} className="relative flex gap-4 pb-4 last:pb-0">
              {i < JORNADA_LEAD.length - 1 && (
                <span className="absolute top-7 bottom-0 left-[11px] w-0.5 bg-[#d5dcf5]" aria-hidden="true" />
              )}
              <span
                className={`relative mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${venda ? "bg-brand" : "border-2 border-brand bg-white"}`}
                aria-hidden="true"
              >
                {venda && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3.5} />}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <p className={`font-semibold ${venda ? "text-brand" : "text-night"}`}>{e.evento}</p>
                  <p className="text-xs font-medium tabular-nums text-[#5a6380]">{e.hora}</p>
                </div>
                <p className="text-sm text-[#4a5270]">{e.detalhe}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Cartao>
  );
}

export function DemoSolucao({ demo }: { demo: Demo }) {
  if (demo === "relatorio") return <Relatorio />;
  if (demo === "calendario") return <Calendario />;
  if (demo === "conversa") return <Conversa />;
  return <Jornada />;
}
