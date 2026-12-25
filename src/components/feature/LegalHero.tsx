type Props = {
  crumb: string;
  title: string;
  lastUpdated: string;
  intro: string;
};

export default function LegalHero({ crumb, title, lastUpdated, intro }: Props) {
  return (
    <section className="relative w-full bg-white pt-32 md:pt-40 lg:pt-44 pb-10 md:pb-12 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -right-24 w-[560px] h-[560px] rounded-full bg-blue-100/50 blur-3xl"></div>
      <div className="absolute inset-0 bg-grid-fine opacity-60 mask-radial-fade pointer-events-none"></div>
      <span className="hidden md:block absolute top-36 left-[48%] w-1.5 h-1.5 rounded-full bg-blue-600/50 animate-float-soft pointer-events-none"></span>

      <div className="relative px-4 md:px-16 lg:px-28">
        <div className="flex items-center gap-3 mb-8 md:mb-10">
          <span className="block h-px w-12 bg-blue-700/70"></span>
          <span className="text-[10px] tracking-[0.35em] uppercase text-blue-700 font-mono whitespace-nowrap">
            {crumb}
          </span>
          <span className="block h-px flex-1 max-w-[160px] bg-slate-200"></span>
        </div>

        <h1
          className="text-4xl md:text-5xl lg:text-[3.75rem] leading-[1.05] font-bold text-slate-950 tracking-tight mb-7"
          style={{ fontFamily: '"Cormorant Garamond", "Times New Roman", serif' }}
        >
          {title}
        </h1>

        <div className="flex flex-wrap items-center gap-3 mb-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-4 py-2">
            <i className="ri-calendar-check-line w-4 h-4 flex items-center justify-center text-blue-700"></i>
            <span className="text-[12px] text-slate-700 whitespace-nowrap">
              Last updated: <strong className="font-semibold text-slate-950">{lastUpdated}</strong>
            </span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2">
            <i className="ri-file-text-line w-4 h-4 flex items-center justify-center text-slate-500"></i>
            <span className="text-[10px] tracking-[0.24em] uppercase text-slate-500 font-mono whitespace-nowrap">
              Plain English
            </span>
          </span>
        </div>

        <p className="text-[15px] md:text-[16px] leading-[1.85] text-slate-600 max-w-[720px]">{intro}</p>
      </div>
    </section>
  );
}