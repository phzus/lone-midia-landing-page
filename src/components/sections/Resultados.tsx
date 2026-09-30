import { Container } from "@/components/ui/Container";
import { TestimonialCarousel } from "./TestimonialCarousel";

export function Resultados() {
  return (
    <section id="resultados" className="overflow-hidden bg-coal py-20 sm:py-28">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <h2 className="display text-[clamp(2.4rem,5vw,3.75rem)]">
            O que nossos <span className="text-brand-hi">clientes</span> falam
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
            Depoimentos gravados com clientes da Lone, na empresa de cada um, contando
            o que mudou nas vendas.
          </p>
        </div>
      </Container>
      <div className="mt-12">
        <TestimonialCarousel />
      </div>
    </section>
  );
}
