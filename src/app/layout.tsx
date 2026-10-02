import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { CIDADES_LAGOS } from "@/lib/content";
import { MetaPixel } from "@/components/MetaPixel";
import { FundoMarca } from "@/components/ui/FundoMarca";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { ConsentBanner } from "@/components/ConsentBanner";

// A fonte das LPs da V4 que o Roberto mandou como referência (02/10/2026): grotesca de
// largura normal, frase em caixa baixa e o trecho de ênfase em itálico bold.
const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  // Confirmação de dono no Google Search Console pela tag HTML. Melhor ainda é confirmar pelo
  // DNS (propriedade de domínio, cobre www e sem www); aí esta variável fica vazia.
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  title: {
    default: `${SITE.name} — Assessoria de marketing e vendas na Região dos Lagos`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  icons: {
    icon: [
      {
        url: "/favicon-light.png",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon-dark.png",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/favicon-dark.png",
  },
  keywords: [
    "assessoria de marketing",
    "assessoria de vendas",
    "tráfego pago",
    "agência de marketing Região dos Lagos",
    "marketing Cabo Frio",
    "Lone Growth",
    "Âncora CRM",
  ],
  authors: [{ name: SITE.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Marketing que vira venda`,
    description: SITE.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Lone Mídia — marketing que vira venda" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Marketing que vira venda`,
    description: SITE.description,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#1f4bfa",
  colorScheme: "dark",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  telephone: `+${SITE.whatsappNumber}`,
  description: SITE.description,
  image: `${SITE.url}/og.jpg`,
  areaServed: CIDADES_LAGOS.map((c) => ({ "@type": "City", name: c.nome })),
  sameAs: [SITE.instagram],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${plex.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-night text-ink" suppressHydrationWarning>
        <FundoMarca />
        {children}
        <MetaPixel />
        <GoogleAnalytics />
        <ConsentBanner />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
