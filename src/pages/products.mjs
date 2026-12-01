import { audiencePage } from "./audience.mjs";
import { busArt } from "../art.mjs";
import { lines } from "../layout.mjs";
import { CONTACT, PRODUCTS, wa } from "../config.mjs";

/* =========================================================
   GUARDABUS — segurança nas frotas de ônibus escolares
   ========================================================= */
export const guardabus = audiencePage({
  file: "guardabus.html",
  key: "bus",
  crumb: "GuardaBus",
  metaTitle: "GuardaBus: segurança no transporte escolar",
  description: "GuardaBus: visão computacional e IoT para frotas de ônibus escolares. Reconhecimento do motorista, alerta de celular ao volante, embarque e desembarque georreferenciados via LoRaWAN e controle de combustível.",
  c: "var(--mint)", fg: "var(--navy)", accent: "var(--orange)", seed: 51,
  art: busArt(),
  title: ["Guarda", "Bus"],
  lead: "Cada criança chega à escola, e volta para casa, com segurança. Visão computacional e IoT monitoram o motorista, o embarque e o trajeto de toda a frota.",
  heroCta: { href: wa("Olá! Quero conhecer o GuardaBus para a frota de ônibus escolares."), label: "Quero o GuardaBus na frota" },
  painTitle: ["O caminho", "também educa"],
  painLead: "O transporte escolar leva milhares de crianças todos os dias. Mas, para quem gere a frota, o trajeto ainda é uma caixa-preta.",
  pains: [
    ["Quem está ao volante?", "Sem verificação, fica difícil garantir que só motoristas habilitados e autorizados conduzam os veículos."],
    ["Distração no trajeto", "Celular ao volante é uma das principais causas de acidentes, e quase nunca é flagrado."],
    ["Quem embarcou, quem desceu", "Famílias e escolas nem sempre sabem quando e onde cada aluno entrou ou saiu do ônibus."],
  ],
  benefitsTitle: ["Frota inteligente,", "de ponta a ponta"],
  benefitsLead: "Visão computacional, georreferenciamento e conectividade LoRaWAN trabalhando juntos dentro de cada ônibus.",
  benefits: [
    ["Reconhecimento do motorista", "Visão computacional identifica quem está conduzindo o veículo, para que só motoristas autorizados assumam o volante."],
    ["Celular ao volante, não", "O sistema detecta o uso indevido do celular durante o trajeto e registra a ocorrência para a gestão agir."],
    ["Embarque e desembarque georreferenciados", "Cada entrada e saída de aluno é registrada com horário e localização: você sabe quem está no ônibus e onde."],
    ["Conectividade LoRaWAN", "Rede de longo alcance e baixo consumo de energia, pensada para rotas extensas e para a zona rural."],
    ["Controle de combustível", "Acompanhamento do consumo para identificar desperdícios e desvios e reduzir o custo da frota."],
    ["Dados para a gestão", "As informações da frota viram base para decisões sobre rotas, motoristas e manutenção."],
  ],
  split: {
    art: `<div style="background:var(--navy);border-radius:var(--radius);padding:clamp(24px,4vw,56px)" class="art-float">${busArt({ bg: "#ffffff" }).replace('fill="#ffffff" opacity=".18"', 'fill="#ffffff" opacity=".25"')}</div>`,
    eyebrow: "Para quem",
    title: ["Prefeituras,", "secretarias e", "transportadoras."],
    checks: [
      "Secretarias de Educação com frota própria ou terceirizada",
      "Empresas de transporte escolar",
      "Escolas particulares com ônibus próprio",
      "Rotas urbanas e rurais",
    ],
  },
  stepsTitle: ["Da garagem", "à rota"],
  stepsLead: "Implantação acompanhada, veículo a veículo.",
  steps: [
    ["Diagnóstico", "Mapeamos a frota, as rotas e as prioridades da gestão."],
    ["Instalação", "Equipamos os ônibus com câmeras, sensores e a conectividade LoRaWAN."],
    ["Monitoramento", "Motorista, embarques, desembarques e consumo passam a ser acompanhados em cada viagem."],
    ["Relatórios", "A gestão recebe os dados para agir rápido e planejar melhor."],
  ],
  faq: [
    ["O que o GuardaBus monitora?", "O reconhecimento do motorista, o uso indevido de celular durante o trajeto, a entrada e a saída de alunos com georreferenciamento e o consumo de combustível."],
    ["O que é LoRaWAN?", "É uma tecnologia de rede sem fio de longo alcance e baixo consumo de energia, muito usada em Internet das Coisas. Ela permite enviar dados de sensores a grandes distâncias."],
    ["Funciona em rotas rurais?", "O GuardaBus foi pensado para a realidade do transporte escolar, incluindo rotas longas e rurais. Fale com a gente para avaliar a cobertura das suas rotas."],
    ["Serve para frotas terceirizadas?", "Sim. O GuardaBus pode ser instalado em frotas próprias do município ou de empresas contratadas."],
  ],
  cta: { title: ["Vamos deixar", "a sua frota", "mais segura?"], text: "Conte quantos veículos e rotas você tem. Montamos uma proposta sob medida." },
  next: { href: "prefeituras.html", label: "Para prefeituras", c: "var(--amber)", fg: "var(--navy)" },
});

/* =========================================================
   MATEMÁTICA ESTRELAR: jogo de tabuleiro de matemática (app)
   ========================================================= */
export const phone = (src, alt, ring = "var(--amber)") =>
  `<div class="phone" style="--ring:${ring}"><img src="assets/img/${src}" alt="${alt}" loading="lazy"></div>`;

const SHOTS = [
  ["mat-inicio-chegada.jpg", "Tabuleiro do Matemática Estrelar, do Início à Chegada", "Do início à chegada"],
  ["mat-roleta.jpg", "Roleta de operações com soma, subtração, multiplicação e divisão", "Roleta de operações"],
  ["mat-desafie-amigos.jpg", "Tela Desafie seus amigos: 2 a 4 jogadores", "Desafie seus amigos"],
  ["mat-tabuleiro-dado.jpg", "Botão Gira Dado no tabuleiro", "Gira o dado!"],
  ["mat-corra-contra-o-tempo.jpg", "Tela Corra contra o tempo: diversão em grupo", "Buraco Negro: corra contra o tempo"],
  ["mat-se-desafie.jpg", "Tela Se desafie: treine suas habilidades matemáticas", "Desafio Quádruplo"],
  ["mat-jogadores.jpg", "Seleção de jogadores no tabuleiro", "Escolha os jogadores"],
];

const shotsSection = `
<section class="section section--navy" style="overflow:hidden">
  <div class="wrap">
    <div class="section-head">
      <h2 class="display h2" data-lines>${lines(["Por dentro", "do jogo"])}</h2>
      <p class="lead" data-reveal>Um tabuleiro 3D cheio de surpresas: a cada jogada, um desafio diferente. Arraste para o lado para ver mais.</p>
    </div>
  </div>
  <div class="shots" data-reveal>
    ${SHOTS.map(([src, alt, cap], i) => `<figure>${phone(src, alt, ["var(--amber)", "var(--orange)", "var(--mint)"][i % 3])}<figcaption>${cap}</figcaption></figure>`).join("")}
  </div>
</section>`;

export const matematica = audiencePage({
  file: "matematica-estrelar.html",
  key: "mat",
  crumb: "Matemática Estrelar",
  metaTitle: "Matemática Estrelar: jogo de tabuleiro de matemática",
  description: "Matemática Estrelar: jogo de tabuleiro para celular em que vence quem resolve desafios matemáticos. Duelos, minigames e multijogador local de 2 a 4 jogadores. Disponível no Google Play.",
  c: "var(--navy)", fg: "var(--white)", accent: "var(--amber)", seed: 61,
  art: phone("mat-inicio-chegada.jpg", "Tabuleiro do jogo Matemática Estrelar", "var(--amber)"),
  artClass: "phone-hero",
  title: ["Matemática", "<span class='hl-a'>Estrelar</span>"],
  lead: "O jogo de tabuleiro em que vence quem resolve os desafios matemáticos. Inteligência, um pouco de sorte nos dados e muita diversão com amigos e família.",
  heroCta: { href: PRODUCTS.mat.play, label: "Baixar no Google Play" },
  painTitle: ["Jogue, aprenda", "e divirta-se"],
  painLead: "Gire o dado, avance pelas casas e enfrente o que aparecer no caminho. Cada partida é uma corrida rumo à chegada.",
  pains: [
    ["Gira o dado!", "A sorte decide quantas casas você anda. A sua inteligência decide se você chega primeiro."],
    ["Cada casa, uma surpresa", "Operações rápidas, duelos, armadilhas e bônus: o tabuleiro nunca joga igual duas vezes."],
    ["Até a última casa", "O ranking final disputa posição a posição, até o último jogador cruzar a linha de chegada."],
  ],
  benefitsTitle: ["Destaques", "do jogo"],
  benefitsLead: "Tudo o que faz do Matemática Estrelar um jogo tão divertido quanto um tabuleiro de verdade, e tão útil quanto uma aula.",
  benefits: [
    ["Tabuleiros dinâmicos", "Cada casa reserva uma surpresa diferente, de operações matemáticas rápidas a desafios eletrizantes."],
    ["Duelos e desafios (PvP)", "Caiu na casa de desafio? Escolha um oponente e dispute em tempo real quem sabe mais."],
    ["Minigames especiais", "Enfrente o Buraco Negro ou encare o Desafio Quádruplo para testar sua agilidade mental."],
    ["Punições e bônus", "Cuidado com as armadilhas: você pode voltar algumas casas ou ficar uma rodada sem jogar."],
    ["Multijogador local", "De 2 a 4 jogadores no mesmo dispositivo, cada um com seu personagem favorito."],
    ["Roleta de operações", "Soma, subtração, multiplicação e divisão: a roleta escolhe o desafio, e você resolve."],
  ],
  extra: shotsSection,
  split: {
    img: "alunas-tablet.jpg", alt: "Crianças aprendendo juntas com tecnologia",
    eyebrow: "Da escola para casa",
    title: ["A mesma magia", "da sala de aula,", "agora em casa."],
    text: "Na escola, a Trilha do Saber leva Realidade Aumentada e os ODS para a turma. Em casa, o Matemática Estrelar transforma a prática das quatro operações em uma disputa divertida entre amigos e família.",
  },
  stepsTitle: ["Como se", "joga"],
  stepsLead: "Simples de aprender, difícil de parar.",
  stepColor: "var(--amber)", stepFg: "var(--navy)",
  steps: [
    ["Escolha os jogadores", "De 2 a 4 pessoas, cada uma com seu personagem."],
    ["Gire o dado", "Avance pelas casas do tabuleiro."],
    ["Resolva o desafio", "Operações, duelos, Buraco Negro, Desafio Quádruplo e mais."],
    ["Cruze a chegada", "Quem resolve melhor chega primeiro. O ranking mostra todas as posições."],
  ],
  faq: [
    ["Onde baixo o jogo?", `No Google Play, buscando por “Matemática Estrelar” ou pelo <a class="link-u" href="${PRODUCTS.mat.play}" target="_blank" rel="noopener" style="font-weight:700">link direto</a>.`],
    ["Quantas pessoas podem jogar?", "De 2 a 4 jogadores, no mesmo dispositivo (multijogador local)."],
    ["Que matemática o jogo trabalha?", "As quatro operações (soma, subtração, multiplicação e divisão) em desafios rápidos, duelos e minigames."],
    ["Cada jogador precisa de um celular?", "Não. O multijogador é local: todos jogam no mesmo dispositivo, passando a vez."],
    ["A escola do meu filho pode usar também?", "Sim! Conheça a Trilha do Saber, a nossa solução para escolas públicas e privadas."],
  ],
  cta: { primary: { href: PRODUCTS.mat.play, label: "Baixar no Google Play" }, title: ["Quem é o", "mestre do", "tabuleiro?"], text: "Baixe agora, desafie seu cérebro e descubra quem chega primeiro." },
  next: { href: "guardabus.html", label: "GuardaBus", c: "var(--mint)", fg: "var(--navy)" },
});
