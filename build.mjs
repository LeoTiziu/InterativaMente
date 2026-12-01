// Gera as páginas HTML a partir de src/ — rode: node build.mjs
import { writeFileSync, existsSync, rmSync } from "node:fs";
import { SITE_URL, CUSTOM_DOMAIN } from "./src/config.mjs";
import home from "./src/pages/home.mjs";
import { prefeituras, escolas, professores, familias } from "./src/pages/audience.mjs";
import { solucao, sobre, contato, notFound } from "./src/pages/other.mjs";
import { smartbus, matematica } from "./src/pages/products.mjs";

const pages = {
  "index.html": home,
  "solucao.html": solucao,
  "matematica-estrelar.html": matematica,
  "smartbus.html": smartbus,
  "prefeituras.html": prefeituras,
  "escolas.html": escolas,
  "professores.html": professores,
  "familias.html": familias,
  "sobre.html": sobre,
  "contato.html": contato,
  "404.html": notFound,
};

for (const [file, html] of Object.entries(pages)) {
  writeFileSync(file, html);
  console.log("✓", file, (html.length / 1024).toFixed(1) + " KB");
}

const today = new Date().toISOString().slice(0, 10);
const urls = Object.keys(pages).filter((f) => f !== "404.html");
writeFileSync(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((f) => `  <url><loc>${SITE_URL}${f === "index.html" ? "" : f}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`
);
writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`);
writeFileSync(".nojekyll", "");

if (CUSTOM_DOMAIN) {
  writeFileSync("CNAME", CUSTOM_DOMAIN + "\n");
  console.log("✓ CNAME →", CUSTOM_DOMAIN);
} else if (existsSync("CNAME")) {
  rmSync("CNAME");
  console.log("✓ CNAME removido (prévia no github.io)");
}
console.log("✓ sitemap.xml, robots.txt");
