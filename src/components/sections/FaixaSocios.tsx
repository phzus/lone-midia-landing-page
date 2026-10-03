import { ArteBanner } from "./ArteBanner";

/** Os sócios e as credenciais (arte de 03/10/2026, cópia da opção 2 sugerida ao Roberto): Lucas
 *  Bueno com a placa de mestre do Subido PRO (formação de gestores de tráfego do Pedro Sobral) e
 *  Roberto Lino com o troféu do G4 Traction (imersão de gestão da G4 Educação). Fica entre o
 *  formulário e "O que a Lone faz". */
export function FaixaSocios() {
  return (
    <ArteBanner
      id="socios"
      titulo="Estudamos com quem é referência no Brasil para a sua empresa vender mais"
      src="/socios/estudamos-com-quem-e-referencia.webp"
      alt="Lucas Bueno, mestre Subido PRO, e Roberto Lino, G4 Traction, sócios da Lone Mídia: o tráfego com a formação do Subido PRO, a gestão com o G4 Traction e o resultado no seu caixa."
      textoCelular="O tráfego com a formação do Subido PRO, a gestão com o G4 Traction e o resultado no seu caixa: Lucas Bueno e Roberto Lino, sócios da Lone."
      className="pt-6 sm:pt-10"
    />
  );
}
