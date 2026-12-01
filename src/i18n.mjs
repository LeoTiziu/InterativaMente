// =========================================================
// Tradução do site (PT → EN / ES) no momento do build.
// O conteúdo é escrito em português em src/; os dicionários
// i18n/en.json e i18n/es.json mapeiam "texto em PT" → "tradução".
// Textos sem tradução ficam em português e são listados no build.
// =========================================================
import { readFileSync, existsSync } from "node:fs";
import { SITE_URL } from "./config.mjs";
import { wordsHtml, WORDS_REGISTRY } from "./layout.mjs";

export const LANGS = {
  pt: { code: "pt-BR", og: "pt_BR", label: "PT", name: "Português", dir: "" },
  en: { code: "en", og: "en_US", label: "EN", name: "English", dir: "en/" },
  es: { code: "es", og: "es_ES", label: "ES", name: "Español", dir: "es/" },
};

export function loadDict(lang) {
  const f = `i18n/${lang}.json`;
  return existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : {};
}

const norm = (s) => s.replace(/\s+/g, " ").trim();
const hasLetters = (s) => /\p{L}/u.test(s);
const TRANSLATABLE_ATTRS = ["alt", "aria-label", "title", "data-cursor", "data-yt-title", "data-open", "data-close", "placeholder"];

/** Percorre o HTML chamando fn em cada trecho de texto traduzível. */
function walk(html, onText, onTag) {
  let out = "", i = 0, skip = null, skipW = false;
  while (i < html.length) {
    if (html[i] === "<") {
      const end = html.indexOf(">", i);
      const tag = html.slice(i, end + 1);
      const name = (tag.match(/^<\/?([a-zA-Z0-9-]+)/) || [])[1]?.toLowerCase();
      if (skip) { if (tag.toLowerCase() === `</${skip}>`) skip = null; out += tag; }
      else if (tag.startsWith("<!--")) { const e = html.indexOf("-->", i); out += html.slice(i, e + 3); i = e + 3; continue; }
      else {
        if ((name === "script" || name === "style") && !tag.startsWith("</")) skip = name;
        skipW = /^<span class="w[ "]/.test(tag);
        out += onTag ? onTag(tag, name) : tag;
      }
      i = end + 1;
    } else {
      const next = html.indexOf("<", i);
      const text = html.slice(i, next === -1 ? html.length : next);
      out += skip || skipW ? text : onText(text);
      i = next === -1 ? html.length : next;
    }
  }
  return out;
}

/** Lista os textos (para montar/atualizar os dicionários). */
export function extract(html) {
  const found = new Set();
  const add = (t) => { const n = norm(t); if (n && hasLetters(n)) found.add(n); };
  walk(html, (t) => (add(t), t), (tag, name) => {
    for (const a of TRANSLATABLE_ATTRS) { const m = tag.match(new RegExp(`\\s${a}="([^"]*)"`)); if (m) add(m[1]); }
    if (name === "meta" && /name="description"|property="og:(title|description)"/.test(tag)) { const m = tag.match(/content="([^"]*)"/); if (m) add(m[1]); }
    const w = tag.match(/wa\.me\/\d+\?text=([^"&]+)/); if (w) add(decodeURIComponent(w[1]));
    return tag;
  });
  for (const raw of WORDS_REGISTRY) found.add(raw);
  return found;
}

/** Traduz uma página inteira para o idioma informado. */
export function translate(html, lang, dict, missing) {
  const T = (s) => {
    const n = norm(s);
    if (!n || !hasLetters(n)) return s;
    if (dict[n] !== undefined) {
      const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0];
      return lead + dict[n] + trail;
    }
    missing && missing.add(n);
    return s;
  };
  // 1) frases "palavra por palavra" (efeito de leitura no scroll)
  for (const raw of WORDS_REGISTRY) {
    const pt = wordsHtml(raw);
    if (html.includes(pt)) html = html.split(pt).join(wordsHtml(dict[raw] ?? (missing && missing.add(raw), raw)));
  }
  // 2) textos e atributos
  return walk(html, T, (tag, name) => {
    let t = tag;
    for (const a of TRANSLATABLE_ATTRS) t = t.replace(new RegExp(`(\\s${a}=")([^"]*)(")`), (m, p, v, q) => p + T(v) + q);
    if (name === "meta" && /name="description"|property="og:(title|description)"/.test(t)) t = t.replace(/(content=")([^"]*)(")/, (m, p, v, q) => p + T(v) + q);
    t = t.replace(/(wa\.me\/\d+\?text=)([^"&]+)/, (m, p, v) => p + encodeURIComponent(T(decodeURIComponent(v))));
    return t;
  });
}

/** Seletor de idioma, hreflang, caminhos e metadados por idioma. */
export function localize(html, lang, file) {
  const L = LANGS[lang];
  const up = lang === "pt" ? "" : "../";
  const urlOf = (l) => SITE_URL + LANGS[l].dir + (file === "index.html" ? "" : file);
  const hrefOf = (l) => up + LANGS[l].dir + file;

  const sw = `<div class="lang" role="navigation" aria-label="Idioma / Language">${Object.keys(LANGS)
    .map((l) => l === lang
      ? `<a href="${file}" aria-current="true" lang="${LANGS[l].code}" title="${LANGS[l].name}">${LANGS[l].label}</a>`
      : `<a href="${hrefOf(l)}" hreflang="${LANGS[l].code}" lang="${LANGS[l].code}" title="${LANGS[l].name}" data-lang="${l}">${LANGS[l].label}</a>`)
    .join("")}</div>`;
  const alts = Object.keys(LANGS).map((l) => `<link rel="alternate" hreflang="${LANGS[l].code}" href="${urlOf(l)}">`).join("\n")
    + `\n<link rel="alternate" hreflang="x-default" href="${urlOf("pt")}">`;

  html = html
    .replace(`<html lang="pt-BR"`, `<html lang="${L.code}"`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${urlOf(lang)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${urlOf(lang)}">`)
    .replace(`<meta property="og:locale" content="pt_BR">`, `<meta property="og:locale" content="${L.og}">\n${Object.keys(LANGS).filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${LANGS[l].og}">`).join("\n")}`)
    .replace("<!--HREFLANG-->", alts)
    .split("<!--LANG-->").join(sw);

  if (up) html = html.replace(/(\s(?:src|href)=")(assets\/)/g, `$1${up}$2`);
  return html;
}

/** Sitemap com alternativas de idioma */
export function sitemap(files) {
  const today = new Date().toISOString().slice(0, 10);
  const u = (l, f) => SITE_URL + LANGS[l].dir + (f === "index.html" ? "" : f);
  const rows = files.flatMap((f) => Object.keys(LANGS).map((l) => `  <url>
    <loc>${u(l, f)}</loc><lastmod>${today}</lastmod>
${Object.keys(LANGS).map((a) => `    <xhtml:link rel="alternate" hreflang="${LANGS[a].code}" href="${u(a, f)}"/>`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${u("pt", f)}"/>
  </url>`));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${rows.join("\n")}
</urlset>
`;
}
