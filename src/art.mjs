// Ilustrações SVG dos produtos (no estilo da marca). Troque por fotos quando houver.

/** GuardaBus: ônibus escolar com visão computacional, LoRaWAN, GPS e combustível */
export function busArt({ bg = "#000086" } = {}) {
  return `<svg viewBox="0 0 640 520" role="img" aria-label="Ilustração do GuardaBus: ônibus escolar com câmera inteligente, sinal LoRaWAN, localização e medidor de combustível" style="width:100%;height:auto;overflow:visible">
  <!-- estrada -->
  <rect x="0" y="420" width="640" height="14" rx="7" fill="${bg}" opacity=".18"/>
  <g stroke="${bg}" stroke-width="6" stroke-linecap="round" opacity=".25" stroke-dasharray="26 22"><line x1="20" y1="470" x2="620" y2="470"/></g>
  <!-- sinal LoRaWAN -->
  <g fill="none" stroke="#f25108" stroke-width="9" stroke-linecap="round" class="float">
    <path d="M378 92 a46 46 0 0 1 0 -60" transform="translate(40 40)"/>
    <path d="M362 112 a78 78 0 0 1 0 -100" transform="translate(40 40)" opacity=".7"/>
    <path d="M346 132 a110 110 0 0 1 0 -140" transform="translate(40 40)" opacity=".45"/>
    <path d="M466 32 a46 46 0 0 1 0 60" transform="translate(-40 40)"/>
    <path d="M482 12 a78 78 0 0 1 0 100" transform="translate(-40 40)" opacity=".7"/>
    <path d="M498 -8 a110 110 0 0 1 0 140" transform="translate(-40 40)" opacity=".45"/>
  </g>
  <rect x="419" y="118" width="6" height="56" fill="${bg}"/><circle cx="422" cy="114" r="10" fill="#f25108"/>
  <!-- ônibus -->
  <rect x="60" y="170" width="520" height="230" rx="34" fill="#f5a40a"/>
  <rect x="60" y="300" width="520" height="22" fill="${bg}" opacity=".9"/>
  <rect x="60" y="340" width="520" height="60" rx="0" fill="#e39608"/>
  <rect x="60" y="370" width="520" height="30" rx="15" fill="#e39608"/>
  ${[0, 1, 2, 3].map((i) => `<rect x="${92 + i * 92}" y="200" width="76" height="80" rx="12" fill="#c9f0d8"/>`).join("")}
  <!-- porta -->
  <rect x="460" y="200" width="60" height="140" rx="10" fill="#c9f0d8" stroke="${bg}" stroke-width="5"/>
  <line x1="490" y1="200" x2="490" y2="340" stroke="${bg}" stroke-width="5"/>
  <!-- para-brisa / motorista -->
  <rect x="532" y="200" width="40" height="100" rx="10" fill="#c9f0d8"/>
  <circle cx="552" cy="236" r="12" fill="${bg}"/><rect x="540" y="250" width="24" height="30" rx="8" fill="${bg}"/>
  <!-- câmera de visão computacional -->
  <g transform="translate(552 236)">
    <path d="M-26 -14 v-12 h12 M14 -26 h12 v12 M26 14 v12 h-12 M-14 26 h-12 v-12" fill="none" stroke="#66cd8f" stroke-width="5" stroke-linecap="round"/>
  </g>
  <text x="90" y="318" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="18" fill="#fff" letter-spacing="2">ESCOLAR</text>
  <!-- rodas -->
  ${[160, 470].map((x) => `<circle cx="${x}" cy="404" r="46" fill="${bg}"/><circle cx="${x}" cy="404" r="18" fill="#f7f8f2"/>`).join("")}
  <!-- alunos embarcando -->
  <g transform="translate(600 296)"><circle r="12" cy="-34" fill="#f25108"/><rect x="-12" y="-20" width="24" height="44" rx="10" fill="#f25108"/></g>
  <!-- pin de localização -->
  <g transform="translate(120 70)" class="float">
    <path d="M0 70 C-34 30 -40 14 -40 0 a40 40 0 0 1 80 0 c0 14 -6 30 -40 70z" fill="#f25108"/>
    <circle r="15" fill="#fff"/>
  </g>
  <!-- medidor de combustível -->
  <g transform="translate(260 100)" class="float">
    <circle r="52" fill="#fff" stroke="${bg}" stroke-width="6"/>
    <path d="M-34 14 A36 36 0 0 1 34 14" fill="none" stroke="#66cd8f" stroke-width="10" stroke-linecap="round"/>
    <line x1="0" y1="10" x2="22" y2="-18" stroke="${bg}" stroke-width="6" stroke-linecap="round"/>
    <circle r="7" cy="10" fill="${bg}"/>
  </g>
  <!-- celular proibido -->
  <g transform="translate(40 230)">
    <circle r="34" fill="#fff" stroke="#E5243B" stroke-width="7"/>
    <rect x="-12" y="-20" width="24" height="40" rx="5" fill="${bg}"/>
    <line x1="-22" y1="22" x2="22" y2="-22" stroke="#E5243B" stroke-width="7" stroke-linecap="round"/>
  </g>
</svg>`;
}

/** Matemática Estrelar: celular com desafio de matemática entre estrelas */
export function mathArt({ bg = "#000086" } = {}) {
  const star = (x, y, r, c, cls = "float") =>
    `<g class="${cls}" transform="translate(${x} ${y})"><path d="M0 ${-r} L${r * 0.29} ${-r * 0.4} L${r * 0.95} ${-r * 0.31} L${r * 0.47} ${r * 0.15} L${r * 0.59} ${r * 0.81} L0 ${r * 0.5} L${-r * 0.59} ${r * 0.81} L${-r * 0.47} ${r * 0.15} L${-r * 0.95} ${-r * 0.31} L${-r * 0.29} ${-r * 0.4}Z" fill="${c}"/></g>`;
  return `<svg viewBox="0 0 600 560" role="img" aria-label="Ilustração do app Matemática Estrelar: celular com um desafio de soma cercado de estrelas" style="width:100%;height:auto;overflow:visible">
  <!-- planeta -->
  <g transform="translate(470 140)" class="float"><circle r="70" fill="#f25108"/><ellipse rx="112" ry="22" fill="none" stroke="#f5a40a" stroke-width="10" transform="rotate(-18)"/><circle r="14" cx="-24" cy="-18" fill="#ff8a4f"/></g>
  ${star(90, 110, 40, "#f5a40a")}${star(150, 440, 26, "#66cd8f")}${star(520, 420, 34, "#f5a40a")}${star(560, 300, 16, "#fff")}${star(60, 300, 18, "#f25108")}
  <!-- celular -->
  <g transform="rotate(-6 300 290)">
    <rect x="180" y="60" width="240" height="460" rx="40" fill="${bg}"/>
    <rect x="196" y="92" width="208" height="396" rx="24" fill="#0b0b9e"/>
    <rect x="270" y="72" width="60" height="10" rx="5" fill="#fff" opacity=".3"/>
    ${star(300, 160, 30, "#f5a40a", "")}
    <text x="300" y="262" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="58" fill="#fff">3 + 4</text>
    <text x="300" y="316" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="34" fill="#66cd8f">= ?</text>
    ${[["6", 236, "#fff"], ["7", 300, "#66cd8f"], ["8", 364, "#fff"]].map(([n, x, c]) => `<circle cx="${x}" cy="400" r="28" fill="${c}"/><text x="${x}" y="412" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="30" fill="${bg}">${n}</text>`).join("")}
    <rect x="220" y="452" width="160" height="12" rx="6" fill="#fff" opacity=".2"/><rect x="220" y="452" width="110" height="12" rx="6" fill="#f5a40a"/>
  </g>
</svg>`;
}
