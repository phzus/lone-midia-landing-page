// Configuração central do site. Valores sensíveis vêm de env (ver .env.example).

export const SITE = {
  name: "Lone Mídia",
  shortName: "Lone Mídia",
  // Domínio de produção: lonemidia.com redireciona para o www (307).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.lonemidia.com",
  // "agência de marketing" é o que o empresário digita no Google (ninguém busca "assessoria":
  // zero sugestões no autocompletar, docs/SEO-PESQUISA.md). Até ~155 caracteres.
  description:
    "Agência de marketing e vendas na Região dos Lagos: tráfego pago, Instagram, WhatsApp e CRM pelo mesmo time. Mais de R$ 70 milhões gerados para clientes.",
  locale: "pt_BR",
  email: "lonemidiamkt@gmail.com",
  instagram: "https://www.instagram.com/lonemidia/", // perfil verificado, conferido em 30/09/2026
  // Número oficial da Lone (E.164 sem +) — o mesmo que recebe o handoff da prospecção no lone-os.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5522981530700",
  whatsappDisplay: "(22) 98153-0700",
  whatsappMessage:
    "Olá! Vim pelo site da Lone Mídia e quero meu diagnóstico gratuito.",
  // âncoracrm.com em punycode — o domínio com acento quebra em alguns apps.
  ancoraUrl: "https://xn--ncoracrm-hza.com",
} as const;

export function whatsappHref(
  message: string = SITE.whatsappMessage,
  number: string = SITE.whatsappNumber,
): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// Caminhos absolutos ("/#…") para o menu funcionar também nas páginas do blog.
export const NAV_LINKS = [
  { label: "Soluções", href: "/#solucoes" },
  { label: "Clientes", href: "/#clientes" },
  { label: "Resultados", href: "/#resultados" },
  { label: "Blog", href: "/blog" },
  { label: "Dúvidas", href: "/#duvidas" },
] as const;
