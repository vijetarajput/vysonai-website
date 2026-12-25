import { Link } from 'react-router-dom';
import { automationServices } from '@/mocks/vyson';
import AutomationTiles from './AutomationTiles';

export default function AutomationList() {
  return (
    <section className="relative w-full bg-night-950 py-16 md:py-20 lg:py-24 border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-dots-soft-lg opacity-35 mask-radial-fade pointer-events-none"></div>

      <div className="relative px-4 md:px-16 lg:px-28">
        <AutomationTiles />
        <div className="space-y-14 md:space-y-20">
          {automationServices.map((s, i) => {
            const reversed = i % 2 === 1;
            return (
              <article
                key={s.id}
                id={s.id}
                data-reveal
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start scroll-mt-28"
              >
                <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full border border-blue-400/25 bg-night-900 flex items-center justify-center text-[11px] text-blue-300 font-mono">
                      {s.letter}
                    </span>
                    <span className="text-[10px] tracking-[0.28em] uppercase text-slate-400 font-mono">
                      {String(i + 1).padStart(2, '0')} / Automation
                    </span>
                  </div>

                  <h2
                    className="mt-4 text-[1.7rem] md:text-[2rem] lg:text-[2.25rem] leading-[1.15] font-bold text-white tracking-tight"
                    style={{ fontFamily: '"Cormorant Garamond", serif' }}
                  >
                    {s.to ? <Link to={s.to}>{s.title}</Link> : s.title}
                  </h2>
                  <p className="mt-4 text-[14.5px] leading-[1.85] text-slate-300 max-w-[520px]">{s.intro}</p>

                  <ul className="mt-6 space-y-3">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-[13px] leading-[1.7] text-slate-300">
                        <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full border border-blue-400/25 flex items-center justify-center">
                          <i className="ri-check-line w-3 h-3 flex items-center justify-center text-[11px] text-blue-300"></i>
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Workflow illustration */}
                <div className={`lg:col-span-5 w-full ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="relative rounded-[22px] border border-white/10 bg-night-800/60 p-5 md:p-6">
                    <div className="flex items-center justify-between mb-5">
                      <p className="text-[9px] tracking-[0.28em] uppercase text-slate-400 font-mono">How it runs</p>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        <span className="text-[9px] tracking-[0.18em] uppercase text-slate-400 font-mono">
                          Live example
                        </span>
                      </span>
                    </div>

                    <ol className="relative">
                      {s.flow.map((step, idx) => (
                        <li key={step} className="relative flex items-start gap-3 pb-5 last:pb-0">
                          {idx < s.flow.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="absolute left-[15px] top-8 bottom-0 w-px bg-blue-400/30"
                            ></span>
                          )}
                          <span
                            className={`relative w-8 h-8 shrink-0 rounded-full border flex items-center justify-center text-[10px] font-mono ${
                              idx === s.flow.length - 1
                                ? 'bg-blue-700 border-blue-500 text-white'
                                : 'bg-night-900 border-blue-400/25 text-blue-300'
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <div className="pt-1.5">
                            <p className="text-[12.5px] leading-tight text-white">{step}</p>
                            <p className="mt-1 text-[10px] tracking-[0.12em] uppercase text-slate-400 font-mono">
                              {idx === 0 ? 'Trigger' : idx === s.flow.length - 1 ? 'Outcome' : 'Automated step'}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>

                    <div className="mt-5 flex items-center gap-2 rounded-lg border border-blue-400/25 bg-night-900 px-3 py-2.5">
                      <i className={`${s.icon} w-3.5 h-3.5 flex items-center justify-center text-[14px] text-blue-300`}></i>
                      <span className="text-[10.5px] leading-snug text-slate-400">
                        Anything unusual is handed to your team, with the conversation attached.
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}