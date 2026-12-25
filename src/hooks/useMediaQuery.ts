import { useSyncExternalStore } from 'react';

/**
 * Whether a media query matches. `serverValue` is used for the prebuilt HTML and the
 * first render in the browser, so both agree before the real value is applied.
 */
export default function useMediaQuery(query: string, serverValue: boolean): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)', false);
