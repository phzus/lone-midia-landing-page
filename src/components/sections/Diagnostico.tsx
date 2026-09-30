import Link from "next/link";
import { Lock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LeadForm } from "@/components/LeadForm";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { SITE, whatsappHref } from "@/lib/site";

const ETAPAS = [
  { titulo: "Preencha o formulário", texto: "Leva menos de um minuto." },
  {
    titulo: "A gente analisa",
    texto: "Um especialista olha seus anúncios, seu funil e seu comercial.",
  },
  {
    titulo: "Receba o diagnóstico",
    texto: "Em até 48h, pelo WhatsApp, com o que mudar pra vender mais.",
  },
];

export function Diagnostico() {
  return (
    <section id="diagnostico" className="relative bg-coal py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:pt-4">
          <p className="kicker">Diagnóstico gratuito</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,5vw,3.75rem)]">
            Dar o próximo passo leva{" "}
            <span className="text-brand-hi">menos de um minuto</span>
          </h2>

          <ol className="mt-10 space-y-7">
            {ETAPAS.map((e, i) => (
              <li key={e.titulo} className="flex gap-5">
                <span className="display grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-2xl text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="display text-2xl leading-tight">{e.titulo}</p>
                  <p className="mt-1 text-ink-soft">{e.texto}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-10 flex items-start gap-2 text-sm text-ink-mute">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" aria-hidden="true" />
            Para empresas que já faturam acima de R$ 100 mil por mês.
          </p>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-soft underline-offset-4 hover:text-white hover:underline"
          >
            <WhatsAppIcon className="h-4 w-4 text-success" />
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
