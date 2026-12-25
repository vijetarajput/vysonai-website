import { Link } from 'react-router-dom';
import { solutionGroups } from '@/lib/solutionGroups';
import { solutionDetails } from '@/mocks/vyson';

/** Every solution as a list, one block per category. */
export default function SolutionDirectory() {
  return (
    <section className="relative w-full bg-night-950 py-16 md:py-20 lg:py-24 border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine opacity-50 mask-fade-y pointer-events-none"></div>

      <div className="relative px-4 md:px-16 lg:px-28 space-y-16 md:space-y-20">
        {solutionGroups.map((group) => {
          const detail = solutionDetails.find((d) => d.slug === group.slug);
          return (
            <article
              key={group.slug}
              id={group.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start scroll-mt-28"
            >
              <div data-reveal className="lg:col-span-5">
                <h2 className="font-serif text-[1.75rem] md:text-[2.1rem] lg:text-[2.35rem] leading-[1.14] font-bold text-white tracking-tight">
                  {group.title}
                </h2>
                <p className="mt-4 text-[14.5px] leading-[1.85] text-slate-300 max-w-[520px]">{detail?.lead}</p>
                <p className="mt-4 text-[13px] text-slate-400">{detail?.meta}</p>
                <Link
                  to={group.to}
                  className="group mt-6 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-md border border-white/20 text-white text-[13px] hover:border-blue-400 hover:text-blue-300 transition cursor-pointer whitespace-nowrap"
                >
                  {group.cta}
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1"></i>
                </Link>
              </div>

              <ul data-reveal className="lg:col-span-7 border-t border-white/10">
                {group.items.map((item) => (
                  <li key={item.to} className="border-b border-white/10">
                    <Link
                      to={item.to}
                      className="group flex items-start gap-4 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
                    >
                      <i
                        className={`${item.icon} mt-0.5 w-6 h-6 shrink-0 flex items-center justify-center text-[20px] text-blue-300`}
                      ></i>
                      <div className="flex-1">
                        <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[16px] font-medium leading-snug text-white group-hover:text-blue-300 transition-colors">
                          {item.title}
                          {item.hasPage && (
                            <span className="rounded-full bg-blue-500/20 px-2 py-0.5 text-[11px] font-normal text-blue-200">
                              Live demo
                            </span>
                          )}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-[1.7] text-slate-300">{item.text}</p>
                      </div>
                      <i className="ri-arrow-right-line mt-1 w-4 h-4 shrink-0 flex items-center justify-center text-blue-300 transition-transform group-hover:translate-x-1"></i>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
