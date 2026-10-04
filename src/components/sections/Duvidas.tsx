import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { DUVIDAS } from "@/lib/content";

type Duvida = { pergunta: string; resposta: string };

/** `itens`: a página de anúncio usa perguntas próprias; o padrão são as da home. */
export function Duvidas({ itens = DUVIDAS }: { itens?: readonly Duvida[] }) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: itens.map((d) => ({
      "@type": "Question",
      name: d.pergunta,
      acceptedAnswer: { "@type": "Answer", text: d.resposta },
    })),
  };

  return (
    <section id="duvidas" className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <h2 className="display text-[clamp(2.1rem,4.4vw,3.25rem)] font-medium">Perguntas frequentes</h2>
        <div className="border-t border-white/10">
          {itens.map((d) => (
            <details key={d.pergunta} className="group border-b border-white/10">
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-lg font-semibold text-white transition-colors hover:text-brand-ink">
                {d.pergunta}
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
  );
}
