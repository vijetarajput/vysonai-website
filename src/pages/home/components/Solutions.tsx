import { Link } from 'react-router-dom';
import { solutions } from '@/mocks/vyson';

const imageAlt: Record<string, string> = {
  'websites-web-apps': 'Website design for a small business shown on a laptop — AI, CRM and website solutions for small businesses',
  'crm-erp': 'CRM and ERP dashboard for managing a small business — AI, CRM and website solutions for small businesses',
  automation: 'AI automation connecting business workflows — AI, CRM and website solutions for small businesses',
};

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="relative w-full bg-white py-20 md:py-24 lg:py-28 overflow-hidden border-t border-slate-200/70"
    >
      <div className="hidden md:flex absolute top-8 left-6 md:left-16 lg:left-28 items-center gap-3 z-[5]">
        <span className="text-[10px] tracking-[0.3em] uppercase text-slate-400 font-mono">02 / 04</span>
        <span className="block h-px w-10 bg-slate-300"></span>
        <span className="text-[10px] tracking-[0.3em] uppercase text-slate-400 font-mono">Our solutions</span>
      </div>

      <div className="absolute inset-0 bg-grid-fine opacity-70 mask-fade-y pointer-events-none"></div>
      <span className="hidden md:block absolute top-24 left-[5%] w-1.5 h-1.5 rounded-full bg-blue-600/40 pointer-events-none"></span>
      <span className="hidden md:block absolute top-1/2 right-[4%] w-2 h-2 rounded-full bg-blue-600/30 pointer-events-none"></span>
      <span className="hidden md:block absolute bottom-32 left-[8%] w-1 h-1 rounded-full bg-blue-700/50 pointer-events-none"></span>

      <div className="relative px-4 md:px-16 lg:px-28 pt-8 md:pt-10">
        <div data-reveal className="mb-12 md:mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.3em] uppercase text-blue-700 font-mono mb-6">
              <span className="inline-block w-6 h-px bg-blue-700/70 align-middle mr-3"></span>
              Our solutions
            </p>
            <h2
              className="text-3xl md:text-4xl lg:text-[2.7rem] leading-[1.12] font-bold text-slate-950 tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Three ways we help your
              <br className="hidden md:block" /> business move forward.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.8] text-slate-600 max-w-[430px]">
              Start with the area that takes up most of your day. Each solution works on its own, and they
              are designed to fit together when you are ready for the next step.
            </p>
          </div>
        </div>

        <div data-reveal-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {solutions.map((s) => (
            <article
              key={s.slug}
              className="stagger-child group flex flex-col rounded-[22px] border border-slate-200 bg-white overflow-hidden lift-on-hover hover:border-blue-300"
            >
              <div className="relative w-full h-[220px] md:h-[210px] lg:h-[230px] bg-slate-100 img-zoom">
                <img
                  src={s.image}
                  alt={imageAlt[s.slug] ?? `${s.title} — VYSON AI`}
                  title={`${s.title} — VYSON AI`}
                  width={900}
                  height={700}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent"></div>
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-sm text-[9px] tracking-[0.25em] uppercase text-slate-600 font-mono">
                  {s.no}
                </span>
              </div>

              <div className="flex flex-col flex-1 p-6">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 shrink-0 rounded-full border border-blue-200 bg-white flex items-center justify-center">
                    <i className={`${s.icon} w-5 h-5 flex items-center justify-center text-[17px] text-blue-700`}></i>
                  </span>
                  <h3
                    className="text-[20px] leading-[1.2] font-semibold text-slate-950 tracking-tight pt-1"
                    style={{ fontFamily: '"Cormorant Garamond", serif' }}
                  >
                    {s.title}
                  </h3>
                </div>

                <p className="mt-4 text-[13.5px] leading-[1.75] text-slate-600">{s.short}</p>

                <ul className="mt-5 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-[12.5px] leading-snug text-slate-500">
                      <i className="ri-check-line w-3.5 h-3.5 flex items-center justify-center text-[12px] text-blue-700 mt-0.5 shrink-0"></i>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={s.to}
                  className="mt-6 inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-slate-500 font-mono hover:text-blue-700 transition-colors cursor-pointer group-hover:text-blue-700"
                >
                  <span>{s.cta}</span>
                  <i className="ri-arrow-right-line w-3.5 h-3.5 flex items-center justify-center transition-transform group-hover:translate-x-1"></i>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 md:mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-slate-200 pt-8">
          <p className="text-[13px] leading-relaxed text-slate-500 max-w-[460px]">
            Not sure where to start? The free 30-minute Solution Discovery Call is there to answer exactly that question.
          </p>
          <Link to="/solutions" className="group inline-flex items-center gap-4 cursor-pointer shrink-0">
            <span className="w-12 h-12 rounded-full bg-blue-700 flex items-center justify-center transition-all group-hover:bg-slate-900">
              <i className="ri-arrow-right-line w-5 h-5 flex items-center justify-center text-white"></i>
            </span>
            <span className="text-[15px] text-slate-900 tracking-wide group-hover:translate-x-1 transition-transform whitespace-nowrap">
              Compare all solutions
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}