import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Solucoes } from "@/components/sections/Solucoes";
import { Diagnostico } from "@/components/sections/Diagnostico";
import { Clientes } from "@/components/sections/Clientes";
import { SetoresFaixa } from "@/components/sections/SetoresFaixa";
import { RegiaoLagos } from "@/components/sections/RegiaoLagos";
import { Resultados } from "@/components/sections/Resultados";
import { Duvidas } from "@/components/sections/Duvidas";
import { Footer } from "@/components/sections/Footer";
import { MetaPixel } from "@/components/MetaPixel";
import { ConsentBanner } from "@/components/ConsentBanner";

// Ordem da V4: tese → soluções → pedido → prova (clientes, setores, números+mapa, vídeos) → dúvidas.
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Solucoes />
        <Diagnostico />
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
