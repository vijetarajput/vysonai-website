const stages = [
  {
    no: '01',
    title: 'Structure and content',
    text: 'We agree what each page needs to say, what a visitor should do next, and what content already exists or needs writing.',
  },
  {
    no: '02',
    title: 'Design and build',
    text: 'Layouts, typography and components are built on real content, then tested on desktop, tablet and mobile.',
  },
  {
    no: '03',
    title: 'Launch and handover',
    text: 'The site goes live with forms, tracking and basic search setup tested — then we walk your team through editing it.',
  },
];

export default function ProjectProcess() {
  return (
    <section className="relative w-full bg-white py-16 md:py-20 lg:py-24 border-t border-slate-200/70">
      <div className="relative px-4 md:px-16 lg:px-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div data-reveal className="lg:col-span-4">
            <p className="text-[11px] tracking-[0.3em] uppercase text-blue-700 font-mono mb-5">
              <span className="inline-block w-6 h-px bg-blue-700/70 align-middle mr-3"></span>
              How a project runs
            </p>
            <h2
              className="text-[1.8rem] md:text-[2.1rem] leading-[1.14] font-bold text-slate-950 tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              No long briefs.
              <br className="hidden md:block" /> Just clear stages.
            </h2>
            <p className="mt-4 text-[14px] leading-[1.8] text-slate-600 max-w-[360px]">
              You see the structure before design begins and the site before it goes live, so there are no
              surprises at the end.
            </p>
          </div>

          <div data-reveal-stagger className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {stages.map((s) => (
              <div key={s.no} className="stagger-child rounded-[18px] border border-slate-200 bg-white p-5">
                <span className="text-[10px] tracking-[0.25em] uppercase text-slate-400 font-mono">{s.no}</span>
                <h3
                  className="mt-3 text-[18px] leading-tight font-semibold text-slate-950 tracking-tight"
                  style={{ fontFamily: '"Cormorant Garamond", serif' }}
                >
                  {s.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-[1.7] text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}