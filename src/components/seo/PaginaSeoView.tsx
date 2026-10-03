import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleCheck, Plus } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { FormularioCartao } from "@/components/FormularioCartao";
import { Container } from "@/components/ui/Container";
import { ComEnfase } from "@/components/ui/ComEnfase";
import { CLIENTES } from "@/lib/content";
import { SITE } from "@/lib/site";
import { resumoDoCaminho } from "@/lib/seo/registro";
import type { PaginaSeo, Secao } from "@/lib/seo/tipos";

/** Molde das páginas de SEO (serviço, segmento, cidade, hub). Mesma primeira dobra da home
 *  (argumento à esquerda, formulário à direita), depois o conteúdo, a prova, as dúvidas, as
 *  fontes e os links para as páginas vizinhas. `extra` entra depois das seções (mapa, tabela). */
export function PaginaSeoView({
  pagina,
  migalhas,
  extra,
  topoDireita,
}: {
  pagina: PaginaSeo;
  /** Caminho de navegação acima do título (sem "Início", que entra sempre). */
  migalhas: readonly { nome: string; href?: string }[];
  extra?: React.ReactNode;
  /** Troca o formulário da primeira dobra (ex.: a calculadora). O formulário vai para o fim. */
  topoDireita?: React.ReactNode;
}) {
  const url = `${SITE.url}${pagina.caminho}`;
  const logos = (pagina.clientes ?? [])
    .map((n) => CLIENTES.find((c) => c.nome === n))
    .filter((c) => c !== undefined);
  const relacionados = pagina.relacionados
    .map((href) => ({ href, ...resumoDoCaminho(href) }))
    .filter((r): r is { href: string; rotulo: string; texto: string } => Boolean(r.rotulo));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: pagina.servico ?? pagina.title,
      serviceType: pagina.servico ?? pagina.palavraChave,
      description: pagina.description,
      url,
      provider: { "@type": "ProfessionalService", name: SITE.name, url: SITE.url },
      areaServed: (pagina.area ?? ["Região dos Lagos, RJ"]).map((nome) => ({ "@type": "City", name: nome })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE.url },
        ...migalhas.map((m, i) => ({
          "@type": "ListItem",
          position: i + 2,
          name: m.nome,
          item: m.href ? `${SITE.url}${m.href}` : url,
        })),
      ],
    },
    ...(pagina.faq.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: pagina.faq.map((d) => ({
              "@type": "Question",
              name: d.pergunta,
              acceptedAnswer: { "@type": "Answer", text: d.resposta },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <Header ctaHref="#formulario" />
      <main>
        {/* Primeira dobra */}
        <section className="relative isolate overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,10,38,0.6)_0%,rgba(2,10,38,0.35)_45%,rgba(2,10,38,0)_70%)] max-md:bg-[linear-gradient(180deg,rgba(2,10,38,0.45)_0%,rgba(2,10,38,0.6)_40%,rgba(2,10,38,0.75)_100%)]"
          />
          <Container className="grid gap-x-14 gap-y-10 pt-10 pb-16 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:pt-16 lg:pb-24">
            <div className="lg:self-center">
              <nav aria-label="Você está em" className="text-sm text-ink-mute">
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link href="/" className="hover:text-white">Início</Link>
                  </li>
                  {migalhas.map((m) => (
                    <li key={m.nome} className="flex items-center gap-2">
                      <span aria-hidden="true">›</span>
                      {m.href ? (
                        <Link href={m.href} className="hover:text-white">{m.nome}</Link>
                      ) : (
                        <span className="text-ink-soft" aria-current="page">{m.nome}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
              <p className="kicker mt-8">{pagina.kicker}</p>
              <h1 className="display mt-4 text-[clamp(2.4rem,5vw,3.9rem)] font-medium leading-[1.05]">
                <ComEnfase texto={pagina.h1} enfase={pagina.enfase} />
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{pagina.intro}</p>
              <ul className="mt-8 max-w-xl divide-y divide-white/12 border-y border-white/12">
                {pagina.pontos.map((p) => (
                  <li key={p} className="flex items-center gap-3 py-3.5 text-white">
                    <CircleCheck className="h-5 w-5 shrink-0 text-brand-ink" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            {topoDireita ?? <FormularioCartao className="lg:self-start" />}
          </Container>
        </section>

        {pagina.secoes.map((s, i) => (
          <SecaoView key={s.id} secao={s} fontes={pagina.fontes} faixa={i % 2 === 0} />
        ))}

        {extra}

        {logos.length > 0 && (
          <section aria-labelledby="quem-vende" className="py-16 sm:py-20">
            <Container>
              <h2 id="quem-vende" className="display text-[clamp(1.9rem,3.6vw,2.6rem)] font-medium">
                Empresas que <span className="enfase text-[#9db3ff]">vendem com a Lone</span>
              </h2>
              <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-brand/55 bg-brand/25 sm:grid-cols-3 lg:grid-cols-6">
                {logos.slice(0, logos.length >= 6 ? 6 : logos.length).map((c) => (
                  <li key={c.src} className="flex h-24 items-center justify-center bg-night px-3 sm:h-28 sm:px-5">
                    <Image
                      src={c.src}
                      alt={c.nome}
                      width={c.w}
                      height={c.h}
                      sizes={`${c.w}px`}
                      className="max-w-full opacity-90"
                      style={{ width: c.w, height: "auto" }}
                    />
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-ink-soft">
                Mais de R$ 70 milhões em faturamento gerado para clientes, de Maricá a Macaé.{" "}
                <Link href="/#clientes" className="text-brand-ink underline underline-offset-4 hover:text-white">
                  Ver todos os clientes
                </Link>
              </p>
            </Container>
          </section>
        )}

        {pagina.depoimentos && (
          <section aria-labelledby="depoimentos" className="overflow-hidden bg-coal/75 py-16 sm:py-20">
            <Container>
              <h2 id="depoimentos" className="display text-[clamp(1.9rem,3.6vw,2.6rem)] font-medium">
                O que os <span className="enfase text-[#9db3ff]">clientes</span> falam
              </h2>
            </Container>
            <div className="mt-10">
              <TestimonialCarousel />
            </div>
          </section>
        )}

        {pagina.faq.length > 0 && (
          <section aria-labelledby="duvidas-pagina" className="py-16 sm:py-24">
            <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <h2 id="duvidas-pagina" className="display text-[clamp(1.9rem,3.6vw,2.6rem)] font-medium">
                Perguntas frequentes
              </h2>
              <div className="border-t border-white/10">
                {pagina.faq.map((d) => (
                  <details key={d.pergunta} className="group border-b border-white/10">
                    <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-lg font-semibold text-white transition-colors hover:text-brand-ink">
                      <h3 className="text-lg font-semibold">{d.pergunta}</h3>
                      <Plus
                        className="h-6 w-6 shrink-0 text-brand transition-transform duration-300 group-open:rotate-45"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="max-w-2xl pb-6 leading-relaxed text-ink-soft">{d.resposta}</p>
                  </details>
                ))}
              </div>
            </Container>
          </section>
        )}

        {relacionados.length > 0 && (
          <section aria-labelledby="veja-tambem" className="bg-coal/75 py-16 sm:py-20">
            <Container>
              <h2 id="veja-tambem" className="display text-[clamp(1.6rem,3vw,2.1rem)] font-medium">
                Veja também
              </h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relacionados.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      className="group flex h-full flex-col rounded-xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-brand/60 hover:bg-white/[0.05]"
                    >
                      <span className="font-semibold leading-snug text-white">{r.rotulo}</span>
                      <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">{r.texto}</span>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-ink group-hover:text-white">
                        Ler mais <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )}

        {topoDireita && (
          <section aria-labelledby="pedir-diagnostico" className="py-16 sm:py-24">
            <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div className="lg:self-center">
                <h2 id="pedir-diagnostico" className="display text-[clamp(1.9rem,3.8vw,2.8rem)] font-medium">
                  Quer ajuda pra chegar <span className="enfase text-[#9db3ff]">nesse número</span>?
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
                  No diagnóstico gratuito, um especialista da Lone olha seus anúncios, seu Instagram e
                  seu atendimento e monta o plano com a verba que faz sentido para a sua meta.
                </p>
              </div>
              <FormularioCartao />
            </Container>
          </section>
        )}

        {pagina.fontes && pagina.fontes.length > 0 && (
          <section aria-labelledby="fontes" className="py-12">
            <Container>
              <h2 id="fontes" className="text-lg font-semibold text-white">Fontes</h2>
              <ol className="mt-4 max-w-4xl space-y-3 text-sm leading-relaxed text-ink-soft">
                {pagina.fontes.map((f, i) => (
                  <li key={f.url + i} className="flex gap-3">
                    <span className="text-ink-mute tabular-nums">{i + 1}.</span>
                    <span>
                      {f.titulo}. {f.editora}, {f.ano}.{" "}
                      <a
                        href={f.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-brand-ink underline underline-offset-2 hover:text-white"
                      >
                        Ver fonte <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-xs text-ink-mute">Página revisada em {dataCurta(pagina.atualizado)}.</p>
            </Container>
          </section>
        )}

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </main>
      <Footer ctaHref="#formulario" />
    </>
  );
}

function dataCurta(iso: string) {
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

function SecaoView({
  secao: s,
  fontes,
  faixa,
}: {
  secao: Secao;
  fontes?: PaginaSeo["fontes"];
  faixa: boolean;
}) {
  const externo = s.link?.href.startsWith("http");
  return (
    <section id={s.id} aria-labelledby={`${s.id}-titulo`} className={`scroll-mt-[calc(var(--header-h)+16px)] py-16 sm:py-24 ${faixa ? "bg-coal/75" : ""}`}>
      <Container>
        <h2 id={`${s.id}-titulo`} className="display max-w-3xl text-[clamp(1.9rem,3.8vw,2.8rem)] font-medium">
          {s.enfase ? <ComEnfase texto={s.titulo} enfase={s.enfase} /> : s.titulo}
        </h2>

        {s.numeros && (
          <dl className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {s.numeros.map((n) => (
              <div key={n.rotulo} className="flex flex-col-reverse justify-end border-l-2 border-brand pl-4">
                <dt className="mt-2 text-sm leading-snug text-ink-soft">
                  {n.rotulo}
                  {n.fonte !== undefined && fontes?.[n.fonte] && (
                    <a href="#fontes" className="ml-1 text-ink-mute underline decoration-dotted underline-offset-2 hover:text-white">
                      [{n.fonte + 1}]
                      <span className="sr-only"> fonte: {fontes[n.fonte].editora}</span>
                    </a>
                  )}
                </dt>
                <dd className="display text-[clamp(1.9rem,3.2vw,2.6rem)] font-bold leading-none text-white">{n.valor}</dd>
              </div>
            ))}
          </dl>
        )}

        {s.paragrafos?.map((p) => (
          <p key={p.slice(0, 40)} className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">
            {p}
          </p>
        ))}

        {s.itens && (
          <ul className={`mt-10 grid gap-4 sm:grid-cols-2 ${s.itens.length === 4 ? "" : "lg:grid-cols-3"}`}>
            {s.itens.map((it) => (
              <li key={it.titulo} className="rounded-xl border border-white/10 bg-panel/60 p-6">
                <h3 className="font-semibold text-white">{it.titulo}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{it.texto}</p>
              </li>
            ))}
          </ul>
        )}

        {s.lista && (
          <ul className="mt-8 max-w-3xl space-y-3 text-lg text-ink-soft">
            {s.lista.map((l) => (
              <li key={l} className="flex gap-3">
                <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-ink" aria-hidden="true" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        )}

        {s.passos && (
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {s.passos.map((p, i) => (
              <li key={p.titulo} className="relative border-t border-white/15 pt-5">
                <span className="display text-sm font-semibold text-brand-ink tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-semibold text-white">{p.titulo}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{p.texto}</p>
              </li>
            ))}
          </ol>
        )}

        {s.link && (
          <p className="mt-10">
            {externo ? (
              <a
                href={s.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-ink hover:text-white"
              >
                {s.link.texto} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <Link href={s.link.href} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-ink hover:text-white">
                {s.link.texto} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </p>
        )}
      </Container>
    </section>
  );
}
