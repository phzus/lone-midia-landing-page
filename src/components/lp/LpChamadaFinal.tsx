import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/site";

/** Fecho da página: repete o pedido e leva de volta ao formulário do topo. */
export function LpChamadaFinal() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="lp-final">
      <Container>
        <div className="moldura flex flex-col items-start gap-6 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="lp-final" className="display text-[clamp(2rem,3.8vw,2.75rem)] font-medium">
              Pronto para a sua empresa <span className="enfase text-[#9db3ff]">vender mais</span>?
            </h2>
            <p className="mt-3 max-w-xl text-lg text-ink-soft">
              O diagnóstico é gratuito e leva menos de 1 minuto para pedir. Um especialista te chama no
              WhatsApp {SITE.prazoResposta}.
            </p>
          </div>
          <Button href="#formulario" size="lg" className="shrink-0">
            Quero meu diagnóstico
          </Button>
        </div>
      </Container>
    </section>
  );
}
