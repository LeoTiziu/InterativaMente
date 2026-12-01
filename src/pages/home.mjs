import { page, lines, words, ARROW, cubeSVG, pixels, videoTestimonial, newsSection, resultsSection } from "../layout.mjs";
import { CONTACT, PRODUCTS } from "../config.mjs";
import { busArt, mathArt } from "../art.mjs";

/* ---------- Ilustração do hero: tabuleiro (plano) x Realidade Aumentada ---------- */
const SEGS = [
  [[260, 140], [560, 20], [700, 320], [980, 260]],
  [[980, 260], [1260, 200], [1300, 40], [1480, 200]],
  [[1480, 200], [1660, 360], [1360, 560], [1620, 720]],
];
const bez = ([p0, p1, p2, p3], t) => {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
};
const PATH = `M${SEGS[0][0]} ` + SEGS.map((s) => `C${s[1]} ${s[2]} ${s[3]}`).join(" ");
const SPOTS = SEGS.flatMap((s) => [0.12, 0.38, 0.64, 0.9].map((t) => bez(s, t)));
const ODS = ["#E5243B", "#DDA63A", "#4C9F38", "#C5192D", "#FF3A21", "#26BDE2", "#FCC30B", "#A21942", "#FD6925", "#DD1367", "#FD9D24", "#BF8B2E"];

// cartas (plano) → objetos (RA)
const CARDS = [
  { x: 1180, y: 430, r: -8, obj: "cube" },
  { x: 760, y: 420, r: 6, obj: "butterfly" },
  { x: 520, y: 250, r: -5, obj: "tree" },
  { x: 1430, y: 470, r: 10, obj: "drop" },
  { x: 1330, y: 640, r: -4, obj: "sun" },
];
const OBJ = {
  cube: `<g transform="translate(-85 -110) scale(1.7)"><polygon points="50,10 88,31 50,52 12,31" fill="#66cd8f"/><polygon points="12,31 50,52 50,94 12,73" fill="#fff"/><polygon points="88,31 50,52 50,94 88,73" fill="#f25108"/></g>`,
  butterfly: `<g transform="translate(0 -40)"><ellipse cx="-38" cy="-18" rx="40" ry="30" fill="#f25108" transform="rotate(-25 -38 -18)"/><ellipse cx="38" cy="-18" rx="40" ry="30" fill="#f25108" transform="rotate(25 38 -18)"/><ellipse cx="-26" cy="26" rx="24" ry="20" fill="#f5a40a"/><ellipse cx="26" cy="26" rx="24" ry="20" fill="#f5a40a"/><rect x="-5" y="-40" width="10" height="84" rx="5" fill="#fff"/><path d="M-3-40 L-16-62 M3-40 L16-62" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`,
  tree: `<g transform="translate(0 -60)"><rect x="-9" y="10" width="18" height="70" rx="6" fill="#f5a40a"/><circle cx="0" cy="-10" r="52" fill="#66cd8f"/><circle cx="-34" cy="18" r="30" fill="#4C9F38"/><circle cx="34" cy="16" r="32" fill="#56C02B"/></g>`,
  drop: `<g transform="translate(0 -50)"><path d="M0-62 C26-26 44 0 44 22 A44 44 0 0 1 -44 22 C-44 0 -26-26 0-62Z" fill="#26BDE2"/><circle cx="-14" cy="18" r="9" fill="#fff" opacity=".7"/></g>`,
  sun: `<g transform="translate(0 -50)"><g stroke="#f5a40a" stroke-width="9" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="-60" x2="0" y2="-78" transform="rotate(${i * 45})"/>`).join("")}</g><circle r="44" fill="#FCC30B"/></g>`,
};

function heroArt(ar) {
  const trail = ar
    ? `<path d="${PATH}" fill="none" stroke="#f25108" stroke-width="16" stroke-linecap="round" opacity=".95"/>`
    : `<path d="${PATH}" fill="none" stroke="#000086" stroke-width="2.5" stroke-dasharray="2 14" stroke-linecap="round" opacity=".45"/>`;
  const spots = SPOTS.map(([x, y], i) =>
    ar
      ? `<g><circle cx="${x}" cy="${y}" r="30" fill="${ODS[i]}"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="Bricolage Grotesque, sans-serif">${i + 1}</text></g>`
      : `<g><circle cx="${x}" cy="${y}" r="30" fill="#f7f8f2" stroke="#000086" stroke-width="2.5"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20" font-weight="700" fill="#000086" opacity=".55" font-family="Bricolage Grotesque, sans-serif">${i + 1}</text></g>`
  ).join("");
  const cards = CARDS.map((c) =>
    ar
      ? `<g transform="translate(${c.x} ${c.y})"><rect x="-55" y="-10" width="110" height="34" rx="10" fill="#000" opacity=".25" transform="skewX(-20)"/><g class="float">${OBJ[c.obj]}</g></g>`
      : `<g transform="translate(${c.x} ${c.y}) rotate(${c.r})"><rect x="-58" y="-80" width="116" height="160" rx="14" fill="#fff" stroke="#000086" stroke-width="2.5"/><rect x="-40" y="-62" width="80" height="80" rx="8" fill="none" stroke="#000086" stroke-width="2" stroke-dasharray="5 6" opacity=".5"/><rect x="-40" y="34" width="56" height="8" rx="4" fill="#000086" opacity=".25"/><rect x="-40" y="50" width="36" height="8" rx="4" fill="#000086" opacity=".15"/></g>`
  ).join("");
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${trail}${spots}${cards}</svg>`;
}

const heroTitle = (ar) => `
    <h1 class="display hero__title"${ar ? ' aria-hidden="true"' : " data-hero"}>
      ${lines(ar ? ["Aprender", `<span class="t2">ganha <span class="ar">vida</span><span class="ar2">.</span></span>`] : ["Aprender", `<span class="t2">ganha vida.</span>`])}
    </h1>`;

const heroFoot = (ar) => `
    <div class="hero__foot"${ar ? ' aria-hidden="true"' : ""}>
      <p class="lead"${ar ? "" : " data-hero-fade"}>Tecnologia para cada parte do dia da criança: ônibus escolares mais seguros, Realidade Aumentada na sala de aula e matemática que vira jogo em casa.</p>
      <div class="hero__badges"${ar ? "" : " data-hero-fade"}>
        <span class="chip"><i></i>Trilha do Saber</span>
        <span class="chip"><i></i>Matemática Estrelar</span>
        <span class="chip"><i></i>GuardaBus</span>
        <span class="chip"><i></i>Startup de impacto</span>
      </div>
      <div${ar ? "" : " data-hero-fade"} style="display:grid;gap:14px;justify-items:start">
        <a class="btn btn--orange" href="#solucoes"${ar ? ' tabindex="-1"' : ""} data-magnetic>Conheça as soluções ${ARROW}</a>
        <span class="hero__hint"><b>◎</b><span class="hint-desk">Mexa o mouse · clique para ligar a RA</span><span class="hint-touch">Toque e arraste · a lente é sua câmera</span></span>
      </div>
    </div>`;

const body = `
<section class="hero" data-ar-hero aria-label="Apresentação">
  <div class="hero__layer hero__layer--flat">
    <div class="hero__art">${heroArt(false)}</div>
    ${pixels({ cols: 7, rows: 5, px: 16, style: "left:var(--gutter);top:120px;opacity:.9", seed: 3, density: 0.38 })}
    ${heroTitle(false)}
    ${heroFoot(false)}
  </div>
  <div class="hero__layer hero__layer--ar" aria-hidden="true">
    <div class="hero__art">${heroArt(true)}</div>
    ${pixels({ cols: 7, rows: 5, px: 16, style: "left:var(--gutter);top:120px", seed: 3, density: 0.38 })}
    ${heroTitle(true)}
    ${heroFoot(true)}
  </div>
  <div class="lens" aria-hidden="true"><span class="lens__tag">RA</span></div>
  <div class="hero__seals">
    <a class="hero__seal" href="#na-midia" title="Selo Summit Impact — Web Summit Rio 2026" data-cursor="Ver"><img src="assets/img/selo-summit-impact.png" alt="Selo Web Summit Impact — Rio 2026" width="120" height="120"></a>
    <a class="hero__seal hero__seal--sq" href="#na-midia" title="InovAtiva de Impacto — Graduada, ciclo 2024.1" data-cursor="Ver"><img src="assets/img/selo-inovativa-graduada.png" alt="Selo InovAtiva de Impacto — Graduada, ciclo 2024.1" width="120" height="120"></a>
  </div>
</section>

<!-- Manifesto -->
<section class="section">
  <div class="wrap statement-grid">
    <div>
      <span class="eyebrow" data-reveal>Por que existimos</span>
      <p class="statement" data-words style="margin-top:28px">${words(
        "Nascemos de uma dor real da escola pública: pouca tecnologia, pouco espaço para brincar e um ensino distante do mundo lá fora. Por isso criamos tecnologia que acompanha a criança {hl-o|no caminho,} {hl-o|na sala de aula} e {hl-o|em casa.}"
      )}</p>
    </div>
    <figure data-reveal><img src="assets/img/alunas-tablet.jpg" alt="Duas alunas usando o tablet para ver conteúdo em Realidade Aumentada sobre o tabuleiro" loading="lazy"></figure>
  </div>
</section>


<!-- Produtos -->
<section class="section" style="padding-top:0" id="solucoes">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["Do portão", "de casa à", "sala de aula."])}</h2>
      <p class="lead" data-reveal>Três soluções, um propósito: uma infância mais segura, curiosa e conectada com o mundo.</p>
    </div>
    <div class="prods">
      <a class="prod-card" href="guardabus.html" style="--pc:var(--mint);--pfg:var(--navy)" data-reveal data-cursor="Ver">
        <div class="prod-card__top"><span class="prod-card__when">01 · No caminho</span><span class="prod-card__for">Prefeituras e frotas</span></div>
        <div class="prod-card__art">${busArt()}</div>
        <div><h3>GuardaBus</h3><p>Visão computacional e IoT nos ônibus escolares: reconhecimento do motorista, alerta de celular ao volante, embarque georreferenciado e controle de combustível.</p></div>
        <span class="prod-card__go">Conhecer o GuardaBus ${ARROW}</span>
      </a>
      <a class="prod-card" href="solucao.html" style="--pc:var(--orange)" data-reveal="1" data-cursor="Ver">
        <div class="prod-card__top"><span class="prod-card__when">02 · Na sala</span><span class="prod-card__for">Escolas públicas e privadas</span></div>
        <div class="prod-card__art"><img src="assets/img/tablet-ar-borboleta.jpg" alt="Tablet mostrando uma borboleta em Realidade Aumentada" loading="lazy"></div>
        <div><h3>Trilha do Saber</h3><p>Tabuleiro, cartas e tablet com Realidade Aumentada. Atividades gamificadas ligadas aos ODS, offline e acessíveis, para o Fundamental I.</p></div>
        <span class="prod-card__go">Conhecer a Trilha ${ARROW}</span>
      </a>
      <a class="prod-card" href="matematica-estrelar.html" style="--pc:var(--navy)" data-reveal="2" data-cursor="Ver">
        <div class="prod-card__top"><span class="prod-card__when">03 · Em casa</span><span class="prod-card__for">Pais e famílias</span></div>
        <div class="prod-card__art" style="max-width:210px;margin-inline:auto;width:100%;rotate:4deg"><div class="phone" style="--ring:var(--amber)"><img src="assets/img/mat-inicio-chegada.jpg" alt="Tabuleiro do Matemática Estrelar" loading="lazy"></div></div>
        <div><h3>Matemática Estrelar</h3><p>Jogo de tabuleiro para celular em que vence quem resolve os desafios matemáticos. Duelos, minigames e de 2 a 4 jogadores.</p></div>
        <span class="prod-card__go">Conhecer o app ${ARROW}</span>
      </a>
    </div>
    <div style="margin-top:40px" data-reveal><a class="btn" href="solucoes.html" data-magnetic>Ver todas as soluções ${ARROW}</a></div>
  </div>
</section>

<!-- 3 pilares empilhados -->
<section class="section" style="padding-top:0">
  <div class="wrap">
    <div class="section-head">
      <div>
        <img class="trilha-logo" src="assets/img/logo-trilha-do-saber.webp" alt="Trilha do Saber" width="900" height="222" loading="lazy" data-reveal>
        <h2 class="display h2" data-lines>${lines(["O ensino do jeito", "que deveria ser."])}</h2>
        <a class="link-u" href="solucao.html#video" style="display:inline-block;margin-top:22px;font-weight:800;color:var(--orange)" data-reveal>▶ Assista em 30 segundos</a>
      </div>
      <p class="lead" data-reveal>Nossa solução para escolas públicas e privadas. Três palavras guiam tudo, do tabuleiro ao relatório que chega à coordenação.</p>
    </div>
    <div class="stack">
      <article class="stack-card" style="--bg:var(--navy)">
        <div class="stack-card__txt">
          <span class="stack-card__n">01 / 03</span>
          <div><h3>Interativo</h3></div>
          <p>Um tabuleiro, um baralho de cartas e um tablet. A criança aponta a câmera e o conteúdo salta do papel em Realidade Aumentada.</p>
        </div>
        <figure><img src="assets/img/tablet-ar-borboleta.jpg" alt="Tablet mostrando uma borboleta em Realidade Aumentada sobre uma carta" loading="lazy" data-speed="-0.1"></figure>
      </article>
      <article class="stack-card" style="--bg:var(--orange)">
        <div class="stack-card__txt">
          <span class="stack-card__n">02 / 03</span>
          <div><h3>Divertido</h3></div>
          <p>Atividades gamificadas, em grupo, com desafios e conquistas. A turma aprende brincando — e pede para jogar de novo.</p>
        </div>
        <figure><img src="assets/img/evento-criancas-ar.jpg" alt="Crianças reunidas em volta de um tablet explorando a atividade" loading="lazy" data-speed="-0.1"></figure>
      </article>
      <article class="stack-card" style="--bg:var(--mint);--fg:var(--navy)">
        <div class="stack-card__txt">
          <span class="stack-card__n">03 / 03</span>
          <div><h3>Sustentável</h3></div>
          <p>Cada atividade se conecta a um dos 17 Objetivos de Desenvolvimento Sustentável da ONU, com métricas do Brasil. Pensamento crítico para o futuro do planeta.</p>
        </div>
        <figure><img src="assets/img/alunos-cartas.jpg" alt="Alunos usando cartas e tablet na mesa da sala de aula" loading="lazy" data-speed="-0.1"></figure>
      </article>
    </div>
  </div>
</section>

<!-- Kit -->
<section class="section section--white">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["Três peças.", "Infinitas", "descobertas."])}</h2>
      <p class="lead" data-reveal>A Trilha do Saber une o físico e o digital: a turma joga no tabuleiro, e o tablet acrescenta uma nova camada à aula.</p>
    </div>
    <div class="kit">
      <div class="kit-item" style="--k:var(--orange)" data-reveal>
        <span class="kit-item__n">1</span>
        <div class="kit-item__img"><img src="assets/img/produto-tabuleiro.webp" alt="Tabuleiro Trilha do Saber com casas ilustradas dos ODS" loading="lazy"></div>
        <div><h3>Tabuleiro Trilha do Saber</h3><p>O caminho do jogo. Cada casa é um desafio conectado a um tema do mundo real.</p></div>
      </div>
      <div class="kit-item" style="--k:var(--mint)" data-reveal="1">
        <span class="kit-item__n">2</span>
        ${cardsSVG()}
        <div><h3>Cartas-gatilho</h3><p>Cada carta "acorda" um conteúdo em Realidade Aumentada: animais, plantas, objetos e situações para explorar.</p></div>
      </div>
      <div class="kit-item" style="--k:var(--navy)" data-reveal="2">
        <span class="kit-item__n">3</span>
        <div class="kit-item__img"><img src="assets/img/produto-tablet-ra.webp" alt="Tablet mostrando uma borboleta em Realidade Aumentada" loading="lazy"></div>
        <div><h3>Tablet + app de RA</h3><p>O aplicativo reconhece as cartas pela câmera, roda sem internet e registra a atividade para gerar relatórios.</p></div>
      </div>
    </div>
    <div style="margin-top:40px" data-reveal><a class="btn" href="solucao.html" data-magnetic>Ver como uma aula funciona ${ARROW}</a></div>
  </div>
</section>

<!-- Soluções por público -->
<section class="section section--navy" id="publicos">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["Para quem faz", "a educação", "acontecer."])}</h2>
      <p class="lead" data-reveal>Escolha o seu caminho: mostramos o que cada solução da InterativaMente resolve para você.</p>
    </div>
    <ul class="sol-list">
      ${[
        ["prefeituras", "Prefeituras", "Para redes municipais", "Trilha do Saber em toda a rede, mesmo sem internet, e GuardaBus para um transporte escolar mais seguro.", "var(--amber)", "var(--navy)"],
        ["escolas", "Escolas", "Para gestão e coordenação", "Uma atividade por bimestre, pronta para aplicar, que também vira avaliação e relatório.", "var(--orange)", "var(--white)"],
        ["professores", "Professores", "Para quem está na sala", "Aula pronta, guiada e gamificada. Você conduz; a trilha cuida do encantamento.", "var(--mint)", "var(--navy)"],
        ["familias", "Famílias", "Para pais e responsáveis", "Matemática Estrelar em casa e a Trilha do Saber na escola do seu filho.", "var(--white)", "var(--navy)"],
      ]
        .map(
          ([k, name, sm, desc, c, fg], i) => `
      <li class="sol-item" data-key="${k}">
        <a href="${k}.html" style="--sc:${c};--sfg:${fg}" data-cursor="Ver">
          <span class="sol-num">0${i + 1}</span>
          <span class="sol-name"><small>${sm}</small>${name}</span>
          <span class="sol-desc">${desc}</span>
          <span class="sol-arrow">${ARROW}</span>
        </a>
      </li>`
        )
        .join("")}
    </ul>
  </div>
  <div class="sol-preview" aria-hidden="true">
    <img data-key="prefeituras" src="assets/img/escola-turma.jpg" alt="">
    <img data-key="escolas" src="assets/img/alunos-cartas.jpg" alt="">
    <img data-key="professores" src="assets/img/tablet-ar-borboleta.jpg" alt="">
    <img data-key="familias" src="assets/img/alunas-tablet.jpg" alt="">
  </div>
</section>

<!-- Diferenciais -->
<section class="section">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["Feita para", "a escola real."])}</h2>
      <p class="lead" data-reveal>Sem laboratório caro, sem depender de Wi-Fi, sem deixar ninguém de fora.</p>
    </div>
    <div class="bento">
      <div class="tile tile--a" data-reveal>
        <span class="tile__big">off-line</span>
        <div><h3>Funciona sem internet</h3><p>Operação 100% offline, para atender todas as realidades — da escola do centro à da zona rural.</p></div>
      </div>
      <div class="tile tile--b" data-reveal="1">
        <svg class="ico" viewBox="0 0 56 56" fill="none" stroke="#000086" stroke-width="3"><circle cx="28" cy="12" r="6"/><path d="M10 22h36M28 22v14m0 0-9 14m9-14 9 14"/></svg>
        <div><h3>Para todos</h3><p>Paletas acessíveis para daltônicos, integração para estudantes com deficiência auditiva e atividades adaptadas ao espectro autista.</p></div>
      </div>
      <div class="tile tile--c" data-reveal>
        <span class="tile__big" style="color:var(--orange)">1º–5º</span>
        <div><h3>Fundamental I</h3><p>Pensada para crianças do 1º ao 5º ano.</p></div>
      </div>
      <div class="tile tile--d" data-reveal="1">
        <span class="tile__big">4×</span>
        <div><h3>Uma por bimestre</h3><p>Cada atividade também é avaliação, coleta de dados e relatório para a escola.</p></div>
      </div>
      <div class="tile tile--e" data-reveal="2">
        <span class="tile__big" style="color:var(--amber)">17</span>
        <div><h3>Objetivos da ONU</h3><p>Conteúdo conectado aos ODS da Agenda 2030, com métricas do Brasil.</p></div>
      </div>
    </div>
  </div>
</section>

<!-- Playground ODS -->
<section class="section" style="padding-top:0" aria-label="Brinque com os 17 ODS">
  <div class="ods" data-ods>
    <canvas aria-hidden="true"></canvas>
    <div class="ods__ui">
      <div class="ods__top">
        <div>
          <span class="eyebrow">Experimente: cada bolinha é um ODS e uma nota musical</span>
          <h2 class="display ods__title" style="margin-top:14px">17 objetivos. Infinitas formas de brincar.</h2>
        </div>
        <div style="display:grid;gap:14px;justify-items:end">
          <button class="sound-btn" data-sound aria-pressed="true">♪ Som <b>ligado</b></button>
          <p class="ods__now" data-ods-now aria-live="polite" style="text-align:right"><small>Toque numa bolinha</small>Arraste, jogue, descubra.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Por onde passamos -->
<section aria-label="Por onde passamos" class="section--navy">
  <div class="marquee">
    <div class="marquee__inner" style="color:var(--white)">
      <span>Selo Summit Impact · Web Summit Rio 2026</span><i></i><span>Top 3 projetos educacionais do país · Campus Mobile 2026</span><i></i><span>Startup graduada InovAtiva de Impacto</span><i></i><span>Incubada na INCIT</span><i></i><span>Nexus Hub de Inovação</span><i></i><span>Hardtech Innovation</span><i></i><span>Nascida na UNIFEI</span><i></i>
    </div>
  </div>
</section>

<!-- Validação -->
<section class="section">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["Testada na", "sala de aula", "de verdade."])}</h2>
      <p class="lead" data-reveal>Validamos a Trilha com alunos e professoras de duas escolas de Minas Gerais: a E.E. Eduardo Amaral, em Estiva, e a E.M. Teodomiro Santiago, em Itajubá. Os sorrisos falam por si.</p>
    </div>
    <div class="gallery">
      <figure class="g1" data-reveal><img src="assets/img/escola-turma.jpg" alt="Turma da Escola Eduardo Amaral reunida com a equipe InterativaMente" loading="lazy"><figcaption>Escola Eduardo Amaral · Estiva/MG</figcaption></figure>
      <figure class="g2" data-reveal="1"><img src="assets/img/sala-menino-sorriso.jpg" alt="Aluno sorrindo com o tablet sobre o tabuleiro da Trilha do Saber" loading="lazy"><figcaption>Aprender sorrindo</figcaption></figure>
      <figure class="g3" data-reveal><img src="assets/img/sala-relogio-ra.jpg" alt="Atividade de horas em Realidade Aumentada: ajustar o relógio de ponteiros" loading="lazy"><figcaption>Matemática em RA: as horas</figcaption></figure>
      <figure class="g4" data-reveal="1"><img src="assets/img/sala-alunas-tablets.jpg" alt="Alunas da E.E. Eduardo Amaral usando os tablets" loading="lazy"><figcaption>Aprender em grupo</figcaption></figure>
    </div>
  </div>
</section>
${resultsSection()}
${newsSection()}
${videoTestimonial("camila")}
`;

function boardSVG() {
  return `<svg viewBox="0 0 300 150" aria-hidden="true"><rect x="10" y="20" width="280" height="120" rx="14" fill="#f7f8f2"/><path d="M40 110 C90 40 140 130 190 70 S260 50 265 45" fill="none" stroke="#f25108" stroke-width="10" stroke-linecap="round"/>${[[40,110,"#E5243B"],[85,70,"#26BDE2"],[130,100,"#FCC30B"],[175,85,"#4C9F38"],[220,55,"#DD1367"],[262,46,"#000086"]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="13" fill="${c}"/>`).join("")}</svg>`;
}
function cardsSVG() {
  return `<svg viewBox="0 0 300 150" aria-hidden="true">${[[-14,"#66cd8f",90],[0,"#f5a40a",150],[14,"#f25108",210]].map(([r,c,x])=>`<g transform="translate(${x} 80) rotate(${r})"><rect x="-38" y="-55" width="76" height="110" rx="10" fill="#fff" stroke="#000086" stroke-width="3"/><rect x="-26" y="-42" width="52" height="52" rx="6" fill="${c}"/><rect x="-26" y="20" width="40" height="6" rx="3" fill="#000086" opacity=".3"/></g>`).join("")}</svg>`;
}
function tabletSVG() {
  return `<svg viewBox="0 0 300 150" aria-hidden="true"><rect x="60" y="15" width="180" height="120" rx="14" fill="#000086"/><rect x="72" y="27" width="156" height="96" rx="6" fill="#0b0b9e"/><g transform="translate(118 36) scale(.65)"><polygon points="50,10 88,31 50,52 12,31" fill="#66cd8f"/><polygon points="12,31 50,52 50,94 12,73" fill="#fff"/><polygon points="88,31 50,52 50,94 88,73" fill="#f25108"/></g></svg>`;
}

export default page({
  file: "index.html",
  title: "Início",
  description: "InterativaMente: Trilha do Saber (Realidade Aumentada e ODS para escolas públicas e privadas), Matemática Estrelar (app para famílias) e GuardaBus (segurança em ônibus escolares com visão computacional e LoRaWAN).",
  current: "home",
  withLoader: true,
  solidHeader: true,
  body,
  extraScripts: ["hero.js", "ods.js"],
});
