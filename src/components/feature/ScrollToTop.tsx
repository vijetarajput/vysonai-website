import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** How long to wait for a linked section while its page is still loading. */
const SECTION_WAIT_MS = 5000;

/**
 * On every navigation, scroll the window back to the very top, or to the
 * section named in the address. Mounted once inside <BrowserRouter>.
 */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const scrollToSection = () => {
      const target = hash ? document.getElementById(hash.slice(1)) : null;
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return Boolean(target);
    };

    let observer: MutationObserver | undefined;
    let timeout: number | undefined;

    // Defer to next frame so layout has rendered before scrolling
    const frame = requestAnimationFrame(() => {
      if (scrollToSection()) return;
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      if (!hash) return;
      // Pages load as separate chunks, so the section may not be there yet.
      observer = new MutationObserver(() => {
        if (scrollToSection()) observer?.disconnect();
      });
      observer.observe(document.body, { childList: true, subtree: true });
      timeout = window.setTimeout(() => observer?.disconnect(), SECTION_WAIT_MS);
    });

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.clearTimeout(timeout);
    };
    // `key` changes on every click, so choosing the same section again scrolls back to it.
  }, [pathname, hash, key]);

  return null;
}
