import { useEffect, useRef } from 'react';

/**
 * Subtle in-container parallax: the image is slightly oversized and drifts
 * vertically inside its overflow-hidden parent as the parent crosses the viewport.
 * strength = max shift as a fraction of the container height (each direction).
 */
export default function useParallax<T extends HTMLElement>(strength = 0.06) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    const box = el?.parentElement;
    if (!el || !box) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const scale = 1 + strength * 2 + 0.02;
    el.style.willChange = 'transform';
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = box.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -100 || r.top > vh + 100) return;
      // -1 when entering from bottom, +1 when leaving at top
      const p = Math.min(1, Math.max(-1, ((vh - r.top) / (vh + r.height)) * 2 - 1));
      const y = -p * strength * r.height;
      el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [strength]);

  return ref;
}