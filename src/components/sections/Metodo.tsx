import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PASSOS } from "@/lib/content";

export function Metodo() {
  return (
    <section id="metodo" className="bg-night py-20 sm:py-28">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="kicker">Método Lone Growth</p>
            <h2 className="display mt-4 text-[clamp(2.4rem,5vw,3.75rem)]">
              Uma engrenagem só:{" "}
              <span className="text-brand">anúncio, comercial e CRM</span>
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
            Seu concorrente impulsiona post e torce pra dar venda. Aqui cada
            anúncio entra com meta de receita, e cada lead cai num comercial que
            sabe exatamente o que falar.
          </p>
        </div>

        <ol className="moldura mt-14 grid gap-px overflow-hidden bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PASSOS.map((p, i) => (
            <li key={p.titulo} className="flex flex-col gap-4 bg-panel p-7 sm:p-8">
              <span className="display text-6xl leading-none text-brand" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="display text-[1.9rem] leading-none">{p.titulo}</h3>
              <p className="leading-relaxed text-ink-soft">{p.texto}</p>
              {"ancora" in p && p.ancora && (
                <a
                  href="#ancora"
                  className="mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-brand/60 py-1 pr-3 pl-1 text-sm font-semibold text-brand-ink transition hover:border-brand hover:text-white"
                >
                  <Image
                    src="/parceiros/ancora.png"
                    alt=""
                    width={24}
                    height={24}
                    className="rounded-full"
                  />
                  com Âncora CRM
                </a>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-12 flex justify-center">
          <Button href="#diagnostico" size="lg">
            Quero o Lone Growth na minha empresa
          </Button>
        </div>
      </Container>
    </section>
  );
}
