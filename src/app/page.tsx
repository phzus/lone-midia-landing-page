import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Solucoes } from "@/components/sections/Solucoes";
import { PainelIA } from "@/components/sections/PainelIA";
import { Clientes } from "@/components/sections/Clientes";
import { SetoresFaixa } from "@/components/sections/SetoresFaixa";
import { RegiaoLagos } from "@/components/sections/RegiaoLagos";
import { Resultados } from "@/components/sections/Resultados";
import { BlogDestaque } from "@/components/sections/BlogDestaque";
import { Duvidas } from "@/components/sections/Duvidas";
import { Footer } from "@/components/sections/Footer";

// Primeira dobra = LP da V4 (argumento + formulário); depois soluções e a prova (clientes, setores,
// números + mapa, vídeos) e dúvidas. Todo CTA volta para o formulário do topo.
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Solucoes />
        <PainelIA />
        <Clientes />
        <SetoresFaixa />
        <RegiaoLagos />
        <Resultados />
        <BlogDestaque />
        <Duvidas />
      </main>
      <Footer />
    </>
  );
}
