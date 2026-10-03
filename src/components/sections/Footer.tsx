import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { WhatsAppIcon, InstagramIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS, SITE, whatsappHref } from "@/lib/site";
import { PAGINAS_SEO } from "@/lib/seo/registro";

/** `ctaHref`: páginas com formulário próprio passam "#formulario". */
export function Footer({ ctaHref = "/#formulario" }: { ctaHref?: string }) {
  // Links para as páginas de SEO: ajudam o Google a achar e entender as páginas de cidade,
  // serviço e segmento, e o visitante a ir direto ao que procura.
  const grupos = [
    { titulo: "Agência de marketing em", tipos: ["hub", "cidade"] },
    { titulo: "Serviços e guias", tipos: ["servico", "ferramenta", "guia"] },
    { titulo: "Marketing para", tipos: ["segmento"] },
  ].map((g) => ({ ...g, paginas: PAGINAS_SEO.filter((p) => g.tipos.includes(p.tipo)) }));

  return (
    <footer>
      {/* Arte do time de design (Roberto, 03/10/2026), inteira e clicável: o botão "Entre em
          contato" faz parte da imagem. Abaixo de lg as letras pequenas da arte ficam ilegíveis,
          então a frase e o botão de verdade aparecem embaixo dela. */}
      <section className="py-14 sm:py-20" aria-labelledby="chamada-final">
        <Container>
          <h2 id="chamada-final" className="sr-only">
            Pronto para a sua empresa vender mais?
          </h2>
          <a
            href={ctaHref}
            className="group block overflow-hidden rounded-2xl shadow-[0_24px_60px_-20px_rgba(31,75,250,0.55)] ring-1 ring-white/10 transition-shadow duration-300 hover:ring-brand/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-night"
          >
            <Image
              src="/chamada/pronto-para-vender-mais.webp"
              alt="Pedir meu diagnóstico gratuito: leva menos de 1 minuto, e a Lone chama no WhatsApp em até 48 horas. Mais de 200 clientes atendidos."
              width={1912}
              height={823}
              sizes="(min-width: 1280px) 1216px, calc(100vw - 32px)"
              unoptimized
              className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </a>
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:hidden">
            <p className="max-w-xl text-ink-soft">
              O diagnóstico é gratuito e leva menos de 1 minuto para pedir. A gente te chama no
              WhatsApp em até 48 horas.
            </p>
            <Button href={ctaHref} size="lg" className="shrink-0">
              Quero meu diagnóstico
            </Button>
          </div>
        </Container>
      </section>

      <div className="bg-night/60 pt-16 pb-10">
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
                Assessoria de marketing e vendas. Tráfego pago, conteúdo,
                comercial e CRM na Região dos Lagos.
              </p>
            </div>

            <nav aria-label="Rodapé">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-mute">Navegue</p>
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
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-mute">Fale com a Lone</p>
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
                className="mt-6 inline-flex items-center gap-3 rounded-md border border-white/15 py-1.5 pr-4 pl-1.5 text-sm text-ink-soft transition hover:border-brand hover:text-white"
              >
                <Image src="/parceiros/ancora.png" alt="" width={28} height={28} className="rounded-full" />
                Âncora CRM · o CRM que a Lone opera
              </a>
            </div>
          </div>

          <nav aria-label="Cidades, serviços e segmentos" className="mt-14 grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
            {grupos.map((g) => (
              <div key={g.titulo}>
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-mute">{g.titulo}</p>
                <ul className={`mt-3 ${g.tipos.includes("cidade") ? "columns-2 gap-x-6" : ""}`}>
                  {g.paginas.map((p) => (
                    <li key={p.caminho} className="break-inside-avoid">
                      <Link href={p.caminho} className="inline-flex min-h-10 items-center text-sm text-ink-soft hover:text-white">
                        {p.rotulo}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-ink-mute sm:flex-row sm:items-center sm:justify-between">
            <p>Lone Mídia © {new Date().getFullYear()}. Todos os direitos reservados.</p>
            <Link href="/" className="inline-flex min-h-11 items-center gap-2 hover:text-white">
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
              Voltar ao topo
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
