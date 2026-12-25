type Props = {
  count: number;
};

export default function BlogHero({ count }: Props) {
  return (
    <section className="relative w-full bg-white pt-32 md:pt-40 lg:pt-44 pb-10 md:pb-14 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -right-24 w-[560px] h-[560px] rounded-full bg-blue-100/50 blur-3xl"></div>
      <div className="absolute inset-0 bg-grid-fine opacity-60 mask-radial-fade pointer-events-none"></div>
      <span className="hidden md:block absolute top-36 left-[48%] w-1.5 h-1.5 rounded-full bg-blue-600/50 animate-float-soft pointer-events-none"></span>

      <div className="relative w-full px-4 md:px-16 lg:px-28">
        <div className="flex items-center gap-3 mb-8 md:mb-10">
          <span className="block h-px w-12 bg-blue-700/70"></span>
          <span className="text-[10px] tracking-[0.35em] uppercase text-blue-700 font-mono whitespace-nowrap">
            VYSON-AI / Blog
          </span>
          <span className="block h-px flex-1 max-w-[160px] bg-slate-200"></span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
          <div className="lg:col-span-7">
            <h1
              className="text-4xl md:text-5xl lg:text-[3.75rem] leading-[1.05] font-bold text-slate-950 tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", "Times New Roman", serif' }}
            >
              Blog
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] md:text-[16px] leading-[1.85] text-slate-600 max-w-[520px]">
              Practical guides on AI agents, WhatsApp automation, CRM and websites for small businesses in
              India.
            </p>
            <p className="mt-4 text-[10px] tracking-[0.28em] uppercase text-slate-400 font-mono">
              {count} {count === 1 ? 'guide' : 'guides'} · plain English
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}