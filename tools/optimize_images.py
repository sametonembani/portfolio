"""Génère les variantes WebP légères utilisées par srcset.

    python tools/optimize_images.py

Pour chaque affiche de assets/posters/, crée trois variantes :
    <nom>-480.webp, <nom>-900.webp, <nom>-1400.webp
et convertit le portrait détouré en WebP (fond transparent conservé) :
    assets/images/portrait-sametone.webp

Les fichiers d'origine ne sont jamais modifiés. Relancer le script après
l'ajout d'une affiche met simplement les variantes à jour.
"""

import os

from PIL import Image

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POSTERS = os.path.join(BASE, "assets", "posters")
IMAGES = os.path.join(BASE, "assets", "images")

WIDTHS = (480, 900, 1400)
SUFFIXES = tuple(f"-{w}" for w in WIDTHS)


def kb(path):
    return os.path.getsize(path) / 1024


def make_variants(path):
    """Crée les variantes plus étroites d'une affiche. Retourne leurs chemins."""
    stem, _ = os.path.splitext(path)
    with Image.open(path) as opened:
        im = opened.convert("RGB") if opened.mode not in ("RGB", "RGBA") else opened.copy()

    made = []
    for width in WIDTHS:
        if im.width <= width:
            continue
        height = round(im.height * width / im.width)
        out = f"{stem}-{width}.webp"
        im.resize((width, height), Image.LANCZOS).save(
            out, "WEBP", quality=78, method=6
        )
        made.append(out)
    return made


def main():
    posters = [
        f
        for f in sorted(os.listdir(POSTERS))
        if f.lower().endswith(".webp") and not any(s in f for s in SUFFIXES)
    ]

    print(f"{len(posters)} affiches à traiter\n")
    before = after = 0
    for name in posters:
        src = os.path.join(POSTERS, name)
        variants = make_variants(src)
        before += kb(src)
        after += sum(kb(v) for v in variants)
        weights = " · ".join(f"{os.path.basename(v).split('-')[-1]} {kb(v):.0f} Ko" for v in variants)
        print(f"  {name:28s} {kb(src):5.0f} Ko  ->  {weights}")

    portrait_png = os.path.join(IMAGES, "portrait-sametone.png")
    if os.path.exists(portrait_png):
        portrait_webp = os.path.join(IMAGES, "portrait-sametone.webp")
        with Image.open(portrait_png) as opened:
            opened.convert("RGBA").save(
                portrait_webp, "WEBP", quality=82, method=6, alpha_quality=85
            )
        print(f"\n  portrait-sametone.png  {kb(portrait_png):.0f} Ko  ->  "
              f"portrait-sametone.webp {kb(portrait_webp):.0f} Ko")

    print(f"\nTotal affiches d'origine : {before / 1024:.1f} Mo")
    print(f"Total variantes          : {after / 1024:.1f} Mo")


if __name__ == "__main__":
    main()
