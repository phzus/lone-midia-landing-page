import Image from "next/image";
import { Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CLIENTES } from "@/lib/content";

export function Clientes() {
  return (
    <section id="clientes" className="bg-night py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Users className="mx-auto h-7 w-7 text-brand" aria-hidden="true" />
          <h2 className="display mt-3 text-[clamp(2.4rem,5vw,3.75rem)]">Clientes Lone</h2>
          <div className="fio mx-auto mt-5 max-w-xl" />
          <p className="mt-5 text-lg text-ink-soft">
            Mais de 70 empresas ativas confiam o anúncio e o comercial à Lone.
            Algumas delas:
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 items-center gap-x-6 gap-y-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-y-14">
          {CLIENTES.map((c) => (
            <li key={c.src} className="flex h-16 items-center justify-center">
              <Image
                src={c.src}
                alt={c.nome}
                width={c.w}
                height={c.h}
                sizes={`${c.w}px`}
                className="max-w-[80%] opacity-90 transition-opacity hover:opacity-100 sm:max-w-full"
                style={{ width: c.w, height: "auto" }}
              />
            </li>
          ))}
        </ul>

        <div className="mt-16 flex justify-center">
          <Button href="#diagnostico" size="lg">
            Quero ser o próximo case
          </Button>
        </div>
      </Container>
    </section>
  );
}
