# -*- coding: utf-8 -*-
"""
Génère les supports print de Sametone MBANI dans assets/print/ :
  - qr-code.png            : QR code vers le site, prêt à réutiliser
  - carte-visite-recto.png : recto de la carte de visite (fond sombre)
  - carte-visite-verso.png : verso avec QR + contacts
  - carte-visite.pdf       : les deux faces, format carte 85 × 55 mm

Format : 85 × 55 mm à 300 dpi = 1004 × 650 px.

Utilisation :
    python tools/generate_qr_card.py
"""

import os
import tempfile

import qrcode
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "print")
URL = "https://sametonembani.vercel.app"

W, H = 1004, 650          # 85 × 55 mm @ 300 dpi
BG_DARK = "#141414"
BG_LIGHT = "#fafafa"
INK = "#141414"
INK_LIGHT = "#f2f2f2"
MUTED = "#6b6b6b"
MUTED_DARK = "#9a9aa2"
ACCENT = "#ff4d00"


def load_font(size, weight=500):
    path = os.path.join(tempfile.gettempdir(), "SpaceGrotesk.ttf")
    font = ImageFont.truetype(path, size)
    try:
        font.set_variation_by_axes([weight])
    except Exception:
        pass
    return font


def make_qr(size=520, dark="#141414", light="#fafafa"):
    qr = qrcode.QRCode(border=2, box_size=10, error_correction=qrcode.constants.ERROR_CORRECT_M)
    qr.add_data(URL)
    qr.make(fit=True)
    img = qr.make_image(fill_color=dark, back_color=light).convert("RGB")
    return img.resize((size, size), Image.NEAREST)


def recto():
    img = Image.new("RGB", (W, H), BG_DARK)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse((640, 260, 1240, 900), fill=(255, 77, 0, 30))

    d.text((70, 170), "SAMETONE", font=load_font(64, 700), fill=INK_LIGHT)
    d.text((70, 240), "MBANI", font=load_font(64, 700), fill=INK_LIGHT)
    d.rectangle((72, 330, 72 + 70, 338), fill=ACCENT)
    d.text((70, 366), "Designer graphique", font=load_font(30, 500), fill=INK_LIGHT)
    d.text((70, 412), "Affiches · Campagnes · Identités", font=load_font(21, 400),
           fill=MUTED_DARK)
    d.text((70, H - 80), "2026", font=load_font(20, 500), fill=MUTED_DARK)

    # monogramme SM. en haut à droite
    d.text((W - 170, 60), "SM", font=load_font(44, 700), fill=INK_LIGHT)
    d.rectangle((W - 170, 112, W - 122, 118), fill=ACCENT)
    return img


def verso():
    img = Image.new("RGB", (W, H), BG_LIGHT)
    d = ImageDraw.Draw(img)

    qr = make_qr(400)
    qx, qy = W - 400 - 62, (H - 400) // 2
    d.rectangle((qx - 14, qy - 14, qx + 414, qy + 414), outline=ACCENT, width=3)
    img.paste(qr, (qx, qy))
    d.text((qx + 200 - d.textlength("Scannez-moi", font=load_font(20, 500)) / 2,
            qy + 428), "Scannez-moi", font=load_font(20, 500), fill=MUTED)

    lines = [
        ("WHATSAPP", "+242 06 420 76 28"),
        ("E-MAIL", "sametonembani@gmail.com"),
        ("SITE", "sametonembani.vercel.app"),
        ("RÉSEAUX", "@sametonembani"),
    ]
    y = 150
    for label, value in lines:
        d.text((70, y), label, font=load_font(18, 500), fill=ACCENT)
        d.text((70, y + 30), value, font=load_font(28, 500), fill=INK)
        y += 100
    return img


def main():
    os.makedirs(OUT, exist_ok=True)

    qr_big = make_qr(800)
    qr_big.save(os.path.join(OUT, "qr-code.png"))

    r, v = recto(), verso()
    r.save(os.path.join(OUT, "carte-visite-recto.png"))
    v.save(os.path.join(OUT, "carte-visite-verso.png"))

    pdf = Image.new("RGB", (W * 2 + 60, H + 40), "#e4e4e2")
    pdf.paste(r, (20, 20))
    pdf.paste(v, (W + 40, 20))
    pdf.save(os.path.join(OUT, "carte-visite.pdf"), "PDF", resolution=300)

    for f in sorted(os.listdir(OUT)):
        p = os.path.join(OUT, f)
        print(f"genere : assets/print/{f} ({os.path.getsize(p) // 1024} Ko)")


if __name__ == "__main__":
    main()
