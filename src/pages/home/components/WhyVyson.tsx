import { Link } from 'react-router-dom';
import { whyVyson } from '@/mocks/vyson';

export default function WhyVyson() {
  return (
    <section id="why" className="relative w-full bg-night-950 px-4 md:px-16 lg:px-28">
      {/* Same sky blue as the hero, so the page returns to it halfway down */}
      <div className="bg-sky-waves rounded-[28px] md:rounded-[36px] px-5 py-12 md:px-12 md:py-16 lg:px-20 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div data-reveal className="lg:col-span-5">
            <h2 className="font-serif text-[2rem] md:text-[2.5rem] lg:text-[2.9rem] leading-[1.1] font-bold text-slate-950 tracking-tight [text-wrap:balance]">
              Technology that fits <span className="text-blue-700">the business you already run.</span>
            </h2>
            <p className="mt-6 text-[15px] leading-[1.8] text-slate-700 max-w-[440px]">
              VYSON AI is a technology and digital solutions company. We look at how your business works
              today, then build the smallest set of changes that removes real day-to-day friction — and
              keeps working long after launch.
            </p>
            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-md bg-slate-950 text-white text-[13.5px] font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              How we work
              <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1"></i>
            </Link>
          </div>

          <ul data-reveal className="lg:col-span-7 border-t border-slate-900/15">
            {whyVyson.map((w) => (
              <li key={w.title} className="flex gap-4 md:gap-6 border-b border-slate-900/15 py-6">
                <i className={`${w.icon} w-7 h-7 shrink-0 flex items-center justify-center text-[22px] text-blue-700`}></i>
                <div>
                  <h3 className="font-serif text-[22px] md:text-[24px] leading-tight font-semibold text-slate-950 tracking-tight">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-slate-700 max-w-[520px]">{w.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
