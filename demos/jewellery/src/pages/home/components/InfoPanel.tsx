import type { MutableRefObject, RefObject } from 'react';
import { products } from '@/mocks/products';

interface InfoPanelProps {
  panelRef: RefObject<HTMLDivElement | null>;
  introRef: RefObject<HTMLDivElement | null>;
  productRefs: MutableRefObject<(HTMLDivElement | null)[]>;
  onOpen: (i: number) => void;
  onAdd: (i: number) => void;
}

const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;
const pad = 'px-4 md:px-[var(--aur-margin)] lg:pr-[var(--s-96)]';

export default function InfoPanel({ panelRef, introRef, productRefs, onOpen, onAdd }: InfoPanelProps) {
  return (
    <div
      ref={panelRef}
      data-ink-panel
      className="absolute z-40 left-0 right-0 bottom-0 h-1/2 md:h-full md:top-0 md:right-auto md:w-1/2 bg-white t-ink will-change-transform"
      style={{ transform: 'translate3d(0,100%,0)' }}
    >
      <div className="relative h-full w-full">
        <div ref={introRef} className={`absolute inset-0 ${pad} flex flex-col justify-center opacity-0`}>
          <h2 className="aur-h text-[36px] md:text-[56px] lg:text-[68px]">
            Four gifts,<br /><span className="md:pl-[1.4em]">one red box</span>
          </h2>
          <p className="text-[13px] md:text-[15px] leading-[1.55] text-[#161318]/75 mt-[var(--s-24)] max-w-[420px]">
            Until 24 December, the season&apos;s signature pieces are offered at up to <strong className="font-semibold t-red">−25%</strong>, each delivered in our lacquered gift box.
          </p>
          <div className="flex flex-wrap items-center gap-x-[var(--s-24)] gap-y-[var(--s-8)] mt-[var(--s-32)] aur-micro t-mute">
            <span>+ Complimentary engraving</span>
            <span>+ Delivered by 23 Dec</span>
          </div>
        </div>

        {products.map((p, i) => (
          <div
            key={p.id}
            ref={(el) => { productRefs.current[i] = el; }}
            className={`absolute inset-0 ${pad} flex flex-col justify-center opacity-0`}
            style={{ visibility: 'hidden' }}
          >
            <div className="max-w-[460px] w-full">
              <p className="aur-micro t-red flex items-center gap-[var(--s-8)]">
                <span className="tabular-nums">{p.index}</span>
                <span className="w-6 h-px bg-current" />
                <span>{p.type}</span>
              </p>
              <h3 className="aur-h text-[32px] md:text-[52px] lg:text-[60px] leading-[0.92] mt-[var(--s-16)]">{p.name}</h3>
              <p className="text-[14px] md:text-[15px] leading-[1.6] text-[#161318]/70 mt-[var(--s-16)] md:mt-[var(--s-24)] hidden sm:block">{p.description}</p>

              <div className="mt-[var(--s-24)] md:mt-[var(--s-32)] border-t border-[#161318]/10 pt-[var(--s-16)] md:pt-[var(--s-24)] flex flex-wrap items-end justify-between gap-[var(--s-16)]">
                <div>
                  <p className="aur-micro t-mute">Holiday price</p>
                  <div className="flex items-baseline gap-[var(--s-8)] mt-1">
                    <p className="aur-h text-[26px] md:text-[34px] tabular-nums">{fmt(p.promoPrice)}</p>
                    <p className="text-[13px] t-mute line-through tabular-nums">{fmt(p.originalPrice)}</p>
                    <span className="aur-micro px-2 py-1 bg-[#93243F] text-white">−{p.discount}%</span>
                  </div>
                </div>
                <p className="aur-micro t-mute text-right max-w-[200px] hidden md:block">{p.material}</p>
              </div>

              <div className="mt-[var(--s-24)] md:mt-[var(--s-32)] flex flex-col sm:flex-row gap-[var(--s-8)]">
                <button
                  type="button"
                  onClick={() => onOpen(i)}
                  className="group/btn flex-1 h-12 md:h-[52px] px-6 bg-[#93243F] text-white flex items-center justify-between gap-4 cursor-pointer whitespace-nowrap transition-colors duration-300 hover:bg-[#7A1C33]"
                >
                  <span className="aur-micro text-[11px]">Shop now</span>
                  <span className="w-4 h-4 flex items-center justify-center transition-transform duration-300 group-hover/btn:translate-x-1"><i className="ri-arrow-right-line text-base" /></span>
                </button>
                <button
                  type="button"
                  onClick={() => onAdd(i)}
                  className="h-12 md:h-[52px] px-5 border border-[#161318]/20 text-[#161318] flex items-center justify-center gap-[var(--s-8)] cursor-pointer whitespace-nowrap transition-colors duration-300 hover:border-[#161318] hover:bg-[#161318]/[0.03]"
                >
                  <span className="w-4 h-4 flex items-center justify-center"><i className="ri-gift-line text-sm" /></span>
                  <span className="aur-micro text-[11px]">Add to gift bag</span>
                </button>
              </div>
              <p className="aur-micro t-mute mt-[var(--s-16)] flex flex-wrap gap-x-[var(--s-16)] gap-y-1">
                <span>Complimentary engraving</span>
                <span>Gift-wrapped in the red box</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}