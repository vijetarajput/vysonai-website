import { Link } from 'react-router-dom';
import { whyVyson } from '@/mocks/vyson';

export default function WhyVyson() {
  return (
    <section id="why" className="relative w-full bg-slate-950 py-20 md:py-24 lg:py-28 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-blue-600/20 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-28 right-0 w-[420px] h-[420px] rounded-full bg-blue-400/10 blur-3xl"></div>

      <div className="hidden md:flex absolute top-8 left-6 md:left-16 lg:left-28 items-center gap-3 z-[5]">
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/35 font-mono">03 / 04</span>
        <span className="block h-px w-10 bg-white/20"></span>
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/35 font-mono">Why VYSON AI</span>
      </div>

      <div className="relative px-4 md:px-16 lg:px-28 pt-8 md:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div data-reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-[11px] tracking-[0.3em] uppercase text-blue-300 font-mono mb-6">
              <span className="inline-block w-6 h-px bg-blue-300/70 align-middle mr-3"></span>
              Why businesses choose us
            </p>
            <h2
              className="text-[1.9rem] md:text-[2.4rem] lg:text-[2.7rem] leading-[1.12] font-bold text-white tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Technology that fits
              <br className="hidden md:block" /> the business you already run.
            </h2>
            <p className="mt-6 text-[14.5px] leading-[1.85] text-white/60 max-w-[440px]">
              VYSON AI is a technology and digital solutions company. We look at how your business works
              today, then build the smallest set of changes that removes real day-to-day friction — and
              keeps working long after launch.
            </p>

            <Link to="/about" className="group mt-9 inline-flex items-center gap-4 cursor-pointer">
              <span className="w-12 h-12 rounded-full border border-white/25 flex items-center justify-center transition-all group-hover:bg-white group-hover:border-white">
                <i className="ri-arrow-right-line w-5 h-5 flex items-center justify-center text-white group-hover:text-slate-950 transition-colors"></i>
              </span>
              <span className="text-[15px] text-white/80 tracking-wide group-hover:text-white transition-colors whitespace-nowrap">
                How we work
              </span>
            </Link>
          </div>

          <div data-reveal-stagger className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-[20px] overflow-hidden">
            {whyVyson.map((w) => (
              <div key={w.title} className="stagger-child bg-slate-950 p-6 md:p-7">
                <span className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center">
                  <i className={`${w.icon} w-4 h-4 flex items-center justify-center text-[16px] text-blue-300`}></i>
                </span>
                <h3
                  className="mt-5 text-[17px] leading-tight font-semibold text-white tracking-tight"
                  style={{ fontFamily: '"Cormorant Garamond", serif' }}
                >
                  {w.title}
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.75] text-white/55">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}