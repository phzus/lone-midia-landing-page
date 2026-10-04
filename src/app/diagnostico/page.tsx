import type { Metadata } from "next";
import { LpTopo } from "@/components/lp/LpTopo";
import { LpHero } from "@/components/lp/LpHero";
import { LpNumeros } from "@/components/lp/LpNumeros";
import { LpArteTexto } from "@/components/lp/LpArteTexto";
import { LpChamadaFinal } from "@/components/lp/LpChamadaFinal";
import { LpRodape } from "@/components/lp/LpRodape";
import { ComoFunciona } from "@/components/sections/ComoFunciona";
import { Resultados } from "@/components/sections/Resultados";
import { Duvidas } from "@/components/sections/Duvidas";
import { NotaGoogle } from "@/components/ui/NotaGoogle";
import { DIAGNOSTICO_ITENS, DUVIDAS_LP, MOTIVOS, versao } from "@/lib/lp";

// Página de anúncio: fora do Google. Ela repete o conteúdo do site e existe para o tráfego pago;
// indexada, competiria com a home pelas mesmas buscas.
export const metadata: Metadata = {
  title: { absolute: "Diagnóstico gratuito de marketing e vendas | Lone Mídia" },
  description:
    "Peça seu diagnóstico gratuito: um especialista da Lone olha seus anúncios, seu Instagram e o seu atendimento no WhatsApp e mostra o que mudar para vender mais.",
  alternates: { canonical: "https://diagnostico.lonemidia.com/" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Diagnóstico gratuito de marketing e vendas | Lone Mídia",
    description: "Anúncio, Instagram e atendimento no WhatsApp trabalhando juntos para a sua empresa vender mais.",
    url: "https://diagnostico.lonemidia.com/",
    images: [{ url: "/og/diagnostico", width: 1200, height: 630, alt: "Diagnóstico gratuito de marketing e vendas | Lone Mídia" }],
  },
};

export default async function Diagnostico({ searchParams }: { searchParams: Promise<{ ramo?: string }> }) {
  const { ramo } = await searchParams;
  const v = versao(ramo);
  return (
    <>
      <LpTopo />
      <main>
        <LpHero titulo={v.titulo} enfase={v.enfase} subtitulo={v.subtitulo} segmento={v.segmento} />
        <LpNumeros />
        <LpArteTexto
          id="o-que-recebe"
          src="/lp/entenda-o-que-a-lone-faz.webp"
          alt="Entenda o que a Lone faz: os sócios Roberto Lino e Lucas Bueno com os símbolos do Instagram, do Meta e do Google Ads."
          kicker="O diagnóstico"
          titulo={
            <>
              O que um especialista olha <span className="enfase text-[#9db3ff]">na sua empresa</span>
            </>
          }
          texto="Numa conversa de 30 minutos por vídeo, gratuita e sem compromisso, ele analisa:"
          itens={DIAGNOSTICO_ITENS}
        />
        <ComoFunciona />
        <Resultados primeiro={v.primeiro} />
        <LpArteTexto
          id="por-que"
          src="/lp/por-que-nos-contratar.webp"
          alt="Por que nos contratar: Roberto Lino, sócio da Lone Mídia, com o troféu do G4 Traction."
          kicker="Por que a Lone"
          titulo={
            <>
              Quem cuida da sua empresa <span className="enfase text-[#9db3ff]">de perto</span>
            </>
          }
          itens={MOTIVOS}
          extra={<NotaGoogle className="mt-5" />}
          inverter
        />
        <Duvidas itens={DUVIDAS_LP} />
        <LpChamadaFinal />
      </main>
      <LpRodape />
    </>
  );
}
