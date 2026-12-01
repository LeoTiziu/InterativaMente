import { page, lines, ARROW, pixels, videoTestimonial, resultsSection, modelsSection } from "../layout.mjs";
import { CONTACT, PRODUCTS, wa } from "../config.mjs";
import { busArt, mathArt } from "../art.mjs";

const productBand = ({ c, fg, eyebrow, title, text, href, label, art, external }) => `
<section class="section" style="background:${c};color:${fg}">
  <div class="wrap split">
    <div>
      <span class="eyebrow" data-reveal>${eyebrow}</span>
      <h2 class="display h3" style="margin:18px 0 0" data-lines>${lines(title)}</h2>
      <p class="lead" style="margin-top:22px" data-reveal>${text}</p>
      <p style="margin-top:32px" data-reveal><a class="btn ${fg === "var(--white)" ? "btn--light" : ""}" href="${href}" ${external ? 'target="_blank" rel="noopener"' : ""} data-magnetic>${label} ${ARROW}</a></p>
    </div>
    <div class="art-float" data-reveal="1" style="max-width:560px;justify-self:center;width:100%">${art}</div>
  </div>
</section>`;

/** Template das páginas de solução por público */
export function audiencePage(o) {
  const light = o.fg === "var(--white)";
  const body = `
<section class="p-hero" style="--c:${o.c};--c-fg:${o.fg}">
  <div class="crumbs" data-hero-fade><a href="index.html" class="link-u">Início</a> <span>/</span> <span>${o.crumb}</span></div>
  ${pixels({ cols: 8, rows: 4, px: 18, style: "right:var(--gutter);bottom:30%;opacity:.95", seed: o.seed || 5, density: 0.35 })}
  ${o.art ? `<figure class="p-hero__img p-hero__img--art ${o.artClass || ""}" style="${o.artStyle || ""}" data-hero-fade>${o.art}</figure>` : `<figure class="p-hero__img" style="--ring:${o.ring || "var(--white)"}" data-hero-fade><img src="assets/img/${o.img}" alt="${o.imgAlt}"></figure>`}
  <h1 class="display p-hero__title" data-hero>${lines(o.title)}</h1>
  <div class="p-hero__bottom">
    <p class="lead" data-hero-fade>${o.lead}</p>
    <a class="btn ${light ? "btn--light" : ""}" href="${o.heroCta?.href || wa()}" ${o.heroCta?.href?.startsWith("http") || !o.heroCta ? 'target="_blank" rel="noopener"' : ""} data-hero-fade data-magnetic>${o.heroCta?.label || "Pedir orçamento no WhatsApp"} ${ARROW}</a>
  </div>
</section>

<section class="section" style="--c:${o.accent || o.c}">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(o.painTitle)}</h2>
      <p class="lead" data-reveal>${o.painLead}</p>
    </div>
    <div class="pain">
      ${o.pains.map(([h, p], i) => `<div data-reveal="${i}"><strong>${h}</strong><p>${p}</p></div>`).join("")}
    </div>
  </div>
</section>

<section class="section section--white" style="--c:${o.accent || o.c}">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(o.benefitsTitle)}</h2>
      <p class="lead" data-reveal>${o.benefitsLead}</p>
    </div>
    <div class="benefits">
      ${o.benefits.map(([h, p], i) => `<article class="benefit" data-reveal="${i % 2}" style="background:var(--paper)"><span class="benefit__n">0${i + 1}</span><h3>${h}</h3><p>${p}</p></article>`).join("")}
    </div>
  </div>
</section>

${o.split ? `
<section class="section" style="--c:${o.accent || o.c}">
  <div class="wrap split">
    ${o.split.art ? `<figure data-reveal style="margin:0">${o.split.art}</figure>` : `<figure data-reveal><img src="assets/img/${o.split.img}" alt="${o.split.alt}" loading="lazy"></figure>`}
    ${o.split.extra || ""}
    <div>
      <span class="eyebrow" data-reveal>${o.split.eyebrow}</span>
      <h2 class="display h3" style="margin:18px 0 0" data-lines>${lines(o.split.title)}</h2>
      ${o.split.text ? `<p class="lead" style="margin-top:22px" data-reveal>${o.split.text}</p>` : ""}
      ${o.split.checks ? `<ul class="checks" data-reveal>${o.split.checks.map((c) => `<li>${c}</li>`).join("")}</ul>` : ""}
      ${o.split.quote ? `<blockquote style="margin:28px 0 0;font-family:var(--f-display);font-size:clamp(24px,2.4vw,38px);letter-spacing:-.03em;line-height:1.1" data-reveal>“${o.split.quote}”<footer style="font-family:var(--f-body);font-size:15px;letter-spacing:0;margin-top:14px;opacity:.75">— ${o.split.quoteBy}</footer></blockquote>` : ""}
    </div>
  </div>
</section>` : ""}

${o.extra || ""}

<section class="section section--navy" style="--c:${o.stepColor || "var(--orange)"};--c-fg:${o.stepFg || "var(--white)"}">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(o.stepsTitle)}</h2>
      <p class="lead" data-reveal>${o.stepsLead}</p>
    </div>
    <div class="steps" style="--n:${o.steps.length}">
      ${o.steps.map(([h, p], i) => `<div class="step" data-reveal="${i}"><div class="step__n">${i + 1}</div><h3>${h}</h3><p>${p}</p></div>`).join("")}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap faq-grid">
    <div><span class="eyebrow">Dúvidas frequentes</span><h2 class="display h3" style="margin-top:18px" data-lines>${lines(["Perguntas", "que sempre", "aparecem."])}</h2></div>
    <div class="faq" data-reveal>
      ${o.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}
    </div>
  </div>
</section>`;

  return page({
    file: o.file,
    title: o.metaTitle,
    description: o.description,
    current: o.key,
    light,
    body,
    ctaOpts: o.cta,
    next: o.next,
  });
}

/* =========================================================
   CONTEÚDO
   ========================================================= */

export const prefeituras = audiencePage({
  file: "prefeituras.html",
  key: "prefeituras",
  crumb: "Para prefeituras",
  metaTitle: "Para prefeituras",
  description: "Soluções para redes municipais: Trilha do Saber (Realidade Aumentada offline, inclusiva e alinhada aos ODS) nas escolas e GuardaBus para a segurança do transporte escolar.",
  c: "var(--amber)", fg: "var(--navy)", ring: "var(--navy)", seed: 11,
  img: "escola-turma.jpg", imgAlt: "Turma de escola pública com a equipe InterativaMente",
  title: ["Para", "prefeituras"],
  lead: "Da sala de aula ao transporte escolar: tecnologia que chega igual a toda a rede, da escola do centro à da zona rural, com ou sem internet.",
  painTitle: ["O desafio", "da rede"],
  painLead: "Inovar em uma escola é fácil. Difícil é chegar a todas, medir resultado e manter o padrão.",
  pains: [
    ["Desigualdade digital", "Muitas escolas ainda não têm internet estável, laboratório ou equipe técnica — e acabam ficando para trás."],
    ["Dados dispersos", "Sem um instrumento comum, acompanhar a aprendizagem da rede ao longo do ano vira um quebra-cabeça."],
    ["Agenda 2030 no papel", "Os Objetivos de Desenvolvimento Sustentável raramente saem do plano e chegam de verdade à sala de aula."],
  ],
  benefitsTitle: ["O que a rede", "ganha"],
  benefitsLead: "Uma solução pensada desde o início para a escala e a realidade da educação pública.",
  benefits: [
    ["Escala sem depender de Wi-Fi", "A Trilha funciona 100% offline. A mesma experiência chega a todas as unidades, independentemente da conectividade."],
    ["Dados por bimestre", "Uma atividade por bimestre que também funciona como avaliação, coleta de dados e geração de relatórios para a gestão."],
    ["Inclusão desde o projeto", "Paletas acessíveis para daltônicos, integração para estudantes com deficiência auditiva e atividades adaptadas ao espectro autista."],
    ["Agenda 2030 na prática", "Cada atividade se conecta a um ODS da ONU, com métricas do Brasil — um jeito concreto de levar a sustentabilidade ao currículo."],
    ["Fácil de implantar", "Tabuleiro, cartas e tablet com aplicativo. Sem obra, sem servidor e sem laboratório dedicado."],
    ["Transporte escolar seguro", "Com o GuardaBus, a Secretaria acompanha motoristas, embarques, desembarques e consumo de combustível de toda a frota."],
  ],
  extra: resultsSection({ bg: "var(--white)" }) + modelsSection() + productBand({
    c: "var(--mint)", fg: "var(--navy)",
    eyebrow: "GuardaBus · transporte escolar",
    title: ["A segurança", "começa no", "caminho."],
    text: "Visão computacional que reconhece o motorista e detecta celular ao volante, registro georreferenciado de embarque e desembarque via LoRaWAN e controle de combustível. Tudo isso para a frota da sua rede.",
    href: "guardabus.html", label: "Conhecer o GuardaBus", art: busArt(),
  }),
  split: {
    img: "alunos-cartas.jpg", alt: "Alunos jogando com cartas e tablet",
    eyebrow: "Por que agora",
    title: ["Educação pública", "com tecnologia", "de verdade."],
    checks: ["Engaja estudantes do 1º ao 5º ano", "Funciona em escolas urbanas e rurais", "Gera dados comparáveis entre as unidades", "Conecta a rede aos ODS da Agenda 2030"],
  },
  stepsTitle: ["Como a rede", "começa"],
  stepsLead: "Um caminho simples, do primeiro contato ao acompanhamento.",
  steps: [
    ["Conversa", "Entendemos o tamanho da rede, as escolas e os objetivos da Secretaria de Educação."],
    ["Proposta", "Montamos o orçamento e o plano de implantação adequados à realidade do município."],
    ["Implantação", "Entregamos os kits e orientamos as equipes para a primeira atividade."],
    ["Acompanhamento", "A cada bimestre, uma nova atividade — e relatórios para a gestão acompanhar."],
  ],
  faq: [
    ["A solução funciona em escolas sem internet?", "Sim. A Trilha opera de forma offline, garantindo acesso mesmo em locais sem conexão."],
    ["Atende estudantes com deficiência?", "Sim. Há paletas de cores acessíveis para daltônicos, integração para deficientes auditivos e atividades adaptadas às necessidades do espectro autista."],
    ["Para quais anos é indicada?", "Para o Fundamental I — do 1º ao 5º ano —, com uma atividade por bimestre."],
    ["Como funciona a contratação?", "A Trilha do Saber tem duas modalidades: kit completo por matrícula, para redes sem equipamentos, ou licenciamento por tablet, para redes que já têm tablets. A proposta é montada conforme o tamanho da rede e o modelo de contratação adequado ao município."],
    ["Dá para contratar a Trilha e o GuardaBus juntos?", "Sim. As soluções podem ser contratadas separadas ou em conjunto: educação em sala de aula e segurança no transporte escolar."],
  ],
  cta: { title: ["Vamos levar", "a trilha para", "toda a rede?"], text: "Fale com a nossa equipe e receba uma proposta sob medida para o seu município." },
  next: { href: "escolas.html", label: "Para escolas", c: "var(--orange)" },
});

export const escolas = audiencePage({
  file: "escolas.html",
  key: "escolas",
  crumb: "Para escolas",
  metaTitle: "Para escolas",
  description: "Para gestores e coordenação: uma atividade gamificada em Realidade Aumentada por bimestre, que engaja a turma e ainda vira avaliação e relatório.",
  c: "var(--orange)", fg: "var(--white)", ring: "var(--amber)", accent: "var(--orange)", seed: 21,
  img: "sala-alunas-tablets.jpg", imgAlt: "Alunas da E.E. Eduardo Amaral usando os tablets da Trilha do Saber",
  title: ["Para", "escolas"],
  lead: "Para escolas públicas e privadas: com a Trilha do Saber, uma atividade por bimestre engaja a turma inteira e ainda vira avaliação e relatório para a coordenação.",
  painTitle: ["A gente", "conhece a rotina"],
  painLead: "Calendário apertado, turmas cheias e pouca estrutura. A inovação precisa caber nisso.",
  pains: [
    ["Turma dispersa", "Competir com as telas por atenção é cada vez mais difícil com aulas só expositivas."],
    ["Tecnologia na gaveta", "Equipamentos que exigem internet, laboratório ou suporte técnico acabam esquecidos."],
    ["Avaliar dá trabalho", "Coletar evidências de aprendizagem e transformar isso em relatório consome tempo da equipe."],
  ],
  benefitsTitle: ["O que sua", "escola ganha"],
  benefitsLead: "Engajamento para os alunos, praticidade para os professores e dados para a coordenação.",
  benefits: [
    ["Pronta para aplicar", "Tabuleiro, cartas, tablet com o aplicativo, manual do professor e guias alinhados à BNCC. A atividade chega pronta para o professor conduzir."],
    ["Avaliação embutida", "Cada atividade bimestral também é instrumento de avaliação, coleta de dados e geração de relatórios."],
    ["Engajamento de verdade", "Gamificação e Realidade Aumentada transformam a aula em desafio coletivo — os alunos aprendem brincando."],
    ["Ninguém fica de fora", "Recursos de acessibilidade para daltonismo, deficiência auditiva e espectro autista."],
    ["Sem infraestrutura complexa", "Funciona offline. Não precisa de laboratório, rede ou servidor."],
    ["Português, matemática e ciências", "Conteúdos das disciplinas com Realidade Aumentada e temas ligados aos 17 Objetivos de Desenvolvimento Sustentável."],
  ],
  split: {
    img: "escola-turma.jpg", alt: "Turma da Escola Eduardo Amaral com a equipe",
    eyebrow: "Validado em sala",
    title: ["Na Escola", "Eduardo Amaral,", "em Estiva/MG."],
    text: "Levamos a Trilha para a sala de aula e testamos com alunos e professores. O resultado: turma envolvida do começo ao fim — e muita vontade de jogar de novo.",
  },
  extra: resultsSection({ bg: "var(--paper)" }) + videoTestimonial("camila", { title: ["Palavra de", "diretora."] }) + modelsSection(),
  stepsTitle: ["Da caixa", "à sala de aula"],
  stepsLead: "Em quatro passos, a Trilha entra no calendário da sua escola.",
  steps: [
    ["Orçamento", "Conte quantas turmas do Fundamental I você tem. A proposta é gratuita e sem compromisso."],
    ["Entrega e orientação", "Você recebe os kits e as orientações para a equipe aplicar a primeira atividade."],
    ["Uma por bimestre", "O professor conduz a atividade com a turma, em grupo, no tabuleiro."],
    ["Relatórios", "Os registros viram dados de acompanhamento para a coordenação."],
  ],
  faq: [
    ["Precisamos de internet ou laboratório?", "Não. A operação é offline e a atividade acontece na própria sala, com tabuleiro, cartas e tablet."],
    ["Quantas atividades por ano?", "Uma atividade por bimestre, pensada também como avaliação, coleta de dados e geração de relatórios."],
    ["Os professores precisam saber programar ou dominar tecnologia?", "Não. A atividade chega pronta e o aplicativo é simples de usar. Também há manuais e documentação de apoio."],
    ["Escolas particulares também podem contratar?", "Sim. Atendemos escolas públicas e particulares. Peça um orçamento para conhecer as condições."],
    ["Como é cobrado?", "Há duas modalidades: kit completo por matrícula, para quem ainda não tem equipamentos, ou licenciamento por tablet, para quem já tem."],
  ],
  cta: { title: ["Vamos levar", "a trilha para", "a sua escola?"] },
  next: { href: "professores.html", label: "Para professores", c: "var(--mint)", fg: "var(--navy)" },
});

export const professores = audiencePage({
  file: "professores.html",
  key: "professores",
  crumb: "Para professores",
  metaTitle: "Para professores",
  description: "Aula pronta, guiada e gamificada em Realidade Aumentada. Você conduz; a Trilha do Saber cuida do encantamento. Funciona offline e é inclusiva.",
  c: "var(--mint)", fg: "var(--navy)", ring: "var(--navy)", accent: "var(--orange)", seed: 31,
  img: "tablet-ar-borboleta.jpg", imgAlt: "Tablet mostrando uma borboleta em Realidade Aumentada",
  title: ["Para", "professores"],
  lead: "Você conduz a aula. A trilha cuida do encantamento.",
  heroCta: { href: wa("Olá! Sou professor(a) e quero levar a InterativaMente para a minha escola."), label: "Indicar para minha escola" },
  painTitle: ["Ensinar", "já é muito"],
  painLead: "A tecnologia deveria tirar peso do professor — não acrescentar.",
  pains: [
    ["Pouco tempo para preparar", "Criar uma aula diferente do zero exige horas que quase nunca existem."],
    ["Tecnologia que complica", "Ferramentas cheias de login, senha e internet instável quebram o ritmo da aula."],
    ["Turmas diversas", "Cada criança aprende de um jeito — e incluir todo mundo é um desafio diário."],
  ],
  benefitsTitle: ["Feita para", "facilitar sua aula"],
  benefitsLead: "Você continua no centro. A Trilha é a ferramenta.",
  benefits: [
    ["Aula pronta e guiada", "A atividade chega estruturada, com o passo a passo para conduzir a turma."],
    ["Simples de usar", "Abriu o app, apontou para a carta, apareceu. Sem senha, sem Wi-Fi, sem complicação."],
    ["Trabalho em grupo", "As crianças jogam juntas no tabuleiro: colaboração, conversa e mediação — o professor como guia."],
    ["Avaliação sem papelada", "A atividade do bimestre também registra o desempenho e ajuda a gerar relatórios."],
    ["Para todos os alunos", "Cores acessíveis, apoio a estudantes com deficiência auditiva e atividades adaptadas ao espectro autista."],
    ["Materiais de apoio", "Manuais e documentação para tirar dúvidas, além do suporte da nossa equipe."],
  ],
  split: {
    img: "sala-relogio-turma.jpg", alt: "Turma resolvendo a atividade do relógio nos tablets",
    eyebrow: "O nosso propósito",
    title: ["Educação", "mais tecnológica", "e divertida."],
    quote: "Queremos proporcionar uma educação mais tecnológica e divertida, onde os alunos possam levar seus conhecimentos para fora da sala.",
    quoteBy: "Equipe InterativaMente",
  },
  stepsTitle: ["Uma aula", "com a Trilha"],
  stepsLead: "Do tabuleiro à roda de conversa, em quatro momentos.",
  stepColor: "var(--mint)", stepFg: "var(--navy)",
  steps: [
    ["Monte a trilha", "Abra o tabuleiro e organize a turma em grupos."],
    ["Jogue", "Os grupos avançam pelas casas e apontam o tablet para as cartas — o conteúdo aparece em RA."],
    ["Converse", "Cada desafio puxa uma conversa sobre um tema real, ligado a um ODS."],
    ["Registre", "A atividade fica registrada e vira dado de acompanhamento."],
  ],
  faq: [
    ["Preciso de internet na sala?", "Não. O aplicativo funciona offline."],
    ["Preciso de formação em tecnologia?", "Não. A experiência foi pensada para ser simples, e há manuais e documentação de apoio."],
    ["Como levo a Trilha para minha escola?", "Indique a InterativaMente para a direção ou coordenação — ou fale com a gente pelo WhatsApp que nós fazemos o contato."],
    ["Serve para alunos com deficiência?", "Sim. Há recursos para daltonismo, deficiência auditiva e atividades adaptadas ao espectro autista."],
  ],
  cta: { title: ["Quer a trilha", "na sua sala?"], text: "Indique a InterativaMente para a sua escola. A gente cuida do resto." },
  next: { href: "familias.html", label: "Para famílias", c: "var(--navy-2)" },
});

export const familias = audiencePage({
  file: "familias.html",
  key: "familias",
  crumb: "Para famílias",
  metaTitle: "Para famílias",
  description: "Para famílias: o app Matemática Estrelar para praticar matemática brincando em casa, e a Trilha do Saber com Realidade Aumentada na escola do seu filho.",
  c: "var(--navy-2)", fg: "var(--white)", ring: "var(--orange)", accent: "var(--orange)", seed: 41,
  img: "evento-criancas-ar.jpg", imgAlt: "Crianças em volta de um tablet explorando a Realidade Aumentada",
  title: ["Para", "famílias"],
  lead: "Em casa, a matemática vira jogo com o Matemática Estrelar. Na escola, o conteúdo ganha vida com a Trilha do Saber.",
  heroCta: { href: PRODUCTS.mat.play, label: "Baixar o Matemática Estrelar" },
  painTitle: ["Tela, sim.", "Mas com propósito."],
  painLead: "A gente sabe: toda família se pergunta quanto de tecnologia é bom para as crianças.",
  pains: [
    ["Telas sem sentido", "Muito tempo de tela é passivo: a criança só assiste e não cria nem conversa."],
    ["Escola desconectada", "Conteúdos que parecem distantes da vida real desmotivam quem está aprendendo."],
    ["Nem todos incluídos", "Crianças com necessidades específicas nem sempre encontram materiais adaptados."],
  ],
  benefitsTitle: ["O que seu", "filho desenvolve"],
  benefitsLead: "Os pilares da educação, vividos na prática — em grupo e com a mediação do professor.",
  benefits: [
    ["Aprender a conhecer", "Curiosidade e descoberta: cada carta revela algo novo sobre o mundo."],
    ["Aprender a fazer", "Mão na massa: jogar, testar, errar e tentar de novo no tabuleiro."],
    ["Aprender a conviver", "Trabalho em equipe, escuta e respeito a cada rodada."],
    ["Aprender a ser", "Pensamento crítico e responsabilidade com o futuro do planeta, a partir dos ODS."],
  ],
  extra: productBand({
    c: "var(--navy)", fg: "var(--white)",
    eyebrow: "App para a família",
    title: ["Matemática", "<span class='hl-a'>Estrelar</span>"],
    text: "Um jogo de tabuleiro em que vence quem resolve os desafios matemáticos. Duelos, minigames e de 2 a 4 jogadores no mesmo celular: diversão para a família toda.",
    href: PRODUCTS.mat.play, label: "Baixar no Google Play", art: "<div style=\"max-width:300px;margin-inline:auto;rotate:4deg\"><div class=\"phone\" style=\"--ring:var(--amber)\"><img src=\"assets/img/mat-inicio-chegada.jpg\" alt=\"Tabuleiro do Matemática Estrelar\" loading=\"lazy\"></div></div>", external: true,
  }),
  split: {
    img: "alunas-tablet.jpg", alt: "Duas alunas usando o tablet juntas",
    eyebrow: "Tecnologia com propósito",
    title: ["O tablet é", "a lupa.", "O jogo é na mesa."],
    checks: ["A atividade acontece no tabuleiro físico, em grupo", "O tablet é usado com a mediação do professor", "Recursos de acessibilidade para todas as crianças", "Temas que viram conversa em casa: água, clima, alimentação, cidades"],
  },
  stepsTitle: ["Como levar", "para a escola"],
  stepsLead: "Famílias são as melhores embaixadoras. Três passos e pronto.",
  steps: [
    ["Conte para a escola", "Fale com a direção ou coordenação sobre a InterativaMente."],
    ["Chame a gente", "Mande o nome da escola pelo WhatsApp: nós fazemos o contato."],
    ["Acompanhe", "Converse com seu filho sobre o que ele descobriu em cada atividade."],
  ],
  faq: [
    ["Para qual idade é indicada?", "Para crianças do 1º ao 5º ano do Ensino Fundamental."],
    ["Meu filho vai ficar mais tempo na tela?", "A atividade acontece no tabuleiro, em grupo. O tablet entra como ferramenta para revelar o conteúdo em Realidade Aumentada, com a mediação do professor."],
    ["Tem algo para usar em casa?", "Sim! O Matemática Estrelar é o nosso jogo de tabuleiro de matemática para celular, de 2 a 4 jogadores, disponível no Google Play."],
    ["E se meu filho tiver alguma necessidade específica?", "A solução conta com cores acessíveis para daltônicos, integração para deficientes auditivos e atividades adaptadas ao espectro autista."],
  ],
  cta: { title: ["Indique a", "escola do", "seu filho."], text: "Mande uma mensagem com o nome da escola. A gente conversa com a equipe." },
  next: { href: "sobre.html", label: "Sobre nós", c: "var(--amber)", fg: "var(--navy)" },
});
