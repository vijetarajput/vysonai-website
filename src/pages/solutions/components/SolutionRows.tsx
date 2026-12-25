import { Link } from 'react-router-dom';
import { solutions, solutionDetails } from '@/mocks/vyson';

export default function SolutionRows() {
  return (
    <section className="relative w-full bg-white py-16 md:py-20 lg:py-24 border-t border-slate-200/70 overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine opacity-50 mask-fade-y pointer-events-none"></div>

      <div className="relative px-4 md:px-16 lg:px-28">
        <div className="space-y-16 md:space-y-20 lg:space-y-24">
          {solutions.map((s, i) => {
            const detail = solutionDetails.find((d) => d.slug === s.slug);
            const reversed = i % 2 === 1;
            return (
              <article
                key={s.slug}
                id={s.slug}
                data-reveal
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center scroll-mt-28"
              >
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="relative w-full aspect-[4/3] rounded-[22px] overflow-hidden bg-slate-100 img-zoom">
                    <img
                      src={s.image}
                      alt={`${s.title} by VYSON AI — AI, CRM and website solutions for small businesses`}
                      title={`${s.title} — VYSON AI`}
                      width={900}
                      height={700}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                    <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-sm text-[9px] tracking-[0.25em] uppercase text-slate-600 font-mono">
                      {s.no}
                    </span>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-blue-700 font-mono mb-4">
                    <i className={`${s.icon} w-3.5 h-3.5 flex items-center justify-center text-[14px]`}></i>
                    {detail?.meta || 'Solution'}
                  </p>
                  <h2
                    className="text-[1.75rem] md:text-[2.1rem] lg:text-[2.35rem] leading-[1.14] font-bold text-slate-950 tracking-tight"
                    style={{ fontFamily: '"Cormorant Garamond", serif' }}
                  >
                    {s.title}
                  </h2>
                  <p className="mt-4 text-[14.5px] leading-[1.85] text-slate-600 max-w-[520px]">
                    {detail?.lead || s.short}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                    {(detail?.bullets || s.points).map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-[13px] leading-snug text-slate-600">
                        <i className="ri-check-line w-4 h-4 flex items-center justify-center text-[13px] text-blue-700 mt-0.5 shrink-0"></i>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={s.to}
                    className="group mt-7 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-md border border-slate-300 text-slate-900 text-[13px] hover:border-blue-600 hover:text-blue-700 transition cursor-pointer whitespace-nowrap"
                  >
                    {s.cta}
                    <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1"></i>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}