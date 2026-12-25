import { Link } from 'react-router-dom';
import { solutions } from '@/mocks/vyson';

export default function WhatWeDo() {
  return (
    <section className="relative w-full bg-white py-16 md:py-20 lg:py-24 border-t border-slate-200/70 overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine opacity-50 mask-fade-y pointer-events-none"></div>

      <div className="relative px-4 md:px-16 lg:px-28">
        <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.3em] uppercase text-blue-700 font-mono mb-5">
              <span className="inline-block w-6 h-px bg-blue-700/70 align-middle mr-3"></span>
              What we do
            </p>
            <h2
              className="text-[1.8rem] md:text-[2.2rem] lg:text-[2.4rem] leading-[1.15] font-bold text-slate-950 tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Three areas, one way of working.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14px] leading-[1.85] text-slate-600 max-w-[400px]">
              Most clients start with one and add the others when it makes sense. Nothing is bundled for the
              sake of a bigger proposal.
            </p>
          </div>
        </div>

        <div data-reveal-stagger className="border-t border-slate-200">
          {solutions.map((s) => (
            <Link
              key={s.slug}
              to={s.to}
              className="stagger-child group flex flex-col md:flex-row md:items-center gap-4 md:gap-8 py-6 border-b border-slate-200 cursor-pointer hover:bg-blue-50/40 transition-colors md:px-3 md:-mx-3"
            >
              <span className="text-[10px] tracking-[0.25em] uppercase text-slate-300 font-mono group-hover:text-blue-600 transition-colors md:w-10 shrink-0">
                {s.no}
              </span>
              <span className="flex items-center gap-3 md:w-[280px] shrink-0">
                <span className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-blue-300 transition-colors">
                  <i className={`${s.icon} w-4 h-4 flex items-center justify-center text-[15px] text-blue-700`}></i>
                </span>
                <span
                  className="text-[18px] leading-tight font-semibold text-slate-950"
                  style={{ fontFamily: '"Cormorant Garamond", serif' }}
                >
                  {s.title}
                </span>
              </span>
              <span className="flex-1 text-[13px] leading-[1.7] text-slate-500 max-w-[520px]">{s.short}</span>
              <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center text-slate-300 group-hover:text-blue-700 group-hover:translate-x-1 transition-all shrink-0"></i>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}