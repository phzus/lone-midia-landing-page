import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Solucoes } from "@/components/sections/Solucoes";
import { FaixaSocios } from "@/components/sections/FaixaSocios";
import { PainelIA } from "@/components/sections/PainelIA";
import { ComoFunciona } from "@/components/sections/ComoFunciona";
import { Clientes } from "@/components/sections/Clientes";
import { SetoresFaixa } from "@/components/sections/SetoresFaixa";
import { RegiaoLagos } from "@/components/sections/RegiaoLagos";
import { Resultados } from "@/components/sections/Resultados";
import { BlogDestaque } from "@/components/sections/BlogDestaque";
import { Duvidas } from "@/components/sections/Duvidas";
import { Footer } from "@/components/sections/Footer";
import { ChamadaFinal } from "@/components/sections/ChamadaFinal";

// Primeira dobra = LP da V4 (argumento + formulário); depois soluções e a prova (clientes, setores,
// números + mapa, vídeos), a chamada final logo depois dos depoimentos, o blog e as dúvidas no fim
// (ordem pedida pelo Roberto em 03/10/2026). Todo CTA volta para o formulário do topo.
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FaixaSocios />
        <Solucoes />
        <ComoFunciona />
        <PainelIA />
        <Clientes />
        <SetoresFaixa />
        <RegiaoLagos />
        <Resultados />
        <ChamadaFinal />
        <BlogDestaque />
        <Duvidas />
      </main>
      <Footer chamada={false} />
    </>
  );
}
