import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import gsap from 'gsap';
import { chapters } from '@/mocks/site';
import { reduceMotion } from '@/hooks/useReveal';

export default function ChapterSlider() {
  const [idx, setIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; moved: number } | null>(null);
  const last = chapters.length - 1;

  const go = useCallback((n: number) => setIdx(Math.max(0, Math.min(last, n))), [last]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[0] as HTMLElement | undefined;
    const w = slide ? slide.offsetWidth : 0;
    const d = reduceMotion() ? 0 : 1.1;
    gsap.to(track, { x: -idx * w, duration: d, ease: 'power3.inOut', overwrite: true });
    // image parallax + text change on the arriving slide
    const imgs = track.querySelectorAll<HTMLElement>('[data-par]');
    imgs.forEach((img, i) => gsap.to(img, { xPercent: (i - idx) * 8, duration: d, ease: 'power3.inOut', overwrite: true }));
    const texts = track.querySelectorAll<HTMLElement>('[data-txt]');
    texts.forEach((t, i) => gsap.to(t, { autoAlpha: i === idx ? 1 : 0.25, y: i === idx ? 0 : 12, duration: d * 0.8, ease: 'power2.out', overwrite: true }));
  }, [idx]);

  useEffect(() => {
    const onResize = () => setIdx((v) => v);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const onDown = (e: RPointerEvent) => { drag.current = { x: e.clientX, moved: 0 }; };
  const onUp = (e: RPointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    drag.current = null;
    if (dx < -60) go(idx + 1);
    else if (dx > 60) go(idx - 1);
  };
  const onMove = (e: RPointerEvent) => {
    const c = cursorRef.current;
    const a = areaRef.current;
    if (!c || !a) return;
    const r = a.getBoundingClientRect();
    gsap.to(c, { x: e.clientX - r.left, y: e.clientY - r.top, duration: 0.35, ease: 'power3.out' });
  };

  return (
    <section id="living" aria-label="The art of living" className="bg-accent-500 text-background-50 py-20 md:py-28 overflow-hidden">
      <div
        ref={areaRef}
        className="relative touch-pan-y md:cursor-none"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerLeave={(e) => { onUp(e); if (cursorRef.current) gsap.to(cursorRef.current, { scale: 0, duration: 0.3 }); }}
        onPointerEnter={() => { if (cursorRef.current) gsap.to(cursorRef.current, { scale: 1, duration: 0.3 }); }}
        onPointerMove={onMove}
      >
        <div ref={trackRef} className="flex will-change-transform select-none">
          {chapters.map((c, i) => (
            <article key={c.dot} className="w-[88vw] md:w-[80vw] shrink-0 px-4 md:px-10 flex flex-col md:flex-row md:items-end gap-6 md:gap-14">
              <div className="w-full md:w-[60%] h-[52vh] md:h-[72vh] max-h-[720px] overflow-hidden">
                <img data-par src={c.image} alt={c.stamp} title={`ATELIER NOIR — ${c.stamp}`} draggable={false} className="w-[116%] max-w-none -ml-[8%] h-full object-cover object-top" />
              </div>
              <div data-txt className="md:w-[28%] max-w-[340px] md:pb-4 border-t border-background-50/30 pt-6">
                <p className="mono text-background-50/75 mb-6 tabular-nums">{String(i + 1).padStart(2, '0')} — {c.dot}</p>
                <h3 className="t-h3">{c.title[0]}<br />{c.title[1]}</h3>
                <p className="t-body mt-6 text-background-50/90">{c.sub}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="md:hidden absolute right-4 top-4 z-20 flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => go(idx - 1)}
            disabled={idx === 0}
            className="w-10 h-10 rounded-full border border-background-50/50 bg-foreground-950/45 backdrop-blur-md text-background-50 flex items-center justify-center text-lg cursor-pointer disabled:opacity-30 active:bg-background-50 active:text-accent-700 transition-colors whitespace-nowrap"
          >
            <i className="ri-arrow-left-s-line" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => go(idx + 1)}
            disabled={idx === last}
            className="w-10 h-10 rounded-full border border-background-50/50 bg-foreground-950/45 backdrop-blur-md text-background-50 flex items-center justify-center text-lg cursor-pointer disabled:opacity-30 active:bg-background-50 active:text-accent-700 transition-colors whitespace-nowrap"
          >
            <i className="ri-arrow-right-s-line" />
          </button>
        </div>
        <div ref={cursorRef} aria-hidden="true" className="hidden md:flex pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 scale-0 w-20 h-20 rounded-full bg-background-50 text-accent-700 items-center justify-center mono">Drag</div>
      </div>
      <div className="px-4 md:px-10 mt-8 md:mt-10 flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2">
          <button type="button" aria-label="Previous slide" onClick={() => go(idx - 1)} disabled={idx === 0} className="w-9 h-9 rounded-full border border-background-50/50 flex items-center justify-center cursor-pointer disabled:opacity-30 hover:bg-background-50 hover:text-accent-700 transition-colors whitespace-nowrap">
            <i className="ri-arrow-left-s-line" />
          </button>
          <button type="button" aria-label="Next slide" onClick={() => go(idx + 1)} disabled={idx === last} className="w-9 h-9 rounded-full border border-background-50/50 flex items-center justify-center cursor-pointer disabled:opacity-30 hover:bg-background-50 hover:text-accent-700 transition-colors whitespace-nowrap">
            <i className="ri-arrow-right-s-line" />
          </button>
        </div>
        <div className="flex gap-2">
          {chapters.map((c, i) => (
            <button key={c.dot} type="button" aria-label={`Go to ${c.dot}`} onClick={() => go(i)} className={`h-px w-10 cursor-pointer transition-colors ${i === idx ? 'bg-background-50' : 'bg-background-50/30'}`} />
          ))}
        </div>
      </div>
    </section>
  );
}