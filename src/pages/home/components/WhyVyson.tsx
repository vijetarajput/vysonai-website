import { Link } from 'react-router-dom';
import { whyVyson } from '@/mocks/vyson';

export default function WhyVyson() {
  return (
    <section id="why" className="relative w-full bg-ink py-16 md:py-20 lg:py-24 overflow-hidden">
      <div className="pointer-events-none absolute -top-32 left-1/4 w-[560px] h-[560px] rounded-full bg-blue-600/20 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-40 right-[-6%] w-[520px] h-[520px] rounded-full bg-[#b4643a]/15 blur-3xl"></div>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, #000 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, #000 20%, transparent 100%)',
        }}
      ></div>

      <div className="relative w-full mx-auto max-w-[1560px] px-4 md:px-10 lg:px-16 xl:px-20">
        <div className="flex items-center gap-3 mb-10 md:mb-12">
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/35 font-mono">03 / 04</span>
          <span className="block h-px w-8 md:w-12 bg-white/20"></span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/35 font-mono">Why VYSON AI</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div data-reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#dc9a73] font-mono mb-5">
              <span className="inline-block w-6 h-px bg-[#dc9a73]/60 align-middle mr-3"></span>
              Why businesses choose us
            </p>
            <h2
              className="font-serif text-[2rem] md:text-[2.4rem] lg:text-[2.75rem] leading-[1.06] font-semibold text-white tracking-[-0.02em]"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Technology that fits
              <span className="block text-[#9cc0f8]">the business you already run.</span>
            </h2>
            <p className="mt-6 text-[14.5px] leading-[1.85] text-white/60 max-w-[440px]">
              VYSON AI is a technology and digital solutions company. We look at how your business works
              today, then build the smallest set of changes that removes real day-to-day friction — and
              keeps working long after launch.
            </p>

            <Link to="/about" className="group mt-8 inline-flex items-center gap-3.5 cursor-pointer">
              <span className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center transition-all group-hover:bg-white group-hover:border-white">
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center text-white group-hover:text-ink transition-colors"></i>
              </span>
              <span className="text-[14.5px] text-white/80 tracking-wide group-hover:text-white transition-colors whitespace-nowrap">
                How we work
              </span>
            </Link>
          </div>

          <div data-reveal-stagger className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            {whyVyson.map((w) => (
              <div
                key={w.title}
                className="stagger-child group flex flex-col h-full rounded-[18px] border border-white/10 bg-white/[0.035] p-6 md:p-7 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
              >
                <span className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center">
                  <i className={`${w.icon} w-4 h-4 flex items-center justify-center text-[16px] text-[#9cc0f8]`}></i>
                </span>
                <h3
                  className="mt-5 font-serif text-[17.5px] leading-tight font-semibold text-white tracking-tight"
                  style={{ fontFamily: '"Cormorant Garamond", serif' }}
                >
                  {w.title}
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.75] text-white/55">{w.text}</p>
                <div className="mt-auto pt-6">
                  <span className="block h-px w-8 bg-[#dc9a73]/40 transition-all group-hover:w-14 group-hover:bg-[#dc9a73]/80"></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}