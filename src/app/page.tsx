import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Solucoes } from "@/components/sections/Solucoes";
import { Clientes } from "@/components/sections/Clientes";
import { SetoresFaixa } from "@/components/sections/SetoresFaixa";
import { RegiaoLagos } from "@/components/sections/RegiaoLagos";
import { Resultados } from "@/components/sections/Resultados";
import { Duvidas } from "@/components/sections/Duvidas";
import { Footer } from "@/components/sections/Footer";
import { MetaPixel } from "@/components/MetaPixel";
import { ConsentBanner } from "@/components/ConsentBanner";

// Primeira dobra = LP da V4 (argumento + formulário); depois soluções e a prova (clientes, setores,
// números + mapa, vídeos) e dúvidas. Todo CTA volta para o formulário do topo.
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Solucoes />
        <Clientes />
        <SetoresFaixa />
        <RegiaoLagos />
        <Resultados />
        <Duvidas />
      </main>
      <Footer />
      <MetaPixel />
      <ConsentBanner />
    </>
  );
}
