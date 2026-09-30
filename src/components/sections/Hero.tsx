import Image from "next/image";
import { ArrowRight, Lock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-night">
      <Container className="grid items-end gap-10 pt-12 sm:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6 lg:pt-20">
        <div className="self-center pb-2 lg:pb-24">
          <p className="kicker">Assessoria de marketing e vendas</p>
          <h1 className="display mt-4 text-[clamp(3.4rem,9.5vw,6rem)] leading-[0.9]">
            Tráfego que
            <br />
            vira <span className="text-brand">caixa</span>.
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-soft sm:text-xl">
            Anúncio, comercial e CRM operando como uma engrenagem só. Foi assim
            que geramos mais de{" "}
            <strong className="font-semibold text-white">
              R$ 70 milhões em faturamento
            </strong>{" "}
            para os nossos clientes.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#diagnostico" size="lg">
              Quero meu diagnóstico gratuito
            </Button>
            <Button href="#clientes" variant="outline" size="lg">
              Ver clientes <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-ink-mute">
            <Lock className="h-4 w-4 text-brand-ink" aria-hidden="true" />
            Para empresas que já faturam acima de R$ 100 mil por mês.
          </p>
        </div>

        {/* Palco: os sócios saem de cima do bloco azul, que emenda com a faixa de setores. */}
        <figure className="relative mx-auto aspect-[10/9] w-full max-w-[560px] lg:max-w-none">
          <div className="absolute inset-x-0 bottom-0 h-[74%] overflow-hidden rounded-t-[28px] bg-brand">
            <svg
              aria-hidden="true"
              viewBox="0 0 400 104"
              className="absolute inset-x-5 top-5 w-[calc(100%-2.5rem)]"
            >
              <text
                x="0"
                y="100"
                textLength="400"
                lengthAdjust="spacingAndGlyphs"
                fill="#245bff"
                style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 130 }}
              >
                R$ 70 MI
              </text>
            </svg>
          </div>
          <Image
            src="/team/lucas.png"
            alt="Lucas, sócio da Lone Mídia"
            width={397}
            height={568}
            priority
            sizes="(min-width: 1024px) 26vw, 45vw"
            className="absolute bottom-0 left-[6%] h-[96%] w-auto"
          />
          <Image
            src="/team/roberto.png"
            alt="Roberto, sócio da Lone Mídia"
            width={425}
            height={568}
            priority
            sizes="(min-width: 1024px) 28vw, 48vw"
            className="absolute bottom-0 right-[4%] h-[100%] w-auto"
          />
          <div className="absolute bottom-5 left-4 flex flex-col gap-2 sm:left-6">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-night shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6)]">
              <span className="font-display text-lg font-extrabold text-brand">+70</span>{" "}
              clientes ativos
            </span>
          </div>
          <figcaption className="absolute bottom-5 right-4 rounded-full bg-brand-deep/80 px-3 py-1.5 text-xs font-medium text-on-brand-soft sm:right-6">
            Lucas e Roberto, sócios
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
