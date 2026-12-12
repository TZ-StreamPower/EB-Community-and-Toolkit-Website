/* Critically damped spring. Used for every progress-based state (shelf position, fan
   spread) so a new target can arrive at any moment: motion is interruptible and never
   jumps. settleMs is the time to come within about 1% of the target. */

export class Spring {
  value: number;
  velocity = 0;
  target: number;
  private omega: number;

  constructor(value = 0, settleMs = 450) {
    this.value = value;
    this.target = value;
    this.omega = 6.6 / (settleMs / 1000);
  }

  setSettle(ms: number) {
    this.omega = 6.6 / (Math.max(ms, 1) / 1000);
  }

  /** dt in ms. Returns true while moving. */
  step(dt: number) {
    if (dt <= 0) return this.moving();
    const h = Math.min(dt, 64) / 1000;
    const w = this.omega;
    // exact solution of the critically damped oscillator over h
    const x0 = this.value - this.target;
    const v0 = this.velocity;
    const e = Math.exp(-w * h);
    const c = v0 + w * x0;
    this.value = this.target + (x0 + c * h) * e;
    this.velocity = (v0 - c * w * h) * e;
    if (!this.moving()) {
      this.value = this.target;
      this.velocity = 0;
    }
    return this.moving();
  }

  snap(v: number) {
    this.value = this.target = v;
    this.velocity = 0;
  }

  /** close enough that the eye sees it as arrived (used for state and announcements) */
  settled() {
    return Math.abs(this.value - this.target) < 0.01 && Math.abs(this.velocity) < 0.05;
  }

  moving() {
    return Math.abs(this.value - this.target) > 1e-4 || Math.abs(this.velocity) > 1e-4;
  }
}
