"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { TESTIMONIAL_VIDEOS } from "@/lib/content";

type Item = (typeof TESTIMONIAL_VIDEOS)[number];

/** Um reel vertical (9:16). Play customizado no centro; enquanto toca, um botão de pausa
 *  acessível cobre o card. `onActivate` avisa o pai para pausar os outros vídeos. */
function VideoReel({
  item,
  onActivate,
}: {
  item: Item;
  onActivate: (video: HTMLVideoElement) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const label = `depoimento de ${item.name}, ${item.company}`;

  const play = () => {
    const v = ref.current;
    if (!v) return;
    if (v.ended) v.currentTime = 0;
    v.play().catch(() => {
      // política de autoplay / abort: o estado segue onPlay/onPause; o botão continua lá
    });
  };

  return (
    <figure className="group relative m-0 aspect-[9/16] overflow-hidden rounded-2xl bg-night ring-1 ring-brand/40">
      <video
        ref={ref}
        className="h-full w-full object-cover"
        src={item.src}
        poster={item.poster}
        playsInline
        preload="none"
        aria-label={`Vídeo: ${label}`}
        onPlay={() => {
          setPlaying(true);
          setLoading(false);
          if (ref.current) onActivate(ref.current);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onWaiting={() => setLoading(true)}
        onPlaying={() => setLoading(false)}
        onError={() => {
          setPlaying(false);
          setLoading(false);
        }}
      />

      {!playing && (
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/40 to-transparent px-5 pb-5 pt-20 leading-tight">
          <span className="block text-xl font-semibold text-white">{item.name}</span>
          <span className="block text-sm text-ink-soft">
            {item.company}
            {item.cidade && ` · ${item.cidade}`}
          </span>
        </figcaption>
      )}

      {playing && loading && (
        <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center">
          <span
            className="h-10 w-10 animate-spin rounded-full border-2 border-white/30 border-t-white"
            aria-hidden="true"
          />
        </div>
      )}

      {playing ? (
        <button
          type="button"
          onClick={() => ref.current?.pause()}
          aria-label={`Pausar ${label}`}
          className="group/btn absolute inset-0 z-20 grid place-items-center"
        >
          <span className="grid h-14 w-14 place-items-center rounded-full bg-black/45 opacity-0 ring-1 ring-white/20 transition duration-200 group-hover/btn:opacity-100 group-focus-visible/btn:opacity-100">
            <Pause className="h-6 w-6 fill-white text-white" aria-hidden="true" />
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={play}
          aria-label={`Reproduzir ${label}`}
          className="absolute inset-0 z-20 grid place-items-center"
        >
          <span className="grid h-16 w-16 place-items-center rounded-full bg-brand shadow-[0_10px_24px_-8px_rgba(0,0,0,0.8)] ring-2 ring-white/80 transition duration-300 group-hover:scale-105 sm:h-20 sm:w-20">
            <Play className="ml-0.5 h-6 w-6 fill-white text-white sm:h-7 sm:w-7" aria-hidden="true" />
          </span>
        </button>
      )}

      <a
        href={item.reel}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver o reel de ${item.name} no Instagram`}
        className="absolute top-3 right-3 z-30 grid h-11 w-11 place-items-center rounded-full bg-black/45 text-white ring-1 ring-white/20 transition hover:bg-black/65"
      >
        <InstagramIcon className="h-5 w-5" />
      </a>
    </figure>
  );
}

/** Uma fileira que rola na horizontal com encaixe: 4 reels por vez no desktop, 3 no tablet e um e
 *  pouco no celular. Setas a partir do md; no celular, arrastar. */
/** `primeiro`: empresas cujos depoimentos abrem a fileira (versão por ramo da página de anúncio). */
export function TestimonialCarousel({ primeiro = [] }: { primeiro?: readonly string[] } = {}) {
  const activeRef = useRef<HTMLVideoElement | null>(null);
  const rank = (empresa: string) => {
    const i = primeiro.indexOf(empresa);
    return i < 0 ? primeiro.length : i;
  };
  const listaRef = useRef<HTMLUListElement>(null);
  const [inicio, setInicio] = useState(true);
  const [fim, setFim] = useState(false);

  // Um vídeo tocando por vez (evita áudios sobrepostos).
  const handleActivate = (video: HTMLVideoElement) => {
    if (activeRef.current && activeRef.current !== video) activeRef.current.pause();
    activeRef.current = video;
  };

  const atualizaSetas = () => {
    const el = listaRef.current;
    if (!el) return;
    setInicio(el.scrollLeft < 8);
    setFim(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
  };

  useEffect(() => {
    atualizaSetas();
    window.addEventListener("resize", atualizaSetas);
    return () => window.removeEventListener("resize", atualizaSetas);
  }, []);

  // Anda um cartão por clique (largura do cartão + o espaço entre eles).
  const rolar = (direcao: 1 | -1) => {
    const el = listaRef.current;
    const cartao = el?.querySelector("li");
    if (!el || !cartao) return;
    const passo = cartao.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "0");
    el.scrollBy({ left: direcao * passo, behavior: "smooth" });
  };

  const seta =
    "grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:border-brand hover:bg-brand disabled:pointer-events-none disabled:opacity-30";

  return (
    // No desktop o recorte fica na borda do conteúdo (lg:px-8 fora da lista): os 4 cartões fecham a
    // largura sem fresta do 5º. No celular a fileira vai até a borda da tela, mostrando o próximo.
    <div className="mx-auto max-w-7xl lg:px-8">
      <ul
        ref={listaRef}
        onScroll={atualizaSetas}
        aria-label="Depoimentos em vídeo"
        className="flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 lg:scroll-px-0 lg:gap-6 lg:px-0"
      >
        {[...TESTIMONIAL_VIDEOS]
          .sort((a, b) => rank(a.company) - rank(b.company))
          .map((v) => (
          <li
            key={v.src}
            className="w-[72%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-4.5rem)/4)]"
          >
            <VideoReel item={v} onActivate={handleActivate} />
          </li>
        ))}
      </ul>
      <div className="mt-6 hidden justify-end gap-3 px-8 md:flex lg:px-0">
        <button type="button" onClick={() => rolar(-1)} disabled={inicio} aria-label="Depoimentos anteriores" className={seta}>
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => rolar(1)} disabled={fim} aria-label="Próximos depoimentos" className={seta}>
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
