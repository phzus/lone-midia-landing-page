import { Container } from "@/components/ui/Container";
import { SITE } from "@/lib/site";

// Processo em etapas: 7 de 9 agências pesquisadas em 03/10/2026 mostram (docs/MELHORIAS-2026-10.md).
// Só entregáveis que a Lone já tem; nenhum prazo além do da resposta, que o Roberto definiu.
const PASSOS = [
  {
    titulo: "Diagnóstico gratuito",
    texto: `Você preenche o formulário e um especialista te chama no WhatsApp ${SITE.prazoResposta} para uma conversa de 30 minutos por vídeo sobre seus anúncios, seu Instagram e seu atendimento.`,
  },
  {
    titulo: "Plano com meta de venda",
    texto: "O que fazer no anúncio, no Instagram e no atendimento, com a verba de anúncio separada do valor da Lone.",
  },
  {
    titulo: "Tudo no ar pelo mesmo time",
    texto: "Anúncio no Meta e no Google, conteúdo do Instagram e o roteiro do atendimento no WhatsApp, sem fornecedor culpando o outro.",
  },
  {
    titulo: "Acompanhamento de perto",
    texto: "Painel atualizado todo dia, relatório toda semana no seu WhatsApp e reunião todo mês para ajustar a rota.",
  },
] as const;

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="py-16 sm:py-20" aria-labelledby="como-funciona-titulo">
      <Container>
        <p className="kicker">Como funciona</p>
        <h2 id="como-funciona-titulo" className="display mt-4 max-w-2xl text-[clamp(2rem,3.8vw,2.75rem)] font-medium">
          Do diagnóstico ao <span className="enfase text-[#9db3ff]">acompanhamento</span>, em 4 passos
        </h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PASSOS.map((p, i) => (
            // No celular o número fica ao lado do título (o passo ocupa menos altura).
            <li key={p.titulo} className="flex gap-4 rounded-2xl border border-white/12 bg-coal/70 p-5 sm:block sm:p-6">
              <span className="display shrink-0 text-2xl font-semibold text-brand-ink sm:text-3xl">{String(i + 1).padStart(2, "0")}</span>
              <span className="block">
                <span className="block text-lg font-semibold text-white sm:mt-3">{p.titulo}</span>
                <span className="mt-1.5 block text-sm leading-relaxed text-ink-soft sm:mt-2">{p.texto}</span>
              </span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
