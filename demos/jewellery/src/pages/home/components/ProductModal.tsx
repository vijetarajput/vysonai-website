import { useEffect, useState } from 'react';
import type { Product } from '@/mocks/products';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAdd: () => void;
}

const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;

export default function ProductModal({ product, onClose, onAdd }: ProductModalProps) {
  const [view, setView] = useState(0);
  const [engrave, setEngrave] = useState(false);

  useEffect(() => {
    setView(0);
    setEngrave(false);
    if (!product) return undefined;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;
  const imgs = [product.image, product.wearImage];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-foreground-950/80 cursor-pointer whitespace-nowrap" />
      <article className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-lg bg-background-50 grid grid-cols-1 md:grid-cols-2">
        <div className="relative bg-secondary-900">
          <div className="w-full h-[42vh] md:h-[640px]">
            <img decoding="async" src={imgs[view]} alt={product.name} title={`${product.name} 18k gold`} className="w-full h-full object-cover object-top" />
          </div>
          <div className="absolute bottom-4 left-4 flex gap-2">
            {imgs.map((src, i) => (
              <button key={src} type="button" onClick={() => setView(i)} className={`whitespace-nowrap cursor-pointer w-14 h-16 rounded-md overflow-hidden border-2 ${view === i ? 'border-accent-500' : 'border-transparent opacity-70'}`}>
                <img decoding="async" src={src} alt={`${product.name} view ${i + 1}`} title={`${product.name} view ${i + 1}`} className="w-full h-full object-cover object-top" />
              </button>
            ))}
          </div>
        </div>
        <div className="p-6 md:p-10 flex flex-col">
          <div className="flex items-start justify-between gap-4">
            <p className="font-label text-[11px] tracking-[0.3em] uppercase text-primary-600">{product.index} / 04 · {product.type}</p>
            <button type="button" onClick={onClose} aria-label="Close" className="w-9 h-9 rounded-full bg-background-100 hover:bg-background-200 text-foreground-900 flex items-center justify-center cursor-pointer whitespace-nowrap">
              <i className="ri-close-line" />
            </button>
          </div>
          <h2 className="font-heading text-3xl md:text-5xl text-foreground-950 mt-3 leading-tight">{product.name}</h2>
          <p className="font-body text-sm text-foreground-700 mt-4 leading-relaxed">{product.description}</p>
          <p className="font-label text-[11px] tracking-[0.2em] uppercase text-foreground-600 mt-4">{product.material}</p>
          <div className="flex flex-wrap items-end gap-3 mt-6">
            <span className="font-heading text-4xl text-foreground-950 leading-none">{fmt(product.promoPrice)}</span>
            <span className="font-body text-sm text-foreground-600 line-through mb-1">{fmt(product.originalPrice)}</span>
            <span className="font-label text-xs px-2.5 py-1 rounded-full bg-primary-500 text-background-50 mb-1">−{product.discount}%</span>
          </div>
          <label className="mt-6 flex items-center gap-3 cursor-pointer p-4 rounded-lg bg-accent-100/70 border border-accent-300/60">
            <input type="checkbox" checked={engrave} onChange={(e) => setEngrave(e.target.checked)} className="accent-current w-4 h-4" />
            <span className="font-body text-sm text-accent-900">Add complimentary engraving (up to 8 characters)</span>
          </label>
          <ul className="mt-6 space-y-2 font-body text-sm text-foreground-700">
            <li className="flex items-center gap-2"><span className="w-4 h-4 flex items-center justify-center text-primary-600"><i className="ri-gift-line" /></span>Signature red gift box &amp; champagne ribbon</li>
            <li className="flex items-center gap-2"><span className="w-4 h-4 flex items-center justify-center text-primary-600"><i className="ri-truck-line" /></span>Insured express delivery by 23 December</li>
            <li className="flex items-center gap-2"><span className="w-4 h-4 flex items-center justify-center text-primary-600"><i className="ri-refresh-line" /></span>Extended returns until 31 January</li>
          </ul>
          <div className="mt-auto pt-8 flex flex-col sm:flex-row gap-3">
            <button type="button" onClick={onAdd} className="flex-1 whitespace-nowrap cursor-pointer font-label text-xs tracking-[0.25em] uppercase px-6 py-4 rounded-md bg-primary-500 hover:bg-primary-600 text-background-50 transition-colors">
              Add to Gift Bag
            </button>
          </div>
          <p className="font-body text-xs text-foreground-600 mt-3">Demo experience — online checkout is not connected yet.</p>
        </div>
      </article>
    </div>
  );
}