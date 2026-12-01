import { page, lines, words, ARROW, WA_ICON, pixels, cubeSVG, videoTestimonial, newsSection, eventsGallery, resultsSection, modelsSection, classroomGallery, videoFeature } from "../layout.mjs";
import { CONTACT, wa } from "../config.mjs";

/* =========================================================
   A TRILHA DO SABER (produto)
   ========================================================= */
export const solucao = page({
  file: "solucao.html",
  title: "A Trilha do Saber",
  description: "Conheça a Trilha do Saber: tabuleiro, cartas e tablet com aplicativo de Realidade Aumentada. Atividades gamificadas ligadas aos ODS, offline e acessíveis, para o Fundamental I.",
  current: "solucao",
  body: `
<section class="p-hero" style="--c:var(--paper);--c-fg:var(--navy)">
  <div class="crumbs" data-hero-fade><a href="index.html" class="link-u">Início</a> <span>/</span> <span>Trilha do Saber</span></div>
  ${pixels({ cols: 8, rows: 4, px: 18, style: "right:var(--gutter);bottom:30%", seed: 7, density: 0.35 })}
  <figure class="p-hero__img" style="--ring:var(--orange)" data-hero-fade><img src="assets/img/tablet-ar-borboleta.jpg" alt="Tablet exibindo uma borboleta em Realidade Aumentada"></figure>
  <h1 class="p-hero__logo" data-hero-fade><img src="assets/img/logo-trilha-do-saber.webp" alt="Trilha do Saber" width="900" height="222"><span>Educação interativa em Realidade Aumentada</span></h1>
  <div class="p-hero__bottom">
    <p class="lead" data-hero-fade>Um dos 3 melhores projetos educacionais do país no Campus Mobile 2026 (Claro). Para escolas públicas e privadas: um jogo de tabuleiro que ganha uma nova camada com Realidade Aumentada. Cada partida é uma aula, e cada aula se conecta a um Objetivo de Desenvolvimento Sustentável.</p>
    <a class="btn btn--orange" href="${wa()}" target="_blank" rel="noopener" data-hero-fade data-magnetic>Pedir orçamento no WhatsApp ${ARROW}</a>
  </div>
</section>

${videoFeature({
  id: "urUNmNt0cu0", poster: "video-trilha-capa.jpg",
  eyebrow: "Vídeo · 30 segundos",
  title: ["Conheça a Trilha", "em 30 segundos."],
  text: "Uma apresentação rápida do kit: tabuleiro, cartas e tablet transformando a sala de aula em uma experiência mais mágica e divertida.",
})}

<section class="section">
  <div class="wrap">
    <span class="eyebrow" data-reveal>Em uma frase</span>
    <p class="statement" data-words style="margin-top:28px;max-width:24ch">${words(
      "Aplicação lúdica e tecnológica da Realidade Aumentada, ativada por {hl-o|um tabuleiro,} {hl-o|um conjunto de cartas} e {hl-o|um dispositivo com câmera.}"
    )}</p>
  </div>
</section>

<section class="section section--white" style="padding-top:clamp(60px,8vw,120px)">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["O que vem", "no kit"])}</h2>
      <p class="lead" data-reveal>Físico e digital trabalhando juntos: o jogo acontece na mesa, e o tablet revela o que está escondido.</p>
    </div>
    <figure style="margin:0 0 40px;border-radius:var(--radius);overflow:hidden;background:var(--white)" data-reveal><img src="assets/img/produto-kit.jpg" alt="Componentes do kit: tabuleiro da trilha do saber, uso das cartas com tablet e tablet com aplicativo de Realidade Aumentada" loading="lazy" style="width:100%"></figure>
    <div class="benefits" style="--c:var(--orange)">
      <article class="benefit" style="background:var(--paper)" data-reveal><span class="benefit__n">01</span><h3>Tabuleiro Trilha do Saber</h3><p>O percurso do jogo. As casas trazem desafios conectados a temas do mundo real e aos ODS.</p></article>
      <article class="benefit" style="background:var(--paper)" data-reveal="1"><span class="benefit__n">02</span><h3>Cartas-gatilho</h3><p>Ao serem apontadas pela câmera, as cartas revelam conteúdos em Realidade Aumentada.</p></article>
      <article class="benefit" style="background:var(--paper)" data-reveal><span class="benefit__n">03</span><h3>Tablet + aplicativo</h3><p>O app reconhece as cartas, roda sem internet e registra a atividade para gerar relatórios.</p></article>
      <article class="benefit" style="background:var(--paper)" data-reveal="1"><span class="benefit__n">04</span><h3>Materiais de apoio</h3><p>Manual do professor e guias de aplicação alinhados à BNCC, além do suporte da nossa equipe.</p></article>
    </div>
  </div>
</section>

<section class="section section--navy" style="--c:var(--orange)">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["Como funciona", "uma aula"])}</h2>
      <p class="lead" data-reveal>Simples para o professor, mágico para a turma.</p>
    </div>
    <div class="steps" style="--n:4">
      <div class="step" data-reveal><div class="step__n">1</div><h3>Monte a trilha</h3><p>Abra o tabuleiro na mesa e organize a turma em grupos.</p></div>
      <div class="step" data-reveal="1"><div class="step__n">2</div><h3>Aponte a câmera</h3><p>A cada casa, o grupo aponta o tablet para uma carta — e o conteúdo surge em 3D.</p></div>
      <div class="step" data-reveal="2"><div class="step__n">3</div><h3>Resolva o desafio</h3><p>Perguntas e missões gamificadas puxam a conversa sobre um tema real.</p></div>
      <div class="step" data-reveal="3"><div class="step__n">4</div><h3>Gere o relatório</h3><p>A atividade fica registrada e se transforma em dados para a escola.</p></div>
    </div>
  </div>
</section>

<section class="section section--white">
  <div class="wrap split">
    <figure data-reveal style="margin:0;display:grid;place-items:center"><img src="assets/img/produto-tablet-ra.webp" alt="Tablet com o aplicativo da Trilha do Saber em Realidade Aumentada" loading="lazy" style="width:100%;height:auto;filter:drop-shadow(0 30px 40px rgba(0,0,60,.2))"></figure>
    <div>
      <span class="eyebrow" data-reveal>Dentro do aplicativo</span>
      <h2 class="display h3" style="margin:18px 0 0" data-lines>${lines(["Feito para a criança", "explorar com autonomia."])}</h2>
      <ul class="checks" style="--c:var(--orange)" data-reveal>
        <li>Narrativas educacionais contextualizadas</li>
        <li>Progressão lógica do aprendizado</li>
        <li>Pontuação gamificada</li>
        <li>Feedback imediato de acertos e erros</li>
        <li>Tutorial inicial que orienta o primeiro uso</li>
        <li>Estímulo à autonomia e ao engajamento</li>
      </ul>
      <p class="lead" style="margin-top:24px" data-reveal>Em produção: o conteúdo do 2º ano, com 9 novas atividades de Português, Matemática e Ciências.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["Um ano letivo,", "quatro aventuras"])}</h2>
      <p class="lead" data-reveal>Do 1º ao 5º ano, uma atividade por bimestre — como forma de avaliação, coleta de dados e geração de relatórios.</p>
    </div>
    <div class="bento">
      <div class="tile tile--c" style="background:var(--orange);color:var(--white)" data-reveal><span class="tile__big">1º</span><div><h3>Bimestre</h3><p>Primeira atividade: a turma conhece a trilha e os primeiros desafios.</p></div></div>
      <div class="tile tile--c" style="background:var(--amber)" data-reveal="1"><span class="tile__big">2º</span><div><h3>Bimestre</h3><p>Nova atividade, novo ODS, novas cartas para explorar.</p></div></div>
      <div class="tile tile--c" style="background:var(--mint)" data-reveal="2"><span class="tile__big">3º</span><div><h3>Bimestre</h3><p>Os grupos já jogam com autonomia e aprofundam a conversa.</p></div></div>
      <div class="tile tile--a" style="background:var(--navy-2)" data-reveal><span class="tile__big" style="color:var(--amber)">4º</span><div><h3>Bimestre</h3><p>Fechamento do ano com a última atividade.</p></div></div>
      <div class="tile tile--b" style="background:var(--white)" data-reveal="1"><span class="tile__big" style="color:var(--orange)">→</span><div><h3>Relatórios</h3><p>Cada atividade gera dados para a escola acompanhar a evolução das turmas.</p></div></div>
    </div>
  </div>
</section>

<section class="section section--mint">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["Os pilares", "da educação"])}</h2>
      <p class="lead" data-reveal>A Trilha foi desenhada a partir dos quatro pilares da educação propostos pela UNESCO.</p>
    </div>
    <div class="steps" style="--n:4;--c:var(--navy);--c-fg:var(--white)">
      <div class="step" data-reveal><div class="step__n">1</div><h3>Aprender a conhecer</h3><p>Curiosidade, descoberta e compreensão do mundo.</p></div>
      <div class="step" data-reveal="1"><div class="step__n">2</div><h3>Aprender a fazer</h3><p>Colocar a mão na massa e resolver desafios.</p></div>
      <div class="step" data-reveal="2"><div class="step__n">3</div><h3>Aprender a conviver</h3><p>Jogar em grupo, escutar, cooperar.</p></div>
      <div class="step" data-reveal="3"><div class="step__n">4</div><h3>Aprender a ser</h3><p>Autonomia, pensamento crítico e responsabilidade com o planeta.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="bento">
      <div class="tile tile--a" data-reveal><span class="tile__big">off-line</span><div><h3>Sem barreiras</h3><p>Operação offline, garantindo acessibilidade mesmo em locais sem internet e atendendo todas as realidades.</p></div></div>
      <div class="tile tile--b" data-reveal="1"><span class="tile__big">todos</span><div><h3>Para todos</h3><p>Paletas de cores acessíveis para daltônicos, integração para deficientes auditivos e atividades cuidadosamente adaptadas às necessidades do espectro autista.</p></div></div>
    </div>
  </div>
</section>

${resultsSection()}
${classroomGallery()}
${modelsSection()}
${newsSection({ title: ["Reconhecida", "dentro e fora", "da sala de aula."] })}

${videoTestimonial("camila", { bg: "var(--orange)", fg: "var(--white)", title: ["Quem levou", "a Trilha", "para a escola."] })}

<section class="section section--white">
  <div class="wrap faq-grid">
    <div><span class="eyebrow">Dúvidas frequentes</span><h2 class="display h3" style="margin-top:18px" data-lines>${lines(["Sobre a", "Trilha"])}</h2></div>
    <div class="faq" data-reveal>
      <details><summary>Precisa de internet?</summary><p>Não. O aplicativo funciona offline.</p></details>
      <details><summary>Quais disciplinas a Trilha trabalha?</summary><p>Português, matemática e ciências, com Realidade Aumentada e temas ligados aos ODS.</p></details>
      <details><summary>É alinhada à BNCC?</summary><p>Sim. O kit traz manual do professor e guias de aplicação alinhados à BNCC.</p></details>
      <details><summary>Para qual faixa etária?</summary><p>Para o Ensino Fundamental I, do 1º ao 5º ano.</p></details>
      <details><summary>O que é Realidade Aumentada?</summary><p>É a tecnologia que sobrepõe elementos digitais (como animais, plantas e objetos em 3D) ao mundo real, vistos pela câmera do tablet. Na Trilha, as cartas funcionam como gatilho para esses conteúdos.</p></details>
      <details><summary>O que são os ODS?</summary><p>Os Objetivos de Desenvolvimento Sustentável são 17 metas globais da ONU — como educação de qualidade, água potável e ação climática. Cada atividade da Trilha se relaciona às métricas de um ODS no Brasil.</p></details>
      <details><summary>Atende escolas particulares?</summary><p>Sim. A Trilha do Saber atende escolas públicas e privadas.</p></details>
      <details><summary>Como compro?</summary><p>Há duas modalidades: kit completo por matrícula (com tabuleiro, cartas, tablets e plataforma) ou licenciamento por tablet, para redes que já têm equipamentos. Peça um orçamento gratuito e sem compromisso.</p></details>
    </div>
  </div>
</section>`,
  next: { href: "matematica-estrelar.html", label: "Matemática Estrelar", c: "var(--navy-2)" },
});

/* =========================================================
   SOBRE
   ========================================================= */
const TEAM = [
  ["leonardo", "Leonardo Pereira", "CEO · Engenheiro de Produção (UNIFEI)", "https://www.linkedin.com/in/leonardoeliaspereira/"],
  ["daniel", "Daniel Pessoa", "Desenvolvedor Full Stack"],
  ["thais", "Thais Oliveira", "Modeladora 3D"],
];

export const sobre = page({
  file: "sobre.html",
  title: "Sobre nós",
  description: "A InterativaMente é uma startup de impacto nascida na UNIFEI, em Itajubá/MG, que une pedagogia ativa, Realidade Aumentada e ensino sustentável.",
  current: "sobre",
  body: `
<section class="p-hero" style="--c:var(--paper);--c-fg:var(--navy)">
  <div class="crumbs" data-hero-fade><a href="index.html" class="link-u">Início</a> <span>/</span> <span>Sobre nós</span></div>
  ${pixels({ cols: 8, rows: 4, px: 18, style: "right:var(--gutter);bottom:30%", seed: 9, density: 0.35 })}
  <figure class="p-hero__img" style="--ring:var(--orange)" data-hero-fade><img src="assets/img/hardtech-innovation.jpg" alt="Equipe InterativaMente no evento Hardtech Innovation" style="object-position:50% 40%"></figure>
  <h1 class="display p-hero__title" style="font-size:clamp(54px,9.2vw,180px)" data-hero>${lines(["Educação", "<span class='hl-o'>+</span> tecnologia", "<span class='hl-o'>+</span> impacto"])}</h1>
  <div class="p-hero__bottom">
    <p class="lead" data-hero-fade>Somos uma startup de impacto nascida na UNIFEI, em Itajubá/MG. Engenharia, desenvolvimento e design criando tecnologia para o caminho, a sala de aula e a casa de cada criança.</p>
  </div>
</section>

<section class="section section--navy">
  <div class="wrap statement-grid">
    <div>
      <span class="eyebrow" data-reveal>Nossa história</span>
      <p class="statement" data-words style="margin-top:28px">${words(
        "A InterativaMente surgiu de uma dor latente na educação pública: a falta de tecnologia nas escolas, de formas interativas de ensino e de conexão com o contexto {hl-a|social e ambiental} do mundo. Queremos ser a ponte entre a {hl-a|pedagogia ativa,} a {hl-a|Realidade Aumentada} e o {hl-a|ensino sustentável.}"
      )}</p>
    </div>
    <figure data-reveal><img src="assets/img/escola-turma.jpg" alt="Alunos da Escola Eduardo Amaral com a equipe InterativaMente" loading="lazy"></figure>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["Por onde", "passamos"])}</h2>
      <p class="lead" data-reveal>Uma trajetória construída dentro dos principais ecossistemas de inovação do país.</p>
    </div>
    <div class="timeline">
      <div class="tl" data-reveal><b>2023</b><h3>Nexus Hub de Inovação</h3><p>Passagem pelo hub de inovação do Parque Tecnológico de São José dos Campos.</p></div>
      <div class="tl" data-reveal="1"><b>2023</b><h3>20ª FEMF · FACESM</h3><p>Apresentação na Feira de Empreendedorismo da FACESM, com o tema Cidades Inteligentes, entre as startups do ecossistema Itajubá HardTech.</p></div>
      <div class="tl" data-reveal="2"><b>2024</b><h3>Validação em sala</h3><p>Testes com alunos e professores da Escola Eduardo Amaral, em Estiva/MG.</p></div>
      <div class="tl" data-reveal="3"><b>2024</b><h3>InovAtiva de Impacto</h3><p>Startup graduada no programa InovAtiva de Impacto, ciclo 2024.1.</p></div>
      <div class="tl" data-reveal><b>2024</b><h3>Hardtech Innovation</h3><p>Presença no evento que reúne o ecossistema de hardtech de Itajubá.</p></div>
      <div class="tl" data-reveal="1"><b>2024</b><h3>INCIT</h3><p>Startup incubada na INCIT, a incubadora de empresas de base tecnológica de Itajubá.</p></div>
      <div class="tl" data-reveal="2"><b>2026</b><h3>Campus Mobile · Claro</h3><p>Trilha do Saber entre os 3 melhores projetos educacionais do país, entre 447 inscritos.</p></div>
      <div class="tl" data-reveal><b>2026</b><h3>Delta Fórum · Sebrae</h3><p>Participação no Delta Fórum 2026, com aproximação de gestores públicos do Alto de Minas.</p></div>
      <div class="tl" data-reveal="1"><b>2026</b><h3>Segunda escola parceira</h3><p>E.M. Teodomiro Santiago, em Itajubá: tablets entregues às professoras e plano de aula validado.</p></div>
      <div class="tl" data-reveal="3"><b>2026</b><h3>Web Summit Rio</h3><p>Stand no Riocentro e selo Summit Impact, de 8 a 11 de junho.</p></div>
    </div>
  </div>
</section>

${newsSection({ bg: "var(--paper-2)" })}
${eventsGallery()}

<section class="section section--white">
  <div class="wrap split">
    <figure data-reveal style="background:var(--paper)"><img src="assets/img/certificado-inovativa.jpg" alt="Certificado de startup graduada pelo programa InovAtiva de Impacto, ciclo 2024.1" loading="lazy"></figure>
    <div>
      <span class="eyebrow" data-reveal>Reconhecimento</span>
      <img src="assets/img/selo-inovativa-graduada.png" alt="Selo InovAtiva de Impacto — Graduada, ciclo 2024.1" loading="lazy" style="width:140px;height:auto;margin:22px 0 4px" data-reveal>
      <h2 class="display h3" style="margin:18px 0 0" data-lines>${lines(["Startup graduada", "InovAtiva", "de Impacto."])}</h2>
      <p class="lead" style="margin-top:22px" data-reveal>Fomos certificados como startup graduada pelo programa InovAtiva de Impacto no ciclo 2024.1 — um dos principais programas de aceleração do país.</p>
    </div>
  </div>
</section>

<section class="section" id="equipe">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["Quem faz", "acontecer"])}</h2>
      <p class="lead" data-reveal>Uma equipe multidisciplinar: engenharia, desenvolvimento e modelagem 3D a serviço da educação.</p>
    </div>
    <div class="team">
      ${TEAM.map(([k, n, r, li, q], i) => `
      <article class="member" data-reveal="${i % 3}">
        <figure><img src="assets/img/equipe-${k}.jpg" alt="${n}" loading="lazy"></figure>
        <div class="member__info"><strong>${n}</strong><span>${r}</span>${q ? `<q>${q}</q>` : ""}${li ? `<a href="${li}" target="_blank" rel="noopener" class="link-u">LinkedIn ↗</a>` : ""}</div>
      </article>`).join("")}
    </div>
    <blockquote class="team-quote" data-reveal>“Queremos proporcionar uma educação mais tecnológica e divertida, onde os alunos possam levar seus conhecimentos para fora da sala.”<footer>Equipe InterativaMente</footer></blockquote>
  </div>
</section>

<section class="section section--orange section--tight">
  <div class="wrap split">
    <div>
      <span class="eyebrow" style="color:var(--white)">Trabalhe com a gente</span>
      <h2 class="display h3" style="margin:18px 0 0">Quer construir a educação do futuro?</h2>
    </div>
    <p class="lead">Estamos sempre abertos a pessoas apaixonadas por educação e tecnologia. Mande uma mensagem para <a class="link-u" href="mailto:${CONTACT.email}?subject=Carreiras" style="font-weight:700">${CONTACT.email}</a>.</p>
  </div>
</section>`,
  ctaOpts: { title: ["Vamos", "construir", "juntos?"], text: "Prefeituras, escolas, parceiros e investidores: queremos conversar com você." },
  next: { href: "contato.html", label: "Contato", c: "var(--orange)" },
});

/* =========================================================
   CONTATO
   ========================================================= */
export const contato = page({
  file: "contato.html",
  title: "Contato",
  description: "Fale com a InterativaMente: peça um orçamento gratuito, converse pelo WhatsApp ou envie um e-mail. Campus UNIFEI, Itajubá/MG.",
  current: "contato",
  light: true,
  body: `
<section class="p-hero" style="--c:var(--orange);--c-fg:var(--white);min-height:86svh">
  <div class="crumbs" data-hero-fade><a href="index.html" class="link-u">Início</a> <span>/</span> <span>Contato</span></div>
  ${pixels({ cols: 8, rows: 4, px: 18, style: "right:var(--gutter);top:140px", seed: 13, density: 0.35 })}
  <h1 class="display p-hero__title" data-hero>${lines(["Vamos", "conversar?"])}</h1>
  <div class="p-hero__bottom">
    <p class="lead" data-hero-fade>Orçamento gratuito e sem compromisso. Respondemos prefeituras, escolas, professores, famílias e parceiros.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="contact-grid contact-grid--2">
      <a class="contact-card" href="${wa()}" target="_blank" rel="noopener" data-reveal data-cursor="Abrir">
        <span class="eyebrow">WhatsApp · mais rápido</span>
        <div><h3>${CONTACT.phone}</h3><p>Fale direto com o Leonardo, nosso CEO. Orçamentos, dúvidas e demonstrações.</p></div>
        <b>Iniciar conversa ↗</b>
      </a>
      <a class="contact-card" href="mailto:${CONTACT.email}" data-reveal="1" data-cursor="Escrever">
        <span class="eyebrow">E-mail</span>
        <div><h3>${CONTACT.email}</h3><p>Para propostas, parcerias e imprensa.</p></div>
        <b>Escrever ↗</b>
      </a>
    </div>
  </div>
</section>

<section class="section section--white">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["Onde", "estamos"])}</h2>
      <p class="lead" data-reveal>${CONTACT.address}<br><br><a class="link-u" href="${CONTACT.maps}" target="_blank" rel="noopener" style="font-weight:700;color:var(--orange)">Abrir no Google Maps ↗</a></p>
    </div>
    <div class="map" data-reveal><iframe title="Mapa: Campus UNIFEI, Itajubá/MG" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=UNIFEI+Av.+BPS+1303+Itajub%C3%A1+MG&output=embed"></iframe></div>
  </div>
</section>

<section class="section">
  <div class="wrap faq-grid">
    <div><span class="eyebrow">Suporte</span><h2 class="display h3" style="margin-top:18px">Já é cliente?</h2></div>
    <div>
      <p class="lead">Para dúvidas técnicas sobre o aplicativo, os kits ou os relatórios, escreva para <a class="link-u" href="mailto:${CONTACT.support}" style="font-weight:700">${CONTACT.support}</a>.</p>
      <p style="margin-top:24px"><a class="btn btn--ghost" href="${CONTACT.linkedin}" target="_blank" rel="noopener">LinkedIn ${ARROW}</a> <a class="btn btn--ghost" href="${CONTACT.instagram}" target="_blank" rel="noopener">Instagram ${ARROW}</a></p>
    </div>
  </div>
</section>`,
  ctaOpts: false,
  next: { href: "index.html", label: "Voltar ao início", c: "var(--navy)" },
});

/* =========================================================
   404
   ========================================================= */
export const notFound = page({
  file: "404.html",
  title: "Página não encontrada",
  description: "Página não encontrada.",
  current: "",
  light: true,
  body: `
<section class="p-hero" style="--c:var(--navy);--c-fg:var(--white)">
  <div></div>
  <h1 class="display p-hero__title" data-hero>${lines(["Ops! Essa", "casa da trilha", "não existe."])}</h1>
  <div class="p-hero__bottom">
    <p class="lead" data-hero-fade>Volte uma casa e tente de novo.</p>
    <a class="btn btn--orange" href="index.html" data-hero-fade>Voltar ao início ${ARROW}</a>
  </div>
</section>`,
  ctaOpts: false,
});
