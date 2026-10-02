"use client";

import { useEffect, useRef, useState } from "react";
import {
  LAGOA_ARARUAMA_D,
  LAGOA_ROTULO,
  LOCAIS_LAGOS,
  MAPA_VIEWBOX,
  MUNICIPIOS_LAGOS,
  VIZINHOS_D,
} from "@/lib/mapa-lagos";
import { CIDADES_LAGOS, LOCAIS_COM_CLIENTE } from "@/lib/content";

// Posição do rótulo de cada pino (id do IBGE da cidade ou id do local), em unidades do viewBox.
const ROTULO: Record<string, { dx: number; dy: number; lado: "esq" | "dir" }> = {
  3302700: { dx: -20, dy: -34, lado: "esq" }, // Maricá
  3305505: { dx: -22, dy: -34, lado: "esq" }, // Saquarema
  3300209: { dx: -16, dy: -76, lado: "esq" }, // Araruama
  3301876: { dx: -14, dy: -96, lado: "esq" }, // Iguaba Grande
  3305208: { dx: 22, dy: -44, lado: "dir" }, // São Pedro da Aldeia
  3300704: { dx: 22, dy: -14, lado: "dir" }, // Cabo Frio
  3300258: { dx: 22, dy: -22, lado: "dir" }, // Arraial do Cabo
  3300233: { dx: 22, dy: -34, lado: "dir" }, // Armação dos Búzios ("Búzios" no mapa)
  unamar: { dx: -22, dy: -34, lado: "esq" }, // Unamar (Cabo Frio)
  3304524: { dx: -22, dy: -34, lado: "esq" }, // Rio das Ostras
  3302403: { dx: -22, dy: -34, lado: "esq" }, // Macaé
};

const PINO =
  "M0 0C-4 -12 -19 -22 -19 -38A19 19 0 1 1 19 -38C19 -22 4 -12 0 0Z";

/** De Maricá a Macaé, com a malha municipal do IBGE: terra branca com espessura,
 *  Lagoa de Araruama em azul-marinho e um pino numerado por cidade com cliente. */
export function MapaLagos() {
  const ref = useRef<HTMLDivElement>(null);
  // No celular o mapa tem ~375px: os pinos crescem e trazem o número que casa com a lista.
  const [escala, setEscala] = useState(0.85);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const aplica = () => setEscala(mq.matches ? 1.3 : 0.85);
    aplica();
    mq.addEventListener("change", aplica);
    return () => mq.removeEventListener("change", aplica);
  }, []);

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

  // Um pino por cidade (na sede) e um por local com cliente (logo depois da cidade de `depoisDe`).
  const cidades = CIDADES_LAGOS.flatMap((c) => {
    const m = MUNICIPIOS_LAGOS.find((x) => x.id === c.id);
    const noMapa = "noMapa" in c ? c.noMapa : c.nome;
    const cidade = m ? [{ id: String(c.id), nome: noMapa as string, lista: c.nome as string, sede: m.sede }] : [];
    const locais = LOCAIS_COM_CLIENTE.filter((l) => l.depoisDe === c.id).flatMap((l) => {
      const p = LOCAIS_LAGOS.find((x) => x.id === l.id);
      return p ? [{ id: l.id as string, nome: l.nome as string, lista: `${l.nome} (${l.cidade})`, sede: p.ponto }] : [];
    });
    return [...cidade, ...locais];
  });

  return (
    <div ref={ref} className="-mx-4 sm:mx-0">
      <svg
        viewBox={MAPA_VIEWBOX}
        role="img"
        aria-label={`Mapa da Região dos Lagos: ${cidades.map((c) => c.lista).join(", ")}.`}
        className="h-auto w-full"
      >
        <defs>
          <linearGradient id="terra" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#dde1e9" />
          </linearGradient>
        </defs>

        <path d={VIZINHOS_D} fill="#0a1d5e" stroke="#15308a" strokeWidth={1.2} />

        {/* Espessura: a mesma terra deslocada para baixo, em cinza. */}
        <g transform="translate(0 12)" fill="#7d8bb8">
          {MUNICIPIOS_LAGOS.map((m) => (
            <path key={m.id} d={m.d} />
          ))}
        </g>
        <g fill="url(#terra)" stroke="#b3b8c4" strokeWidth={1.4} strokeLinejoin="round">
          {MUNICIPIOS_LAGOS.map((m) => (
            <path key={m.id} d={m.d} />
          ))}
        </g>
        <path d={LAGOA_ARARUAMA_D} fill="#031248" stroke="#1f4bfa" strokeWidth={1.2} />
        <text
          x={LAGOA_ROTULO[0]}
          y={LAGOA_ROTULO[1]}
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
              {/* O translate fica no grupo de fora: a animação (CSS) mexe só no de dentro. */}
              <g transform={`translate(${x} ${y}) scale(${escala})`}>
                <g className="pino" style={{ transitionDelay: `${i * 110}ms` }}>
                  <ellipse cx={0} cy={2} rx={11} ry={4} fill="#000" opacity={0.35} />
                  <path d={PINO} fill="#1f4bfa" stroke="#ffffff" strokeWidth={2.5} />
                  <circle cx={0} cy={-38} r={12} fill="#ffffff" />
                  <text
                    x={0}
                    y={-32.5}
                    textAnchor="middle"
                    fill="#1f4bfa"
                    fontSize={16}
                    fontWeight={800}
                  >
                    {i + 1}
                  </text>
                </g>
              </g>
              <g className="hidden sm:inline">
                <rect
                  x={rx}
                  y={y + r.dy - 20}
                  width={largura}
                  height={40}
                  rx={20}
                  fill="#020a26"
                  stroke="#1f4bfa"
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

      <ol className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 px-4 sm:hidden" aria-hidden="true">
        {cidades.map((c, i) => (
          <li key={c.id} className="flex items-center gap-2 text-sm text-ink-soft">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold text-white">
              {i + 1}
            </span>
            {c.lista}
          </li>
        ))}
      </ol>
    </div>
  );
}
