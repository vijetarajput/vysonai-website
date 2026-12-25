import { useEffect } from 'react';

/**
 * Injects a JSON-LD script into <head> for search engines and removes it on unmount.
 * Pass a ready-made JSON string so the effect only re-runs when the data really changes.
 */
export default function useJsonLd(id: string, json: string) {
  useEffect(() => {
    if (!json) return undefined;

    const existing = document.getElementById(id);
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.textContent = json;
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, [id, json]);
}