import { useEffect, useState } from 'react';

/* Gift-lid loader: a red ribbon draws under the wordmark while the count
 * climbs, then the two halves lift apart like an opened box. */
export default function Preloader() {
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState<'load' | 'open' | 'done'>('load');

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let loaded = document.readyState === 'complete';
    const onLoad = () => { loaded = true; };
    window.addEventListener('load', onLoad);
    const start = performance.now();
    let raf = 0;
    let shown = 0;
    const tick = (t: number) => {
      const minDone = t - start > (reduce ? 200 : 1400);
      const cap = loaded ? 100 : 86;
      shown += (cap - shown) * (loaded && minDone ? 0.18 : 0.04);
      setPct(Math.round(shown));
      if (loaded && minDone && shown > 99.4) {
        setPct(100);
        setPhase('open');
        window.setTimeout(() => setPhase('done'), reduce ? 50 : 1100);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('load', onLoad); };
  }, []);

  if (phase === 'done') return null;
  return (
    <div className={`aur-loader ${phase === 'open' ? 'is-open' : ''}`} aria-hidden="true">
      <div className="aur-loader-half is-top" />
      <div className="aur-loader-half is-bottom" />
      <div className="aur-loader-core">
        <span className="aur-loader-word">
          {'AURÉLE'.split('').map((c, i) => (
            <span key={`${c}-${i}`} style={{ animationDelay: `${i * 70}ms` }}>{c}</span>
          ))}
        </span>
        <span className="aur-loader-ribbon"><span style={{ transform: `scaleX(${pct / 100})` }} /></span>
        <span className="aur-loader-meta">
          <span>Wrapping your edit</span>
          <span>{String(pct).padStart(3, '0')}</span>
        </span>
      </div>
    </div>
  );
}