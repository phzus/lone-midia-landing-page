import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ComEnfase } from "@/components/ui/ComEnfase";
import { CapaPost } from "@/components/blog/CapaPost";
import { POSTS, dataPorExtenso } from "@/lib/blog";

/** Blog na home, no molde do "Blog posts/notícias" da V4: um post em destaque e a lista ao lado. */
export function BlogDestaque() {
  const [destaque, ...resto] = POSTS;
  const lista = resto.slice(0, 4);

  return (
    <section id="blog" className="py-20 sm:py-28">
      <Container>
        <div className="text-center">
          <Newspaper className="mx-auto h-8 w-8 text-brand" aria-hidden="true" />
          <h2 className="display mt-3 text-[clamp(2.1rem,4.4vw,3.25rem)] font-medium">
            Blog e <span className="enfase text-[#9db3ff]">conteúdos</span>
          </h2>
        </div>
        <div className="fio mt-6" />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
          <Link
            href={`/blog/${destaque.slug}`}
            className="group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-2xl ring-1 ring-brand/40"
          >
            <CapaPost post={destaque} tamanho="grande" className="absolute inset-0" />
            <div className="absolute inset-0 bg-linear-to-t from-night via-night/70 to-transparent" />
            <div className="relative p-6 sm:p-8">
              <span className="inline-block rounded bg-white px-3 py-1.5 text-xs font-bold tracking-[0.08em] text-brand uppercase">
                {destaque.tag}
              </span>
              <h3 className="mt-4 max-w-xl text-[clamp(1.6rem,3vw,2.2rem)] font-medium leading-tight text-white">
                <ComEnfase texto={destaque.titulo} enfase={destaque.enfase} />
              </h3>
              <p className="mt-3 text-sm text-ink-soft">{dataPorExtenso(destaque.data)}</p>
              <span className="mt-6 inline-flex min-h-12 items-center rounded-md bg-white px-8 font-semibold text-brand transition group-hover:bg-[#eef2ff]">
                Ler matéria
              </span>
            </div>
          </Link>

          <ul className="flex flex-col gap-5">
            {/* No celular, só 2 da lista (a home tinha ~15 telas; o resto está em "Ver todos os posts"). */}
            {lista.map((p, i) => (
              <li key={p.slug} className={i >= 2 ? "max-lg:hidden" : undefined}>
                <Link href={`/blog/${p.slug}`} className="group flex gap-4">
                  <CapaPost
                    post={p}
                    tamanho="mini"
                    className="aspect-[16/11] w-32 shrink-0 rounded-lg ring-1 ring-white/10 sm:w-40"
                  />
                  <span className="min-w-0">
                    <span className="inline-block rounded bg-white/90 px-2 py-0.5 text-[0.68rem] font-bold tracking-[0.08em] text-brand uppercase">
                      {p.tag}
                    </span>
                    <span className="mt-2 block text-[1.05rem] leading-snug text-ink-soft transition-colors group-hover:text-white">
                      {p.titulo}
                    </span>
                    <span className="mt-1.5 block text-xs text-ink-mute">{dataPorExtenso(p.data)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/blog"
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-white underline-offset-4 hover:underline"
          >
            Ver todos os posts <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
