/* InterAtivaMente — interações globais */
(() => {
  const html = document.documentElement;
  html.classList.remove("no-js");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) html.classList.add("reduced");
  const hasGSAP = typeof window.gsap !== "undefined";
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- ano no rodapé ---------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Smooth scroll (Lenis) ---------- */
  let lenis = null;
  if (!reduced && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    if (hasGSAP && window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  // âncoras internas com scroll suave
  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const t = $(id);
      if (!t) return;
      e.preventDefault();
      closeMenu();
      lenis ? lenis.scrollTo(t, { offset: -20, duration: 1.4 }) : t.scrollIntoView({ behavior: "smooth" });
    })
  );

  /* ---------- Header ---------- */
  const header = $(".header");
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    html.classList.toggle("at-top", y < innerHeight * 0.5);
    if (header) {
      header.classList.toggle("is-solid", y > 40);
      header.classList.toggle("is-hidden", y > lastY && y > 300 && !html.classList.contains("menu-open"));
    }
    lastY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menu ---------- */
  const menuBtn = $(".menu-btn");
  const menu = $(".menu");
  function closeMenu() {
    if (!html.classList.contains("menu-open")) return;
    html.classList.remove("menu-open");
    menuBtn && menuBtn.setAttribute("aria-expanded", "false");
    menu && menu.setAttribute("aria-hidden", "true");
    lenis && lenis.start();
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
      const open = !html.classList.contains("menu-open");
      html.classList.toggle("menu-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
      { const l = $(".menu-btn__label", menuBtn); l.textContent = open ? l.dataset.close : l.dataset.open; }
      if (open) { lenis && lenis.stop(); }
      else { lenis && lenis.start(); }
      if (open && hasGSAP && !reduced) {
        gsap.fromTo($$(".menu__list li", menu), { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.9, ease: "expo.out", delay: 0.25 });
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeMenu(); const l = $(".menu-btn__label", menuBtn); l.textContent = l.dataset.open; }
    });
  }

  /* ---------- Cursor ---------- */
  const cursor = $(".cursor");
  if (cursor && !isTouch && !reduced) {
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    window.addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; }, { passive: true });
    const loop = () => {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    };
    loop();
    const label = $("span", cursor);
    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest("a, button, summary, [data-cursor]");
      cursor.classList.remove("is-hover", "is-label");
      if (!t) return;
      if (t.dataset.cursor) { label.textContent = t.dataset.cursor; cursor.classList.add("is-label"); }
      else cursor.classList.add("is-hover");
    });
  } else if (cursor) cursor.remove();

  /* ---------- Botões magnéticos ---------- */
  if (!isTouch && !reduced) {
    $$("[data-magnetic]").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.25}px, ${dy * 0.35}px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)";
        el.style.transform = "";
        setTimeout(() => (el.style.transition = ""), 600);
      });
    });
  }

  /* ---------- Transição entre páginas (pixels da marca) ---------- */
  const curtain = $(".curtain");
  if (curtain && hasGSAP && !reduced) {
    const COLORS = ["#000086", "#f25108", "#f5a40a", "#66cd8f", "#000086", "#0b0b9e"];
    const size = innerWidth < 700 ? 60 : 90;
    const cols = Math.ceil(innerWidth / size), rows = Math.ceil(innerHeight / size);
    curtain.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    curtain.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < cols * rows; i++) {
      const p = document.createElement("i");
      p.style.background = COLORS[(Math.random() * COLORS.length) | 0];
      frag.appendChild(p);
    }
    curtain.appendChild(frag);
    const cells = $$("i", curtain);
    const grid = [rows, cols];

    let came = false;
    try { came = sessionStorage.getItem("ia-trans") === "1"; sessionStorage.removeItem("ia-trans"); } catch (e) {}
    if (came) {
      gsap.set(cells, { scale: 1.02 });
      gsap.to(cells, { scale: 0, duration: 0.5, ease: "power3.in", stagger: { grid, from: "random", amount: 0.55 }, delay: 0.05 });
    }
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || /^(mailto:|tel:|https?:|\/\/)/.test(href)) return;
      e.preventDefault();
      closeMenu();
      try { sessionStorage.setItem("ia-trans", "1"); } catch (err) {}
      const col = Math.floor(e.clientX / (innerWidth / cols)), row = Math.floor(e.clientY / (innerHeight / rows));
      gsap.to(cells, {
        scale: 1.02, duration: 0.45, ease: "power3.out",
        stagger: { grid, from: Math.min(row * cols + col, cells.length - 1), amount: 0.5 },
        onComplete: () => (window.location.href = href),
      });
    });
    window.addEventListener("pageshow", (e) => { if (e.persisted) gsap.set(cells, { scale: 0 }); });
  }

  /* ---------- Preloader (só na 1ª visita da sessão) ---------- */
  const loader = $(".loader");
  let seen = false;
  try { seen = sessionStorage.getItem("ia-seen") === "1"; sessionStorage.setItem("ia-seen", "1"); } catch (e) {}
  const startPage = () => { document.body.classList.remove("is-loading"); intro(); };

  if (loader && hasGSAP && !reduced && !seen) {
    const count = $(".loader__count", loader);
    const tl = gsap.timeline({ onComplete: startPage });
    const o = { v: 0 };
    tl.from($(".loader__logo", loader), { scale: 0, rotate: -90, duration: 1, ease: "back.out(1.6)" })
      .to($$(".line > span", loader), { y: 0, duration: 0.9, stagger: 0.1, ease: "expo.out" }, 0.2)
      .to(o, { v: 100, duration: 1.4, ease: "power2.inOut", onUpdate: () => (count.textContent = String(Math.round(o.v)).padStart(3, "0")) }, 0)
      .to($(".loader__bar", loader), { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, 0)
      .to($(".loader__inner", loader), { y: -40, opacity: 0, duration: 0.6, ease: "expo.in" }, "+=0.1")
      .to(loader, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.2")
      .set(loader, { display: "none" });
  } else {
    loader && loader.remove();
    startPage();
  }

  /* ---------- Animações de entrada / scroll ---------- */
  function intro() {
    document.dispatchEvent(new CustomEvent("ia:ready"));
    if (!hasGSAP || reduced) {
      $$("[data-reveal]").forEach((el) => { el.style.opacity = 1; el.style.transform = "none"; });
      return;
    }

    // títulos do topo
    const heroLines = $$("[data-hero] .line > span");
    if (heroLines.length) gsap.from(heroLines, { yPercent: 110, duration: 1.3, stagger: 0.1, ease: "expo.out" });
    const heroFade = $$("[data-hero-fade]");
    if (heroFade.length) gsap.from(heroFade, { y: 30, opacity: 0, duration: 1.1, stagger: 0.08, delay: 0.4, ease: "expo.out" });

    // linhas que revelam no scroll
    $$("[data-lines]").forEach((el) => {
      gsap.from($$(".line > span", el), {
        yPercent: 110, duration: 1.2, stagger: 0.08, ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });

    // blocos genéricos
    $$("[data-reveal]").forEach((el) => {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 1.1, ease: "expo.out", delay: (+el.dataset.reveal || 0) * 0.08,
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    });

    // manifesto: palavra por palavra
    $$("[data-words]").forEach((el) => {
      const words = $$(".w", el);
      gsap.to(words, {
        opacity: 1, stagger: 0.1, ease: "none",
        scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 45%", scrub: true },
      });
    });

    // parallax simples
    $$("[data-speed]").forEach((el) => {
      gsap.to(el, {
        yPercent: () => +el.dataset.speed * 100, ease: "none",
        scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: true },
      });
    });

    // rotação de elementos
    $$("[data-spin]").forEach((el) => {
      gsap.to(el, { rotate: 180, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    // jornada horizontal (desktop)
    const journey = $(".journey");
    if (journey && innerWidth > 900) {
      const track = $(".journey__track", journey);
      const dist = () => track.scrollWidth - innerWidth;
      gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: journey, start: "center center", end: () => "+=" + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
    }

    // marquee com velocidade do scroll
    $$(".marquee__inner").forEach((inner) => {
      inner.innerHTML += inner.innerHTML;
      const dir = inner.dataset.dir === "right" ? 1 : -1;
      let x = 0, boost = 0;
      const half = () => inner.scrollWidth / 2;
      if (lenis) lenis.on("scroll", ({ velocity }) => (boost = Math.min(Math.abs(velocity) * 0.6, 14)));
      gsap.ticker.add(() => {
        x += dir * (0.6 + boost);
        boost *= 0.92;
        const h = half();
        if (x <= -h) x += h;
        if (x >= 0 && dir > 0) x -= h;
        inner.style.transform = `translate3d(${x}px,0,0)`;
      });
    });

    window.addEventListener("load", () => ScrollTrigger.refresh());
  }

  /* ---------- Preview das soluções (home) ---------- */
  const preview = $(".sol-preview");
  if (preview && !isTouch) {
    let px = 0, py = 0, cx = 0, cy = 0, on = false;
    const items = $$(".sol-item");
    items.forEach((it) => {
      const key = it.dataset.key;
      it.addEventListener("mouseenter", () => {
        on = true; preview.classList.add("is-on");
        $$("img", preview).forEach((d) => d.classList.toggle("is-on", d.dataset.key === key));
      });
      it.addEventListener("mouseleave", () => { on = false; preview.classList.remove("is-on"); });
    });
    window.addEventListener("mousemove", (e) => { px = e.clientX; py = e.clientY; }, { passive: true });
    const loop = () => {
      cx += (px - cx) * 0.12; cy += (py - cy) * 0.12;
      const rot = (px - cx) * 0.05;
      preview.style.left = cx + 40 + "px";
      preview.style.top = cy - 160 + "px";
      preview.style.rotate = rot + "deg";
      requestAnimationFrame(loop);
    };
    loop();
  }
})();

/* ---------- Vídeos do YouTube: carregam só no clique ---------- */
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-yt]");
  if (!btn) return;
  e.preventDefault();
  const f = document.createElement("iframe");
  f.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.yt}?autoplay=1&playsinline=1&rel=0`;
  f.title = btn.dataset.ytTitle || "Vídeo";
  f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  f.allowFullscreen = true;
  f.referrerPolicy = "strict-origin-when-cross-origin";
  btn.replaceWith(f);
});

/* ---------- Idioma: lembra a escolha e sugere o idioma do navegador ---------- */
(() => {
  const html = document.documentElement;
  const cur = (html.lang || "pt").slice(0, 2);
  const store = { get: () => { try { return localStorage.getItem("ia-lang"); } catch (e) { return null; } }, set: (v) => { try { localStorage.setItem("ia-lang", v); } catch (e) {} } };
  document.addEventListener("click", (e) => {
    const a = e.target.closest(".lang a");
    if (a) store.set(a.dataset.lang || cur);
  });
  if (store.get()) return;
  const pref = (navigator.languages || [navigator.language || ""]).map((l) => l.slice(0, 2).toLowerCase()).find((l) => ["pt", "en", "es"].includes(l));
  if (!pref || pref === cur) return;
  const alt = document.querySelector(`link[rel="alternate"][hreflang^="${pref}"]`);
  if (!alt) return;
  const msg = { en: ["This page is available in English.", "View in English"], es: ["Esta página está disponible en español.", "Ver en español"], pt: ["Esta página está disponível em português.", "Ver em português"] }[pref];
  const t = document.createElement("div");
  t.className = "lang-toast";
  t.setAttribute("role", "status");
  t.setAttribute("lang", pref);
  t.innerHTML = `<span>${msg[0]}</span><a href="${alt.href}">${msg[1]}</a><button type="button" aria-label="OK">×</button>`;
  t.querySelector("a").addEventListener("click", () => store.set(pref));
  t.querySelector("button").addEventListener("click", () => { store.set(cur); t.classList.remove("is-on"); });
  document.body.appendChild(t);
  setTimeout(() => t.classList.add("is-on"), 2500);
})();

/* ---------- Lightbox das galerias ---------- */
(() => {
  const groups = document.querySelectorAll("[data-lightbox]");
  if (!groups.length) return;
  const lb = document.createElement("div");
  lb.className = "lb";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  const T = { pt: ["Fechar", "Anterior", "Próxima"], en: ["Close", "Previous", "Next"], es: ["Cerrar", "Anterior", "Siguiente"] }[(document.documentElement.lang || "pt").slice(0, 2)] || ["Fechar", "Anterior", "Próxima"];
  lb.innerHTML = `<figure class="lb__fig"><img alt=""></figure><p class="lb__cap"></p><button class="lb__close" type="button" aria-label="${T[0]}">×</button><button class="lb__prev" type="button" aria-label="${T[1]}">‹</button><button class="lb__next" type="button" aria-label="${T[2]}">›</button>`;
  document.body.appendChild(lb);
  const img = lb.querySelector("img"), cap = lb.querySelector(".lb__cap");
  let list = [], idx = 0, opener = null;
  const show = (i) => {
    idx = (i + list.length) % list.length;
    const f = list[idx];
    img.src = f.querySelector("img").src;
    img.alt = f.querySelector("img").alt;
    cap.textContent = f.querySelector("figcaption")?.textContent || "";
  };
  const close = () => { lb.classList.remove("is-on"); opener && opener.focus(); };
  groups.forEach((g) => g.querySelectorAll("figure").forEach((f, i, all) => {
    f.querySelector("button").addEventListener("click", (e) => {
      opener = e.currentTarget; list = [...all]; show(i);
      lb.classList.add("is-on"); lb.querySelector(".lb__close").focus();
    });
  }));
  lb.querySelector(".lb__close").addEventListener("click", close);
  lb.querySelector(".lb__prev").addEventListener("click", () => show(idx - 1));
  lb.querySelector(".lb__next").addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb__fig")) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-on")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
})();
