import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

// Palavras ao fundo, em azul sobre azul — como o título repetido no topo das artes.
const FUNDO = ["Anúncio", "Conteúdo", "Atendimento", "CRM", "Venda"];

export function Hero() {
  return (
    <section id="inicio" className="luz relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 -z-10 flex flex-col items-center gap-1 opacity-[0.16] select-none"
      >
        {[0, 1].map((linha) => (
          <p key={linha} className="display whitespace-nowrap text-[clamp(3rem,9vw,7.5rem)] text-[#5b7fff]">
            {(linha ? [...FUNDO].reverse() : FUNDO).join(" · ")}
          </p>
        ))}
      </div>

      <Container className="flex flex-col items-center pt-24 pb-20 text-center sm:pt-32 sm:pb-28">
        <p className="kicker">Assessoria de marketing e vendas</p>
        <h1 className="display mt-6 text-[clamp(3.6rem,11vw,8.5rem)] leading-[0.88]">
          <span className="block">Marketing que</span>
          <span className="tarja mt-3">vira venda</span>
        </h1>
        <p className="caixa mt-9 max-w-2xl px-5 py-3 text-lg leading-snug sm:text-xl">
          Tráfego pago, conteúdo, comercial e CRM operados pelo mesmo time.
          Mais de <strong className="font-bold">R$ 70 milhões</strong> em
          faturamento gerado para os nossos clientes.
        </p>
        <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Button href="#formulario" size="lg">
            Quero meu diagnóstico gratuito
          </Button>
          <Button href="#resultados" variant="outline" size="lg">
            Ver resultados
          </Button>
        </div>
      </Container>
    </section>
  );
}
