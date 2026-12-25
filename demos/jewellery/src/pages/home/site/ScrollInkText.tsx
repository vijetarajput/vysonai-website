import { useEffect, useRef } from 'react';

interface ScrollInkTextProps {
  text: string;
  /** Element whose visibility drives the progress (defaults to the text itself). */
  targetRef?: React.RefObject<HTMLElement | null>;
}

/**
 * Words fill from grey to ink one after another as the target scrolls in.
 * Fully ink once the target is completely in view (or pinned to the top when taller than the viewport).
 */
export default function ScrollInkText({ text, targetRef }: ScrollInkTextProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const words = text.trim().split(/\s+/);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;
    const spans = Array.from(wrap.querySelectorAll<HTMLSpanElement>('[data-w]'));
    let raf = 0;

    const update = () => {
      raf = 0;
      const el = targetRef?.current ?? wrap;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.9;
      const end = Math.max(0, vh - rect.height);
      const p = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, start - end)));
      const n = spans.length;
      spans.forEach((s, i) => {
        const local = Math.min(1, Math.max(0, p * n - i * 0.85));
        s.style.color = `color-mix(in oklab, var(--aur-ink) ${(local * 100).toFixed(1)}%, var(--aur-grey))`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [targetRef, text]);

  return (
    <span ref={wrapRef} data-ink="">
      {words.map((w, i) => (
        <span key={`${w}-${i}`} data-w="" style={{ color: 'var(--aur-grey)', transition: 'color 120ms linear' }}>
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}