import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { gallery } from '@/mocks/site';
import { reduceMotion } from '@/hooks/useReveal';
import GalleryOverlay from './GalleryOverlay';

const loop = [...gallery, ...gallery];

export default function HeroMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(false);
  const [openAt, setOpenAt] = useState<number | null>(null);
  const openRef = useRef(false);
  openRef.current = openAt !== null;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo('.mq-item', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power4.inOut', stagger: 0.12 });
    }, track);
    let x = 0;
    let speed = 0;
    const tick = (_t: number, dt: number) => {
      if (reduceMotion()) return;
      const target = hoverRef.current || openRef.current ? 0 : 0.035;
      speed += (target - speed) * 0.06; // eases to a stop on hover instead of snapping
      const half = track.scrollWidth / 2;
      x -= dt * speed;
      if (-x >= half) x += half;
      gsap.set(track, { x });
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); ctx.revert(); };
  }, []);

  return (
    <section aria-label="Residential gallery" className="relative w-full overflow-hidden pt-12">
      <div
        ref={trackRef}
        className="flex w-max will-change-transform"
        onMouseEnter={() => { hoverRef.current = true; }}
        onMouseLeave={() => { hoverRef.current = false; }}
      >
        {loop.map((g, i) => (
          <div
            key={`${g.src}-${i}`}
            onDoubleClick={() => setOpenAt(i % gallery.length)}
            className="mq-item group relative w-[86vw] md:w-[52.8vw] h-[62vh] md:h-[calc(100vh-150px)] min-h-[380px] shrink-0 overflow-hidden cursor-pointer select-none"
          >
            {g.type === 'video' ? (
              <video src={g.src} autoPlay muted loop playsInline preload="auto" aria-label={g.alt} className="w-full h-full object-cover object-top" />
            ) : (
              <img src={g.src} alt={g.alt} title={`ATELIER NOIR — ${g.alt}`} className="w-full h-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]" draggable={false} />
            )}
            <button
              type="button"
              onClick={() => setOpenAt(i % gallery.length)}
              aria-label="Open gallery"
              className="absolute right-4 bottom-4 flex items-center gap-2 bg-background-50 text-foreground-950 h-8 pl-2 pr-2 group-hover:pr-3 whitespace-nowrap cursor-pointer"
            >
              <span className="w-4 h-4 flex items-center justify-center"><i className="ri-add-line" /></span>
              <span className="mono max-w-0 overflow-hidden group-hover:max-w-[120px] transition-[max-width] duration-500 ease-out">
                <span className="hidden md:inline">Double Click</span><span className="md:hidden">Open</span>
              </span>
            </button>
          </div>
        ))}
      </div>
      {openAt !== null && <GalleryOverlay start={openAt} onClose={() => setOpenAt(null)} />}
    </section>
  );
}