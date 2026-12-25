import { useCallback, useEffect, useState } from 'react';
import { products } from '@/mocks/products';
import Stage from './components/Stage';
import ProductModal from './components/ProductModal';
import Manifesto from './site/Manifesto';
import FeaturedCollection from './site/FeaturedCollection';
import Categories from './site/Categories';
import FeaturedProducts from './site/FeaturedProducts';
import Newsletter from './site/Newsletter';
import SiteFooter from './site/SiteFooter';
import FinaleReveal from './site/FinaleReveal';
import Preloader from '@/components/feature/Preloader';
import useAmbientReveal from '@/hooks/useAmbientReveal';

export default function Home() {
  const [open, setOpen] = useState<number | null>(null);
  const [bag, setBag] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const add = useCallback((i: number) => {
    setBag((b) => [...b, products[i].id]);
    setToast(`${products[i].name} added to your gift bag`);
  }, []);
  const close = useCallback(() => setOpen(null), []);
  useAmbientReveal('.aur-site');

  useEffect(() => {
    if (!toast) return undefined;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  return (
    <main className="bg-foreground-950">
      <Preloader />
      <Stage bagCount={bag.length} onOpen={setOpen} onAdd={add} />
      <div className="aur-site relative z-10">
        <Manifesto />
        <FeaturedCollection onOpen={setOpen} />
        <Categories onOpen={setOpen} />
        <FeaturedProducts onOpen={setOpen} />
        <FinaleReveal className="aur-plum-finale relative overflow-hidden">
          <Newsletter />
          <div className="relative h-0 pointer-events-none" aria-hidden="true">
            <span className="aur-ghost aur-ghost-light absolute left-[-6%] top-0 -translate-y-1/2 text-[36vw] whitespace-nowrap">Auréle</span>
          </div>
          <SiteFooter />
        </FinaleReveal>
      </div>
      <ProductModal
        product={open === null ? null : products[open]}
        onClose={close}
        onAdd={() => { if (open !== null) add(open); setOpen(null); }}
      />
      {toast && (
        <div className="fixed z-[110] left-1/2 -translate-x-1/2 bottom-6 px-5 py-3 rounded-md bg-secondary-900 border border-accent-500/50 font-body text-sm text-background-50 flex items-center gap-2">
          <span className="w-4 h-4 flex items-center justify-center text-accent-400"><i className="ri-check-line" /></span>
          {toast} <span className="text-background-100/60">· demo bag</span>
        </div>
      )}
    </main>
  );
}