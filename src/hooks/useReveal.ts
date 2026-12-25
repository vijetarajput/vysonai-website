import { useEffect } from 'react';

const SELECTOR = '[data-reveal], [data-reveal-stagger]';

/**
 * Global IntersectionObserver-based reveal animation activator.
 * Any element with [data-reveal] gets the `is-visible` class added when
 * it scrolls into view. Children with .stagger-child auto-animate via CSS.
 *
 * Mount once near the app root.
 *
 * Pages are code-split, so their sections can mount well after this effect
 * has already run (slow network, cold CDN cache, client-side navigation).
 * A MutationObserver picks up those late nodes so they are always revealed
 * and never stay stuck at opacity: 0.
 */
export default function useReveal() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const revealNow = (el: HTMLElement) => {
      el.classList.add('is-visible');
    };

    const initStagger = (el: HTMLElement) => {
      if (!el.hasAttribute('data-reveal-stagger')) return;
      const kids = el.querySelectorAll<HTMLElement>('.stagger-child');
      kids.forEach((kid, i) => {
        if (!kid.style.getPropertyValue('--si')) {
          kid.style.setProperty('--si', String(i));
        }
      });
    };

    // No IntersectionObserver support: show everything immediately.
    if (typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        initStagger(el);
        revealNow(el);
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            revealNow(e.target as HTMLElement);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -60px 0px' },
    );

    const observe = (el: HTMLElement) => {
      if (el.classList.contains('is-visible')) return;
      initStagger(el);
      io.observe(el);
    };

    const scan = (root: HTMLElement) => {
      if (root.matches(SELECTOR)) observe(root);
      root.querySelectorAll<HTMLElement>(SELECTOR).forEach(observe);
    };

    document.querySelectorAll<HTMLElement>(SELECTOR).forEach(observe);

    // Catch sections that mount after this effect (lazy-loaded route chunks).
    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType === 1) scan(node as HTMLElement);
        });
      });
    });

    mo.observe(document.body, { childList: true, subtree: true });

    // Safety net: if an element is already taller than the viewport or the
    // observer entry never fires, reveal anything sitting in view after paint.
    const fallback = window.setTimeout(() => {
      document
        .querySelectorAll<HTMLElement>(`${SELECTOR}:not(.is-visible)`)
        .forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            initStagger(el);
            revealNow(el);
            io.unobserve(el);
          }
        });
    }, 400);

    return () => {
      clearTimeout(fallback);
      mo.disconnect();
      io.disconnect();
    };
  }, []);
}