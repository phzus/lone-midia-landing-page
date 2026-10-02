import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ComEnfase } from "@/components/ui/ComEnfase";
import { CapaPost } from "@/components/blog/CapaPost";
import { POSTS, dataPorExtenso, minutosDeLeitura, type Bloco } from "@/lib/blog";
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
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.titulo, description: post.resumo, publishedTime: post.data },
  };
}

function Conteudo({ bloco }: { bloco: Bloco }) {
  switch (bloco.tipo) {
    case "h2":
      return <h2 className="display mt-12 text-[1.75rem] font-semibold text-white">{bloco.texto}</h2>;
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.titulo,
    description: post.resumo,
    datePublished: post.data,
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
    inLanguage: "pt-BR",
  };

  return (
    <>
      <Header />
      <main className="luz">
        <Container className="pt-12 pb-24 sm:pt-16">
          <article className="mx-auto max-w-[44rem]">
            <Link
              href="/blog"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-soft hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Todos os posts
            </Link>
            <p className="mt-6 text-sm text-ink-mute">
              <span className="font-semibold text-brand-ink">{post.tag}</span> ·{" "}
              {dataPorExtenso(post.data)} · {minutosDeLeitura(post)} min de leitura
            </p>
            <h1 className="display mt-4 text-[clamp(2.2rem,4.6vw,3.25rem)] font-medium">
              <ComEnfase texto={post.titulo} enfase={post.enfase} />
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-ink-soft">{post.resumo}</p>
            <CapaPost post={post} tamanho="grande" className="mt-10 aspect-[21/9] w-full rounded-2xl ring-1 ring-white/10" />

            <div className="mt-10 border-t border-white/10 pt-4 text-[1.13rem] leading-[1.75] text-[#d6ddf3]">
              {post.corpo.map((b, i) => (
                <Conteudo key={i} bloco={b} />
              ))}
            </div>

            <aside className="moldura mt-16 p-7 sm:p-9">
              <p className="display text-[1.7rem] font-medium">
                Quer isso aplicado na <span className="enfase text-[#9db3ff]">sua empresa</span>?
              </p>
              <p className="mt-3 text-ink-soft">
                O diagnóstico é gratuito e leva menos de um minuto para pedir. A gente te chama
                no WhatsApp em até 48 horas.
              </p>
              <div className="mt-6">
                <Button href="/#formulario" size="lg">
                  Quero meu diagnóstico
                </Button>
              </div>
            </aside>
          </article>
        </Container>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </main>
      <Footer />
    </>
  );
}
