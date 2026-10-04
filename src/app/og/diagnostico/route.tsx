import { cartaoOg } from "@/lib/og";

// Imagem de compartilhamento da página de anúncio (aparece quando o link vai no WhatsApp ou numa rede).
export const dynamic = "force-static";

export async function GET() {
  return cartaoOg({
    titulo: "Diagnóstico gratuito de marketing e vendas para a sua empresa",
    enfase: "Diagnóstico gratuito",
    selo: "Para empresas acima de R$ 100 mil/mês",
    rodape: "Lone Mídia · marketing e vendas",
    endereco: "diagnostico.lonemidia.com",
  });
}
