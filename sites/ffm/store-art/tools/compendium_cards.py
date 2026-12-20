#!/usr/bin/env python3
"""Compendium store images in the style of the "final set" (portrait, Inter, key-art backdrop).

Two variants per language, each for iPhone (1206x2622) and iPad (2048x2732):
  A  division tricks in front of two more screens
  B  the same, but the front screen carries a figure (right triangle and Pythagoras)
Screens come from ../../promo-shots/compendium-*.png (tools/capture-compendium.mjs).
Usage: python3 compendium_cards.py   ->  ../compendium-set/<name>-<locale>-<size>.png
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
REPO = ROOT.parents[2]
SHOTS = REPO / "sites/ffm/promo-shots"
ART = REPO / "sites/ffm/static/game/title-art.webp"
OUT = ROOT / "compendium-set"
FONT = "/usr/share/fonts/opentype/inter/Inter-{}.otf"
CREAM, BLUE, PANEL, EDGE = (255, 246, 222), (226, 184, 88), (10, 28, 18), (200, 160, 70)  # BLUE is the gold accent

COPY = {
    "de": dict(kicker="ARITHMO SLAYER · KOMPENDIUM", title="Nachschlagen statt Raten", sub="Regeln, Tricks und Bilder zum Mitrechnen.",
               pill="Bei jedem Abenteuer dabei",
               cards=[("Altersgerecht", "Erklärungen für alle Probleme und Fragen im Spiel"), ("Mit Bildern", "Formeln zum Anschauen"),
                      ("Mit Suche", "Regel in Sekunden finden"), ("Gezielte Tipps", "Sie richten sich nach deinen Fehlern")]),
    "en": dict(kicker="ARITHMO SLAYER · COMPENDIUM", title="Look it up, don't guess", sub="Rules, tricks and pictures to work along.",
               pill="Included with every adventure",
               cards=[("Age-appropriate", "Explanations for every problem and question in the game"), ("With pictures", "Formulas you can see"),
                      ("With search", "The right rule in seconds"), ("Targeted tips", "They follow the mistakes you make")]),
}
VARIANTS = {"tricks": ["circle", "fractions", "division"], "graphics": ["division", "fractions", "pythagoras"]}
SIZES = {"1206x2622": (1206, 2622), "ipad-2048x2732": (2048, 2732)}


def font(w, px):
    return ImageFont.truetype(FONT.format(w), px)


def backdrop(size):
    art = Image.open(ART).convert("RGB")
    w, h = size
    s = max(w / art.width, h / art.height) * 1.1
    art = art.resize((int(art.width * s), int(art.height * s)), Image.LANCZOS)
    art = art.crop(((art.width - w) // 2, 0, (art.width - w) // 2 + w, h))
    px = art.resize((w // 9, h // 9), Image.BILINEAR).resize((w, h), Image.NEAREST)  # pixel-art look
    px = ImageEnhance.Color(px).enhance(0.35)
    teal = Image.new("RGB", size, (16, 62, 38))
    px = Image.blend(px, teal, 0.55)
    return ImageEnhance.Brightness(px).enhance(0.8).filter(ImageFilter.GaussianBlur(1.5))


def outlined(d, xy, text, f, fill, k):
    d.text(xy, text, font=f, fill=fill, stroke_width=max(2, int(5 * k)), stroke_fill=(6, 16, 10))


def wrap(d, text, f, width):
    lines, cur = [], ""
    for word in text.split():
        t = (cur + " " + word).strip()
        if d.textlength(t, font=f) <= width: cur = t
        else: lines.append(cur); cur = word
    return lines + [cur]


def phone(path, w, maxh):
    im = Image.open(path).convert("RGB")
    h = int(im.height * w / im.width)
    im = im.resize((w, h), Image.LANCZOS)
    pad = max(6, w // 40)
    h = min(h, maxh - 2 * pad)
    im = im.crop((0, 0, w, h))
    out = Image.new("RGBA", (w + 2 * pad, h + 2 * pad), (0, 0, 0, 0))
    d = ImageDraw.Draw(out)
    r = w // 9
    d.rounded_rectangle((0, 0, out.width - 1, out.height - 1), r, fill=(8, 12, 14), outline=(70, 90, 90), width=2)
    m = Image.new("L", im.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), r - pad // 2, fill=255)
    out.paste(im, (pad, pad), m)
    return out


def render(variant, locale, size):
    w, h = size
    k = w / 1206
    c = COPY[locale]
    img = backdrop(size).convert("RGBA")
    d = ImageDraw.Draw(img)
    m = int(72 * k)
    d.text((m, int(70 * k)), c["kicker"], font=font("Bold", int(28 * k)), fill=BLUE, stroke_width=2, stroke_fill=(6, 16, 10))
    tf = font("ExtraBold", int(104 * k))
    y = int(140 * k)
    for line in wrap(d, c["title"], tf, int(w * 0.62)):
        outlined(d, (m, y), line, tf, CREAM, k); y += int(100 * k)
    sf = font("Medium", int(40 * k))
    for line in wrap(d, c["sub"], sf, int(w * 0.58)):
        outlined(d, (m, y + int(12 * k)), line, sf, CREAM, k * 0.5); y += int(48 * k)
    pf = font("SemiBold", int(32 * k))
    pw = int(d.textlength(c["pill"], font=pf)) + int(60 * k)
    d.rounded_rectangle((w - m - pw, int(72 * k), w - m, int(72 * k) + int(74 * k)), int(37 * k), fill=BLUE)
    d.text((w - m - pw + int(30 * k), int(72 * k) + int(37 * k)), c["pill"], font=pf, fill=(14, 34, 20), anchor="lm")
    # cards at the bottom (2x2)
    cw, ch, gap = (w - 2 * m - int(20 * k)) // 2, int(205 * k), int(20 * k)
    top_cards = h - m - 2 * ch - gap
    # overlapping screens: last one in front
    names = VARIANTS[variant]
    pw_ = int(w * 0.52)
    ph_top = y + int(30 * k)
    xs = [int(w * 0.5 - pw_ * 0.5 + (i - 1) * w * 0.2) for i in range(3)]
    ys = [ph_top + int((2 - i) * 34 * k) for i in range(3)]
    for i, n in enumerate(names):
        p = phone(SHOTS / f"compendium-{n}-{locale}.png", pw_, top_cards + int(60 * k) - ys[i])
        sh = Image.new("RGBA", img.size, (0, 0, 0, 0))
        sh.paste((0, 0, 0, 150), (xs[i] - 8, ys[i] + 10), p.split()[3])
        img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14 * k)))
        img.alpha_composite(p, (xs[i], ys[i]))
    d = ImageDraw.Draw(img)
    for i, (t, s) in enumerate(c["cards"]):
        x0 = m + (i % 2) * (cw + int(20 * k))
        y0 = top_cards + (i // 2) * (ch + gap)
        d.rounded_rectangle((x0, y0, x0 + cw, y0 + ch), int(34 * k), fill=PANEL + (245,), outline=EDGE, width=max(2, int(4 * k)))
        d.text((x0 + int(34 * k), y0 + int(56 * k)), t, font=font("Bold", int(48 * k)), fill=BLUE, anchor="lm")
        sf2 = font("Medium", int(32 * k))
        lines = wrap(d, s, sf2, cw - int(68 * k))
        for j, line in enumerate(lines):
            d.text((x0 + int(34 * k), y0 + int((112 + 40 * j) * k)), line, font=sf2, fill=CREAM, anchor="lm")
    return img.convert("RGB")


def main():
    OUT.mkdir(exist_ok=True)
    for v in VARIANTS:
        for loc in COPY:
            for sn, size in SIZES.items():
                render(v, loc, size).save(OUT / f"compendium-{v}-{loc}-{sn}.png", optimize=True)
                print("wrote", v, loc, sn)


if __name__ == "__main__":
    main()
