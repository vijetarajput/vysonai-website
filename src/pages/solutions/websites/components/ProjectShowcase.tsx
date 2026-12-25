import { webProjects } from '@/mocks/vyson';

export default function ProjectShowcase() {
  return (
    <section
      id="projects"
      className="relative w-full bg-slate-50/70 py-16 md:py-20 lg:py-24 border-t border-slate-200/70 overflow-hidden"
    >
      <div className="absolute inset-0 bg-rules-v opacity-50 pointer-events-none"></div>

      <div className="relative px-4 md:px-16 lg:px-28">
        <div data-reveal className="max-w-2xl mb-10 md:mb-12">
          <p className="text-[11px] tracking-[0.3em] uppercase text-blue-700 font-mono mb-5">
            <span className="inline-block w-6 h-px bg-blue-700/70 align-middle mr-3"></span>
            Website projects
          </p>
          <h2
            className="text-[1.8rem] md:text-[2.2rem] lg:text-[2.5rem] leading-[1.14] font-bold text-slate-950 tracking-tight mb-4"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            Four builds, four different jobs.
          </h2>
          <p className="text-[14.5px] leading-[1.85] text-slate-600">
            A studio portfolio, a fitness site, a jewellery catalogue and a product-led brand site. Live previews
            load the real website, so you can open one and click through it yourself.
          </p>
        </div>

        <div data-reveal-stagger className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {webProjects.map((p) => (
            <article
              key={p.no}
              className="stagger-child group flex flex-col rounded-[22px] border border-slate-200 bg-white overflow-hidden lift-on-hover hover:border-blue-300"
            >
              {/* Browser frame with a live preview of the real site */}
              <div className="bg-slate-100/80 p-3">
                <div className="rounded-[12px] overflow-hidden border border-slate-200 bg-white">
                  <div className="flex items-center gap-1.5 px-3 py-2 border-b border-slate-100 bg-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                    <span className="ml-2 flex-1 min-w-0 flex items-center gap-1.5 h-5 rounded-sm bg-slate-50 px-2">
                      <i className="ri-lock-2-line w-3 h-3 flex items-center justify-center text-[10px] text-slate-400 shrink-0"></i>
                      <span className="truncate text-[10px] tracking-tight text-slate-400 font-mono">{p.domain}</span>
                    </span>
                  </div>

                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open the ${p.title} live demo in a new tab`}
                      className="relative block w-full aspect-[16/10] overflow-hidden bg-slate-100 cursor-pointer"
                    >
                      <iframe
                        src={p.url}
                        title={`${p.title} — live preview`}
                        loading="lazy"
                        tabIndex={-1}
                        aria-hidden="true"
                        className="absolute top-0 left-0 w-[400%] h-[400%] border-0 pointer-events-none origin-top-left"
                        style={{ transform: 'scale(0.25)' }}
                      ></iframe>

                      <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 px-2.5 py-1 text-[9px] tracking-[0.18em] uppercase text-white font-mono backdrop-blur-sm pointer-events-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        Live
                      </span>
                    </a>
                  ) : (
                    <div className="w-full aspect-[16/10] bg-slate-100" aria-hidden="true"></div>
                  )}
                </div>
              </div>

              <div className="flex flex-col flex-1 px-5 pt-5 pb-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[9px] tracking-[0.25em] uppercase text-slate-400 font-mono">{p.type}</span>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-slate-300 font-mono shrink-0">
                    {p.no}
                  </span>
                </div>
                <h3
                  className="mt-2.5 text-[21px] leading-tight font-semibold text-slate-950 tracking-tight"
                  style={{ fontFamily: '"Cormorant Garamond", serif' }}
                >
                  {p.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.75] text-slate-600 flex-1">{p.blurb}</p>

                {p.url && (
                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-blue-700 hover:bg-blue-800 px-4 py-2 text-[12px] font-medium text-white whitespace-nowrap transition-colors duration-200 cursor-pointer"
                    >
                      View Live Demo
                      <i className="ri-external-link-line w-3.5 h-3.5 flex items-center justify-center text-[13px]"></i>
                    </a>
                    <span className="text-[10px] tracking-[0.16em] uppercase text-slate-400 font-mono">
                      opens in a new tab
                    </span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <p data-reveal className="mt-6 flex items-start gap-2 text-[12px] leading-relaxed text-slate-500 max-w-[680px]">
          <i className="ri-information-line w-4 h-4 flex items-center justify-center text-[14px] text-slate-400 mt-0.5 shrink-0"></i>
          <span>
            Each live preview is the published website itself, rendered directly in the page. If a preview is
            slow to load on a mobile connection, use the button to open the project in full.
          </span>
        </p>
      </div>
    </section>
  );
}