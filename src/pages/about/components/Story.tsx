const practical = [
  'One point of contact from the first conversation to handover',
  'Scope written down before any work begins',
  'Training and simple documentation included at the end',
];

export default function Story() {
  return (
    <section className="relative w-full bg-white py-16 md:py-20 lg:py-24 border-t border-slate-200/70 overflow-hidden">
      <div className="absolute inset-0 bg-dots-soft-lg opacity-45 mask-radial-fade pointer-events-none"></div>

      <div className="relative px-4 md:px-16 lg:px-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">
          {/* Image */}
          <div data-reveal="scale" className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/5] max-w-[440px] rounded-[28px] overflow-hidden bg-slate-100 img-zoom">
              <img
                src="/images/about-desk.webp"
                alt="A desk with notes from a founder on a Solution Discovery Call with a small business owner"
                title="Where every project starts: understanding how the business runs"
                width={1000}
                height={1250}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-white/70 rounded-tl-md"></span>
              <span className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-white/70 rounded-br-md"></span>
            </div>
            <div className="absolute -bottom-6 -right-2 md:-right-6 bg-white rounded-2xl border border-blue-100 px-5 py-4 max-w-[220px]">
              <p
                className="text-[14px] leading-tight font-semibold text-slate-950"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                Small team, direct contact
              </p>
              <p className="mt-1.5 text-[10px] tracking-[0.22em] uppercase text-slate-400 font-mono">
                You speak to the people building it
              </p>
            </div>
          </div>

          {/* Copy */}
          <div data-reveal className="lg:col-span-7" style={{ ['--reveal-delay' as never]: '120ms' }}>
            <p className="text-[11px] tracking-[0.3em] uppercase text-blue-700 font-mono mb-6">
              <span className="inline-block w-6 h-px bg-blue-700/70 align-middle mr-3"></span>
              Who we are
            </p>
            <h2
              className="text-[1.8rem] md:text-[2.2rem] lg:text-[2.5rem] leading-[1.14] font-bold text-slate-950 tracking-tight mb-6"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              A digital solutions company
              <br className="hidden md:block" /> that starts with the problem.
            </h2>

            <div className="space-y-5 text-[14.5px] leading-[1.85] text-slate-600 max-w-[560px]">
              <p>
                VYSON AI works with businesses that know something in their day is slower than it should be.
                An enquiry that never got a reply. A spreadsheet nobody fully trusts. A website that does not
                reflect the quality of the work behind it.
              </p>
              <p>
                We work across three areas — digital presence, business systems and automation — because the
                problem usually is not only a website issue or only a software issue. It sits between the two.
              </p>
              <p className="text-slate-800">
                Our approach is deliberately practical: understand how the business runs, agree what should
                change, build only that, then make sure your team can run it without us.
              </p>
            </div>

            <ul className="mt-8 space-y-3">
              {practical.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[13px] leading-[1.7] text-slate-700">
                  <i className="ri-check-line w-4 h-4 flex items-center justify-center text-[14px] text-blue-700 mt-0.5 shrink-0"></i>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}