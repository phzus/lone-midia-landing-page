import { Star } from "lucide-react";
import { cn } from "@/lib/cn";
import { SITE } from "@/lib/site";

/** Nota real da ficha do Google (SITE.google), com link para as avaliações. A última estrela é
 *  preenchida só até a fração da nota (4,8 → 80%), para não arredondar para cinco. */
export function NotaGoogle({ className }: { className?: string }) {
  const nota = Number(SITE.google.nota.replace(",", "."));
  return (
    <a
      href={SITE.google.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex min-h-10 items-center gap-2 text-sm text-ink-soft hover:text-white", className)}
    >
      <span className="flex" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => {
          const parte = Math.max(0, Math.min(1, nota - i));
          return (
            <span key={i} className="relative h-4 w-4">
              <Star className="absolute inset-0 h-4 w-4 text-[#fbbc04]/35" />
              <Star
                className="absolute inset-0 h-4 w-4 fill-[#fbbc04] text-[#fbbc04]"
                style={{ clipPath: `inset(0 ${Math.round((1 - parte) * 100)}% 0 0)` }}
              />
            </span>
          );
        })}
      </span>
      <span>
        <strong className="font-semibold text-white">{SITE.google.nota}</strong> no Google ·{" "}
        {SITE.google.avaliacoes} avaliações
      </span>
    </a>
  );
}
