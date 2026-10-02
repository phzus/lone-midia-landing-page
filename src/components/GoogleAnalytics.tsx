"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { getConsent, CONSENT_EVENT } from "@/lib/consent";

/** Google Analytics 4 — só carrega depois do "Aceitar" no banner, como a política de
 *  privacidade promete ("cookies de medição e marketing só com o seu consentimento").
 *  Sem NEXT_PUBLIC_GA_ID configurado, não faz nada.
 *
 *  Consequência: o GA conta só quem aceitou. Para saber quantas pessoas chegam pela busca do
 *  Google (o motivo do blog), a fonte é o Search Console, que conta tudo do lado do Google. */
export function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const sync = () => setAllowed(getConsent() === "granted");
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  // Recusou depois de ter aceitado: para de gravar cookie nesta mesma visita.
  useEffect(() => {
    if (!allowed && typeof window.gtag === "function") {
      window.gtag("consent", "update", { analytics_storage: "denied" });
    }
  }, [allowed]);

  if (!gaId || !allowed) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;
gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
gtag('js',new Date());gtag('config','${gaId}');`}
      </Script>
    </>
  );
}
