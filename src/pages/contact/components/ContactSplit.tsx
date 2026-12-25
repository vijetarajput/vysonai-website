import AuditForm from '@/components/feature/AuditForm';

const details = [
  {
    icon: 'ri-mail-line',
    label: 'Email',
    value: 'viijetar@vysonai.com',
    href: 'mailto:viijetar@vysonai.com',
    note: 'Best for longer questions',
  },
  {
    icon: 'ri-time-line',
    label: 'Response time',
    value: 'Within one business day',
    note: 'Usually much sooner',
  },
];

export default function ContactSplit() {
  return (
    <section
      id="contact-form"
      className="relative w-full bg-white py-16 md:py-20 lg:py-24 border-t border-slate-200/70 overflow-hidden scroll-mt-24"
    >
      <div className="absolute inset-0 bg-grid-fine opacity-55 mask-fade-y pointer-events-none"></div>

      <div className="relative px-4 md:px-16 lg:px-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left */}
          <div data-reveal className="lg:col-span-5">
            <p className="text-[11px] tracking-[0.3em] uppercase text-blue-700 font-mono mb-5">
              <span className="inline-block w-6 h-px bg-blue-700/70 align-middle mr-3"></span>
              Get in touch
            </p>
            <h2
              className="text-[1.8rem] md:text-[2.2rem] lg:text-[2.4rem] leading-[1.14] font-bold text-slate-950 tracking-tight mb-5"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Book a free 30-minute
              <br className="hidden md:block" /> Solution Discovery Call.
            </h2>
            <p className="text-[14.5px] leading-[1.85] text-slate-600 max-w-[420px] mb-8">
              Tell us a little about your business and what you are trying to improve. A real person reads
              every message and comes back with a time for the call.
            </p>

            <ul className="border-t border-slate-200">
              {details.map((d) => (
                <li key={d.label} className="border-b border-slate-200 py-5">
                  <div className="flex items-start gap-4">
                    <span className="w-10 h-10 shrink-0 rounded-full border border-blue-200 bg-white flex items-center justify-center">
                      <i className={`${d.icon} w-4 h-4 flex items-center justify-center text-[16px] text-blue-700`}></i>
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] tracking-[0.25em] uppercase text-slate-400 font-mono">{d.label}</p>
                      {d.href ? (
                        <a
                          href={d.href}
                          className="mt-1.5 block text-[15px] text-slate-900 hover:text-blue-700 transition-colors break-all cursor-pointer"
                        >
                          {d.value}
                        </a>
                      ) : (
                        <p className="mt-1.5 text-[15px] text-slate-900">{d.value}</p>
                      )}
                      <p className="mt-1 text-[12px] text-slate-500">{d.note}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-start gap-3 rounded-[16px] border border-blue-100 bg-blue-50/60 px-4 py-4">
              <i className="ri-shield-check-line w-4 h-4 flex items-center justify-center text-blue-700 mt-0.5 shrink-0"></i>
              <p className="text-[12.5px] leading-[1.7] text-slate-600">
                We use your details only to arrange the call. No newsletters, no lists, no reselling.
              </p>
            </div>
          </div>

          {/* Right — form */}
          <div data-reveal="scale" className="lg:col-span-7 w-full" style={{ ['--reveal-delay' as never]: '120ms' }}>
            <AuditForm id="contact-audit-form" />
          </div>
        </div>
      </div>
    </section>
  );
}