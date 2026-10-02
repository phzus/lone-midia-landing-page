import { cartaoOg } from "@/lib/og";
import { PAGINAS_SEO } from "@/lib/seo/registro";

// Imagem de compartilhamento das páginas de SEO: /og/p/trafego-pago, /og/p/agencia-de-marketing/cabo-frio…
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return PAGINAS_SEO.map((p) => ({ caminho: p.caminho.split("/").filter(Boolean) }));
}

const SELO = { servico: "Serviço", segmento: "Segmento", cidade: "Região dos Lagos", hub: "Região dos Lagos", ferramenta: "Ferramenta grátis", guia: "Guia" } as const;

export async function GET(_req: Request, { params }: { params: Promise<{ caminho: string[] }> }) {
  const { caminho } = await params;
  const p = PAGINAS_SEO.find((x) => x.caminho === `/${caminho.join("/")}`) ?? PAGINAS_SEO[0];
  return cartaoOg({
    titulo: p.h1,
    enfase: p.enfase,
    selo: SELO[p.tipo],
    rodape: "Lone Mídia · marketing e vendas",
    endereco: `lonemidia.com${p.caminho}`,
  });
}
