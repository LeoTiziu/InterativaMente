/* InterativaMente — Playground dos 17 ODS
   Bolinhas com física: caem quando a seção aparece, podem ser tocadas, arrastadas e arremessadas.
   Cada uma mostra o Objetivo de Desenvolvimento Sustentável e toca uma nota. */
(() => {
  const box = document.querySelector("[data-ods]");
  if (!box) return;
  const canvas = box.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const now = box.querySelector("[data-ods-now]");
  const soundBtn = box.querySelector("[data-sound]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  const ODS = [
    ["Erradicação da pobreza", "#E5243B"],
    ["Fome zero e agricultura sustentável", "#DDA63A"],
    ["Saúde e bem-estar", "#4C9F38"],
    ["Educação de qualidade", "#C5192D"],
    ["Igualdade de gênero", "#FF3A21"],
    ["Água potável e saneamento", "#26BDE2"],
    ["Energia limpa e acessível", "#FCC30B"],
    ["Trabalho decente e crescimento econômico", "#A21942"],
    ["Indústria, inovação e infraestrutura", "#FD6925"],
    ["Redução das desigualdades", "#DD1367"],
    ["Cidades e comunidades sustentáveis", "#FD9D24"],
    ["Consumo e produção responsáveis", "#BF8B2E"],
    ["Ação contra a mudança global do clima", "#3F7E44"],
    ["Vida na água", "#0A97D9"],
    ["Vida terrestre", "#56C02B"],
    ["Paz, justiça e instituições eficazes", "#00689D"],
    ["Parcerias e meios de implementação", "#19486A"],
  ];
  // nomes nos outros idiomas (a página define o idioma em <html lang>)
  const LANG = (document.documentElement.lang || "pt").slice(0, 2);
  const NAMES = {
    en: ["No poverty", "Zero hunger", "Good health and well-being", "Quality education", "Gender equality", "Clean water and sanitation", "Affordable and clean energy", "Decent work and economic growth", "Industry, innovation and infrastructure", "Reduced inequalities", "Sustainable cities and communities", "Responsible consumption and production", "Climate action", "Life below water", "Life on land", "Peace, justice and strong institutions", "Partnerships for the goals"],
    es: ["Fin de la pobreza", "Hambre cero", "Salud y bienestar", "Educación de calidad", "Igualdad de género", "Agua limpia y saneamiento", "Energía asequible y no contaminante", "Trabajo decente y crecimiento económico", "Industria, innovación e infraestructura", "Reducción de las desigualdades", "Ciudades y comunidades sostenibles", "Producción y consumo responsables", "Acción por el clima", "Vida submarina", "Vida de ecosistemas terrestres", "Paz, justicia e instituciones sólidas", "Alianzas para lograr los objetivos"],
  };
  if (NAMES[LANG]) NAMES[LANG].forEach((n, i) => (ODS[i][0] = n));
  const UI = {
    pt: { on: "ligado", off: "desligado", tag: "ODS" },
    en: { on: "on", off: "off", tag: "SDG" },
    es: { on: "activado", off: "desactivado", tag: "ODS" },
  }[LANG] || { on: "ligado", off: "desligado", tag: "ODS" };

  // escala pentatônica de Dó (C4 → E6)
  const SCALE = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760, 2093, 2349.32];

  let W = 0, H = 0, DPR = 1, balls = [], ripples = [], running = false, dropped = false;
  const m = { x: -9999, y: -9999, vx: 0, vy: 0, grab: null };

  /* ---------- Áudio ---------- */
  let actx = null, master = null, soundOn = true, unlocked = false, lastNote = 0;
  const audio = () => {
    if (!actx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      actx = new AC();
      master = actx.createGain(); master.gain.value = 0.45;
      master.connect(actx.createDynamicsCompressor()).connect(actx.destination);
    }
    if (actx.state === "suspended") actx.resume();
    return actx;
  };
  function play(freq, vel = 1) {
    if (!soundOn || !unlocked) return;
    const a = audio(); if (!a) return;
    const t = a.currentTime;
    const out = a.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.exponentialRampToValueAtTime(0.32 * vel, t + 0.008);
    out.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    out.connect(master);
    const o1 = a.createOscillator(); o1.type = "sine"; o1.frequency.value = freq;
    const o2 = a.createOscillator(); o2.type = "triangle"; o2.frequency.value = freq * 2;
    const g2 = a.createGain();
    g2.gain.setValueAtTime(0.08 * vel, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o1.connect(out); o2.connect(g2).connect(out);
    o1.start(t); o2.start(t); o1.stop(t + 1.5); o2.stop(t + 0.35);
  }
  soundBtn && soundBtn.addEventListener("click", () => {
    soundOn = !soundOn; unlocked = true;
    soundBtn.setAttribute("aria-pressed", String(soundOn));
    soundBtn.querySelector("b").textContent = soundOn ? UI.on : UI.off;
    if (soundOn) play(SCALE[7]);
  });

  /* ---------- Setup ---------- */
  function resize() {
    const r = box.getBoundingClientRect();
    W = r.width; H = r.height;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  function make() {
    const base = Math.min(W, 1400);
    const R = Math.max(26, Math.min(62, base * 0.045));
    balls = ODS.map(([name, color], i) => {
      const r = R * (0.8 + ((i * 37) % 10) / 22);
      return {
        i, name, color, r, freq: SCALE[i],
        x: r + Math.random() * (W - 2 * r),
        y: reduced ? H - r - Math.random() * H * 0.4 : -r - Math.random() * H * 1.2,
        vx: (Math.random() - 0.5) * 4, vy: 0, s: 1, sv: 0, hit: 0, rot: 0,
      };
    });
  }
  const pick = (x, y) => {
    for (let k = balls.length - 1; k >= 0; k--) if (Math.hypot(x - balls[k].x, y - balls[k].y) < balls[k].r + 6) return balls[k];
    return null;
  };
  function select(b) {
    if (now) now.innerHTML = `<small>${UI.tag} ${b.i + 1}</small>${b.name}`;
    now && now.style.setProperty("color", b.color);
  }
  function strike(b, vel = 1, show = false) {
    const t = performance.now();
    if (show) select(b);
    if (t - lastNote < 70) return;
    lastNote = t;
    play(b.freq, vel);
    b.sv = -0.16 * vel; b.hit = 1;
    ripples.push({ x: b.x, y: b.y, r: b.r, a: 0.6 * vel, c: b.color });
  }

  /* ---------- Pointer ---------- */
  const pos = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  canvas.addEventListener("pointermove", (e) => {
    const [x, y] = pos(e);
    m.vx = x - m.x; m.vy = y - m.y; m.x = x; m.y = y;
    canvas.style.cursor = m.grab ? "grabbing" : pick(x, y) ? "grab" : "default";
  });
  canvas.addEventListener("pointerleave", () => { m.x = m.y = -9999; release(); });
  canvas.addEventListener("pointerdown", (e) => {
    const [x, y] = pos(e); m.x = x; m.y = y;
    const b = pick(x, y);
    if (!b) return;
    unlocked = true;
    strike(b, 1, true);
    b.vy -= 6; // pulinho
    if (!isTouch) { m.grab = b; b.ox = x - b.x; b.oy = y - b.y; canvas.setPointerCapture(e.pointerId); }
  });
  canvas.addEventListener("pointerup", release);
  function release() {
    if (!m.grab) return;
    m.grab.vx = Math.max(-30, Math.min(30, m.vx));
    m.grab.vy = Math.max(-30, Math.min(30, m.vy));
    m.grab = null;
  }

  /* ---------- Física ---------- */
  const G = 0.45;
  function step() {
    for (const b of balls) {
      if (b === m.grab) {
        b.vx = m.x - b.ox - b.x; b.vy = m.y - b.oy - b.y; b.x += b.vx; b.y += b.vy;
      } else {
        b.vy += G;
        if (!isTouch && !m.grab) {
          const dx = b.x - m.x, dy = b.y - m.y, d = Math.hypot(dx, dy), R = b.r + 70;
          if (d < R && d > 0.01) { const f = (1 - d / R) * 1.4; b.vx += (dx / d) * f; b.vy += (dy / d) * f; }
        }
        b.vx *= 0.995; b.vy *= 0.995;
        b.x += b.vx; b.y += b.vy;
      }
      b.rot += b.vx / b.r;
      if (b.x < b.r) { b.x = b.r; b.vx = -b.vx * 0.7; }
      if (b.x > W - b.r) { b.x = W - b.r; b.vx = -b.vx * 0.7; }
      if (b.y > H - b.r) {
        b.y = H - b.r;
        if (b.vy > 7) strike(b, Math.min(b.vy / 30, 0.5));
        b.vy = -b.vy * 0.55; b.vx *= 0.96;
        if (Math.abs(b.vy) < 0.6) b.vy = 0;
      }
      if (b.y < b.r && dropped && b.vy < 0) { b.y = b.r; b.vy = -b.vy * 0.6; }
      b.sv += (1 - b.s) * 0.2; b.sv *= 0.75; b.s += b.sv;
      b.hit *= 0.94;
    }
    for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
      const a = balls[i], c = balls[j];
      const dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy), min = a.r + c.r;
      if (d < min && d > 0.01) {
        const nx = dx / d, ny = dy / d, ov = (min - d) / 2;
        a.x -= nx * ov; a.y -= ny * ov; c.x += nx * ov; c.y += ny * ov;
        const rv = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
        if (rv < 0) {
          const ma = a.r * a.r, mc = c.r * c.r, imp = (-1.6 * rv) / (1 / ma + 1 / mc);
          a.vx -= (imp / ma) * nx; a.vy -= (imp / ma) * ny;
          c.vx += (imp / mc) * nx; c.vy += (imp / mc) * ny;
          if (-rv > 8) strike(-rv > 12 ? c : a, Math.min(-rv / 30, 0.45));
        }
      }
    }
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const r of ripples) {
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      ctx.strokeStyle = r.c; ctx.globalAlpha = r.a; ctx.lineWidth = 3; ctx.stroke();
      r.r += 3; r.a *= 0.93;
    }
    ripples = ripples.filter((r) => r.a > 0.02);
    ctx.globalAlpha = 1;
    for (const b of balls) {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.scale(b.s, 2 - b.s);
      ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI * 2);
      ctx.fillStyle = b.color; ctx.fill();
      if (b.hit > 0.05) { ctx.lineWidth = 4; ctx.strokeStyle = `rgba(0,0,134,${b.hit})`; ctx.stroke(); }
      ctx.rotate(b.rot);
      ctx.fillStyle = "#fff";
      ctx.font = `800 ${Math.round(b.r * 0.9)}px "Bricolage Grotesque", system-ui, sans-serif`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(String(b.i + 1), 0, b.r * 0.06);
      ctx.restore();
    }
  }
  function loop() {
    if (running) { step(); draw(); }
    requestAnimationFrame(loop);
  }

  resize(); make();
  let rw = W;
  window.addEventListener("resize", () => { resize(); if (Math.abs(W - rw) > 160) { rw = W; make(); dropped = false; } });
  new IntersectionObserver(([e]) => {
    running = e.isIntersecting;
    if (running && !dropped) setTimeout(() => (dropped = true), 2500);
  }, { threshold: 0.25 }).observe(box);
  if (reduced) { running = true; for (let k = 0; k < 400; k++) step(); draw(); running = false; }
  loop();
})();
