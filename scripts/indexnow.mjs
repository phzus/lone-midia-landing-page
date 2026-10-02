// Avisa o Bing (e quem usa o IndexNow) das páginas do site, lendo o sitemap no ar.
// O índice do Bing alimenta a busca do ChatGPT e do Copilot. O Google não usa IndexNow:
// para ele, o caminho é o Search Console. Rodar depois de cada publicação:
//   node scripts/indexnow.mjs
const HOST = "www.lonemidia.com";
const KEY = "815525a8f4e2f1a56c7ac6445ce14cc2"; // arquivo public/815525a8f4e2f1a56c7ac6445ce14cc2.txt
const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const r = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${r.status} ${r.statusText} (${urlList.length} endereços)`);
