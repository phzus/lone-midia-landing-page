import { SETORES } from "@/lib/content";

/** Faixa azul com os ramos dos clientes — emenda com o palco azul do hero. */
export function SetoresFaixa() {
  const itens = [...SETORES, ...SETORES];
  return (
    <section aria-label="Setores que atendemos" className="overflow-hidden border-y border-white/10 bg-brand py-4">
      <h2 className="sr-only">Setores que atendemos</h2>
      <ul className="sr-only">
        {SETORES.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div aria-hidden="true" className="flex w-max animate-marquee [--marquee-duration:55s]">
        {itens.map((s, i) => (
          <span key={i} className="display flex items-center text-[1.6rem] leading-none text-white">
            {s}
            <span className="mx-7 inline-block h-2 w-2 rotate-45 bg-on-brand-soft/70" />
          </span>
        ))}
      </div>
    </section>
  );
}
