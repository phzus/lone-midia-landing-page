import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LeadForm } from "@/components/LeadForm";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { SITE, whatsappHref } from "@/lib/site";

const ETAPAS = [
  "Preencha o formulário",
  "A gente te chama no WhatsApp",
  "Diagnóstico gratuito em até 48h",
];

export function Diagnostico() {
  return (
    <section id="diagnostico" className="luz relative py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <h2 className="display text-[clamp(2.4rem,5vw,3.75rem)]">
            Dar o próximo passo leva{" "}
            <span className="tarja mt-2">menos de um minuto</span>
          </h2>
          <div className="fio mt-8 max-w-sm" />
          <ol className="mt-8 space-y-5">
            {ETAPAS.map((e, i) => (
              <li key={e} className="flex items-center gap-4">
                <span className="display grid h-12 w-12 shrink-0 place-items-center rounded-md bg-brand text-2xl text-white">
                  {i + 1}
                </span>
                <span className="display text-2xl leading-tight">{e}</span>
              </li>
            ))}
          </ol>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-11 items-center gap-2 font-semibold text-ink-soft underline-offset-4 hover:text-white hover:underline"
          >
            <WhatsAppIcon className="h-5 w-5 text-success" />
            Prefere falar agora? {SITE.whatsappDisplay}
          </a>
        </div>

        <div id="formulario" className="scroll-mt-[calc(var(--header-h)+16px)]">
          <div className="moldura p-6 sm:p-8">
            <LeadForm />
          </div>
          <p className="mt-4 px-1 text-xs leading-relaxed text-ink-mute">
            Seus dados ficam com a Lone: não vendemos nem compartilhamos com
            terceiros. Tratamos tudo conforme a LGPD; veja a{" "}
            <Link
              href="/politica-de-privacidade"
              className="text-ink-soft underline underline-offset-2 hover:text-white"
            >
              Política de Privacidade
            </Link>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
