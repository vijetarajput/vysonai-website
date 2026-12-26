export const GA_MEASUREMENT_ID = 'G-51FV5X1CKE';

const SCRIPT_ID = 'vyson-ga4-gtag';

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/**
 * Injects the GA4 (gtag.js) script into the document exactly once and
 * configures the property without letting gtag send its own automatic
 * page_view. Page views are sent explicitly by trackPageView so that
 * client-side route changes are counted once each.
 */
export function initAnalytics(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  window.dataLayer = window.dataLayer || [];

  if (!window.gtag) {
    window.gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args);
    };
  }

  // Already loaded earlier in this session: never inject or configure twice.
  if (document.getElementById(SCRIPT_ID)) {
    return;
  }

  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.id = SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

/** Sends a single page_view hit for the given route. */
export function trackPageView(pagePath: string): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  if (typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_location: window.location.href.split('#')[0],
    page_title: document.title,
  });
}