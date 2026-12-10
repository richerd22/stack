"""OG image + touch icon for The Stack: a four-way speaker stack drawn in code. No brand marks."""
import os, sys
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("STACK_OUT", "/home/claude/stack")
T = lambda n, s: ImageFont.truetype(f"{H}/ttf/{n}.ttf", s)
W, Hh = 1200, 630
BG, INK, HI, MUTED, BOX, EDGE = (10, 10, 11), (241, 236, 226), (255, 176, 0), (157, 152, 142), (25, 25, 28), (48, 48, 54)


def cone(d, cx, cy, r, hot=False):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(42, 42, 47))
    d.ellipse([cx - r * .9, cy - r * .9, cx + r * .9, cy + r * .9], fill=(14, 14, 16))
    d.ellipse([cx - r * .8, cy - r * .8, cx + r * .8, cy + r * .8], fill=(35, 35, 39), outline=HI if hot else None, width=3)
    d.ellipse([cx - r * .3, cy - r * .3, cx + r * .3, cy + r * .3], fill=(10, 10, 11))


def stack(d, x, y, w, h, hot=3):
    parts = [(1.1, 0, 0), (1.6, 2, .26), (2.2, 2, .33), (3.0, 2, .4)]
    tot = sum(p[0] for p in parts); gap = max(3, h // 90); yy = y
    for i, (f, n, rr) in enumerate(parts):
        bh = (h - gap * 3) * f / tot
        d.rectangle([x, yy, x + w, yy + bh], fill=BOX, outline=HI if i == hot else EDGE, width=3 if i == hot else 2)
        if n == 0:
            d.rounded_rectangle([x + w * .28, yy + bh * .3, x + w * .72, yy + bh * .7], 6, fill=(12, 12, 13), outline=EDGE)
        else:
            r = min(bh * .42, w * rr * .55)
            for k in (0, 1):
                cone(d, x + w * (.27 + .46 * k), yy + bh / 2, r, i == hot)
        yy += bh + gap


im = Image.new("RGB", (W, Hh), BG); d = ImageDraw.Draw(im)
stack(d, 800, 50, 300, 530)
n_src = sys.argv[1] if len(sys.argv) > 1 else ""
d.text((60, 92), "COLD.FYI DEEP DIVE NO. 16", font=T("ibm-plex-mono-latin-600-normal", 20), fill=MUTED)
d.text((56, 118), "THE", font=T("big-shoulders-stencil-latin-900-normal", 130), fill=INK)
d.text((56, 238), "STACK", font=T("big-shoulders-stencil-latin-900-normal", 130), fill=HI)
d.text((60, 412), "How sound systems work: the boxes, the bass,", font=T("source-serif-4-latin-400-italic", 30), fill=INK)
d.text((60, 452), "the rooms and what loud does to an ear.", font=T("source-serif-4-latin-400-italic", 30), fill=INK)
d.text((60, 530), "STACK.COLD.FYI" + (f"  ·  {n_src} SOURCES" if n_src else ""), font=T("ibm-plex-mono-latin-600-normal", 20), fill=MUTED)
d.rectangle([0, Hh - 6, W, Hh], fill=HI)
im.save(f"{OUT}/og.png", optimize=True)
ic = Image.new("RGB", (180, 180), BG); di = ImageDraw.Draw(ic)
stack(di, 46, 12, 88, 156)
ic.save(f"{OUT}/apple-touch-icon.png")
print("og ok")
