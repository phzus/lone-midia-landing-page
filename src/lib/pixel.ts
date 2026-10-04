// Eventos de medição (client): Meta Pixel e Google Analytics. O carregamento de cada um é
// controlado pelo consentimento nos componentes MetaPixel e GoogleAnalytics; aqui só
// disparamos se o script já estiver na página.
declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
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
}

/** Clique em "Falar agora no WhatsApp" depois do cadastro: evento padrão "Contact" da Meta. */
export function trackContact(): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "contact", { method: "whatsapp" });
  window.fbq?.("track", "Contact", { content_name: "WhatsApp pos-formulario" });
}

export {};
