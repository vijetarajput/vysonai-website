import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { heroSteps } from '@/mocks/vyson';
import useIsMobile from '@/hooks/useIsMobile';
import HeroScreens from './HeroScreens';

// The WebGL canvas is only used on this page, so it is loaded as its own chunk
// after the page has rendered instead of being bundled into the main script.
const Dither = lazy(() => import('@/components/feature/Dither/Dither'));

export default function Hero() {
  const isMobile = useIsMobile();

  return (
    <section
      id="hero"
      className="relative w-full bg-night-950 overflow-hidden pt-[72px] md:pt-[84px] pb-8 md:pb-11"
    >
      <div className="px-4 md:px-16 lg:px-28">
        {/* TOP ROW: Scroll Down */}
        <div className="flex items-center mb-5 md:mb-6 lg:mb-7">
          <div className="hidden md:flex items-center gap-3">
            <span className="text-[11px] tracking-[0.3em] text-slate-400 font-mono uppercase">Scroll Down</span>
            <span className="block h-px w-12 lg:w-16 bg-slate-500"></span>
            <i className="ri-arrow-down-line w-4 h-4 flex items-center justify-center text-slate-400 animate-bounce"></i>
          </div>
        </div>

        {/* MAIN CARD */}
        <div className="relative w-full rounded-tr-[28px] rounded-bl-[28px] md:rounded-tr-[36px] md:rounded-bl-[36px] overflow-hidden bg-[#f1f7ff] min-h-[600px] md:min-h-[680px] lg:min-h-[700px] flex flex-col justify-center xl:flex-row xl:items-center xl:justify-start">
          <div className="absolute inset-0 z-0">
            {isMobile ? (
              // Phones get a static, painted version of the same waves: no WebGL,
              // no animation frames, so it cannot slow down the main thread.
              <div
                className="absolute inset-0"
                aria-hidden="true"
                style={{
                  backgroundColor: '#eef4ff',
                  backgroundImage:
                    'radial-gradient(ellipse 70% 60% at 18% 20%, #cfe0fe 0%, rgba(207,224,254,0) 62%), radial-gradient(ellipse 65% 55% at 82% 78%, #bcd4fd 0%, rgba(188,212,253,0) 60%), radial-gradient(ellipse 55% 50% at 62% 42%, #dde9fe 0%, rgba(221,233,254,0) 65%), radial-gradient(ellipse 50% 45% at 38% 86%, #d3e2fe 0%, rgba(211,226,254,0) 58%)',
                }}
              ></div>
            ) : (
              <Suspense fallback={<div className="absolute inset-0 bg-[#f1f7ff]" aria-hidden="true"></div>}>
                <Dither
                  waveColor={[0.35, 0.55, 1.0]}
                  disableAnimation={false}
                  enableMouseInteraction
                  mouseRadius={0.6}
                  colorNum={4}
                  waveAmplitude={0.32}
                  waveFrequency={3.0}
                  waveSpeed={0.045}
                />
              </Suspense>
            )}
          </div>

          {/* White wash for text readability */}
          <div className="absolute inset-0 z-[1] bg-gradient-to-r from-white/95 via-white/85 to-white/45 md:via-white/60 md:to-white/5 pointer-events-none"></div>

          {/* Notch cutouts */}
          <span className="absolute top-0 left-0 w-32 md:w-48 lg:w-56 h-14 md:h-20 lg:h-24 bg-night-950 z-[2] rounded-br-[32px] md:rounded-br-[40px]"></span>
          <span className="absolute bottom-0 right-0 w-32 md:w-48 lg:w-56 h-14 md:h-20 lg:h-24 bg-night-950 z-[2] rounded-tl-[32px] md:rounded-tl-[40px]"></span>

          {/* TOP-LEFT notch decoration */}
          <div className="absolute top-0 left-0 w-32 md:w-48 lg:w-56 h-14 md:h-20 lg:h-24 z-[3] pointer-events-none">
            <div className="absolute top-3 md:top-5 lg:top-6 left-5 md:left-8 flex items-center gap-2.5">
              <span className="w-7 h-7 md:w-8 md:h-8 rounded-md bg-slate-100 flex items-center justify-center">
                <span className="w-2 h-2 rounded-sm bg-night-950"></span>
              </span>
              <span className="flex items-end gap-[3px] h-7 md:h-8">
                <span className="w-[3px] h-3 bg-slate-100 rounded-sm"></span>
                <span className="w-[3px] h-5 bg-slate-100 rounded-sm"></span>
                <span className="w-[3px] h-2 bg-slate-100 rounded-sm"></span>
                <span className="w-[3px] h-6 md:h-7 bg-blue-500 rounded-sm"></span>
                <span className="w-[3px] h-4 bg-slate-100 rounded-sm"></span>
              </span>
              <span className="hidden sm:flex items-center gap-1 ml-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-100"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
              </span>
            </div>
            <span className="hidden md:block absolute bottom-2.5 md:bottom-3 left-6 md:left-8 text-[9px] tracking-[0.35em] text-slate-400 font-mono uppercase">
              VY · 001
            </span>
          </div>

          {/* BOTTOM-RIGHT notch decoration */}
          <div className="absolute bottom-0 right-0 w-32 md:w-48 lg:w-56 h-14 md:h-20 lg:h-24 z-[3] pointer-events-none">
            <span className="hidden md:block absolute top-2.5 md:top-3 right-6 md:right-8 whitespace-nowrap text-[9px] tracking-[0.08em] text-slate-400 font-mono uppercase">
              WEBSITES → CRM → AUTOMATION
            </span>
            {/* As wide as the label above, so it lines up with the label's start and clears the floating chat button */}
            <div className="absolute bottom-4 md:bottom-5 lg:bottom-6 right-5 md:right-8 md:w-[165px] flex items-center gap-2.5">
              <span className="grid grid-cols-3 gap-[3px]">
                {Array.from({ length: 9 }).map((_, i) => (
                  <span
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full ${
                      i === 4 ? 'bg-blue-500' : i % 2 === 0 ? 'bg-slate-100' : 'bg-slate-600'
                    }`}
                  ></span>
                ))}
              </span>
              <span className="flex flex-col gap-[3px]">
                <span className="block h-[3px] w-10 bg-slate-100 rounded-sm"></span>
                <span className="block h-[3px] w-6 bg-slate-500 rounded-sm"></span>
                <span className="block h-[3px] w-8 bg-slate-100 rounded-sm"></span>
                <span className="block h-[3px] w-4 bg-blue-500 rounded-sm"></span>
              </span>
            </div>
          </div>

          {/* Left content */}
          <div
            data-reveal
            className="relative z-10 px-5 pt-20 pb-10 md:pt-28 md:pb-12 xl:py-14 md:px-0 md:ml-12 lg:ml-20 w-full max-w-[560px] md:max-w-[520px] lg:max-w-[610px]"
          >
            <p className="text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-blue-700 font-mono mb-5 md:mb-6">
              <span className="inline-block w-6 h-px bg-blue-700/70 align-middle mr-3"></span>
              AI × Automation × Digital Solutions
            </p>

            <h1 className="font-serif text-[2rem] sm:text-[2.2rem] md:text-[2.25rem] lg:text-[2.6rem] xl:text-[2.8rem] leading-[1.18] text-slate-950 font-bold tracking-tight [text-wrap:balance]">
              Websites, CRM &amp; AI Automation
              <span className="block mt-1.5 md:mt-2 text-blue-600">Built Around Your Business.</span>
            </h1>

            <p className="mt-5 md:mt-6 text-[14px] md:text-[15px] leading-[1.8] text-slate-700 max-w-[480px]">
              VYSON AI builds AI agents, WhatsApp customer support, websites and CRM for small businesses in
              India to win customers and save time.
            </p>

            <div className="mt-7 md:mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
              <Link
                to="/solutions"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-blue-700 text-white text-[13.5px] font-medium hover:bg-slate-900 transition cursor-pointer whitespace-nowrap"
              >
                Explore Our Solutions
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
              </Link>
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-3 px-2 py-2 cursor-pointer"
              >
                <span className="w-10 h-10 rounded-full border border-slate-900 flex items-center justify-center transition-all group-hover:bg-slate-900">
                  <i className="ri-calendar-check-line w-4 h-4 flex items-center justify-center text-slate-900 group-hover:text-white transition-colors"></i>
                </span>
                <span className="text-[13.5px] text-slate-900 tracking-wide group-hover:translate-x-1 transition-transform whitespace-nowrap">
                  Book a Free Discovery Call
                </span>
              </Link>
            </div>

            <p className="mt-4 text-[12px] leading-[1.7] text-slate-600 max-w-[430px]">
              30 minutes. We find where AI can save your time and win you more customers.
            </p>

            <p className="mt-5 md:mt-6 text-[10px] tracking-[0.3em] uppercase text-slate-500 font-mono">
              Analyze. Solve. Build. Automate.
            </p>
          </div>

          {/* Product screens: beside the copy on wide screens, below it on smaller ones */}
          <div className="relative z-10 w-full max-w-[460px] mx-auto px-4 md:px-0 pb-20 md:pb-32 xl:absolute xl:right-10 xl:top-[47%] xl:-translate-y-1/2 xl:mx-0 xl:p-0 xl:w-[326px] min-[1400px]:w-[420px] min-[1400px]:right-14">
            <HeroScreens />
          </div>
        </div>

        {/* Tagline steps */}
        <div className="mt-4 md:mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {heroSteps.map((s, i) => (
            <div
              key={s.word}
              data-reveal
              style={{ ['--reveal-delay' as never]: `${i * 80}ms` }}
              className="group relative overflow-hidden rounded-[18px] border border-white/10 bg-night-900 px-4 pt-4 pb-5 transition-colors hover:border-blue-400/60"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] tracking-[0.25em] uppercase text-slate-400 font-mono">{s.no}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400/50 group-hover:bg-blue-400 transition-colors"></span>
              </div>
              <p
                className="mt-2 text-[20px] leading-tight font-semibold text-white"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                {s.word}.
              </p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-400">{s.text}</p>
            </div>
          ))}
        </div>

        {/* Trust line */}
        <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-3 border-t border-white/10 pt-5">
          <p className="text-[12.5px] leading-relaxed text-slate-400">
            Websites · CRM &amp; ERP · Automation &amp; AI agents — built around how your business actually runs.
          </p>
          <p className="text-[10px] tracking-[0.25em] uppercase text-slate-400 font-mono whitespace-nowrap">
            VYSON AI · Ahmedabad, Gujarat, India
          </p>
        </div>
      </div>
    </section>
  );
}