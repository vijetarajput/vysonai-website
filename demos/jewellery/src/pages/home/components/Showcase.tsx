import type { MutableRefObject, RefObject } from 'react';
import { products } from '@/mocks/products';

interface ShowcaseProps {
  cardRefs: MutableRefObject<(HTMLAnchorElement | null)[]>;
  dotsRef: RefObject<HTMLDivElement | null>;
  dotRefs: MutableRefObject<(HTMLButtonElement | null)[]>;
  onOpen: (i: number) => void;
  onJump: (i: number) => void;
}

export default function Showcase({ cardRefs, dotsRef, dotRefs, onOpen, onJump }: ShowcaseProps) {
  return (
    <div className="absolute inset-0 z-[45] pointer-events-none" data-product-shop>
      {products.map((p, i) => (
        <a
          key={p.id}
          href={`#${p.id}`}
          ref={(el) => { cardRefs.current[i] = el; }}
          onClick={(e) => { e.preventDefault(); onOpen(i); }}
          className="aur-glass group absolute left-0 top-0 w-[26vh] h-[34vh] md:w-[56vh] md:h-[72vh] cursor-pointer will-change-transform"
          style={{ visibility: 'hidden' }}
          aria-label={`View ${p.name}`}
        >
          <span className="aur-glass-sheen" aria-hidden="true" />
          <div className="absolute inset-0 z-[2] px-[10%] pt-[16%] pb-[20%] flex items-center justify-center">
            <img src={p.cutoutImage} alt={p.name} title={`${p.name} — AURÉLE holiday gold jewelry`} className="w-full h-full object-contain object-center transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="absolute inset-x-0 top-0 z-[3] flex items-start justify-between px-3 pt-3 md:px-6 md:pt-5 text-white">
            <span className="aur-micro text-white/80 whitespace-nowrap">{p.index} / 0{products.length}</span>
            <span className="aur-micro text-white/80 whitespace-nowrap hidden sm:inline">{p.type}</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 z-[3] px-3 pb-3 md:px-6 md:pb-6 text-white">
            <span className="block h-px w-full bg-gradient-to-r from-white/50 via-white/20 to-transparent mb-2 md:mb-4" />
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="aur-h text-[13px] md:text-[22px] leading-[1] truncate">{p.name}</p>
                <p className="aur-micro text-white/65 mt-1 md:mt-2 hidden sm:block">18k recycled gold · Holiday edit</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="aur-micro text-white/55 line-through hidden md:inline tabular-nums">${p.originalPrice.toLocaleString('en-US')}</span>
                <span className="text-[11px] md:text-[13px] font-semibold tabular-nums">${p.promoPrice.toLocaleString('en-US')}</span>
                <span className="aur-micro px-1.5 py-1 bg-white text-[#93243F] whitespace-nowrap">−{p.discount}%</span>
              </div>
            </div>
          </div>
        </a>
      ))}

      <div ref={dotsRef} className="absolute right-4 md:right-[var(--s-32)] top-1/2 -translate-y-1/2 flex flex-col items-center gap-[var(--s-8)] opacity-0">
        {products.map((p, i) => (
          <button
            key={p.id}
            type="button"
            ref={(el) => { dotRefs.current[i] = el; }}
            onClick={() => onJump(i)}
            aria-label={`Go to ${p.name}`}
            className="whitespace-nowrap cursor-pointer w-[3px] h-2 bg-white transition-all duration-300"
          />
        ))}
      </div>
    </div>
  );
}