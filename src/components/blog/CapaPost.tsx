import {
  BarChart3,
  Binoculars,
  CalendarCheck,
  Compass,
  CircleHelp,
  MapPin,
  PaintRoller,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { Post } from "@/lib/blog";

// Capa desenhada (o site não usa foto): marinho → royal das artes, grade fina e um ícone do tema.
const POR_SLUG: Record<string, { Icone: LucideIcon; angulo: number }> = {
  "marketing-digital-e-furada": { Icone: CircleHelp, angulo: 140 },
  "marketing-na-regiao-dos-lagos": { Icone: MapPin, angulo: 150 },
  "ideias-de-marketing-para-loja-de-material-de-construcao": { Icone: PaintRoller, angulo: 120 },
  "como-a-lone-usa-ia": { Icone: Sparkles, angulo: 135 },
  "dashboard-de-crescimento-das-redes": { Icone: TrendingUp, angulo: 160 },
  "planejamento-e-reuniao-de-alinhamento": { Icone: CalendarCheck, angulo: 115 },
  "painel-de-anuncios-4-numeros": { Icone: BarChart3, angulo: 145 },
  "benchmarking-de-concorrencia": { Icone: Binoculars, angulo: 125 },
};

export function CapaPost({
  post,
  tamanho = "media",
  className = "",
}: {
  post: Post;
  tamanho?: "grande" | "media" | "mini";
  className?: string;
}) {
  const { Icone, angulo } = POR_SLUG[post.slug] ?? { Icone: Compass, angulo: 135 };
  const icone = { grande: "h-40 w-40 sm:h-56 sm:w-56", media: "h-24 w-24", mini: "h-12 w-12" }[tamanho];
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden ${className.includes("absolute") ? "" : "relative"} ${className}`}
      style={{ background: `linear-gradient(${angulo}deg, #031248 0%, #0a2bc2 55%, #1f4bfa 100%)` }}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: tamanho === "mini" ? "14px 14px" : "36px 36px",
        }}
      />
      <div className="absolute -top-1/3 -right-1/4 h-[120%] w-[80%] rounded-full bg-[radial-gradient(closest-side,rgba(157,179,255,0.45),transparent)]" />
      <Icone
        className={`absolute right-[8%] ${tamanho === "grande" ? "top-[12%]" : "top-1/2 -translate-y-1/2"} ${icone} text-white/85`}
        strokeWidth={tamanho === "mini" ? 1.8 : 1.3}
      />
    </div>
  );
}
