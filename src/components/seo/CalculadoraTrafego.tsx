"use client";

import { useId, useState } from "react";

const BRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const INT = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });
const DEC = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

/** Aceita "1.500,50", "1500.5", "R$ 2.000" e devolve número (ou NaN). */
function numero(texto: string): number {
  const limpo = texto.replace(/[^\d,.-]/g, "");
  if (!limpo) return NaN;
  // Com vírgula, o ponto é milhar ("1.500,50"). Sem vírgula, ponto seguido de grupos de 3
  // dígitos também é milhar ("50.000"); qualquer outro ponto é decimal ("1500.5").
  const normal = limpo.includes(",")
    ? limpo.replace(/\./g, "").replace(",", ".")
    : /^\d{1,3}(\.\d{3})+$/.test(limpo)
      ? limpo.replace(/\./g, "")
      : limpo;
  return Number(normal);
}

type Campo = { id: "meta" | "ticket" | "taxa" | "cpc"; rotulo: string; ajuda: string; prefixo?: string; sufixo?: string };

const CAMPOS: readonly Campo[] = [
  { id: "meta", rotulo: "Meta de faturamento com anúncio, por mês", ajuda: "Só a parte que deve vir de cliente novo trazido pelo anúncio.", prefixo: "R$" },
  { id: "ticket", rotulo: "Ticket médio", ajuda: "Faturamento ÷ número de vendas.", prefixo: "R$" },
  { id: "taxa", rotulo: "Taxa de fechamento", ajuda: "De cada 100 conversas, quantas compram.", sufixo: "%" },
  { id: "cpc", rotulo: "Custo por conversa", ajuda: "Investido ÷ conversas, no gerenciador de anúncios.", prefixo: "R$" },
];

// Valores de EXEMPLO (a tela avisa). Não são média de mercado.
const INICIAL = { meta: "50.000", ticket: "500", taxa: "20", cpc: "15" };

export function CalculadoraTrafego() {
  const base = useId();
  const [v, setV] = useState(INICIAL);

  const meta = numero(v.meta);
  const ticket = numero(v.ticket);
  const taxa = numero(v.taxa) / 100;
  const cpc = numero(v.cpc);
  const valido = meta > 0 && ticket > 0 && taxa > 0 && taxa <= 1 && cpc > 0;

  const vendas = valido ? Math.ceil(meta / ticket) : 0;
  const conversas = valido ? Math.ceil(vendas / taxa) : 0;
  const verbaMes = conversas * (valido ? cpc : 0);
  const verbaDia = verbaMes / 30;
  const porReal = verbaMes > 0 ? meta / verbaMes : 0;
  const custoVenda = vendas > 0 ? verbaMes / vendas : 0;

  return (
    <div className="rounded-2xl bg-white p-6 text-night shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75)] sm:p-8">
      <h2 className="display text-2xl font-semibold">
        Calcule a sua <span className="enfase text-brand">verba</span>
      </h2>
      <p className="mt-1 text-sm text-[#4a5270]">Os valores abaixo são um exemplo. Troque pelos seus números.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {CAMPOS.map((c) => {
          const id = `${base}-${c.id}`;
          return (
            <div key={c.id}>
              <label htmlFor={id} className="block text-sm font-semibold text-night">
                {c.rotulo}
              </label>
              <div className="mt-1.5 flex min-h-14 items-center rounded-md border border-[#D3D9E6] bg-white px-4 focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/25">
                {c.prefixo && <span className="mr-2 text-[#4a5270]">{c.prefixo}</span>}
                <input
                  id={id}
                  inputMode="decimal"
                  autoComplete="off"
                  value={v[c.id]}
                  onChange={(e) => setV((s) => ({ ...s, [c.id]: e.target.value }))}
                  aria-describedby={`${id}-ajuda`}
                  className="w-full min-w-0 bg-transparent text-lg text-night outline-none"
                />
                {c.sufixo && <span className="ml-2 text-[#4a5270]">{c.sufixo}</span>}
              </div>
              <p id={`${id}-ajuda`} className="mt-1 text-xs text-[#5a6280]">{c.ajuda}</p>
            </div>
          );
        })}
      </div>

      <div aria-live="polite" className="mt-6 rounded-xl bg-[#eef2ff] p-5">
        {valido ? (
          <>
            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#4a5270]">Verba por mês</dt>
                <dd className="display mt-1 text-[1.9rem] font-bold leading-none text-brand">{BRL.format(verbaMes)}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#4a5270]">Verba por dia</dt>
                <dd className="display mt-1 text-[1.9rem] font-bold leading-none text-brand">{BRL.format(verbaDia)}</dd>
              </div>
            </dl>
            <ul className="mt-4 space-y-1 text-sm text-night">
              <li>
                <strong>{INT.format(vendas)}</strong> vendas e <strong>{INT.format(conversas)}</strong> conversas por mês
              </li>
              <li>
                Custo do anúncio por venda: <strong>{BRL.format(custoVenda)}</strong>
              </li>
              <li>
                Faturamento por real investido: <strong>{DEC.format(porReal)}</strong> (não é lucro)
              </li>
            </ul>
          </>
        ) : (
          <p className="text-sm text-night">Preencha os quatro campos com números maiores que zero (taxa até 100%).</p>
        )}
      </div>
    </div>
  );
}
