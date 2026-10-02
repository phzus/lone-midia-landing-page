import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaSeoView } from "@/components/seo/PaginaSeoView";
import { metadataDaPagina } from "@/lib/seo/metadata";
import { SEGMENTOS_SEO } from "@/lib/seo/segmentos";

type Props = { params: Promise<{ nicho: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SEGMENTOS_SEO.map((p) => ({ nicho: p.caminho.split("/").pop()! }));
}

function porNicho(nicho: string) {
  return SEGMENTOS_SEO.find((p) => p.caminho === `/marketing-para/${nicho}`);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = porNicho((await params).nicho);
  return p ? metadataDaPagina(p) : {};
}

export default async function Page({ params }: Props) {
  const p = porNicho((await params).nicho);
  if (!p) notFound();
  return <PaginaSeoView pagina={p} migalhas={[{ nome: p.rotulo }]} />;
}
