import { Container } from "@/components/ui/Container";
import { TestimonialCarousel } from "./TestimonialCarousel";
import { CasosReais } from "./CasosReais";
import { NotaGoogle } from "@/components/ui/NotaGoogle";

export function Resultados() {
  return (
    <section id="resultados" className="overflow-hidden bg-coal/75 py-20 sm:py-28">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <h2 className="display text-[clamp(2.1rem,4.4vw,3.25rem)] font-medium">
            O que nossos <span className="enfase text-[#9db3ff]">clientes</span> falam
          </h2>
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
              Depoimentos gravados na empresa de cada cliente e publicados no nosso
              Instagram: o que mudou nas vendas depois da Lone.
            </p>
            <NotaGoogle className="mt-3" />
          </div>
        </div>
        <div className="mt-10">
          <CasosReais />
        </div>
      </Container>
      <div className="mt-10">
        <TestimonialCarousel />
      </div>
    </section>
  );
}
