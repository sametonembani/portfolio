# -*- coding: utf-8 -*-
"""
Génère assets/og-image.jpg (1200×630) : l'aperçu affiché par WhatsApp,
Facebook, Twitter… quand on partage le lien du portfolio.

Composition : fond clair, nom + titre + contacts à gauche,
portrait détouré à droite avec accent orange (couleur de marque).

Utilisation :
    python tools/generate_og_image.py

La police Space Grotesk est téléchargée une fois dans le dossier temporaire ;
sans connexion, le script retombe sur Segoe UI Bold (Windows).
"""

import os
import tempfile
import urllib.request

from PIL import Image, ImageDraw, ImageFont

# ---------- réglages ----------
W, H = 1200, 630
BG = "#fafafa"
INK = "#141414"
MUTED = "#6b6b6b"
ACCENT = "#ff4d00"
ACCENT_SOFT = (255, 77, 0, 26)  # halo orange très transparent

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORTRAIT = os.path.join(ROOT, "assets", "images", "portrait-sametone.png")
OUTPUT = os.path.join(ROOT, "assets", "og-image.jpg")

FONT_URL = (
    "https://github.com/google/fonts/raw/main/ofl/spacegrotesk/"
    "SpaceGrotesk%5Bwght%5D.ttf"
)


def load_font(size, weight=500):
    """Space Grotesk (pondération variable) sinon Segoe UI Bold."""
    path = os.path.join(tempfile.gettempdir(), "SpaceGrotesk.ttf")
    if not os.path.exists(path):
        try:
            urllib.request.urlretrieve(FONT_URL, path)
        except OSError:
            path = os.path.join(os.environ.get("WINDIR", r"C:\Windows"),
                                "Fonts", "segoeuib.ttf")
    font = ImageFont.truetype(path, size)
    try:
        font.set_variation_by_axes([weight])
    except Exception:
        pass
    return font


def main():
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img, "RGBA")

    # ---- halo orange derrière le portrait ----
    halo = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(halo).ellipse(
        (760, 30, 1210, 660), fill=ACCENT_SOFT
    )
    img.paste(Image.alpha_composite(
        img.convert("RGBA"), halo).convert("RGB"), (0, 0))
    draw = ImageDraw.Draw(img, "RGBA")

    # ---- portrait détouré, ancré en bas à droite ----
    if os.path.exists(PORTRAIT):
        portrait = Image.open(PORTRAIT).convert("RGBA")
        target_h = 560
        ratio = target_h / portrait.height
        portrait = portrait.resize(
            (int(portrait.width * ratio), target_h), Image.LANCZOS
        )
        # ombre douce sous le personnage
        shadow = Image.new("RGBA", portrait.size, (0, 0, 0, 0))
        ImageDraw.Draw(shadow).ellipse(
            (30, portrait.height - 26, portrait.width - 30, portrait.height + 8),
            fill=(20, 20, 20, 38),
        )
        px = W - portrait.width - 40
        py = H - target_h
        img.paste(Image.alpha_composite(img.crop((px, py, px + portrait.width,
                                                  py + target_h)).convert("RGBA"),
                                        shadow).convert("RGB"), (px, py))
        img.paste(portrait, (px, py), portrait)
        draw = ImageDraw.Draw(img, "RGBA")

    # ---- colonne de texte à gauche ----
    x = 72
    kicker = load_font(26, 500)
    draw.text((x, 108), "DESIGNER GRAPHIQUE", font=kicker, fill=ACCENT)

    name = load_font(92, 700)
    draw.text((x, 160), "SAMETONE", font=name, fill=INK)
    draw.text((x, 258), "MBANI", font=name, fill=INK)

    draw.rectangle((x, 372, x + 96, 382), fill=ACCENT)

    tagline = load_font(30, 400)
    draw.text((x, 408), "Affiches publicitaires & visuels", font=tagline, fill=MUTED)

    contact = load_font(24, 400)
    draw.text(
        (x, 540),
        "sametonembani@gmail.com   ·   +242 06 420 76 28",
        font=contact, fill=MUTED,
    )
    site = load_font(22, 500)
    draw.text((x, 578), "sametonembani.vercel.app", font=site, fill=INK)

    img.save(OUTPUT, "JPEG", quality=88, optimize=True)
    size = os.path.getsize(OUTPUT) // 1024
    print(f"genere : {os.path.relpath(OUTPUT, ROOT)} ({W}x{H}, {size} Ko)")


if __name__ == "__main__":
    main()
