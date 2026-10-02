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
    <section id="inicio" className="relative isolate overflow-hidden bg-night">
      {/* Fundo da marca (arcos de luz royal + o "M" da Lone em contorno), enviado pelo Roberto em
          02/10/2026. Versão em pé no celular. A camada escura do lado esquerdo segura a leitura
          do título e do destaque azul-claro sobre os arcos mais brilhantes. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <picture className="block h-full w-full">
          <source media="(min-width: 768px)" srcSet="/fundos/topo.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/fundos/topo-celular.webp"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[60%_top] md:object-center"
          />
        </picture>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,10,38,0.55)_0%,rgba(2,10,38,0.3)_45%,rgba(2,10,38,0)_75%)] max-md:bg-[linear-gradient(180deg,rgba(2,10,38,0.35)_0%,rgba(2,10,38,0.55)_35%,rgba(2,10,38,0.8)_100%)]" />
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
