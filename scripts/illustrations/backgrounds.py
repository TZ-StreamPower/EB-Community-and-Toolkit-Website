import math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from kit import *

OUT = os.path.join(os.path.dirname(__file__), '../../design/illustrations/src/backgrounds')
os.makedirs(OUT, exist_ok=True)
W, H = 1920, 1080


def save(d, name):
    open(os.path.join(OUT, name + '.svg'), 'w').write(d.svg())


def coast():
    d = Doc(W, H, seed=11, bg=SKY)
    # flat band clouds
    for (x, y, w, h) in [(1350, 230, 520, 90), (1700, 360, 380, 70), (950, 150, 300, 60), (1150, 420, 260, 50)]:
        d.cloud(x, y, w, h)
    # sea
    d.rect(-10, 640, W + 20, 200, WATER, INK, 2.2, 1.2)
    d.rect(-10, 640, W + 20, 26, WATER_L, None, 0, 0)
    d.line(-10, 640, W + 10, 640, INK, 2.2, 1)
    d.dashes(700, 690, 1200, 120, 46, WATER_D, 1.6, (14, 40))
    # islands
    for (x, y, w) in [(1280, 636, 170), (1560, 638, 120), (1060, 640, 60)]:
        d.blob(x, y - 8, w / 2, 26, GREEN_D, INK, 2.0, bumps=7, depth=0.25, flat_bottom=True)
        d.blob(x - w * 0.15, y - 26, w / 4, 18, GREEN, INK, 1.8, bumps=6, depth=0.25)
    # beach
    beach = [(-20, 1100), (-20, 820), (300, 790), (700, 800), (1100, 850), (1500, 900), (1940, 960), (1940, 1100)]
    d.curve(beach, INK, 2.4, SAND, True, 2)
    for (x, y, w, h) in [(420, 900, 300, 40), (900, 960, 380, 30), (1400, 1010, 260, 26)]:
        d.ellipse(x, y, w / 2, h / 2, SAND_D, None, 0, 4, n=14)
    # leaning tree
    trunk = [(300, 830), (330, 640), (390, 470), (470, 330), (500, 330), (430, 480), (380, 650), (360, 830)]
    d.curve(trunk, INK, 2.4, BARK, True, 1.5)
    d.curve([(410, 470), (300, 400), (210, 380)], INK, 9, wob=1)
    d.curve([(410, 470), (300, 400), (210, 380)], BARK, 5, wob=0)
    d.canopy(470, 280, 620, 260, n=18, palette=(GREEN_DD, GREEN_D, GREEN, GREEN_L))
    d.canopy(200, 380, 260, 140, n=8)
    d.canopy(760, 300, 360, 150, n=9)
    # roots / bush
    d.blob(330, 860, 150, 50, GREEN_D, INK, 2.0, bumps=9, flat_bottom=True)
    d.blob(150, 880, 120, 44, GREEN, INK, 2.0, bumps=8, flat_bottom=True)
    # small figure looking at the sea
    d.rect(595, 760, 22, 62, CLOUD, INK, 1.8, 0.6)
    d.ellipse(606, 748, 11, 12, SKIN, INK, 1.8, 0.4)
    d.path(f'M594 744 Q606 728 618 744 L612 752 L600 752Z', HAIR_DARK, INK, 1.6)
    d.rect(598, 820, 7, 22, SKIN, INK, 1.4, 0.3); d.rect(608, 820, 7, 22, SKIN, INK, 1.4, 0.3)
    d.bird(1500, 520, 0.9); d.bird(1560, 500, 0.7)
    save(d, 'bg-01-coast-tree')


def forest_up():
    d = Doc(W, H, seed=23, bg=SKY)
    for (x, y, w, h) in [(560, 260, 600, 300), (1350, 190, 520, 260), (1000, 520, 380, 180), (1750, 470, 300, 160)]:
        d.blob(x, y, w / 2, h / 2, '#e7e6ec', INK, 2.2, bumps=10, depth=0.25, irr=0.12)
    # converging trunks
    for (bx, tx, w, col) in [(120, 520, 120, TEAL_L), (420, 700, 70, '#d6e2dc'), (1800, 1350, 130, TEAL_L), (1500, 1220, 70, '#d6e2dc'), (980, 960, 50, '#e1d2c4')]:
        pts = [(bx - w / 2, H + 20), (tx - w / 5, -20), (tx + w / 5, -20), (bx + w / 2, H + 20)]
        d.poly(pts, col, INK, 2.2, 1.2, step=80)
        for k in range(5):
            t = d.r.uniform(0.2, 0.9)
            x = bx + (tx - bx) * (1 - t)
            d.line(x - 6, H * t, x - 2, H * t + 30, INK_SOFT, 1.4, 0.5)
    d.canopy(160, 160, 520, 360, n=18, palette=(GREEN_DD, GREEN_D, TEAL_D, GREEN))
    d.canopy(1780, 140, 520, 340, n=18, palette=(GREEN_DD, GREEN_D, TEAL_D, GREEN))
    d.canopy(240, 560, 380, 260, n=10, palette=(GREEN_D, GREEN, TEAL, GREEN_L))
    d.canopy(1700, 600, 400, 260, n=10, palette=(GREEN_D, GREEN, TEAL, GREEN_L))
    for x in range(-40, W + 80, 150):
        d.blob(x, 1050, 120, 70, GREEN if (x // 150) % 2 else GREEN_D, INK, 2.0, bumps=9)
    d.bird(980, 360, 1.3); d.bird(1060, 330, 1.0); d.bird(1130, 380, 1.1)
    save(d, 'bg-02-forest-canopy')


def water_net():
    d = Doc(W, H, seed=31, bg=WATER_L)
    for _ in range(9):
        d.blob(d.r.uniform(0, W), d.r.uniform(0, H), d.r.uniform(160, 320), d.r.uniform(100, 220), WATER, None, 0, bumps=8, depth=0.2, irr=0.3)
    d.warped_grid(-60, -60, W + 120, H + 120, 56, '#55788b', 1.1, amp=16, freq=0.004)
    # caustic web: jittered lattice, each node linked right and down with a soft light line
    step = 150
    nodes = {}
    for i in range(-1, W // step + 3):
        for k in range(-1, H // step + 3):
            nodes[(i, k)] = (i * step + d.r.uniform(-50, 50), k * step + d.r.uniform(-50, 50))
    for (i, k), (x, y) in nodes.items():
        for di, dk in ((1, 0), (0, 1)):
            if (i + di, k + dk) in nodes and d.r.random() < 0.85:
                x2, y2 = nodes[(i + di, k + dk)]
                mx, my = (x + x2) / 2 + d.j(30), (y + y2) / 2 + d.j(30)
                d.path(d.spline([(x, y), (mx, my), (x2, y2)]), 'none', '#f2f6f7', d.r.uniform(4, 9))
    save(d, 'bg-03-water-net')


def hills():
    d = Doc(W, H, seed=41, bg=SKY_L)
    for (x, y, w, h) in [(380, 180, 460, 120), (1300, 140, 560, 140), (1780, 300, 260, 70)]:
        d.cloud(x, y, w, h)
    layers = [(560, GREEN_L), (680, GREEN), (840, GREEN_D)]
    for k, (base, col) in enumerate(layers):
        pts = [(-20, H + 20), (-20, base + 40)]
        for x in range(0, W + 200, 240):
            pts.append((x, base + 60 * math.sin(x * 0.0022 + k * 1.7) + d.j(10)))
        pts.append((W + 20, H + 20))
        d.curve(pts, INK, 2.2, col, True, 1)
    d.dashes(0, 700, W, 300, 60, GREEN_DD, 1.3, (8, 20))
    # sheep and cows
    for _ in range(9):
        x, y = d.r.uniform(150, 1800), d.r.uniform(760, 1000)
        d.blob(x, y, 22, 14, CLOUD, INK, 1.6, bumps=7, depth=0.3)
        d.ellipse(x + 22, y - 2, 6, 7, INK_SOFT, INK, 1.2, 0.3, n=8)
    for _ in range(14):
        x, y = d.r.uniform(200, 1800), d.r.uniform(600, 700)
        d.ellipse(x, y, 6, 3.5, INK, None, 0, 0.3, n=8)
    # fence
    for x in range(1180, 1900, 60):
        d.line(x, 640 + (x - 1180) * 0.05, x + d.j(2), 664 + (x - 1180) * 0.05, INK, 1.6, 0.4)
    d.line(1180, 650, 1900, 686, INK, 1.4, 0.8)
    save(d, 'bg-04-rolling-hills')


def clouds():
    d = Doc(W, H, seed=53, bg=SKY)
    for (x, y, w, h) in [(300, 700, 720, 260), (980, 820, 900, 300), (1650, 690, 640, 240), (620, 300, 420, 140), (1450, 260, 520, 160)]:
        d.cloud(x, y, w, h)
        for k in range(3):
            d.blob(x - w * 0.22 + k * w * 0.22 + d.j(20), y - h * 0.28 + d.j(10), w * 0.17, h * 0.3, CLOUD, INK, 2.0, bumps=8, depth=0.3, irr=0.12)
        d.dashes(x - w * 0.3, y + h * 0.18, w * 0.6, h * 0.22, 10, INK_SOFT, 1.1, (30, 80))
    d.dashes(0, 0, W, 500, 30, '#9fb5c2', 1.2, (20, 60))
    d.bird(1120, 420, 1.1, WARM); d.bird(1190, 400, 0.8, WARM)
    save(d, 'bg-05-cloud-field')


def tiles():
    d = Doc(W, H, seed=61, bg=TEAL_L)
    cell, amp, freq, ph = 96, 8, 0.003, 0.6
    for i in range(-1, W // cell + 2):
        for k in range(-1, H // cell + 2):
            if d.r.random() < 0.14:
                d.warped_cell(i * cell - 40, k * cell - 40, cell, d.r.choice([OLIVE, '#b7c3b9', SAND, TEAL]), amp, freq, ph)
    d.warped_grid(-40, -40, W + 80, H + 80, cell, INK, 1.4, amp=amp, freq=freq, phase=ph)
    d.specks(0, 0, W, H, 400, INK_SOFT)
    save(d, 'bg-06-tile-floor')


for fn in (coast, forest_up, water_net, hills, clouds, tiles):
    fn()
print('ok')
