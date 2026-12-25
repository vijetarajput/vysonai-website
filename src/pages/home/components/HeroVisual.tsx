import { lazy, Suspense } from 'react';
import useIsMobile from '@/hooks/useIsMobile';
import AiReceptionistCard from './AiReceptionistCard';

// The WebGL canvas is only used here, so it loads as its own chunk after the
// page has painted instead of being bundled into the main script.
const Dither = lazy(() => import('@/components/feature/Dither/Dither'));

export default function HeroVisual() {
  const isMobile = useIsMobile();

  return (
    <div className="relative w-full">
      {/* Wave canvas */}
      <div className="relative w-full overflow-hidden rounded-[26px] md:rounded-[32px] border border-hair bg-[#edf3fe] h-[230px] sm:h-[280px] lg:h-[330px]">
        <div className="absolute inset-0 z-0">
          {isMobile ? (
            <div
              className="absolute inset-0"
              aria-hidden="true"
              style={{
                backgroundColor: '#eef4ff',
                backgroundImage:
                  'radial-gradient(ellipse 70% 60% at 20% 22%, #cfe0fe 0%, rgba(207,224,254,0) 64%), radial-gradient(ellipse 62% 55% at 80% 76%, #c3d9fd 0%, rgba(195,217,253,0) 62%), radial-gradient(ellipse 52% 48% at 58% 44%, #e5eefd 0%, rgba(229,238,253,0) 66%)',
              }}
            ></div>
          ) : (
            <Suspense fallback={<div className="absolute inset-0 bg-[#edf3fe]" aria-hidden="true"></div>}>
              <Dither
                waveColor={[0.35, 0.55, 1.0]}
                disableAnimation={false}
                enableMouseInteraction
                mouseRadius={0.6}
                colorNum={4}
                waveAmplitude={0.32}
                waveFrequency={3.0}
                waveSpeed={0.04}
              />
            </Suspense>
          )}
        </div>

        {/* Readability wash + warm edge */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/60 via-white/5 to-transparent"></div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#faf8f3]/70"></div>

        {/* Edge marks */}
        <span className="absolute top-4 left-4 w-6 h-6 border-t border-l border-[#0d1b24]/25 rounded-tl-md pointer-events-none"></span>
        <span className="absolute top-4 right-4 w-6 h-6 border-t border-r border-[#0d1b24]/25 rounded-tr-md pointer-events-none"></span>

        <span className="absolute top-5 left-5 hidden md:block text-[9px] tracking-[0.32em] uppercase text-slate-500 font-mono">
          VY · 001
        </span>
        <span className="absolute top-5 right-5 hidden md:block text-[9px] tracking-[0.32em] uppercase text-slate-500 font-mono">
          WEBSITES → CRM → AUTOMATION
        </span>

        <div className="absolute bottom-4 left-4 hidden md:flex items-center gap-2 rounded-full border border-white/60 bg-white/70 backdrop-blur-sm px-3 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-copper"></span>
          <span className="text-[9px] tracking-[0.22em] uppercase text-slate-600 font-mono whitespace-nowrap">
            Always on
          </span>
        </div>
      </div>

      {/* AI receptionist panel, overlapping the artwork */}
      <div className="relative z-10 -mt-16 sm:-mt-[72px] lg:-mt-20 w-full max-w-[460px] mx-auto lg:ml-auto lg:mr-0">
        <AiReceptionistCard />
      </div>
    </div>
  );
}