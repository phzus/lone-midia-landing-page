"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/site";

/** Barra azul fixa — o equivalente da faixa vermelha da V4. `ctaHref`: páginas com formulário
 *  próprio (cidade, serviço, segmento) passam "#formulario" para o botão não sair da página. */
export function Header({ ctaHref = "/#formulario" }: { ctaHref?: string }) {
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
    <header className="sticky top-0 z-50 bg-brand shadow-[0_6px_18px_-10px_rgba(2,10,38,0.9)]">
      <div ref={barraRef} className="mx-auto flex h-(--header-h) max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-8">
        <Link href="/" className="shrink-0" aria-label="Lone Mídia — início">
          <Image
            src="/brand/logo.png"
            alt="Lone Mídia"
            width={130}
            height={25}
            priority
            className="h-auto w-[118px] brightness-0 invert sm:w-[130px]"
          />
        </Link>

        <nav aria-label="Seções" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-[0.98rem] font-medium text-on-brand-soft transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={ctaHref}
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-md bg-white px-3 text-[0.9rem] font-semibold text-brand transition hover:bg-[#eef2ff] max-[356px]:hidden sm:px-5 sm:text-[0.95rem]"
          >
            {/* O pedido é o diagnóstico gratuito do formulário; "Contrate a Lone" pedia mais do que o
                clique entrega. Texto curto no celular para não empurrar a página para o lado; abaixo
                de 357 px some (o menu e o formulário logo abaixo já levam ao mesmo lugar). */}
            <span className="sm:hidden">Diagnóstico grátis</span>
            <span className="max-sm:hidden">Quero meu diagnóstico</span>
          </Link>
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
                  className="display text-4xl text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-col gap-3 pb-10">
            <Link
              href={ctaHref}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-14 items-center justify-center rounded-md bg-white text-lg font-semibold text-brand"
            >
              Quero meu diagnóstico
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
