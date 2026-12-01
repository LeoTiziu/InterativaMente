/* InterativaMente — Hero: lente de Realidade Aumentada
   A lente (o "globo" do logo) segue o cursor e revela a camada aumentada.
   Clique para "ligar a RA" na tela inteira. No celular, a lente passeia sozinha e segue o dedo. */
(() => {
  const hero = document.querySelector("[data-ar-hero]");
  if (!hero) return;
  const lens = hero.querySelector(".lens");
  const cursor = document.querySelector(".cursor");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  let W = 0, H = 0, baseR = 150;
  let x = 0, y = 0, tx = 0, ty = 0, r = 0, tr = 0;
  let inside = false, auto = true, full = false, lastMove = 0, t0 = performance.now(), visible = true;

  const measure = () => {
    const b = hero.getBoundingClientRect();
    W = b.width; H = b.height;
    baseR = Math.max(95, Math.min(170, W * 0.1));
  };
  measure();
  window.addEventListener("resize", measure);
  x = tx = W * 0.68; y = ty = H * 0.42;

  const local = (e) => { const b = hero.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };

  if (!isTouch) {
    hero.addEventListener("pointerenter", () => { inside = true; cursor && cursor.classList.add("is-off"); });
    hero.addEventListener("pointerleave", () => { inside = false; auto = true; cursor && cursor.classList.remove("is-off"); });
    hero.addEventListener("pointermove", (e) => {
      // links e botões do hero mantêm o cursor normal
      const overUI = e.target.closest("a, button");
      cursor && cursor.classList.toggle("is-off", !overUI);
      [tx, ty] = local(e); auto = false; lastMove = performance.now();
    });
  } else {
    hero.addEventListener("touchmove", (e) => {
      const t = e.touches[0]; [tx, ty] = local(t); auto = false; lastMove = performance.now();
    }, { passive: true });
    hero.addEventListener("touchstart", (e) => {
      const t = e.touches[0]; [tx, ty] = local(t); auto = false; lastMove = performance.now();
    }, { passive: true });
  }

  hero.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    full = !full;
    hero.classList.toggle("is-full", full);
    document.documentElement.classList.toggle("ar-full", full);
  });

  new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(hero);

  let started = false;
  const start = () => { started = true; t0 = performance.now(); };
  document.addEventListener("ia:ready", start, { once: true });
  setTimeout(() => { if (!started) start(); }, 4000);

  const loop = (now) => {
    requestAnimationFrame(loop);
    if (!visible) return;
    if (!started) { hero.style.setProperty("--r", "0px"); return; }

    // volta ao piloto automático depois de um tempo parado (toque) ou fora do hero
    if (isTouch && now - lastMove > 2500) auto = true;
    if (auto && !reduced) {
      const t = (now - t0) / 1000;
      tx = W * (0.55 + 0.28 * Math.sin(t * 0.55));
      ty = H * (0.42 + 0.2 * Math.sin(t * 0.9 + 1));
    }
    const cover = Math.hypot(W, H);
    tr = full ? cover : baseR;
    const ease = reduced ? 1 : 0.14;
    x += (tx - x) * ease; y += (ty - y) * ease;
    r += (tr - r) * (full ? 0.08 : 0.12);

    hero.style.setProperty("--x", x + "px");
    hero.style.setProperty("--y", y + "px");
    hero.style.setProperty("--r", r + "px");
    lens.style.setProperty("--lx", x + "px");
    lens.style.setProperty("--ly", y + "px");
    lens.style.opacity = full ? Math.max(0, 1 - (r - baseR) / 200) : 1;
  };
  requestAnimationFrame(loop);
})();
