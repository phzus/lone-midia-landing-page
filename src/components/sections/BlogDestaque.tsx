import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ComEnfase } from "@/components/ui/ComEnfase";
import { POSTS, minutosDeLeitura } from "@/lib/blog";

/** Os 3 posts mais recentes do blog, na home. */
export function BlogDestaque() {
  const posts = POSTS.slice(0, 3);
  return (
    <section id="blog" className="bg-coal py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="kicker">Blog</p>
            <h2 className="display mt-4 text-[clamp(2.1rem,4.4vw,3.25rem)] font-medium">
              Marketing, vendas e <span className="enfase text-[#9db3ff]">IA</span>, sem enrolação
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-white underline-offset-4 hover:underline"
          >
            Ver todos os posts <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-[20px] border border-brand/55 bg-brand/25 md:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug} className="bg-night">
              <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col p-7 transition-colors hover:bg-panel">
                <span className="text-sm font-semibold text-brand-ink">
                  {p.tag} · {minutosDeLeitura(p)} min de leitura
                </span>
                <h3 className="mt-4 text-[1.35rem] font-semibold leading-snug text-white">
                  <ComEnfase texto={p.titulo} enfase={p.enfase} />
                </h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{p.resumo}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-white">
                  Ler o post
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
