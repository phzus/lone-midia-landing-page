import { TrendingUp } from "lucide-react";
import { CASOS } from "@/lib/content";

type Caso = (typeof CASOS)[number];

/** Duas barras horizontais, antes e depois, na proporção real dos números do caso. */
function Barras({ caso }: { caso: Caso }) {
  const linhas = [
    { rotulo: caso.rotuloAntes, valor: caso.valorAntes, largura: (caso.antes / caso.depois) * 100, cor: "bg-white/25" },
    { rotulo: caso.rotuloDepois, valor: caso.valorDepois, largura: 100, cor: "bg-brand" },
  ];
  return (
    <div className="mt-4 space-y-2" aria-hidden="true">
      {linhas.map((l) => (
        <div key={l.rotulo} className="flex items-center gap-3 text-xs">
          <span className="w-24 shrink-0 text-ink-mute">{l.rotulo}</span>
          <span className="h-3 flex-1">
            <span className={`block h-3 rounded-full ${l.cor}`} style={{ width: `${l.largura}%` }} />
          </span>
          <span className="w-16 shrink-0 text-right font-semibold text-white tabular-nums">{l.valor}</span>
        </div>
      ))}
    </div>
  );
}

/** Casos com número, logo acima dos vídeos (12 de 13 agências pesquisadas mostram caso real). */
export function CasosReais() {
  return (
    <ul className="grid gap-4 md:grid-cols-2" aria-label="Resultados de clientes">
      {CASOS.map((c) => (
        <li key={c.cliente} className="rounded-2xl border border-brand/40 bg-night/70 p-5 sm:p-6">
          <p className="flex items-start gap-2 text-sm text-ink-soft">
            <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-[#4ade80]" aria-hidden="true" />
            <span>
              <span className="font-semibold text-white">{c.cliente}</span>
              {c.ramo && <span className="text-ink-mute"> · {c.ramo}</span>}
            </span>
          </p>
          <p className="display mt-3 text-[clamp(1.6rem,3vw,2.1rem)] font-semibold leading-tight text-white">{c.destaque}</p>
          <p className="text-sm text-ink-soft">{c.legenda}</p>
          <Barras caso={c} />
          <p className="mt-4 text-xs text-ink-mute">Depoimento do {c.depoimento} nos vídeos abaixo.</p>
        </li>
      ))}
    </ul>
  );
}
