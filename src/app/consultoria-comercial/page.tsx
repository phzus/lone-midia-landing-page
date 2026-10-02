import { PaginaSeoView } from "@/components/seo/PaginaSeoView";
import { metadataDaPagina } from "@/lib/seo/metadata";
import { paginaSeo } from "@/lib/seo/registro";

const pagina = paginaSeo("/consultoria-comercial")!;

export const metadata = metadataDaPagina(pagina);

export default function Page() {
  return <PaginaSeoView pagina={pagina} migalhas={[{ nome: "Consultoria comercial" }]} />;
}
