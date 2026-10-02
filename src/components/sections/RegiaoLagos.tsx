import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Contador } from "@/components/ui/Contador";
import { MapaLagos } from "./MapaLagos";
import { CIDADES_LAGOS, NUMEROS } from "@/lib/content";

export function RegiaoLagos() {
  const [faturamento, atendidos, ativos] = NUMEROS;
  // Lista de cidades com cliente confirmada pelo Roberto em 02/10/2026.
  const cidades = { valor: CIDADES_LAGOS.length, prefixo: "", sufixo: "", rotulo: "cidades com cliente Lone" };

  return (
    <section id="regiao" className="relative overflow-hidden bg-coal/75 py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
        <div>
          <h2 className="display text-[clamp(2.1rem,4.4vw,3.25rem)] font-medium">
            A assessoria de vendas da <span className="enfase text-[#9db3ff]">Região dos Lagos</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            De Maricá a Macaé: anúncio, Instagram e atendimento cuidados de perto,
            por um time que conhece o comércio da região e fala a língua do seu cliente.
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {[faturamento, atendidos, ativos, cidades].map((n, i) => (
              <div key={n.rotulo} className={`flex flex-col-reverse justify-end ${i === 0 ? "col-span-full" : ""}`}>
                <dt className="mt-1 max-w-[18rem] text-sm font-semibold leading-snug text-ink sm:text-base">
                  {n.rotulo}
                </dt>
                <dd className="flex items-center gap-2">
                  <ArrowUpRight
                    className={`shrink-0 text-brand ${i === 0 ? "h-10 w-10 sm:h-14 sm:w-14" : "h-6 w-6 sm:h-8 sm:w-8"}`}
                    strokeWidth={3.2}
                    aria-hidden="true"
                  />
                  <span
                    className={`display font-bold leading-none whitespace-nowrap ${i === 0 ? "text-[clamp(3.5rem,9vw,6rem)]" : "text-[clamp(2rem,3.4vw,3rem)]"}`}
                  >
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
