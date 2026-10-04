import { Container } from "@/components/ui/Container";
import { NUMEROS } from "@/lib/content";

/** Faixa curta de números (os mesmos da home, com fonte em content.ts) + os 3 anos de assessoria. */
export function LpNumeros() {
  const [faturamento, atendidos, ativos] = NUMEROS;
  const itens = [
    { valor: `${faturamento.prefixo}${faturamento.valor}${faturamento.sufixo}`, rotulo: faturamento.rotulo },
    { valor: `${ativos.prefixo}${ativos.valor}`, rotulo: ativos.rotulo },
    { valor: `${atendidos.prefixo}${atendidos.valor}`, rotulo: atendidos.rotulo },
    { valor: "3 anos", rotulo: "de assessoria de marketing e vendas" },
  ];
  return (
    <section aria-label="A Lone em números" className="border-y border-white/10 bg-coal/75">
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-4">
          {itens.map((n) => (
            <div key={n.rotulo} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm leading-snug text-ink-soft">{n.rotulo}</dt>
              <dd className="display text-[clamp(1.8rem,3.2vw,2.5rem)] font-bold leading-none text-white">{n.valor}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
