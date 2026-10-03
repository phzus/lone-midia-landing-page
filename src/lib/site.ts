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
  // Dados da empresa: os mesmos dos contratos (lone-os, lib/contracts/contratada.ts) e da ficha do
  // Google. Nome, endereço e telefone iguais em todo lugar ajudam a busca local.
  razaoSocial: "LM Assessoria e Marketing Ltda",
  cnpj: "62.074.361/0001-30",
  endereco: {
    rua: "Av. Getúlio Vargas, 221, sala 403",
    bairro: "Centro",
    cidade: "Araruama",
    uf: "RJ",
    cep: "28979-129",
  },
  // Nota da ficha do Google conferida em 02/10/2026. Atualizar quando mudar (docs/PERFIL-GOOGLE.md).
  google: {
    nota: "4,8",
    avaliacoes: 18,
    url: "https://www.google.com/maps/search/?api=1&query=Lone%20M%C3%ADdia%20Araruama",
  },
  // Prazo prometido para o primeiro contato depois do formulário (Roberto, 03/10/2026: "menos de
  // 4h"). "Úteis" porque o time atende de segunda a sexta, das 8h às 18h (horário da ficha do Google).
  prazoResposta: "em menos de 4 horas úteis",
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
