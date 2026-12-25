import { useEffect, useRef, useState } from 'react';
import { categories, categoryDetails } from '@/mocks/site';
import { scrollToY } from '@/hooks/useSmoothScroll';

interface Props { onOpen: (i: number) => void }

/*
 * Pinned scroll: the section is N screens tall, the content sticks to the viewport.
 * Scroll progress steps through the categories one by one — name turns plum, photo crossfades.
 */
export default function Categories({ onOpen }: Props) {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const cat = categories[active];
  const n = categories.length;

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const p = Math.min(0.9999, Math.max(0, -rect.top / scrollable));
      setActive(Math.floor(p * n));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [n]);

  const goTo = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    scrollToY(top + ((i + 0.5) / n) * scrollable);
  };

  return (
    <section ref={sectionRef} id="categories" className="aur-sec-light relative !py-0" style={{ height: `${n * 100}vh` }}>
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="aur-wrap w-full">
          <div className="aur-grid">
            <nav className="md:!col-span-5" aria-label="Shop by category">
              <p className="aur-micro mb-[var(--s-24)]">0{active + 1} / 0{n}</p>
              <p className="aur-h text-[34px] md:text-[48px] leading-[1.02] t-grey">Categories</p>
              <ul>
                {categories.map((c, i) => (
                  <li key={c.name}>
                    <a
                      href={`#${c.name.toLowerCase()}`}
                      onClick={(e) => { e.preventDefault(); if (i === active) onOpen(c.product); else goTo(i); }}
                      className={`aur-h flex items-baseline gap-[var(--s-16)] text-[34px] md:text-[48px] leading-[1.02] cursor-pointer transition-colors duration-500 ${i === active ? 't-plum' : 't-mute hover:text-[#161318]'}`}
                    >
                      {c.name}
                      <span className={`aur-micro t-ink transition-opacity duration-500 ${i === active ? 'opacity-100' : 'opacity-0'}`}>→ Shop</span>
                    </a>
                  </li>
                ))}
              </ul>
              <button type="button" onClick={() => onOpen(cat.product)} className="aur-micro mt-[var(--s-32)] cursor-pointer whitespace-nowrap border-b b-ink pb-1 hover:opacity-60">
                Shop {cat.name}
              </button>
            </nav>

            <div className="md:!col-start-7 md:!col-span-4 mt-[var(--s-32)] md:mt-[calc(var(--s-24)+14px)]">
              <div className="relative w-full aspect-[4/5] max-h-[62vh] bg-soft overflow-hidden" data-no-reveal>
                {categories.map((c, i) => (
                  <img
                    loading="lazy"
                    decoding="async"
                    key={c.image}
                    src={c.image}
                    alt={`AURÉLE ${c.name} worn on model`}
                    title={`AURÉLE ${c.name}`}
                    className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-out ${i === active ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.04]'}`}
                  />
                ))}
              </div>
              <p className="aur-micro mt-[var(--s-16)]">// AU.11.2026 — {cat.name}, recycled 18k gold</p>
            </div>

            <div className="md:!col-start-11 md:!col-span-2 hidden md:flex flex-col justify-end pb-[calc(var(--s-16)+14px)]">
              <div className="relative w-full aspect-square overflow-hidden" data-no-reveal>
                {categoryDetails.map((src, i) => (
                  <img
                    loading="lazy"
                    decoding="async"
                    key={src}
                    src={src}
                    alt={`AURÉLE ${categories[i]?.name ?? ''} gold detail`}
                    title={`AURÉLE ${categories[i]?.name ?? ''} detail`}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${i === active ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.06]'}`}
                  />
                ))}
              </div>
              <p key={cat.note} className="aur-micro mt-[var(--s-16)]">{cat.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}