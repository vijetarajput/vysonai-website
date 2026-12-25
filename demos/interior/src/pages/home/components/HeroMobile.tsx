import { useEffect, useState } from 'react';
import { chapters } from '@/mocks/site';

const HOLD = 6000;

export default function HeroMobile() {
  const n = chapters.length;
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % n);
      setCycle((c) => c + 1);
    }, HOLD);
    return () => window.clearInterval(id);
  }, [n]);

  const select = (i: number) => {
    setIndex(i);
    setCycle((c) => c + 1);
  };

  const chapter = chapters[index];
  const Heading = index === 0 ? 'h1' : 'h2';

  return (
    <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-foreground-950">
      <div className="absolute inset-0">
        {chapters.map((c, i) => (
          <img
            key={c.dot}
            src={c.image}
            alt={`${c.stamp} — ATELIER NOIR interior architecture, Ahmedabad`}
            title={`${c.stamp} — ATELIER NOIR`}
            className={`hero-frame ${i === index ? 'is-active' : ''}`}
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute -inset-1/4"
        style={{ background: 'radial-gradient(58% 42% at 50% 62%, oklch(var(--accent-500) / 0.5), transparent 72%)' }}
      />

      <div className="absolute inset-0 bg-foreground-950/45" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-foreground-950/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-foreground-950/85 to-transparent" />

      <div className="relative z-10 flex h-full w-full flex-col justify-end px-6 pb-12">
        <div key={cycle} className="fade-up">
          <p className="mono mb-5 text-background-50/60">
            {String(index + 1).padStart(2, '0')} — {chapter.stamp}
          </p>
          <Heading className="t-h2 text-background-50">
            <span className="block">{chapter.title[0]}</span>
            <span className="mt-1 block text-right">{chapter.title[1]}</span>
          </Heading>
          <p className="t-body mt-6 max-w-[32ch] text-background-50/85">{chapter.sub}</p>
        </div>

        <div className="mt-9 flex items-center gap-2.5">
          {chapters.map((c, i) => (
            <button
              key={c.dot}
              type="button"
              onClick={() => select(i)}
              aria-label={`Show ${c.stamp}`}
              aria-current={i === index ? 'true' : undefined}
              className="relative h-[3px] flex-1 cursor-pointer overflow-hidden rounded-full bg-background-50/25"
            >
              <span
                key={i === index ? `bar-${cycle}` : `bar-${i}`}
                className={`absolute inset-y-0 left-0 rounded-full bg-background-50 ${
                  i === index ? 'hero-bar' : i < index ? 'w-full' : 'w-0'
                }`}
                style={i === index ? { animationDuration: `${HOLD}ms` } : undefined}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}