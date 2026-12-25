import { useRef, useState } from 'react';
import type { CSSProperties, FocusEvent, PointerEvent, TouchEvent } from 'react';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import AiReceptionistCard from './AiReceptionistCard';
import AutomationScreen from './AutomationScreen';
import CrmScreen from './CrmScreen';
import WebsiteScreen from './WebsiteScreen';

/** How long each screen stays before the next one slides in. */
const SLIDE_MS = 4000;
const SWIPE_PX = 40;

const screens = [
  { id: 'receptionist', label: 'AI call', Screen: AiReceptionistCard },
  { id: 'crm', label: 'CRM', Screen: CrmScreen },
  { id: 'automation', label: 'Workflow', Screen: AutomationScreen },
  { id: 'website', label: 'Website', Screen: WebsiteScreen },
];

export default function HeroScreens() {
  const [{ active, previous, direction }, setSlide] = useState({ active: 0, previous: -1, direction: 1 });
  const reducedMotion = usePrefersReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const stopped = choice ?? reducedMotion;
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const paused = stopped || hovered || focused;

  const goTo = (index: number, dir: number) =>
    setSlide((s) => (index === s.active ? s : { active: index, previous: s.active, direction: dir }));

  const step = (dir: number) =>
    setSlide((s) => ({
      active: (s.active + dir + screens.length) % screens.length,
      previous: s.active,
      direction: dir,
    }));

  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="What VYSON AI builds"
      className="relative w-full"
      onPointerEnter={(e: PointerEvent) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e: FocusEvent) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
    >
      {/* Every screen shares one grid cell, so the panel keeps the tallest screen's height */}
      <div
        className="grid overflow-hidden rounded-[22px] touch-pan-y"
        style={{ '--slide-dir': direction } as CSSProperties}
        onTouchStart={(e) => {
          touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={onTouchEnd}
      >
        {screens.map(({ id, label, Screen }, i) => {
          const isActive = i === active;
          let motion = 'invisible';
          if (isActive) motion = previous === -1 ? '' : 'hero-screen-in';
          else if (i === previous) motion = 'hero-screen-out';
          return (
            <div
              key={id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${label}, ${i + 1} of ${screens.length}`}
              aria-hidden={!isActive}
              className={`col-start-1 row-start-1 min-w-0 ${motion}`}
            >
              <Screen />
            </div>
          );
        })}
      </div>

      {/* Screen picker. The active bar's fill is also the timer: when it ends, the next screen slides in. */}
      <div className="mt-3 rounded-2xl border border-white/80 bg-white/90 px-3.5 pt-1.5 pb-2.5">
        <div className="flex items-center gap-2.5">
          <div className="grid flex-1 grid-cols-4 gap-2">
            {screens.map(({ id, label }, i) => {
              const isActive = i === active;
              return (
                <button
                  key={id}
                  type="button"
                  aria-label={`Show ${label} screen`}
                  aria-current={isActive}
                  onClick={() => goTo(i, i > active ? 1 : -1)}
                  className="group min-w-0 py-2 text-left cursor-pointer"
                >
                  <span
                    className={`block h-[3px] overflow-hidden rounded-full ${
                      isActive && stopped ? 'bg-blue-700/50' : 'bg-[#0d1b24]/15'
                    }`}
                  >
                    {isActive && (
                      <span
                        className="hero-screen-progress block h-full rounded-full bg-blue-700"
                        style={{
                          animationDuration: `${SLIDE_MS}ms`,
                          animationPlayState: paused ? 'paused' : 'running',
                        }}
                        onAnimationEnd={() => step(1)}
                      ></span>
                    )}
                  </span>
                  <span
                    className={`mt-1.5 block truncate text-[10.5px] transition-colors ${
                      isActive ? 'text-slate-900 font-medium' : 'text-slate-500 group-hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            aria-label={stopped ? 'Play slides' : 'Pause slides'}
            onClick={() => setChoice(!stopped)}
            className="w-8 h-8 shrink-0 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-900 hover:border-blue-300 transition-colors cursor-pointer"
          >
            <i
              className={`${stopped ? 'ri-play-fill' : 'ri-pause-fill'} w-4 h-4 flex items-center justify-center text-[14px]`}
            ></i>
          </button>
        </div>
        <p className="mt-1.5 text-[10px] text-slate-500">Illustrative sample data, not customer results</p>
      </div>
    </div>
  );
}
