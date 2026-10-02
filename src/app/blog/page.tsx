import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";
import { ComEnfase } from "@/components/ui/ComEnfase";
import { CapaPost } from "@/components/blog/CapaPost";
import { POSTS, dataPorExtenso, minutosDeLeitura } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — marketing, vendas e IA",
  description:
    "Conteúdo da Lone Mídia sobre anúncios, Instagram, atendimento que vende e uso de IA no marketing de empresas da Região dos Lagos.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="bg-night/40">
        <Container className="pt-16 pb-24 sm:pt-20">
          <p className="kicker">Blog da Lone</p>
          <h1 className="display mt-4 max-w-3xl text-[clamp(2.4rem,5vw,3.75rem)] font-medium">
            Marketing, vendas e <span className="enfase text-[#9db3ff]">IA</span>, sem enrolação
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink-soft">
            O que a gente aprende operando anúncio, conteúdo, atendimento e CRM de empresas
            de verdade, explicado sem jargão.
          </p>

          <ul className="mt-14 divide-y divide-white/10 border-y border-white/10">
            {POSTS.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group grid gap-5 py-8 sm:grid-cols-[13rem_1fr] sm:items-center sm:gap-8"
                >
                  <CapaPost post={p} tamanho="media" className="aspect-[16/10] w-full rounded-xl ring-1 ring-white/10" />
                  <span>
                    <span className="text-sm text-ink-mute">
                      <span className="font-semibold text-brand-ink">{p.tag}</span> · {dataPorExtenso(p.data)} ·{" "}
                      {minutosDeLeitura(p)} min de leitura
                    </span>
                    <span className="mt-2 block text-2xl font-semibold leading-snug text-white group-hover:text-[#dce4ff]">
                      <ComEnfase texto={p.titulo} enfase={p.enfase} />
                    </span>
                    <span className="mt-2 block max-w-2xl leading-relaxed text-ink-soft">{p.resumo}</span>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white">
                      Ler matéria
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </main>
      <Footer />
    </>
  );
}
