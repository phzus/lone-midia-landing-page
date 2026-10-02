import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MapaLagos } from "@/components/sections/MapaLagos";
import { DADOS_CIDADES } from "@/lib/seo/cidades";

const NUM = new Intl.NumberFormat("pt-BR");

/** Hub da região: mapa + tabela das 10 cidades com os números do IBGE e link para as páginas. */
export function TabelaCidades() {
  const linhas = [...DADOS_CIDADES].sort((a, b) => b.populacao2022 - a.populacao2022);
  return (
    <section id="cidades" aria-labelledby="cidades-titulo" className="py-16 sm:py-24">
      <Container className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 id="cidades-titulo" className="display text-[clamp(1.9rem,3.8vw,2.8rem)] font-medium">
            As 10 cidades com <span className="enfase text-[#9db3ff]">cliente Lone</span>
          </h2>
          <div className="mt-8 overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <caption className="sr-only">População, empresas e pessoal ocupado por cidade (IBGE)</caption>
              <thead className="bg-white/[0.04] text-ink-mute">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Cidade</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Moradores (2022)</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Empresas e org. (2024)</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Pessoal ocupado (2024)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {linhas.map((c) => (
                  <tr key={c.slug}>
                    <th scope="row" className="px-4 py-3 font-semibold text-white">
                      {c.temPagina ? (
                        <Link href={`/agencia-de-marketing/${c.slug}`} className="inline-flex items-center gap-1.5 text-white underline decoration-brand/60 underline-offset-4 hover:text-brand-ink">
                          {c.nome} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ) : (
                        c.nome
                      )}
                    </th>
                    <td className="px-4 py-3 text-right tabular-nums text-ink-soft">{NUM.format(c.populacao2022)}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-ink-soft">{NUM.format(c.empresas2024)}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-ink-soft">{NUM.format(c.pessoalOcupado2024)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-ink-mute">
            IBGE: Censo 2022 (tabela 4709) e Cadastro Central de Empresas 2024 (tabela 9509). Empresas e
            outras organizações inclui órgãos públicos e entidades sem fins lucrativos; pessoal ocupado
            conta onde a pessoa trabalha.
          </p>
        </div>
        <MapaLagos />
      </Container>
    </section>
  );
}
