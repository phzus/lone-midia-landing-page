import { faturamentoQualificado } from "@/lib/content";

// Eventos de medição (client): Meta Pixel, Google Analytics e Pixel do ChatGPT Ads. O
// carregamento de cada um é controlado pelo consentimento no seu componente (MetaPixel,
// GoogleAnalytics, OpenAIPixel); aqui só disparamos se o script já estiver na página — por isso
// todo disparo é opcional (`?.`) e nenhum deles quebra se o outro não carregou.
declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    oaiq?: (...args: unknown[]) => void;
  }
}

/** Cadastro confirmado pelo servidor (nunca no clique). Vai com ramo, faixa e se é qualificado (a partir
 *  de R$ 100 mil/mês). Na Meta, o evento "Lead" só dispara para quem passa no corte: é por ele que
 *  as campanhas otimizam, e cadastro abaixo do corte ensinava a Meta a trazer mais empresa pequena.
 *  Abaixo do corte vira "CadastroAbaixoICP" (só relatório). O GA4 segue recebendo todo cadastro. */
export type LeadContato = { email?: string; whatsapp?: string; nome?: string };

/** Correspondência avançada da Meta: o pixel faz o hash no navegador antes de enviar, e o espelho
 *  do pixel pelo servidor (Conversions API) recebe os mesmos dados. Sem o telefone o Lead só casava
 *  por e-mail, IP e navegador. */
function dadosDeCorrespondencia({ email, whatsapp, nome }: LeadContato): Record<string, string> {
  const dados: Record<string, string> = { country: "br" };
  if (email) dados.em = email.trim().toLowerCase();
  const digitos = whatsapp?.replace(/\D/g, "");
  if (digitos) dados.ph = digitos.startsWith("55") && digitos.length > 11 ? digitos : `55${digitos}`;
  const partes = nome?.trim().toLowerCase().split(/\s+/).filter(Boolean) ?? [];
  if (partes[0]) dados.fn = partes[0];
  if (partes.length > 1) dados.ln = partes[partes.length - 1];
  return dados;
}

export function trackLead(eventId: string, segmento?: string, faturamento?: string, contato: LeadContato = {}): void {
  if (typeof window === "undefined") return;
  const qualificado = faturamento ? faturamentoQualificado(faturamento) : undefined;
  // Evento recomendado do GA4 para pedido de contato; vira "conversão principal" no painel do GA.
  window.gtag?.("event", "generate_lead", { currency: "BRL", lead_source: "formulario", segmento, faturamento, qualificado });
  /* ChatGPT Ads: `lead_created` é o nome padrão da OpenAI para cadastro — usar o nome deles é o
     que permite escolher o evento como objetivo da campanha sem configuração extra. O mesmo
     `eventId` vai nos três: se um dia entrar o envio pelo servidor (Conversions API), a OpenAI
     deduplica por ele em vez de contar a mesma pessoa duas vezes. */
  // `type: "customer_action"` é o que o próprio Ads Manager manda no snippet da conversão
  // "Diagnóstico solicitado" — não invente outro valor aqui, ou o evento não casa.
  window.oaiq?.("measure", "lead_created", { type: "customer_action", currency: "BRL" }, { event_id: eventId });
  if (qualificado) {
    window.oaiq?.("measure", "custom", { type: "custom" }, { custom_event_name: "lead_qualificado", event_id: `${eventId}-q` });
  }
  if (qualificado) window.gtag?.("event", "qualify_lead", { currency: "BRL", segmento, faturamento });
  if (typeof window.fbq !== "function") return;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  if (pixelId) window.fbq("init", pixelId, dadosDeCorrespondencia(contato));
  if (qualificado === false) {
    window.fbq("trackCustom", "CadastroAbaixoICP", { content_category: segmento, faturamento }, { eventID: eventId });
    return;
  }
  window.fbq(
    "track",
    "Lead",
    {
      currency: "BRL",
      content_name: "Diagnostico Gratuito",
      content_category: segmento,
      faturamento,
      qualificado: qualificado === undefined ? undefined : qualificado ? "sim" : "nao",
    },
    { eventID: eventId },
  );
  if (qualificado) window.fbq("trackCustom", "LeadQualificado", { content_category: segmento, faturamento }, { eventID: `${eventId}-q` });
}

/** Avanço no formulário em etapas da página de anúncio (mostra onde as pessoas desistem). */
export function trackEtapa(etapa: number): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "form_etapa", { etapa });
  window.fbq?.("trackCustom", "FormEtapa", { etapa });
  window.oaiq?.("measure", "custom", { type: "custom" }, { custom_event_name: `form_etapa_${etapa}` });
}

/** Clique em "Falar agora no WhatsApp" depois do cadastro: evento padrão "Contact" da Meta. */
export function trackContact(): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "contact", { method: "whatsapp" });
  window.fbq?.("track", "Contact", { content_name: "WhatsApp pos-formulario" });
  window.oaiq?.("measure", "custom", { type: "custom" }, { custom_event_name: "contato_whatsapp" });
}

export {};
