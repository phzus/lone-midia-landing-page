import type { Metadata } from "next";
import { LpTopo } from "@/components/lp/LpTopo";
import { LpHero } from "@/components/lp/LpHero";
import { LpNumeros } from "@/components/lp/LpNumeros";
import { LpArteTexto } from "@/components/lp/LpArteTexto";
import { LpChamadaFinal } from "@/components/lp/LpChamadaFinal";
import { LpRodape } from "@/components/lp/LpRodape";
import { ArteBanner } from "@/components/sections/ArteBanner";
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
    images: ["/og.jpg"],
  },
};

export default async function Diagnostico({ searchParams }: { searchParams: Promise<{ ramo?: string }> }) {
  const { ramo } = await searchParams;
  const v = versao(ramo);
  return (
    <>
      <LpTopo />
      <main>
        <LpHero titulo={v.titulo} enfase={v.enfase} subtitulo={v.subtitulo} />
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
          itens={DIAGNOSTICO_ITENS}
        />
        <ArteBanner
          id="socios"
          titulo="Estudamos com quem é referência no Brasil para a sua empresa vender mais"
          src="/socios/estudamos-com-quem-e-referencia.webp"
          alt="Lucas Bueno, mestre Subido PRO, e Roberto Lino, G4 Traction, sócios da Lone Mídia: o tráfego com a formação do Subido PRO, a gestão com o G4 Traction e o resultado no seu caixa."
          textoCelular="O tráfego com a formação do Subido PRO, a gestão com o G4 Traction e o resultado no seu caixa: Lucas Bueno e Roberto Lino, sócios da Lone."
          ctaHref="#formulario"
          className="py-6 sm:py-10"
        />
        <ComoFunciona />
        <Resultados />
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
