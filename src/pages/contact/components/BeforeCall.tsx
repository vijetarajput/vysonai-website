const items = [
  {
    no: '01',
    title: 'You describe a normal week',
    text: 'Calls, messages, enquiries, follow-ups, the reporting that eats a Friday. Ten minutes of description is enough.',
  },
  {
    no: '02',
    title: 'We look at one workflow',
    text: 'We take the task you mention most and map it end to end — where it starts, who touches it and where it stalls.',
  },
  {
    no: '03',
    title: 'You leave with a view',
    text: 'A short written summary of the two or three changes worth making first, and what each would involve.',
  },
];

export default function BeforeCall() {
  return (
    <section className="relative w-full bg-white py-16 md:py-20 lg:py-24 border-t border-slate-200/70 overflow-hidden">
      <div className="relative px-4 md:px-16 lg:px-28">
        <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.3em] uppercase text-blue-700 font-mono mb-5">
              <span className="inline-block w-6 h-px bg-blue-700/70 align-middle mr-3"></span>
              What happens in the call
            </p>
            <h2
              className="text-[1.8rem] md:text-[2.2rem] lg:text-[2.4rem] leading-[1.15] font-bold text-slate-950 tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Thirty minutes, no preparation needed.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <a
              href="#contact-form"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-blue-700 text-white text-[13.5px] font-medium hover:bg-slate-900 transition cursor-pointer whitespace-nowrap"
            >
              Book a free Solution Discovery Call
              <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
            </a>
          </div>
        </div>

        <div data-reveal-stagger className="grid grid-cols-1 md:grid-cols-3 gap-px bg-slate-200 border-y border-slate-200">
          {items.map((i) => (
            <div key={i.no} className="stagger-child bg-white py-7 md:pr-8">
              <span className="text-[10px] tracking-[0.25em] uppercase text-slate-300 font-mono">{i.no}</span>
              <h3
                className="mt-4 text-[19px] leading-tight font-semibold text-slate-950 tracking-tight mb-2.5"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                {i.title}
              </h3>
              <p className="text-[13.5px] leading-[1.8] text-slate-600 max-w-[300px]">{i.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}