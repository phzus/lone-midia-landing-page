import Image from "next/image";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LeadForm } from "@/components/LeadForm";
import { CLIENTES } from "@/lib/content";

const PONTOS = [
  "Tráfego pago e comercial focados em venda, não em curtida",
  "Âncora CRM: cada venda ligada ao anúncio que trouxe o cliente",
  "Time de social e design cuidando do seu Instagram",
];

// Quatro marcas da parede de clientes, como prova logo na primeira dobra.
const VITRINE = ["Império dos Pisos", "Araruama Tintas", "Bruno Tintas", "Contele Solar Energy"];

/** Primeira dobra no molde das LPs da V4: argumento à esquerda, formulário à direita. */
export function Hero() {
  const logos = VITRINE.map((n) => CLIENTES.find((c) => c.nome === n)).filter((c) => c !== undefined);

  return (
    <section id="inicio" className="luz relative isolate overflow-hidden">
      {/* Arcos de luz, como os círculos de fundo das LPs da V4 e o brilho das artes da Lone. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-[30rem] -left-[22rem] h-[48rem] w-[48rem] rounded-full bg-[radial-gradient(closest-side,rgba(58,99,255,0.45),rgba(31,75,250,0.08)_70%,transparent)]" />
        <div className="absolute -right-[20rem] -bottom-[26rem] h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(closest-side,rgba(31,75,250,0.5),rgba(31,75,250,0.06)_70%,transparent)]" />
      </div>

      {/* No celular a ordem é argumento → formulário → lista; no desktop o formulário ocupa a coluna da direita. */}
      <Container className="grid gap-x-14 gap-y-10 pt-12 pb-16 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:grid-rows-[auto_1fr] lg:pt-20 lg:pb-24">
        <div className="lg:self-end">
          <p className="selo">
            Para empresas que faturam <strong className="font-bold">acima de R$ 100 mil/mês</strong>
          </p>
          <h1 className="display mt-6 text-[clamp(2.6rem,5.4vw,4.25rem)] font-medium leading-[1.04]">
            Marketing que <span className="enfase text-[#9db3ff]">vira venda</span> na sua empresa
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            <strong className="font-semibold text-white">Peça seu diagnóstico gratuito</strong> e
            veja como anúncio, Instagram, atendimento e CRM podem trabalhar juntos pra
            sua empresa vender mais. Já são mais de R$ 70 milhões em faturamento gerado
            para os nossos clientes.
          </p>
        </div>

        <div
          id="formulario"
          className="scroll-mt-[calc(var(--header-h)+16px)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
        >
          <div className="rounded-2xl bg-white p-6 text-night shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75)] sm:p-8">
            <LeadForm />
          </div>
          <p className="mt-4 px-1 text-xs leading-relaxed text-ink-mute">
            Seus dados ficam com a Lone: não vendemos nem compartilhamos com terceiros.
            Tratamos tudo conforme a LGPD; veja a{" "}
            <Link
              href="/politica-de-privacidade"
              className="text-ink-soft underline underline-offset-2 hover:text-white"
            >
              Política de Privacidade
            </Link>
            .
          </p>
        </div>
        <div className="lg:col-start-1 lg:row-start-2">
          <ul className="max-w-xl divide-y divide-white/12 border-y border-white/12">
            {PONTOS.map((p) => (
              <li key={p} className="flex items-center gap-3 py-3.5 text-white">
                <CircleCheck className="h-5 w-5 shrink-0 text-brand-ink" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 hidden lg:block">
            <p className="text-sm text-ink-mute">
              <em>Quem já vende</em> com a Lone:
            </p>
            <ul className="mt-4 flex items-center gap-8">
              {logos.map((c) => (
                <li key={c.src}>
                  <Image
                    src={c.src}
                    alt={c.nome}
                    width={c.w}
                    height={c.h}
                    style={{ width: Math.round(c.w * 0.8), height: "auto" }}
                    className="opacity-85"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

      </Container>
    </section>
  );
}
