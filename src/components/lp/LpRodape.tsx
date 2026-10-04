import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SITE } from "@/lib/site";

/** Rodapé mínimo: dados da empresa e a política (obrigatória por causa do formulário). Sem os links
 *  de cidade e serviço do site: aqui eles só seriam saída. */
export function LpRodape() {
  return (
    <footer className="border-t border-white/10 bg-night/60 py-8 text-sm text-ink-mute">
      <Container className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <p>
          Lone Mídia © {new Date().getFullYear()} · {SITE.razaoSocial} · CNPJ {SITE.cnpj}
        </p>
        <p>
          {SITE.endereco.rua} · {SITE.endereco.bairro}, {SITE.endereco.cidade}/{SITE.endereco.uf} ·{" "}
          <Link href="/politica-de-privacidade" className="underline underline-offset-2 hover:text-white">
            Política de Privacidade
          </Link>
        </p>
      </Container>
    </footer>
  );
}
