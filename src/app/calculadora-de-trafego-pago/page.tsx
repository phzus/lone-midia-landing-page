import { PaginaSeoView } from "@/components/seo/PaginaSeoView";
import { CalculadoraTrafego } from "@/components/seo/CalculadoraTrafego";
import { metadataDaPagina } from "@/lib/seo/metadata";
import { CALCULADORA } from "@/lib/seo/ferramentas";

export const metadata = metadataDaPagina(CALCULADORA);

export default function Page() {
  return (
    <PaginaSeoView
      pagina={CALCULADORA}
      migalhas={[{ nome: "Calculadora de tráfego pago" }]}
      topoDireita={<CalculadoraTrafego />}
    />
  );
}
