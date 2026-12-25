import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Pt = { x: number; y: number };
type Box = { l: number; t: number; r: number; b: number; w: number; h: number };
type Loop = { cx: number; w: number; r: number; down: boolean };

const SVG_NS = 'http://www.w3.org/2000/svg';
const f = (n: number) => n.toFixed(1);

const smooth = (t: number) => { const c = Math.min(1, Math.max(0, t)); return c * c * c * (c * (c * 6 - 15) + 10); };

/*
 * One continuous analytic curve per row (no stitched control points):
 * a gently easing baseline plus an optional trochoid loop whose phase follows
 * a smootherstep, so position, tangent and curvature all change continuously.
 * `keys` go in travel order; travel may be left→right or right→left.
 */
const flowRow = (keys: Pt[], loop: Loop | null, samples = 420) => {
  const dir = keys[keys.length - 1].x >= keys[0].x ? 1 : -1;
  const asc = dir === 1 ? keys : [...keys].reverse();
  const baseY = (x: number) => {
    for (let i = 1; i < asc.length; i += 1) {
      if (x <= asc[i].x || i === asc.length - 1) {
        const a = asc[i - 1];
        const b = asc[i];
        const t = smooth((x - a.x) / Math.max(1, b.x - a.x));
        return a.y + (b.y - a.y) * t;
      }
    }
    return asc[asc.length - 1].y;
  };
  const x0 = keys[0].x;
  const x1 = keys[keys.length - 1].x;
  const pts: Pt[] = [];
  for (let i = 0; i <= samples; i += 1) {
    const x = x0 + ((x1 - x0) * i) / samples;
    let px = x;
    let py = baseY(x);
    if (loop) {
      // phase runs along the direction of travel
      const u = dir === 1 ? (x - (loop.cx - loop.w / 2)) / loop.w : ((loop.cx + loop.w / 2) - x) / loop.w;
      const phi = Math.PI * 2 * smooth(u);
      px += dir * loop.r * Math.sin(phi);
      py += (loop.down ? 1 : -1) * loop.r * (1 - Math.cos(phi));
    }
    pts.push({ x: px, y: py });
  }
  return pts;
};

export interface RedThreadRefs {
  field: RefObject<HTMLDivElement | null>;
  svgs: RefObject<SVGSVGElement[]>;
  paths: RefObject<SVGPathElement[]>;
  gradients: RefObject<SVGLinearGradientElement[]>;
}

/*
 * Three ribbon segments, one per row, all behind the images.
 * Each enters and exits off-screen; the next re-enters close to where the
 * previous left, so they read as one continuous ribbon.
 * Each segment fades deep → light along its own direction of travel.
 */
export default function useRedThread({ field, svgs, paths, gradients }: RedThreadRefs) {
  useEffect(() => {
    const fieldEl = field.current;
    if (!fieldEl) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lens: number[] = [];
    let total = 0;
    let anchorLens: number[] = [];
    let cards: HTMLElement[] = [];
    let keys: { s: number; len: number }[] = [];
    let raf = 0;
    const proxy = { v: 0 };

    const applyLen = (len: number) => {
      const drawn = Math.min(total, Math.max(0, len));
      let before = 0;
      (paths.current || []).forEach((path, i) => {
        const L = lens[i] || 0;
        const local = Math.min(L, Math.max(0, drawn - before));
        path.style.strokeDasharray = `${L + 1} ${L + 1}`;
        path.style.strokeDashoffset = `${L + 1 - local}`;
        path.style.visibility = local > 0 ? 'visible' : 'hidden';
        before += L;
      });
      cards.forEach((c, i) => {
        c.classList.toggle('is-promo', drawn > 0 && drawn >= anchorLens[i] - 1);
      });
    };

    const lenForScroll = (s: number) => {
      if (!keys.length) return 0;
      if (s <= keys[0].s) return keys[0].len;
      for (let i = 1; i < keys.length; i += 1) {
        const a = keys[i - 1];
        const b = keys[i];
        if (s <= b.s) {
          const t = b.s === a.s ? 1 : (s - a.s) / (b.s - a.s);
          return a.len + (b.len - a.len) * t;
        }
      }
      return keys[keys.length - 1].len;
    };

    const tween = gsap.quickTo(proxy, 'v', {
      duration: 0.45,
      ease: 'power3.out',
      onUpdate: () => applyLen(proxy.v),
    });

    const build = () => {
      const fr = fieldEl.getBoundingClientRect();
      const w = fr.width;
      const h = fr.height;
      if (!w || !h) return;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const mobile = window.innerWidth < 768;
      const rel = (el: Element | null): Box => {
        if (!el) return { l: 0, t: 0, r: 0, b: 0, w: 0, h: 0 };
        const r = (el as HTMLElement).getBoundingClientRect();
        return { l: r.left - fr.left, t: r.top - fr.top, r: r.right - fr.left, b: r.bottom - fr.top, w: r.width, h: r.height };
      };

      cards = Array.from(fieldEl.querySelectorAll<HTMLElement>('[data-promo-anchor]'));
      if (cards.length < 4) return;
      const m = cards.map((c) => rel(c.querySelector('[data-promo-media]')));
      const e = rel(fieldEl.querySelector('[data-thread-occluder]'));

      const pad = mobile ? 40 : 90;
      const offL = -fr.left - pad;
      const offR = vw - fr.left + pad;
      const drop = mobile ? 30 : 80;

      const y1 = m[0].t + m[0].h * 0.55;
      const y1b = m[1].t + m[1].h * 0.5;
      const y2 = m[2].t + m[2].h * 0.5;
      const ye = e.w ? e.t + e.h * 0.55 : y2;
      const y3 = m[3].t + m[3].h * 0.62;
      const cx = m.map((b) => b.l + b.w * 0.5);

      // Row 1: left → right, knot loops downward in the gap
      const gw = m[1].l - m[0].r;
      const row1 = flowRow(
        [
          { x: offL, y: y1 + (mobile ? 20 : 60) },
          { x: m[0].l + m[0].w * 0.4, y: y1 },
          { x: cx[1], y: y1b },
          { x: offR, y: y1b + drop },
        ],
        !mobile && gw > 140 ? { cx: m[0].r + gw * 0.5, w: gw * 1.6, r: Math.min(gw * 0.42, 130), down: true } : null,
      );

      // Row 2: right → left, no knot
      const row2Keys: Pt[] = [{ x: offR, y: y2 - drop }, { x: cx[2], y: y2 }];
      if (e.w) row2Keys.push({ x: e.l + e.w * 0.5, y: ye });
      row2Keys.push({ x: offL, y: ye + drop });
      const row2 = flowRow(row2Keys, null);

      // Row 3: left → right, knot loops upward in the open space under the title
      const space = m[3].l;
      const row3 = flowRow(
        [
          { x: offL, y: y3 - drop },
          { x: space * 0.5, y: y3 + 20 },
          { x: cx[3], y: y3 },
          { x: offR, y: y3 - (mobile ? 20 : 60) },
        ],
        !mobile && space > 260 ? { cx: space * 0.5, w: Math.min(space * 0.8, 520), r: Math.min(space * 0.2, 130), down: false } : null,
      );

      const host = svgs.current?.[0];
      if (!host) return;
      const measure = document.createElementNS(SVG_NS, 'path');
      host.appendChild(measure);

      // Length along samples where travel first passes card x (after any loop)
      const lenAtX = (pts: Pt[], x: number, after: number) => {
        let run = 0;
        const dir = pts[pts.length - 1].x >= pts[0].x ? 1 : -1;
        for (let k = 1; k < pts.length; k += 1) {
          run += Math.hypot(pts[k].x - pts[k - 1].x, pts[k].y - pts[k - 1].y);
          if (k >= after && (dir === 1 ? pts[k].x >= x : pts[k].x <= x)) return run;
        }
        return run;
      };

      lens = [];
      anchorLens = [0, 0, 0, 0];
      let acc = 0;
      const rows: { pts: Pt[]; anchors: { card: number; after: number }[] }[] = [
        { pts: row1, anchors: [{ card: 0, after: 1 }, { card: 1, after: Math.round(row1.length * 0.45) }] },
        { pts: row2, anchors: [{ card: 2, after: 1 }] },
        { pts: row3, anchors: [{ card: 3, after: Math.round(row3.length * 0.3) }] },
      ];
      rows.forEach((row, i) => {
        const p = row.pts;
        const d = `M${p.map((q) => `${f(q.x)},${f(q.y)}`).join(' L')}`;
        measure.setAttribute('d', d);
        const L = measure.getTotalLength();
        row.anchors.forEach(({ card, after }) => { anchorLens[card] = acc + lenAtX(p, cx[card], after); });
        lens.push(L);
        acc += L;
        paths.current?.[i]?.setAttribute('d', d);
        const g = gradients.current?.[i];
        if (g) {
          g.setAttribute('x1', f(p[0].x));
          g.setAttribute('y1', f(p[0].y));
          g.setAttribute('x2', f(p[p.length - 1].x));
          g.setAttribute('y2', f(p[p.length - 1].y));
        }
      });
      measure.remove();
      total = acc;

      (svgs.current || []).forEach((s) => s.setAttribute('viewBox', `0 0 ${w} ${h}`));

      const docTop = fr.top + window.scrollY;
      const at = (yInField: number, frac: number) => docTop + yInField - vh * frac;
      const raw = [
        { s: at(0, 0.95), len: 0 },
        ...[0, 1, 2, 3].map((i) => ({ s: at(m[i].t + m[i].h * 0.5, 0.58), len: anchorLens[i] + 2 })),
        { s: at(m[3].b, 0.45), len: total },
      ];
      keys = [];
      raw.forEach((k) => {
        const prev = keys[keys.length - 1];
        keys.push(prev ? { s: Math.max(k.s, prev.s), len: Math.max(k.len, prev.len) } : k);
      });

      if (reduced) applyLen(total);
      else { proxy.v = lenForScroll(window.scrollY); applyLen(proxy.v); }
    };

    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(build);
    };

    build();

    const st = reduced
      ? null
      : ScrollTrigger.create({
        trigger: fieldEl,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: () => tween(lenForScroll(window.scrollY)),
      });

    const ro = new ResizeObserver(schedule);
    ro.observe(fieldEl);
    const imgs = Array.from(fieldEl.querySelectorAll('img'));
    imgs.forEach((img) => { if (!img.complete) img.addEventListener('load', schedule); });
    window.addEventListener('resize', schedule);

    return () => {
      cancelAnimationFrame(raf);
      st?.kill();
      gsap.killTweensOf(proxy);
      ro.disconnect();
      imgs.forEach((img) => img.removeEventListener('load', schedule));
      window.removeEventListener('resize', schedule);
      cards.forEach((c) => c.classList.remove('is-promo'));
    };
  }, [field, svgs, paths, gradients]);
}