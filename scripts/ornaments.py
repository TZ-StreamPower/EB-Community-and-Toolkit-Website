"""Line ornaments for the v2 Nouveau layer. Run: python3 scripts/ornaments.py
Writes src/assets/ornaments/*.svg (bundled by Vite). Mucha supplies the vine, Mackintosh the stems and squares.
Kept deliberately sparse: one vine, three stems, one flower colour per section."""
import math, pathlib, re

OUT = pathlib.Path(__file__).resolve().parent.parent / 'src' / 'assets' / 'ornaments'
OUT.mkdir(parents=True, exist_ok=True)
INK, SAGE, OLIVE = '#2a472f', '#92ab76', '#839d45'

SECTIONS = {  # flower fill, petal line accent
    'home': ('#ecd3c9', '#c98f8a'),
    'community': ('#ecd3c9', '#c98f8a'),
    'cocreate': ('#e8e9c0', '#839d45'),
    'toolkit': ('#dde8f1', '#77aad7'),
    'resources': ('#efe3c8', '#c4a45a'),
    'showcase': ('#ecd3c9', '#c98f8a'),
    'me': ('#e3ecd6', '#92ab76'),
}

def leaf(x, y, ang, L=15, W=5.6):
    """Almond leaf from (x,y) pointing at angle ang (deg)."""
    a = math.radians(ang); dx, dy = math.cos(a), math.sin(a); nx, ny = -dy, dx
    tx, ty = x + dx * L, y + dy * L
    c1 = (x + dx * L * .5 + nx * W, y + dy * L * .5 + ny * W)
    c2 = (x + dx * L * .5 - nx * W, y + dy * L * .5 - ny * W)
    return (f'M{x:.1f} {y:.1f}Q{c1[0]:.1f} {c1[1]:.1f} {tx:.1f} {ty:.1f}'
            f'Q{c2[0]:.1f} {c2[1]:.1f} {x:.1f} {y:.1f}z')

def rose(cx, cy, r, fill, accent):
    """Glasgow rose: a disc with two nested arcs."""
    a1, a2 = r * .58, r * .36
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}" stroke="{INK}" stroke-width="1.1"/>'
            f'<path d="M{cx-a1:.1f} {cy+r*.22:.1f}a{a1:.1f} {a1:.1f} 0 0 1 {2*a1:.1f} 0'
            f'M{cx-a2:.1f} {cy-r*.2:.1f}a{a2:.1f} {a2:.1f} 0 0 1 {2*a2:.1f} 0" fill="none" stroke="{accent}" stroke-width="1"/>')

def squares(x, y, s=4, gap=2, hi=OLIVE):
    out = []
    for i, (dx, dy) in enumerate([(0, 0), (1, 0), (0, 1), (1, 1)]):
        out.append(f'<rect x="{x+dx*(s+gap)}" y="{y+dy*(s+gap)}" width="{s}" height="{s}" fill="{hi if i == 3 else INK}"/>')
    return ''.join(out)

def frieze(name, fill, accent):
    W, H = 300, 132
    g = H - 10  # ground line
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" fill="none">']
    # double ground rule, ending in the square cluster
    parts.append(f'<path d="M0 {g}H{W-18}" stroke="{INK}" stroke-width="1.1"/><path d="M40 {g+3}H{W-18}" stroke="{SAGE}"/>')
    parts.append(squares(W - 13, g - 4, 3.4, 1.6))
    # whiplash vine rising from the left into the stems
    vine = f'M6 {g}C60 {g} 72 {g-50} 120 {g-48}S182 {g-4} 228 {g-36}'
    parts.append(f'<path d="{vine}" stroke="{SAGE}" stroke-width="1.4" stroke-linecap="round"/>')
    leaves = [(42, g - 5, -35), (76, g - 30, -75), (100, g - 45, 205), (146, g - 36, 35), (176, g - 18, -40), (204, g - 24, 150)]
    for x, y, a in leaves:
        parts.append(f'<path d="{leaf(x, y, a)}" fill="#e3ecd6" stroke="{SAGE}" stroke-width="1"/>')
    # one bud on the vine
    parts.append(f'<path d="M120 {g-48}c-2-7 0-13 5-17c4 5 4 11-1 16z" fill="{fill}" stroke="{accent}" stroke-width="1"/>')
    # three Mackintosh stems with roses
    for x, top, r in [(228, 28, 8), (244, 12, 10), (260, 34, 7)]:
        parts.append(f'<path d="M{x} {top + r}V{g}" stroke="{INK}" stroke-width="1.1"/>')
        parts.append(rose(x, top, r, fill, accent))
    parts.append(f'<path d="M236 {60}V{g}M252 {60}V{g}" stroke="{SAGE}"/>')
    parts.append(squares(233, 72, 3.2, 1.4))
    parts.append('</svg>')
    (OUT / f'frieze-{name}.svg').write_text(''.join(parts))

def crest():
    """Dialog crest: a shallow arch with a fan of stems and a centred rose."""
    W, H = 220, 40
    p = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" fill="none">']
    p.append(f'<path d="M4 38Q110 2 216 38" stroke="{INK}" stroke-width="1.1"/><path d="M18 38Q110 10 202 38" stroke="{SAGE}"/>')
    for x, y, a in [(92, 26, 200), (128, 26, -20), (78, 31, 190), (142, 31, -10)]:
        p.append(f'<path d="{leaf(x, y, a, 13, 4.6)}" fill="#e8e9c0" stroke="{SAGE}"/>')
    p.append(rose(110, 18, 8, '#ecd3c9', '#c98f8a'))
    p.append(squares(20, 26, 3, 1.4) + squares(193, 26, 3, 1.4))
    p.append('</svg>')
    (OUT / 'crest.svg').write_text(''.join(p))

def corner():
    """Small 2x2 square cluster for card corners."""
    (OUT / 'squares.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10">' + squares(0, 0, 4, 2) + '</svg>')

def status_masks():
    """Growth-stage glyphs from src/icons/glyphs.ts as mask images for every .status pill (CSS only)."""
    src = (OUT.parent.parent / 'icons' / 'glyphs.ts').read_text()
    for name in ('seed', 'bud', 'opening', 'bloom'):
        body = re.search(name + r":\s*'([^']+)'", src).group(1)
        body = body.replace('class="t"', 'fill="#000" fill-opacity=".35"').replace('class="f"', 'fill="#000"').replace('class="o"', '')
        (OUT / f'status-{name}.svg').write_text(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.7" '
            f'stroke-linecap="round" stroke-linejoin="round">{body}</svg>')

for n, (f, a) in SECTIONS.items():
    frieze(n, f, a)
crest(); corner(); status_masks()
print('wrote', sorted(p.name for p in OUT.iterdir()))
