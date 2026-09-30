import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { SetoresFaixa } from "@/components/sections/SetoresFaixa";
import { Clientes } from "@/components/sections/Clientes";
import { RegiaoLagos } from "@/components/sections/RegiaoLagos";
import { Metodo } from "@/components/sections/Metodo";
import { Ancora } from "@/components/sections/Ancora";
import { Resultados } from "@/components/sections/Resultados";
import { Entregaveis } from "@/components/sections/Entregaveis";
import { Diagnostico } from "@/components/sections/Diagnostico";
import { Duvidas } from "@/components/sections/Duvidas";
import { Footer } from "@/components/sections/Footer";
import { MetaPixel } from "@/components/MetaPixel";
import { ConsentBanner } from "@/components/ConsentBanner";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SetoresFaixa />
        <Clientes />
        <RegiaoLagos />
        <Metodo />
        <Ancora />
        <Resultados />
        <Entregaveis />
        <Diagnostico />
        <Duvidas />
      </main>
      <Footer />
      <MetaPixel />
      <ConsentBanner />
    </>
  );
}
