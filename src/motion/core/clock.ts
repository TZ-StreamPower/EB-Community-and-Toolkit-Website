/* A shared motion clock. Every canvas or spring animation in the motion system reads
   time from here, and every Web Animation is made through clock.animate(), so the
   playground can pause, slow down and replay everything together.
   On the real site timeScale stays 1 and the clock is invisible. */

type Tick = (now: number, dt: number) => void;

class MotionClock {
  timeScale = 1;
  paused = false;
  private t = 0;
  private last = 0;
  private subs = new Set<Tick>();
  private raf = 0;
  private anims = new Set<Animation>();
  private listeners = new Set<() => void>();

  /** Scaled time in ms. Stops while paused. */
  now() {
    return this.t;
  }

  subscribe(fn: Tick) {
    this.subs.add(fn);
    this.start();
    return () => {
      this.subs.delete(fn);
    };
  }

  onChange(fn: () => void) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private start() {
    if (this.raf) return;
    this.last = performance.now();
    const loop = (p: number) => {
      const raw = Math.min(64, p - this.last);
      this.last = p;
      const dt = this.paused ? 0 : raw * this.timeScale;
      this.t += dt;
      for (const fn of this.subs) fn(this.t, dt);
      this.raf = this.subs.size ? requestAnimationFrame(loop) : 0;
    };
    this.raf = requestAnimationFrame(loop);
  }

  /** element.animate(), but following the clock's speed and pause. */
  animate(el: Element, frames: Keyframe[] | PropertyIndexedKeyframes, opts: KeyframeAnimationOptions) {
    const a = el.animate(frames, opts);
    a.playbackRate = this.timeScale;
    if (this.paused) a.pause();
    this.anims.add(a);
    const drop = () => this.anims.delete(a);
    a.addEventListener('finish', drop);
    a.addEventListener('cancel', drop);
    return a;
  }

  setTimeScale(s: number) {
    this.timeScale = s;
    for (const a of this.anims) a.playbackRate = s;
    this.emit();
  }

  setPaused(p: boolean) {
    this.paused = p;
    for (const a of this.anims) {
      if (p) a.pause();
      else a.play();
    }
    this.emit();
  }

  private emit() {
    for (const fn of this.listeners) fn();
  }
}

export const clock = new MotionClock();

/** Seeded random, so a replay looks the same as the run before it. */
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 100000) / 100000;
  };
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
export const smoothstep = (t: number) => t * t * (3 - 2 * t);
