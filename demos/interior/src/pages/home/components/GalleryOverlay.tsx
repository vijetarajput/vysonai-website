import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { gallery } from '@/mocks/site';

type Props = { start: number; onClose: () => void };

export default function GalleryOverlay({ start, onClose }: Props) {
  const [idx, setIdx] = useState(start);
  const rootRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const closing = useRef(false);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    gsap.to(rootRef.current, { autoAlpha: 0, duration: 0.45, ease: 'power2.inOut', onComplete: onClose });
  }, [onClose]);

  const go = useCallback((d: number) => setIdx((v) => (v + d + gallery.length) % gallery.length), []);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    gsap.fromTo(rootRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: 'power2.out' });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [close, go]);

  useEffect(() => {
    gsap.killTweensOf(mediaRef.current);
    gsap.fromTo(mediaRef.current, { autoAlpha: 0, scale: 1.04 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: 'power3.out' });
  }, [idx]);

  const item = gallery[idx];
  return (
    <div ref={rootRef} role="dialog" aria-modal="true" aria-label="Gallery" className="fixed inset-0 z-[60] bg-background-50 flex flex-col">
      <div className="flex items-center justify-between h-12 px-4 md:px-6 border-b border-background-300/60">
        <span className="mono">{String(idx + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}</span>
        <button type="button" onClick={close} className="mono link-line flex items-center gap-2 cursor-pointer whitespace-nowrap">
          Close <span className="w-4 h-4 flex items-center justify-center"><i className="ri-close-line" /></span>
        </button>
      </div>
      <div className="relative flex-1 min-h-0 p-4 md:p-6">
        <div ref={mediaRef} className="w-full h-full">
          {item.type === 'video' ? (
            <video key={item.src} src={item.src} autoPlay muted loop playsInline aria-label={item.alt} className="w-full h-full object-contain" />
          ) : (
            <img key={item.src} src={item.src} alt={item.alt} title={item.alt} className="w-full h-full object-contain" />
          )}
        </div>
        <button type="button" aria-label="Previous" onClick={() => go(-1)} className="absolute left-0 top-0 h-full w-1/3 cursor-w-resize" />
        <button type="button" aria-label="Next" onClick={() => go(1)} className="absolute right-0 top-0 h-full w-1/3 cursor-e-resize" />
      </div>
      <div className="flex gap-2 justify-center pb-4 md:pb-6 overflow-x-auto px-4">
        {gallery.map((g, i) => (
          <button key={g.src} type="button" aria-label={`Show ${g.alt}`} onClick={() => setIdx(i)} className={`w-14 h-10 md:w-20 md:h-14 shrink-0 overflow-hidden cursor-pointer transition-opacity ${i === idx ? 'opacity-100' : 'opacity-40 hover:opacity-80'}`}>
            {g.type === 'video' ? <span className="mono w-full h-full flex items-center justify-center bg-background-100">Film</span> : <img src={g.src} alt="" className="w-full h-full object-cover" />}
          </button>
        ))}
      </div>
    </div>
  );
}