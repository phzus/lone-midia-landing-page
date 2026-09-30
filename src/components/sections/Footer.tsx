import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { WhatsAppIcon, InstagramIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS, SITE, whatsappHref } from "@/lib/site";

export function Footer() {
  return (
    <footer>
      <section className="bg-brand py-16 sm:py-20" aria-labelledby="chamada-final">
        <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <h2 id="chamada-final" className="display max-w-3xl text-[clamp(2.4rem,5.5vw,4.25rem)] text-white">
              O mercado não espera. Seu concorrente também não.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-on-brand-soft">
              Enquanto você decide, o lead que era seu está respondendo o anúncio
              de outro. Comece pelo diagnóstico: é gratuito e mostra onde sua
              receita está vazando.
            </p>
          </div>
          <Button href="#formulario" variant="inverse" size="lg" className="shrink-0">
            Quero meu diagnóstico gratuito
          </Button>
        </Container>
      </section>

      <div className="bg-night pt-16 pb-10">
        <Container>
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <Image
                src="/brand/logo.png"
                alt="Lone Mídia"
                width={220}
                height={42}
                className="h-auto w-[200px]"
              />
              <p className="mt-5 max-w-sm text-ink-soft">
                Cada anúncio tem um propósito. Cada palavra, uma função.
              </p>
            </div>

            <nav aria-label="Rodapé">
              <p className="font-display text-lg font-bold uppercase tracking-[0.06em] text-white">Navegue</p>
              <ul className="mt-4 space-y-1">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="inline-flex min-h-11 items-center text-ink-soft hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <Link href="/politica-de-privacidade" className="inline-flex min-h-11 items-center text-ink-soft hover:text-white">
                    Política de Privacidade
                  </Link>
                </li>
              </ul>
            </nav>

            <div>
              <p className="font-display text-lg font-bold uppercase tracking-[0.06em] text-white">Fale com a Lone</p>
              <ul className="mt-4 space-y-1">
                <li>
                  <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 text-ink-soft hover:text-white">
                    <WhatsAppIcon className="h-5 w-5 text-success" />
                    {SITE.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 text-ink-soft hover:text-white">
                    <InstagramIcon className="h-5 w-5" />
                    @lonemidia
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center gap-3 text-ink-soft hover:text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                    {SITE.email}
                  </a>
                </li>
              </ul>
              <a
                href={SITE.ancoraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/15 py-1.5 pr-4 pl-1.5 text-sm text-ink-soft transition hover:border-brand hover:text-white"
              >
                <Image src="/parceiros/ancora.png" alt="" width={28} height={28} className="rounded-full" />
                Âncora CRM · o CRM do método Lone Growth
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-ink-mute sm:flex-row sm:items-center sm:justify-between">
            <p>Lone Mídia © {new Date().getFullYear()}. Todos os direitos reservados.</p>
            <a href="#inicio" className="inline-flex min-h-11 items-center gap-2 hover:text-white">
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
              Voltar ao topo
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
