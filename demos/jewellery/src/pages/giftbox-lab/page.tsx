import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import LabViewport, { type LabView, type LabLighting } from './components/LabViewport';
import { STAGES } from '@/pages/giftbox-lab/experience/giftBoxV3';

const stageName = (p: number) => {
  if (p < 0.04) return 'Closed';
  if (p < 0.3) return 'Ribbon loosening';
  if (p < 0.5) return 'Ribbons slipping off';
  if (p < 0.82) return 'Gentle opening';
  return 'Transition out';
};

const VIEW_LABELS: Record<LabView, string> = { three: 'Three-quarter', front: 'Front', ref: 'Reference' };
const LIGHT_LABELS: Record<Exclude<LabLighting, 'legacy'>, string> = { studio: 'Neutral studio', hero: 'Hero environment' };

export default function GiftBoxLab() {
  const [progress, setProgress] = useState(0);
  const [autoRotate, setAutoRotate] = useState(false);
  const [view, setView] = useState<LabView>('three');
  const [heroFrame, setHeroFrame] = useState(false);
  const [compare, setCompare] = useState(false);
  const [lighting, setLighting] = useState<Exclude<LabLighting, 'legacy'>>('studio');
  const raf = useRef<number | null>(null);
  const pRef = useRef(0);
  pRef.current = progress;

  const stop = () => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
  };

  const animateTo = (target: number) => {
    stop();
    const from = pRef.current;
    const dur = Math.max(400, Math.abs(target - from) * 5200);
    const start = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / dur);
      const e = k < 0.5 ? 2 * k * k : 1 - ((-2 * k + 2) ** 2) / 2;
      setProgress(from + (target - from) * e);
      if (k < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  useEffect(() => stop, []);

  const bg = lighting === 'hero'
    ? 'bg-gradient-to-b from-primary-800 via-primary-700 to-primary-900'
    : 'bg-gradient-to-b from-background-50 via-background-100 to-background-200';

  return (
    <main className="min-h-screen bg-background-50 text-foreground-950 flex flex-col lg:flex-row">
      <section className={`relative flex-1 min-h-[560px] lg:min-h-screen overflow-hidden ${bg}`}>
        {compare ? (
          <div className="absolute inset-0 grid grid-cols-2">
            {([['v3', 'legacy', 'Current V3'], ['studio', lighting, 'Upgraded studio']] as const).map(([q, l, label]) => (
              <div key={label} className="relative min-w-0 border-r border-background-300/60 last:border-r-0">
                <LabViewport progress={progress} autoRotate={false} view={view} quality={q} lighting={l} interactive={false} />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-background-50/90 text-xs text-foreground-700">{label}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className={`absolute inset-0 transition-transform duration-700 ${heroFrame ? 'lg:translate-x-[18%]' : ''}`}>
            <LabViewport progress={progress} autoRotate={autoRotate} view={view} quality="studio" lighting={lighting} />
          </div>
        )}
        {heroFrame && !compare && (
          <div className="absolute inset-y-0 left-0 w-full lg:w-[46%] flex flex-col justify-center px-6 md:px-14 pointer-events-none">
            <p className={`text-xs tracking-[0.3em] uppercase ${lighting === 'hero' ? 'text-primary-100' : 'text-primary-700'}`}>Holiday Edition 2026</p>
            <h2 className={`mt-4 font-heading text-3xl md:text-5xl leading-tight ${lighting === 'hero' ? 'text-background-50' : 'text-foreground-950'}`}>The quiet art<br />of giving</h2>
            <p className={`mt-4 text-sm max-w-sm ${lighting === 'hero' ? 'text-primary-100' : 'text-foreground-700'}`}>Hand-finished gifts, wrapped in berry paper and soft gold satin.</p>
            <div className="mt-7 flex gap-3">
              <span className="px-5 py-2.5 rounded-md bg-primary-500 text-background-50 text-sm whitespace-nowrap">Shop the edit</span>
              <span className="px-5 py-2.5 rounded-md border border-foreground-950/20 text-sm whitespace-nowrap">Gift guide</span>
            </div>
          </div>
        )}
        {!compare && (
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-background-50/90 text-xs text-foreground-700 pointer-events-none">
            Drag to orbit · Scroll to zoom
          </div>
        )}
      </section>

      <aside className="w-full lg:w-[380px] p-5 md:p-6 flex flex-col gap-6 border-l border-background-200 bg-background-50">
        <div>
          <Link to="/" className="text-xs text-foreground-600 hover:text-primary-600 whitespace-nowrap cursor-pointer">
            ← Back to site
          </Link>
          <h1 className="mt-2 text-xl font-heading">Hero gift box · V3 lab</h1>
          <p className="text-sm text-foreground-600 mt-1">Studio materials &amp; lighting pass. Live Hero is unchanged.</p>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-foreground-700">{stageName(progress)}</span>
            <span className="font-mono">{progress.toFixed(3)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.001}
            value={progress}
            onChange={(e) => { stop(); setProgress(Number(e.target.value)); }}
            className="w-full accent-primary-500 cursor-pointer"
          />
          <div className="grid grid-cols-2 gap-2 mt-4">
            {STAGES.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => animateTo(s.p)}
                className="text-xs px-3 py-2 rounded-md bg-secondary-100 text-secondary-900 hover:bg-secondary-200 whitespace-nowrap cursor-pointer"
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2 mt-3">
            <button type="button" onClick={() => animateTo(1)} className="flex-1 text-sm px-3 py-2 rounded-md bg-primary-500 text-background-50 hover:bg-primary-600 whitespace-nowrap cursor-pointer">
              Play forward
            </button>
            <button type="button" onClick={() => animateTo(0)} className="flex-1 text-sm px-3 py-2 rounded-md bg-accent-500 text-background-50 hover:bg-accent-600 whitespace-nowrap cursor-pointer">
              Play reverse
            </button>
          </div>
        </div>

        <div>
          <p className="text-xs text-foreground-600 mb-2">Camera</p>
          <div className="inline-flex px-1 py-1 rounded-full bg-background-100">
            {(['three', 'front', 'ref'] as LabView[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                className={`px-4 py-1.5 rounded-full text-xs whitespace-nowrap cursor-pointer ${view === v ? 'bg-primary-500 text-background-50' : 'text-foreground-700'}`}
              >
                {VIEW_LABELS[v]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs text-foreground-600 mb-2">Lighting</p>
          <div className="inline-flex px-1 py-1 rounded-full bg-background-100">
            {(['studio', 'hero'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLighting(l)}
                className={`px-4 py-1.5 rounded-full text-xs whitespace-nowrap cursor-pointer ${lighting === l ? 'bg-secondary-500 text-background-50' : 'text-foreground-700'}`}
              >
                {LIGHT_LABELS[l]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} />
            Compare current V3 vs upgraded (locked camera)
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={heroFrame} onChange={(e) => setHeroFrame(e.target.checked)} />
            Preview in Hero composition
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={autoRotate} onChange={(e) => setAutoRotate(e.target.checked)} />
            Auto-rotate camera
          </label>
        </div>

        <div className="rounded-lg bg-background-100 p-4 text-xs text-foreground-700 leading-relaxed">
          <p className="font-semibold text-foreground-950 mb-2">Nodes</p>
          <p>Base · LidPivot › Lid · Neck + tissue · Ribbon_Horizontal · Ribbon_Vertical › Bow (knot, 2 loops, 2 tails) › GiftTag</p>
        </div>
      </aside>
    </main>
  );
}