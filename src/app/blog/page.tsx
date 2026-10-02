import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";
import { ComEnfase } from "@/components/ui/ComEnfase";
import { POSTS, dataPorExtenso, minutosDeLeitura } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — marketing, vendas e IA",
  description:
    "Conteúdo da Lone Mídia sobre anúncios, Instagram, atendimento que vende e uso de IA no marketing de empresas da Região dos Lagos.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="luz">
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
                  className="group grid gap-3 py-8 transition-colors md:grid-cols-[12rem_1fr_auto] md:items-baseline md:gap-8"
                >
                  <span className="text-sm text-ink-mute">
                    <span className="font-semibold text-brand-ink">{p.tag}</span> ·{" "}
                    {dataPorExtenso(p.data)}
                  </span>
                  <span>
                    <span className="block text-2xl font-semibold leading-snug text-white group-hover:text-[#dce4ff]">
                      <ComEnfase texto={p.titulo} enfase={p.enfase} />
                    </span>
                    <span className="mt-2 block max-w-2xl leading-relaxed text-ink-soft">{p.resumo}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                    {minutosDeLeitura(p)} min
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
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
