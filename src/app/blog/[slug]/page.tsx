import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ComEnfase } from "@/components/ui/ComEnfase";
import { CapaPost } from "@/components/blog/CapaPost";
import {
  POSTS,
  dataPorExtenso,
  idDoTitulo,
  minutosDeLeitura,
  relacionados,
  sumario,
  type Bloco,
} from "@/lib/blog";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.titulo,
    description: post.resumo,
    keywords: post.palavraChave ? [post.palavraChave] : undefined,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.titulo,
      description: post.resumo,
      publishedTime: post.data,
      modifiedTime: post.atualizado ?? post.data,
      authors: [post.autor],
      images: [{ url: `/og/blog/${post.slug}`, width: 1200, height: 630, alt: post.titulo }],
    },
    twitter: { card: "summary_large_image", images: [`/og/blog/${post.slug}`] },
  };
}

function Conteudo({ bloco }: { bloco: Bloco }) {
  switch (bloco.tipo) {
    case "h2":
      return (
        <h2
          id={idDoTitulo(bloco.texto)}
          className="display mt-12 scroll-mt-[calc(var(--header-h)+16px)] text-[1.75rem] font-semibold text-white"
        >
          {bloco.texto}
        </h2>
      );
    case "lista":
      return (
        <ul className="mt-5 space-y-3">
          {bloco.itens.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-ink" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "destaque":
      return (
        <p className="mt-10 rounded-md bg-brand px-6 py-5 text-xl font-semibold leading-snug text-white">
          {bloco.texto}
        </p>
      );
    default:
      return <p className="mt-5">{bloco.texto}</p>;
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const indice = sumario(post);
  const proximos = relacionados(post);
  const url = `${SITE.url}/blog/${post.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.titulo,
      description: post.resumo,
      datePublished: post.data,
      dateModified: post.atualizado ?? post.data,
      image: `${SITE.url}/og/blog/${post.slug}`,
      author: { "@type": "Organization", name: post.autor, url: SITE.url },
      publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
      mainEntityOfPage: url,
      keywords: post.palavraChave,
      inLanguage: "pt-BR",
      citation: post.fontes?.map((f) => f.url),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.titulo, item: url },
      ],
    },
  ];

  return (
    <>
      <Header />
      <main className="bg-night/60">
        <Container className="pt-12 pb-24 sm:pt-16">
          <article className="mx-auto max-w-[44rem]">
            <nav aria-label="Você está em" className="text-sm text-ink-mute">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-white">Início</Link>
                </li>
                <li aria-hidden="true">›</li>
                <li>
                  <Link href="/blog" className="hover:text-white">Blog</Link>
                </li>
                <li aria-hidden="true">›</li>
                <li className="text-ink-soft">{post.tag}</li>
              </ol>
            </nav>
            <p className="mt-6 text-sm text-ink-mute">
              <span className="font-semibold text-brand-ink">{post.tag}</span> ·{" "}
              {dataPorExtenso(post.data)} · {minutosDeLeitura(post)} min de leitura
              {post.atualizado && post.atualizado !== post.data && (
                <> · atualizado em {dataPorExtenso(post.atualizado)}</>
              )}
            </p>
            <h1 className="display mt-4 text-[clamp(2.2rem,4.6vw,3.25rem)] font-medium">
              <ComEnfase texto={post.titulo} enfase={post.enfase} />
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-ink-soft">{post.resumo}</p>
            <CapaPost
              post={post}
              tamanho="grande"
              className="mt-10 aspect-[21/9] w-full rounded-2xl ring-1 ring-white/10"
            />

            {indice.length > 2 && (
              <nav aria-label="Neste post" className="mt-10 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-sm font-semibold text-white">Neste post</p>
                <ol className="mt-3 space-y-1.5 text-[0.95rem]">
                  {indice.map((h, i) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="text-ink-soft underline-offset-4 hover:text-white hover:underline">
                        {i + 1}. {h.texto}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="mt-10 text-[1.13rem] leading-[1.75] text-[#d6ddf3]">
              {post.corpo.map((b, i) => (
                <Conteudo key={i} bloco={b} />
              ))}
            </div>

            {post.fontes && post.fontes.length > 0 && (
              <section aria-labelledby="fontes" className="mt-14 border-t border-white/10 pt-8">
                <h2 id="fontes" className="text-lg font-semibold text-white">Fontes</h2>
                <ol className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
                  {post.fontes.map((f, i) => (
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
              </section>
            )}

            <div className="mt-12 flex items-start gap-4 border-t border-white/10 pt-8">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand font-semibold text-white">
                LM
              </span>
              <p className="text-sm leading-relaxed text-ink-soft">
                <span className="block font-semibold text-white">{post.autor}</span>
                Assessoria de marketing e vendas da Região dos Lagos: tráfego pago, conteúdo,
                comercial e CRM operados pelo mesmo time.{" "}
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-ink underline underline-offset-2 hover:text-white"
                >
                  @lonemidia
                </a>
              </p>
            </div>

            <aside className="moldura mt-12 p-7 sm:p-9">
              <p className="display text-[1.7rem] font-medium">
                Quer isso aplicado na <span className="enfase text-[#9db3ff]">sua empresa</span>?
              </p>
              <p className="mt-3 text-ink-soft">
                O diagnóstico é gratuito e leva menos de um minuto para pedir. A gente te chama
                no WhatsApp {SITE.prazoResposta}.
              </p>
              <div className="mt-6">
                <Button href="/#formulario" size="lg">
                  Quero meu diagnóstico
                </Button>
              </div>
            </aside>

            {proximos.length > 0 && (
              <section aria-labelledby="leia-tambem" className="mt-14">
                <h2 id="leia-tambem" className="text-lg font-semibold text-white">Leia também</h2>
                <ul className="mt-5 grid gap-5 sm:grid-cols-2">
                  {proximos.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className="group block">
                        <CapaPost
                          post={p}
                          tamanho="media"
                          className="aspect-[16/9] w-full rounded-xl ring-1 ring-white/10"
                        />
                        <span className="mt-3 block text-xs font-semibold text-brand-ink">{p.tag}</span>
                        <span className="mt-1 block font-semibold leading-snug text-white group-hover:text-[#dce4ff]">
                          {p.titulo}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <Link
              href="/blog"
              className="mt-12 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-soft hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Todos os posts
            </Link>
          </article>
        </Container>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </main>
      <Footer />
    </>
  );
}
