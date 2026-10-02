import { SITE } from "@/lib/site";
import { PAGINAS_SEO } from "@/lib/seo/registro";
import { POSTS } from "@/lib/blog";
import { CIDADES_LAGOS } from "@/lib/content";

// Resumo do site para buscadores de IA (padrão llms.txt): quem é a Lone, o que faz, onde atende e
// as páginas que respondem cada assunto. Gerado do mesmo registro do mapa do site.
export const dynamic = "force-static";

export function GET() {
  const grupo = (tipos: string[]) =>
    PAGINAS_SEO.filter((p) => tipos.includes(p.tipo))
      .map((p) => `- [${p.title}](${SITE.url}${p.caminho}): ${p.description}`)
      .join("\n");
  const texto = `# ${SITE.name}

> Agência (assessoria) de marketing e vendas da Região dos Lagos, RJ. Tráfego pago no Meta e no Google, Instagram (social media), consultoria comercial para o atendimento no WhatsApp e CRM (Âncora CRM), operados pelo mesmo time. Clientes em ${CIDADES_LAGOS.length} cidades: ${CIDADES_LAGOS.map((c) => c.nome).join(", ")}. Mais de R$ 70 milhões em faturamento gerado para clientes. Diagnóstico gratuito pelo formulário do site.

## Serviços e guias
${grupo(["servico", "ferramenta", "guia"])}

## Por cidade
${grupo(["hub", "cidade"])}

## Por segmento
${grupo(["segmento"])}

## Blog
${POSTS.map((p) => `- [${p.titulo}](${SITE.url}/blog/${p.slug}): ${p.resumo}`).join("\n")}

## Contato
- Site: ${SITE.url}
- WhatsApp: ${SITE.whatsappDisplay}
- Instagram: ${SITE.instagram}
`;
  return new Response(texto, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
