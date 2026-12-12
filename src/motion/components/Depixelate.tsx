/* L1/L3 image reveal, from REF-01 (R1-M5).
   The image arrives as dark tiles, coarse blocks of the real image appear in random order,
   then the mosaic gets finer in visible steps (32 → 16 → 8 → 4 → 2 px) and the sharp
   image settles from a slight zoom. Plays only when `play` changes, never on its own. */

import { useEffect, useRef } from 'react';
import { clock, rng } from '../core/clock';
import type { MotionTokens } from '../tokens';

interface Props {
  src: string;
  alt: string;
  tokens: MotionTokens;
  /** change this number to play the reveal; 0 shows the image at rest */
  play: number;
  className?: string;
  /** background tone before the first blocks arrive */
  ground?: string;
}

export function Depixelate({ src, alt, tokens, play, className = '', ground }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const tok = useRef(tokens);
  tok.current = tokens;

  useEffect(() => {
    if (!play) return;
    const t = tok.current;
    const el = canvas.current;
    const im = img.current;
    if (!el || !im) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    const anim: Animation[] = [];

    const begin = () => {
      if (cancelled) return;
      if (t.reducedMotion) {
        im.style.opacity = '1';
        el.style.visibility = 'hidden';
        return;
      }
      const rect = el.getBoundingClientRect();
      const W = Math.max(1, rect.width);
      const H = Math.max(1, rect.height);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.round(W * dpr);
      el.height = Math.round(H * dpr);
      const ctx = el.getContext('2d')!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;

      // object-fit: cover source rectangle
      const ir = im.naturalWidth / im.naturalHeight;
      const br = W / H;
      let sw = im.naturalWidth;
      let sh = im.naturalHeight;
      if (ir > br) sw = sh * br;
      else sh = sw / br;
      const sx = (im.naturalWidth - sw) / 2;
      const sy = (im.naturalHeight - sh) / 2;

      const blocks = t.gridDensity.depixelBlocks.length ? t.gridDensity.depixelBlocks : [8];
      const small = document.createElement('canvas');
      const sctx = small.getContext('2d')!;
      const mosaics = blocks.map((b) => {
        const w = Math.ceil(W / b);
        const h = Math.ceil(H / b);
        small.width = w;
        small.height = h;
        sctx.imageSmoothingEnabled = true;
        sctx.drawImage(im, sx, sy, sw, sh, 0, 0, w, h);
        const copy = document.createElement('canvas');
        copy.width = w;
        copy.height = h;
        copy.getContext('2d')!.drawImage(small, 0, 0);
        return { b, c: copy };
      });

      // phase 0: the coarsest blocks appear in random order with uneven exposure
      const b0 = blocks[0];
      const cols = Math.ceil(W / b0);
      const rows = Math.ceil(H / b0);
      const rand = rng(play * 31 + 3);
      const k = t.duration.depixelStep / 150;
      const appear = t.variant === 'C' ? 0 : 420 * k;
      const order = Array.from({ length: cols * rows }, () => ({ at: rand() * appear, ex: rand() * 2 - 1 }));
      const step = t.duration.depixelStep;
      const fineStart = appear + 80 * k;
      const end = fineStart + step * (blocks.length - 1) + step;
      const dark = ground || t.matrixPalette[0];

      im.style.opacity = '0';
      el.style.visibility = 'visible';
      const start = clock.now();
      stop = clock.subscribe((now) => {
        const e = now - start;
        ctx.fillStyle = dark;
        ctx.fillRect(0, 0, W, H);
        if (e < fineStart) {
          ctx.drawImage(mosaics[0].c, 0, 0, cols * b0, rows * b0);
          for (let i = 0; i < order.length; i++) {
            const o = order[i];
            const x = (i % cols) * b0;
            const y = Math.floor(i / cols) * b0;
            if (e < o.at) {
              ctx.fillStyle = dark;
              ctx.fillRect(x, y, b0, b0);
            } else {
              const a = (1 - (e - o.at) / (260 * k)) * Math.abs(o.ex) * 0.45 * t.intensity;
              if (a > 0) {
                ctx.globalAlpha = a;
                ctx.fillStyle = o.ex > 0 ? '#ffffff' : dark;
                ctx.fillRect(x, y, b0, b0);
                ctx.globalAlpha = 1;
              }
            }
          }
          return;
        }
        const idx = Math.min(blocks.length - 1, Math.floor((e - fineStart) / step));
        const m = mosaics[idx];
        ctx.drawImage(m.c, 0, 0, m.c.width * m.b, m.c.height * m.b);
        if (e >= end) {
          stop?.();
          stop = undefined;
          el.style.visibility = 'hidden';
          im.style.opacity = '1';
          anim.push(
            clock.animate(im, [{ transform: `scale(${t.scale.revealFrom})` }, { transform: 'scale(1)' }], {
              duration: t.duration.reveal,
              easing: t.easing.out,
            }),
          );
        }
      });
    };

    if (im.complete && im.naturalWidth) begin();
    else im.addEventListener('load', begin, { once: true });
    return () => {
      cancelled = true;
      stop?.();
      anim.forEach((a) => a.cancel());
      im.style.opacity = '1';
      el.style.visibility = 'hidden';
    };
  }, [play, src]);

  return (
    <div className={`m-depix ${className}`}>
      <img ref={img} src={src} alt={alt} draggable={false} />
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
