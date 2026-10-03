import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { WhatsAppIcon, InstagramIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { SITE, whatsappHref } from "@/lib/site";
import { PAGINAS_SEO } from "@/lib/seo/registro";
import { ChamadaFinal } from "./ChamadaFinal";

/** `ctaHref`: páginas com formulário próprio passam "#formulario". `chamada={false}` quando a
 *  página já mostra a ChamadaFinal em outro lugar (a home põe logo depois dos depoimentos). */
export function Footer({ ctaHref = "/#formulario", chamada = true }: { ctaHref?: string; chamada?: boolean }) {
  // Links para as páginas de SEO: ajudam o Google a achar e entender as páginas de cidade,
  // serviço e segmento, e o visitante a ir direto ao que procura.
  const grupos = [
    { titulo: "Agência de marketing em", tipos: ["hub", "cidade"] },
    { titulo: "Serviços e guias", tipos: ["servico", "ferramenta", "guia"] },
    { titulo: "Marketing para", tipos: ["segmento"] },
  ].map((g) => ({ ...g, paginas: PAGINAS_SEO.filter((p) => g.tipos.includes(p.tipo)) }));

  // Rodapé enxuto (Roberto, 03/10/2026: "muito grande e muita informação"): sem a coluna
  // "Navegue", que repetia o menu do topo; contatos numa linha; links das páginas em texto corrido.
  const contato = "inline-flex min-h-10 items-center gap-2 text-ink-soft hover:text-white";

  return (
    <footer>
      {chamada && <ChamadaFinal ctaHref={ctaHref} />}

      <div className="bg-night/60 pt-12 pb-8">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <Image src="/brand/logo.png" alt="Lone Mídia" width={220} height={42} className="h-auto w-[160px]" />
              <div className="text-sm">
                <p className="text-ink-soft">Assessoria de marketing e vendas da Região dos Lagos.</p>
                {/* Mesmo endereço da ficha do Google e dos contratos. */}
                <p className="text-ink-mute">
                  {SITE.endereco.rua} · {SITE.endereco.bairro}, {SITE.endereco.cidade}/{SITE.endereco.uf}
                </p>
              </div>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
              <li>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={contato}>
                  <WhatsAppIcon className="h-4 w-4 text-success" />
                  {SITE.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={contato}>
                  <InstagramIcon className="h-4 w-4" />
                  @lonemidia
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className={contato}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <nav
            aria-label="Cidades, serviços e segmentos"
            className="mt-8 grid gap-6 border-t border-white/10 pt-8 md:grid-cols-3 md:gap-10"
          >
            {grupos.map((g) => (
              <div key={g.titulo}>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-mute">{g.titulo}</p>
                <ul className="mt-2 flex flex-wrap gap-x-4">
                  {g.paginas.map((p) => (
                    <li key={p.caminho}>
                      <Link href={p.caminho} className="inline-flex min-h-8 items-center text-sm text-ink-soft hover:text-white">
                        {p.rotulo}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-5 text-sm text-ink-mute sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <p>
              Lone Mídia © {new Date().getFullYear()} · {SITE.razaoSocial} · CNPJ {SITE.cnpj}
            </p>
            <Link href="/politica-de-privacidade" className="inline-flex min-h-10 items-center hover:text-white">
              Política de Privacidade
            </Link>
            <a
              href={SITE.ancoraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 hover:text-white"
            >
              <Image src="/parceiros/ancora.png" alt="" width={20} height={20} className="rounded-full" />
              Âncora CRM, o CRM que a Lone opera
            </a>
            <Link href="/" className="inline-flex min-h-10 items-center gap-2 hover:text-white sm:ml-auto">
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
              Voltar ao topo
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
