const principles = [
  {
    icon: 'ri-search-eye-line',
    title: 'Problem before product',
    text: 'We do not arrive with a platform to sell. The first job is understanding where time and enquiries are actually lost.',
  },
  {
    icon: 'ri-shape-line',
    title: 'Customised, not templated',
    text: 'Your pages, records and workflows follow your process. Nothing is reshaped to fit a theme or a fixed package.',
  },
  {
    icon: 'ri-tools-line',
    title: 'Practical implementation',
    text: 'Working software in stages, tested on real content and real enquiries — rather than a large launch at the end.',
  },
  {
    icon: 'ri-plant-line',
    title: 'Long-term value',
    text: 'Documentation, training and sensible structure, so the system stays useful a year after launch.',
  },
];

export default function Principles() {
  return (
    <section className="relative w-full bg-slate-50/70 py-16 md:py-20 lg:py-24 border-t border-slate-200/70 overflow-hidden">
      <div className="absolute inset-0 bg-rules-v opacity-50 pointer-events-none"></div>

      <div className="relative px-4 md:px-16 lg:px-28">
        <div data-reveal className="max-w-2xl mb-12">
          <p className="text-[11px] tracking-[0.3em] uppercase text-blue-700 font-mono mb-5">
            <span className="inline-block w-6 h-px bg-blue-700/70 align-middle mr-3"></span>
            How we work
          </p>
          <h2
            className="text-[1.8rem] md:text-[2.2rem] lg:text-[2.4rem] leading-[1.15] font-bold text-slate-950 tracking-tight"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            Four rules we work by.
          </h2>
        </div>

        <div data-reveal-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-0 border-t border-slate-200">
          {principles.map((p, i) => (
            <div key={p.title} className="stagger-child border-b border-slate-200 py-8 lg:pr-4">
              <div className="flex items-start justify-between mb-5">
                <span className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                  <i className={`${p.icon} w-4 h-4 flex items-center justify-center text-[16px] text-blue-700`}></i>
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-slate-300 font-mono">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3
                className="text-[18px] leading-tight font-semibold text-slate-950 tracking-tight mb-2.5"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                {p.title}
              </h3>
              <p className="text-[13px] leading-[1.75] text-slate-600">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}