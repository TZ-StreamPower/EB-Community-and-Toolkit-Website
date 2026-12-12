/* L3 layered cards, from REF-01 (R1-M1).
   Each item is a main card with two cards behind it. While the list scrolls, the back
   cards fan out to both sides (spread follows scroll speed, smoothed by a spring) and
   slide back behind the main card once scrolling settles. Hover or keyboard focus opens
   the fan too, so it never depends on scrolling. Everything runs on transforms. */

import { useEffect, useRef } from 'react';
import { clock, clamp } from '../core/clock';
import { Spring } from '../core/spring';
import type { MotionTokens } from '../tokens';

export interface FanItem {
  id: string;
  title: string;
  meta: string;
  main: { src: string; alt: string };
  back: [{ src: string; label: string }, { src: string; label: string }];
  href?: string;
  /** a line under the cards */
  text?: string;
  /** label of the main card's button; defaults to "Open <title>" */
  action?: string;
}

interface Props {
  items: FanItem[];
  tokens: MotionTokens;
  /** the element that scrolls; defaults to the window */
  scroller?: () => HTMLElement | null;
  onOpen?: (id: string) => void;
}

export function FanStack({ items, tokens, scroller, onOpen }: Props) {
  const list = useRef<HTMLOListElement>(null);
  const tok = useRef(tokens);
  tok.current = tokens;

  useEffect(() => {
    const root = list.current;
    if (!root) return;
    const sc = scroller?.() ?? null;
    const readY = () => (sc ? sc.scrollTop : window.scrollY);
    const viewH = () => (sc ? sc.clientHeight : window.innerHeight);
    const viewTop = () => (sc ? sc.getBoundingClientRect().top : 0);
    const spread = new Spring(0, tok.current.duration.fanSettle);
    const els = [...root.querySelectorAll<HTMLElement>('.m-fan-item')];
    const hover = els.map(() => new Spring(0, tok.current.duration.fanSettle));
    let lastY = readY();
    let vel = 0;

    const enter = (i: number) => () => (hover[i].target = 1);
    const leave = (i: number) => () => {
      if (!els[i].matches(':hover, :focus-within')) hover[i].target = 0;
    };
    const offs: (() => void)[] = [];
    els.forEach((el, i) => {
      const on = enter(i);
      const off = leave(i);
      el.addEventListener('pointerenter', on);
      el.addEventListener('pointerleave', off);
      el.addEventListener('focusin', on);
      el.addEventListener('focusout', () => setTimeout(off, 0));
      offs.push(() => {
        el.removeEventListener('pointerenter', on);
        el.removeEventListener('pointerleave', off);
        el.removeEventListener('focusin', on);
      });
    });

    const stop = clock.subscribe((_now, dt) => {
      const t = tok.current;
      spread.setSettle(t.duration.fanSettle);
      const y = readY();
      if (dt > 0) {
        const v = Math.abs(y - lastY) / dt; // px per ms
        vel = vel * 0.7 + v * 0.3;
      }
      lastY = y;
      if (t.reducedMotion) {
        spread.snap(0);
      } else {
        spread.target = clamp(vel / 1.4);
        spread.step(dt);
      }
      const vh = viewH();
      const top = viewTop();
      // read every position first, then write, so the browser lays out once per frame
      const rects = els.map((el) => el.getBoundingClientRect());
      els.forEach((el, i) => {
        const h = hover[i];
        h.setSettle(t.duration.fanSettle);
        if (t.reducedMotion) h.snap(0.5 * h.target);
        else h.step(dt);
        const r = rects[i];
        const c = r.top - top + r.height / 2;
        const near = 1 - clamp(Math.abs(c - vh / 2) / (vh * 0.85));
        const s = clamp(Math.max(spread.value * near, h.value * 0.6));
        el.style.setProperty('--spread', s.toFixed(4));
      });
    });
    return () => {
      stop();
      offs.forEach((f) => f());
    };
  }, [items, scroller]);

  return (
    <ol className="m-fan" ref={list}>
      {items.map((it, i) => (
        <li key={it.id} className="m-fan-item" data-align={['left', 'right', 'centre'][i % 3]}>
          <div className="m-fan-head">
            <span className="m-fan-title">{it.title}</span>
            <span className="m-fan-meta">{it.meta}</span>
          </div>
          <div className="m-fan-cards">
            {it.back.map((b, j) => (
              <div key={j} className="m-fan-back" data-side={j === 0 ? '-1' : '1'} aria-hidden="true">
                <img src={b.src} alt="" draggable={false} />
                <span>{b.label}</span>
              </div>
            ))}
            <button type="button" className="m-fan-main" onClick={() => onOpen?.(it.id)} aria-label={it.action ?? `Open ${it.title}`}>
              <img src={it.main.src} alt={it.main.alt} draggable={false} />
            </button>
          </div>
          {it.text ? <p className="m-fan-text">{it.text}</p> : null}
        </li>
      ))}
    </ol>
  );
}
