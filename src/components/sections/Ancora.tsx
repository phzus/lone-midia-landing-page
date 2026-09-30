import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ANCORA_PONTOS, JORNADA_LEAD } from "@/lib/content";
import { SITE } from "@/lib/site";

/** Seção inteira em azul: o Âncora é parte do método, não um selo de parceiro. */
export function Ancora() {
  return (
    <section id="ancora" className="relative overflow-hidden bg-brand py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/parceiros/ancora.png"
              alt=""
              width={48}
              height={48}
              className="rounded-xl ring-1 ring-white/30"
            />
            <p className="font-display text-xl font-bold uppercase tracking-[0.06em] text-white">
              Âncora CRM
              <span className="ml-2 font-sans text-sm font-medium normal-case tracking-normal text-on-brand-soft">
                parte do método
              </span>
            </p>
          </div>
          <h2 className="display mt-6 text-[clamp(2.4rem,5vw,3.75rem)] text-white">
            Seu lead não se perde no WhatsApp
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-brand-soft">
            O Âncora é o CRM que a Lone opera para os clientes. Todo lead que o
            anúncio gera cai lá, com a campanha de origem, e o seu time atende do
            mesmo lugar. Você para de adivinhar qual anúncio vende.
          </p>
          <ul className="mt-8 space-y-3">
            {ANCORA_PONTOS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-white">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-brand">
                  <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-lg">{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href={SITE.ancoraUrl} external variant="inverse" size="lg">
              Conheça o Âncora CRM
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Demonstração do mecanismo: o caminho de um lead, do anúncio à venda. */}
        <figure className="rounded-[20px] bg-white p-5 text-night shadow-[0_24px_48px_-20px_rgba(0,10,60,0.7)] sm:p-7">
          <div className="flex items-center justify-between gap-4 border-b border-[#e4e7ee] pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5b6070]">
                Lead #1284
              </p>
              <p className="font-display text-2xl font-bold uppercase">Carla Mendes</p>
            </div>
            <span className="rounded-full bg-[#eef2ff] px-3 py-1 text-xs font-semibold text-brand">
              Ilustração
            </span>
          </div>
          <ol className="mt-5">
            {JORNADA_LEAD.map((e, i) => {
              const venda = "venda" in e && e.venda;
              return (
                <li key={e.evento} className="relative flex gap-4 pb-5 last:pb-0">
                  {i < JORNADA_LEAD.length - 1 && (
                    <span className="absolute top-7 bottom-0 left-[11px] w-0.5 bg-[#d5dcf5]" aria-hidden="true" />
                  )}
                  <span
                    className={`relative mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full ${venda ? "bg-brand" : "border-2 border-brand bg-white"}`}
                    aria-hidden="true"
                  >
                    {venda && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3.5} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <p className={`font-semibold ${venda ? "text-brand" : "text-night"}`}>{e.evento}</p>
                      <p className="text-xs font-medium tabular-nums text-[#5b6070]">{e.hora}</p>
                    </div>
                    <p className="text-sm text-[#4a4f5c]">{e.detalhe}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <figcaption className="mt-5 border-t border-[#e4e7ee] pt-4 text-xs text-[#5b6070]">
            Exemplo fictício do caminho de um lead dentro do Âncora CRM.
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
