import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

/** Arte do time de design (1912×823), inteira e clicável até o formulário: o botão "Entre em
 *  contato" faz parte da imagem. Abaixo de lg as letras pequenas da arte ficam ilegíveis, então a
 *  frase e o botão de verdade aparecem embaixo dela. O título vai no HTML (oculto) para leitor de
 *  tela e Google. Cada arte tem uma cópia de 960 px (`-960.webp`, ~45 KB) para o celular baixar no
 *  lugar da original (~200 KB); a escolha é do navegador, pelo srcSet. */
export function ArteBanner({
  id,
  titulo,
  src,
  alt,
  textoCelular,
  ctaHref = "/#formulario",
  className = "py-14 sm:py-20",
}: {
  id: string;
  titulo: string;
  src: string;
  alt: string;
  textoCelular: string;
  ctaHref?: string;
  className?: string;
}) {
  return (
    <section className={className} aria-labelledby={id}>
      <Container>
        <h2 id={id} className="sr-only">
          {titulo}
        </h2>
        <a
          href={ctaHref}
          className="group block overflow-hidden rounded-2xl shadow-[0_24px_60px_-20px_rgba(31,75,250,0.55)] ring-1 ring-white/10 transition-shadow duration-300 hover:ring-brand/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-night"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- srcSet próprio com a cópia de 960 px */}
          <img
            src={src}
            srcSet={`${src.replace(/\.webp$/, "-960.webp")} 960w, ${src} 1912w`}
            sizes="(min-width: 1280px) 1216px, calc(100vw - 32px)"
            alt={alt}
            width={1912}
            height={823}
            loading="lazy"
            decoding="async"
            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
          />
        </a>
        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:hidden">
          <p className="max-w-xl text-ink-soft">{textoCelular}</p>
          <Button href={ctaHref} size="lg" className="shrink-0">
            Quero meu diagnóstico
          </Button>
        </div>
      </Container>
    </section>
  );
}
