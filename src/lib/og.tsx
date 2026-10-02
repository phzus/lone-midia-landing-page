import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Imagem de compartilhamento (1200×630) no padrão da marca: degradê marinho → royal, logo,
// selo no canto e o título com o trecho de ênfase em itálico. Usada pelos posts do blog e pelas
// páginas de SEO (cidade, serviço, segmento).
const size = { width: 1200, height: 630 };

export async function cartaoOg({
  titulo,
  enfase,
  selo,
  rodape,
  endereco,
}: {
  titulo: string;
  enfase: string;
  selo: string;
  rodape: string;
  endereco: string;
}) {
  const raiz = process.cwd();
  const [semi, italico, logo] = await Promise.all([
    readFile(join(raiz, "assets/fontes/IBMPlexSans-SemiBold.ttf")),
    readFile(join(raiz, "assets/fontes/IBMPlexSans-BoldItalic.ttf")),
    readFile(join(raiz, "public/brand/logo.png")),
  ]);

  const i = titulo.indexOf(enfase);
  const antes = i >= 0 ? titulo.slice(0, i) : titulo;
  const depois = i >= 0 ? titulo.slice(i + enfase.length) : "";
  const tamanhoTitulo = titulo.length > 70 ? 54 : 62;
  const palavras = [
    ...antes.split(/\s+/).filter(Boolean).map((texto) => ({ texto, enfase: false })),
    ...(i >= 0 ? enfase.split(/\s+/).map((texto) => ({ texto, enfase: true })) : []),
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
            {selo}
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
          <span>{rodape}</span>
          <span>{endereco}</span>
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
