import useMediaQuery from './useMediaQuery';

/**
 * Returns true on small screens. Used to skip expensive, GPU-bound effects
 * on phones so they never run on the main thread there. The prebuilt HTML
 * uses the phone version, which needs no WebGL.
 */
export default function useIsMobile(): boolean {
  return useMediaQuery('(max-width: 767px)', true);
}
