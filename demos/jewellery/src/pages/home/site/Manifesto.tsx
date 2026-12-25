import { useRef } from 'react';
import { manifesto } from '@/mocks/site';
import ScrollInkText from './ScrollInkText';
import useParallax from '@/hooks/useParallax';

/*
 * Grid map (12 col):
 * row 1 — label + heading cols 1–8 (overlaps chain by ~2 cols, z-10)
 * chain  — cols 6–12, spans rows 1–2 (dominant object)
 * row 2 — portrait cols 1–3, founder + body cols 4–5, bottoms share one baseline
 */
export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useParallax<HTMLImageElement>(0.06);
  return (
    <section ref={sectionRef} id="about" className="relative overflow-hidden aur-sec-open">
      <span className="aur-ghost absolute left-[4%] top-[34%] text-[34vw] md:text-[24vw]" aria-hidden="true">Auréle</span>
      <div className="aur-wrap relative">
        <div className="aur-grid md:grid-rows-[auto_1fr]">
          <div className="md:!col-start-1 md:!col-span-8 md:row-start-1 relative z-10">
            <p className="aur-micro mb-[var(--s-24)]">{manifesto.label}</p>
            <h2 className="aur-h text-[34px] md:text-[54px] lg:text-[64px]">
              <ScrollInkText text={`${manifesto.lineDark} ${manifesto.lineGrey}`} targetRef={sectionRef} />
            </h2>
          </div>

          <div className="md:!col-start-6 md:!col-span-7 md:row-start-1 md:row-span-2 mt-[var(--s-48)] md:mt-[var(--s-96)]">
            <div className="w-full aspect-[5/6]">
              <img loading="lazy" decoding="async" src={manifesto.object} alt="Sculptural recycled 18k gold chain necklace" title="AURÉLE sculptural gold chain" className="aur-blend w-full h-full object-contain" />
            </div>
          </div>

          <div className="!col-span-5 md:!col-start-1 md:!col-span-3 md:row-start-2 self-end mt-[var(--s-48)] md:mt-0">
            <div className="w-full aspect-[4/5] overflow-hidden">
              <img loading="lazy" decoding="async" ref={portraitRef} src={manifesto.portrait} alt="Model wearing AURÉLE sculptural gold earrings" title="AURÉLE earrings editorial" className="w-full h-full object-cover object-top" />
            </div>
          </div>

          <div className="!col-span-7 md:!col-start-4 md:!col-span-2 md:row-start-2 self-end flex flex-col gap-[var(--s-24)] mt-[var(--s-48)] md:mt-0">
            <div>
              <p className="aur-micro">{manifesto.founder}</p>
              <p className="aur-micro t-mute">{manifesto.founderRole}</p>
            </div>
            <div className="h-px w-[var(--s-32)] bg-ink" />
            <p className="aur-micro">{manifesto.body}</p>
            <p className="aur-micro t-berry">{manifesto.body2}</p>
          </div>
        </div>
      </div>
    </section>
  );
}