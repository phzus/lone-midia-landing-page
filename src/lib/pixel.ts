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

/** Cadastro confirmado pelo servidor (nunca no clique). Vai com ramo, faixa e se é qualificado (acima
 *  de R$ 100 mil/mês), para criar no Gerenciador de Eventos a conversão "Lead qualificado"
 *  (Lead com qualificado = sim) e otimizar o anúncio por ela quando houver volume. */
export function trackLead(eventId: string, segmento?: string, faturamento?: string): void {
  if (typeof window === "undefined") return;
  const qualificado = faturamento ? faturamento !== "ate_100k" : undefined;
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
  if (typeof window.fbq !== "function") return;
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
