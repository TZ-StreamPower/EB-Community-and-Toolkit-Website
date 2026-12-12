/* Motion tokens for the EB site. One source of truth for every motion value.
   Values come from references/motion/MOTION_ANALYSIS.md (the "Measured values" table).

   A = Reference faithful: the values as measured in REF-01 and REF-02.
   B = EB adaptation: same mechanisms, softer contrast, EB palette, "A Living Archive".
   C = Accessible minimal: no flicker, short distances, short durations.
   reducedMotion (from the OS or the site's own setting) turns every variant into instant changes. */

export type Variant = 'A' | 'B' | 'C';

export interface MotionTokens {
  variant: Variant;
  /** ms */
  duration: {
    micro: number;
    short: number;
    medium: number;
    long: number;
    matrix: number;
    depixelStep: number;
    typeLetter: number;
    fanSettle: number;
    shelfStep: number;
    reveal: number;
  };
  easing: {
    out: string;
    inOut: string;
    type: string;
  };
  /** ms between items */
  stagger: { letter: number; card: number; tileJitter: number };
  distance: {
    /** how far a letter travels, as a share of its line box */
    typeRise: number;
    /** fan side-card shift, as a share of the card width */
    fanOffset: number;
    /** spine vertical jitter, px */
    spineJitter: number;
  };
  depth: {
    /** px that each spine overlaps the next */
    spineOverlap: number;
  };
  /** px, 0 = flat */
  perspective: number;
  /** degrees */
  rotation: { fan: number; shelf: number; typeSlant: number };
  scale: { fanSide: number; revealFrom: number };
  colourFalloff: {
    /** brightness of an inactive spine, 0–1 */
    dimBrightness: number;
    /** how much colour an inactive spine keeps, 0–1 */
    dimColour: number;
  };
  gridDensity: {
    /** matrix columns across the viewport */
    matrixCols: number;
    /** de-pixelation block sizes in px, largest first */
    depixelBlocks: number[];
    /** grey levels a matrix tile passes through before it settles */
    flickerSteps: number;
  };
  shelf: {
    /** spine width as a share of the open card width */
    spineRatio: number;
    /** ms, how far the shelf lags behind the finger */
    dragLag: number;
  };
  /** 0–1, scales every distance and the fan spread */
  intensity: number;
  /** matrix tile colours, darkest first; the last one is the settle colour */
  matrixPalette: string[];
  reducedMotion: boolean;
}

const A: MotionTokens = {
  variant: 'A',
  duration: { micro: 120, short: 240, medium: 450, long: 800, matrix: 850, depixelStep: 150, typeLetter: 350, fanSettle: 450, shelfStep: 450, reveal: 600 },
  easing: {
    out: 'cubic-bezier(0.16, 1, 0.3, 1)',
    inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
    type: 'cubic-bezier(0.2, 0.7, 0.1, 1)',
  },
  stagger: { letter: 30, card: 60, tileJitter: 120 },
  distance: { typeRise: 1.1, fanOffset: 0.38, spineJitter: 14 },
  depth: { spineOverlap: 2 },
  perspective: 0,
  rotation: { fan: 12, shelf: 0, typeSlant: 6 },
  scale: { fanSide: 0.85, revealFrom: 1.1 },
  colourFalloff: { dimBrightness: 0.25, dimColour: 0.1 },
  gridDensity: { matrixCols: 8, depixelBlocks: [32, 16, 8, 4, 2], flickerSteps: 4 },
  shelf: { spineRatio: 0.3, dragLag: 100 },
  intensity: 1,
  matrixPalette: ['#141414', '#3a3a3a', '#6e6e6e', '#a8a8a8', '#d6d6d6', '#ffffff'],
  reducedMotion: false,
};

/* EB adaptation: the palette is the site's own (tokens.css). Fewer flicker steps and
   closer tones keep the matrix under the WCAG 2.3.1 flash threshold. */
const B: MotionTokens = {
  ...A,
  variant: 'B',
  duration: { ...A.duration, matrix: 900, depixelStep: 170, typeLetter: 420, fanSettle: 520, shelfStep: 520, reveal: 700 },
  easing: { ...A.easing, type: 'cubic-bezier(0.22, 0.8, 0.2, 1)' },
  stagger: { letter: 24, card: 70, tileJitter: 160 },
  distance: { typeRise: 1.05, fanOffset: 0.3, spineJitter: 10 },
  depth: { spineOverlap: 0 },
  rotation: { fan: 8, shelf: 0, typeSlant: 0 },
  scale: { fanSide: 0.88, revealFrom: 1.06 },
  colourFalloff: { dimBrightness: 0.62, dimColour: 0.15 },
  gridDensity: { matrixCols: 8, depixelBlocks: [24, 12, 6, 3], flickerSteps: 2 },
  shelf: { spineRatio: 0.3, dragLag: 120 },
  intensity: 0.85,
  matrixPalette: ['#2a472f', '#3c582c', '#5f7526', '#92ab76', '#dde4eb', '#f1f4f7'],
};

/* Accessible minimal: every mechanism kept, but short, near and flicker-free. */
const C: MotionTokens = {
  ...B,
  variant: 'C',
  duration: { micro: 80, short: 160, medium: 220, long: 300, matrix: 420, depixelStep: 90, typeLetter: 220, fanSettle: 220, shelfStep: 240, reveal: 260 },
  easing: { out: 'cubic-bezier(0.2, 0, 0, 1)', inOut: 'cubic-bezier(0.4, 0, 0.2, 1)', type: 'cubic-bezier(0.2, 0, 0, 1)' },
  stagger: { letter: 0, card: 0, tileJitter: 60 },
  distance: { typeRise: 0.35, fanOffset: 0.12, spineJitter: 0 },
  rotation: { fan: 0, shelf: 0, typeSlant: 0 },
  scale: { fanSide: 0.95, revealFrom: 1 },
  colourFalloff: { dimBrightness: 0.82, dimColour: 0.35 },
  gridDensity: { matrixCols: 6, depixelBlocks: [8], flickerSteps: 0 },
  shelf: { spineRatio: 0.42, dragLag: 0 },
  intensity: 0.5,
  matrixPalette: ['#e8edf2', '#f1f4f7'],
};

export const variants: Record<Variant, MotionTokens> = { A, B, C };

export const clone = (t: MotionTokens): MotionTokens => JSON.parse(JSON.stringify(t));

/** Is reduced motion asked for, by the OS or by the site's own toggle? */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    document.documentElement.dataset.motion === 'reduced' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Write the tokens onto an element as CSS custom properties (--m-*). */
export function applyTokens(el: HTMLElement, t: MotionTokens) {
  const s = el.style;
  const r = t.reducedMotion;
  const ms = (v: number) => `${r ? 0 : v}ms`;
  for (const [k, v] of Object.entries(t.duration)) s.setProperty(`--m-dur-${k}`, ms(v));
  for (const [k, v] of Object.entries(t.easing)) s.setProperty(`--m-ease-${k}`, v);
  s.setProperty('--m-stagger-letter', ms(t.stagger.letter));
  s.setProperty('--m-stagger-card', ms(t.stagger.card));
  s.setProperty('--m-fan-offset', String(t.distance.fanOffset * t.intensity));
  s.setProperty('--m-fan-rotate', `${t.rotation.fan * t.intensity}deg`);
  s.setProperty('--m-fan-scale', String(t.scale.fanSide));
  s.setProperty('--m-perspective', t.perspective ? `${t.perspective}px` : 'none');
  s.setProperty('--m-dim-brightness', String(t.colourFalloff.dimBrightness));
  s.setProperty('--m-dim-colour', String(t.colourFalloff.dimColour));
  el.dataset.motionVariant = t.variant;
  el.dataset.motionReduced = r ? 'true' : 'false';
}
