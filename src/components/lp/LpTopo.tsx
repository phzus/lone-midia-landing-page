import Image from "next/image";
import { Container } from "@/components/ui/Container";

/** Topo da página de anúncio: só a marca e o botão para o formulário. Sem menu: cada link é uma
 *  saída antes do cadastro. O logo não é link pelo mesmo motivo. */
export function LpTopo() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-night/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Image src="/brand/logo.png" alt="Lone Mídia" width={220} height={42} priority className="h-auto w-[132px] sm:w-[150px]" />
        <a
          href="#formulario"
          className="inline-flex min-h-10 items-center rounded-md bg-brand px-4 text-sm font-semibold text-white transition hover:bg-brand-hi"
        >
          <span className="sm:hidden">Diagnóstico grátis</span>
          <span className="max-sm:hidden">Quero meu diagnóstico</span>
        </a>
      </Container>
    </header>
  );
}
