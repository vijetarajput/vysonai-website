import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SplitText from '@/components/base/SplitText';
import useReveal, { reduceMotion } from '@/hooks/useReveal';
import { chapters, stats } from '@/mocks/site';

export default function Intro() {
  const ref = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useReveal(ref);

  useEffect(() => {
    if (!titleRef.current || reduceMotion()) return undefined;
    const tw = gsap.fromTo(titleRef.current.querySelectorAll('[data-split]'), { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: 'power3.out', stagger: 0.06, delay: 0.6 });
    return () => { tw.kill(); };
  }, []);

  const c = chapters[0];
  return (
    <section ref={ref} id="intro" className="px-4 md:px-12 py-24 md:py-40 bg-background-50 text-center">
      <p className="mono text-foreground-600 mb-8">Atelier Noir — Ahmedabad</p>
      <h2 ref={titleRef} className="t-h2">
        <SplitText text="Residential" />
      </h2>
      <p data-fade className="t-body mt-10 mx-auto max-w-[560px] text-foreground-800">{c.sub}</p>
      <div data-fade className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-[860px] mx-auto border-t border-foreground-950/10 pt-10">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-heading text-[32px] md:text-[44px] leading-none text-foreground-950">{s.value}</p>
            <p className="mono mt-3 text-foreground-600">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}