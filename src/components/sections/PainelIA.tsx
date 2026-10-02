import {
  Binoculars,
  CalendarCheck,
  Compass,
  LayoutDashboard,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Container } from "@/components/ui/Container";

// Rotinas reais da Lone, na lista que o Roberto passou em 02/10/2026 (painel do cliente, IA,
// relatórios de crescimento, reunião de alinhamento, planejamento, benchmarking).
const ROTINA = [
  {
    Icone: LayoutDashboard,
    titulo: "Painel de resultados",
    texto: "Seus anúncios e o crescimento do Instagram num painel atualizado todo dia, com botão para falar com o time.",
  },
  {
    Icone: Sparkles,
    titulo: "IA no dia a dia",
    texto: "IA lendo campanhas e criativos, conferindo cada arte contra o briefing e organizando os pedidos. Quem decide é o time.",
  },
  {
    Icone: TrendingUp,
    titulo: "Relatórios de crescimento",
    texto: "Toda semana no seu WhatsApp, com a leitura do que fazer, não só número solto.",
  },
  {
    Icone: CalendarCheck,
    titulo: "Reunião de alinhamento",
    texto: "Todo mês, com o time: o que funcionou, o que muda e o plano do mês seguinte.",
  },
  {
    Icone: Compass,
    titulo: "Planejamento estratégico",
    texto: "Metas por campanha, pauta do Instagram e datas fortes do seu ramo, decididas antes do mês começar.",
  },
  {
    Icone: Binoculars,
    titulo: "Benchmarking de concorrência",
    texto: "O que o concorrente anuncia e posta, lido com calma para virar vantagem para você.",
  },
] as const;

// EXEMPLO com dados fictícios, no layout do painel real dos clientes (rotulado na tela).
const KPIS = [
  { rotulo: "Conversas", valor: "48", delta: "+18%", bom: true },
  { rotulo: "Investido", valor: "R$ 1.240", delta: "-4%", bom: true },
  { rotulo: "Custo por conversa", valor: "R$ 25,83", delta: "-19%", bom: true },
  { rotulo: "Pessoas alcançadas", valor: "32.540", delta: "+11%", bom: true },
] as const;
const BARRAS = [3, 5, 4, 6, 2, 7, 5, 8, 6, 9, 7, 10, 8, 11];
const BARRAS_ANTES = [2, 4, 3, 4, 3, 5, 4, 6, 5, 6, 5, 7, 6, 8];

function PainelExemplo() {
  const max = Math.max(...BARRAS, ...BARRAS_ANTES);
  return (
    <figure className="rounded-2xl border border-white/10 bg-[#0b1233] p-5 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.9)] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-ink-mute uppercase">Painel de resultados</p>
          <p className="mt-1 text-xl font-semibold text-white">Sua empresa</p>
          <p className="text-xs text-ink-mute">Atualizado hoje, 06:43</p>
        </div>
        <span className="rounded bg-white/10 px-2.5 py-1 text-xs font-semibold text-on-brand-soft">Exemplo</span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 text-sm">
        <span className="rounded-md bg-brand px-3 py-1.5 font-semibold text-white">Anúncios</span>
        <span className="rounded-md bg-white/5 px-3 py-1.5 text-ink-soft">Crescimento nas redes</span>
        <span className="ml-auto rounded-md bg-white/5 px-3 py-1.5 text-ink-soft">Este mês</span>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-3">
        {KPIS.map((k) => (
          <div key={k.rotulo} className="rounded-xl border border-white/8 bg-white/[0.03] p-3.5">
            <dt className="text-xs text-ink-mute">{k.rotulo}</dt>
            <dd className="mt-1 flex flex-wrap items-baseline gap-x-2">
              <span className="text-xl font-semibold text-white tabular-nums sm:text-2xl">{k.valor}</span>
              <span className={`text-xs font-semibold ${k.bom ? "text-success" : "text-[#ffb547]"}`}>{k.delta}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 rounded-xl border border-white/8 bg-white/[0.03] p-4">
        <div className="flex items-center justify-between text-xs text-ink-mute">
          <span className="font-semibold text-ink-soft">Conversas por dia</span>
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-brand" /> este mês</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-white/25" /> mês passado</span>
          </span>
        </div>
        <svg viewBox="0 0 280 90" preserveAspectRatio="none" className="mt-3 h-24 w-full" aria-hidden="true">
          {BARRAS.map((v, i) => {
            const x = i * 20 + 3;
            const ha = (BARRAS_ANTES[i] / max) * 80;
            const h = (v / max) * 80;
            return (
              <g key={i}>
                <rect x={x} y={88 - ha} width="6" height={ha} rx="1.5" fill="rgba(255,255,255,0.22)" />
                <rect x={x + 7} y={88 - h} width="6" height={h} rx="1.5" fill="#1f4bfa" />
              </g>
            );
          })}
        </svg>
      </div>

      <figcaption className="mt-4 text-xs text-ink-mute">
        Exemplo com dados fictícios, no formato do painel que os clientes da Lone acompanham.
      </figcaption>
    </figure>
  );
}

export function PainelIA() {
  return (
    <section id="tecnologia" className="relative overflow-hidden bg-coal py-20 sm:py-28">
      <Container>
        <div className="max-w-3xl">
          <p className="kicker">Dados e IA a favor da venda</p>
          <h2 className="display mt-4 text-[clamp(2.1rem,4.4vw,3.25rem)] font-medium">
            Você acompanha cada resultado, <span className="enfase text-[#9db3ff]">todo dia</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Painel próprio, relatórios de crescimento e IA no dia a dia do time. E gente
            experiente decidindo o que fazer com tudo isso.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <PainelExemplo />
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {ROTINA.map(({ Icone, titulo, texto }) => (
              <li key={titulo} className="flex gap-4 border-b border-white/10 py-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand/15 text-[#9db3ff]">
                  <Icone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-white">{titulo}</span>
                  <span className="mt-1 block text-[0.95rem] leading-relaxed text-ink-soft">{texto}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
