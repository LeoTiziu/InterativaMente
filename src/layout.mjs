import { SITE_URL, BRAND, LEGAL, CONTACT, wa } from "./config.mjs";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

/** Versão do arquivo (hash do conteúdo) para o navegador sempre baixar a versão nova */
const v = (file) => { try { return createHash("md5").update(readFileSync(file)).digest("hex").slice(0, 8); } catch { return "1"; } };
const asset = (file) => `${file}?v=${v(file)}`;

export const ARROW = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
export const WA_ICON = `<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.04 3C9.4 3 4 8.36 4 14.97c0 2.11.56 4.17 1.62 5.99L4 29l8.25-1.6a12.1 12.1 0 0 0 3.79.6C22.68 28 28 22.64 28 16.03 28 9.42 22.68 3 16.04 3Zm0 22.9c-1.2 0-2.4-.2-3.53-.6l-.25-.09-4.9.95.97-4.77-.16-.26a9.86 9.86 0 0 1-1.52-5.2c0-5.46 4.45-9.9 9.4-9.9 5.47 0 9.9 4.44 9.9 9.9 0 5.47-4.43 9.97-9.9 9.97Zm5.42-7.4c-.3-.15-1.76-.86-2.03-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.57-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"/></svg>`;

/** Quebra um título em linhas com máscara para animação. */
export const lines = (arr) => arr.map((l) => `<span class="line"><span>${l}</span></span>`).join("");

/** Divide um texto em palavras (para o efeito de leitura no scroll). Aceita *destaque* com classe. */
export const WORDS_REGISTRY = new Set();
export const words = (text) => (WORDS_REGISTRY.add(text), wordsHtml(text));
export const wordsHtml = (text) =>
  text.replace(/\{(\w[\w-]*)\|([^}]+)\}|(\S+)/g, (m, cls, inner, w) => {
    if (cls) return inner.split(" ").map((x) => `<span class="w ${cls}">${x}</span>`).join(" ");
    return `<span class="w">${w}</span>`;
  });

/* Navegação: soluções (produtos) e públicos */
export const SOLUTIONS = [
  { key: "bus", href: "guardabus.html", name: "GuardaBus", when: "No caminho", desc: "Segurança no transporte escolar", c: "var(--mint)" },
  { key: "solucao", href: "solucao.html", name: "Trilha do Saber", when: "Na sala de aula", desc: "Realidade Aumentada e ODS para escolas", c: "var(--orange)" },
  { key: "mat", href: "matematica-estrelar.html", name: "Matemática Estrelar", when: "Em casa", desc: "Jogo de matemática para a família", c: "var(--amber)" },
];
export const AUDIENCES = [
  { key: "prefeituras", href: "prefeituras.html", name: "Prefeituras", desc: "Trilha do Saber e GuardaBus para a rede" },
  { key: "escolas", href: "escolas.html", name: "Escolas", desc: "Públicas e privadas" },
  { key: "professores", href: "professores.html", name: "Professores", desc: "Aula pronta e gamificada" },
  { key: "familias", href: "familias.html", name: "Famílias", desc: "Aprender em casa e na escola" },
];

function navHtml(current) {
  const inSol = current === "solucoes" || SOLUTIONS.some((x) => x.key === current);
  const inAud = AUDIENCES.some((x) => x.key === current);
  const caret = `<svg class="dd__caret" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return `
      <div class="dd">
        <a class="link-u dd__trigger" href="solucoes.html" aria-haspopup="true"${inSol ? ' aria-current="page"' : ""}>Soluções ${caret}</a>
        <div class="dd__panel dd__panel--prods">
          ${SOLUTIONS.map((x, i) => `<a class="dd__prod" href="${x.href}" style="--pc:${x.c}"${x.key === current ? ' aria-current="page"' : ""}><span class="dd__when">0${i + 1} · ${x.when}</span><strong>${x.name}</strong><span>${x.desc}</span></a>`).join("")}
          <a class="dd__all" href="solucoes.html">Ver todas as soluções ${ARROW}</a>
        </div>
      </div>
      <div class="dd">
        <a class="link-u dd__trigger" href="index.html#publicos" aria-haspopup="true"${inAud ? ' aria-current="page"' : ""}>Para quem ${caret}</a>
        <div class="dd__panel dd__panel--list">
          ${AUDIENCES.map((x) => `<a class="dd__item" href="${x.href}"${x.key === current ? ' aria-current="page"' : ""}><strong>${x.name}</strong><span>${x.desc}</span></a>`).join("")}
        </div>
      </div>
      <a class="link-u" href="sobre.html"${current === "sobre" ? ' aria-current="page"' : ""}>Sobre</a>
      <a class="link-u" href="contato.html"${current === "contato" ? ' aria-current="page"' : ""}>Contato</a>`;
}

function menuHtml() {
  const big = (x, i) => `<li><a href="${x.href}" style="--hc:${x.c}"><small>0${i + 1}</small>${x.name}</a></li>`;
  const sm = (href, label) => `<li><a href="${href}">${label}</a></li>`;
  return `
  <div class="menu__groups">
    <div class="menu__group">
      <h4>Soluções</h4>
      <ul class="menu__list">${SOLUTIONS.map(big).join("")}</ul>
      <a class="menu__all" href="solucoes.html">Ver todas as soluções →</a>
    </div>
    <div class="menu__group">
      <h4>Para quem</h4>
      <ul class="menu__list menu__list--sm">${AUDIENCES.map((x) => sm(x.href, x.name)).join("")}</ul>
      <h4 style="margin-top:28px">InterativaMente</h4>
      <ul class="menu__list menu__list--sm">${sm("index.html", "Início")}${sm("sobre.html", "Sobre nós")}${sm("contato.html", "Contato")}</ul>
    </div>
  </div>`;
}

export function head({ title, description, file, image = "assets/img/og-image.jpg", theme = "#000086" }) {
  const url = SITE_URL + (file === "index.html" ? "" : file);
  const fullTitle = file === "index.html" ? `${BRAND} — Educação e Tecnologia` : `${title} — ${BRAND}`;
  return `<!doctype html>
<html lang="pt-BR" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="${theme}">
<link rel="canonical" href="${url}">
<!--HREFLANG-->
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE_URL}${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/img/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="assets/img/logo-mark.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${asset("assets/css/style.css")}">
<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND,
    legalName: LEGAL,
    url: SITE_URL,
    logo: SITE_URL + "assets/img/logo-mark.png",
    email: CONTACT.email,
    telephone: CONTACT.phone,
    address: { "@type": "PostalAddress", streetAddress: "Av. BPS, 1303 — Campus UNIFEI, Prédio J3, sala 37", addressLocality: "Itajubá", addressRegion: "MG", postalCode: "37500-903", addressCountry: "BR" },
    sameAs: [CONTACT.linkedin, CONTACT.instagram],
  })}</script>
</head>`;
}

export function header({ current, light = false, solid = false }) {
  return `
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<div class="cursor" aria-hidden="true"><span></span></div>
<div class="curtain" aria-hidden="true"></div>

<header class="header${light ? " header--light" : ""}${solid ? " header--solid" : ""}">
  <a href="index.html" class="logo" aria-label="${BRAND} — início">
    <img src="assets/img/logo-mark.png" alt="" width="42" height="42">
    <span>interativa<b>Mente</b></span>
  </a>
  <nav class="nav" aria-label="Principal">
    <div class="nav__links">${navHtml(current)}
    </div>
    <!--LANG-->
    <a href="contato.html" class="btn btn--orange" data-magnetic>Pedir orçamento ${ARROW}</a>
    <button class="menu-btn" aria-expanded="false" aria-controls="menu"><span class="menu-btn__icon"></span><span class="menu-btn__label" data-open="Menu" data-close="Fechar">Menu</span></button>
  </nav>
</header>

<div class="menu" id="menu" aria-hidden="true">
${menuHtml()}
  <div class="menu__side">
    <div><h4>Idioma</h4><!--LANG--></div>
    <div><h4>Fale com a gente</h4><a href="${wa()}" target="_blank" rel="noopener">${CONTACT.phone}</a><br><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></div>
    <div><h4>Onde estamos</h4>${CONTACT.address}</div>
    <div><h4>Redes</h4><a href="${CONTACT.linkedin}" target="_blank" rel="noopener">LinkedIn</a> · <a href="${CONTACT.instagram}" target="_blank" rel="noopener">Instagram</a></div>
  </div>
</div>`;
}

export function cta({ primary, title = ["Vamos levar", "a trilha para", "a sua escola?"], text = "Orçamento gratuito e sem compromisso. Atendemos prefeituras, redes de ensino, escolas e frotas de transporte escolar." } = {}) {
  return `
<section class="section cta" id="contato">
  <div class="cta__lens" aria-hidden="true" data-spin>${cubeSVG()}</div>
  <div class="wrap">
    <span class="eyebrow">Próximo passo</span>
    <h2 class="display cta__title" data-lines>${lines(title)}</h2>
    <div class="cta__grid">
      <p class="lead" data-reveal>${text}</p>
      <div class="cta__actions" data-reveal="1">
        ${primary ? `<a class="btn btn--light" href="${primary.href}" target="_blank" rel="noopener" data-magnetic>${primary.label} ${ARROW}</a>` : ""}
        <a class="btn btn--wa" href="${wa()}" target="_blank" rel="noopener" data-magnetic>Falar no WhatsApp ${ARROW}</a>
        ${primary ? "" : `<a class="btn btn--light" href="mailto:${CONTACT.email}" data-magnetic>Enviar e-mail ${ARROW}</a>`}
      </div>
    </div>
  </div>
</section>`;
}

export function footer() {
  return `
<footer class="footer">
  <div class="footer__top">
    <div>
      <a href="index.html" class="logo"><img src="assets/img/logo-mark.png" alt="" width="42" height="42"><span>interativa<b>Mente</b></span></a>
      <p style="max-width:38ch;color:#d6d7ff;margin-top:18px">Tecnologia para cada parte do dia da criança: no caminho para a escola, na sala de aula e em casa.</p>
    </div>
    <div>
      <h4>Soluções</h4>
      <ul>
        <li><a class="link-u" href="solucoes.html">Todas as soluções</a></li>
        <li><a class="link-u" href="solucao.html">Trilha do Saber</a></li>
        <li><a class="link-u" href="matematica-estrelar.html">Matemática Estrelar</a></li>
        <li><a class="link-u" href="guardabus.html">GuardaBus</a></li>
      </ul>
      <h4 style="margin-top:28px">Para quem</h4>
      <ul>
        <li><a class="link-u" href="prefeituras.html">Para prefeituras</a></li>
        <li><a class="link-u" href="escolas.html">Para escolas</a></li>
        <li><a class="link-u" href="professores.html">Para professores</a></li>
        <li><a class="link-u" href="familias.html">Para famílias</a></li>
      </ul>
    </div>
    <div>
      <h4>Institucional</h4>
      <ul>
        <li><a class="link-u" href="sobre.html">Sobre nós</a></li>
        <li><a class="link-u" href="sobre.html#equipe">Equipe</a></li>
        <li><a class="link-u" href="contato.html">Contato</a></li>
        <li><a class="link-u" href="${CONTACT.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
        <li><a class="link-u" href="${CONTACT.instagram}" target="_blank" rel="noopener">Instagram</a></li>
      </ul>
    </div>
    <div>
      <h4>Contato</h4>
      <ul>
        <li><a class="link-u" href="${wa()}" target="_blank" rel="noopener">${CONTACT.phone}</a></li>
        <li><a class="link-u" href="mailto:${CONTACT.email}">${CONTACT.email}</a></li>
        <li>Suporte: <a class="link-u" href="mailto:${CONTACT.support}">${CONTACT.support}</a></li>
        <li><address>${CONTACT.address}</address></li>
      </ul>
    </div>
  </div>
  <div class="footer__seals">
    <span>Reconhecimentos</span>
    <a href="sobre.html#na-midia"><img src="assets/img/selo-summit-impact.png" alt="Selo Web Summit Impact — Rio 2026" loading="lazy" width="72" height="72"></a>
    <a href="sobre.html#na-midia"><img src="assets/img/selo-inovativa-graduada.png" alt="Selo InovAtiva de Impacto — Graduada, ciclo 2024.1" loading="lazy" width="72" height="72"></a>
  </div>
  <div class="footer__big" aria-hidden="true">interativa<b>Mente</b></div>
  <div class="footer__bottom">
    <span>© <span data-year>2025</span> ${LEGAL}®</span>
    <span>Feito com propósito em Itajubá/MG</span>
  </div>
</footer>

<a class="wa" href="${wa()}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">${WA_ICON}</a>`;
}

export function scripts(extra = []) {
  return `
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" defer></script>
<script src="${asset("assets/js/main.js")}" defer></script>
${extra.map((s) => `<script src="${asset("assets/js/" + s)}" defer></script>`).join("\n")}`;
}

export function loader() {
  return `
<div class="loader" aria-hidden="true">
  <div class="loader__inner">
    <img class="loader__logo" src="assets/img/logo-mark.png" alt="">
    <div class="loader__word">${lines(["Aprender", "ganha vida."])}</div>
  </div>
  <span class="loader__count">000</span>
  <span class="loader__bar"></span>
</div>`;
}

/** Página completa */
export function page({ file, title, description, current, light = false, body, extraScripts = [], withLoader = false, solidHeader = false, ctaOpts, next }) {
  return `${head({ title, description, file })}
<body${withLoader ? ' class="is-loading"' : ""}>
${withLoader ? loader() : ""}
${header({ current, light, solid: solidHeader })}
<main id="conteudo">
${body}
${ctaOpts === false ? "" : cta(ctaOpts)}
${next ? nextBlock(next) : ""}
</main>
${footer()}
${scripts(extraScripts)}
</body>
</html>
`;
}

export function nextBlock({ href, label, c = "var(--navy)", fg = "var(--white)" }) {
  return `
<a class="next" href="${href}" style="--nc:${c};--nfg:${fg}" data-cursor="Ir">
  <small>Próxima página</small>
  <div class="display">${label} →</div>
</a>`;
}

/* ---------- Ilustrações ---------- */
export function cubeSVG(size = "") {
  return `<svg viewBox="0 0 100 100" ${size} aria-hidden="true"><polygon points="50,10 88,31 50,52 12,31" fill="#66cd8f"/><polygon points="12,31 50,52 50,94 12,73" fill="#ffffff"/><polygon points="88,31 50,52 50,94 88,73" fill="#f25108"/></svg>`;
}

/** Bloco de pixels decorativos (motivo da marca) */
export function pixels({ cols = 6, rows = 5, px = 14, style = "", seed = 1, density = 0.45 }) {
  const C = ["#f25108", "#f5a40a", "#66cd8f", "#000086", "#26BDE2", "#DD1367"];
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  let cells = "";
  for (let i = 0; i < cols * rows; i++) cells += rnd() < density ? `<i style="background:${C[Math.floor(rnd() * C.length)]}"></i>` : "<i></i>";
  return `<div class="pixels" aria-hidden="true" style="--cols:${cols};--px:${px}px;${style}">${cells}</div>`;
}

/* ---------- Depoimentos em vídeo (YouTube, carregado só no clique) ---------- */
export const TESTIMONIALS = {
  camila: {
    id: "fFuIW4oagok",
    poster: "depoimento-camila.jpg",
    name: "Camila Borges",
    role: "Diretora escolar · Estiva/MG",
    about: "Trilha do Saber",
    text: "A diretora Camila Borges, de Estiva/MG, conta em vídeo como foi a experiência de levar a Trilha do Saber para a escola.",
  },
};

export function videoTestimonial(key = "camila", { bg = "var(--mint)", fg = "var(--navy)", title = ["Quem viu,", "conta."] } = {}) {
  const t = TESTIMONIALS[key];
  return `
<section class="section" style="background:${bg};color:${fg}">
  <div class="wrap split testimonial">
    <div>
      <span class="eyebrow" data-reveal>Depoimento · ${t.about}</span>
      <h2 class="display h2" style="margin-top:18px" data-lines>${lines(title)}</h2>
      <p class="lead" style="margin-top:26px" data-reveal>${t.text}</p>
      <p class="testimonial__who" data-reveal><strong>${t.name}</strong><span>${t.role}</span></p>
    </div>
    <div class="yt" data-reveal="1" style="--yring:${bg.includes("orange") ? "var(--navy)" : "var(--orange)"}">
      <a class="yt__btn" href="https://www.youtube.com/shorts/${t.id}" target="_blank" rel="noopener" data-yt="${t.id}" data-yt-title="Depoimento de ${t.name}" aria-label="Assistir ao depoimento de ${t.name}" data-cursor="Play">
        <img src="assets/img/${t.poster}" alt="${t.name}" loading="lazy">
        <span class="yt__play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg></span>
        <span class="yt__label">Assistir ao depoimento</span>
      </a>
    </div>
  </div>
</section>`;
}

/* ---------- Na mídia / reconhecimentos ---------- */
export const NEWS = [
  {
    date: "Jun 2026", tag: "Web Summit Rio 2026",
    title: "InterativaMente leva a Trilha do Saber ao Web Summit Rio e recebe o selo Summit Impact",
    text: "Stand no Riocentro, de 8 a 11 de junho, apresentando a Trilha do Saber a investidores, educadores e gestores públicos no maior palco da inovação mundial.",
    img: "ws-stand-a4-02.jpg", alt: "Stand A4-02 da InterativaMente no Web Summit Rio 2026, com a Trilha do Saber em demonstração",
    url: "https://inovai.org.br/interativamente-startup-incubada-na-incit-presente-no-web-summit-rio-2026-educacao-tecnologia-e-impacto-no-maior-palco-da-inovacao-mundial/",
  },
  {
    date: "Fev 2026", tag: "Campus Mobile 2026 · Claro",
    title: "Trilha do Saber está entre os 3 melhores projetos educacionais do país no Campus Mobile 2026",
    text: "Top 3 na categoria Educação da 14ª edição do concurso nacional da Claro, entre 447 projetos inscritos de todo o Brasil.",
    img: "campus-mobile-2026.jpg", alt: "Leonardo Pereira na premiação do Campus Mobile 2026 com o cheque do projeto Trilha do Saber",
    url: "https://inovai.org.br/projeto-trilha-do-saber-da-interativamente-e-finalista-do-campus-mobile-2026-na-categoria-educacao/",
  },
];

export function newsSection({ title = ["De Itajubá", "para o mundo."], bg = "var(--paper)" } = {}) {
  return `
<section class="section" id="na-midia" style="background:${bg}">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(title)}</h2>
      <p class="lead" data-reveal>Reconhecimentos recentes e a InterativaMente na mídia. <a class="link-u" href="sobre.html#bastidores" style="font-weight:700;color:var(--orange)">Ver os bastidores →</a></p>
    </div>
    <div class="news">
      <div class="news__seal" data-reveal>
        <span class="eyebrow">Selos</span>
        <div class="seal-item">
          <img src="assets/img/selo-summit-impact.png" alt="Selo Web Summit Impact — Rio, 8 a 11 de junho de 2026" loading="lazy">
          <div><h3>Summit Impact</h3><p>Web Summit Rio 2026. Reconhecimento dado a startups que usam a tecnologia para gerar impacto positivo nas comunidades, nos setores e no planeta.</p></div>
        </div>
        <div class="seal-item">
          <img class="seal-item--sq" src="assets/img/selo-inovativa-graduada.png" alt="Selo InovAtiva de Impacto — Graduada, ciclo 2024.1" loading="lazy">
          <div><h3>InovAtiva de Impacto</h3><p>Startup graduada no ciclo 2024.1 do programa nacional de aceleração de negócios de impacto.</p></div>
        </div>
      </div>
      ${NEWS.map((n, i) => `
      <a class="news__card" href="${n.url}" target="_blank" rel="noopener" data-reveal="${i + 1}" data-cursor="Ler">
        <figure><img src="assets/img/${n.img}" alt="${n.alt}" loading="lazy"></figure>
        <div class="news__body">
          <span class="news__meta"><b>${n.tag}</b> · ${n.date}</span>
          <h3>${n.title}</h3>
          <p>${n.text}</p>
          <span class="news__src">Ler no INOVAI ↗</span>
        </div>
      </a>`).join("")}
    </div>
  </div>
</section>`;
}

/* ---------- Bastidores: galeria dos eventos (fotos inteiras + ampliação) ---------- */
export const EVENT_GALLERIES = [
  {
    key: "websummit", title: "Web Summit Rio 2026", meta: "Riocentro · 8 a 11 de junho", c: "var(--orange)",
    photos: [
      ["ws-stand-a4-02.jpg", "Stand A4-02 da InterativaMente, com a Trilha do Saber em demonstração"],
      ["ws-palco-principal.jpg", "No palco principal do Web Summit Rio 2026"],
      ["ws-demonstracao.jpg", "Demonstração da Trilha do Saber no stand"],
      ["ws-campus-mobile-grupo.jpg", "Com os projetos do Campus Mobile no palco do Web Summit Rio"],
      ["ws-visitantes.jpg", "Conversas com visitantes e investidores"],
      ["ws-leonardo.jpg", "Leonardo Pereira, CEO, no Web Summit Rio 2026"],
    ],
  },
  {
    key: "campusmobile", title: "Campus Mobile 2026 · Claro", meta: "Top 3 projetos educacionais do país", c: "var(--mint)", cols: 2, wide: ["cm-finalistas.jpg"],
    photos: [
      ["cm-finalistas.jpg", "Finalistas da 14ª edição do Campus Mobile"],
      ["cm-premiacao-leonardo.jpg", "Leonardo Pereira na premiação do Campus Mobile 2026"],
      ["campus-mobile-2026.jpg", "Entrevista no dia da premiação"],
    ],
  },
];

export function eventsGallery({ title = ["Bastidores"], bg = "var(--navy)" } = {}) {
  return `
<section class="section events" id="bastidores" style="background:${bg};color:var(--white)">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(title)}</h2>
      <p class="lead" data-reveal>Registros dos dias em que levamos a InterativaMente aos maiores palcos de inovação do país. Clique para ampliar.</p>
    </div>
    ${EVENT_GALLERIES.map((g) => `
    <div class="events__group" data-lightbox>
      <div class="events__head" data-reveal><span class="events__dot" style="background:${g.c}"></span><h3>${g.title}</h3><span>${g.meta}</span></div>
      <div class="masonry"${g.cols ? ` style="columns:${g.cols} 260px"` : ""}>
        ${g.photos.map(([src, cap], i) => `<figure data-reveal="${i % 3}"${(g.wide || []).includes(src) ? ' class="is-wide"' : ""}><button type="button" class="masonry__btn" aria-label="Ampliar: ${cap}"><img src="assets/img/${src}" alt="${cap}" loading="lazy"></button><figcaption>${cap}</figcaption></figure>`).join("")}
      </div>
    </div>`).join("")}
  </div>
</section>`;
}

/* ---------- Resultados medidos em sala (relatório do 2º ciclo do MVP) ---------- */
export function resultsSection({ bg = "var(--white)", title = ["Resultados", "medidos em sala."] } = {}) {
  const stats = [
    ["88,8%", "das avaliações com nota de 8 a 10 em entendimento do conteúdo", "var(--orange)"],
    ["+93%", "de avaliações altas em prazer, motivação e envolvimento dos alunos", "var(--mint)"],
    ["87,9%", "deram nota máxima em diversão ao aprender", "var(--amber)"],
    ["93,5%", "de nota 10 na satisfação das professoras com o material", "var(--navy)"],
  ];
  return `
<section class="section results" style="background:${bg}">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(title)}</h2>
      <p class="lead" data-reveal>Professoras avaliaram 107 aplicações com alunos da E.E. Eduardo Amaral, em Estiva/MG, com notas de 0 a 10.</p>
    </div>
    <div class="results__grid">
      ${stats.map(([n, t, c], i) => `<div class="stat" style="--sc:${c}" data-reveal="${i}"><span class="stat__n">${n}</span><p>${t}</p></div>`).join("")}
    </div>
    <div class="results__more">
      <div data-reveal>
        <h3>O que as professoras perceberam</h3>
        <ul class="checks" style="--c:var(--orange)">
          <li>Aumento da atenção e do foco dos alunos</li>
          <li>Mais engajamento e participação ativa</li>
          <li>Melhora perceptível na assimilação de conteúdos</li>
          <li>Facilidade para encaixar no planejamento pedagógico</li>
          <li>Boa aceitação da tecnologia em sala</li>
        </ul>
      </div>
      <div data-reveal="1">
        <h3>Validação em andamento</h3>
        <ul class="checks" style="--c:var(--mint)">
          <li>Duas escolas parceiras em Minas Gerais: E.E. Eduardo Amaral (Estiva) e E.M. Teodomiro Santiago (Itajubá)</li>
          <li>Plano de aula estruturado validado pelas professoras e alinhado à BNCC</li>
          <li>Tablets entregues para treinamento e aplicação assistida em sala</li>
          <li>Conteúdo do 2º ano em produção: 9 novas atividades de Português, Matemática e Ciências</li>
        </ul>
      </div>
    </div>
    <p class="results__src" data-reveal>Fonte: relatório de avaliação do 2º ciclo do MVP, Campus Mobile 2026 (Claro).</p>
  </div>
</section>`;
}

/* ---------- Modelos de contratação ---------- */
export function modelsSection({ bg = "var(--paper)" } = {}) {
  return `
<section class="section" style="background:${bg}">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["Duas formas", "de contratar."])}</h2>
      <p class="lead" data-reveal>Para caber em diferentes orçamentos e realidades: com ou sem tablets na rede.</p>
    </div>
    <div class="models">
      <article class="model" data-reveal>
        <span class="model__tag">Para quem ainda não tem equipamentos</span>
        <h3>Kit completo por matrícula</h3>
        <p>Tudo o que a escola precisa para começar, com valor por aluno matriculado.</p>
        <ul class="checks" style="--c:var(--orange)"><li>Materiais físicos: tabuleiro e cartas</li><li>Tablets</li><li>Acesso à plataforma e às atividades</li><li>Manual do professor e plano de aula</li></ul>
      </article>
      <article class="model model--alt" data-reveal="1">
        <span class="model__tag">Para redes que já têm tablets</span>
        <h3>Licenciamento por tablet</h3>
        <p>Use os equipamentos que a rede já possui: menor custo de implantação e adoção mais rápida.</p>
        <ul class="checks" style="--c:var(--amber)"><li>Licença do aplicativo por equipamento</li><li>Acesso à plataforma e às atividades</li><li>Manual do professor e plano de aula</li></ul>
      </article>
    </div>
  </div>
</section>`;
}

/* ---------- Galeria de sala de aula ---------- */
export const CLASS_PHOTOS = [
  ["sala-menino-sorriso.jpg", "Aluno sorrindo com o tablet sobre o tabuleiro da Trilha do Saber"],
  ["sala-alunas-tablets.jpg", "Alunas da E.E. Eduardo Amaral usando os tablets"],
  ["sala-relogio-ra.jpg", "Atividade de horas em Realidade Aumentada: ajustar o relógio de ponteiros"],
  ["sala-relogio-turma.jpg", "Turma resolvendo a atividade do relógio nos tablets"],
  ["alunas-tablet.jpg", "Alunas apontando o tablet para o tabuleiro"],
  ["escola-turma.jpg", "Turma da E.E. Eduardo Amaral com a equipe InterativaMente"],
];
export function classroomGallery({ bg = "var(--navy)", title = ["Na sala", "de aula."] } = {}) {
  return `
<section class="section events" style="background:${bg};color:var(--white)">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(title)}</h2>
      <p class="lead" data-reveal>Crianças de verdade, aprendendo com a Trilha do Saber. Clique para ampliar.</p>
    </div>
    <div data-lightbox>
      <div class="masonry">
        ${CLASS_PHOTOS.map(([src, cap], i) => `<figure data-reveal="${i % 3}"><button type="button" class="masonry__btn" aria-label="Ampliar: ${cap}"><img src="assets/img/${src}" alt="${cap}" loading="lazy"></button><figcaption>${cap}</figcaption></figure>`).join("")}
      </div>
    </div>
  </div>
</section>`;
}

/* ---------- Vídeo horizontal (YouTube, carregado só no clique) ---------- */
export function videoFeature({ id, poster, title, eyebrow, text, label = "Assistir ao vídeo (30 s)", bg = "var(--white)" }) {
  return `
<section class="section section--tight" id="video" style="background:${bg}">
  <div class="wrap video-feature">
    <div>
      <span class="eyebrow" data-reveal>${eyebrow}</span>
      <h2 class="display h3" style="margin:18px 0 0" data-lines>${lines(title)}</h2>
      <p class="lead" style="margin-top:22px" data-reveal>${text}</p>
    </div>
    <div class="yt yt--wide" data-reveal="1">
      <a class="yt__btn" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" data-yt="${id}" data-yt-title="${title.join(" ")}" aria-label="${label}" data-cursor="Play">
        <img src="assets/img/${poster}" alt="${title.join(" ")}" loading="lazy">
        <span class="yt__play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg></span>
        <span class="yt__label">${label}</span>
      </a>
    </div>
  </div>
</section>`;
}
