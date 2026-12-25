import { useEffect, useRef, useState } from 'react';
import { chapters, heroPoster, heroVideo } from '@/mocks/site';

// seconds cut from the end of the film (the static freeze-frame tail)
const END_TRIM = 1.5;

export default function HeroDesktop() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    let raf = 0;
    let target = 0;
    let current = 0;
    let lastP = -1;
    const measure = () => {
      const el = wrapRef.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      target = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / Math.max(total, 1)));
    };
    const tick = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.0002) current = target;
      const v = videoRef.current;
      if (Math.abs(current - lastP) > 0.0002) {
        lastP = current;
        setProgress(current);
      }
      if (v && v.duration && !v.seeking) {
        const t = current * Math.max(0.1, v.duration - END_TRIM);
        if (Math.abs(v.currentTime - t) > 0.01) v.currentTime = t;
      }
      raf = requestAnimationFrame(tick);
    };
    measure();
    raf = requestAnimationFrame(tick);
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
      cancelAnimationFrame(raf);
    };
  }, []);

  const n = chapters.length;
  const active = Math.min(n - 1, Math.floor(progress * n));
  const titleOpacity = (i: number) => {
    const local = progress * n - i;
    if (local < 0 || local > 1) return 0;
    const inV = i === 0 ? 1 : Math.min(1, Math.max(0, (local - 0.08) / 0.12));
    const outEnd = i === 0 ? 0.12 : 0.5;
    const outV = Math.min(1, Math.max(0, (outEnd - local) / 0.1));
    return Math.min(inV, outV);
  };
  const fade = Math.min(1, progress / 0.04);
  const posterOpacity = videoReady ? 1 - fade * fade * (3 - 2 * fade) : 1;

  return (
    <div ref={wrapRef} className="relative h-[800vh]">
      <section className="sticky top-0 h-[100svh] min-h-[880px] w-full overflow-hidden bg-foreground-950">
        <video
          ref={videoRef}
          src={heroVideo}
          muted
          playsInline
          preload="auto"
          aria-label="ATELIER NOIR residential interior walkthrough"
          onLoadedData={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover ${videoReady ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          aria-hidden={posterOpacity === 0}
          className="hero-poster absolute inset-0 overflow-hidden pointer-events-none"
          style={{ opacity: posterOpacity }}
        >
          <img
            src={heroPoster}
            alt="Warm minimalist living room at dusk by ATELIER NOIR, Ahmedabad"
            title="ATELIER NOIR interior architecture, Ahmedabad"
            className="w-full h-full object-cover object-right"
          />
        </div>
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/30 to-transparent" />

        {chapters.map((c, i) => {
          const Heading = i === 0 ? 'h1' : 'h2';
          return (
            <div
              key={c.dot}
              className="absolute inset-0 w-full px-12 flex flex-col justify-center pointer-events-none"
              style={{ opacity: titleOpacity(i), transform: `translateY(${(1 - titleOpacity(i)) * 24}px)` }}
              aria-hidden={titleOpacity(i) === 0}
            >
              <Heading className="t-hero text-background-50 w-full">
                <span className="block pl-[12%]">{c.title[0]}</span>
                <span className="block text-right pr-[10%] mt-[0.35em]">{c.title[1]}</span>
              </Heading>
              <p className="t-body mt-14 max-w-[380px] ml-[12%] text-background-50/90">{c.sub}</p>
            </div>
          );
        })}

        <span className="mono absolute left-12 bottom-8 text-background-50/80">Scroll</span>

        <nav aria-label="Scene index" className="flex absolute right-12 bottom-8 flex-row gap-8">
          {chapters.map((c, i) => (
            <span
              key={c.dot}
              className={`mono flex items-center gap-3 transition-colors duration-500 ${active === i ? 'text-background-50' : 'text-background-50/45'}`}
            >
              <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <span className={active === i ? 'u-line' : ''}>{c.dot}</span>
            </span>
          ))}
        </nav>

        <div className="absolute left-0 bottom-0 w-full h-px bg-background-50/15">
          <div className="h-full bg-background-50" style={{ width: `${progress * 100}%` }} />
        </div>
      </section>
    </div>
  );
}