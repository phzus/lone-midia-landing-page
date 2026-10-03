import { SITE } from "@/lib/site";
import { ArteBanner } from "./ArteBanner";

/** "Pronto para a sua empresa vender mais?" (arte de 03/10/2026). Na home fica logo depois dos
 *  depoimentos; nas outras páginas, em cima do rodapé. */
export function ChamadaFinal({ ctaHref = "/#formulario" }: { ctaHref?: string }) {
  return (
    <ArteBanner
      id="chamada-final"
      titulo="Pronto para a sua empresa vender mais?"
      src="/chamada/pronto-para-vender-mais.webp"
      alt="Pedir meu diagnóstico gratuito: leva menos de 1 minuto. Mais de 200 clientes atendidos."
      textoCelular={`O diagnóstico é gratuito e leva menos de 1 minuto para pedir. A gente te chama no WhatsApp ${SITE.prazoResposta}.`}
      ctaHref={ctaHref}
    />
  );
}
