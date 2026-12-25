import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { initAnalytics, trackPageView } from '@/lib/analytics';

/**
 * Loads GA4 once for the whole site and reports one page_view per route.
 * The hit is deferred by one tick so the page's own title/meta updates
 * land first, and the pending hit is cancelled if the route changes again
 * immediately (which also keeps React StrictMode from double counting).
 * Renders nothing and never affects layout or styling.
 */
export default function Analytics() {
  const location = useLocation();
  const pagePath = `${location.pathname}${location.search}`;

  useEffect(() => {
    initAnalytics();

    const timer = window.setTimeout(() => {
      trackPageView(pagePath);
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, [pagePath]);

  return null;
}