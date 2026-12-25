import { useEffect } from 'react';
import useJsonLd from './useJsonLd';
import type { PageSeo } from '@/lib/pageSeo';
import { toJsonLd } from '@/lib/structuredData';

const setMeta = (selector: string, attr: 'content' | 'href', value: string): (() => void) => {
  const el = document.querySelector(selector);
  const previous = el?.getAttribute(attr) ?? '';
  if (el) el.setAttribute(attr, value);
  return () => {
    if (el) el.setAttribute(attr, previous);
  };
};

export default function usePageSeo({ title, description, canonical, schema }: PageSeo) {
  useJsonLd('page-jsonld', toJsonLd(schema));

  useEffect(() => {
    const previousTitle = document.title;

    document.title = title;

    const restores = [
      setMeta('meta[name="description"]', 'content', description),
      setMeta('link[rel="canonical"]', 'href', canonical),
      setMeta('meta[property="og:title"]', 'content', title),
      setMeta('meta[property="og:description"]', 'content', description),
      setMeta('meta[property="og:url"]', 'content', canonical),
      setMeta('meta[name="twitter:title"]', 'content', title),
      setMeta('meta[name="twitter:description"]', 'content', description),
    ];

    return () => {
      document.title = previousTitle;
      restores.forEach((restore) => restore());
    };
  }, [title, description, canonical]);
}