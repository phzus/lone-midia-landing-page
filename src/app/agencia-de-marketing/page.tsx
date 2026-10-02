import { PaginaSeoView } from "@/components/seo/PaginaSeoView";
import { TabelaCidades } from "@/components/seo/TabelaCidades";
import { metadataDaPagina } from "@/lib/seo/metadata";
import { HUB_REGIAO } from "@/lib/seo/cidades";

export const metadata = metadataDaPagina(HUB_REGIAO);

export default function Page() {
  return <PaginaSeoView pagina={HUB_REGIAO} migalhas={[{ nome: "Agência de marketing na Região dos Lagos" }]} extra={<TabelaCidades />} />;
}
