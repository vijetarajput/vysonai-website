import { Link } from 'react-router-dom';
import { heroSteps } from '@/mocks/vyson';
import HeroVisual from './HeroVisual';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full bg-paper overflow-hidden pt-[96px] md:pt-[118px] lg:pt-[132px] pb-16 md:pb-20 lg:pb-24"
    >
      {/* Ambient light */}
      <div className="pointer-events-none absolute -top-40 right-[-10%] w-[640px] h-[640px] rounded-full bg-blue-200/25 blur-3xl animate-halo"></div>
      <div className="pointer-events-none absolute top-[38%] left-[-12%] w-[520px] h-[520px] rounded-full bg-[#e8c4ac]/30 blur-3xl"></div>
      <div className="absolute inset-0 bg-grid-fine opacity-60 mask-fade-y pointer-events-none"></div>

      <div className="relative w-full mx-auto max-w-[1560px] px-4 md:px-10 lg:px-16 xl:px-20">
        {/* Top meta row */}
        <div className="flex items-center justify-between gap-4 mb-8 md:mb-10">
          <div className="flex items-center gap-3">
            <span className="text-[10px] tracking-[0.3em] uppercase text-slate-400 font-mono">01 / 04</span>
            <span className="block h-px w-8 md:w-12 hairline"></span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-slate-400 font-mono hidden sm:block">
              AI receptionist · websites · CRM
            </span>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <span className="text-[10px] tracking-[0.3em] uppercase text-slate-500 font-mono">Scroll down</span>
            <i className="ri-arrow-down-line w-4 h-4 flex items-center justify-center text-slate-500 animate-bounce"></i>
          </div>
        </div>

        {/* Main split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 lg:gap-14 items-center">
          {/* Copy */}
          <div data-reveal className="lg:col-span-6 xl:col-span-6">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-hair bg-white/70 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-copper"></span>
              <span className="text-[10px] md:text-[11px] tracking-[0.22em] uppercase text-slate-600 font-mono">
                AI × Automation × Digital Solutions
              </span>
            </p>

            <h1
              className="mt-6 font-serif text-[2.55rem] sm:text-[2.95rem] md:text-[3.2rem] lg:text-[3rem] xl:text-[3.75rem] leading-[1.03] tracking-[-0.02em] font-semibold text-ink [text-wrap:balance]"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Websites, CRM &amp; AI Automation
              <span className="block mt-1 md:mt-1.5 text-blue-700">Built Around Your Business.</span>
            </h1>

            <p className="mt-6 text-[14.5px] md:text-[15.5px] leading-[1.85] text-slate-600 max-w-[470px]">
              VYSON AI builds AI agents, WhatsApp customer support, websites and CRM for small businesses in
              India to win customers and save time.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <Link
                to="/solutions"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-ink text-paper text-[13.5px] font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                Explore Our Solutions
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1"></i>
              </Link>
              <Link to="/contact" className="group inline-flex items-center justify-center gap-3 cursor-pointer py-1">
                <span className="w-10 h-10 rounded-full border border-[#0d1b24]/25 flex items-center justify-center transition-all group-hover:bg-ink group-hover:border-ink">
                  <i className="ri-calendar-check-line w-4 h-4 flex items-center justify-center text-ink group-hover:text-paper transition-colors"></i>
                </span>
                <span className="text-[13.5px] text-ink tracking-wide group-hover:translate-x-1 transition-transform whitespace-nowrap">
                  Book a Free Discovery Call
                </span>
              </Link>
            </div>

            <p className="mt-4 text-[12.5px] leading-[1.7] text-slate-500 max-w-[440px]">
              30 minutes. We find where AI can save your time and win you more customers.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
              {['Analyze', 'Solve', 'Build', 'Automate'].map((word, i) => (
                <span key={word} className="flex items-center gap-3">
                  {i > 0 && <span className="w-1 h-1 rounded-full bg-[#cbbda9]"></span>}
                  <span className="text-[10px] tracking-[0.26em] uppercase text-slate-500 font-mono">{word}.</span>
                </span>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div data-reveal="scale" className="lg:col-span-6 xl:col-span-6" style={{ ['--reveal-delay' as never]: '140ms' }}>
            <HeroVisual />
          </div>
        </div>

        {/* Process steps */}
        <div data-reveal-stagger className="mt-14 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {heroSteps.map((s) => (
            <div
              key={s.word}
              className="stagger-child group relative flex flex-col h-full rounded-[18px] border border-hair bg-white/80 px-4 pt-4 pb-5 lift-on-hover hover:border-blue-300 hover:bg-white"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] tracking-[0.25em] uppercase text-slate-400 font-mono">{s.no}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#b4643a]/50 group-hover:bg-copper transition-colors"></span>
              </div>
              <p
                className="mt-2.5 text-[20px] leading-tight font-semibold text-ink"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                {s.word}.
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-slate-500">{s.text}</p>
            </div>
          ))}
        </div>

        {/* Trust line */}
        <div className="mt-12 md:mt-14 flex flex-col md:flex-row md:items-center md:justify-between gap-3 border-t border-hair pt-5">
          <p className="text-[12.5px] leading-relaxed text-slate-500">
            Websites · CRM &amp; ERP · Automation &amp; AI agents — built around how your business actually runs.
          </p>
          <p className="text-[10px] tracking-[0.25em] uppercase text-slate-400 font-mono whitespace-nowrap">
            VYSON AI · Gujarat, India
          </p>
        </div>
      </div>
    </section>
  );
}