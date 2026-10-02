import { PaginaSeoView } from "@/components/seo/PaginaSeoView";
import { metadataDaPagina } from "@/lib/seo/metadata";
import { paginaSeo } from "@/lib/seo/registro";

const pagina = paginaSeo("/social-media")!;

export const metadata = metadataDaPagina(pagina);

export default function Page() {
  return <PaginaSeoView pagina={pagina} migalhas={[{ nome: "Social media" }]} />;
}
