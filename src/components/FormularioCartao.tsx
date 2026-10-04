import Link from "next/link";
import { cn } from "@/lib/cn";
import { LeadForm } from "@/components/LeadForm";
import type { SEGMENTOS } from "@/lib/content";

/** Cartão branco do formulário de diagnóstico + nota de LGPD. Um por página, com `id="formulario"`
 *  (é para onde apontam o botão do topo e as chamadas). Usado no topo da home e nas páginas de
 *  cidade, serviço e segmento — o pedido sai da própria página, e o `landingPath` do envio diz
 *  na planilha de qual página veio. */
export function FormularioCartao({
  className,
  etapas,
  segmentoInicial,
}: {
  className?: string;
  etapas?: boolean;
  segmentoInicial?: (typeof SEGMENTOS)[number];
}) {
  return (
    <div id="formulario" className={cn("scroll-mt-[calc(var(--header-h)+16px)]", className)}>
      <div className="rounded-2xl bg-white p-6 text-night shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75)] sm:p-8">
        <LeadForm etapas={etapas} segmentoInicial={segmentoInicial} />
      </div>
      <p className="mt-4 px-1 text-xs leading-relaxed text-ink-mute">
        Seus dados ficam com a Lone: não vendemos nem compartilhamos com terceiros.
        Tratamos tudo conforme a LGPD; veja a{" "}
        <Link
          href="/politica-de-privacidade"
          className="text-ink-soft underline underline-offset-2 hover:text-white"
        >
          Política de Privacidade
        </Link>
        .
      </p>
    </div>
  );
}
