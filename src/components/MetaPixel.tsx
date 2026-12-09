"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { getConsent, CONSENT_EVENT } from "@/lib/consent";

/* Clique do anúncio (fbc): quem chega por anúncio traz `fbclid` na URL. Se o cookie `_fbc` não
   existe (ou é de outro clique), monta `fb.1.<ms>.<fbclid>` antes do init, para o Lead sair ligado
   ao clique no pixel e no espelho pelo servidor. O fbclid fica na sessão, porque o cadastro pode
   acontecer depois de a pessoa trocar de página. Sem barra invertida: o trecho vive num template. */
const FBC_DO_FBCLID = `(function(){try{var k='lone_fbclid',q=new URLSearchParams(location.search).get('fbclid');
if(q)sessionStorage.setItem(k,JSON.stringify({v:q,t:Date.now()}));
var s=JSON.parse(sessionStorage.getItem(k)||'null');if(!s||!s.v)return;
var c=document.cookie.split('; ').filter(function(x){return x.indexOf('_fbc=')===0})[0];
if(c&&c.slice(-s.v.length)===s.v)return;
var h=location.hostname,d=(h==='lonemidia.com'||h.slice(-14)==='.lonemidia.com')?'; domain=.lonemidia.com':'';
document.cookie='_fbc=fb.1.'+s.t+'.'+s.v+'; path=/; max-age=7776000; SameSite=Lax'+d;}catch(e){}})();`;

/** Meta Pixel — modelo opt-out: carrega por padrão (se o ID estiver configurado)
 *  e só NÃO carrega se o visitante recusar. Ao recusar depois de já ter carregado,
 *  revoga o consentimento p/ interromper novos eventos. */
export function MetaPixel() {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const sync = () => setAllowed(getConsent() !== "denied");
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  useEffect(() => {
    if (!allowed && typeof window.fbq === "function") {
      window.fbq("consent", "revoke");
    }
  }, [allowed]);

  if (!pixelId || !allowed) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
${FBC_DO_FBCLID}
fbq('init','${pixelId}');fbq('track','PageView');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}
