import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Inside the scope: [data-split] words rise from their mask, [data-fade] fades up,
 * [data-clip] images uncover bottom→top. All replay when re-entering (reversible).
 */
export default function useReveal(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = scope.current;
    if (!root || reduceMotion()) return undefined;
    const ctx = gsap.context(() => {
      const trig = (el: Element) => ({ trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' });
      gsap.utils.toArray<HTMLElement>('[data-split-group]', root).forEach((g) => {
        gsap.fromTo(g.querySelectorAll('[data-split]'), { yPercent: 110 }, { yPercent: 0, duration: 1, ease: 'power3.out', stagger: 0.04, scrollTrigger: trig(g) });
      });
      gsap.utils.toArray<HTMLElement>('[data-fade]', root).forEach((el) => {
        gsap.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power2.out', scrollTrigger: trig(el) });
      });
      gsap.utils.toArray<HTMLElement>('[data-clip]', root).forEach((el) => {
        gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: trig(el) });
      });
    }, root);
    return () => ctx.revert();
  }, [scope]);
}