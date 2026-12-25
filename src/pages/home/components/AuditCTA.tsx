import AuditForm from '@/components/feature/AuditForm';
import { process } from '@/mocks/vyson';

type Props = {
  indexLabel?: string;
};

export default function AuditCTA({ indexLabel = '04 / 04' }: Props) {
  return (
    <section id="audit" className="relative w-full bg-paper py-16 md:py-20 lg:py-24 overflow-hidden border-t border-hair">
      <div className="absolute inset-0 bg-grid-fine opacity-45 mask-fade-y pointer-events-none"></div>
      <div className="pointer-events-none absolute -bottom-32 -left-24 w-[460px] h-[460px] rounded-full bg-blue-200/30 blur-3xl"></div>
      <div className="pointer-events-none absolute top-10 right-[-8%] w-[380px] h-[380px] rounded-full bg-[#e8c4ac]/25 blur-3xl"></div>

      <div className="relative w-full mx-auto max-w-[1560px] px-4 md:px-10 lg:px-16 xl:px-20">
        <div className="flex items-center gap-3 mb-10 md:mb-12">
          <span className="text-[10px] tracking-[0.3em] uppercase text-slate-400 font-mono">{indexLabel}</span>
          <span className="block h-px w-8 md:w-12 hairline"></span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-slate-400 font-mono">Book a discovery call</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Steps */}
          <div data-reveal className="lg:col-span-6">
            <p className="text-[11px] tracking-[0.28em] uppercase text-blue-700 font-mono mb-5">
              <span className="inline-block w-6 h-px bg-blue-700/60 align-middle mr-3"></span>
              What happens next
            </p>
            <h2
              className="font-serif text-[2rem] md:text-[2.35rem] lg:text-[2.65rem] leading-[1.06] font-semibold text-ink tracking-[-0.02em]"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Start with a free
              <span className="block text-blue-700">30-minute Solution Discovery Call.</span>
            </h2>
            <p className="mt-5 text-[14.5px] leading-[1.85] text-slate-600 max-w-[460px]">
              No cost and no commitment. We look at how your business runs today, show you what could be
              simpler, and tell you honestly whether it is worth doing now.
            </p>

            <ol className="mt-9">
              {process.map((p, i) => (
                <li key={p.no} className="relative pl-14 pb-8 last:pb-0">
                  {i < process.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[17px] top-10 bottom-2 w-px bg-[#ddD4c4]"></span>
                  )}
                  <span className="absolute left-0 top-0 w-9 h-9 rounded-full border border-hair bg-white flex items-center justify-center text-[12px] text-copper font-mono">
                    {p.no}
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3
                      className="font-serif text-[18px] leading-tight font-semibold text-ink tracking-tight"
                      style={{ fontFamily: '"Cormorant Garamond", serif' }}
                    >
                      {p.title}
                    </h3>
                    <span className="text-[9px] tracking-[0.22em] uppercase text-slate-400 font-mono whitespace-nowrap">
                      {p.meta}
                    </span>
                  </div>
                  <p className="mt-2 text-[13.5px] leading-[1.75] text-slate-600 max-w-[420px]">{p.text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-hair pt-5">
              <a
                href="mailto:viijetar@vysonai.com"
                className="inline-flex items-center gap-2 text-[12.5px] text-slate-600 hover:text-blue-700 transition cursor-pointer"
              >
                <i className="ri-mail-line w-4 h-4 flex items-center justify-center text-blue-700"></i>
                viijetar@vysonai.com
              </a>
              <p className="inline-flex items-center gap-2 text-[12.5px] text-slate-500">
                <i className="ri-map-pin-line w-4 h-4 flex items-center justify-center text-blue-700"></i>
                Gujarat, India
              </p>
            </div>
          </div>

          {/* Form */}
          <div data-reveal="scale" className="lg:col-span-6 w-full" style={{ ['--reveal-delay' as never]: '120ms' }}>
            <AuditForm id="audit-form-home" />
          </div>
        </div>
      </div>
    </section>
  );
}