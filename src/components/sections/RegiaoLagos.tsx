import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Contador } from "@/components/ui/Contador";
import { MapaLagos } from "./MapaLagos";
import { CIDADES_LAGOS, NUMEROS } from "@/lib/content";

export function RegiaoLagos() {
  const numeros = [
    ...NUMEROS,
    { valor: CIDADES_LAGOS.length, prefixo: "", sufixo: "", rotulo: "cidades da Região dos Lagos com cliente Lone" },
  ];

  return (
    <section id="regiao" className="relative overflow-hidden bg-coal py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
        <div>
          <h2 className="display text-[clamp(2.4rem,5vw,3.75rem)]">
            A assessoria de vendas da <span className="text-brand">Região dos Lagos</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            De Saquarema a Búzios, a Lone cuida do anúncio e do comercial de
            empresas dos mais diversos segmentos. O foco é um só: venda no caixa
            do cliente, todo mês.
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10">
            {numeros.map((n) => (
              <div key={n.rotulo} className="flex flex-col-reverse">
                <dt className="mt-1 max-w-[16rem] text-sm font-semibold leading-snug text-ink sm:text-base">
                  {n.rotulo}
                </dt>
                <dd className="flex items-center gap-2">
                  <ArrowUpRight
                    className="h-8 w-8 shrink-0 text-brand sm:h-10 sm:w-10"
                    strokeWidth={3.2}
                    aria-hidden="true"
                  />
                  <span className="display text-[clamp(2.6rem,6vw,4.25rem)] leading-none">
                    <Contador valor={n.valor} prefixo={n.prefixo} sufixo={n.sufixo} />
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <MapaLagos />
      </Container>
    </section>
  );
}
