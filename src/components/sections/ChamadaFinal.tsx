import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

/** Arte do time de design (Roberto, 03/10/2026), inteira e clicável: o botão "Entre em contato"
 *  faz parte da imagem. Abaixo de lg as letras pequenas da arte ficam ilegíveis, então a frase e o
 *  botão de verdade aparecem embaixo dela. Na home fica logo depois dos depoimentos; nas outras
 *  páginas, em cima do rodapé. */
export function ChamadaFinal({ ctaHref = "/#formulario" }: { ctaHref?: string }) {
  return (
    <section className="py-14 sm:py-20" aria-labelledby="chamada-final">
      <Container>
        <h2 id="chamada-final" className="sr-only">
          Pronto para a sua empresa vender mais?
        </h2>
        <a
          href={ctaHref}
          className="group block overflow-hidden rounded-2xl shadow-[0_24px_60px_-20px_rgba(31,75,250,0.55)] ring-1 ring-white/10 transition-shadow duration-300 hover:ring-brand/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-night"
        >
          <Image
            src="/chamada/pronto-para-vender-mais.webp"
            alt="Pedir meu diagnóstico gratuito: leva menos de 1 minuto, e a Lone chama no WhatsApp em até 48 horas. Mais de 200 clientes atendidos."
            width={1912}
            height={823}
            sizes="(min-width: 1280px) 1216px, calc(100vw - 32px)"
            unoptimized
            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
          />
        </a>
        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:hidden">
          <p className="max-w-xl text-ink-soft">
            O diagnóstico é gratuito e leva menos de 1 minuto para pedir. A gente te chama no
            WhatsApp em até 48 horas.
          </p>
          <Button href={ctaHref} size="lg" className="shrink-0">
            Quero meu diagnóstico
          </Button>
        </div>
      </Container>
    </section>
  );
}
