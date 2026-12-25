import gsap from 'gsap';

export type EaseFn = (t: number) => number;

export const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const range = (p: number, a: number, b: number): number => clamp01((p - a) / (b - a));
export const smooth = (a: number, b: number, p: number): number => {
  const t = range(p, a, b);
  return t * t * (3 - 2 * t);
};

export const getEase = (name: string): EaseFn => {
  const fn = gsap.parseEase(name);
  return (t: number) => fn(clamp01(t));
};

/** Crisp elastic bump: rises fast, slight undershoot, returns to 0. Peak normalised to 1. */
const rawPulse = (u: number): number => Math.sin(u * Math.PI * 1.6) * Math.exp(-2.6 * u) * (1 - u);
let pulsePeak = 0;
for (let i = 0; i <= 400; i += 1) pulsePeak = Math.max(pulsePeak, rawPulse(i / 400));

export const pulseCurve = (p: number, start: number, len: number): number => {
  const u = (p - start) / len;
  if (u <= 0 || u >= 1) return 0;
  return rawPulse(u) / pulsePeak;
};

export interface CollectStep {
  start: number;
  absorb: number;
  ease: EaseFn;
  arc: number;
  tilt: number;
  amp: number;
  pulseLen: number;
}

/**
 * Master timeline (0–1 scroll progress). All scenes derive from these values,
 * so every animation is deterministic and reversible.
 */
export const T = {
  introEnd: 0.12,
  /** absorb = exact progress at which that frame's right edge reaches the box centre line (fully collected). */
  collect: [
    { start: 0.12, absorb: 0.195, ease: getEase('power2.inOut'), arc: 0, tilt: 0, amp: 0.12, pulseLen: 0.02 },
    { start: 0.22, absorb: 0.29, ease: getEase('expo.inOut'), arc: 0, tilt: 0, amp: 0.125, pulseLen: 0.016 },
    { start: 0.32, absorb: 0.4, ease: getEase('sine.inOut'), arc: 0, tilt: 0, amp: 0.11, pulseLen: 0.026 },
    { start: 0.42, absorb: 0.495, ease: getEase('power3.inOut'), arc: 0, tilt: 0, amp: 0.12, pulseLen: 0.022 },
  ] as CollectStep[],
  finalPulse: { start: 0.525, len: 0.03, amp: 0.05 },
  galleryOut: [0.5, 0.58] as const,
  split: [0.54, 0.66] as const,
  panel: [0.56, 0.68] as const,
  explode: [0.68, 0.82] as const,
  emerge: [0.75, 0.83] as const,
  emergeStagger: 0.018,
  show: [0.86, 0.98] as const,
};

/** Monotone cubic (Fritsch–Carlson) interpolation; no overshoot, so the corridor never moves backwards. */
export const monotoneSpline = (xs: number[], ys: number[], x: number): number => {
  const n = xs.length;
  if (x <= xs[0]) return ys[0];
  if (x >= xs[n - 1]) return ys[n - 1];
  const d: number[] = [];
  for (let i = 0; i < n - 1; i += 1) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  const m: number[] = new Array(n).fill(0);
  for (let i = 1; i < n - 1; i += 1) {
    if (d[i - 1] * d[i] > 0) {
      const avg = (d[i - 1] + d[i]) / 2;
      const lim = 3 * Math.min(Math.abs(d[i - 1]), Math.abs(d[i]));
      m[i] = Math.sign(avg) * Math.min(Math.abs(avg), lim);
    }
  }
  let k = 0;
  while (k < n - 2 && x > xs[k + 1]) k += 1;
  const h = xs[k + 1] - xs[k];
  const t = (x - xs[k]) / h;
  const t2 = t * t;
  const t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * ys[k] + (t3 - 2 * t2 + t) * h * m[k]
    + (-2 * t3 + 3 * t2) * ys[k + 1] + (t3 - t2) * h * m[k + 1];
};

export const chapters = [
  { at: 0, label: 'I — The Gift' },
  { at: 0.12, label: 'II — The Collection' },
  { at: 0.52, label: 'III — The Unveiling' },
  { at: 0.68, label: 'IV — The Reveal' },
  { at: 0.8, label: 'V — The Edit' },
];

/** Scroll progress at which product i is centered in the showcase. */
export const productProgress = (i: number): number => T.show[0] + (i / 3) * (T.show[1] - T.show[0]);