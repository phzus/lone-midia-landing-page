import { SETORES } from "@/lib/content";

/** Ramos dos clientes numa faixa azul em movimento (o "mais diversos setores" da V4). */
export function SetoresFaixa() {
  const itens = [...SETORES, ...SETORES];
  return (
    <section aria-labelledby="setores-titulo" className="overflow-hidden bg-night pt-4">
      <h2 id="setores-titulo" className="display px-4 pb-6 text-center text-[clamp(1.6rem,3.5vw,2.4rem)]">
        Marketing pros mais diversos <span className="enfase text-[#9db3ff]">segmentos</span>
      </h2>
      <ul className="sr-only">
        {SETORES.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div aria-hidden="true" className="flex w-max animate-marquee bg-brand py-4 [--marquee-duration:55s]">
        {itens.map((s, i) => (
          <span key={i} className="display flex items-center text-[1.45rem] leading-none text-white">
            {s}
            <span className="mx-7 inline-block h-2 w-2 rotate-45 bg-on-brand-soft/70" />
          </span>
        ))}
      </div>
    </section>
  );
}
