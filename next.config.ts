import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  // 'unsafe-eval' só em dev (HMR/React devtools). Produção fica sem.
  // bzrcdn.openai.com serve o SDK do Pixel do ChatGPT Ads. Sem ele aqui, o shim inline cria
  // window.oaiq e o <script> aparece no DOM, mas o SDK NUNCA EXECUTA — parece instalado e não é.
  // Só o console denuncia ("violates ... script-src"). Pegadinha real em 04/11/2026.
  `script-src 'self' 'unsafe-inline' ${isDev ? "'unsafe-eval'" : ""} https://connect.facebook.net https://challenges.cloudflare.com https://www.googletagmanager.com https://bzrcdn.openai.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self'",
  // Os dois últimos são o gateway da API de Conversões da Meta configurado no Pixel da Lone
  // ("openbridge" na config do Pixel, visto em 03/10/2026). Sem eles a CSP bloqueava o envio pelo
  // servidor e a Meta só recebia o que o navegador conseguia mandar. Se o gateway mudar de endereço,
  // o console do navegador mostra o bloqueio ("violates ... connect-src").
  // bzr.openai.com é para onde o SDK manda os eventos (os dois domínios estão escritos dentro
  // do próprio oaiq.min.js: bzrcdn serve o arquivo, bzr recebe a medição).
  "connect-src 'self' https://www.facebook.com https://challenges.cloudflare.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://fh-118116076e9a4c2a96a99fbb70bea2a0.ecs.us-west-2.on.aws https://bded8a3c6ae-1-1053047382554.us-central1.run.app https://bzr.openai.com https://bzrcdn.openai.com",
  "frame-src https://challenges.cloudflare.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Post renomeado em 02/10/2026 (a página /marketing-para/lojas-de-material-de-construcao
  // ficou com a busca comercial; o post mira "ideias de marketing…").
  // Página de anúncio (03/10/2026): quem chega em diagnostico.lonemidia.com vê /diagnostico. A mesma
  // página responde em www.lonemidia.com/diagnostico (útil para testar antes do DNS). Os outros
  // endereços no subdomínio mostram o site normal, com canonical apontando para o www.
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: "diagnostico.lonemidia.com" }],
          destination: "/diagnostico",
        },
      ],
    };
  },
  async redirects() {
    return [
      {
        source: "/blog/marketing-para-loja-de-material-de-construcao",
        destination: "/blog/ideias-de-marketing-para-loja-de-material-de-construcao",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      // Artes dos posts da ficha do Google: liberadas para outro site buscar (o formulário de
      // postagem do Google puxa a imagem por aqui). São as mesmas artes públicas do Instagram.
      { source: "/ficha-google/:path*", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] },
    ];
  },
};

export default nextConfig;
