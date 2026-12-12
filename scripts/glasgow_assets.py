"""Cut Tony's Midjourney round-3 assets into web pieces for the v3 Glasgow build.
Usage: python3 scripts/glasgow_assets.py <uploads dir>. Output: src/assets/glasgow/img/*.webp (bundled by Vite)"""
import sys, pathlib
from PIL import Image, ImageDraw, ImageFilter

SRC = pathlib.Path(sys.argv[1]); OUT = pathlib.Path(__file__).resolve().parent.parent / 'src' / 'assets' / 'glasgow' / 'img'
OUT.mkdir(parents=True, exist_ok=True)

def white_to_alpha(im, lo=215, hi=248):
    """Paper-white background becomes transparent; lines keep their colour."""
    im = im.convert('RGBA'); px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, _ = px[x, y]; m = min(r, g, b)
            a = 255 if m <= lo else 0 if m >= hi else int(255 * (hi - m) / (hi - lo))
            px[x, y] = (r, g, b, a)
    return im

def arch(im, box):
    """Keep only the arched window: rectangle below, semicircle on top."""
    l, t, r, b = box; im = im.crop(box).convert('RGBA'); w, h = im.size; rad = w // 2
    m = Image.new('L', (w * 4, h * 4), 0); d = ImageDraw.Draw(m)
    d.rectangle([0, rad * 4, w * 4, h * 4], fill=255); d.ellipse([0, 0, w * 4, rad * 8], fill=255)
    im.putalpha(m.resize((w, h), Image.LANCZOS)); return im

save = lambda im, name, q=88: im.save(OUT / f'{name}.webp', 'WEBP', quality=q, method=6)

save(white_to_alpha(Image.open(SRC / 'c57b79c4-image.png').crop((260, 140, 760, 880))), 'sprout-arch')
save(arch(Image.open(SRC / 'd21a8c9d-image.png'), (276, 44, 748, 978)), 'window-lilies')
save(arch(Image.open(SRC / 'c12bc5e6-image.png'), (254, 34, 766, 978)), 'window-friends')
sheet = Image.open(SRC / '1c529d37-image.png').convert('RGB')
def runs(profile, gap=18, minlen=40):
    """Spans where the profile has ink, merging gaps shorter than `gap`."""
    out, start, last = [], None, None
    for i, v in enumerate(profile):
        if v:
            if start is None: start = i
            elif i - last > gap: out.append((start, last)); start = i
            last = i
    if start is not None: out.append((start, last))
    return [r for r in out if r[1] - r[0] >= minlen]
ink = sheet.point(lambda v: 255 if v < 200 else 0).convert('L')
W, H = ink.size; px = ink.load()
rows = runs([any(px[x, y] for x in range(0, W, 2)) for y in range(H)])
names = ['tulip-bud', 'leaf-heart', 'poppy-cup', 'peony', 'lotus', 'fuchsia', 'nasturtium', 'carnation', 'thistle', 'ivy-knot', 'rose-cup', 'berries']
i = 0
for (t, b) in rows:
    cols = runs([any(px[x, y] for y in range(t, b, 2)) for x in range(W)], gap=24)
    for (l, r) in cols:
        if i < len(names):
            save(white_to_alpha(sheet.crop((l - 6, t - 6, r + 7, b + 7))), f'icon-{names[i]}'); i += 1
print('icons', i, 'rows', len(rows))
ban = Image.open(SRC / '376bb0c1-image.png')
save(white_to_alpha(ban.crop((30, 420, 262, 615)), lo=205, hi=226), 'leaf-cluster')
print(sorted(p.name for p in OUT.iterdir()))
