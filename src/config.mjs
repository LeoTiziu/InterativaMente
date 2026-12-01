// =========================================================
// CONFIGURAÇÃO DO SITE — edite aqui e rode `node build.mjs`
// =========================================================

// URL pública do site (usada em canonical, Open Graph, sitemap).
// Prévia no GitHub Pages:  "https://leotiziu.github.io/InterativaMente/"
// Domínio oficial:         "https://www.interativamente.com/"
export const SITE_URL = "https://leotiziu.github.io/InterativaMente/";

// Domínio próprio para o GitHub Pages. Deixe "" enquanto estiver na prévia.
// Quando for trocar, coloque "www.interativamente.com" — o build cria o arquivo CNAME.
export const CUSTOM_DOMAIN = "";

export const BRAND = "InterativaMente";
export const LEGAL = "Interativamente Educação e Tecnologia";

export const CONTACT = {
  phone: "+55 (35) 98477-7171",
  phoneRaw: "5535984777171",
  email: "contato@interativamente.com",
  support: "ti@interativamente.com",
  address: "Av. BPS, 1303 — Campus UNIFEI, Prédio J3, sala 37 — Pinheirinho, Itajubá/MG — 37500-903",
  addressShort: "Campus UNIFEI · Itajubá/MG",
  maps: "https://maps.app.goo.gl/uyMAdTFdnBfdmJX36",
  form: "https://docs.google.com/forms/d/e/1FAIpQLScNHTngjDZCaRWuL8fNk-1Z-q2YDic3bZKX0__02C7u1oVZ7g/viewform",
  linkedin: "https://www.linkedin.com/company/interativamente-edtech",
  instagram: "https://www.instagram.com/interativamente.tecnologia/",
};

// Produtos
export const PRODUCTS = {
  trilha: { name: "Trilha do Saber", href: "solucao.html" },
  mat: {
    name: "Matemática Estrelar",
    href: "matematica-estrelar.html",
    play: "https://play.google.com/store/apps/details?id=com.interativamente.matematicaestrelar",
  },
  bus: { name: "SmartBus", href: "smartbus.html" },
};

export const wa =(msg = "Olá! Vim pelo site da InterativaMente e quero saber mais.") =>
  `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(msg)}`;
