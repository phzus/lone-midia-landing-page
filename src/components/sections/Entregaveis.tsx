import { Check, Megaphone, MessagesSquare, Anchor } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ENTREGAVEIS } from "@/lib/content";

const ICONES = { Anúncio: Megaphone, Comercial: MessagesSquare, CRM: Anchor } as const;

export function Entregaveis() {
  return (
    <section id="assessoria" className="bg-night py-20 sm:py-28">
      <Container>
        <h2 className="display max-w-3xl text-[clamp(2.4rem,5vw,3.75rem)]">
          O que entra na assessoria
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-ink-soft">
          Tudo o que a gente opera por você, todo mês, nas três frentes.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/10">
          {ENTREGAVEIS.map((g) => {
            const Icone = ICONES[g.frente];
            return (
              <div key={g.frente} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <div className="flex items-center gap-3 border-b-2 border-brand pb-4">
                  <Icone className="h-6 w-6 text-brand" aria-hidden="true" />
                  <h3 className="display text-3xl">{g.frente}</h3>
                </div>
                <ul className="mt-5 space-y-4">
                  {g.itens.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-ink-soft">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand-ink" strokeWidth={3} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
