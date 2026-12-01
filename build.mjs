// Gera as páginas HTML (PT, EN, ES) a partir de src/ — rode: node build.mjs
//   node build.mjs --extract   → atualiza i18n/_textos.json com todos os textos em PT
import { writeFileSync, existsSync, rmSync, mkdirSync } from "node:fs";
import { CUSTOM_DOMAIN } from "./src/config.mjs";
import home from "./src/pages/home.mjs";
import { prefeituras, escolas, professores, familias } from "./src/pages/audience.mjs";
import { solucao, sobre, contato, notFound } from "./src/pages/other.mjs";
import { guardabus, matematica } from "./src/pages/products.mjs";
import { solucoes } from "./src/pages/solucoes.mjs";
import { LANGS, loadDict, translate, localize, extract, sitemap } from "./src/i18n.mjs";

const pages = {
  "index.html": home,
  "solucoes.html": solucoes,
  "solucao.html": solucao,
  "matematica-estrelar.html": matematica,
  "guardabus.html": guardabus,
  "prefeituras.html": prefeituras,
  "escolas.html": escolas,
  "professores.html": professores,
  "familias.html": familias,
  "sobre.html": sobre,
  "contato.html": contato,
  "404.html": notFound,
};

// Lista de textos para tradução
if (process.argv.includes("--extract")) {
  const all = new Set();
  for (const html of Object.values(pages)) for (const t of extract(html)) all.add(t);
  mkdirSync("i18n", { recursive: true });
  writeFileSync("i18n/_textos.json", JSON.stringify([...all], null, 1));
  console.log(`✓ ${all.size} textos em i18n/_textos.json`);
  process.exit(0);
}

for (const lang of Object.keys(LANGS)) {
  const dict = lang === "pt" ? null : loadDict(lang);
  const missing = new Set();
  const dir = LANGS[lang].dir;
  if (dir) mkdirSync(dir, { recursive: true });
  for (const [file, html] of Object.entries(pages)) {
    if (file === "404.html" && dir) continue; // o GitHub Pages usa só o 404 da raiz
    const out = localize(dict ? translate(html, lang, dict, missing) : html, lang, file);
    writeFileSync(dir + file, out);
  }
  console.log(`✓ ${LANGS[lang].name}: ${Object.keys(pages).length} páginas${missing.size ? ` — ${missing.size} textos sem tradução (ficaram em PT)` : ""}`);
  if (missing.size && process.argv.includes("--missing")) console.log([...missing].map((m) => "   · " + m).join("\n"));
}

// Endereço antigo do produto (antes chamado SmartBus) → GuardaBus
for (const lang of Object.keys(LANGS)) {
  const dir = LANGS[lang].dir;
  writeFileSync(dir + "smartbus.html", `<!doctype html><html lang="${LANGS[lang].code}"><head><meta charset="utf-8"><title>GuardaBus</title><meta name="robots" content="noindex"><link rel="canonical" href="guardabus.html"><meta http-equiv="refresh" content="0; url=guardabus.html"></head><body><a href="guardabus.html">GuardaBus</a></body></html>`);
}

writeFileSync("sitemap.xml", sitemap(Object.keys(pages).filter((f) => f !== "404.html")));
writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${(await import("./src/config.mjs")).SITE_URL}sitemap.xml\n`);
writeFileSync(".nojekyll", "");

if (CUSTOM_DOMAIN) {
  writeFileSync("CNAME", CUSTOM_DOMAIN + "\n");
  console.log("✓ CNAME →", CUSTOM_DOMAIN);
} else if (existsSync("CNAME")) {
  rmSync("CNAME");
}
console.log("✓ sitemap.xml (com hreflang), robots.txt");
