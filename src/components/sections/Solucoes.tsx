"use client";

import { useRef, useState } from "react";
import { Anchor, ArrowUpRight, CalendarDays, Check, Megaphone, MessagesSquare } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { DemoSolucao } from "./Demos";
import { SOLUCOES } from "@/lib/content";
import { SITE } from "@/lib/site";

const ICONES = { midia: Megaphone, conteudo: CalendarDays, vendas: MessagesSquare, crm: Anchor } as const;

/** As quatro frentes em abas, como o "conheça as soluções" da V4. */
export function Solucoes() {
  const [ativa, setAtiva] = useState(0);
  const abas = useRef<(HTMLButtonElement | null)[]>([]);
  const s = SOLUCOES[ativa];

  const teclado = (e: React.KeyboardEvent) => {
    const passo = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!passo) return;
    e.preventDefault();
    const prox = (ativa + passo + SOLUCOES.length) % SOLUCOES.length;
    setAtiva(prox);
    abas.current[prox]?.focus();
  };

  return (
    <section id="solucoes" className="bg-night py-20 sm:py-28">
      <Container>
        <div className="moldura px-5 py-10 sm:px-10 sm:py-14">
          <div className="text-center">
            <p className="kicker">Como a Lone faz sua empresa vender</p>
            <h2 className="display mx-auto mt-4 max-w-4xl text-[clamp(2.4rem,5.5vw,4rem)]">
              Tudo que sua empresa precisa pra vender,{" "}
              <span className="text-brand-hi">num lugar só</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-soft">
              Anúncio, conteúdo, atendimento e CRM operados pelo mesmo time. Sem
              fornecedor culpando o outro quando a venda não vem.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Soluções da Lone"
            onKeyDown={teclado}
            className="mx-auto mt-12 grid max-w-3xl grid-cols-4 border-b border-white/10"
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
                  className={`-mb-px flex min-h-16 flex-col items-center justify-center gap-1.5 border-b-2 px-1 pb-3 font-display text-sm font-bold uppercase tracking-[0.08em] transition-colors sm:text-base ${
                    sel
                      ? "border-brand text-white"
                      : "border-transparent text-ink-mute hover:text-ink-soft"
                  }`}
                >
                  <Icone className={`h-6 w-6 ${sel ? "text-brand-hi" : ""}`} aria-hidden="true" />
                  {sol.aba}
                </button>
              );
            })}
          </div>

          <div
            id={`painel-${s.id}`}
            role="tabpanel"
            aria-labelledby={`aba-${s.id}`}
            className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-14"
          >
            <div>
              <h3 className="display text-[clamp(2rem,4vw,3rem)]">{s.titulo}</h3>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">{s.texto}</p>
              <ul className="mt-7 space-y-3">
                {s.itens.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded bg-brand">
                      <Check className="h-4 w-4 text-white" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="text-lg text-white">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="#formulario" size="lg">
                  Quero meu diagnóstico gratuito
                </Button>
                {s.id === "crm" && (
                  <Button href={SITE.ancoraUrl} external variant="outline" size="lg">
                    Conheça o Âncora <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </Button>
                )}
              </div>
            </div>
            <DemoSolucao demo={s.demo} />
          </div>
        </div>
      </Container>
    </section>
  );
}
