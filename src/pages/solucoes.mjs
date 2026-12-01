import { page, lines, ARROW, pixels } from "../layout.mjs";
import { busArt } from "../art.mjs";
import { PRODUCTS, wa } from "../config.mjs";
import { phone } from "./products.mjs";

/* =========================================================
   SOLUÇÕES — página-hub com os 3 produtos
   ========================================================= */
const PRODS = [
  {
    n: "01", when: "No caminho", name: "GuardaBus", href: "guardabus.html", c: "var(--mint)", fg: "var(--navy)",
    for: "Prefeituras, secretarias e transportadoras",
    lead: "Segurança no transporte escolar com visão computacional e IoT.",
    items: ["Reconhecimento do motorista", "Alerta de celular ao volante", "Embarque e desembarque georreferenciados via LoRaWAN", "Controle de combustível"],
    cta: "Conhecer o GuardaBus",
    art: `<div class="art-float" style="max-width:520px;margin-inline:auto">${busArt()}</div>`,
  },
  {
    n: "02", when: "Na sala de aula", name: "Trilha do Saber", logo: "logo-trilha-do-saber.webp", href: "solucao.html", c: "var(--orange)", fg: "var(--white)",
    for: "Escolas públicas e privadas · Fundamental I",
    lead: "Tabuleiro, cartas e tablet com Realidade Aumentada, ligados aos ODS da ONU.",
    items: ["Atividades gamificadas em grupo", "Funciona 100% offline", "Uma atividade por bimestre, com relatório", "Acessível: daltonismo, deficiência auditiva e TEA"],
    cta: "Conhecer a Trilha",
    art: `<figure class="sol-photo"><img src="assets/img/tablet-ar-borboleta.jpg" alt="Tablet mostrando uma borboleta em Realidade Aumentada sobre uma carta" loading="lazy"></figure>`,
  },
  {
    n: "03", when: "Em casa", name: "Matemática Estrelar", href: "matematica-estrelar.html", c: "var(--navy)", fg: "var(--white)",
    for: "Pais e famílias",
    lead: "O jogo de tabuleiro para celular em que vence quem resolve os desafios matemáticos.",
    items: ["Duelos e minigames", "De 2 a 4 jogadores no mesmo celular", "As quatro operações em forma de jogo", "Disponível no Google Play"],
    cta: "Conhecer o app",
    art: `<div style="max-width:250px;margin-inline:auto;rotate:4deg">${phone("mat-inicio-chegada.jpg", "Tabuleiro do Matemática Estrelar", "var(--amber)")}</div>`,
  },
];

const MATRIX = [
  ["Prefeituras", "prefeituras.html", ["GuardaBus", "Trilha do Saber"]],
  ["Escolas", "escolas.html", ["Trilha do Saber", "GuardaBus"]],
  ["Professores", "professores.html", ["Trilha do Saber"]],
  ["Famílias", "familias.html", ["Matemática Estrelar"]],
];

export const solucoes = page({
  file: "solucoes.html",
  title: "Soluções",
  description: "As soluções da InterativaMente: GuardaBus (segurança no transporte escolar), Trilha do Saber (Realidade Aumentada e ODS na sala de aula) e Matemática Estrelar (jogo de matemática para a família).",
  current: "solucoes",
  light: true,
  body: `
<section class="p-hero" style="--c:var(--navy);--c-fg:var(--white);min-height:92svh">
  <div class="crumbs" data-hero-fade><a href="index.html" class="link-u">Início</a> <span>/</span> <span>Soluções</span></div>
  ${pixels({ cols: 8, rows: 4, px: 18, style: "right:var(--gutter);top:150px", seed: 17, density: 0.4 })}
  <h1 class="display p-hero__title" data-hero>${lines(["Três soluções.", "<span class='hl-a'>Um propósito.</span>"])}</h1>
  <div class="p-hero__bottom">
    <p class="lead" data-hero-fade>Tecnologia para cada parte do dia da criança: no caminho para a escola, na sala de aula e em casa.</p>
    <div class="sol-jump" data-hero-fade>
      ${PRODS.map((p) => `<a href="#${p.href.replace(".html", "")}" style="--pc:${p.c}"><i></i>${p.name}</a>`).join("")}
    </div>
  </div>
</section>

${PRODS.map((p, i) => `
<section class="section sol-row${i % 2 ? " sol-row--rev" : ""}" id="${p.href.replace(".html", "")}">
  <div class="wrap split">
    <div>
      <span class="eyebrow" data-reveal>${p.n} · ${p.when}</span>
      ${p.logo ? `<h2 style="margin:18px 0 0"><img class="trilha-logo" src="assets/img/${p.logo}" alt="${p.name}" width="900" height="222" loading="lazy" data-reveal></h2>` : `<h2 class="display h2" style="margin-top:18px" data-lines>${lines([p.name])}</h2>`}
      <p class="sol-for" data-reveal style="--pc:${p.c}">${p.for}</p>
      <p class="lead" style="margin-top:22px" data-reveal>${p.lead}</p>
      <ul class="checks" style="--c:${p.c === "var(--navy)" ? "var(--amber)" : p.c}" data-reveal>${p.items.map((x) => `<li>${x}</li>`).join("")}</ul>
      <p style="margin-top:32px" data-reveal><a class="btn" href="${p.href}" data-magnetic>${p.cta} ${ARROW}</a></p>
    </div>
    <div class="sol-visual" style="--pc:${p.c}" data-reveal="1">${p.art}</div>
  </div>
</section>`).join("")}

<section class="section section--navy">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["Qual solução", "é para você?"])}</h2>
      <p class="lead" data-reveal>Veja o que faz sentido para cada público. As soluções podem ser contratadas separadas ou em conjunto.</p>
    </div>
    <div class="matrix">
      ${MATRIX.map(([who, href, list], i) => `
      <a class="matrix__row" href="${href}" data-reveal="${i}" data-cursor="Ver">
        <strong>${who}</strong>
        <span class="matrix__tags">${list.map((x) => `<span class="matrix__tag" style="--pc:${PRODS.find((p) => p.name === x).c}">${x}</span>`).join("")}</span>
        <span class="sol-arrow">${ARROW}</span>
      </a>`).join("")}
    </div>
  </div>
</section>`,
  ctaOpts: { title: ["Vamos", "conversar?"], text: "Conte o seu desafio. A gente indica a combinação certa de soluções para você." },
  next: { href: "guardabus.html", label: "GuardaBus", c: "var(--mint)", fg: "var(--navy)" },
});
