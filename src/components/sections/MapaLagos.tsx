"use client";

import { useEffect, useRef } from "react";
import {
  LAGOA_ARARUAMA_D,
  MAPA_VIEWBOX,
  MUNICIPIOS_LAGOS,
  VIZINHOS_D,
} from "@/lib/mapa-lagos";
import { CIDADES_LAGOS } from "@/lib/content";

// Posição do rótulo de cada cidade em relação ao pino (unidades do viewBox).
const ROTULO: Record<number, { dx: number; dy: number; lado: "esq" | "dir" }> = {
  3305505: { dx: 26, dy: -38, lado: "dir" },
  3300209: { dx: -26, dy: -38, lado: "esq" },
  3301876: { dx: -14, dy: -84, lado: "esq" },
  3305208: { dx: 14, dy: -84, lado: "dir" },
  3300704: { dx: 26, dy: -38, lado: "dir" },
  3300258: { dx: 26, dy: -38, lado: "dir" },
  3300233: { dx: -26, dy: -38, lado: "esq" },
};

const PINO =
  "M0 0C-4 -12 -19 -22 -19 -38A19 19 0 1 1 19 -38C19 -22 4 -12 0 0Z";

/** Região dos Lagos desenhada com a malha municipal do IBGE: terra branca com
 *  espessura, Lagoa de Araruama em azul-noite e um pino por cidade com cliente. */
export function MapaLagos() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.8) return;
    el.dataset.mapa = "armado";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.mapa = "aceso";
        io.disconnect();
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cidades = CIDADES_LAGOS.flatMap((c) => {
    const m = MUNICIPIOS_LAGOS.find((x) => x.id === c.id);
    return m ? [{ ...c, sede: m.sede }] : [];
  });

  return (
    <div ref={ref}>
      <svg
        viewBox={MAPA_VIEWBOX}
        role="img"
        aria-label={`Mapa da Região dos Lagos com clientes da Lone em ${cidades.length} cidades: ${cidades.map((c) => c.nome).join(", ")}.`}
        className="h-auto w-full"
      >
        <defs>
          <linearGradient id="terra" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#dde1e9" />
          </linearGradient>
        </defs>

        <path d={VIZINHOS_D} fill="#16171d" stroke="#24262e" strokeWidth={1.2} />

        {/* Espessura: a mesma terra deslocada para baixo, em cinza. */}
        <g transform="translate(0 12)" fill="#5d6372">
          {MUNICIPIOS_LAGOS.map((m) => (
            <path key={m.id} d={m.d} />
          ))}
        </g>
        <g fill="url(#terra)" stroke="#b3b8c4" strokeWidth={1.4} strokeLinejoin="round">
          {MUNICIPIOS_LAGOS.map((m) => (
            <path key={m.id} d={m.d} />
          ))}
        </g>
        <path d={LAGOA_ARARUAMA_D} fill="#0b1647" stroke="#2a3c8f" strokeWidth={1.2} />
        <text
          x={540}
          y={462}
          textAnchor="middle"
          className="hidden sm:inline"
          fill="#9fb4ff"
          fontSize={20}
          fontStyle="italic"
          letterSpacing={1}
        >
          Lagoa de Araruama
        </text>

        {cidades.map((c, i) => {
          const [x, y] = c.sede;
          const r = ROTULO[c.id] ?? { dx: 22, dy: -30, lado: "dir" as const };
          const largura = c.nome.length * 13.4 + 30;
          const rx = r.lado === "dir" ? x + r.dx : x + r.dx - largura;
          return (
            <g key={c.id}>
              <g
                className="pino"
                style={{ transitionDelay: `${i * 110}ms` }}
                transform={`translate(${x} ${y})`}
              >
                <ellipse cx={0} cy={2} rx={11} ry={4} fill="#000" opacity={0.35} />
                <path d={PINO} fill="#0040ff" stroke="#ffffff" strokeWidth={2.5} />
                <circle cx={0} cy={-38} r={7.5} fill="#ffffff" />
              </g>
              <g className="hidden sm:inline">
                <rect
                  x={rx}
                  y={y + r.dy - 20}
                  width={largura}
                  height={40}
                  rx={20}
                  fill="#09090b"
                  stroke="#0040ff"
                  strokeWidth={1.2}
                />
                <text
                  x={rx + largura / 2}
                  y={y + r.dy + 7}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize={23}
                  fontWeight={600}
                >
                  {c.nome}
                </text>
              </g>
            </g>
          );
        })}
      </svg>

      <ul className="mt-5 flex flex-wrap gap-2 sm:hidden" aria-hidden="true">
        {cidades.map((c) => (
          <li
            key={c.id}
            className="rounded-full border border-brand/60 px-3 py-1 text-sm text-ink-soft"
          >
            {c.nome}
          </li>
        ))}
      </ul>
    </div>
  );
}
