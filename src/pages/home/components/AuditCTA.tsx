import AuditForm from '@/components/feature/AuditForm';
import { process } from '@/mocks/vyson';

export default function AuditCTA() {
  return (
    <section id="audit" className="relative w-full bg-night-950 py-20 md:py-24 lg:py-28 overflow-hidden">
      <div className="relative px-4 md:px-16 lg:px-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Steps */}
          <div data-reveal className="lg:col-span-6 lg:sticky lg:top-28">
            <h2 className="font-serif text-[2rem] md:text-[2.5rem] lg:text-[2.9rem] leading-[1.1] font-bold text-white tracking-tight [text-wrap:balance]">
              Start with a free 30-minute Solution Discovery Call.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.8] text-slate-300 max-w-[460px]">
              No cost and no commitment. We look at how your business runs today, show you what could be
              simpler, and tell you honestly whether it is worth doing now.
            </p>

            <ol className="mt-10">
              {process.map((p, i) => (
                <li key={p.no} className="relative pl-16 pb-9 last:pb-0">
                  {i < process.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[19px] top-12 bottom-2 w-px bg-white/15"></span>
                  )}
                  <span className="absolute left-0 top-0 w-10 h-10 rounded-full bg-blue-700 flex items-center justify-center text-[15px] font-medium text-white">
                    {i + 1}
                  </span>
                  <h3 className="font-serif text-[21px] leading-tight font-semibold text-white tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] text-blue-300">{p.meta}</p>
                  <p className="mt-2 text-[14px] leading-[1.75] text-slate-300 max-w-[420px]">{p.text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-[13px] text-slate-300">
              <a
                href="mailto:contact@vysonai.com"
                className="inline-flex items-center gap-2 hover:text-blue-300 transition-colors cursor-pointer"
              >
                <i className="ri-mail-line w-4 h-4 flex items-center justify-center text-blue-400"></i>
                contact@vysonai.com
              </a>
              <p className="inline-flex items-center gap-2">
                <i className="ri-map-pin-line w-4 h-4 flex items-center justify-center text-blue-400"></i>
                Ahmedabad, Gujarat, India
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
