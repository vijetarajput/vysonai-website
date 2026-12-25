import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GiftScene } from '@/pages/home/experience/scene';
import {
  T, range, smooth, lerp, clamp01, getEase, chapters, productProgress, monotoneSpline,
} from '@/pages/home/experience/timeline';
import { galleryItems, gallerySrcs } from './Gallery';
import type { PanelState } from '@/pages/home/experience/curvedGallery';
import InfoPanel from './InfoPanel';
import Showcase from './Showcase';
import Overlays from './Overlays';
import { scrollToY } from '@/hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

interface StageProps {
  bagCount: number;
  onOpen: (i: number) => void;
  onAdd: (i: number) => void;
}

/**
 * Hero layout parameters (1440×900 baseline). Changing imgH/gap alters the collection
 * keyframes automatically; CURVE only scales vertically, so the clip line is unaffected.
 */
export const HERO = {
  imgH: 0.28, imgHMobile: 0.15, gap: 0.05, gapMobile: 0.03,
};

const panelEase = getEase('power3.inOut');

/**
 * Raw scroll → timeline progress. Everything up to the showcase keeps its original
 * scroll distance; the product showcase (p 0.86–1) gets ~3× more scroll.
 */
const SHOW_P = 0.86;
const SHOW_RAW = 946 / 1400;
const rawToP = (r: number): number => (r < SHOW_RAW
  ? (r / SHOW_RAW) * SHOW_P
  : SHOW_P + ((r - SHOW_RAW) / (1 - SHOW_RAW)) * (1 - SHOW_P));
const pToRaw = (p: number): number => (p < SHOW_P
  ? (p / SHOW_P) * SHOW_RAW
  : SHOW_RAW + ((p - SHOW_P) / (1 - SHOW_P)) * (1 - SHOW_RAW));
const emergeEase = getEase('power3.out');

export default function Stage({ bagCount, onOpen, onAdd }: StageProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const infoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const showRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const dotsRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const heroRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const counterNumRef = useRef<HTMLSpanElement>(null);
  const counterDotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);
  const chapterRef = useRef<HTMLSpanElement>(null);
  const tintRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const target = useRef(0);

  const scrollToProgress = useCallback((p: number) => {
    const st = stRef.current;
    if (!st) return;
    scrollToY(st.start + pToRaw(p) * (st.end - st.start) + 2);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const track = trackRef.current;
    if (!canvas || !track) return undefined;

    let scene: GiftScene | null = null;
    try {
      scene = new GiftScene(canvas, gallerySrcs);
    } catch {
      scene = null;
    }

    const st = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => { target.current = rawToP(self.progress); },
    });
    stRef.current = st;
    target.current = rawToP(st.progress);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let sp = target.current;
    let ambient = 0;
    let last = performance.now();
    let raf = 0;
    let lastCount = -1;
    let lastChapter = '';
    const n = galleryItems.length;
    const panels: PanelState[] = galleryItems.map(() => ({
      x: 0, w: 0, clip: 0, visible: false, alpha: 1,
    }));
    const widths: number[] = new Array(n).fill(0);
    const bases: number[] = new Array(n).fill(0);
    const x0: number[] = new Array(n).fill(0);
    const collectable: boolean[] = new Array(n).fill(false);
    const absorbXs = [0, ...T.collect.map((c) => c.absorb)];
    absorbXs.push(absorbXs[absorbXs.length - 1] + 0.04);

    const setVis = (el: HTMLElement, op: number) => {
      el.style.opacity = String(op);
      el.style.visibility = op < 0.005 ? 'hidden' : 'visible';
    };

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const time = now / 1000;
      sp += (target.current - sp) * (1 - Math.exp(-dt * (reduced ? 20 : 11)));
      if (Math.abs(target.current - sp) < 0.00005) sp = target.current;
      const p = sp;
      const W = window.innerWidth;
      const H = window.innerHeight;
      const mobile = W < 768;


      // Hero + hint
      const heroOut = smooth(0, 0.06, p);
      if (heroRef.current) {
        setVis(heroRef.current, 1 - heroOut);
        heroRef.current.style.transform = `translate3d(0,${heroOut * -30}px,0)`;
      }
      if (hintRef.current) setVis(hintRef.current, 1 - smooth(0, 0.03, p));


      // Gallery corridor — ONE set of frames. Ambient drift while at rest,
      // then the same corridor is driven by scroll (deterministic in p).
      const imgH = H * (mobile ? HERO.imgHMobile : HERO.imgH);
      const gap = H * (mobile ? HERO.gapMobile : HERO.gap);
      let total = 0;
      for (let i = 0; i < n; i += 1) {
        widths[i] = galleryItems[i].ratio * imgH;
        bases[i] = total;
        total += widths[i] + gap;
      }
      // Ambient offset only advances while the page is at rest; it freezes the instant scrolling begins.
      if (p < 0.0005) {
        ambient -= dt * H * (reduced ? 0.008 : 0.04);
        if (ambient < -total) ambient += total;
      }
      const cutX = W * 0.5; // box centre line — always hidden behind the box body
      const order: number[] = [];
      for (let i = 0; i < n; i += 1) {
        const raw = (bases[i] + ambient + widths[i]) % total;
        x0[i] = (raw < 0 ? raw + total : raw) - widths[i];
        // The frame currently behind the box is never cut; collection starts from the next one.
        collectable[i] = x0[i] >= cutX - 0.5;
        if (collectable[i]) order.push(i);
      }
      order.sort((a, b) => x0[a] - x0[b]);
      // Only the next four frames are collected; anything queued after them leaves the corridor.
      const extra = new Set(order.slice(4));
      order.forEach((idx, k) => { collectable[idx] = k < 4; });
      // Keyframes: frame k's right edge reaches cutX exactly at T.collect[k].absorb
      const ys = [0];
      for (let k = 0; k < 4; k += 1) {
        const idx = order[k];
        ys.push(idx === undefined ? ys[ys.length - 1] : Math.min(ys[ys.length - 1], cutX - (x0[idx] + widths[idx])));
      }
      ys.push(ys[4] + (ys[4] - ys[3]) * 0.1);
      const shift = monotoneSpline(absorbXs, ys, p);
      const ramp = smooth(0, 0.03, p);
      // Collection: the arc left of the box centre line is cut away (always hidden behind the box body).
      for (let i = 0; i < n; i += 1) {
        const x = x0[i] + shift;
        let clip = 0;
        if (collectable[i]) clip = Math.max(0, cutX - x);
        const ps = panels[i];
        ps.x = x;
        ps.w = widths[i];
        ps.clip = clip;
        ps.alpha = extra.has(i) ? 1 - ramp : 1;
        ps.visible = ps.alpha > 0.005 && clip < widths[i] - 0.5 && x < W * 1.1 && x + widths[i] > -W * 0.1;
      }
      const galleryOp = 1 - smooth(T.galleryOut[0], T.galleryOut[1], p);

      let box = { x: W / 2, y: H / 2, half: H * 0.14 };
      if (scene) {
        scene.resize(W, H);
        box = scene.update(p, dt, time, mobile, panels, imgH, galleryOp);
      }

      // Local backdrop darkening behind the box (DOM layer under the canvas → photos untouched).
      if (shadeRef.current) {
        const d = Math.max(box.half, 1) * 6.4;
        const sc = d / 1000;
        shadeRef.current.style.transform = `translate3d(${box.x - 500}px,${box.y - 500}px,0) scale(${sc.toFixed(4)},${(sc * 1.08).toFixed(4)})`;
        shadeRef.current.style.opacity = String(1 - smooth(T.split[0], T.split[0] + 0.05, p));
      }

      let collected = 0;
      T.collect.forEach((c) => { if (p >= c.absorb) collected += 1; });
      if (collected !== lastCount) {
        lastCount = collected;
        if (counterNumRef.current) counterNumRef.current.textContent = `0${collected}`;
        counterDotRefs.current.forEach((d, i) => {
          if (d) d.style.backgroundColor = i < collected ? '#ffffff' : '';
        });
      }
      if (counterRef.current) setVis(counterRef.current, smooth(0.11, 0.14, p) * (1 - smooth(0.52, 0.56, p)));

      // Scene 03: split-screen panel rises from the bottom
      const rise = panelEase(range(p, T.panel[0], T.panel[1]));
      if (tintRef.current) tintRef.current.style.opacity = String(smooth(T.panel[0], T.panel[1], p));
      if (panelRef.current) panelRef.current.style.transform = `translate3d(0,${((1 - rise) * 100).toFixed(3)}%,0)`;
      if (introRef.current) {
        const op = smooth(0.62, 0.68, p) * (1 - smooth(0.76, 0.8, p));
        setVis(introRef.current, op);
        introRef.current.style.transform = `translate3d(0,${(1 - smooth(0.62, 0.68, p)) * 24}px,0)`;
        introRef.current.style.pointerEvents = op > 0.5 ? 'auto' : 'none';
      }

      // Scene 04/05: products released then vertical showcase
      const f = range(p, T.show[0], T.show[1]) * 3;
      const gate = smooth(0.79, 0.82, p);
      infoRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = i - f;
        const op = gate * clamp01(1 - Math.abs(d) * 3);
        setVis(el, op);
        el.style.transform = `translate3d(0,${(d * 36).toFixed(2)}px,0)`;
        el.style.clipPath = `inset(${Math.max(0, d) * 60}% 0 ${Math.max(0, -d) * 60}% 0)`;
        el.style.pointerEvents = op > 0.6 ? 'auto' : 'none';
      });

      // Exact centre of the visible right half.
      const cx = mobile ? W * 0.5 : W * 0.75;
      const cy = mobile ? H * 0.27 : H * 0.5;
      const spacing = mobile ? H * 0.4 : H * 0.82;
      showRefs.current.forEach((el, i) => {
        if (!el) return;
        const st0 = T.emerge[0] + i * T.emergeStagger;
        const r = emergeEase(range(p, st0, T.emerge[1] + i * T.emergeStagger));
        const d = Math.abs(i - f);
        const ty = cy + (i - f) * spacing;
        const focusScale = 1 - Math.min(d, 1) * 0.2;
        const focusOp = 1 - Math.min(d, 1.4) * 0.5;
        const x = mobile ? lerp(box.x, cx, r) : cx;
        // Fly out of the opened lid (top of the box), not its hidden centre.
        const y = lerp(box.y - box.half * 0.75, ty, r);
        const s = lerp(0.55, focusScale, r);
        const op = smooth(0, 0.25, r) * focusOp;
        setVis(el, op);
        el.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${s.toFixed(4)})`;
        el.style.pointerEvents = op > 0.5 && r > 0.95 ? 'auto' : 'none';
        el.style.zIndex = String(10 - Math.round(d * 2));
      });
      if (dotsRef.current) {
        dotsRef.current.style.opacity = String(gate);
        dotsRef.current.style.pointerEvents = gate > 0.5 ? 'auto' : 'none';
      }
      dotRefs.current.forEach((d, i) => {
        if (!d) return;
        const a = clamp01(1 - Math.abs(i - f) * 2);
        d.style.height = `${8 + a * 18}px`;
        d.style.opacity = String(0.45 + a * 0.55);
      });

      // Chapter + progress
      let label = chapters[0].label;
      chapters.forEach((c) => { if (p >= c.at) label = c.label; });
      if (label !== lastChapter && chapterRef.current) {
        lastChapter = label;
        chapterRef.current.textContent = label;
      }
      if (progressRef.current) progressRef.current.style.transform = `scaleY(${p.toFixed(4)})`;

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      st.kill();
      stRef.current = null;
      scene?.dispose();
    };
  }, []);

  return (
    <div id="top" ref={trackRef} className="relative" style={{ height: '1500vh' }}>
      <div id="shop" className="aur-hero sticky top-0 h-screen w-full overflow-hidden bg-[#161318]">
        <div className="hero-red-field absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <span className="hero-script absolute left-[-4vw] top-[8vh] text-[28vh] md:text-[36vh] -rotate-[8deg]">Auréle</span>
          <span className="hero-script absolute right-[-6vw] bottom-[-6vh] text-[22vh] md:text-[28vh] -rotate-[8deg]">Gifts</span>
        </div>
        <div
          ref={shadeRef}
          aria-hidden="true"
          className="absolute left-0 top-0 z-[5] w-[1000px] h-[1000px] pointer-events-none will-change-transform"
          style={{
            transformOrigin: '50% 50%',
            background: 'radial-gradient(closest-side, rgba(58,4,18,0.34) 0%, rgba(58,4,18,0.3) 22%, rgba(58,4,18,0.18) 48%, rgba(58,4,18,0.07) 72%, rgba(58,4,18,0) 100%)',
          }}
        />
        <canvas ref={canvasRef} className="absolute inset-0 z-30 w-full h-full pointer-events-none" />
        <InfoPanel panelRef={panelRef} introRef={introRef} productRefs={infoRefs} onOpen={onOpen} onAdd={onAdd} />
        <Showcase cardRefs={showRefs} dotsRef={dotsRef} dotRefs={dotRefs} onOpen={onOpen} onJump={(i) => scrollToProgress(productProgress(i))} />
        <Overlays
          heroRef={heroRef}
          hintRef={hintRef}
          progressRef={progressRef}
          chapterRef={chapterRef}
          bagCount={bagCount}
          onShop={() => scrollToProgress(productProgress(0))}
        />
      </div>
    </div>
  );
}