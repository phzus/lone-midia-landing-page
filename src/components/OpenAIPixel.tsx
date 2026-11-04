"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { getConsent, CONSENT_EVENT } from "@/lib/consent";

/** Pixel de medição do ChatGPT Ads (OpenAI) — SDK `oaiq`.
 *
 *  É um pixel SEPARADO do Meta: ID próprio, criado na aba Conversões do OpenAI Ads Manager,
 *  e sem relação nenhuma com o ID do Facebook. Confundir os dois foi o que travou a
 *  configuração em 04/11/2026.
 *
 *  OPT-IN, igual ao GoogleAnalytics e ao contrário do MetaPixel: só carrega depois do
 *  "Aceitar" no banner. A escolha é deliberada — os Termos de Conversão da OpenAI exigem que o
 *  anunciante declare ter obtido os consentimentos necessários para enviar dados de pessoas,
 *  e o pixel manda correspondência avançada (e-mail e telefone com hash) quando encontra.
 *  Carregar antes do aceite seria declarar uma coisa e fazer outra.
 *
 *  Sem NEXT_PUBLIC_OPENAI_PIXEL_ID configurado, não faz nada. */
export function OpenAIPixel() {
  const pixelId = process.env.NEXT_PUBLIC_OPENAI_PIXEL_ID;
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const sync = () => setAllowed(getConsent() === "granted");
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  // Recusou depois de ter aceitado: `consent false` apaga os dois cookies do SDK.
  useEffect(() => {
    if (!allowed && typeof window.oaiq === "function") {
      window.oaiq("consent", false);
    }
  }, [allowed]);

  if (!pixelId || !allowed) return null;

  return (
    <Script id="openai-pixel" strategy="afterInteractive">
      {`(function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;
var js=d.createElement(s);js.async=true;js.src=u;var f=d.getElementsByTagName(s)[0];
f.parentNode.insertBefore(js,f)})(window,document,'script','https://bzrcdn.openai.com/sdk/oaiq.min.js');
oaiq('consent',true);
oaiq('init',{pixelId:'${pixelId}'});
oaiq('measure','page_viewed');`}
    </Script>
  );
}
