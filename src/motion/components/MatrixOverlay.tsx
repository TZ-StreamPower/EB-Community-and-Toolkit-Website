/* L1 Global transition, from REF-01 (R1-M3, R1-M2 phase 3).
   A field of square tiles rises from the bottom edge as a wave, each tile flickering
   through a few tones. When every tile is covered, onCovered() swaps the content
   underneath. Then tiles either settle to the new page's colour (A, as in the reference)
   or open one by one onto the new page itself (B, C), so the transition reveals real content. */

import { forwardRef, useImperativeHandle, useRef } from 'react';
import { clock, rng } from '../core/clock';
import type { MotionTokens } from '../tokens';

export interface MatrixHandle {
  run(onCovered: () => void, opts?: { direction?: 'up' | 'down' }): Promise<void>;
}

interface Tile {
  x: number;
  y: number;
  cover: number;
  flicker: { t: number; c: number }[];
  open: number;
  exposure: number;
}

interface Props {
  tokens: MotionTokens;
  /** 'colour': tiles settle to the last palette colour, then clear together (REF-01).
      'content': each tile opens onto the new content (EB adaptation). */
  settle?: 'colour' | 'content';
}

export const MatrixOverlay = forwardRef<MatrixHandle, Props>(function MatrixOverlay({ tokens, settle = 'content' }, ref) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const tok = useRef(tokens);
  tok.current = tokens;
  const seed = useRef(7);

  useImperativeHandle(ref, () => ({
    run(onCovered, opts = {}) {
      const t = tok.current;
      const el = canvas.current;
      if (!el || t.reducedMotion) {
        onCovered();
        return Promise.resolve();
      }
      const rect = el.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.round(rect.width * dpr);
      el.height = Math.round(rect.height * dpr);
      const ctx = el.getContext('2d')!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const W = rect.width;
      const H = rect.height;
      const cols = Math.max(2, Math.round(t.gridDensity.matrixCols));
      const size = W / cols;
      const rows = Math.ceil(H / size);
      const D = t.duration.matrix;
      const pal = t.matrixPalette;
      const settleColour = pal[pal.length - 1];
      const dark = pal.slice(0, Math.max(1, pal.length - 1));
      const rand = rng(seed.current++);
      const k = D / 850; // timing is measured at 850 ms; everything scales with the duration
      const wave = 0.38 * D;
      const up = opts.direction !== 'down';

      const tiles: Tile[] = [];
      let lastCover = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const fromEdge = up ? 1 - (r + 0.5) / rows : (r + 0.5) / rows;
          const cover = fromEdge * wave + rand() * t.stagger.tileJitter * k * 0.5;
          lastCover = Math.max(lastCover, cover);
          const flicker: Tile['flicker'] = [{ t: cover, c: Math.floor(rand() * dark.length) }];
          let ft = cover;
          for (let i = 0; i < t.gridDensity.flickerSteps; i++) {
            ft += (33 + rand() * 67) * k;
            flicker.push({ t: ft, c: Math.floor(rand() * pal.length) });
          }
          tiles.push({ x: c * size, y: r * size, cover, flicker, open: 0, exposure: rand() * 2 - 1 });
        }
      }
      // every tile is covered before any opens, so the swap is never seen
      const swapAt = lastCover + 34;
      for (const tile of tiles) {
        const lastFlicker = tile.flicker[tile.flicker.length - 1].t;
        tile.open = Math.max(swapAt + 16, lastFlicker + 33 * k, 0.55 * D + rand() * 0.4 * D);
      }
      const end = Math.max(D, ...tiles.map((x) => x.open)) + (settle === 'content' ? 140 * k : 60);

      const start = clock.now();
      let swapped = false;
      el.style.visibility = 'visible';

      return new Promise<void>((resolve) => {
        const stop = clock.subscribe((now) => {
          const e = now - start;
          if (!swapped && e >= swapAt) {
            swapped = true;
            onCovered();
          }
          ctx.clearRect(0, 0, W, H);
          if (e >= end) {
            stop();
            el.style.visibility = 'hidden';
            resolve();
            return;
          }
          for (const tile of tiles) {
            if (e < tile.cover) continue;
            if (e >= tile.open) {
              if (settle === 'colour') {
                ctx.fillStyle = settleColour;
                ctx.fillRect(tile.x, tile.y, size + 0.5, size + 0.5);
              } else {
                // a short exposure change as the tile opens (REF-01 37 s: some tiles brighter, some darker)
                const a = 1 - (e - tile.open) / (140 * k);
                if (a > 0 && t.gridDensity.flickerSteps > 0) {
                  ctx.globalAlpha = a * 0.35 * t.intensity * Math.abs(tile.exposure);
                  ctx.fillStyle = tile.exposure > 0 ? '#ffffff' : dark[0];
                  ctx.fillRect(tile.x, tile.y, size + 0.5, size + 0.5);
                  ctx.globalAlpha = 1;
                }
              }
              continue;
            }
            let c = tile.flicker[0].c;
            let isSettle = false;
            for (const f of tile.flicker) if (e >= f.t) c = f.c;
            if (c >= pal.length - 1 && settle === 'colour') isSettle = true;
            ctx.fillStyle = isSettle ? settleColour : pal[c];
            ctx.fillRect(tile.x, tile.y, size + 0.5, size + 0.5);
          }
        });
      });
    },
  }));

  return <canvas ref={canvas} className="m-matrix" aria-hidden="true" />;
});
