# Vẽ ảnh so sánh trực quan nhiều panel (V1 vs V2) từ token đã tô màu.
# Tự động ưu tiên JetBrainsMonoNerdFont, rơi về AdwaitaMono hệ thống khi không có font người dùng.
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

spec = json.load(open(sys.argv[1]))
out = sys.argv[2]
SC = 2
FS = 14 * SC
LH = int(14 * 1.55 * SC)

FONT_CANDIDATES = [
    ("/home/hoang-fedora/.local/share/fonts/JetBrainsMonoNerdFont-", ["Regular.ttf", "Italic.ttf", "Bold.ttf", "BoldItalic.ttf"]),
    ("/usr/share/fonts/adwaita-mono-fonts/AdwaitaMono-", ["Regular.ttf", "Italic.ttf", "Bold.ttf", "BoldItalic.ttf"]),
    ("/usr/share/fonts/adobe-source-code-pro-fonts/SourceCodePro-", ["Regular.otf", "It.otf", "Bold.otf", "BoldIt.otf"]),
]

mono = None
for prefix, names in FONT_CANDIDATES:
    if os.path.exists(prefix + names[0]):
        mono = {i: ImageFont.truetype(prefix + n, FS) for i, n in enumerate(names)}
        break
if mono is None:
    raise RuntimeError("No monospace font found for rendering previews.")

uif = ImageFont.truetype("/usr/share/fonts/google-noto-vf/NotoSans[wght].ttf", 12 * SC)
W = spec.get("width", 820) * SC
imgs = []
for p in spec["panels"]:
    ui, toks = p["ui"], p["tokens"]
    tb = 28 * SC
    sbw = 148 * SC
    H = tb + 14 * SC + LH * len(toks) + 12 * SC
    im = Image.new("RGB", (W, H), ui["bg"])
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, tb], fill=ui["bgDeep"])
    d.text((12 * SC, tb / 2), p["title"], font=uif, fill=ui["fgSoft"], anchor="lm")
    d.line([0, tb, W, tb], fill=ui["borderSoft"], width=SC)
    d.rectangle([0, tb + SC, sbw, H], fill=ui["bgPanel"])
    for i, name in enumerate(["src", "  pdf", "    pdf.service.ts", "    pdf.module.ts", "  app.module.ts", "package.json"]):
        y = tb + 12 * SC + i * 20 * SC
        if i == 2:
            d.rectangle([0, y - 3 * SC, sbw, y + 15 * SC], fill=ui["listSelected"])
        d.text((10 * SC, y + 6 * SC), name, font=uif, fill=ui["fgBright"] if i == 2 else ui["fgSoft"], anchor="lm")
    gx = sbw + 44 * SC
    for n, line in enumerate(toks, 1):
        y = tb + 12 * SC + (n - 1) * LH
        if n == p.get("active"):
            d.rectangle([sbw, y, W, y + LH], fill=ui["bgLine"])
        d.text((gx - 12 * SC, y + LH / 2), str(n), font=mono[0], fill=ui["fgActiveLineNr"] if n == p.get("active") else ui["fgDim"], anchor="rm")
        x = gx
        for text, color, st in line:
            f = mono[st & 3]
            d.text((x, y + LH / 2), text, font=f, fill=color, anchor="lm")
            x += f.getlength(text)
    imgs.append(im)

H = sum(i.height for i in imgs) + 6 * SC * (len(imgs) - 1)
outim = Image.new("RGB", (W, H), "#000000")
y = 0
for i in imgs:
    outim.paste(i, (0, y))
    y += i.height + 6 * SC
outim.resize((W // SC, H // SC), Image.LANCZOS).save(out, optimize=True)
