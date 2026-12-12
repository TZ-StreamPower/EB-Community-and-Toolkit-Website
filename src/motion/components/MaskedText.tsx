/* L3 masked typography, from REF-01 (R1-M2 phase 4, R1-M3).
   'rise': each letter rises from below its own line mask, staggered left to right.
   'type': letters appear one by one, like the sublines in REF-01.
   'erase': the reverse of 'type', right to left, used when a page leaves.
   Screen readers get the plain text once (a visually hidden copy); the letter spans are hidden from them. */

import { createElement, useEffect, useRef } from 'react';
import { clock } from '../core/clock';
import type { MotionTokens } from '../tokens';

type Mode = 'rise' | 'type' | 'erase';

interface Props {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  mode?: Mode;
  tokens: MotionTokens;
  /** change to play; 0 = rest state */
  play: number;
  delay?: number;
  className?: string;
  id?: string;
  /** keep the letters at their start state (hidden) until the next play, e.g. while a transition covers the page */
  hold?: boolean;
  onDone?: () => void;
}

export function MaskedText({ text, as = 'span', mode = 'rise', tokens, play, delay = 0, className = '', id, hold = false, onDone }: Props) {
  const root = useRef<HTMLElement>(null);
  const tok = useRef(tokens);
  tok.current = tokens;
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const el = root.current;
    if (!el || !play) return;
    const t = tok.current;
    const chars = [...el.querySelectorAll<HTMLElement>('.m-char-in')];
    const anims: Animation[] = [];
    if (t.reducedMotion) {
      done.current?.();
      return;
    }
    const n = chars.length;
    chars.forEach((c, i) => {
      if (mode === 'rise') {
        const rise = `${t.distance.typeRise * 100}%`;
        const frames: Keyframe[] =
          t.variant === 'C'
            ? [{ transform: `translateY(${rise})`, opacity: 0 }, { transform: 'none', opacity: 1 }]
            : [{ transform: `translateY(${rise}) rotate(${t.rotation.typeSlant}deg)` }, { transform: 'none' }];
        anims.push(
          clock.animate(c, frames, {
            duration: t.duration.typeLetter,
            delay: delay + i * t.stagger.letter,
            easing: t.easing.type,
            fill: 'backwards',
          }),
        );
      } else {
        const per = Math.max(12, t.stagger.letter * 0.7);
        const order = mode === 'type' ? i : n - 1 - i;
        anims.push(
          clock.animate(c, mode === 'type' ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
            duration: 1,
            delay: delay + order * per,
            easing: 'steps(1, end)',
            fill: 'both',
          }),
        );
      }
    });
    const last = anims[anims.length - 1];
    last?.finished.then(() => done.current?.()).catch(() => undefined);
    return () => anims.forEach((a) => a.cancel());
  }, [play, mode, text, delay]);

  const words = text.split(' ');
  // the space sits between the word boxes, so lines can still wrap between words
  const body = words.flatMap((w, wi) => [
    <span className="m-word" key={wi} aria-hidden="true">
      {[...w].map((ch, ci) => (
        <span className="m-char" key={ci}>
          <span className="m-char-in">{ch}</span>
        </span>
      ))}
    </span>,
    wi < words.length - 1 ? ' ' : null,
  ]);

  return createElement(
    as,
    { ref: root, className: `m-masked m-masked--${mode}${hold ? ' m-masked--hold' : ''} ${className}`, id },
    <span className="m-sr">{text}</span>,
    body,
  );
}
