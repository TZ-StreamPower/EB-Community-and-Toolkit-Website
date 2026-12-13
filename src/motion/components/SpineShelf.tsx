/* L2 spatial navigation, from REF-02.
   A shelf of cards. One is open; the rest stand as narrow, dimmed spines. The whole shelf
   is driven by ONE continuous number, `pos` (3.4 = 40% of the way from card 3 to card 4).
   Width, height, offset, layer order, colour and brightness of every card are functions of
   its distance from `pos`, so focus moves continuously and any input can interrupt it.

   Input: drag or swipe (direct manipulation), click a spine, arrow keys / Home / End,
   horizontal wheel, and large Previous / Next buttons. "Show as list" gives a static
   equivalent with the same content. Under reduced motion every change is instant.

   Performance: each card is moved and cropped with transforms only (an outer scale and an
   inner counter-scale), and dimming is the opacity of two layers, so a frame never needs
   layout or a filter repaint. */

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { clock, clamp, rng } from '../core/clock';
import { Spring } from '../core/spring';
import type { MotionTokens } from '../tokens';

export interface ShelfItem {
  id: string;
  title: string;
  kind: string;
  src: string;
  alt: string;
  /** shown in the caption instead of the position number, e.g. "Toolkit 001" */
  num?: string;
}

interface Props {
  items: ShelfItem[];
  tokens: MotionTokens;
  label: string;
  initial?: number;
  onOpen?: (item: ShelfItem, index: number) => void;
  /** where the open card sits, as a share of the shelf width (0.5 = centre) */
  anchor?: number;
  /** start as the plain list (used in Simple View); the person can still switch */
  startAsList?: boolean;
  /** called when a card has settled as the open one */
  onActiveChange?: (index: number) => void;
  /** gives each card's button an id: idPrefix + item id (so focus can be returned to it) */
  idPrefix?: string;
}

const pad = (n: number) => String(n).padStart(3, '0');

export function SpineShelf({ items, tokens, label, initial = 0, onOpen, anchor = 0.5, startAsList = false, onActiveChange, idPrefix }: Props) {
  const uid = useId();
  const activeCb = useRef(onActiveChange);
  activeCb.current = onActiveChange;
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLParagraphElement>(null);
  const captionTitle = useRef<HTMLSpanElement>(null);
  const captionNum = useRef<HTMLSpanElement>(null);
  const tok = useRef(tokens);
  tok.current = tokens;
  const spring = useRef(new Spring(initial, tokens.duration.shelfStep));
  const [active, setActive] = useState(initial);
  const [announce, setAnnounce] = useState('');
  const [list, setList] = useState(startAsList);
  useEffect(() => setList(startAsList), [startAsList]);
  const drag = useRef({ on: false, id: -1, x0: 0, p0: 0, moved: false, lastX: 0, lastT: 0, v: 0 });
  const suppressClick = useRef(false);
  const geom = useRef({ openW: 240, openH: 360, spineW: 72, gap: 6, vw: 800 });
  const n = items.length;
  const jitter = useRef<{ y: number; h: number }[]>([]);

  if (jitter.current.length !== n) {
    const r = rng(11);
    jitter.current = items.map(() => ({ y: r() * 2 - 1, h: 0.84 + r() * 0.16 }));
  }

  const goTo = (i: number) => {
    const s = spring.current;
    s.target = clamp(Math.round(i), 0, n - 1);
    if (tok.current.reducedMotion) s.snap(s.target);
  };

  // size the shelf from its own width, so it works on phone, tablet and desktop
  useLayoutEffect(() => {
    const vp = viewport.current;
    if (!vp) return;
    const measure = () => {
      const vw = vp.clientWidth;
      // phones get a wider open card; the shelf's height follows the card
      const openW = Math.round(vw < 520 ? vw * 0.5 : clamp(vw * 0.34, 150, 300));
      const openH = Math.round(Math.min(openW * 1.42, 440));
      geom.current = { openW, openH, spineW: 0, gap: 6, vw };
      vp.style.height = `${openH + 40}px`;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(vp);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (list) return;
    const tr = track.current;
    if (!tr) return;
    const cards = [...tr.querySelectorAll<HTMLElement>('.m-spine')];
    const clips = cards.map((c) => c.querySelector<HTMLElement>('.m-spine-clip')!);
    const inners = cards.map((c) => c.querySelector<HTMLElement>('.m-spine-inner')!);
    const colour = cards.map((c) => c.querySelector<HTMLElement>('.m-spine-colour')!);
    const shade = cards.map((c) => c.querySelector<HTMLElement>('.m-spine-shade')!);
    const labels = cards.map((c) => c.querySelector<HTMLElement>('.m-spine-label')!);
    let shown = -1;
    let settledAt = -1;

    const stop = clock.subscribe((_now, dt) => {
      const t = tok.current;
      const s = spring.current;
      const d = drag.current;
      s.setSettle(d.on ? Math.max(16, t.shelf.dragLag * 2.5) : t.duration.shelfStep);
      if (t.reducedMotion && !d.on) s.snap(s.target);
      else s.step(dt);
      const pos = s.value;
      const g = geom.current;
      const spineW = Math.max(18, g.openW * t.shelf.spineRatio);
      g.spineW = spineW;
      const gap = g.gap - t.depth.spineOverlap;

      // widths and left edges from the continuous position
      const open: number[] = [];
      const x: number[] = [];
      let acc = 0;
      for (let i = 0; i < n; i++) {
        const lin = clamp(1 - Math.abs(i - pos));
        const o = lin * lin * (3 - 2 * lin); // smoothstep: both cards are half open at the midpoint
        open.push(o);
        x.push(acc);
        acc += spineW + (g.openW - spineW) * o + gap;
      }
      const f = clamp(Math.floor(pos), 0, n - 1);
      const fr = clamp(pos - f, -1, 1);
      const next = Math.min(n - 1, f + 1);
      const left = x[f] + (x[next] - x[f]) * fr + (f === next ? fr * (spineW + gap) : 0);
      const shift = g.vw * anchor - g.openW / 2 - left;
      tr.style.transform = `translate3d(${shift.toFixed(2)}px,0,0)`;

      for (let i = 0; i < n; i++) {
        const o = open[i];
        const w = spineW + (g.openW - spineW) * o;
        const sx = w / g.openW;
        const j = jitter.current[i];
        const sy = j.h + (1 - j.h) * o;
        const ty = (j.y * t.distance.spineJitter * (1 - o) + (g.openH * (1 - sy)) / 2).toFixed(2);
        const dist = i - pos;
        const rot = t.rotation.shelf ? clamp(dist, -1, 1) * -t.rotation.shelf * (1 - o) : 0;
        cards[i].style.transform = `translate3d(${x[i].toFixed(2)}px,${ty}px,0)${rot ? ` rotateY(${rot.toFixed(2)}deg)` : ''}`;
        cards[i].style.width = `${g.openW}px`;
        cards[i].style.height = `${g.openH}px`;
        cards[i].style.zIndex = String(1000 - Math.round(Math.abs(dist) * 10));
        clips[i].style.transform = `scale(${sx.toFixed(4)},${sy.toFixed(4)})`;
        inners[i].style.transform = `scale(${(1 / sx).toFixed(4)},${(1 / sy).toFixed(4)})`;
        const bright = t.colourFalloff.dimBrightness + (1 - t.colourFalloff.dimBrightness) * o * o;
        colour[i].style.opacity = (t.colourFalloff.dimColour + (1 - t.colourFalloff.dimColour) * o * o).toFixed(3);
        shade[i].style.opacity = (1 - bright).toFixed(3);
        labels[i].style.opacity = (1 - o).toFixed(3);
      }

      // caption dims while focus is moving, then shows the new card (R2-M2)
      const idx = clamp(Math.round(pos), 0, n - 1);
      const off = Math.abs(pos - idx);
      if (caption.current) caption.current.style.opacity = (1 - clamp(off * 3.3)).toFixed(3);
      if (idx !== shown && captionTitle.current && captionNum.current) {
        shown = idx;
        captionTitle.current.textContent = items[idx].title;
        captionNum.current.textContent = items[idx].num ?? pad(idx + 1);
      }
      const resting = s.settled() && !d.on;
      if (resting && settledAt !== idx) {
        settledAt = idx;
        setActive(idx);
        setAnnounce(`${items[idx].title}, ${idx + 1} of ${n}`);
        activeCb.current?.(idx);
      }
    });
    return stop;
  }, [items, n, list, anchor]);

  // ---- input ----
  const stepPx = () => geom.current.spineW + geom.current.gap;

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    const d = drag.current;
    d.on = true;
    d.id = e.pointerId;
    d.x0 = d.lastX = e.clientX;
    d.lastT = performance.now();
    d.p0 = spring.current.value;
    d.moved = false;
    d.v = 0;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.on || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x0;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      viewport.current?.setPointerCapture(e.pointerId);
    }
    if (!d.moved) return;
    const now = performance.now();
    const ddt = Math.max(1, now - d.lastT);
    d.v = d.v * 0.6 + (-(e.clientX - d.lastX) / stepPx() / ddt) * 0.4; // cards per ms
    d.lastX = e.clientX;
    d.lastT = now;
    let p = d.p0 - dx / stepPx();
    if (p < 0) p *= 0.3; // resistance past the ends
    if (p > n - 1) p = n - 1 + (p - (n - 1)) * 0.3;
    spring.current.target = p;
    if (tok.current.reducedMotion) spring.current.snap(p);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.on || e.pointerId !== d.id) return;
    d.on = false;
    if (d.moved) {
      suppressClick.current = true;
      setTimeout(() => (suppressClick.current = false), 0);
      goTo(spring.current.target + clamp(d.v * 160, -2, 2));
    }
  };

  const wheelTimer = useRef(0);
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // vertical wheel keeps scrolling the page
    const s = spring.current;
    s.target = clamp(s.target + e.deltaX / stepPx(), -0.3, n - 0.7);
    window.clearTimeout(wheelTimer.current);
    wheelTimer.current = window.setTimeout(() => goTo(s.target), 140);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const cur = Math.round(spring.current.target);
    let to = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') to = cur + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') to = cur - 1;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = n - 1;
    if (to < 0) return;
    e.preventDefault();
    to = clamp(to, 0, n - 1);
    goTo(to);
    track.current?.querySelectorAll<HTMLElement>('.m-spine-clip')[to]?.focus({ preventScroll: true });
  };

  const onCardClick = (i: number) => {
    if (suppressClick.current) return;
    if (i === Math.round(spring.current.target) && spring.current.settled()) onOpen?.(items[i], i);
    else goTo(i);
  };

  if (list) {
    return (
      <section className="m-shelf m-shelf--list" aria-label={label}>
        <ul className="m-shelf-list">
          {items.map((it, i) => (
            <li key={it.id}>
              <button type="button" id={idPrefix ? idPrefix + it.id : undefined} onClick={() => onOpen?.(it, i)}>
                <img src={it.src} alt={it.alt} />
                <span className="m-shelf-list-title">{it.title}</span>
                <span className="m-shelf-list-meta">
                  {it.kind} · {it.num ?? pad(i + 1)}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="m-shelf-tools">
          <button type="button" className="m-btn" onClick={() => setList(false)}>
            Show as shelf
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="m-shelf" aria-label={label} aria-roledescription="shelf">
      <div
        className="m-shelf-viewport"
        ref={viewport}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
        style={{ perspective: tokens.rotation.shelf ? `${tokens.perspective || 900}px` : undefined }}
      >
        <div className="m-shelf-track" ref={track} role="list" onKeyDown={onKey}>
          {items.map((it, i) => (
            <div className="m-spine" key={it.id} role="listitem">
              <button
                type="button"
                className="m-spine-clip"
                id={idPrefix ? idPrefix + it.id : undefined}
                tabIndex={i === active ? 0 : -1}
                aria-current={i === active ? 'true' : undefined}
                /* 2.5.3: the name is the words on the spine (title, then its number), so a voice
                   command that says what is on screen picks this card; type, position and the
                   Enter hint are the description instead */
                aria-label={`${it.title} ${it.num ?? pad(i + 1)}`}
                aria-describedby={`${uid}-d${i}`}
                onClick={() => onCardClick(i)}
              >
                <span hidden id={`${uid}-d${i}`}>{`${it.kind}, ${i + 1} of ${n}${i === active ? '. Press Enter to open' : ''}`}</span>
                <span className="m-spine-inner" aria-hidden="true">
                  <img className="m-spine-mono" src={it.src} alt="" draggable={false} />
                  <img className="m-spine-colour" src={it.src} alt="" draggable={false} />
                  <span className="m-spine-shade" />
                  <span className="m-spine-label">{it.title}</span>{' '}
                  <span className="m-spine-num">{it.num ?? pad(i + 1)}</span>
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
      <p className="m-shelf-caption" ref={caption} aria-hidden="true">
        <span className="m-shelf-caption-title" ref={captionTitle}>
          {items[initial]?.title}
        </span>
        <span className="m-shelf-caption-num">
          → <span ref={captionNum}>{items[initial]?.num ?? pad(initial + 1)}</span>
        </span>
      </p>
      <p className="m-sr" aria-live="polite">
        {announce}
      </p>
      <div className="m-shelf-tools">
        <button type="button" className="m-btn" onClick={() => goTo(Math.round(spring.current.target) - 1)} disabled={active === 0}>
          ← Previous
        </button>
        <button type="button" className="m-btn m-btn--primary" aria-label={`Open ${items[active]?.title}`} onClick={() => onOpen?.(items[active], active)}>
          Open
        </button>
        <button type="button" className="m-btn" onClick={() => goTo(Math.round(spring.current.target) + 1)} disabled={active === n - 1}>
          Next →
        </button>
        <button type="button" className="m-btn m-btn--quiet" onClick={() => setList(true)}>
          Show as list
        </button>
      </div>
    </section>
  );
}
