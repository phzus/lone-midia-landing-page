import { POSTS } from "@/lib/blog";
import { cartaoOg } from "@/lib/og";

// Imagem de compartilhamento de cada post (WhatsApp, Facebook, LinkedIn). Fica numa rota própria,
// fora do segmento do post: como `opengraph-image.tsx` ao lado da página, o Turbopack do dev
// quebrava a página do post com "require is not defined".
export const dynamic = "force-static";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug) ?? POSTS[0];
  return cartaoOg({
    titulo: post.titulo,
    enfase: post.enfase,
    selo: post.tag,
    rodape: "Blog da Lone Mídia",
    endereco: "lonemidia.com/blog",
  });
}
