import Image from "next/image";
import { Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CLIENTES } from "@/lib/content";

export function Clientes() {
  return (
    <section id="clientes" className="py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Users className="mx-auto h-7 w-7 text-brand" aria-hidden="true" />
          <h2 className="display mt-3 text-[clamp(2.1rem,4.4vw,3.25rem)] font-medium">
            {/* Roberto, 03/10/2026: era "Clientes Lone". */}
            Alguns dos nossos <span className="enfase text-[#9db3ff]">clientes</span>
          </h2>
          <div className="fio mx-auto mt-5 max-w-xl" />
          <p className="mt-5 text-lg text-ink-soft">
            Tem loja de piso, tinta e material de construção, distribuidora,
            farmácia de manipulação e contabilidade vendendo mais com a Lone.
          </p>
        </div>

        {/* 18 logos: 3 colunas no celular, 6 no desktop — nenhuma linha sobra pela metade. */}
        <ul className="mt-14 grid grid-cols-3 gap-px overflow-hidden rounded-[20px] border border-brand/55 bg-brand/25 lg:grid-cols-6">
          {CLIENTES.map((c) => (
            <li key={c.src} className="flex h-24 items-center justify-center bg-night px-3 sm:h-28 sm:px-5">
              <Image
                src={c.src}
                alt={c.nome}
                width={c.w}
                height={c.h}
                sizes={`${c.w}px`}
                className="max-w-full opacity-90 transition-opacity hover:opacity-100"
                style={{ width: c.w, height: "auto" }}
              />
            </li>
          ))}
        </ul>

        <div className="mt-16 flex justify-center">
          <Button href="/#resultados" size="lg">
            Veja o que eles dizem
          </Button>
        </div>
      </Container>
    </section>
  );
}
