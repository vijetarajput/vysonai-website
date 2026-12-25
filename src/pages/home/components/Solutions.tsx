import { Link } from 'react-router-dom';
import { solutions } from '@/mocks/vyson';

const imageAlt: Record<string, string> = {
  'websites-web-apps': 'Website design for a small business shown on a laptop — AI, CRM and website solutions for small businesses',
  'crm-erp': 'CRM and ERP dashboard for managing a small business — AI, CRM and website solutions for small businesses',
  automation: 'AI automation connecting business workflows — AI, CRM and website solutions for small businesses',
};

export default function Solutions() {
  return (
    <section id="solutions" className="relative w-full bg-night-950 py-20 md:py-24 lg:py-28 overflow-hidden">
      <div className="relative px-4 md:px-16 lg:px-28">
        <div data-reveal className="mb-12 md:mb-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <h2 className="lg:col-span-7 font-serif text-[2rem] md:text-[2.6rem] lg:text-[3.1rem] leading-[1.08] font-bold text-white tracking-tight [text-wrap:balance]">
            Three ways we help your business move forward.
          </h2>
          <p className="lg:col-span-5 text-[15px] leading-[1.8] text-slate-300 max-w-[430px] lg:justify-self-end">
            Start with the area that takes up most of your day. Each solution works on its own, and they
            are designed to fit together when you are ready for the next step.
          </p>
        </div>

        {/* The first solution leads; the other two sit beside it on wide screens */}
        <div data-reveal-stagger className="grid grid-cols-1 xl:grid-cols-12 xl:grid-rows-2 gap-5">
          {solutions.map((s, i) => {
            const lead = i === 0;
            return (
              <Link
                key={s.slug}
                to={s.to}
                className={`stagger-child group flex flex-col overflow-hidden rounded-[24px] border border-white/10 bg-night-900 transition-colors hover:border-blue-400/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 ${
                  lead ? 'xl:col-span-6 xl:row-span-2' : 'md:flex-row xl:col-span-6'
                }`}
              >
                <div
                  className={`relative shrink-0 img-zoom bg-night-800 ${
                    lead ? 'h-[230px] md:h-[340px] xl:h-auto xl:min-h-[300px] xl:flex-1' : 'h-[210px] md:h-auto md:w-[38%]'
                  }`}
                >
                  <img
                    src={s.image}
                    alt={imageAlt[s.slug] ?? `${s.title} — VYSON AI`}
                    width={900}
                    height={700}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Blue tint, so the bright photos sit in the dark page */}
                  <div className="absolute inset-0 bg-[#8db4ff] mix-blend-multiply"></div>
                </div>

                <div className={`flex flex-col ${lead ? 'p-6 md:p-8' : 'flex-1 p-6 md:p-7'}`}>
                  <h3
                    className={`font-serif font-semibold text-white leading-[1.15] tracking-tight ${
                      lead ? 'text-[26px] md:text-[32px]' : 'text-[23px] md:text-[25px]'
                    }`}
                  >
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.75] text-slate-300 max-w-[560px]">{s.short}</p>
                  <ul className="mt-5 space-y-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[13px] leading-snug text-slate-300">
                        <i className="ri-check-line w-4 h-4 flex items-center justify-center text-[14px] text-blue-400 shrink-0"></i>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 text-[13.5px] font-medium text-blue-300 group-hover:text-white transition-colors">
                    {s.cta}
                    <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1"></i>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <p className="text-[13.5px] leading-relaxed text-slate-400 max-w-[460px]">
            Not sure where to start? The free 30-minute Solution Discovery Call is there to answer exactly that question.
          </p>
          <Link
            to="/solutions"
            className="group inline-flex items-center gap-2 text-[14.5px] text-white hover:text-blue-300 transition-colors cursor-pointer shrink-0"
          >
            Compare all solutions
            <i className="ri-arrow-right-line w-5 h-5 flex items-center justify-center transition-transform group-hover:translate-x-1"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
