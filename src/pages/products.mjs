import { audiencePage } from "./audience.mjs";
import { busArt, mathArt } from "../art.mjs";
import { CONTACT, PRODUCTS, wa } from "../config.mjs";

/* =========================================================
   SMARTBUS — segurança nas frotas de ônibus escolares
   ========================================================= */
export const smartbus = audiencePage({
  file: "smartbus.html",
  key: "bus",
  crumb: "SmartBus",
  metaTitle: "SmartBus: segurança no transporte escolar",
  description: "SmartBus: visão computacional e IoT para frotas de ônibus escolares. Reconhecimento do motorista, alerta de celular ao volante, embarque e desembarque georreferenciados via LoRaWAN e controle de combustível.",
  c: "var(--mint)", fg: "var(--navy)", accent: "var(--orange)", seed: 51,
  art: busArt(),
  title: ["Smart", "Bus"],
  lead: "Cada criança chega à escola, e volta para casa, com segurança. Visão computacional e IoT monitoram o motorista, o embarque e o trajeto de toda a frota.",
  heroCta: { href: wa("Olá! Quero conhecer o SmartBus para a frota de ônibus escolares."), label: "Quero o SmartBus na frota" },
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
    ["O que o SmartBus monitora?", "O reconhecimento do motorista, o uso indevido de celular durante o trajeto, a entrada e a saída de alunos com georreferenciamento e o consumo de combustível."],
    ["O que é LoRaWAN?", "É uma tecnologia de rede sem fio de longo alcance e baixo consumo de energia, muito usada em Internet das Coisas. Ela permite enviar dados de sensores a grandes distâncias."],
    ["Funciona em rotas rurais?", "O SmartBus foi pensado para a realidade do transporte escolar, incluindo rotas longas e rurais. Fale com a gente para avaliar a cobertura das suas rotas."],
    ["Serve para frotas terceirizadas?", "Sim. O SmartBus pode ser instalado em frotas próprias do município ou de empresas contratadas."],
  ],
  cta: { title: ["Vamos deixar", "a sua frota", "mais segura?"], text: "Conte quantos veículos e rotas você tem. Montamos uma proposta sob medida." },
  next: { href: "prefeituras.html", label: "Para prefeituras", c: "var(--amber)", fg: "var(--navy)" },
});

/* =========================================================
   MATEMÁTICA ESTRELAR — app para pais e famílias
   ========================================================= */
export const matematica = audiencePage({
  file: "matematica-estrelar.html",
  key: "mat",
  crumb: "Matemática Estrelar",
  metaTitle: "Matemática Estrelar: app para famílias",
  description: "Matemática Estrelar: o app da InterativaMente para as crianças praticarem matemática brincando, com a família por perto. Disponível no Google Play.",
  c: "var(--navy)", fg: "var(--white)", accent: "var(--amber)", seed: 61,
  art: mathArt({ bg: "#ffffff" }).replace(/fill="#0b0b9e"/, 'fill="#000086"'),
  artStyle: "width:min(30vw,440px);right:calc(var(--gutter) + 40px)",
  title: ["Matemática", "<span class='hl-a'>Estrelar</span>"],
  lead: "A matemática vira uma aventura entre as estrelas. Um app para a criança praticar brincando, com a família por perto.",
  heroCta: { href: PRODUCTS.mat.play, label: "Baixar no Google Play" },
  painTitle: ["Matemática", "não precisa", "dar medo"],
  painLead: "Muita criança cria trauma com números cedo. E muita família quer ajudar, mas não sabe por onde começar.",
  pains: [
    ["“Eu não sou bom em matemática”", "A frase aparece cedo e acompanha a criança por anos. Ela nasce da frustração, não da falta de capacidade."],
    ["Lição de casa vira briga", "Sem um jeito leve de praticar, o momento de estudar em casa vira tensão para todo mundo."],
    ["Tela sem propósito", "O celular já está na mão da criança. Melhor que ele ensine alguma coisa."],
  ],
  benefitsTitle: ["Praticar vira", "brincadeira"],
  benefitsLead: "Do mesmo time que criou a Trilha do Saber, agora no bolso da família.",
  benefits: [
    ["Desafios em forma de jogo", "Contas e problemas viram missões. A cada acerto, a criança avança e ganha estrelas."],
    ["No ritmo de cada criança", "Prática curta, frequente e sem pressão: errar faz parte da aventura."],
    ["Para jogar junto", "Um momento de diversão em família que também é aprendizado."],
    ["Feito por educadores", "Criado pela InterativaMente, com pedagogia e tecnologia lado a lado."],
  ],
  split: {
    img: "alunas-tablet.jpg", alt: "Crianças aprendendo com tecnologia",
    eyebrow: "Da escola para casa",
    title: ["A mesma magia", "da sala de aula,", "agora em casa."],
    text: "Na escola, a Trilha do Saber leva Realidade Aumentada e os ODS para a turma. Em casa, o Matemática Estrelar mantém a curiosidade acesa.",
  },
  stepsTitle: ["Em três", "passos"],
  stepsLead: "Leva menos de um minuto para começar.",
  stepColor: "var(--amber)", stepFg: "var(--navy)",
  steps: [
    ["Baixe", "Instale o Matemática Estrelar pelo Google Play."],
    ["Jogue", "A criança escolhe o desafio e começa a aventura."],
    ["Comemore", "Acompanhe as estrelas conquistadas e celebre cada avanço."],
  ],
  faq: [
    ["Onde baixo o app?", `No Google Play, buscando por “Matemática Estrelar” ou pelo <a class="link-u" href="${PRODUCTS.mat.play}" target="_blank" rel="noopener" style="font-weight:700">link direto</a>.`],
    ["Para qual idade é indicado?", "Para crianças em fase de alfabetização matemática, no Ensino Fundamental I."],
    ["Tem versão para iPhone?", "No momento, o app está disponível para Android. Fale com a gente para saber das novidades."],
    ["A escola do meu filho pode usar também?", "Sim! Conheça a Trilha do Saber, a nossa solução para escolas públicas e privadas."],
  ],
  cta: { primary: { href: PRODUCTS.mat.play, label: "Baixar no Google Play" }, title: ["Leve a", "matemática", "às estrelas."], text: "Baixe o app ou fale com a gente para saber mais." },
  next: { href: "smartbus.html", label: "SmartBus", c: "var(--mint)", fg: "var(--navy)" },
});
