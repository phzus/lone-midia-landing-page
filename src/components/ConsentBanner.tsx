"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getConsent, setConsent } from "@/lib/consent";

/** Banner de cookies (LGPD). Só aparece se há medição configurada (Meta, GA ou ChatGPT Ads) e consentimento não definido. */
export function ConsentBanner() {
  const temMedicao = Boolean(
    process.env.NEXT_PUBLIC_META_PIXEL_ID || process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_OPENAI_PIXEL_ID,
  );
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (temMedicao) setShow(getConsent() === "unset");
  }, [temMedicao]);

  if (!show) return null;

  const decide = (v: "granted" | "denied") => {
    setConsent(v);
    setShow(false);
  };

  return (
    // Faixa fina (03/10/2026): a versão em cartão cobria o formulário na primeira tela do celular.
    <div className="fixed inset-x-0 bottom-0 z-[70] p-2 sm:p-4">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 rounded-xl border border-brand/50 bg-panel px-4 py-2.5 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.8)] sm:gap-5 sm:px-5 sm:py-3">
        <p className="text-xs leading-snug text-ink-soft sm:text-sm">
          Usamos cookies para medir as visitas.{" "}
          <Link
            href="/politica-de-privacidade"
            className="text-brand-ink underline underline-offset-2"
          >
            Saiba mais
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => decide("denied")}
            className="min-h-10 rounded-full border border-white/15 px-3.5 py-2 text-xs font-semibold text-ink-soft transition hover:bg-white/5 sm:px-5 sm:text-sm"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => decide("granted")}
            className="min-h-10 rounded-full bg-brand px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-brand-hi sm:px-5 sm:text-sm"
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}
