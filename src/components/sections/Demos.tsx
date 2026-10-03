import Image from "next/image";
import { ArrowDown, MessageCircle } from "lucide-react";
import { GoogleAdsIcon, InstagramIcon, MetaIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import {
  ANCORA_EXEMPLO,
  CONVERSA_EXEMPLO,
  CRESCIMENTO_EXEMPLO,
  type Demo,
} from "@/lib/content";

// Cada frente mostrada funcionando, no lugar de foto. Dados fictícios, sempre rotulados.

function Cartao({ titulo, rotulo, children }: { titulo: string; rotulo: string; children: React.ReactNode }) {
  return (
    <figure className="rounded-2xl bg-white p-5 text-night shadow-[0_24px_48px_-20px_rgba(0,0,0,0.7)] sm:p-6">
      <div className="flex items-center justify-between gap-4 border-b border-[#e3e8f5] pb-4">
        <p className="text-lg font-semibold">{titulo}</p>
        <span className="shrink-0 rounded bg-[#eaf0ff] px-2.5 py-1 text-xs font-semibold text-brand">
          {rotulo}
        </span>
      </div>
      {children}
    </figure>
  );
}

// Onde o anúncio aparece e para onde ele leva. Sem número: ninguém entre 13 agências pesquisadas em
// 03/10/2026 usa resultado inventado como prova; a V4 mostra só as plataformas na aba de mídia. Quando
// houver um caso real autorizado, ele entra aqui (docs/PROGRESSO.md).
function Canais() {
  const canais = [
    {
      icones: (
        <>
          <InstagramIcon className="h-5 w-5 text-[#E1306C]" />
          <MetaIcon className="h-[14px] w-auto" />
        </>
      ),
      titulo: "Instagram e Facebook",
      texto: "Mostra a sua loja para quem ainda não te conhece, no raio certo da cidade.",
    },
    {
      icones: <GoogleAdsIcon className="h-5 w-auto" />,
      titulo: "Google",
      texto: "Aparece para quem já está procurando o que você vende.",
    },
  ];
  return (
    <Cartao titulo="Onde o seu cliente vê o anúncio" rotulo="Meta e Google">
      <ul className="mt-4 space-y-2">
        {canais.map((c) => (
          <li key={c.titulo} className="flex items-start gap-3 rounded-lg bg-[#f1f4fb] p-3.5">
            <span className="flex h-10 w-14 shrink-0 items-center justify-center gap-1 rounded-md bg-white shadow-sm">{c.icones}</span>
            <span>
              <span className="block font-semibold">{c.titulo}</span>
              <span className="block text-sm text-[#5a6380]">{c.texto}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="flex justify-center py-1.5 text-brand" aria-hidden="true">
        <ArrowDown className="h-5 w-5" />
      </div>
      <div className="flex items-start gap-3 rounded-lg bg-[#e8f8ee] p-3.5">
        <span className="flex h-10 w-14 shrink-0 items-center justify-center rounded-md bg-[#25D366] text-white">
          <WhatsAppIcon className="h-5 w-5" />
        </span>
        <span>
          <span className="block font-semibold">No WhatsApp da sua loja</span>
          <span className="block text-sm text-[#3d5a47]">Cada conversa chega com a origem anotada: qual anúncio trouxe e se virou venda.</span>
        </span>
      </div>
    </Cartao>
  );
}

function Crescimento() {
  const { kpis, serie, pauta } = CRESCIMENTO_EXEMPLO;
  const max = serie[serie.length - 1];
  const pontos = serie.map((v, i) => `${(i / (serie.length - 1)) * 300},${90 - (v / max) * 80}`).join(" ");
  return (
    <Cartao titulo="Crescimento nas redes" rotulo="Exemplo">
      <dl className="mt-4 grid grid-cols-3 gap-2">
        {kpis.map((k) => (
          <div key={k.rotulo} className="rounded-lg bg-[#f1f4fb] p-3">
            <dt className="text-[0.7rem] leading-tight text-[#5a6380]">{k.rotulo}</dt>
            <dd className="mt-1 text-lg font-semibold tabular-nums">{k.valor}</dd>
            <dd className="text-xs font-semibold text-[#1a8a4a]">{k.delta}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 rounded-lg border border-[#e3e8f5] p-3">
        <p className="text-xs font-semibold text-[#3d4560]">Seguidores no mês</p>
        <svg viewBox="0 0 300 95" preserveAspectRatio="none" className="mt-2 h-24 w-full" aria-hidden="true">
          <polygon points={`0,92 ${pontos} 300,92`} fill="rgba(31,75,250,0.12)" />
          <polyline points={pontos} fill="none" stroke="#1f4bfa" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      </div>
      <p className="mt-4 rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-white">{pauta}</p>
    </Cartao>
  );
}

function Conversa() {
  return (
    <Cartao titulo="Atendimento no WhatsApp" rotulo="Exemplo de script">
      <div className="mt-4 space-y-2.5 rounded-xl bg-[#eef2f7] p-3">
        {CONVERSA_EXEMPLO.map((m, i) => (
          <p
            key={i}
            className={`max-w-[85%] rounded-xl px-3.5 py-2 text-sm leading-snug ${
              m.de === "loja"
                ? "ml-auto rounded-br-sm bg-brand text-white"
                : "rounded-bl-sm bg-white text-night"
            }`}
          >
            {m.texto}
          </p>
        ))}
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs font-medium text-[#3d4560]">
        <WhatsAppIcon className="h-4 w-4 text-[#1a9e55]" />
        Pergunta antes do preço: o cliente recebe a opção certa, não a tabela.
      </p>
    </Cartao>
  );
}

const CANAL = {
  whatsapp: { Icone: WhatsAppIcon, cor: "text-[#1a9e55]", nome: "WhatsApp" },
  instagram: { Icone: InstagramIcon, cor: "text-[#c13584]", nome: "Instagram Direct" },
  messenger: { Icone: MessageCircle, cor: "text-[#0a7cff]", nome: "Messenger" },
} as const;

const ETAPA: Record<string, string> = {
  Venda: "bg-[#e3f6ec] text-[#16794a]",
  Reunião: "bg-[#eaf0ff] text-brand",
  "Em conversa": "bg-[#fff4e0] text-[#9a5b00]",
  Novo: "bg-[#f1f4fb] text-[#3d4560]",
};

/** Um pedaço do Âncora: caixa de entrada multicanal com etapa e origem de cada conversa. */
function Ancora() {
  return (
    <figure className="overflow-hidden rounded-2xl bg-white text-night shadow-[0_24px_48px_-20px_rgba(0,0,0,0.7)]">
      <div className="flex items-center justify-between gap-3 border-b border-[#e3e8f5] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <Image src="/parceiros/ancora.png" alt="" width={28} height={28} className="rounded-md" />
          <p className="font-semibold">Âncora CRM</p>
        </div>
        <span className="rounded bg-[#eaf0ff] px-2.5 py-1 text-xs font-semibold text-brand">Exemplo</span>
      </div>
      <div className="flex gap-1 border-b border-[#e3e8f5] px-5 text-sm">
        {["Conversas", "Funil", "Dashboard"].map((t, i) => (
          <span
            key={t}
            className={`-mb-px border-b-2 px-2 py-2.5 ${i === 0 ? "border-brand font-semibold text-brand" : "border-transparent text-[#5a6380]"}`}
          >
            {t}
          </span>
        ))}
      </div>
      <ul className="divide-y divide-[#eef1f8]">
        {ANCORA_EXEMPLO.conversas.map((c) => {
          const canal = CANAL[c.canal];
          return (
            <li key={c.nome} className="flex items-start gap-3 px-5 py-3">
              <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#eaf0ff] text-xs font-bold text-brand">
                {c.nome.split(" ").map((p) => p[0]).join("")}
                <span className="absolute -right-1 -bottom-1 grid h-4.5 w-4.5 place-items-center rounded-full bg-white">
                  <canal.Icone className={`h-3.5 w-3.5 ${canal.cor}`} />
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-semibold">{c.nome}</span>
                  <span className={`shrink-0 rounded px-2 py-0.5 text-[0.7rem] font-semibold ${ETAPA[c.etapa]}`}>
                    {c.etapa}
                  </span>
                </span>
                <span className="block truncate text-sm text-[#4a5270]">{c.trecho}</span>
                <span className="block text-[0.72rem] text-[#5a6380]">
                  {canal.nome} · origem: {c.origem}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      <dl className="grid grid-cols-3 border-t border-[#e3e8f5] bg-[#f6f8fd]">
        {ANCORA_EXEMPLO.numeros.map((n) => (
          <div key={n.rotulo} className="px-4 py-3">
            <dt className="text-[0.7rem] leading-tight text-[#5a6380]">{n.rotulo}</dt>
            <dd className="mt-0.5 font-semibold tabular-nums">{n.valor}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export function DemoSolucao({ demo }: { demo: Demo }) {
  if (demo === "anuncio") return <Canais />;
  if (demo === "crescimento") return <Crescimento />;
  if (demo === "conversa") return <Conversa />;
  return <Ancora />;
}
