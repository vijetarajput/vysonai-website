import { useRef } from 'react';
import { products } from '@/mocks/products';
import { productStills, gridEditorial, holidayGarland } from '@/mocks/site';

/* Bulb positions follow the garland's soft sag (left %, top % of garland strip). */
const bulbs = [
  { l: 8, t: 34 }, { l: 22, t: 52 }, { l: 37, t: 63 }, { l: 50, t: 66 },
  { l: 63, t: 63 }, { l: 78, t: 52 }, { l: 92, t: 34 },
];
import useRedThread from './useRedThread';

interface Props { onOpen: (i: number) => void }

const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;

/*
 * Strict hidden grid (desktop): 12 cols × 3 rows, 24px gutter, 96px row gap.
 *  Row 1 : ■■■■■■ L P0 [1–6]   · · · [7–9]   ■■■ S P1 [10–12]
 *  Row 2 : ■■■ S edit [1–3]    · · · [4–6]   ■■■■ M P2 [7–10]  · · [11–12]
 *  Row 3 : · · · · · · · · [1–8]              ■■■■ M P3 [9–12]
 * The red thread runs through the empty cells; `anchor` = the card edge
 * that faces open space, where the thread touches and tucks behind.
 */
type Scale = 'L' | 'M' | 'S';

const scaleAspect: Record<Scale, string> = { L: 'aspect-[4/3]', M: 'aspect-[4/5]', S: 'aspect-[4/5]' };

const placement: { scale: Scale; cls: string; anchor: 'left' | 'right' }[] = [
  { scale: 'L', cls: 'col-span-2 md:col-start-1 md:col-span-6 md:row-start-1', anchor: 'right' },
  { scale: 'S', cls: 'col-span-1 md:col-start-10 md:col-span-3 md:row-start-1', anchor: 'left' },
  { scale: 'M', cls: 'col-span-1 md:col-start-7 md:col-span-4 md:row-start-2', anchor: 'left' },
  { scale: 'M', cls: 'col-span-2 sm:col-span-1 md:col-start-9 md:col-span-4 md:row-start-3', anchor: 'left' },
];

export default function FeaturedProducts({ onOpen }: Props) {
  const fieldRef = useRef<HTMLDivElement>(null);
  const svgsRef = useRef<SVGSVGElement[]>([]);
  const pathsRef = useRef<SVGPathElement[]>([]);
  const gradsRef = useRef<SVGLinearGradientElement[]>([]);
  useRedThread({ field: fieldRef, svgs: svgsRef, paths: pathsRef, gradients: gradsRef });

  const setPath = (i: number) => (el: SVGPathElement | null) => { if (el) pathsRef.current[i] = el; };
  const setSvg = (i: number) => (el: SVGSVGElement | null) => { if (el) svgsRef.current[i] = el; };
  const setGrad = (i: number) => (el: SVGLinearGradientElement | null) => { if (el) gradsRef.current[i] = el; };
  const maxDiscount = Math.max(...products.map((p) => p.discount));

  const ribbonGrad = (i: number, id: string) => (
    <linearGradient ref={setGrad(i)} id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="1000">
      <stop offset="0" stopColor="#86203C" />
      <stop offset="0.4" stopColor="#B0304E" />
      <stop offset="0.75" stopColor="#C83A58" />
      <stop offset="1" stopColor="#E36A83" />
    </linearGradient>
  );

  const card = (i: number) => {
    const p = products[i];
    const { scale, cls, anchor } = placement[i];
    // Promotion comes only from product data; 0 = not configured yet.
    const promoLabel = p.discount > 0 ? `−${p.discount}%` : 'Offer TBC';
    return (
      <article
        key={p.id}
        className={`aur-product-node aur-promo-card relative min-w-0 self-start ${cls}`}
        data-node-index={i}
        data-node-scale={scale}
        data-product-id={p.id}
        data-promo-anchor={anchor}
        data-promo-configured={p.discount > 0 ? 'true' : 'pending'}
      >
        <a href={`#${p.id}`} onClick={(e) => { e.preventDefault(); onOpen(i); }} className="group block cursor-pointer">
          <div className="aur-promo-media relative" data-promo-media>
            <div className={`w-full ${scaleAspect[scale]} bg-soft overflow-hidden`}>
              <img loading="lazy" decoding="async" src={productStills[i]} alt={`${p.name} in recycled 18k gold`} title={`${p.name} ${p.type}`} className="aur-blend w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="aur-garland" aria-hidden="true">
              <img loading="lazy" decoding="async" src={holidayGarland} alt="" className="aur-garland-img" />
              {bulbs.map((b, k) => (
                <span key={`${b.l}-${b.t}`} className="aur-bulb" style={{ left: `${b.l}%`, top: `${b.t}%`, animationDelay: `${(k * 0.37) % 1.6}s` }} />
              ))}
            </div>
            <span className={`aur-promo-tag ${anchor === 'left' ? 'is-right' : 'is-left'}`}>
              <span className="aur-promo-tag-k">Holiday edit</span>
              <span className="aur-promo-tag-v">{promoLabel}</span>
            </span>
          </div>
          <div data-promo-text>
            <div className="flex justify-between gap-[var(--s-16)] mt-[var(--s-16)]">
              <div className="min-w-0">
                <span className="aur-micro t-mute block mb-[var(--s-8)]">{String(i + 1).padStart(2, '0')}</span>
                <h3 className={`aur-micro ${scale === 'L' ? 'md:text-[13px]' : ''}`}>{p.name}</h3>
                <p className="aur-micro t-mute">{p.type} collection</p>
              </div>
              <div className="text-right whitespace-nowrap self-end">
                <p className="aur-micro">{fmt(p.promoPrice)}</p>
                <p className="aur-micro t-mute line-through">{fmt(p.originalPrice)}</p>
              </div>
            </div>
            <div className="flex justify-between mt-[var(--s-8)]">
              {p.discount > 0 ? <p className="aur-micro t-red">Holiday −{p.discount}%</p> : <span />}
              <span className="aur-micro opacity-0 group-hover:opacity-100 transition-opacity">View →</span>
            </div>
          </div>
        </a>
      </article>
    );
  };

  return (
    <section id="products" className="relative overflow-hidden aur-sec-dense">
      <span className="aur-ghost absolute right-[-4%] top-[46%] text-[30vw]" aria-hidden="true">Gift</span>
      <div className="aur-wrap relative">
        <div className="aur-grid items-end gap-y-[var(--s-8)]">
          <p className="aur-micro md:!col-span-12 mb-[var(--s-16)]">04 — Featured products · // AU.000.11.26</p>
          <h2 className="aur-h md:!col-span-8 text-[32px] md:text-[46px]">You were always</h2>
          <h2 className="aur-h md:!col-start-3 md:!col-span-8 text-[32px] md:text-[46px]">going to pick this one</h2>
          <p className="aur-micro hidden md:block md:!col-start-11 md:!col-span-2 text-right">Holiday edit — 4 pieces</p>
        </div>

        <div ref={fieldRef} className="relative mt-[var(--s-96)] md:mt-[var(--s-128)]" data-redline-field>
          <svg ref={setSvg(0)} className="aur-thread absolute inset-0 w-full h-full pointer-events-none z-0" aria-hidden="true">
            <defs>
              {ribbonGrad(0, 'aurRibbon0')}
              {ribbonGrad(1, 'aurRibbon1')}
              {ribbonGrad(2, 'aurRibbon2')}
            </defs>
            <path ref={setPath(0)} className="aur-ribbon" stroke="url(#aurRibbon0)" />
            <path ref={setPath(1)} className="aur-ribbon" stroke="url(#aurRibbon1)" />
            <path ref={setPath(2)} className="aur-ribbon" stroke="url(#aurRibbon2)" />
          </svg>

          <div className="relative z-10 grid grid-cols-2 md:grid-cols-12 gap-x-[var(--s-16)] md:gap-x-[24px] gap-y-[var(--s-48)] md:gap-y-[96px]">
            {card(0)}
            {card(1)}
            <figure className="aur-editorial-node col-span-1 min-w-0 self-start md:col-start-1 md:col-span-3 md:row-start-2" data-node-type="editorial">
              <div className="w-full aspect-[3/4]" data-thread-occluder>
                <img loading="lazy" decoding="async" src={gridEditorial} alt="Stacked AURÉLE ring and cuff worn together" title="AURÉLE stacking editorial" className="w-full h-full object-cover object-top" />
              </div>
              <figcaption className="mt-[var(--s-16)]">
                <p className="aur-micro t-berry">Editorial</p>
                <p className="aur-micro t-mute">Stack the ring and cuff — the most gifted pair of the season.</p>
              </figcaption>
            </figure>
            {card(2)}
            <div className="col-span-2 min-w-0 self-start md:col-start-1 md:col-span-6 md:row-start-3 md:pt-[var(--s-48)]">
              <p className="aur-micro mb-[var(--s-16)]">05 — More to unwrap · // Holiday edit</p>
              <h3 className="aur-h text-[24px] md:text-[32px]">Gifts, gently</h3>
              <h3 className="aur-h text-[24px] md:text-[32px] md:pl-[16.66%]">reduced</h3>
              <p className="aur-micro t-mute mt-[var(--s-16)] max-w-[300px]">
                {`Up to −${maxDiscount}% across selected pieces this season — follow the ribbon.`}
              </p>
            </div>
            {card(3)}
          </div>

        </div>
      </div>
    </section>
  );
}