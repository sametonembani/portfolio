/* ============================================================
   PORTFOLIO — galerie, filtres et visionneuse (page d'accueil)
   La traduction est gérée par js/i18n.js
   ============================================================ */

/* ---------------------------------------------------------
   1) VOS AFFICHES
   · Images dans assets/posters/ (format .webp)
   · slug  -> page détail générée : projet-<slug>.html
   · Catégories : "campaign" | "event" | "culture"
--------------------------------------------------------- */
const POSTERS = [
  {
    slug: "arkeos-1",
    src: "assets/posters/Arkeos-1.webp",
    alt: "Affiche de la campagne Arkéos — version 1",
    title: { fr: "Arkeos I", en: "Arkeos I" },
    client: { fr: "Campagne Arkéos", en: "Arkéos campaign" },
    year: "2025",
    category: "campaign",
    w: 1800, h: 1800,
  },
  {
    slug: "arkeos-2",
    src: "assets/posters/Arkeos-2.webp",
    alt: "Affiche de la campagne Arkéos — version 2",
    title: { fr: "Arkeos II", en: "Arkeos II" },
    client: { fr: "Campagne Arkéos", en: "Arkéos campaign" },
    year: "2025",
    category: "campaign",
    w: 1800, h: 1800,
  },
  {
    slug: "azasa",
    src: "assets/posters/AZASA.webp",
    alt: "Affiche publicitaire pour la marque AZASA",
    title: { fr: "AZASA", en: "AZASA" },
    client: { fr: "Marque AZASA", en: "AZASA brand" },
    year: "2025",
    category: "campaign",
    w: 1080, h: 1350,
  },
  {
    slug: "ecommerce",
    src: "assets/posters/ecom-rev-fi.webp",
    alt: "Affiche pour un projet e-commerce",
    title: { fr: "E-Commerce", en: "E-Commerce" },
    client: { fr: "Projet e-commerce", en: "E-commerce project" },
    year: "2024",
    category: "campaign",
    w: 1080, h: 1350,
  },
  {
    slug: "film-venin",
    src: "assets/posters/film-venin.webp",
    alt: "Affiche du film Venin",
    title: { fr: "Film Venin", en: "Venin (film)" },
    client: { fr: "Affiche de film", en: "Film poster" },
    year: "2024",
    category: "culture",
    w: 1080, h: 1350,
  },
  {
    slug: "foot",
    src: "assets/posters/FOOT-2.webp",
    alt: "Affiche pour un événement de football",
    title: { fr: "Foot", en: "Football" },
    client: { fr: "Événement sportif", en: "Sports event" },
    year: "2024",
    category: "event",
    w: 1440, h: 1800,
  },
  {
    slug: "village",
    src: "assets/posters/mon-projet-village.webp",
    alt: "Affiche du projet village",
    title: { fr: "Mon Projet Village", en: "My Village Project" },
    client: { fr: "Projet local", en: "Local project" },
    year: "2023",
    category: "event",
    w: 1800, h: 1230,
  },
  {
    slug: "praise-the-lord",
    src: "assets/posters/praise-the-lord.webp",
    alt: "Affiche pour l'événement Praise the Lord",
    title: { fr: "Praise the Lord", en: "Praise the Lord" },
    client: { fr: "Événement musical", en: "Music event" },
    year: "2023",
    category: "culture",
    w: 1406, h: 1800,
  },
  {
    slug: "sun",
    src: "assets/posters/SUN2.webp",
    alt: "Affiche de la campagne SUN",
    title: { fr: "SUN", en: "SUN" },
    client: { fr: "Campagne SUN", en: "SUN campaign" },
    year: "2023",
    category: "campaign",
    w: 1440, h: 1800,
  },
  {
    slug: "yomi",
    src: "assets/posters/Yomi-Publicite.webp",
    alt: "Affiche publicitaire pour Yomi",
    title: { fr: "Yomi", en: "Yomi" },
    client: { fr: "Publicité Yomi", en: "Yomi advertising" },
    year: "2023",
    category: "campaign",
    w: 1800, h: 1216,
  },
];

// Liste partagée avec la scène 3D du hero (js/hero3d.js)
window.PORTFOLIO_POSTERS = POSTERS;

/* ---------------------------------------------------------
   2) ÉTAT
--------------------------------------------------------- */
let activeFilter = "all";
let visiblePosters = [...POSTERS];
let currentIndex = 0;

/* ---------------------------------------------------------
   3) GALERIE
--------------------------------------------------------- */
const galleryEl = document.getElementById("gallery");
const emptyEl = document.getElementById("galleryEmpty");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Inclinaison 3D de la vignette au passage de la souris */
function initCardTilt(card) {
  if (reduceMotion) return;
  const media = card.querySelector(".card__media");
  if (!media) return;
  const MAX = 7;

  card.addEventListener("pointermove", (e) => {
    const r = media.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    media.style.setProperty("--tilt-y", (px * MAX * 2).toFixed(2) + "deg");
    media.style.setProperty("--tilt-x", (-py * MAX * 2).toFixed(2) + "deg");
  });

  card.addEventListener("pointerleave", () => {
    media.style.setProperty("--tilt-y", "0deg");
    media.style.setProperty("--tilt-x", "0deg");
  });
}

/* Ratio d'affichage de la vignette, borné pour garder une grille lisible */
// Variantes légères générées par tools/optimize_images.py (480 / 900 / 1400 px).
const VARIANT_WIDTHS = [480, 900, 1400];
function srcsetFor(poster) {
  const stem = poster.src.replace(/\.webp$/, "");
  const parts = VARIANT_WIDTHS.filter((w) => poster.w > w).map(
    (w) => `${stem}-${w}.webp ${w}w`
  );
  parts.push(`${poster.src} ${poster.w}w`);
  return parts.join(", ");
}

function cardRatio(poster) {
  const r = poster.w && poster.h ? poster.w / poster.h : 1;
  if (r > 1.2) return "4 / 3";
  if (r < 0.85) return "4 / 5";
  return "1 / 1";
}

function renderGallery() {
  visiblePosters = POSTERS.filter((p) => activeFilter === "all" || p.category === activeFilter);
  galleryEl.innerHTML = "";

  if (visiblePosters.length === 0) {
    emptyEl.hidden = false;
    emptyEl.textContent = t("gallery.empty");
    return;
  }
  emptyEl.hidden = true;

  visiblePosters.forEach((poster, i) => {
    const card = document.createElement("article");
    card.className = "card";

    const num = String(i + 1).padStart(2, "0");
    const categoryLabel = t("category." + poster.category);

    card.innerHTML = `
      <div class="card__media" style="aspect-ratio:${cardRatio(poster)}">
        <span class="card__num">${num}</span>
        <span class="card__badge">${categoryLabel}</span>
        <img src="${poster.src}" srcset="${srcsetFor(poster)}" sizes="(min-width: 1100px) 33vw, (min-width: 700px) 48vw, 92vw" alt="${poster.alt || poster.title[lang]}"
             width="${poster.w}" height="${poster.h}" loading="lazy" decoding="async"
             onerror="this.remove()">
      </div>
      <div class="card__info">
        <h3 class="card__title">${poster.title[lang]}</h3>
        <span class="card__meta">${categoryLabel} · ${poster.year}</span>
      </div>
      <a class="card__more" href="projet-${poster.slug}.html">${t("project.view")}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
             <path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    `;

    // Clic (ou touche Entrée / Espace) sur l'image = visionneuse rapide
    const media = card.querySelector(".card__media");
    media.setAttribute("role", "button");
    media.setAttribute("tabindex", "0");
    media.setAttribute("aria-label", `${t("project.view")} — ${poster.title[lang]}`);
    media.addEventListener("click", () => openLightbox(i, media));
    media.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(i, media);
      }
    });
    initCardTilt(card);
    galleryEl.appendChild(card);
  });
}

/* Filtres */
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", b === btn ? "true" : "false");
    });
    activeFilter = btn.dataset.filter;
    renderGallery();
  });
});

/* ---------------------------------------------------------
   4) VISIONNEUSE
--------------------------------------------------------- */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxMeta = document.getElementById("lightboxMeta");

let lightboxTrigger = null;

function openLightbox(i, trigger) {
  currentIndex = i;
  updateLightbox();
  lightboxTrigger = trigger || document.activeElement;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("lightboxClose").focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (lightboxTrigger && typeof lightboxTrigger.focus === "function") {
    lightboxTrigger.focus();
  }
  lightboxTrigger = null;
}

function updateLightbox() {
  const poster = visiblePosters[currentIndex];
  if (!poster) return;
  lightboxImg.src = poster.src;
  lightboxImg.srcset = srcsetFor(poster);
  lightboxImg.sizes = "92vw";
  lightboxImg.alt = poster.alt || poster.title[lang];
  lightboxTitle.textContent = poster.title[lang];
  lightboxMeta.textContent = `${poster.client[lang]} · ${poster.year}`;
}

function stepLightbox(dir) {
  if (visiblePosters.length === 0) return;
  currentIndex = (currentIndex + dir + visiblePosters.length) % visiblePosters.length;
  updateLightbox();
}

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", () => stepLightbox(-1));
document.getElementById("lightboxNext").addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
  // Le focus reste enfermé dans la visionneuse (Tab / Maj+Tab)
  if (e.key === "Tab") {
    const focusables = lightbox.querySelectorAll("button, [href]");
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

/* ---------------------------------------------------------
   5) FORMULAIRE DE CONTACT (Netlify Forms)
--------------------------------------------------------- */
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

// Envoi des demandes par e-mail via FormSubmit (aucun serveur à maintenir).
const FORM_ENDPOINT = "https://formsubmit.co/ajax/sametonembani@gmail.com";

function setStatus(state, key) {
  if (!formStatus) return;
  formStatus.dataset.state = state;
  formStatus.textContent = t(key);
}

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    setStatus("pending", "form.sending");

    try {
      const payload = Object.fromEntries(new FormData(form));
      if (payload.email) payload._replyto = payload.email;
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") throw new Error("HTTP " + res.status);
      form.reset();
      setStatus("ok", "form.success");
    } catch (err) {
      setStatus("ko", "form.error");
    }
    btn.disabled = false;
  });
}

document.addEventListener("langchange", () => {
  if (formStatus && formStatus.dataset.state) {
    const key = { ok: "form.success", ko: "form.error", pending: "form.sending" }[formStatus.dataset.state];
    if (key) formStatus.textContent = t(key);
  }
});

/* ---------------------------------------------------------
   6) VERSION PDF (impression)
--------------------------------------------------------- */
const printBtn = document.getElementById("printPortfolio");
if (printBtn) {
  // Ouvre la boîte d'impression : « Enregistrer au format PDF »
  printBtn.addEventListener("click", () => window.print());
}

/* ---------------------------------------------------------
   7) LANGUE
--------------------------------------------------------- */
document.addEventListener("langchange", renderGallery);

/* ---------------------------------------------------------
   8) INIT
--------------------------------------------------------- */
renderGallery();

/* ---------------------------------------------------------
   9) PROFONDEUR DU HERO (parallaxe au défilement)
--------------------------------------------------------- */
(function initHeroParallax() {
  const hero = document.querySelector(".hero");
  const content = hero && hero.querySelector(".hero__content");
  if (!hero || !content || reduceMotion) return;

  let raf = 0;
  const update = () => {
    raf = 0;
    const h = hero.offsetHeight || 1;
    const p = Math.min(1, Math.max(0, window.scrollY / h));
    content.style.transform = "translate3d(0," + (p * 64).toFixed(1) + "px,0)";
    content.style.opacity = String(Math.max(0, 1 - p * 1.2));
  };

  window.addEventListener("scroll", () => {
    if (!raf) raf = requestAnimationFrame(update);
  }, { passive: true });
  update();
})();