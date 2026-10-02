"use client";

import { useRef, useState } from "react";
import { Anchor, ArrowUpRight, CalendarDays, CircleCheck, Megaphone, MessagesSquare } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { DemoSolucao } from "./Demos";
import { SOLUCOES } from "@/lib/content";
import { SITE } from "@/lib/site";

const ICONES = { midia: Megaphone, conteudo: CalendarDays, vendas: MessagesSquare, crm: Anchor } as const;

function ComEnfase({ texto, enfase }: { texto: string; enfase: string }) {
  const i = texto.indexOf(enfase);
  if (i < 0) return <>{texto}</>;
  return (
    <>
      {texto.slice(0, i)}
      <span className="enfase text-[#9db3ff]">{enfase}</span>
      {texto.slice(i + enfase.length)}
    </>
  );
}

/** As quatro frentes: abas grandes e preenchidas que abrem um painel com o exemplo funcionando. */
export function Solucoes() {
  const [ativa, setAtiva] = useState(0);
  const abas = useRef<(HTMLButtonElement | null)[]>([]);
  const s = SOLUCOES[ativa];

  const teclado = (e: React.KeyboardEvent) => {
    const passo = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!passo) return;
    e.preventDefault();
    const prox = (ativa + passo + SOLUCOES.length) % SOLUCOES.length;
    setAtiva(prox);
    abas.current[prox]?.focus();
  };

  return (
    <section id="solucoes" className="bg-night py-20 sm:py-28">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="kicker">O que a Lone faz</p>
            <h2 className="display mt-4 text-[clamp(2.2rem,4.6vw,3.5rem)] font-medium">
              Tudo que sua empresa precisa pra vender,{" "}
              <span className="enfase text-[#9db3ff]">num lugar só</span>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-ink-soft lg:justify-self-end">
            Anúncio, conteúdo, atendimento e CRM operados pelo mesmo time. Sem
            fornecedor culpando o outro quando a venda não vem.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Soluções da Lone"
          onKeyDown={teclado}
          className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {SOLUCOES.map((sol, i) => {
            const Icone = ICONES[sol.id];
            const sel = i === ativa;
            return (
              <button
                key={sol.id}
                ref={(el) => {
                  abas.current[i] = el;
                }}
                id={`aba-${sol.id}`}
                role="tab"
                type="button"
                aria-selected={sel}
                aria-controls={`painel-${sol.id}`}
                tabIndex={sel ? 0 : -1}
                onClick={() => setAtiva(i)}
                className={`group flex items-start gap-3 rounded-xl border p-4 text-left transition-[background-color,border-color] sm:p-5 ${
                  sel
                    ? "border-brand bg-brand text-white shadow-[0_14px_30px_-16px_rgba(31,75,250,0.9)]"
                    : "border-white/12 bg-coal text-ink-soft hover:border-brand/60 hover:text-white"
                }`}
              >
                <span
                  className={`hidden h-10 w-10 shrink-0 place-items-center rounded-lg sm:grid ${sel ? "bg-white/15" : "bg-white/5"}`}
                >
                  <Icone className={`h-5 w-5 ${sel ? "text-white" : "text-brand-ink"}`} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold text-white">{sol.aba}</span>
                  <span className={`block text-sm leading-snug ${sel ? "text-on-brand-soft" : "text-ink-mute"}`}>
                    {sol.resumo}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          id={`painel-${s.id}`}
          role="tabpanel"
          aria-labelledby={`aba-${s.id}`}
          className="moldura mt-4 grid items-center gap-10 p-6 sm:p-10 lg:min-h-[34rem] lg:grid-cols-[1fr_1fr] lg:gap-14"
        >
          <div>
            <p className="text-sm font-semibold text-brand-ink">
              {String(ativa + 1).padStart(2, "0")} / {String(SOLUCOES.length).padStart(2, "0")} · {s.aba}
            </p>
            <h3 className="display mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium">
              <ComEnfase texto={s.titulo} enfase={s.enfase} />
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">{s.texto}</p>
            <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {s.itens.map((item) => (
                <li key={item} className="flex items-center gap-3 py-3 text-white">
                  <CircleCheck className="h-5 w-5 shrink-0 text-brand-ink" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href="#formulario" size="lg">
                Quero meu diagnóstico
              </Button>
              {s.id === "crm" && (
                <a
                  href={SITE.ancoraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-white underline-offset-4 hover:underline"
                >
                  Conheça o Âncora CRM <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
          <DemoSolucao demo={s.demo} />
        </div>
      </Container>
    </section>
  );
}
