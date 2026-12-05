/* ============================================================
   HERO 3D — carrousel d'affiches (CSS 3D, sans dépendance)
   Rotation continue, glisser-déposer avec inertie, profondeur
   réelle via perspective + translateZ. Fonctionne aussi en
   local (file://) : aucune librairie, aucune image externe.
   ============================================================ */
(function () {
  "use strict";

  const hero = document.querySelector(".hero");
  const posters = window.PORTFOLIO_POSTERS;
  if (!hero || !posters || !posters.length) return;
  if (hero.querySelector(".hero__stage")) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const COUNT = Math.min(posters.length, 8);
  const STEP = 360 / COUNT;

  const stage = document.createElement("div");
  stage.className = "hero__stage";
  stage.setAttribute("role", "group");
  stage.setAttribute("aria-label", "Carrousel 3D des affiches / 3D poster carousel");
  stage.title = "Glissez pour tourner / Drag to rotate";

  const ring = document.createElement("div");
  ring.className = "stage__ring";

  const items = [];
  for (let i = 0; i < COUNT; i++) {
    const p = posters[i];
    const base = STEP * i;

    const link = document.createElement("a");
    link.className = "stage__item";
    link.href = "projet-" + p.slug + ".html";
    link.style.setProperty("--angle", base + "deg");
    link.title = p.title.fr;

    const img = document.createElement("img");
    img.src = p.src;
    img.alt = p.alt || p.title.fr;
    img.width = p.w;
    img.height = p.h;
    // Variantes légères (tools/optimize_images.py) : le carrousel reste net sans peser lourd
    img.srcset = [480, 900]
      .filter((w) => p.w > w)
      .map((w) => `${p.src.replace(/\.webp$/, `-${w}.webp`)} ${w}w`)
      .concat(`${p.src} ${p.w}w`)
      .join(", ");
    img.sizes = "(min-width: 900px) 220px, 40vw";
    img.decoding = "async";
    img.loading = i < 3 ? "eager" : "lazy";

    const mirror = img.cloneNode(false);
    mirror.className = "stage__mirror";
    mirror.alt = "";
    mirror.loading = "lazy";
    mirror.setAttribute("aria-hidden", "true");

    link.appendChild(img);
    link.appendChild(mirror);
    ring.appendChild(link);
    items.push({ el: link, base: base });
  }

  stage.appendChild(ring);
  hero.appendChild(stage);
  hero.classList.add("hero--3d");

  /* --- état --- */
  let angle = 0;
  let velocity = 0;
  let last = performance.now();
  let paused = false;
  let visible = true;
  let dragging = false;
  let dragMoved = 0;
  let lastPointerX = 0;
  let lastScrollY = window.scrollY;

  function render() {
    ring.style.transform = "rotateX(-6deg) rotateY(" + angle.toFixed(2) + "deg)";

    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const c = Math.cos(((it.base + angle) * Math.PI) / 180);
      if (c > 0) {
        it.el.style.setProperty("--fade", c.toFixed(3));
        it.el.style.opacity = (0.35 + 0.65 * c).toFixed(3);
        it.el.style.pointerEvents = c > 0.25 ? "auto" : "none";
        it.el.tabIndex = c > 0.25 ? 0 : -1;
      } else {
        it.el.style.opacity = "0";
        it.el.style.pointerEvents = "none";
        it.el.tabIndex = -1;
      }
    }
  }

  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(48, now - last) / 16.67;
    last = now;
    if (!visible) return;

    if (!dragging) {
      if (!paused && !reduce) angle += 0.12 * dt;
      if (velocity) {
        angle += velocity * dt;
        velocity *= Math.pow(0.93, dt);
        if (Math.abs(velocity) < 0.05) velocity = 0;
      }
    }
    render();
  }

  /* --- le défilement fait tourner le carrousel --- */
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    const d = y - lastScrollY;
    lastScrollY = y;
    if (!reduce && !dragging) velocity += d * 0.02;
  }, { passive: true });

  /* --- glisser pour tourner --- */
  stage.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging = true;
    dragMoved = 0;
    lastPointerX = e.clientX;
    stage.classList.add("is-dragging");
  });

  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastPointerX;
    lastPointerX = e.clientX;
    dragMoved += Math.abs(dx);
    angle += dx * 0.35;
    velocity = dx * 0.12;
    render();
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove("is-dragging");
  }
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("pointerleave", endDrag);

  /* un glissement ne doit pas ouvrir le projet */
  stage.addEventListener("click", (e) => {
    if (dragMoved > 8) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  /* --- pause pendant la lecture / au survol --- */
  stage.addEventListener("pointerenter", () => { paused = true; });
  stage.addEventListener("pointerleave", () => { paused = false; });
  stage.addEventListener("focusin", () => { paused = true; });
  stage.addEventListener("focusout", () => { paused = false; });
  document.addEventListener("visibilitychange", () => { visible = !document.hidden; });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    }, { threshold: 0.01 }).observe(hero);
  }

  /* --- rayon du cercle adapté à la place disponible --- */
  function layout() {
    const pad = parseFloat(getComputedStyle(stage).paddingBottom) || 0;
    const avail = Math.max(120, stage.clientHeight - pad - 18);

    // Le carrousel remplit toute la hauteur de la scène : l'affiche de
    // face est agrandie par le grossissement P / (P - rayon).
    const wide = window.innerWidth > 900;
    const maxScale = wide ? 1.22 : 1.18;
    const reflect = wide ? 0.45 * maxScale : 0; // place réservée au reflet (agrandi lui aussi)
    const h = avail / (maxScale + reflect);
    const w = h * 0.72;

    // Rayon minimal pour que les affiches ne se chevauchent jamais
    const radius = (w / (2 * Math.sin(Math.PI / COUNT))) * 1.06;
    const p = (radius * maxScale) / (maxScale - 1);

    ring.style.width = w.toFixed(1) + "px";
    ring.style.height = h.toFixed(1) + "px";
    ring.style.setProperty("--radius", radius.toFixed(1) + "px");
    stage.style.perspective = Math.round(p) + "px";
    render();
  }
  window.addEventListener("resize", layout);
  layout();

  last = performance.now();
  requestAnimationFrame(tick);
})();
