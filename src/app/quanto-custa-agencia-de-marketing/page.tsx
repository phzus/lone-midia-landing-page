import { PaginaSeoView } from "@/components/seo/PaginaSeoView";
import { metadataDaPagina } from "@/lib/seo/metadata";
import { GUIA_PRECO } from "@/lib/seo/guias";

export const metadata = metadataDaPagina(GUIA_PRECO);

export default function Page() {
  return <PaginaSeoView pagina={GUIA_PRECO} migalhas={[{ nome: "Quanto custa uma agência de marketing" }]} />;
}
