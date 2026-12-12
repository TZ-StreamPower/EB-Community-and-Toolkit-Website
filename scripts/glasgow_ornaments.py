"""Ornament set for the v3 Glasgow build: Mucha plate friezes, Mackintosh stem pillars,
Glasgow roses, lattice paper. Run: python3 scripts/glasgow_ornaments.py
Writes src/assets/glasgow/*.svg, which Vite bundles."""
import math, pathlib

OUT = pathlib.Path(__file__).resolve().parent.parent / 'src' / 'assets' / 'glasgow'
OUT.mkdir(parents=True, exist_ok=True)

C = dict(y50='#f7eed4', y100='#efe0b4', y200='#e4cd8c', gold='#c9a24a', red='#7d2430', red2='#a8424a',
         rose='#e3a39a', rosel='#f2cfc4', plum='#4a3f55', plum2='#6f6280', lav='#c4bad0',
         green='#233b2c', green2='#3f5a3a', sage='#8ea47a', sagel='#c9d3a8', sky='#bccadb', cream='#fbf4df')

def svg(w, h, body, extra=''):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" fill="none" {extra}>{body}</svg>'

def write(name, s):
    (OUT / f'{name}.svg').write_text(s)

def P(d, stroke=C['green'], fill='none', sw=1.4, extra=''):
    return f'<path d="{d}" stroke="{stroke}" fill="{fill}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'

def leaf(x, y, ang, L, W, fill, stroke=C['green'], sw=1.2, vein=True):
    a = math.radians(ang); dx, dy = math.cos(a), math.sin(a); nx, ny = -dy, dx
    tx, ty = x + dx * L, y + dy * L
    c1 = (x + dx * L * .45 + nx * W, y + dy * L * .45 + ny * W); c2 = (x + dx * L * .45 - nx * W, y + dy * L * .45 - ny * W)
    d = f'M{x:.1f} {y:.1f}Q{c1[0]:.1f} {c1[1]:.1f} {tx:.1f} {ty:.1f}Q{c2[0]:.1f} {c2[1]:.1f} {x:.1f} {y:.1f}z'
    out = P(d, stroke, fill, sw)
    if vein: out += P(f'M{x:.1f} {y:.1f}L{x + dx * L * .8:.1f} {y + dy * L * .8:.1f}', stroke, 'none', sw * .7)
    return out

def grose(cx, cy, r, fill=C['rose'], line=C['red'], sw=1.4):
    """Glasgow rose: a disc wound with open arcs, after Mackintosh's stencils."""
    out = f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{fill}" stroke="{line}" stroke-width="{sw}"/>'
    for k, (rr, start) in enumerate([(.78, 200), (.56, 20), (.34, 230), (.14, 60)]):
        R = r * rr; a0 = math.radians(start); a1 = a0 + math.radians(290)
        x0, y0 = cx + R * math.cos(a0), cy + R * math.sin(a0); x1, y1 = cx + R * math.cos(a1), cy + R * math.sin(a1)
        out += P(f'M{x0:.1f} {y0:.1f}A{R:.1f} {R:.1f} 0 1 1 {x1:.1f} {y1:.1f}', line, 'none', sw * (1.1 - k * .12))
    return out

def squares(x, y, s, g, cols=(C['red'], C['green'], C['green'], C['red'])):
    return ''.join(f'<rect x="{x + (i % 2) * (s + g):.1f}" y="{y + (i // 2) * (s + g):.1f}" width="{s}" height="{s}" fill="{c}"/>' for i, c in enumerate(cols))

def lily(cx, cy, r, fill=C['cream'], line=C['green'], accent=C['gold']):
    out = ''
    for k in range(6):
        a = math.radians(-90 + k * 60 + 30)
        tx, ty = cx + r * math.cos(a), cy + r * math.sin(a)
        nx, ny = -math.sin(a), math.cos(a)
        w = r * .32
        c1 = (cx + r * .5 * math.cos(a) + nx * w, cy + r * .5 * math.sin(a) + ny * w)
        c2 = (cx + r * .5 * math.cos(a) - nx * w, cy + r * .5 * math.sin(a) - ny * w)
        curl = (tx + nx * r * .12, ty + ny * r * .12)
        out += P(f'M{cx:.1f} {cy:.1f}Q{c1[0]:.1f} {c1[1]:.1f} {tx:.1f} {ty:.1f}Q{curl[0]:.1f} {curl[1]:.1f} {tx - math.cos(a) * r * .12:.1f} {ty - math.sin(a) * r * .12:.1f}Q{c2[0]:.1f} {c2[1]:.1f} {cx:.1f} {cy:.1f}z', line, fill, 1.2)
        out += P(f'M{cx:.1f} {cy:.1f}L{cx + r * .7 * math.cos(a):.1f} {cy + r * .7 * math.sin(a):.1f}', accent, 'none', .9)
    for k in range(5):
        a = math.radians(-90 + (k - 2) * 18)
        out += P(f'M{cx:.1f} {cy:.1f}L{cx + r * .55 * math.cos(a):.1f} {cy + r * .55 * math.sin(a):.1f}', C['green2'], 'none', .9)
        out += f'<circle cx="{cx + r * .58 * math.cos(a):.1f}" cy="{cy + r * .58 * math.sin(a):.1f}" r="1.6" fill="{C["red2"]}"/>'
    return out

def poppy(cx, cy, r, fill=C['plum2'], line=C['plum']):
    out = ''
    for k, (dx, dy) in enumerate([(-.45, -.1), (.45, -.1), (-.25, .3), (.25, .3), (0, -.4)]):
        out += f'<ellipse cx="{cx + dx * r:.1f}" cy="{cy + dy * r:.1f}" rx="{r * .62:.1f}" ry="{r * .55:.1f}" fill="{fill}" stroke="{C["cream"]}" stroke-width="1.4"/>'
    out += f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r * .26:.1f}" fill="{C["green"]}"/>'
    for k in range(10):
        a = math.radians(k * 36)
        out += P(f'M{cx + r * .26 * math.cos(a):.1f} {cy + r * .26 * math.sin(a):.1f}L{cx + r * .42 * math.cos(a):.1f} {cy + r * .42 * math.sin(a):.1f}', C['cream'], 'none', 1)
    return out

def sunflower(cx, cy, r):
    out = ''
    for k in range(18):
        a = math.radians(k * 20)
        px, py = cx + r * .66 * math.cos(a), cy + r * .66 * math.sin(a)
        out += f'<ellipse cx="{px:.1f}" cy="{py:.1f}" rx="{r * .36:.1f}" ry="{r * .12:.1f}" transform="rotate({k * 20} {px:.1f} {py:.1f})" fill="#e8c25a" stroke="{C["green"]}" stroke-width=".9"/>'
    out += f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r * .36:.1f}" fill="#4b3a22" stroke="{C["green"]}" stroke-width="1"/>'
    for k in range(14):
        a = k * 2.4; rr = r * .3 * math.sqrt((k + 1) / 14)
        out += f'<circle cx="{cx + rr * math.cos(a):.1f}" cy="{cy + rr * math.sin(a):.1f}" r="1.2" fill="#c9a24a"/>'
    return out

def tulip(cx, cy, r, fill='#ecd27a', line=C['green']):
    """Mackintosh's closed bud: a striped almond on its stem."""
    out = P(f'M{cx:.1f} {cy - r:.1f}C{cx + r * .9:.1f} {cy - r * .4:.1f} {cx + r * .8:.1f} {cy + r * .7:.1f} {cx:.1f} {cy + r:.1f}C{cx - r * .8:.1f} {cy + r * .7:.1f} {cx - r * .9:.1f} {cy - r * .4:.1f} {cx:.1f} {cy - r:.1f}z', line, fill, 1.3)
    for k in (-.5, 0, .5):
        out += P(f'M{cx + k * r * .5:.1f} {cy - r * .75:.1f}Q{cx + k * r * 1.1:.1f} {cy:.1f} {cx + k * r * .4:.1f} {cy + r * .9:.1f}', line, 'none', .8)
    return out

# ---------------- friezes (repeat-x tiles, Mucha plate rows) ----------------
def frieze(name, flower, sky, band, W=180, H=170):
    b = f'<rect width="{W}" height="{H}" fill="{sky}"/>'
    b += f'<rect y="{H - 34}" width="{W}" height="34" fill="{band}"/>'
    b += P(f'M0 {H - 34}H{W}', C['green'], 'none', 2) + P(f'M0 {H - 29}H{W}', C['gold'], 'none', 1) + P(f'M0 {H - 4}H{W}', C['green'], 'none', 2)
    # whiplash leaves meeting under each flower
    cx = W / 2
    b += P(f'M{cx} {H - 34}V{70}', C['green'], 'none', 2.2)
    b += P(f'M0 {H - 40}C{cx * .5} {H - 40} {cx * .6} {H - 100} {cx - 8} {H - 112}', C['green2'], C['sagel'], 1.4)
    b += P(f'M{W} {H - 40}C{W - cx * .5} {H - 40} {W - cx * .6} {H - 100} {cx + 8} {H - 112}', C['green2'], C['sagel'], 1.4)
    b += leaf(cx, H - 60, -140, 46, 13, C['sage']) + leaf(cx, H - 60, -40, 46, 13, C['sage'])
    b += leaf(cx, H - 88, -120, 30, 9, C['sagel']) + leaf(cx, H - 88, -60, 30, 9, C['sagel'])
    # small square knots in the base band, Mackintosh style
    b += squares(cx - 7, H - 24, 6, 2) + squares(4, H - 24, 6, 2, (C['gold'],) * 4)
    b += flower(cx, 52)
    write(f'frieze-{name}', svg(W, H, b))

frieze('lily', lambda x, y: lily(x, y, 40), C['sky'], C['plum'])
frieze('rose', lambda x, y: grose(x - 22, y + 12, 18) + grose(x + 22, y + 12, 18) + grose(x, y - 8, 24), '#f3dcc0', C['green'])
frieze('poppy', lambda x, y: poppy(x, y, 34), '#e9dcb9', C['red'])
frieze('sunflower', lambda x, y: sunflower(x, y, 44), '#d8d2bf', C['green'])
frieze('tulip', lambda x, y: tulip(x - 30, y + 18, 18) + tulip(x + 30, y + 18, 18) + tulip(x, y, 26, '#f0c9bd'), '#e6e7cf', C['plum'])
frieze('sweetpea', lambda x, y: grose(x - 26, y + 6, 15, C['lav'], C['plum']) + grose(x + 26, y + 6, 15, C['lav'], C['plum']) + grose(x, y - 10, 20, C['rosel'], C['red']), '#e7e2d6', C['red'])

# ---------------- pillar: rose crown + woven stems ----------------
def pillar_top():
    W, H = 96, 300
    b = ''
    xs = [12, 24, 36, 48, 60, 72, 84]
    for x in xs:
        b += P(f'M{x} 120V{H}', C['green'], 'none', 1.6 if x in (36, 60) else 1)
    for (x, y, r) in [(22, 40, 17), (64, 30, 19), (42, 78, 18), (76, 92, 15), (16, 112, 15)]:
        b += grose(x, y, r)
    b += leaf(30, 128, 200, 26, 8, C['sage']) + leaf(66, 132, -20, 26, 8, C['sage'])
    b += squares(40, 150, 6, 3) + squares(40, 240, 6, 3, (C['gold'],) * 4)
    write('pillar-top', svg(W, H, b))

def pillar_stems():
    W, H = 96, 160
    b = ''
    for x in [12, 24, 72, 84]:
        b += P(f'M{x} 0V{H}', C['green'], 'none', 1)
    # two dark stems weaving
    pts1 = ' '.join(f'{36 + 12 * math.sin(2 * math.pi * y / H):.1f} {y}' for y in range(0, H + 1, 8))
    pts2 = ' '.join(f'{60 - 12 * math.sin(2 * math.pi * y / H):.1f} {y}' for y in range(0, H + 1, 8))
    b += f'<polyline points="{pts1}" stroke="{C["green"]}" stroke-width="5" fill="none"/>'
    b += f'<polyline points="{pts2}" stroke="{C["green"]}" stroke-width="5" fill="none"/>'
    b += f'<polyline points="{pts1}" stroke="{C["sage"]}" stroke-width="1.4" fill="none"/>'
    b += P(f'M48 0V{H}', C['red'], 'none', 1)
    write('pillar-stems', svg(W, H, b))

pillar_top(); pillar_stems()

# ---------------- single motifs ----------------
write('rose', svg(40, 40, grose(20, 20, 17)))
write('rose-plum', svg(40, 40, grose(20, 20, 17, C['lav'], C['plum'])))
write('squares', svg(14, 14, squares(0, 0, 6, 2)))
write('squares-gold', svg(14, 14, squares(0, 0, 6, 2, (C['gold'], C['red'], C['red'], C['gold']))))
write('tulip', svg(40, 60, tulip(20, 26, 18) + P('M20 44V60', C['green'], 'none', 1.6)))

def vine_rule():
    W, H = 420, 44
    b = P(f'M10 22C80 22 100 6 150 10S190 36 210 22', C['green'], 'none', 1.6)
    b += P(f'M410 22C340 22 320 6 270 10S230 36 210 22', C['green'], 'none', 1.6)
    for x, y, a in [(60, 20, -150), (120, 10, -30), (160, 14, 30), (360, 20, -30), (300, 10, 210), (260, 14, 150)]:
        b += leaf(x, y, a, 20, 6, C['sage'])
    b += grose(210, 22, 12)
    b += squares(0, 15, 5, 2) + squares(408, 15, 5, 2)
    write('vine-rule', svg(W, H, b))
vine_rule()

def corner():
    """Top-left corner piece: square cluster, a rose and a whiplash in two directions."""
    W = H = 120
    b = P('M8 118V40Q8 8 40 8H118', C['green'], 'none', 2.2)
    b += P('M16 118V46Q16 16 46 16H118', C['red'], 'none', 1)
    b += P('M24 110C30 70 50 40 96 26', C['green2'], 'none', 1.4)
    b += leaf(44, 60, -60, 26, 8, C['sage']) + leaf(64, 40, -20, 24, 7, C['sagel'])
    b += grose(34, 34, 12)
    b += squares(2, 2, 6, 2)
    write('corner', svg(W, H, b))
corner()

def paper():
    """Faint Mackintosh lattice on warm paper, for the page background."""
    W = H = 72
    b = P(f'M0 36H{W}M36 0V{H}', '#e3cf98', 'none', .8)
    b += f'<rect x="30" y="30" width="12" height="12" fill="none" stroke="#e0c98d" stroke-width=".8"/>'
    b += f'<rect x="33" y="33" width="6" height="6" fill="#e6d29c"/>'
    write('paper', svg(W, H, b))
paper()

def arch_frame():
    """Arched window frame (stretchable via border-image-like layering)."""
    W, H = 400, 520
    b = P(f'M10 {H - 4}V200A190 190 0 0 1 390 200V{H - 4}Z', C['green'], 'none', 4)
    b += P(f'M22 {H - 4}V204A178 178 0 0 1 378 204V{H - 4}', C['red'], 'none', 1.2)
    b += P(f'M32 {H - 4}V208A168 168 0 0 1 368 208V{H - 4}', C['green'], 'none', 1.6)
    write('arch-frame', svg(W, H, b, 'preserveAspectRatio="none"'))
arch_frame()

def doors():
    """Half of the cabinet door used by the page transition."""
    W, H = 400, 900
    b = f'<rect width="{W}" height="{H}" fill="{C["y100"]}"/>'
    for x in range(40, W, 40):
        b += P(f'M{x} 0V{H}', '#d9c07c', 'none', 1)
    b += P(f'M{W - 14} 0V{H}', C['green'], 'none', 6) + P(f'M{W - 26} 0V{H}', C['red'], 'none', 1.4)
    b += grose(W - 80, 400, 40) + grose(W - 150, 340, 28, C['lav'], C['plum']) + grose(W - 140, 470, 24)
    for k in range(5):
        b += P(f'M{W - 60 - k * 22} 500V{H}', C['green'], 'none', 2 if k % 2 else 1)
    write('door', svg(W, H, b, 'preserveAspectRatio="xMaxYMid slice"'))
doors()

print('wrote', sorted(p.name for p in OUT.iterdir()))
