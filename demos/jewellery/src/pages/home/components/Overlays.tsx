import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { createPortal } from 'react-dom';

interface OverlaysProps {
  heroRef: RefObject<HTMLDivElement | null>;
  hintRef: RefObject<HTMLDivElement | null>;
  progressRef: RefObject<HTMLDivElement | null>;
  chapterRef: RefObject<HTMLSpanElement | null>;
  bagCount: number;
  onShop: () => void;
}

const navLink = 'aur-micro text-white hover:opacity-60 transition-opacity cursor-pointer whitespace-nowrap';

export default function Overlays({
  heroRef, hintRef, progressRef, chapterRef, bagCount, onShop,
}: OverlaysProps) {
  const [menu, setMenu] = useState(false);
  const inkRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Dark copy of the nav, clipped to wherever the white panel currently covers the header.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const ink = inkRef.current;
      const panel = document.querySelector<HTMLElement>('[data-ink-panel]');
      const hero = document.getElementById('top');
      // Past the hero: solid white bar with dark ink nav.
      const solid = !!hero && hero.getBoundingClientRect().bottom <= (headerRef.current?.offsetHeight ?? 64);
      if (headerRef.current) {
        headerRef.current.style.backgroundColor = solid ? 'rgba(255,255,255,0.94)' : 'transparent';
        headerRef.current.style.borderBottomColor = solid ? 'rgba(22,19,24,0.08)' : 'transparent';
      }
      if (ink) {
        const host = ink.getBoundingClientRect();
        if (solid) {
          ink.style.clipPath = 'inset(0 0 0 0)';
        } else if (panel) {
          const r = panel.getBoundingClientRect();
          const top = Math.max(0, r.top - host.top);
          const left = Math.max(0, r.left - host.left);
          const right = Math.max(0, host.right - r.right);
          const bottom = Math.max(0, host.bottom - r.bottom);
          const hidden = top >= host.height || left >= host.width || r.bottom <= host.top;
          ink.style.clipPath = hidden ? 'inset(100% 0 0 0)' : `inset(${top}px ${right}px ${bottom}px ${left}px)`;
        } else {
          ink.style.clipPath = 'inset(100% 0 0 0)';
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const bar = (
    <div className="aur-hero aur-bar">
      <div ref={inkRef} aria-hidden="true" className="fixed top-0 inset-x-0 z-[91] pointer-events-none aur-nav-ink" style={{ clipPath: 'inset(100% 0 0 0)' }}>
        <div className="relative flex items-center justify-between px-4 md:px-[var(--aur-margin)] h-14 md:h-[64px] text-[#161318]">
          <span className="aur-h text-[22px] md:text-[26px] whitespace-nowrap">AURÉLE</span>
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-[var(--s-32)]">
            <span className="aur-micro whitespace-nowrap">The Edit</span>
            <span className="aur-micro whitespace-nowrap">Jewelry</span>
            <span className="aur-micro whitespace-nowrap">Gifting</span>
            <span className="aur-micro whitespace-nowrap">Boutiques</span>
            <span className="w-px h-4 bg-[#161318]/40" />
            <span className="w-5 h-5 flex items-center justify-center"><i className="ri-search-line text-base" /></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="aur-micro hidden md:inline">Bag</span>
            <span className="relative w-9 h-9 flex items-center justify-center">
              <i className="ri-shopping-bag-line text-lg" />
              {bagCount > 0 && (
                <span className="absolute top-0 -right-0.5 min-w-4 h-4 px-1 bg-[#c83a58] text-white text-[9px] font-semibold flex items-center justify-center">{bagCount}</span>
              )}
            </span>
            <span className="md:hidden w-9 h-9 flex items-center justify-center">
              <i className={menu ? 'ri-close-line text-xl' : 'ri-menu-line text-xl'} />
            </span>
          </div>
        </div>
      </div>
      <header ref={headerRef} className="fixed top-0 inset-x-0 z-[90] bg-transparent text-white border-b border-transparent backdrop-blur-0 transition-colors duration-300">
        <nav className="relative flex items-center justify-between px-4 md:px-[var(--aur-margin)] h-14 md:h-[64px]">
          <a href="#top" className="aur-h text-[22px] md:text-[26px] text-white cursor-pointer whitespace-nowrap">AURÉLE</a>
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-[var(--s-32)]">
            <a href="#shop" onClick={(e) => { e.preventDefault(); onShop(); }} className={navLink}>The Edit</a>
            <a href="#shop" onClick={(e) => { e.preventDefault(); onShop(); }} className={navLink}>Jewelry</a>
            <a href="#about" className={navLink}>Gifting</a>
            <a href="#footer" className={navLink}>Boutiques</a>
            <span className="w-px h-4 bg-white/40" />
            <a href="#shop" onClick={(e) => { e.preventDefault(); onShop(); }} aria-label="Search the edit" className="w-5 h-5 flex items-center justify-center text-white cursor-pointer hover:opacity-60 transition-opacity"><i className="ri-search-line text-base" /></a>
          </div>
          <div className="flex items-center gap-2">
            <span className="aur-micro text-white hidden md:inline">Bag</span>
            <span className="relative w-9 h-9 flex items-center justify-center text-white">
              <i className="ri-shopping-bag-line text-lg" />
              {bagCount > 0 && (
                <span className="absolute top-0 -right-0.5 min-w-4 h-4 px-1 bg-[#c83a58] text-white text-[9px] font-semibold flex items-center justify-center">{bagCount}</span>
              )}
            </span>
            <button type="button" onClick={() => setMenu((m) => !m)} className="md:hidden w-9 h-9 flex items-center justify-center text-white cursor-pointer whitespace-nowrap" aria-label="Menu">
              <i className={menu ? 'ri-close-line text-xl' : 'ri-menu-line text-xl'} />
            </button>
          </div>
        </nav>
        {menu && (
          <div className="md:hidden bg-[#161318]/90 border-t border-white/15 px-4 py-6 flex flex-col gap-4">
            <a href="#shop" onClick={(e) => { e.preventDefault(); setMenu(false); onShop(); }} className={navLink}>The Edit</a>
            <a href="#about" onClick={() => setMenu(false)} className={navLink}>Gifting</a>
            <a href="#footer" onClick={() => setMenu(false)} className={navLink}>Boutiques</a>
          </div>
        )}
      </header>
    </div>
  );

  return (
    <>
      {createPortal(bar, document.body)}
      <div ref={heroRef} className="absolute z-50 inset-0 pointer-events-none text-white flex flex-col justify-between items-center text-center px-4 md:px-[var(--aur-margin)] pt-[13vh] md:pt-[14vh] pb-[9vh] md:pb-[11vh]">
        <div className="w-full flex flex-col items-center">
          <h1 className="font-semibold uppercase whitespace-nowrap leading-[0.9] tracking-[-0.045em] text-[clamp(30px,8.4vw,132px)]">
            Aurèle Fine Jewelry
          </h1>
          <div className="w-full max-w-[min(100%,1100px)] mt-3 md:mt-5 flex justify-between gap-4 aur-micro text-white/80 tracking-[0.3em] text-[10px] md:text-xs whitespace-nowrap">
            <span>Handcrafted in Paris</span>
            <span>Since 1924</span>
          </div>
        </div>

        <div className="w-full flex flex-col items-center">
          <div className="w-full max-w-[min(100%,1100px)] mb-3 md:mb-5 flex justify-between gap-4 aur-micro text-white/80 tracking-[0.3em] text-[10px] md:text-xs whitespace-nowrap">
            <span>The Gift Edit</span>
            <span>Until December 24</span>
          </div>
          <h2 className="font-semibold uppercase whitespace-nowrap leading-[0.9] tracking-[-0.04em] text-[clamp(22px,4.6vw,72px)]">
            Holiday Sale −25%
          </h2>
        </div>
      </div>

      <div ref={hintRef} className="absolute z-50 right-4 md:right-[var(--aur-margin)] bottom-[var(--s-48)] hidden md:flex flex-col items-end gap-[var(--s-16)] pointer-events-none">
        <span className="w-px h-12 bg-gradient-to-b from-white to-transparent animate-pulse" />
      </div>

      <div className="absolute z-50 right-4 md:right-[var(--aur-margin)] top-20 md:top-[96px] hidden items-center gap-3 pointer-events-none">
        <span ref={chapterRef} className="aur-micro text-white/75">I — The Gift</span>
      </div>
    </>
  );
}