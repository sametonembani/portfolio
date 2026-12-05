"""Génère les pages détail de chaque projet (projet-<slug>.html) à partir de
data/projects.json.

Utilisation :  python tools/generate_projects.py

Après modification des textes dans data/projects.json, relancez ce script
puis redéployez le dossier sur Netlify.
"""
import json
import os
import html

try:
    from PIL import Image
except ImportError:  # Pillow optionnel
    Image = None

BASE = r"C:\Users\Monsieur MBANI.SAMETONE-MBANI\Desktop\Portofolio"
DATA = os.path.join(BASE, "data", "projects.json")
POSTERS_DIR = os.path.join(BASE, "assets", "posters")

_size_cache = {}


def image_size(filename):
    """Dimensions réelles d'une image (lues dans le fichier)."""
    if filename not in _size_cache:
        fallback = (1200, 1500)
        if Image is not None:
            try:
                with Image.open(os.path.join(POSTERS_DIR, filename)) as im:
                    fallback = im.size
            except OSError:
                pass
        _size_cache[filename] = fallback
    return _size_cache[filename]


VARIANT_WIDTHS = (480, 900, 1400)


def srcset(filename, width):
    """srcset des variantes créées par tools/optimize_images.py."""
    stem = os.path.splitext(filename)[0]
    parts = [f"assets/posters/{stem}-{w}.webp {w}w"
             for w in VARIANT_WIDTHS if width > w]
    parts.append(f"assets/posters/{filename} {width}w")
    return ", ".join(parts)


with open(DATA, encoding="utf-8") as f:
    conf = json.load(f)

SITE = conf["site"]
PROJECTS = conf["projects"]


def e(text):
    """Échappe le texte pour l'insérer en HTML."""
    return html.escape(text, quote=True)


def lang_block(value):
    """Un contenu bilingue (texte ou liste) -> deux blocs HTML, un par langue."""
    fr_value = value["fr"]
    if isinstance(fr_value, list):
        fr_items = "".join(f"<li>{e(item)}</li>" for item in fr_value)
        en_items = "".join(f"<li>{e(item)}</li>" for item in value["en"])
        return (f'<ul class="project__list lang-fr">{fr_items}</ul>'
                f'<ul class="project__list lang-en">{en_items}</ul>')
    return (f'<p class="lang-fr">{e(fr_value)}</p>'
            f'<p class="lang-en">{e(value["en"])}</p>')


def build_page(project, prev_p, next_p, others):
    slug = project["slug"]
    title = project["title"]
    cover = project["cover"]
    url = f'{SITE["url"]}/projet-{slug}.html'
    cover_url = f'{SITE["url"]}/assets/posters/{cover}'
    cover_w, cover_h = image_size(cover)

    others_html = ""
    for o in others:
        o_w, o_h = image_size(o["cover"])
        others_html += (
            f'<a class="project__other" href="projet-{o["slug"]}.html">'
            f'<div class="project__other-media"><img src="assets/posters/{o["cover"]}" '
            f'srcset="{srcset(o["cover"], o_w)}" sizes="(min-width: 900px) 240px, 30vw" '
            f'alt="{e(o["alt"]["fr"])}" loading="lazy" width="{o_w}" height="{o_h}"></div>'
            f'<span class="project__other-title lang-fr">{e(o["title"]["fr"])}</span>'
            f'<span class="project__other-title lang-en">{e(o["title"]["en"])}</span>'
            f'</a>'
        )

    return f"""<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{e(title["fr"])} — {e(SITE["name"])}</title>
  <meta name="description" content="{e(project["result"]["fr"][:150])}">
  <meta name="author" content="{e(SITE["name"])}">

  <link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png">
  <link rel="icon" type="image/png" sizes="512x512" href="assets/icon-512.png">
  <link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
  <meta name="theme-color" content="#fafafa">

  <meta property="og:type" content="article">
  <meta property="og:site_name" content="{e(SITE["title"])}">
  <meta property="og:title" content="{e(title["fr"])} — {e(SITE["name"])}">
  <meta property="og:description" content="{e(project["result"]["fr"][:150])}">
  <meta property="og:image" content="{cover_url}">
  <meta property="og:image:width" content="{cover_w}">
  <meta property="og:image:height" content="{cover_h}">
  <meta property="og:url" content="{url}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{e(title["fr"])} — {e(SITE["name"])}">
  <meta name="twitter:description" content="{e(project["result"]["fr"][:150])}">
  <meta name="twitter:image" content="{cover_url}">
  <link rel="canonical" href="{url}">
  <link rel="alternate" hreflang="fr" href="{url}?lang=fr">
  <link rel="alternate" hreflang="en" href="{url}?lang=en">
  <link rel="alternate" hreflang="x-default" href="{url}">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>

  <a class="skip-link" href="#main" data-i18n="nav.skip">Aller au contenu</a>

  <header class="nav" id="nav">
    <a href="index.html" class="nav__logo" aria-label="Accueil">SM<span class="nav__dot">.</span></a>
    <nav class="nav__links" id="navLinks" aria-label="Navigation principale">
      <a href="index.html#hero" data-i18n="nav.home">Accueil</a>
      <a href="index.html#travaux" data-i18n="nav.work">Réalisations</a>
      <a href="index.html#services" data-i18n="nav.services">Services</a>
      <a href="index.html#apropos" data-i18n="nav.about">À propos</a>
      <a href="reservation.html" class="nav__book" data-i18n="nav.book">Réserver</a>
    </nav>
    <div class="nav__right">
      <button class="theme-toggle" id="themeToggle" type="button" aria-label="Changer de thème" aria-pressed="false">☾</button>
      <button class="lang-toggle" id="langToggle" aria-label="Changer de langue / Switch language">FR&nbsp;|&nbsp;EN</button>
      <button class="nav__burger" id="burger" aria-label="Menu" aria-expanded="false">
        <span></span><span></span>
      </button>
    </div>
  </header>

  <main id="main">
    <!-- ============ EN-TÊTE DU PROJET ============ -->
    <section class="project-hero">
      <a class="project-back reveal" href="index.html#travaux">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        <span data-i18n="project.backGallery">Retour à la galerie</span>
      </a>

      <p class="project-hero__meta reveal">
        <span class="lang-fr">{e(project["category"] == "campaign" and "Campagne" or project["category"] == "event" and "Événementiel" or "Culture")}</span>
        <span class="lang-en">{e(project["category"] == "campaign" and "Campaign" or project["category"] == "event" and "Event" or "Culture")}</span>
        <span>·</span> {e(project["year"])}
      </p>

      <h1 class="project-hero__title reveal">
        <span class="lang-fr">{e(title["fr"])}</span>
        <span class="lang-en">{e(title["en"])}</span>
      </h1>

      <p class="project-hero__client reveal">
        <span data-i18n="project.clientLabel">Client</span> ·
        <span class="lang-fr">{e(project["client"]["fr"])}</span>
        <span class="lang-en">{e(project["client"]["en"])}</span>
      </p>

      <figure class="project-hero__cover reveal">
        <img src="assets/posters/{cover}" srcset="{srcset(cover, cover_w)}" sizes="(min-width: 900px) 760px, 92vw" alt="{e(project["alt"]["fr"])}" width="{cover_w}" height="{cover_h}" fetchpriority="high">
      </figure>
    </section>

    <!-- ============ CONTENU ============ -->
    <section class="section project-body">
      <article class="project-text">
        <h2 class="project-block__title reveal" data-i18n="project.brief">Le défi</h2>
        {lang_block(project["brief"])}

        <h2 class="project-block__title reveal" data-i18n="project.idea">L'idée</h2>
        {lang_block(project["idea"])}

        <h2 class="project-block__title reveal" data-i18n="project.result">Le résultat</h2>
        {lang_block(project["result"])}
      </article>

      <aside class="project-facts reveal">
        <h2 class="project-facts__title" data-i18n="project.details">Détails</h2>
        <dl class="project-facts__list">
          <div class="project-facts__row">
            <dt data-i18n="project.clientLabel">Client</dt>
            <dd><span class="lang-fr">{e(project["client"]["fr"])}</span><span class="lang-en">{e(project["client"]["en"])}</span></dd>
          </div>
          <div class="project-facts__row">
            <dt data-i18n="project.yearLabel">Année</dt>
            <dd>{e(project["year"])}</dd>
          </div>
          <div class="project-facts__row">
            <dt data-i18n="project.deliverables">Livrables</dt>
            <dd>{lang_block(project["deliverables"])}</dd>
          </div>
          <div class="project-facts__row">
            <dt data-i18n="project.tools">Outils</dt>
            <dd>{e(" · ".join(project["tools"]))}</dd>
          </div>
        </dl>
      </aside>
    </section>

    <!-- ============ AUTRES PROJETS ============ -->
    <section class="section section--alt">
      <div class="section__head reveal">
        <h2 class="section__title" data-i18n="project.other">Voir aussi</h2>
      </div>
      <div class="project-others">{others_html}</div>
    </section>

    <!-- ============ PREV / NEXT ============ -->
    <nav class="project-nav" aria-label="Navigation entre les projets">
      <a class="project-nav__link project-nav__link--prev" href="projet-{prev_p["slug"]}.html">
        <span class="project-nav__label" data-i18n="project.prev">Projet précédent</span>
        <span class="project-nav__title">
          <span class="lang-fr">{e(prev_p["title"]["fr"])}</span>
          <span class="lang-en">{e(prev_p["title"]["en"])}</span>
        </span>
      </a>
      <a class="project-nav__link project-nav__link--next" href="projet-{next_p["slug"]}.html">
        <span class="project-nav__label" data-i18n="project.next">Projet suivant</span>
        <span class="project-nav__title">
          <span class="lang-fr">{e(next_p["title"]["fr"])}</span>
          <span class="lang-en">{e(next_p["title"]["en"])}</span>
        </span>
      </a>
    </nav>
  </main>

  <footer class="footer">
    <span>© 2026 {e(SITE["name"])}</span>
    <nav class="footer__links" aria-label="Liens de pied de page">
      <a href="index.html" data-i18n="nav.home">Accueil</a>
      <a href="mentions-legales.html" data-i18n="footer.legal">Mentions légales</a>
      <a href="confidentialite.html" data-i18n="footer.privacy">Confidentialité</a>
    </nav>
    <span data-i18n="footer.rights">Tous droits réservés.</span>
  </footer>

  <script src="js/i18n.js"></script>
  <script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
"""


def main():
    n = len(PROJECTS)
    for i, project in enumerate(PROJECTS):
        prev_p = PROJECTS[(i - 1) % n]
        next_p = PROJECTS[(i + 1) % n]
        others = [PROJECTS[(i + 1) % n], PROJECTS[(i + 2) % n], PROJECTS[(i + 3) % n]]

        html_text = build_page(project, prev_p, next_p, others)
        out = os.path.join(BASE, f'projet-{project["slug"]}.html')
        with open(out, "w", encoding="utf-8") as f:
            f.write(html_text)
        print("genere :", os.path.basename(out))

    # sitemap.xml
    urls = [f'  <url><loc>{SITE["url"]}/</loc><priority>1.0</priority></url>',
            f'  <url><loc>{SITE["url"]}/reservation.html</loc><priority>0.9</priority></url>']
    for p in PROJECTS:
        urls.append(f'  <url><loc>{SITE["url"]}/projet-{p["slug"]}.html</loc>'
                    f'<priority>0.8</priority></url>')
    for page in ("mentions-legales.html", "confidentialite.html"):
        urls.append(f'  <url><loc>{SITE["url"]}/{page}</loc><priority>0.3</priority></url>')
    sitemap = ('<?xml version="1.0" encoding="UTF-8"?>\n'
               '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
               + "\n".join(urls) + "\n</urlset>\n")
    with open(os.path.join(BASE, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write(sitemap)

    with open(os.path.join(BASE, "robots.txt"), "w", encoding="utf-8") as f:
        f.write("User-agent: *\nAllow: /\n\nSitemap: " + SITE["url"] + "/sitemap.xml\n")

    print(f"\n{n} pages detail + sitemap.xml + robots.txt generes.")


if __name__ == "__main__":
    main()