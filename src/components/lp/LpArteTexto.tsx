import { CircleCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

/** Arte vertical do time de design (1080×1440, inteira) ao lado de uma lista, com chamada para o
 *  formulário. `inverter` põe a arte à direita no desktop. */
export function LpArteTexto({
  id,
  src,
  alt,
  kicker,
  titulo,
  texto,
  itens,
  extra,
  inverter = false,
}: {
  id: string;
  src: string;
  alt: string;
  kicker: string;
  titulo: React.ReactNode;
  texto?: string;
  itens: readonly string[];
  extra?: React.ReactNode;
  inverter?: boolean;
}) {
  return (
    <section id={id} className="py-16 sm:py-20" aria-labelledby={`${id}-titulo`}>
      <Container className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className={inverter ? "md:order-2" : undefined}>
          {/* eslint-disable-next-line @next/next/no-img-element -- srcSet próprio com a cópia de 720 px */}
          <img
            src={src}
            srcSet={`${src.replace(/\.webp$/, "-720.webp")} 720w, ${src} 1080w`}
            sizes="(min-width: 768px) 40vw, calc(100vw - 32px)"
            alt={alt}
            width={1080}
            height={1440}
            loading="lazy"
            decoding="async"
            className="mx-auto h-auto w-full max-w-md rounded-2xl shadow-[0_24px_60px_-20px_rgba(31,75,250,0.55)] ring-1 ring-white/10"
          />
        </div>
        <div>
          <p className="kicker">{kicker}</p>
          <h2 id={`${id}-titulo`} className="display mt-4 text-[clamp(2rem,3.8vw,2.75rem)] font-medium">
            {titulo}
          </h2>
          {texto && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{texto}</p>}
          <ul className="mt-7 space-y-4">
            {itens.map((i) => (
              <li key={i} className="flex items-start gap-3 text-lg text-white">
                <CircleCheck className="mt-1 h-5 w-5 shrink-0 text-brand-ink" aria-hidden="true" />
                {i}
              </li>
            ))}
          </ul>
          {extra}
          <div className="mt-8">
            <Button href="#formulario" size="lg">
              Quero meu diagnóstico gratuito
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
