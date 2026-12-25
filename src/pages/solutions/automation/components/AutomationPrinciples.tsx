const principles = [
  {
    icon: 'ri-play-circle-line',
    title: 'Start with one workflow',
    text: 'We pick the single task that costs the most time, make it work properly, then add the next one. No big-bang rollout.',
  },
  {
    icon: 'ri-user-shared-line',
    title: 'A human loop stays in place',
    text: 'Anything sensitive, unusual or high value is passed to a person with the full conversation attached.',
  },
  {
    icon: 'ri-line-chart-line',
    title: 'Measured, then tuned',
    text: 'We track what the workflow handles and what it misses, then adjust the wording and the rules each month.',
  },
];

export default function AutomationPrinciples() {
  return (
    <section className="relative w-full bg-night-950 border-t border-white/10 py-16 md:py-20 lg:py-24 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[480px] h-[480px] rounded-full bg-blue-600/20 blur-3xl"></div>

      <div className="relative px-4 md:px-16 lg:px-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div data-reveal className="lg:col-span-4">
            <p className="text-[11px] tracking-[0.3em] uppercase text-blue-300 font-mono mb-5">
              <span className="inline-block w-6 h-px bg-blue-300/70 align-middle mr-3"></span>
              How we approach it
            </p>
            <h2
              className="text-[1.8rem] md:text-[2.1rem] lg:text-[2.4rem] leading-[1.14] font-bold text-white tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Practical automation,
              <br className="hidden md:block" /> not hype.
            </h2>
            <p className="mt-4 text-[14px] leading-[1.85] text-slate-300 max-w-[360px]">
              AI is only useful where it reliably saves time or answers customers well. If it does not, we
              will say so on the call.
            </p>
          </div>

          <div data-reveal-stagger className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {principles.map((p) => (
              <div key={p.title} className="stagger-child rounded-[18px] border border-white/10 bg-white/[0.03] p-5 md:p-6">
                <span className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center">
                  <i className={`${p.icon} w-4 h-4 flex items-center justify-center text-[16px] text-blue-300`}></i>
                </span>
                <h3
                  className="mt-4 text-[17px] leading-tight font-semibold text-white tracking-tight"
                  style={{ fontFamily: '"Cormorant Garamond", serif' }}
                >
                  {p.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-[1.75] text-slate-300">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}