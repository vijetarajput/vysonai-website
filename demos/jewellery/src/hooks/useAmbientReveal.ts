import { useEffect } from 'react';

/*
 * Global micro-motion: auto-tags text and images inside a scope.
 *  - Text  → "ink brush": a feathered mask sweeps across while blur settles.
 *  - Image → "gift paper": the frame opens from a centre seam, colour warms in.
 * Images start clipped to zero width, so visibility is measured on the
 * (unclipped) parent box instead of the image itself. A geometry-based
 * fallback check also runs on scroll so nothing can stay hidden.
 */
const TEXT_SEL = 'h1, h2, h3, h4, p, figcaption, blockquote';
const SKIP_SEL = '[data-no-reveal], [data-ink], .aur-ghost, .aur-promo-tag, .aur-garland';

export default function useAmbientReveal(scopeSelector: string) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const scope = document.querySelector<HTMLElement>(scopeSelector);
    if (!scope) return undefined;

    // watched box → elements to reveal
    const targets = new Map<Element, HTMLElement[]>();

    const reveal = (box: Element, k: number) => {
      const els = targets.get(box);
      if (!els) return;
      els.forEach((el) => {
        el.style.setProperty('--rv-delay', `${Math.min(k, 6) * 90}ms`);
        el.classList.add('is-in');
      });
      targets.delete(box);
      io.unobserve(box);
    };

    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, k) => reveal(e.target, k));
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0 });

    const watch = (box: Element, el: HTMLElement) => {
      const list = targets.get(box);
      if (list) list.push(el);
      else { targets.set(box, [el]); io.observe(box); }
    };

    // Fallback: anything whose box is above the bottom of the viewport gets revealed.
    let raf = 0;
    const sweep = () => {
      raf = 0;
      const vh = window.innerHeight;
      let k = 0;
      targets.forEach((_, box) => {
        const r = box.getBoundingClientRect();
        if (r.top < vh * 0.96 && (r.width > 0 || r.height > 0)) { reveal(box, k); k += 1; }
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(sweep); };

    const tag = () => {
      scope.querySelectorAll<HTMLElement>(TEXT_SEL).forEach((el) => {
        if (el.dataset.rv || el.closest(SKIP_SEL) || el.querySelector('[data-ink]') || !el.textContent?.trim()) return;
        el.dataset.rv = 'text';
        watch(el, el);
      });
      scope.querySelectorAll<HTMLImageElement>('img').forEach((el) => {
        if (el.dataset.rv || el.closest(SKIP_SEL)) return;
        el.dataset.rv = 'img';
        watch(el.parentElement ?? el, el);
      });
      onScroll();
    };
    tag();
    const mo = new MutationObserver(tag);
    mo.observe(scope, { childList: true, subtree: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      io.disconnect(); mo.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [scopeSelector]);
}