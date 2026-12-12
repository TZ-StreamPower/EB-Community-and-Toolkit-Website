/* Motion Playground. A standalone page (motion-lab.html) that never touches the
   production site. It shows every mechanism from REF-01 and REF-02 in three variations,
   with replay, pause, slow motion, live token tuning, device preview, a reduced-motion
   switch and the reference clip beside each demo. */

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { clock } from '../core/clock';
import { applyTokens, clone, prefersReducedMotion, variants, type MotionTokens, type Variant } from '../tokens';
import { CombinedDemo, DepixDemo, FanDemo, MatrixDemo, ShelfDemo, TypeDemo, type DemoProps } from './demos';

const clip = (name: string) => new URL(`../../../references/motion/clips/${name}.mp4`, import.meta.url).href;

type Device = 'desktop' | 'tablet' | 'mobile';

interface Knob {
  path: string;
  label: string;
  min: number;
  max: number;
  step: number;
  unit?: string;
}

interface SectionDef {
  id: string;
  layer: string;
  title: string;
  ref: string;
  what: string;
  clip?: string;
  height: number;
  Demo: (p: DemoProps) => ReactNode;
  knobs: Knob[];
  dark?: boolean;
}

const sections: SectionDef[] = [
  {
    id: 'matrix',
    layer: 'L1 Global transition',
    title: 'Matrix page transition',
    ref: 'REF-01 · 37–41 s, 53–55 s',
    what: 'Text erases, a tile field rises from the bottom and flickers, the new page is revealed tile by tile, then the title rises through its mask.',
    clip: 'ref01-matrix',
    height: 420,
    Demo: MatrixDemo,
    knobs: [
      { path: 'duration.matrix', label: 'Duration', min: 200, max: 2000, step: 10, unit: 'ms' },
      { path: 'gridDensity.matrixCols', label: 'Columns', min: 3, max: 16, step: 1 },
      { path: 'gridDensity.flickerSteps', label: 'Flicker steps', min: 0, max: 6, step: 1 },
      { path: 'stagger.tileJitter', label: 'Tile jitter', min: 0, max: 400, step: 10, unit: 'ms' },
      { path: 'intensity', label: 'Intensity', min: 0, max: 1, step: 0.05 },
    ],
  },
  {
    id: 'depix',
    layer: 'L1 / L3 Image reveal',
    title: 'Image de-pixelation',
    ref: 'REF-01 · 58–60 s, 64–66 s',
    what: 'Dark tiles, coarse blocks of the real image in random order, then finer steps until the sharp image settles.',
    clip: 'ref01-depixel',
    height: 420,
    Demo: DepixDemo,
    knobs: [
      { path: 'duration.depixelStep', label: 'Step', min: 40, max: 400, step: 5, unit: 'ms' },
      { path: 'duration.reveal', label: 'Settle', min: 0, max: 1500, step: 10, unit: 'ms' },
      { path: 'scale.revealFrom', label: 'Start scale', min: 1, max: 1.3, step: 0.01 },
      { path: 'intensity', label: 'Exposure variance', min: 0, max: 1, step: 0.05 },
    ],
  },
  {
    id: 'type',
    layer: 'L3 Component choreography',
    title: 'Masked typography',
    ref: 'REF-01 · 39–41 s',
    what: 'Each letter rises from below its own line mask, left to right; the subline types in after it. "Play out" erases right to left.',
    clip: 'ref01-page-enter',
    height: 300,
    Demo: TypeDemo,
    knobs: [
      { path: 'duration.typeLetter', label: 'Letter', min: 80, max: 1200, step: 10, unit: 'ms' },
      { path: 'stagger.letter', label: 'Stagger', min: 0, max: 120, step: 2, unit: 'ms' },
      { path: 'distance.typeRise', label: 'Rise', min: 0, max: 1.5, step: 0.05 },
      { path: 'rotation.typeSlant', label: 'Slant', min: 0, max: 20, step: 1, unit: '°' },
    ],
  },
  {
    id: 'fan',
    layer: 'L3 Layered cards',
    title: 'Layered cards on scroll',
    ref: 'REF-01 · 9.5–13.5 s',
    what: 'Two cards behind each project fan out while you scroll and slide back when scrolling settles.',
    clip: 'ref01-fan',
    height: 460,
    Demo: FanDemo,
    knobs: [
      { path: 'distance.fanOffset', label: 'Offset', min: 0, max: 0.8, step: 0.01 },
      { path: 'rotation.fan', label: 'Rotation', min: 0, max: 30, step: 1, unit: '°' },
      { path: 'scale.fanSide', label: 'Side scale', min: 0.6, max: 1, step: 0.01 },
      { path: 'duration.fanSettle', label: 'Settle', min: 80, max: 1500, step: 10, unit: 'ms' },
      { path: 'intensity', label: 'Intensity', min: 0, max: 1, step: 0.05 },
    ],
  },
  {
    id: 'shelf',
    layer: 'L2 Spatial navigation',
    title: 'Spatial shelf and focus transfer',
    ref: 'REF-02 · whole recording',
    what: 'One continuous position drives width, height, layer order, colour and brightness of every card. Drag, swipe, click, keys or buttons.',
    clip: 'ref02-shelf',
    height: 560,
    Demo: ShelfDemo,
    dark: true,
    knobs: [
      { path: 'duration.shelfStep', label: 'Step settle', min: 80, max: 1500, step: 10, unit: 'ms' },
      { path: 'shelf.spineRatio', label: 'Spine width', min: 0.08, max: 0.8, step: 0.01 },
      { path: 'colourFalloff.dimBrightness', label: 'Spine brightness', min: 0, max: 1, step: 0.01 },
      { path: 'colourFalloff.dimColour', label: 'Spine colour', min: 0, max: 1, step: 0.01 },
      { path: 'distance.spineJitter', label: 'Height jitter', min: 0, max: 40, step: 1, unit: 'px' },
      { path: 'shelf.dragLag', label: 'Drag lag', min: 0, max: 300, step: 5, unit: 'ms' },
      { path: 'rotation.shelf', label: 'Spine rotation', min: 0, max: 50, step: 1, unit: '°' },
      { path: 'perspective', label: 'Perspective', min: 0, max: 2000, step: 50, unit: 'px' },
    ],
  },
  {
    id: 'combined',
    layer: 'Combined',
    title: 'A Living Archive',
    ref: 'REF-02 shelf → REF-01 matrix → masked type and de-pixelation',
    what: 'Pick a record on the shelf and open it: the matrix carries you to its page, the image and title arrive, and Back returns you to the same place on the shelf.',
    height: 600,
    Demo: CombinedDemo,
    dark: true,
    knobs: [],
  },
];

const getPath = (o: unknown, path: string) => path.split('.').reduce<any>((a, k) => a?.[k], o) as number;
function setPath(o: MotionTokens, path: string, v: number): MotionTokens {
  const next = clone(o);
  const keys = path.split('.');
  let cur: any = next;
  for (const k of keys.slice(0, -1)) cur = cur[k];
  cur[keys[keys.length - 1]] = v;
  return next;
}

/* ---------- FPS meter ---------- */
function Fps() {
  const [txt, setTxt] = useState('–');
  useEffect(() => {
    let raf = 0;
    let frames = 0;
    let worst = 0;
    let last = performance.now();
    let since = last;
    const w = window as unknown as { __motionFps?: { fps: number; worstMs: number }[] };
    w.__motionFps = [];
    const loop = (t: number) => {
      const d = t - last;
      last = t;
      frames++;
      worst = Math.max(worst, d);
      if (t - since >= 1000) {
        const fps = Math.round((frames * 1000) / (t - since));
        setTxt(`${fps} fps · worst frame ${Math.round(worst)} ms`);
        w.__motionFps!.push({ fps, worstMs: Math.round(worst) });
        frames = 0;
        worst = 0;
        since = t;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <span className="lab-fps">{txt}</span>;
}

/* ---------- One section ---------- */
function Section({
  def,
  tokens,
  setTokens,
  replay,
  compare,
  device,
  speed,
  paused,
}: {
  def: SectionDef;
  tokens: MotionTokens;
  setTokens: (t: MotionTokens) => void;
  replay: number;
  compare: boolean;
  device: Device;
  speed: number;
  paused: boolean;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [local, setLocal] = useState(0);
  const { Demo } = def;

  useEffect(() => {
    if (stage.current) applyTokens(stage.current, tokens);
  }, [tokens]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.playbackRate = speed;
    if (paused) v.pause();
  }, [speed, paused, compare]);

  // replay restarts the reference clip together with the demo, so they can be compared
  const r = replay + local;
  const first = useRef(r);
  useEffect(() => {
    const v = video.current;
    if (!v || r === first.current) return;
    v.currentTime = 0;
    v.playbackRate = speed;
    if (!paused) v.play().catch(() => undefined);
  }, [r]);

  return (
    <section className="lab-section" id={def.id} aria-labelledby={`${def.id}-h`}>
      <header className="lab-section-head">
        <p className="lab-layer">{def.layer}</p>
        <h2 id={`${def.id}-h`}>{def.title}</h2>
        <p className="lab-ref">{def.ref}</p>
        <p className="lab-what">{def.what}</p>
      </header>
      <div className={`lab-row ${compare && def.clip ? 'lab-row--compare' : ''}`}>
        <div className={`lab-device lab-device--${device}`}>
          <div
            className={`lab-stage lab-stage--${tokens.variant} ${def.dark ? 'lab-stage--dark' : ''}`}
            ref={stage}
            style={{ height: def.height }}
          >
            <Demo tokens={tokens} replay={r} />
          </div>
        </div>
        {compare && def.clip ? (
          <figure className="lab-refclip">
            <video ref={video} src={clip(def.clip)} muted playsInline loop controls preload="metadata" />
            <figcaption>Reference ({def.ref}). Replay restarts both together.</figcaption>
          </figure>
        ) : null}
      </div>
      <div className="lab-section-tools">
        <button type="button" className="m-btn" onClick={() => setLocal((x) => x + 1)}>
          ↻ Replay this
        </button>
        {def.knobs.length ? (
          <details className="lab-knobs">
            <summary>Tune tokens ({tokens.variant})</summary>
            <div className="lab-knob-grid">
              {def.knobs.map((k) => {
                const v = getPath(tokens, k.path);
                return (
                  <label key={k.path} className="lab-knob">
                    <span>
                      {k.label}
                      <output>
                        {v}
                        {k.unit ?? ''}
                      </output>
                    </span>
                    <input
                      type="range"
                      min={k.min}
                      max={k.max}
                      step={k.step}
                      value={v}
                      onChange={(e) => setTokens(setPath(tokens, k.path, Number(e.target.value)))}
                    />
                    <code>{k.path}</code>
                  </label>
                );
              })}
            </div>
          </details>
        ) : null}
      </div>
    </section>
  );
}

/* ---------- Page ---------- */
export function Lab() {
  const [variant, setVariant] = useState<Variant>('B');
  const [edited, setEdited] = useState<Record<Variant, MotionTokens>>(() => ({
    A: clone(variants.A),
    B: clone(variants.B),
    C: clone(variants.C),
  }));
  const [reduced, setReduced] = useState(() => prefersReducedMotion());
  const [speed, setSpeed] = useState(1);
  const [paused, setPaused] = useState(false);
  const [device, setDevice] = useState<Device>('desktop');
  const [compare, setCompare] = useState(true);
  const [replay, setReplay] = useState(0);
  const [copied, setCopied] = useState(false);

  const tokens = useMemo(() => ({ ...edited[variant], reducedMotion: reduced }), [edited, variant, reduced]);
  const setTokens = (t: MotionTokens) => setEdited((e) => ({ ...e, [variant]: { ...t, reducedMotion: false } }));

  useEffect(() => clock.setTimeScale(speed), [speed]);
  useEffect(() => clock.setPaused(paused), [paused]);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const copy = async () => {
    const out = { ...edited[variant] };
    try {
      await navigator.clipboard.writeText(JSON.stringify(out, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard can be blocked; the values are visible in the tuning panels */
    }
  };

  return (
    <div className="lab">
      <a className="lab-skip" href="#main">
        Skip to the demos
      </a>
      <header className="lab-top">
        <div className="lab-brand">
          <p className="lab-kicker">EB Community · Motion Design System</p>
          <h1>Motion Playground</h1>
          <p className="lab-intro">
            A standalone test bench. Nothing here is on the live site yet. Reference fidelity first, EB adaptation second,
            production integration last. Nothing plays until you press a button, scroll or drag.
          </p>
        </div>
        <nav className="lab-toc" aria-label="Demos">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.title}
            </a>
          ))}
        </nav>
      </header>

      <section className="lab-bar" aria-label="Playground controls">
        <fieldset className="lab-seg">
          <legend>Variation</legend>
          {(['A', 'B', 'C'] as Variant[]).map((v) => (
            <label key={v} className={variant === v ? 'on' : ''}>
              <input type="radio" name="variant" value={v} checked={variant === v} onChange={() => setVariant(v)} />
              {v === 'A' ? 'A · Reference faithful' : v === 'B' ? 'B · EB adaptation' : 'C · Accessible minimal'}
            </label>
          ))}
        </fieldset>
        <div className="lab-bar-group">
          <button type="button" className="m-btn m-btn--primary" onClick={() => setReplay((r) => r + 1)}>
            ↻ Replay all
          </button>
          <button type="button" className="m-btn" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
            {paused ? '▶ Resume' : 'Ⅱ Pause'}
          </button>
          <label className="lab-select">
            Speed
            <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
              <option value={1}>1×</option>
              <option value={0.5}>0.5×</option>
              <option value={0.25}>0.25×</option>
              <option value={0.1}>0.1×</option>
            </select>
          </label>
          <label className="lab-select">
            Preview
            <select value={device} onChange={(e) => setDevice(e.target.value as Device)}>
              <option value="desktop">Desktop</option>
              <option value="tablet">Tablet 768</option>
              <option value="mobile">Mobile 390</option>
            </select>
          </label>
          <label className="lab-check">
            <input type="checkbox" checked={reduced} onChange={(e) => setReduced(e.target.checked)} /> Reduced motion
          </label>
          <label className="lab-check">
            <input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} /> Show reference
          </label>
          <button type="button" className="m-btn m-btn--quiet" onClick={copy}>
            {copied ? 'Copied' : `Copy ${variant} tokens`}
          </button>
          <button
            type="button"
            className="m-btn m-btn--quiet"
            onClick={() => setEdited((e) => ({ ...e, [variant]: clone(variants[variant]) }))}
          >
            Reset {variant}
          </button>
          <Fps />
        </div>
        {variant === 'A' && !reduced ? (
          <p className="lab-warn" role="note">
            Variation A copies the reference's black and white flicker. It is for comparison only and can exceed the
            WCAG 2.3.1 flash limit on a large screen; B and C keep under it.
          </p>
        ) : null}
        {reduced ? (
          <p className="lab-warn" role="note">
            Reduced motion is on: every transition is an instant change. All content and controls stay the same.
          </p>
        ) : null}
      </section>

      <main id="main" className="lab-main">
        {sections.map((s) => (
          <Section
            key={`${s.id}-${variant}`}
            def={s}
            tokens={tokens}
            setTokens={setTokens}
            replay={replay}
            compare={compare}
            device={device}
            speed={speed}
            paused={paused}
          />
        ))}
      </main>
      <footer className="lab-foot">
        <p>
          Analysis: <code>references/motion/MOTION_ANALYSIS.md</code> · Tokens: <code>src/motion/tokens.ts</code> · Components:{' '}
          <code>src/motion/components/</code> · Docs: <code>docs/motion-system.md</code>
        </p>
      </footer>
    </div>
  );
}
