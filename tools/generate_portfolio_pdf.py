# -*- coding: utf-8 -*-
"""
Génère assets/portfolio-sametone-mbani.pdf : le portfolio téléchargeable
(couverture, les 10 affiches, tarifs, contacts) envoyé aux clients sur
WhatsApp ou joint aux devis.

Utilisation :
    python tools/generate_portfolio_pdf.py
"""

import json
import os
import tempfile

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "sametonembani.vercel.app"
OUTPUT = os.path.join(ROOT, "assets", "portfolio-sametone-mbani.pdf")

W, H = 1240, 1754          # A4 portrait à 150 dpi
BG_LIGHT = "#fafafa"
BG_DARK = "#141414"
INK = "#141414"
INK_LIGHT = "#f2f2f2"
MUTED = "#6b6b6b"
MUTED_DARK = "#9a9aa2"
ACCENT = "#ff4d00"
LINE = "#e4e4e2"

CAT_FR = {"campaign": "Campagne", "event": "Événementiel", "culture": "Culture"}


def load_font(size, weight=500):
    path = os.path.join(tempfile.gettempdir(), "SpaceGrotesk.ttf")
    font = ImageFont.truetype(path, size)
    try:
        font.set_variation_by_axes([weight])
    except Exception:
        pass
    return font


def text_center(draw, y, txt, font, fill, width=W):
    w = draw.textlength(txt, font=font)
    draw.text(((width - w) / 2, y), txt, font=font, fill=fill)


def fit_image(img, box_w, box_h):
    ratio = min(box_w / img.width, box_h / img.height)
    return img.resize((int(img.width * ratio), int(img.height * ratio)), Image.LANCZOS)


def cover(projects):
    img = Image.new("RGB", (W, H), BG_DARK)
    d = ImageDraw.Draw(img, "RGBA")

    # halo orange
    d.ellipse((720, 480, 1400, 1160), fill=(255, 77, 0, 30))

    portrait = Image.open(os.path.join(ROOT, "assets", "images", "portrait-sametone.png"))
    portrait = fit_image(portrait, 480, 640)
    img.paste(portrait, (W - portrait.width - 80, 130), portrait)

    d = ImageDraw.Draw(img, "RGBA")
    d.text((90, 870), "PORTFOLIO 2026", font=load_font(30, 500), fill=ACCENT)
    d.text((90, 930), "SAMETONE", font=load_font(110, 700), fill=INK_LIGHT)
    d.text((90, 1046), "MBANI", font=load_font(110, 700), fill=INK_LIGHT)
    d.rectangle((92, 1196, 92 + 110, 1208), fill=ACCENT)
    d.text((90, 1250), "Designer graphique", font=load_font(40, 500), fill=INK_LIGHT)
    d.text((90, 1310), "Affiches publicitaires · Campagnes · Identités visuelles",
           font=load_font(26, 400), fill=MUTED_DARK)

    d.text((90, 1600), f"{SITE}   ·   sametonembani@gmail.com   ·   +242 06 420 76 28",
           font=load_font(24, 400), fill=MUTED_DARK)
    n = len(projects)
    d.text((90, 1645), f"{n} affiches sélectionnées — 2023 · 2026",
           font=load_font(20, 400), fill=MUTED_DARK)
    return img


def poster_page(p, index, total):
    img = Image.new("RGB", (W, H), BG_LIGHT)
    d = ImageDraw.Draw(img)

    src = os.path.join(ROOT, "assets", "posters",
                       os.path.splitext(p["cover"])[0] + "-900.webp")
    poster = Image.open(src).convert("RGB")
    poster = fit_image(poster, W - 200, H - 420)

    x = (W - poster.width) // 2
    y = 170
    # ombre légère
    d.rectangle((x + 10, y + 12, x + poster.width + 10, y + poster.height + 12),
                fill="#e4e4e2")
    img.paste(poster, (x, y))

    d = ImageDraw.Draw(img)
    y2 = y + poster.height + 60
    title = p["title"]["fr"]
    d.text((90, y2), title, font=load_font(40, 700), fill=INK)
    meta = f"{p['client']['fr']}   ·   {p['year']}   ·   {CAT_FR[p['category']]}"
    d.text((90, y2 + 58), meta, font=load_font(24, 400), fill=MUTED)

    # pied de page
    d.text((90, H - 90), "SAMETONE MBANI — PORTFOLIO", font=load_font(18, 500),
           fill=MUTED)
    page = f"{index:02d} / {total:02d}"
    w = d.textlength(page, font=load_font(18, 500))
    d.text((W - 90 - w, H - 90), page, font=load_font(18, 500), fill=ACCENT)
    return img


def pricing_page():
    img = Image.new("RGB", (W, H), BG_LIGHT)
    d = ImageDraw.Draw(img)
    d.text((90, 130), "SERVICES & TARIFS", font=load_font(30, 500), fill=ACCENT)
    d.text((90, 185), "Des prestations claires, du brief à la livraison.",
           font=load_font(40, 700), fill=INK)

    packs = [
        ("Affiche publicitaire", "7 500 FCFA",
         "Format 4×3 ou 2×3 · fichier CMJN 300 dpi prêt pour l'imprimeur"),
        ("Affiche + déclinaisons", "12 000 FCFA",
         "3 formats réseaux (carré, story, bannière) + textes court/long"),
        ("Campagne complète", "20 000 FCFA",
         "1 affiche + 3 déclinaisons + bannière, direction artistique incluse"),
        ("Pack social media", "25 000 FCFA",
         "10 templates éditables (Figma / Canva) + guide d'utilisation"),
        ("Identité visuelle", "45 000 FCFA",
         "Logotype + déclinaisons + mini-charte graphique (PDF)"),
    ]
    y = 300
    for name, price, desc in packs:
        d.rectangle((90, y + 6, 96, y + 120), fill=ACCENT)
        d.text((120, y), name, font=load_font(30, 700), fill=INK)
        pw = d.textlength(price, font=load_font(26, 700))
        d.text((W - 90 - pw, y + 4), price, font=load_font(26, 700), fill=ACCENT)
        d.text((120, y + 48), desc, font=load_font(21, 400), fill=MUTED)
        d.line((90, y + 110, W - 90, y + 110), fill=LINE, width=2)
        y += 150

    extras = ("Urgence 48 h +30 % · version anglaise +3 000 FCFA · "
              "fichiers sources +5 000 FCFA · impression : devis imprimeur")
    d.text((90, y + 40), "SUPPLÉMENTS", font=load_font(20, 500), fill=ACCENT)
    d.text((90, y + 80), extras, font=load_font(20, 400), fill=MUTED)

    d.text((90, H - 130), "Première maquette sous 48 h · deux retouches incluses · "
           "acompte 50 % à la commande", font=load_font(20, 500), fill=INK)
    d.text((90, H - 95), "Airtel Money · MTN Money · virement",
           font=load_font(20, 400), fill=MUTED)
    return img


def contact_page():
    img = Image.new("RGB", (W, H), BG_DARK)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse((620, 900, 1500, 1500), fill=(255, 77, 0, 28))

    text_center(d, 420, "TRAVAILLONS ENSEMBLE", load_font(30, 500), ACCENT)
    text_center(d, 490, "Un projet d'affiche, de campagne", load_font(56, 700), INK_LIGHT)
    text_center(d, 560, "ou d'identité visuelle ?", load_font(56, 700), INK_LIGHT)
    text_center(d, 680, "Devis gratuit et sans engagement, réponse sous 24 h.",
                load_font(26, 400), MUTED_DARK)

    lines = [
        ("WHATSAPP", "+242 06 420 76 28"),
        ("E-MAIL", "sametonembani@gmail.com"),
        ("PORTFOLIO EN LIGNE", SITE),
        ("RÉSEAUX", "Instagram · TikTok : @sametonembani"),
    ]
    y = 840
    for label, value in lines:
        text_center(d, y, label, load_font(20, 500), ACCENT)
        text_center(d, y + 34, value, load_font(30, 500), INK_LIGHT)
        y += 110

    text_center(d, H - 120, "SAMETONE MBANI — DESIGNER GRAPHIQUE — 2026",
                load_font(20, 500), MUTED_DARK)
    return img


def main():
    data = json.load(open(os.path.join(ROOT, "data", "projects.json"),
                          encoding="utf-8"))
    projects = data["projects"]
    total = len(projects) + 3

    pages = [cover(projects)]
    for i, p in enumerate(projects, start=2):
        pages.append(poster_page(p, i, total))
    pages.append(pricing_page())
    pages.append(contact_page())

    pages[0].save(OUTPUT, "PDF", resolution=150, save_all=True,
                  append_images=pages[1:])
    size = os.path.getsize(OUTPUT) / (1024 * 1024)
    print(f"genere : assets/portfolio-sametone-mbani.pdf ({total} pages, {size:.1f} Mo)")


if __name__ == "__main__":
    main()
