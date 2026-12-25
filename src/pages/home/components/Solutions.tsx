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
      className="relative w-full bg-paper py-16 md:py-20 lg:py-24 overflow-hidden border-t border-hair"
    >
      <div className="absolute inset-0 bg-grid-fine opacity-50 mask-fade-y pointer-events-none"></div>

      <div className="relative w-full mx-auto max-w-[1560px] px-4 md:px-10 lg:px-16 xl:px-20">
        <div className="flex items-center gap-3 mb-10 md:mb-12">
          <span className="text-[10px] tracking-[0.3em] uppercase text-slate-400 font-mono">02 / 04</span>
          <span className="block h-px w-8 md:w-12 hairline"></span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-slate-400 font-mono">Our solutions</span>
        </div>

        <div data-reveal className="mb-10 md:mb-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.28em] uppercase text-blue-700 font-mono mb-5">
              <span className="inline-block w-6 h-px bg-blue-700/60 align-middle mr-3"></span>
              Our solutions
            </p>
            <h2
              className="font-serif text-[2rem] md:text-[2.5rem] lg:text-[2.9rem] leading-[1.06] font-semibold text-ink tracking-[-0.02em]"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Three ways we help your
              <span className="block text-blue-700">business move forward.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-[1.8] text-slate-600 max-w-[430px]">
              Start with the area that takes up most of your day. Each solution works on its own, and they
              are designed to fit together when you are ready for the next step.
            </p>
          </div>
        </div>

        <div data-reveal-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {solutions.map((s) => (
            <article
              key={s.slug}
              className="stagger-child group flex flex-col rounded-[20px] border border-hair bg-white overflow-hidden lift-on-hover hover:border-blue-300"
            >
              <div className="relative w-full h-[200px] md:h-[196px] lg:h-[214px] bg-slate-100 img-zoom">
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b24]/30 via-transparent to-transparent"></div>
                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[9px] tracking-[0.24em] uppercase text-slate-600 font-mono">
                  {s.no}
                </span>
              </div>

              <div className="flex flex-col flex-1 p-5 md:p-6">
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 shrink-0 rounded-full border border-hair bg-paper flex items-center justify-center transition-colors group-hover:border-[#b4643a]/40">
                    <i className={`${s.icon} w-4 h-4 flex items-center justify-center text-[16px] text-blue-700`}></i>
                  </span>
                  <h3
                    className="font-serif text-[19px] leading-[1.2] font-semibold text-ink tracking-tight pt-1"
                    style={{ fontFamily: '"Cormorant Garamond", serif' }}
                  >
                    {s.title}
                  </h3>
                </div>

                <p className="mt-4 text-[13.5px] leading-[1.75] text-slate-600">{s.short}</p>

                <ul className="mt-4 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-[12.5px] leading-snug text-slate-500">
                      <i className="ri-check-line w-3.5 h-3.5 flex items-center justify-center text-[12px] text-blue-700 mt-0.5 shrink-0"></i>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={s.to}
                  className="mt-auto pt-6 inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-slate-500 font-mono hover:text-blue-700 transition-colors cursor-pointer group-hover:text-blue-700"
                >
                  <span>{s.cta}</span>
                  <i className="ri-arrow-right-line w-3.5 h-3.5 flex items-center justify-center transition-transform group-hover:translate-x-1"></i>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 md:mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-hair pt-7">
          <p className="text-[13px] leading-relaxed text-slate-500 max-w-[460px]">
            Not sure where to start? The free 30-minute Solution Discovery Call is there to answer exactly that question.
          </p>
          <Link to="/solutions" className="group inline-flex items-center gap-3.5 cursor-pointer shrink-0">
            <span className="w-11 h-11 rounded-full bg-ink flex items-center justify-center transition-colors group-hover:bg-blue-700">
              <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center text-paper"></i>
            </span>
            <span className="text-[14.5px] text-ink tracking-wide group-hover:translate-x-1 transition-transform whitespace-nowrap">
              Compare all solutions
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}