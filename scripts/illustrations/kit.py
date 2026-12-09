"""Drawing kit for the EB Community illustration library.

Style: hand-drawn ink outlines with slight wobble, flat low-saturation
blue / green / grey fills, a fine paper grain. Every asset is generated
as SVG (editable) and rendered to PNG by render.cjs.
"""
import math
import random

# ---------- palette (low saturation blue-green-grey) ----------
INK = '#2d3b44'
INK_SOFT = '#5d6b72'
PAPER = '#f3f2ec'
SKY = '#cddbe3'
SKY_L = '#e2eaee'
CLOUD = '#f5f6f3'
CLOUD_SH = '#dfe4e6'
WATER = '#8fb0c0'
WATER_D = '#6f92a4'
WATER_L = '#b9cfd9'
TEAL = '#86aaa3'
TEAL_D = '#5e8580'
TEAL_L = '#c3d6cf'
GREEN = '#9fb78f'
GREEN_D = '#6c8c6c'
GREEN_DD = '#4b6d55'
GREEN_L = '#c5d4b3'
OLIVE = '#a0aa63'
OLIVE_D = '#7d8848'
SAND = '#e8e2d1'
SAND_D = '#d5cbb1'
GREY = '#cfd5d7'
GREY_D = '#a3adb1'
BARK = '#b8a58f'
SKIN = '#f0dccc'
SKIN_D = '#dcc0aa'
PEEL = '#faf1ea'
PEEL_EDGE = '#e3b5a6'
BANDAGE = '#f8f6ef'
BANDAGE_L = '#e2dfd4'
WARM = '#cf8a6e'
SLATE = '#4f6a7d'
HAIR_SILVER = '#bcc5c8'
HAIR_DARK = '#4a5961'
HAIR_BROWN = '#7f6b5a'


class Doc:
    def __init__(self, w, h, seed=1, bg=None):
        self.w, self.h = w, h
        self.r = random.Random(seed)
        self.parts = []
        self.pending_arms = []
        if bg:
            self.rect(0, 0, w, h, bg, stroke=None, wob=0)

    # ---------- low-level ----------
    def add(self, s):
        self.parts.append(s)

    def j(self, a):
        return self.r.uniform(-a, a)

    def path(self, d, fill='none', stroke=INK, sw=2.2, extra=''):
        st = f' stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"' if stroke else ''
        self.add(f'<path d="{d}" fill="{fill}"{st} {extra}/>')

    # Catmull-Rom spline through points -> cubic bezier path
    @staticmethod
    def spline(pts, closed=False):
        if len(pts) < 2:
            return ''
        p = pts[:]
        if closed:
            p = [pts[-1]] + pts + [pts[0], pts[1]]
        else:
            p = [pts[0]] + pts + [pts[-1]]
        d = f'M{p[1][0]:.1f} {p[1][1]:.1f}'
        for i in range(1, len(p) - 2):
            p0, p1, p2, p3 = p[i - 1], p[i], p[i + 1], p[i + 2]
            c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
            c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
            d += f' C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}'
        if closed:
            d += 'Z'
        return d

    def jitter(self, pts, a):
        return [(x + self.j(a), y + self.j(a)) for x, y in pts]

    def densify(self, pts, step=40, closed=False):
        out = []
        seq = pts + ([pts[0]] if closed else [])
        for (x1, y1), (x2, y2) in zip(seq, seq[1:]):
            n = max(1, int(math.hypot(x2 - x1, y2 - y1) / step))
            for k in range(n):
                t = k / n
                out.append((x1 + (x2 - x1) * t, y1 + (y2 - y1) * t))
        if not closed:
            out.append(seq[-1])
        return out

    # ---------- shapes ----------
    def poly(self, pts, fill, stroke=INK, sw=2.2, wob=1.6, closed=True, step=40):
        """Wobbly polygon/polyline with straight-ish edges."""
        pts = self.densify(pts, step, closed)
        pts = self.jitter(pts, wob)
        d = 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + ('Z' if closed else '')
        if wob > 0:
            d = self.spline_lines(pts, closed)
        self.path(d, fill if closed else 'none', stroke, sw)

    def spline_lines(self, pts, closed):
        # keep corners fairly crisp: short tension curves
        return self.spline(pts, closed)

    def rect(self, x, y, w, h, fill, stroke=INK, sw=2.2, wob=1.4, rx=0):
        if wob == 0 and rx:
            st = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ''
            self.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"{st}/>')
            return
        if wob == 0:
            st = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ''
            self.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"{st}/>')
            return
        self.poly([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], fill, stroke, sw, wob)

    def line(self, x1, y1, x2, y2, stroke=INK, sw=2.2, wob=1.2):
        pts = self.jitter(self.densify([(x1, y1), (x2, y2)], 50), wob)
        pts[0], pts[-1] = (x1, y1), (x2, y2)
        self.path(self.spline(pts), 'none', stroke, sw)

    def curve(self, pts, stroke=INK, sw=2.2, fill='none', closed=False, wob=1.0):
        self.path(self.spline(self.jitter(pts, wob), closed), fill, stroke, sw)

    def ellipse(self, cx, cy, rx, ry, fill, stroke=INK, sw=2.2, wob=1.0, n=18, rot=0):
        pts = []
        for k in range(n):
            a = 2 * math.pi * k / n
            x, y = rx * math.cos(a), ry * math.sin(a)
            c, s = math.cos(rot), math.sin(rot)
            pts.append((cx + x * c - y * s, cy + x * s + y * c))
        self.path(self.spline(self.jitter(pts, wob), True), fill, stroke, sw)

    def blob(self, cx, cy, rx, ry, fill, stroke=INK, sw=2.2, bumps=9, depth=0.18, irr=0.15, flat_bottom=False):
        """Scalloped outline: foliage, clouds, bushes."""
        n = bumps
        base = []
        for k in range(n):
            a = 2 * math.pi * k / n + self.r.uniform(-0.12, 0.12)
            f = 1 + self.r.uniform(-irr, irr)
            x, y = cx + rx * f * math.cos(a), cy + ry * f * math.sin(a)
            if flat_bottom and y > cy:
                y = cy + ry * 0.35 + self.j(3)
            base.append((x, y))
        d = f'M{base[0][0]:.1f} {base[0][1]:.1f}'
        for k in range(n):
            x1, y1 = base[k]
            x2, y2 = base[(k + 1) % n]
            mx, my = (x1 + x2) / 2, (y1 + y2) / 2
            # push control point outward from centre
            vx, vy = mx - cx, my - cy
            L = math.hypot(vx, vy) or 1
            seg = math.hypot(x2 - x1, y2 - y1)
            out = seg * (depth + self.r.uniform(0, depth))
            qx, qy = mx + vx / L * out, my + vy / L * out
            if flat_bottom and my > cy + ry * 0.2:
                qx, qy = mx, my + self.j(2)
            d += f' Q{qx:.1f} {qy:.1f} {x2:.1f} {y2:.1f}'
        self.path(d + 'Z', fill, stroke, sw)

    def cloud(self, cx, cy, w, h, fill=CLOUD, shade=CLOUD_SH, hatch=True, sw=2.0):
        self.blob(cx, cy, w / 2, h / 2, fill, INK, sw, bumps=11, depth=0.28, irr=0.1, flat_bottom=True)
        if hatch:
            y0 = cy + h * 0.12
            for k in range(4):
                yy = y0 + k * 7
                x1 = cx - w * (0.28 - k * 0.04) + self.j(8)
                x2 = cx + w * (0.22 - k * 0.03) + self.j(8)
                self.line(x1, yy, x2, yy, INK_SOFT, 1.2, 0.6)

    def dashes(self, x, y, w, h, n, stroke=INK_SOFT, sw=1.4, length=(10, 26), vertical=False):
        for _ in range(n):
            px, py = x + self.r.uniform(0, w), y + self.r.uniform(0, h)
            L = self.r.uniform(*length)
            if vertical:
                self.line(px, py, px + self.j(2), py + L, stroke, sw, 0.4)
            else:
                self.line(px, py, px + L, py + self.j(1.5), stroke, sw, 0.4)

    def specks(self, x, y, w, h, n, color=INK_SOFT, r=(0.8, 1.8)):
        for _ in range(n):
            self.add(f'<circle cx="{x + self.r.uniform(0, w):.1f}" cy="{y + self.r.uniform(0, h):.1f}" r="{self.r.uniform(*r):.1f}" fill="{color}"/>')

    def bird(self, x, y, s=1.0, color=WARM):
        d = (f'M{x - 18 * s:.1f} {y - 4 * s:.1f} Q{x - 8 * s:.1f} {y - 12 * s:.1f} {x:.1f} {y:.1f} '
             f'Q{x + 8 * s:.1f} {y - 14 * s:.1f} {x + 20 * s:.1f} {y - 8 * s:.1f} '
             f'Q{x + 6 * s:.1f} {y - 2 * s:.1f} {x:.1f} {y + 6 * s:.1f} Q{x - 6 * s:.1f} {y - 1 * s:.1f} {x - 18 * s:.1f} {y - 4 * s:.1f}Z')
        self.path(d, color, INK, 1.6)

    # ---------- composite: tree canopy cluster ----------
    def canopy(self, cx, cy, w, h, n=14, palette=(GREEN_DD, GREEN_D, GREEN, GREEN_L), sw=2.0):
        items = []
        for _ in range(n):
            x = cx + self.r.uniform(-w / 2, w / 2)
            y = cy + self.r.uniform(-h / 2, h / 2)
            items.append((y, x))
        items.sort()
        for k, (y, x) in enumerate(items):
            col = palette[min(len(palette) - 1, int((1 - (y - (cy - h / 2)) / h) * len(palette) * 0.9 + self.r.uniform(0, 1.2)))]
            bx, by = self.r.uniform(w * 0.12, w * 0.22), self.r.uniform(h * 0.14, h * 0.26)
            self.blob(x, y, bx, by, col, INK, sw, bumps=self.r.randint(7, 11), depth=0.22, irr=0.18)
            for _ in range(self.r.randint(1, 3)):
                px, py = x + self.r.uniform(-bx * 0.5, bx * 0.5), y + self.r.uniform(-by * 0.2, by * 0.5)
                self.curve([(px - 9, py), (px - 3, py + 5), (px + 3, py + 1), (px + 9, py + 6)], INK, 1.3, wob=0.6)

    # ---------- grid: warped tiles ----------
    def warped_grid(self, x, y, w, h, cell, stroke=INK_SOFT, sw=1.3, amp=6, freq=0.006, phase=0.0):
        def warp(px, py):
            return (px + amp * math.sin(py * freq * 1.3 + phase),
                    py + amp * math.sin(px * freq + phase * 1.7))
        cols, rows = int(w / cell) + 2, int(h / cell) + 2
        for i in range(cols):
            px = x + i * cell
            pts = [warp(px, y + t * h / 24) for t in range(25)]
            self.path(self.spline(self.jitter(pts, 0.6)), 'none', stroke, sw)
        for k in range(rows):
            py = y + k * cell
            pts = [warp(x + t * w / 30, py) for t in range(31)]
            self.path(self.spline(self.jitter(pts, 0.6)), 'none', stroke, sw)

    def warp_fn(self, amp=6, freq=0.006, phase=0.0):
        return lambda px, py: (px + amp * math.sin(py * freq * 1.3 + phase), py + amp * math.sin(px * freq + phase * 1.7))

    def warped_cell(self, x, y, cell, fill, amp, freq, phase):
        wf = self.warp_fn(amp, freq, phase)
        pts = [wf(x + t * cell / 4, y) for t in range(5)] + [wf(x + cell, y + t * cell / 4) for t in range(1, 5)] + \
              [wf(x + cell - t * cell / 4, y + cell) for t in range(1, 5)] + [wf(x, y + cell - t * cell / 4) for t in range(1, 4)]
        self.path('M' + ' L'.join(f'{a:.1f} {b:.1f}' for a, b in pts) + 'Z', fill, None)

    # ---------- people ----------
    def face(self, cx, cy, s, look=0, mood='calm', peel=False, blush=True):
        ex = 14 * s
        for side in (-1, 1):
            x = cx + side * ex + look * 4 * s
            self.ellipse(x, cy, 7.5 * s, 8.5 * s, '#ffffff', INK, 1.6, 0.3, n=12)
            self.add(f'<circle cx="{x + look * 2.2 * s:.1f}" cy="{cy + 0.8 * s:.1f}" r="{2.0 * s:.1f}" fill="{INK}"/>')
        if blush:
            for side in (-1, 1):
                self.ellipse(cx + side * 22 * s, cy + 12 * s, 6 * s, 3.2 * s, '#e9b9a9', None, 0, 0.3, n=10)
        if mood == 'smile':
            self.curve([(cx - 5 * s, cy + 17 * s), (cx, cy + 20 * s), (cx + 5 * s, cy + 17 * s)], INK, 1.6, wob=0.2)
        else:
            self.line(cx - 3 * s, cy + 18 * s, cx + 3 * s, cy + 18 * s, INK, 1.6, 0.2)
        if peel:
            self.peel(cx - 24 * s, cy + 6 * s, 9 * s)

    def peel(self, x, y, r):
        """Stylised fragile-skin patch: a pale irregular patch with a soft edge line, like a lifted layer."""
        pts = []
        n = 8
        for k in range(n):
            a = 2 * math.pi * k / n
            rr = r * self.r.uniform(0.7, 1.25)
            pts.append((x + rr * math.cos(a), y + rr * 0.75 * math.sin(a)))
        self.path(self.spline(pts, True), PEEL, PEEL_EDGE, 1.3)
        self.line(x - r * 0.4, y - r * 0.1, x + r * 0.3, y + r * 0.15, PEEL_EDGE, 1.0, 0.3)

    def hair(self, cx, top, s, style, color):
        w = 46 * s
        if style == 'bob':
            pts = [(cx - w, top + 46 * s), (cx - w - 4 * s, top + 10 * s), (cx - w * 0.5, top - 12 * s), (cx, top - 16 * s),
                   (cx + w * 0.5, top - 12 * s), (cx + w + 4 * s, top + 10 * s), (cx + w, top + 46 * s)]
            fringe = [(cx + w, top + 46 * s), (cx + w * 0.85, top + 18 * s), (cx + w * 0.55, top + 30 * s), (cx + w * 0.35, top + 14 * s),
                      (cx + w * 0.05, top + 28 * s), (cx - w * 0.25, top + 12 * s), (cx - w * 0.5, top + 26 * s), (cx - w * 0.8, top + 16 * s), (cx - w, top + 46 * s)]
            d = self.spline(self.jitter(pts, 1.5)) + ' L' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in self.jitter(fringe, 1.5)[1:]) + 'Z'
            self.path(d, color, INK, 2.0)
        elif style == 'short':
            pts = [(cx - w * 0.95, top + 26 * s), (cx - w * 0.8, top - 4 * s), (cx - w * 0.2, top - 16 * s), (cx + w * 0.5, top - 12 * s),
                   (cx + w * 0.98, top + 10 * s), (cx + w * 0.9, top + 30 * s)]
            spikes = [(cx + w * 0.9, top + 30 * s), (cx + w * 0.6, top + 12 * s), (cx + w * 0.3, top + 22 * s), (cx, top + 10 * s),
                      (cx - w * 0.35, top + 20 * s), (cx - w * 0.65, top + 8 * s), (cx - w * 0.95, top + 26 * s)]
            d = self.spline(self.jitter(pts, 1.5)) + ' L' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in self.jitter(spikes, 1.2)[1:]) + 'Z'
            self.path(d, color, INK, 2.0)
        elif style == 'tied':
            self.hair(cx, top, s, 'short', color)
            self.blob(cx + w * 0.9, top + 2 * s, 14 * s, 12 * s, color, INK, 2.0, bumps=6, depth=0.15)

    def person_desk(self, cx, shoulder_y, s=1.0, hair='bob', hair_color=HAIR_SILVER, shirt=TEAL, look=0,
                    mood='calm', peel=True, hands_y=None, hands_spread=70, wrap_arms=True, wrap_hands=True, neck_wrap=False, peel_arm=False):
        """Seated figure seen from the front, forearms resting forward on a desk at hands_y."""
        hands_y = hands_y or shoulder_y + 120 * s
        # torso
        tw = 74 * s
        torso = [(cx - tw, shoulder_y + 14 * s), (cx - tw * 0.95, shoulder_y - 2 * s), (cx, shoulder_y - 8 * s),
                 (cx + tw * 0.95, shoulder_y - 2 * s), (cx + tw, shoulder_y + 14 * s), (cx + tw * 1.02, hands_y + 30 * s),
                 (cx - tw * 1.02, hands_y + 30 * s)]
        self.path(self.spline(self.jitter(torso[:5], 1.0)) + ' L' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in torso[5:]) + 'Z', shirt, INK, 2.2)
        # collar
        self.curve([(cx - 20 * s, shoulder_y - 6 * s), (cx, shoulder_y + 10 * s), (cx + 20 * s, shoulder_y - 6 * s)], INK, 1.8, wob=0.5)
        # neck + head
        self.rect(cx - 13 * s, shoulder_y - 30 * s, 26 * s, 26 * s, SKIN, INK, 2.0, 0.6)
        if neck_wrap:
            self.rect(cx - 15 * s, shoulder_y - 20 * s, 30 * s, 12 * s, BANDAGE, INK, 1.6, 0.6)
        hy = shoulder_y - 78 * s
        self.ellipse(cx, hy, 44 * s, 50 * s, SKIN, INK, 2.2, 0.8)
        self.hair(cx, hy - 50 * s, s, hair, hair_color)
        self.face(cx, hy + 4 * s, s, look, mood, peel)
        self._arms = dict(cx=cx, shoulder_y=shoulder_y, s=s, tw=tw, shirt=shirt, hands_y=hands_y,
                          hands_spread=hands_spread, wrap_arms=wrap_arms, wrap_hands=wrap_hands, peel_arm=peel_arm)
        self.pending_arms.append(self._arms)
        return hy

    def arms(self):
        """Draw the forearms of every seated figure on top of the desk (call after the desk)."""
        for a in self.pending_arms:
            cx, sy, s, tw = a['cx'], a['shoulder_y'], a['s'], a['tw']
            hy = a['hands_y']
            for side in (-1, 1):
                sx = cx + side * tw * 0.9
                ex = cx + side * (tw + 6 * s)
                hx = cx + side * a['hands_spread'] * s * 0.5
                elbow = (ex, hy - 30 * s)
                hy = a['hands_y'] + 50 * s
                self.arm_segment((sx, sy + 8 * s), elbow, 24 * s, a['shirt'])
                fill = BANDAGE if a['wrap_arms'] else SKIN
                self.arm_segment(elbow, (hx, hy), 21 * s, fill, wrap=a['wrap_arms'])
                self.ellipse(elbow[0], elbow[1], 12 * s, 11 * s, a['shirt'], INK, 1.8, 0.4, n=10)
                if not a['wrap_arms'] and side == -1:
                    self.peel(elbow[0] + (hx - elbow[0]) * 0.5, elbow[1] + (hy - elbow[1]) * 0.5, 7 * s) if a.get('peel_arm') else None
                if a['wrap_hands']:
                    self.ellipse(hx, hy + 8 * s, 20 * s, 15 * s, BANDAGE, INK, 2.0, 0.6)
                    self.curve([(hx - 14 * s, hy + 2 * s), (hx + 2 * s, hy + 10 * s), (hx + 14 * s, hy + 6 * s)], BANDAGE_L, 1.6, wob=0.3)
                    self.curve([(hx - 14 * s, hy + 12 * s), (hx, hy + 18 * s), (hx + 14 * s, hy + 14 * s)], BANDAGE_L, 1.6, wob=0.3)
                else:
                    self.ellipse(hx, hy + 8 * s, 18 * s, 13 * s, SKIN, INK, 2.0, 0.6)
                    self.line(hx - 6 * s, hy + 2 * s, hx - 4 * s, hy + 12 * s, SKIN_D, 1.3, 0.2)
        self.pending_arms = []

    def clip_begin(self, x, y, w, h):
        self.nclip = getattr(self, 'nclip', 0) + 1
        self.add(f'<clipPath id="c{self.nclip}"><rect x="{x}" y="{y}" width="{w}" height="{h}"/></clipPath><g clip-path="url(#c{self.nclip})">')

    def clip_end(self):
        self.add('</g>')

    def arm_segment(self, a, b, width, fill, wrap=False):
        (x1, y1), (x2, y2) = a, b
        L = math.hypot(x2 - x1, y2 - y1) or 1
        nx, ny = -(y2 - y1) / L * width / 2, (x2 - x1) / L * width / 2
        pts = [(x1 + nx, y1 + ny), (x2 + nx, y2 + ny), (x2 - nx, y2 - ny), (x1 - nx, y1 - ny)]
        self.poly(pts, fill, INK, 2.0, 0.8, step=30)
        if wrap:
            n = int(L / (width * 0.75))
            for k in range(1, n):
                t = k / n
                px, py = x1 + (x2 - x1) * t, y1 + (y2 - y1) * t
                self.line(px + nx * 0.9, py + ny * 0.9 - width * 0.12, px - nx * 0.9, py - ny * 0.9 + width * 0.12, BANDAGE_L, 1.5, 0.3)

    def person_back(self, cx, shoulder_y, s=1.0, hair='bob', hair_color=HAIR_DARK, shirt=SLATE, height=260, neck_wrap=False, seated=False):
        """Standing figure seen from behind (for galleries / views)."""
        tw = 60 * s
        body = [(cx - tw, shoulder_y + 10 * s), (cx - tw * 0.9, shoulder_y - 4 * s), (cx, shoulder_y - 10 * s),
                (cx + tw * 0.9, shoulder_y - 4 * s), (cx + tw, shoulder_y + 10 * s), (cx + tw * 0.9, shoulder_y + height * 0.55 * s),
                (cx - tw * 0.9, shoulder_y + height * 0.55 * s)]
        self.path(self.spline(self.jitter(body[:5], 1)) + ' L' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in body[5:]) + 'Z', shirt, INK, 2.2)
        # legs
        for side in ((-1, 1) if not seated else ()):
            lx = cx + side * 24 * s
            self.rect(lx - 18 * s, shoulder_y + height * 0.55 * s, 36 * s, height * 0.42 * s, GREY_D, INK, 2.0, 0.8)
            self.ellipse(lx + side * 4 * s, shoulder_y + height * 0.98 * s, 24 * s, 10 * s, CLOUD, INK, 2.0, 0.5)
        # arms
        for side in (-1, 1):
            self.arm_segment((cx + side * tw * 0.95, shoulder_y + 6 * s), (cx + side * (tw + 6 * s), shoulder_y + height * 0.45 * s), 20 * s, shirt)
            self.arm_segment((cx + side * (tw + 6 * s), shoulder_y + height * 0.45 * s), (cx + side * (tw + 2 * s), shoulder_y + height * 0.58 * s), 17 * s, BANDAGE, wrap=True)
        hy = shoulder_y - 62 * s
        self.rect(cx - 12 * s, shoulder_y - 24 * s, 24 * s, 20 * s, SKIN, INK, 2.0, 0.5)
        if neck_wrap:
            self.rect(cx - 14 * s, shoulder_y - 18 * s, 28 * s, 10 * s, BANDAGE, INK, 1.5, 0.5)
        self.ellipse(cx, hy, 40 * s, 44 * s, SKIN, INK, 2.2, 0.8)
        # back of head: hair covers it
        pts = [(cx - 42 * s, hy + 26 * s), (cx - 44 * s, hy - 20 * s), (cx, hy - 48 * s), (cx + 44 * s, hy - 20 * s), (cx + 42 * s, hy + 26 * s)]
        ends = [(cx + 42 * s, hy + 26 * s), (cx + 22 * s, hy + 40 * s), (cx + 6 * s, hy + 28 * s), (cx - 12 * s, hy + 42 * s), (cx - 42 * s, hy + 26 * s)]
        d = self.spline(self.jitter(pts, 1.2)) + ' L' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in self.jitter(ends, 1.2)[1:]) + 'Z'
        self.path(d, hair_color, INK, 2.0)

    # ---------- output ----------
    def svg(self, grain=0.09):
        defs = f'''<defs>
<filter id="grain" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.18  0 0 0 0 0.23  0 0 0 0 0.26  0 0 0 -1.1 0.62"/>
</filter></defs>'''
        g = f'<rect width="{self.w}" height="{self.h}" filter="url(#grain)" opacity="{grain}"/>' if grain else ''
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" width="{self.w}" height="{self.h}">'
                + defs + ''.join(self.parts) + g + '</svg>')
