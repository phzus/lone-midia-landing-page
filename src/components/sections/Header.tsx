"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE, whatsappHref } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/** Barra azul fixa — o equivalente da faixa vermelha da V4. */
export function Header() {
  const [open, setOpen] = useState(false);
  const barraRef = useRef<HTMLDivElement>(null);
  const abrirRef = useRef<HTMLButtonElement>(null);
  const fecharRef = useRef<HTMLButtonElement>(null);

  // Menu aberto é modal de verdade: o resto da página fica inerte e o foco entra e volta.
  useEffect(() => {
    if (!open) return;
    const fundo = [barraRef.current, document.querySelector("main"), document.querySelector("footer")];
    fundo.forEach((el) => el?.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";
    fecharRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const botao = abrirRef.current;
    return () => {
      fundo.forEach((el) => el?.removeAttribute("inert"));
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      botao?.focus();
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-brand shadow-[0_6px_18px_-10px_rgba(0,0,0,0.7)]">
      <div ref={barraRef} className="mx-auto flex h-(--header-h) max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <a href="#inicio" className="shrink-0" aria-label="Lone Mídia — início">
          <Image
            src="/brand/logo.png"
            alt="Lone Mídia"
            width={130}
            height={25}
            priority
            className="h-auto w-[118px] brightness-0 invert sm:w-[130px]"
          />
        </a>

        <nav aria-label="Seções" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="font-display text-[1.05rem] font-bold uppercase tracking-[0.04em] text-on-brand-soft transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp da Lone: ${SITE.whatsappDisplay}`}
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-white/35 text-white transition hover:border-white hover:bg-white/10 sm:flex"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <a
            href="#formulario"
            className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-brand transition hover:bg-[#eef2ff] sm:px-5"
          >
            <span className="sm:hidden">Diagnóstico</span>
            <span className="hidden sm:inline">Diagnóstico gratuito</span>
          </a>
          <button
            ref={abrirRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-brand px-4 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="flex h-(--header-h) items-center justify-between">
            <Image
              src="/brand/logo.png"
              alt="Lone Mídia"
              width={118}
              height={23}
              className="h-auto w-[118px] brightness-0 invert"
            />
            <button
              ref={fecharRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              className="flex h-11 w-11 items-center justify-center rounded-full text-white"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <ul className="mt-10 flex flex-col gap-5">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="display text-5xl text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-col gap-3 pb-10">
            <a
              href="#formulario"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-14 items-center justify-center rounded-full bg-white font-semibold text-brand"
            >
              Quero meu diagnóstico gratuito
            </a>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/40 font-semibold text-white"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {SITE.whatsappDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
