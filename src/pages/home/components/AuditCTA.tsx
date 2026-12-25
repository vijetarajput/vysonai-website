import AuditForm from '@/components/feature/AuditForm';
import { process } from '@/mocks/vyson';

type Props = {
  indexLabel?: string;
};

export default function AuditCTA({ indexLabel = '04 / 04' }: Props) {
  return (
    <section id="audit" className="relative w-full bg-white py-20 md:py-24 lg:py-28 overflow-hidden border-t border-slate-200/70">
      <div className="hidden md:flex absolute top-8 left-6 md:left-16 lg:left-28 items-center gap-3 z-[5]">
        <span className="text-[10px] tracking-[0.3em] uppercase text-slate-400 font-mono">{indexLabel}</span>
        <span className="block h-px w-10 bg-slate-300"></span>
        <span className="text-[10px] tracking-[0.3em] uppercase text-slate-400 font-mono">Book a discovery call</span>
      </div>

      <div className="absolute inset-0 bg-grid-fine opacity-60 mask-fade-y pointer-events-none"></div>
      <div className="pointer-events-none absolute -bottom-24 -left-20 w-[420px] h-[420px] rounded-full bg-blue-100/60 blur-3xl"></div>

      <div className="relative px-4 md:px-16 lg:px-28 pt-8 md:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Steps */}
          <div data-reveal className="lg:col-span-6">
            <p className="text-[11px] tracking-[0.3em] uppercase text-blue-700 font-mono mb-6">
              <span className="inline-block w-6 h-px bg-blue-700/70 align-middle mr-3"></span>
              What happens next
            </p>
            <h2
              className="text-[1.9rem] md:text-[2.3rem] lg:text-[2.6rem] leading-[1.12] font-bold text-slate-950 tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Start with a free
              <br className="hidden md:block" /> 30-minute Solution Discovery Call.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.85] text-slate-600 max-w-[460px]">
              No cost and no commitment. We look at how your business runs today, show you what could be
              simpler, and tell you honestly whether it is worth doing now.
            </p>

            <ol className="mt-10">
              {process.map((p, i) => (
                <li key={p.no} className="relative pl-16 pb-9 last:pb-0">
                  {i < process.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[19px] top-11 bottom-1 w-px bg-slate-200"></span>
                  )}
                  <span className="absolute left-0 top-0 w-10 h-10 rounded-full border border-blue-200 bg-white flex items-center justify-center text-[13px] text-blue-700 font-mono">
                    {p.no}
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3
                      className="text-[18px] leading-tight font-semibold text-slate-950 tracking-tight"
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

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200 pt-5">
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