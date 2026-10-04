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

export function trackLead(eventId: string, segmento?: string): void {
  if (typeof window === "undefined") return;
  // Evento recomendado do GA4 para pedido de contato; vira "conversão principal" no painel do GA.
  window.gtag?.("event", "generate_lead", { currency: "BRL", lead_source: "formulario", segmento });
  if (typeof window.fbq !== "function") return;
  window.fbq(
    "track",
    "Lead",
    { currency: "BRL", content_name: "Diagnostico Gratuito", content_category: segmento },
    { eventID: eventId },
  );
}

/** Clique em "Falar agora no WhatsApp" depois do cadastro: evento padrão "Contact" da Meta. */
export function trackContact(): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "contact", { method: "whatsapp" });
  window.fbq?.("track", "Contact", { content_name: "WhatsApp pos-formulario" });
}

export {};
