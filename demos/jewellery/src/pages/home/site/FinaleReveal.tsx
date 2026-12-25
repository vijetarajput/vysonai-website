import { useEffect, useRef, type ReactNode } from 'react';

interface Props {
  className?: string;
  children: ReactNode;
}

/**
 * Scroll-scrubbed gradient mask: the block stays in place while a soft-edged
 * mask wipes upward from the bottom of the viewport, revealing it bottom → top.
 */
export default function FinaleReveal({ className = '', children }: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const panel = panelRef.current;
    if (!outer || !panel) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;

    const setMask = (v: string) => {
      panel.style.maskImage = v;
      panel.style.setProperty('-webkit-mask-image', v);
    };
    const ease = (t: number) => t * t * (3 - 2 * t);

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = outer.getBoundingClientRect().top;
      const raw = Math.min(1, Math.max(0, (vh - top) / (vh * 0.9)));
      if (raw >= 1) { setMask('none'); return; }
      const p = ease(raw);
      const soft = vh * 0.35;
      // edge in element coordinates: starts at viewport bottom, ends above the element top
      const edge = (vh - top) * (1 - p) - soft * p;
      setMask(`linear-gradient(to bottom, transparent ${edge.toFixed(1)}px, #000 ${(edge + soft).toFixed(1)}px)`);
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
  }, []);

  return (
    <div ref={outerRef} className="relative bg-white">
      <div ref={panelRef} className={className}>
        {children}
      </div>
    </div>
  );
}