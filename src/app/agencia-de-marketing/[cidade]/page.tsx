import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaSeoView } from "@/components/seo/PaginaSeoView";
import { metadataDaPagina } from "@/lib/seo/metadata";
import { CIDADES_SEO } from "@/lib/seo/cidades";

type Props = { params: Promise<{ cidade: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CIDADES_SEO.map((p) => ({ cidade: p.caminho.split("/").pop()! }));
}

function porCidade(cidade: string) {
  return CIDADES_SEO.find((p) => p.caminho === `/agencia-de-marketing/${cidade}`);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = porCidade((await params).cidade);
  return p ? metadataDaPagina(p) : {};
}

export default async function Page({ params }: Props) {
  const p = porCidade((await params).cidade);
  if (!p) notFound();
  return (
    <PaginaSeoView
      pagina={p}
      migalhas={[{ nome: "Agência de marketing", href: "/agencia-de-marketing" }, { nome: p.rotulo }]}
    />
  );
}
