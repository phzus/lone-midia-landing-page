import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { POSTS } from "@/lib/blog";

// Imagem de compartilhamento de cada post (WhatsApp, Facebook, LinkedIn). Fica numa rota própria,
// fora do segmento do post: como `opengraph-image.tsx` ao lado da página, o Turbopack do dev
// quebrava a página do post com "require is not defined".
const size = { width: 1200, height: 630 };

export const dynamic = "force-static";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug) ?? POSTS[0];
  const raiz = process.cwd();
  const [semi, italico, logo] = await Promise.all([
    readFile(join(raiz, "assets/fontes/IBMPlexSans-SemiBold.ttf")),
    readFile(join(raiz, "assets/fontes/IBMPlexSans-BoldItalic.ttf")),
    readFile(join(raiz, "public/brand/logo.png")),
  ]);

  const i = post.titulo.indexOf(post.enfase);
  const antes = i >= 0 ? post.titulo.slice(0, i) : post.titulo;
  const depois = i >= 0 ? post.titulo.slice(i + post.enfase.length) : "";
  const tamanhoTitulo = post.titulo.length > 70 ? 54 : 62;
  const palavras = [
    ...antes.split(/\s+/).filter(Boolean).map((texto) => ({ texto, enfase: false })),
    ...(i >= 0 ? post.enfase.split(/\s+/).map((texto) => ({ texto, enfase: true })) : []),
    ...depois.split(/\s+/).filter(Boolean).map((texto) => ({ texto, enfase: false })),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #031248 0%, #0a2bc2 60%, #1f4bfa 100%)",
          color: "white",
          fontFamily: "Plex",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${logo.toString("base64")}`} width={208} height={40} alt="" />
          <div
            style={{
              display: "flex",
              background: "white",
              color: "#1f4bfa",
              fontSize: 22,
              padding: "8px 16px",
              borderRadius: 6,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            {post.tag}
          </div>
        </div>
        {/* Uma palavra por item: o Satori come o espaço nas bordas dos trechos. */}
        <div style={{ display: "flex", flexWrap: "wrap", columnGap: 16, fontSize: tamanhoTitulo, lineHeight: 1.12, letterSpacing: -1 }}>
          {palavras.map((p, n) => (
            <span key={n} style={p.enfase ? { fontFamily: "PlexItalico", color: "#b9c8ff" } : {}}>
              {p.texto}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#dce4ff" }}>
          <span>Blog da Lone Mídia</span>
          <span>lonemidia.com/blog</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Plex", data: semi, weight: 600, style: "normal" },
        { name: "PlexItalico", data: italico, weight: 700, style: "italic" },
      ],
    },
  );
}
