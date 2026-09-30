"use client";

import { useEffect, useRef, useState } from "react";

/** Número que conta uma vez ao entrar na tela. O HTML do servidor já traz o valor
 *  final: sem JS, com movimento reduzido ou já visível ao carregar, nada anima. */
export function Contador({
  valor,
  prefixo = "",
  sufixo = "",
}: {
  valor: number;
  prefixo?: string;
  sufixo?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [atual, setAtual] = useState(valor);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setAtual(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const inicio = performance.now();
        const passo = (t: number) => {
          const p = Math.min(1, (t - inicio) / 1200);
          setAtual(Math.round(valor * (1 - Math.pow(1 - p, 4))));
          if (p < 1) raf = requestAnimationFrame(passo);
        };
        raf = requestAnimationFrame(passo);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [valor]);

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">
        {prefixo}
        {valor}
        {sufixo}
      </span>
      <span aria-hidden="true">
        {prefixo}
        {atual}
        {sufixo}
      </span>
    </span>
  );
}
