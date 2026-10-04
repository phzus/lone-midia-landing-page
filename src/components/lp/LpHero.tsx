import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ComEnfase } from "@/components/ui/ComEnfase";
import { FormularioCartao } from "@/components/FormularioCartao";
import { NotaGoogle } from "@/components/ui/NotaGoogle";
import { CLIENTES, type SEGMENTOS } from "@/lib/content";
import { SITE } from "@/lib/site";

const VITRINE = ["Império dos Pisos", "Araruama Tintas", "Bruno Tintas", "Contele Solar Energy"];

/** Primeira dobra: promessa (que repete o anúncio), prova rápida e o formulário. No celular o
 *  formulário vem logo depois do título, antes da lista. */
export function LpHero({
  titulo,
  enfase,
  subtitulo,
  segmento,
}: {
  titulo: string;
  enfase: string;
  subtitulo: string;
  segmento?: (typeof SEGMENTOS)[number];
}) {
  const logos = VITRINE.map((n) => CLIENTES.find((c) => c.nome === n)).filter((c) => c !== undefined);
  const pontos = [
    "Diagnóstico gratuito: conversa de 30 minutos por vídeo",
    `Um especialista te chama no WhatsApp ${SITE.prazoResposta}`,
    "Mais de R$ 70 milhões gerados para os nossos clientes",
  ];
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,10,38,0.6)_0%,rgba(2,10,38,0.35)_45%,rgba(2,10,38,0)_70%)] max-md:bg-[linear-gradient(180deg,rgba(2,10,38,0.45)_0%,rgba(2,10,38,0.6)_40%,rgba(2,10,38,0.75)_100%)]"
      />
      <Container className="grid gap-x-14 gap-y-8 pt-10 pb-14 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:grid-rows-[auto_1fr] lg:pt-16 lg:pb-20">
        <div className="lg:self-end">
          <p className="selo">
            Diagnóstico gratuito · Região dos Lagos ·{" "}
            <strong className="font-bold">acima de R$ 100 mil/mês</strong>
          </p>
          <h1 className="display mt-5 text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.05]">
            <ComEnfase texto={titulo} enfase={enfase} />
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{subtitulo}</p>
          <NotaGoogle className="mt-4" />
        </div>

        <FormularioCartao
          etapas
          segmentoInicial={segmento}
          className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
        />

        <div className="lg:col-start-1 lg:row-start-2">
          <ul className="max-w-xl divide-y divide-white/12 border-y border-white/12">
            {pontos.map((p) => (
              <li key={p} className="flex items-center gap-3 py-3.5 text-white">
                <CircleCheck className="h-5 w-5 shrink-0 text-brand-ink" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <p className="text-sm text-ink-mute">
              <em>Quem já vende</em> com a Lone:
            </p>
            <ul className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4">
              {logos.map((c) => (
                <li key={c.src}>
                  <Image src={c.src} alt={c.nome} width={c.w} height={c.h} style={{ width: Math.round(c.w * 0.8), height: "auto" }} className="opacity-85" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
