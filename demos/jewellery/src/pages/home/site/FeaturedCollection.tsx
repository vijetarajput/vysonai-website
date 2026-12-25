import { featured } from '@/mocks/site';
import useParallax from '@/hooks/useParallax';

interface Props { onOpen: (i: number) => void }

/*
 * Grid map: text column cols 1–5 (title top, detail + copy anchored to the
 * main image's bottom edge); main image cols 6–12, full height.
 */
export default function FeaturedCollection({ onOpen }: Props) {
  const detailRef = useParallax<HTMLImageElement>(0.05);
  const heroRef = useParallax<HTMLImageElement>(0.06);
  return (
    <section id="collection" className="aur-sec-focus">
      <div className="aur-wrap">
        <div className="aur-grid">
          <div className="md:!col-span-5 flex flex-col justify-between gap-[var(--s-64)]">
            <div>
              <p className="aur-micro mb-[var(--s-24)] t-berry">The Arc Collection — 2026</p>
              <h2 className="aur-h text-[38px] md:text-[54px] lg:text-[68px]">
                {featured.title[0]}<br />{featured.title[1]}
              </h2>
              <div className="flex flex-wrap gap-x-[var(--s-24)] gap-y-[var(--s-8)] mt-[var(--s-24)] aur-micro t-mute">
                {featured.meta.map((m) => <span key={m}>{m}</span>)}
              </div>
            </div>

            <div className="grid grid-cols-5 gap-[var(--aur-gap)] items-end">
              <div className="col-span-2 w-full aspect-[4/5] bg-soft overflow-hidden">
                <img loading="lazy" decoding="async" ref={detailRef} src={featured.detail} alt="Arc cuff bracelet detail in 18k gold" title="Arc Cuff Bracelet detail" className="aur-blend w-full h-full object-cover object-top" />
              </div>
              <div className="col-span-3 flex flex-col gap-[var(--s-24)]">
                <p className="aur-micro t-mute">01 — Detail</p>
                <p className="aur-micro">{featured.text}</p>
                <a
                  href="#products"
                  onClick={(e) => { e.preventDefault(); onOpen(3); }}
                  className="aur-micro self-start cursor-pointer whitespace-nowrap border-b b-ink pb-1 hover:opacity-60 transition-opacity"
                >
                  Shop the Arc Cuff
                </a>
              </div>
            </div>
          </div>

          <div className="md:!col-start-6 md:!col-span-7 mt-[var(--s-48)] md:mt-0 relative w-full h-[480px] md:h-[640px] lg:h-[760px] aur-plum-tile overflow-hidden">
            <img loading="lazy" decoding="async" ref={heroRef} src={featured.hero} alt="Arc cuff bracelet in recycled 18k gold" title="AURÉLE Arc Cuff Bracelet" className="w-full h-full object-cover object-top" />
            <span className="absolute left-[var(--s-24)] bottom-[var(--s-24)] aur-micro text-white">Arc Cuff — Recycled 18k gold</span>
          </div>
        </div>
      </div>
    </section>
  );
}