import math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from kit import *

OUT = os.path.join(os.path.dirname(__file__), '../../design/illustrations/src/scenarios')
os.makedirs(OUT, exist_ok=True)
W, H = 1200, 900


def save(d, name):
    open(os.path.join(OUT, name + '.svg'), 'w').write(d.svg())


def wall_tiles(d, y_floor, col=SKY_L, cell=72):
    d.rect(-5, -5, W + 10, y_floor + 5, col, None, 0, 0)
    d.warped_grid(-20, -20, W + 40, y_floor + 20, cell, '#9fb2bd', 1.1, amp=3, freq=0.004)


def window(d, x, y, w, h, scene='trees'):
    d.rect(x, y, w, h, SKY, INK, 2.4, 1)
    d.clip_begin(x, y, w, h)
    if scene == 'trees':
        d.canopy(x + w * 0.3, y + h * 0.78, w * 0.7, h * 0.5, n=8)
        d.canopy(x + w * 0.8, y + h * 0.82, w * 0.5, h * 0.4, n=6, palette=(TEAL_D, TEAL, GREEN_L))
    d.cloud(x + w * 0.6, y + h * 0.22, w * 0.4, h * 0.14, hatch=False, sw=1.6)
    d.clip_end()
    d.rect(x, y, w, h, 'none', INK, 2.6, 1)
    d.line(x + w / 2, y, x + w / 2, y + h, INK, 2.2, 0.8)
    d.rect(x - 14, y + h, w + 28, 16, SAND, INK, 2.2, 0.8)


def light_patch(d, pts):
    d.path(d.spline(pts, True), '#ffffff', None, 0, 'opacity="0.35"')


def desk(d, y, x0=-20, x1=W + 20, top=SAND, front=SAND_D, depth=None):
    depth = depth or (H - y + 20)
    d.poly([(x0, y), (x1, y), (x1, y + depth), (x0, y + depth)], top, INK, 2.4, 1.2, step=80)
    d.line(x0, y + 8, x1, y + 8, SAND_D, 3, 1)
    if y + depth < H:
        d.rect(x0, y + depth, x1 - x0, H - y - depth + 20, front, INK, 2.4, 1.2)


def holder(d, x, y, ang=-0.6, s=1.0):
    """The adjustable drawing-tool holder: olive sleeve with a pen through it."""
    c, si = math.cos(ang), math.sin(ang)
    def pt(u, v):
        return (x + u * c - v * si, y + u * si + v * c)
    d.poly([pt(-70 * s, -3 * s), pt(60 * s, -3 * s), pt(60 * s, 3 * s), pt(-70 * s, 3 * s)], GREY_D, INK, 1.6, 0.3)
    d.poly([pt(-90 * s, 0), pt(-70 * s, -3 * s), pt(-70 * s, 3 * s)], INK, INK, 1.4, 0.2)
    d.poly([pt(-40 * s, -15 * s), pt(30 * s, -15 * s), pt(30 * s, 15 * s), pt(-40 * s, 15 * s)], OLIVE, INK, 2.0, 0.6)
    for u in (-25, -10, 5, 20):
        a, b = pt(u * s, -15 * s), pt(u * s + 4, 15 * s)
        d.line(*a, *b, OLIVE_D, 1.4, 0.3)


# ---------------------------------------------------------------- S1
def drawing():
    d = Doc(W, H, seed=101, bg=SKY_L)
    wall_tiles(d, 560)
    window(d, 760, 110, 300, 330)
    light_patch(d, [(120, 150), (420, 120), (470, 420), (160, 460)])
    # pinned drawings on wall
    for (x, y, r, col) in [(140, 140, -0.05, GREEN_L), (300, 190, 0.06, TEAL_L)]:
        d.rect(x, y, 120, 150, PAPER, INK, 2, 1)
        d.canopy(x + 60, y + 80, 70, 70, n=4, palette=(GREEN_D, GREEN, col))
        d.add(f'<circle cx="{x + 60}" cy="{y + 10}" r="5" fill="{WARM}" stroke="{INK}" stroke-width="1.4"/>')
    hy = d.person_desk(600, 520, 1.25, hair='bob', hair_color=HAIR_SILVER, shirt=TEAL, look=0.6, mood='smile', peel=True,
                       hands_y=665, hands_spread=230)
    desk(d, 640)
    # paper with a leaf drawing
    d.poly([(470, 690), (830, 676), (850, 860), (480, 880)], PAPER, INK, 2.2, 1, step=60)
    d.curve([(560, 820), (640, 760), (720, 720)], GREEN_D, 3, wob=1)
    for k in range(5):
        t = k / 5
        x, y = 560 + 160 * t, 820 - 100 * t
        d.curve([(x, y), (x + 20, y - 34), (x + 44, y - 30)], GREEN_D, 2, wob=0.8)
        d.curve([(x, y), (x + 30, y + 6), (x + 46, y - 8)], GREEN_D, 2, wob=0.8)
    # hands over paper: redraw right hand holding holder
    # supplies at right: wrap roll, cup with pens
    d.ellipse(960, 700, 44, 30, BANDAGE, INK, 2.2, 0.6)
    d.ellipse(960, 700, 14, 9, BANDAGE_L, INK, 1.6, 0.3)
    d.rect(1040, 600, 70, 100, SLATE, INK, 2.2, 1)
    for k, col in enumerate([WARM, OLIVE, TEAL_D]):
        d.line(1055 + k * 18, 600, 1050 + k * 20, 545 + k * 6, col, 6, 0.5)
    d.specks(0, 0, W, 560, 120, '#9fb2bd')
    d.arms()
    holder(d, 735, 735, -0.9, 1.0)
    save(d, 'sc-01-drawing-with-holder')


# ---------------------------------------------------------------- S2
def care():
    d = Doc(W, H, seed=202, bg=SKY_L)
    wall_tiles(d, 600, '#dfe8e6')
    window(d, 90, 90, 260, 300)
    light_patch(d, [(380, 120), (640, 110), (700, 470), (420, 500)])
    # shelf with labelled boxes
    d.rect(820, 170, 330, 16, SAND, INK, 2.2, 0.8)
    for k, col in enumerate([TEAL_L, CLOUD, GREEN_L, SAND]):
        d.rect(835 + k * 78, 100, 64, 70, col, INK, 2, 0.8)
        d.rect(847 + k * 78, 120, 40, 16, PAPER, INK, 1.4, 0.4)
    # carer (left, larger) and child (right)
    d.person_desk(430, 470, 1.35, hair='tied', hair_color=HAIR_BROWN, shirt=SLATE, look=0.8, mood='smile', peel=False,
                  hands_y=680, hands_spread=200, wrap_arms=False, wrap_hands=False)
    d.person_desk(820, 560, 1.0, hair='short', hair_color=HAIR_SILVER, shirt=OLIVE, look=-0.6, mood='calm', peel=True,
                  hands_y=680, hands_spread=150, neck_wrap=True)
    desk(d, 655)
    # tray of supplies
    d.poly([(300, 700), (690, 690), (720, 810), (280, 822)], '#c9d6d9', INK, 2.4, 1, step=60)
    for k in range(3):
        d.ellipse(360 + k * 80, 750, 30, 22, BANDAGE, INK, 2, 0.5)
        d.ellipse(360 + k * 80, 750, 9, 7, BANDAGE_L, INK, 1.4, 0.2)
    d.rect(590, 715, 90, 60, PAPER, INK, 2, 0.6)
    d.line(600, 735, 665, 735, INK_SOFT, 1.4, 0.3); d.line(600, 752, 650, 752, INK_SOFT, 1.4, 0.3)
    # bandage being unrolled from carer's hand to child's arm
    rib = [(565, 692), (640, 660), (700, 668), (745, 690)]
    d.curve(rib, INK, 16, wob=0)
    d.curve(rib, BANDAGE, 12, wob=0)
    # child's forearm laid on a cushion with a peel patch
    d.blob(910, 760, 120, 40, TEAL_L, INK, 2.2, bumps=8, depth=0.15, flat_bottom=True)
    d.arm_segment((840, 730), (1010, 725), 30, SKIN)
    d.peel(900, 726, 11); d.peel(950, 730, 8)
    d.arm_segment((990, 728), (1040, 727), 30, BANDAGE, wrap=True)
    # clock: morning
    d.ellipse(1080, 300, 44, 44, PAPER, INK, 2.2, 0.6)
    d.line(1080, 300, 1080, 272, INK, 2.2, 0.3); d.line(1080, 300, 1100, 312, INK, 2.2, 0.3)
    d.arms()
    save(d, 'sc-02-morning-care-routine')


# ---------------------------------------------------------------- S3
def maker():
    d = Doc(W, H, seed=303, bg='#e3e9e4')
    wall_tiles(d, 590, '#e3e9e4', 90)
    # pegboard
    d.rect(80, 90, 420, 300, SAND, INK, 2.4, 1)
    d.specks(100, 110, 380, 260, 140, INK_SOFT, (1.4, 2.2))
    for (x, y, l) in [(150, 140, 120), (240, 140, 90), (330, 150, 140), (420, 140, 100)]:
        d.line(x, y, x + d.j(10), y + l, INK, 5, 0.6)
    # shelf with filament spools
    d.rect(700, 140, 420, 16, SAND_D, INK, 2.2, 0.8)
    for k, col in enumerate([OLIVE, TEAL, CLOUD, WARM, SLATE]):
        d.ellipse(740 + k * 82, 106, 34, 34, col, INK, 2.2, 0.6)
        d.ellipse(740 + k * 82, 106, 12, 12, PAPER, INK, 1.6, 0.3)
    d.person_desk(420, 520, 1.2, hair='short', hair_color=HAIR_DARK, shirt=GREEN_D, look=1, mood='smile', peel=False,
                  hands_y=665, hands_spread=210, wrap_arms=False, wrap_hands=False)
    desk(d, 640)
    # 3D printer
    d.rect(640, 330, 380, 330, '#d9dfe1', INK, 2.6, 1)
    d.rect(670, 360, 320, 270, '#eef1f1', INK, 2.2, 1)
    d.rect(690, 400, 280, 14, GREY_D, INK, 2, 0.5)
    d.poly([(805, 414), (845, 414), (835, 450), (815, 450)], SLATE, INK, 2, 0.5)
    d.rect(700, 590, 260, 22, GREY_D, INK, 2, 0.5)
    # printed holder on the bed
    d.poly([(780, 590), (880, 590), (870, 548), (790, 548)], OLIVE, INK, 2, 0.6)
    for u in (800, 825, 850):
        d.line(u, 552, u + 2, 588, OLIVE_D, 1.4, 0.3)
    d.curve([(830, 450), (832, 500), (830, 546)], WARM, 1.6, wob=0.3)
    # screen
    d.rect(880, 610, 110, 40, SLATE, INK, 2, 0.5)
    d.line(892, 630, 960, 630, '#bcd2cf', 2, 0.3)
    # sketch + caliper on desk
    d.poly([(140, 700), (420, 690), (430, 840), (150, 850)], PAPER, INK, 2.2, 1, step=60)
    d.rect(200, 740, 150, 50, 'none', INK_SOFT, 1.6, 1)
    d.ellipse(275, 765, 18, 18, 'none', INK_SOFT, 1.6, 0.6)
    d.line(220, 810, 330, 810, INK_SOFT, 1.4, 0.4)
    d.ellipse(1080, 760, 40, 26, BANDAGE, INK, 2, 0.6)
    d.arms()
    save(d, 'sc-03-maker-prints-prototype')


# ---------------------------------------------------------------- S4
def codesign():
    d = Doc(W, H, seed=404, bg=SKY_L)
    wall_tiles(d, 560, SKY_L, 80)
    # sticky notes
    for k in range(9):
        x, y = 120 + (k % 3) * 95 + d.j(8), 100 + (k // 3) * 90 + d.j(8)
        d.rect(x, y, 78, 72, [OLIVE, TEAL_L, CLOUD, SAND][k % 4], INK, 1.8, 0.8)
        d.line(x + 12, y + 26, x + 60, y + 26, INK_SOFT, 1.3, 0.3); d.line(x + 12, y + 42, x + 48, y + 42, INK_SOFT, 1.3, 0.3)
    # strings linking notes
    d.curve([(200, 140), (300, 250), (390, 330)], WARM, 2, wob=2)
    d.person_desk(520, 520, 1.15, hair='bob', hair_color=HAIR_SILVER, shirt=TEAL, look=0.5, mood='calm', peel=True,
                  hands_y=668, hands_spread=170)
    d.person_desk(820, 520, 1.15, hair='short', hair_color=HAIR_BROWN, shirt=GREEN_D, look=-0.6, mood='smile', peel=False,
                  hands_y=668, hands_spread=170, wrap_arms=False, wrap_hands=False)
    desk(d, 645)
    # concept sketches on table
    for (x, y, r) in [(420, 700, -0.05), (660, 690, 0.04)]:
        d.poly([(x, y), (x + 200, y - 6), (x + 210, y + 140), (x + 6, y + 146)], PAPER, INK, 2, 1, step=60)
    holder(d, 520, 760, -0.3, 0.8)
    d.ellipse(760, 760, 50, 24, 'none', INK_SOFT, 1.6, 1)
    d.line(720, 800, 810, 800, INK_SOFT, 1.4, 0.4)
    # laptop with a remote member (OT adviser)
    d.poly([(930, 690), (1140, 690), (1160, 720), (910, 720)], GREY_D, INK, 2.2, 0.6)
    d.rect(950, 560, 170, 130, SLATE, INK, 2.4, 0.8)
    d.rect(962, 572, 146, 106, TEAL_L, INK, 1.6, 0.5)
    d.ellipse(1035, 615, 22, 24, SKIN, INK, 1.8, 0.5)
    d.path('M1012 604 Q1035 580 1058 604 L1052 596 L1018 596Z', HAIR_DARK, INK, 1.6)
    d.rect(1010, 640, 50, 38, CLOUD, INK, 1.6, 0.4)
    d.arms()
    save(d, 'sc-04-co-design-session')


# ---------------------------------------------------------------- S5
def classroom():
    d = Doc(W, H, seed=505, bg='#e6ebe4')
    wall_tiles(d, 600, '#e6ebe4', 84)
    d.rect(150, 90, 700, 300, TEAL_D, INK, 2.6, 1)
    d.rect(150, 390, 700, 18, SAND_D, INK, 2.2, 0.6)
    for (x, y) in [(230, 160), (420, 150), (610, 180)]:
        d.curve([(x, y), (x + 40, y + 30), (x + 90, y + 10), (x + 130, y + 40)], '#e8efe9', 2.4, wob=2)
    d.line(240, 300, 520, 300, '#e8efe9', 2.2, 2); d.line(240, 336, 440, 336, '#e8efe9', 2.2, 2)
    window(d, 930, 110, 210, 280)
    # classmates in the back (smaller)
    for (x, hc, sh) in [(260, HAIR_DARK, SAND_D), (1000, HAIR_BROWN, TEAL)]:
        d.person_desk(x, 520, 0.7, hair='short', hair_color=hc, shirt=sh, look=0.3, mood='smile', peel=False,
                      hands_y=595, hands_spread=110, wrap_arms=False, wrap_hands=False)
    d.rect(-10, 580, W + 20, 40, SAND_D, INK, 2.2, 1)
    d.arms()
    d.rect(-10, 620, W + 20, 300, '#d9ddd2', INK, 2.2, 1)
    d.person_desk(620, 600, 1.3, hair='tied', hair_color=HAIR_SILVER, shirt=SLATE, look=0, mood='smile', peel=True,
                  hands_y=755, hands_spread=200, neck_wrap=False)
    desk(d, 735, 260, 980, SAND, SAND_D)
    # notebook + cushioned pencil
    d.poly([(480, 770), (760, 762), (770, 880), (486, 888)], PAPER, INK, 2.2, 1, step=60)
    for k in range(4):
        d.line(510, 795 + k * 22, 740, 792 + k * 22, '#b9c9d2', 1.3, 0.4)
    # soft cushion on chair edge
    d.blob(360, 800, 60, 30, OLIVE, INK, 2, bumps=8, depth=0.12, flat_bottom=True)
    d.arms()
    holder(d, 690, 800, -1.0, 0.85)
    save(d, 'sc-05-settling-into-class')


# ---------------------------------------------------------------- S6
def showcase():
    d = Doc(W, H, seed=606, bg='#eef0ec')
    d.rect(-5, 620, W + 10, 290, '#d7dcd6', INK, 2.4, 1)
    d.warped_grid(-20, 620, W + 40, 300, 70, '#aab5ad', 1.1, amp=2, freq=0.004)
    # framed artworks
    frames = [(90, 120, 260, 320, 'coast'), (400, 90, 330, 250, 'forest'), (780, 140, 220, 280, 'cloud'), (420, 380, 180, 150, 'leaf'), (1040, 170, 120, 160, 'leaf')]
    for (x, y, w, h, kind) in frames:
        d.rect(x - 12, y - 12, w + 24, h + 24, SAND, INK, 2.4, 0.8)
        d.rect(x, y, w, h, SKY, INK, 2, 0.8)
        if kind == 'coast':
            d.rect(x, y + h * 0.55, w, h * 0.45, WATER, INK, 1.6, 0.6)
            d.canopy(x + w * 0.35, y + h * 0.35, w * 0.6, h * 0.3, n=6)
        elif kind == 'forest':
            for k in range(5):
                d.canopy(x + 30 + k * w / 5, y + h * 0.6, 70, 120, n=4, palette=(GREEN_DD, GREEN_D, TEAL))
        elif kind == 'cloud':
            d.cloud(x + w / 2, y + h * 0.4, w * 0.7, h * 0.25, hatch=False, sw=1.6)
            d.rect(x, y + h * 0.75, w, h * 0.25, GREEN, INK, 1.6, 0.5)
        else:
            d.rect(x, y, w, h, PAPER, INK, 2, 0.6)
            d.curve([(x + w * 0.2, y + h * 0.8), (x + w * 0.5, y + h * 0.45), (x + w * 0.8, y + h * 0.2)], GREEN_D, 2.4, wob=1)
        d.rect(x + w / 2 - 30, y + h + 22, 60, 16, PAPER, INK, 1.4, 0.4)
    # visitors seen from behind
    d.person_back(330, 560, 1.15, hair='bob', hair_color=HAIR_SILVER, shirt=TEAL, height=300, neck_wrap=True)
    d.person_back(620, 580, 0.95, hair='short', hair_color=HAIR_DARK, shirt=OLIVE, height=280)
    # wheelchair user
    d.ellipse(910, 800, 80, 80, 'none', INK, 3, 1)
    d.ellipse(910, 800, 70, 70, 'none', GREY_D, 2, 1)
    d.person_back(905, 600, 0.95, hair='tied', hair_color=HAIR_BROWN, shirt=SLATE, height=200, seated=True)
    d.rect(840, 690, 140, 30, GREY_D, INK, 2.2, 0.6)
    d.ellipse(1010, 860, 16, 16, GREY, INK, 2, 0.4)
    # plant
    d.rect(1080, 760, 70, 80, SAND_D, INK, 2.2, 0.8)
    d.canopy(1115, 690, 120, 140, n=7, palette=(GREEN_DD, GREEN_D, GREEN))
    save(d, 'sc-06-community-showcase')


for fn in (drawing, care, maker, codesign, classroom, showcase):
    fn()
print('ok')
