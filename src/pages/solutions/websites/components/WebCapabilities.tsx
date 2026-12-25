const capabilities = [
  {
    icon: 'ri-building-line',
    title: 'Business & company websites',
    text: 'A clear, credible website that explains what you do, who it is for and how to start a conversation.',
  },
  {
    icon: 'ri-gallery-line',
    title: 'Portfolio & catalogue sites',
    text: 'Image-first layouts for studios, jewellers and makers, with projects or collections that are easy to browse.',
  },
  {
    icon: 'ri-apps-2-line',
    title: 'Web apps & client portals',
    text: 'Logged-in areas, dashboards and internal tools for the work that spreadsheets handle badly.',
  },
  {
    icon: 'ri-rocket-2-line',
    title: 'Campaign & landing pages',
    text: 'Focused pages for a launch or an ad campaign, with one clear action and enquiry tracking.',
  },
];

const included = [
  'Responsive layouts for desktop, tablet and mobile',
  'Fast loading pages with clean, structured content',
  'Search-friendly page titles, descriptions and headings',
  'Enquiry forms connected to your inbox or CRM',
  'Content you can update without a developer',
  'Handover walkthrough for your team',
];

export default function WebCapabilities() {
  return (
    <section className="relative w-full bg-night-950 py-16 md:py-20 lg:py-24 border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-dots-soft-lg opacity-40 mask-radial-fade pointer-events-none"></div>

      <div className="relative px-4 md:px-16 lg:px-28">
        <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.3em] uppercase text-blue-300 font-mono mb-5">
              <span className="inline-block w-6 h-px bg-blue-400/70 align-middle mr-3"></span>
              What we build
            </p>
            <h2
              className="text-[1.8rem] md:text-[2.2rem] lg:text-[2.5rem] leading-[1.14] font-bold text-white tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Websites that explain the business
              <br className="hidden md:block" /> and earn the enquiry.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-[1.85] text-slate-300 max-w-[420px]">
              Every build starts with structure: what a visitor needs to understand, in what order, and what
              should happen next. Design comes after that, not before.
            </p>
          </div>
        </div>

        <div data-reveal-stagger className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-[20px] overflow-hidden">
          {capabilities.map((c) => (
            <div key={c.title} className="stagger-child bg-night-900 p-6 md:p-8">
              <span className="w-11 h-11 rounded-full border border-blue-400/25 bg-night-900 flex items-center justify-center">
                <i className={`${c.icon} w-5 h-5 flex items-center justify-center text-[17px] text-blue-300`}></i>
              </span>
              <h3
                className="mt-5 text-[19px] leading-tight font-semibold text-white tracking-tight"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                {c.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.75] text-slate-300 max-w-[380px]">{c.text}</p>
            </div>
          ))}
        </div>

        <div data-reveal className="mt-6 rounded-[20px] border border-blue-400/25 bg-blue-500/10 p-6 md:p-8">
          <p className="text-[10px] tracking-[0.3em] uppercase text-blue-300 font-mono mb-5">Included in every build</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
            {included.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[13px] leading-snug text-slate-200">
                <i className="ri-check-line w-4 h-4 flex items-center justify-center text-[13px] text-blue-300 mt-0.5 shrink-0"></i>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}