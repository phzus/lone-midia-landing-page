/**
 * Fundo da marca atrás do site inteiro: arcos de luz royal e o "M" da Lone em contorno, arte
 * enviada pelo Roberto em 02/10/2026. Fica fixo na tela e o conteúdo rola por cima, então toda
 * dobra mostra um pedaço dele sem repetir a imagem a cada seção.
 *
 * A imagem entra apagada (opacidade baixa sobre o night): a pedido do Roberto, o fundo é clima,
 * não informação — linha brilhante passando atrás de título deixava a página "suja". O arquivo é
 * a arte clara, sem desfoque, em 2880 px (tela retina): escurecer aqui no navegador, e não no
 * arquivo, faz as manchas da compressão sumirem junto. Seções de leitura longa ainda põem um
 * véu próprio por cima (ver docs/DESIGN.md, "Imagem").
 *
 * `h-lvh` (altura da tela com a barra do navegador recolhida) evita que a imagem dê um pulo no
 * celular quando a barra de endereço aparece e some durante a rolagem.
 */
export function FundoMarca() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh bg-night">
      <picture className="block h-full w-full">
        <source media="(min-width: 768px)" type="image/avif" srcSet="/fundos/topo.avif" />
        <source media="(min-width: 768px)" type="image/webp" srcSet="/fundos/topo.webp" />
        <source type="image/avif" srcSet="/fundos/topo-celular.avif" />
        <img
          src="/fundos/topo-celular.webp"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[60%_top] opacity-[0.36] md:object-center"
        />
      </picture>
    </div>
  );
}
