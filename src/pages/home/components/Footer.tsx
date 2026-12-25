import { Link } from 'react-router-dom';

const pageLinks = [
  { label: 'Home', to: '/' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Blog', to: '/blog' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Use', to: '/terms' },
];

const solutionLinks = [
  { label: 'Websites & Web Apps', to: '/solutions/websites-web-apps' },
  { label: 'CRM & ERP Solutions', to: '/solutions/crm-erp' },
  { label: 'Automation & AI Agents', to: '/solutions/automation' },
];

export default function Footer() {
  return (
    <footer id="footer" className="relative w-full bg-[#f4efe5] pt-16 md:pt-20 pb-8 overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine opacity-40 mask-fade-y pointer-events-none"></div>

      <div className="relative w-full mx-auto max-w-[1560px] px-4 md:px-10 lg:px-16 xl:px-20">
        {/* Brand banner */}
        <div className="relative w-full rounded-[22px] md:rounded-[26px] overflow-hidden mb-12 md:mb-16 border border-hair bg-gradient-to-br from-white via-[#fbf8f1] to-white">
          <div className="relative px-6 py-9 md:px-12 md:py-12 lg:px-14 lg:py-14">
            <div className="flex items-start justify-between gap-6">
              <Link to="/" aria-label="VYSON AI — home" className="block w-full max-w-[820px] cursor-pointer">
                <img
                  src="/images/vyson-logo-header.webp"
                  alt="VYSON AI — Data, AI and digital solutions"
                  title="VYSON AI — data, AI and digital solutions"
                  loading="lazy"
                  decoding="async"
                  className="block w-full h-auto object-contain mix-blend-multiply"
                />
              </Link>
              <span className="hidden lg:inline-flex items-center gap-2 rounded-full border border-hair bg-white px-3 py-1.5 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-copper"></span>
                <span className="text-[9px] tracking-[0.24em] uppercase text-slate-500 font-mono whitespace-nowrap">
                  Gujarat, India
                </span>
              </span>
            </div>

            <div className="mt-7 md:mt-9 flex items-center gap-4">
              <span className="h-px flex-1 bg-[#e2dacb]"></span>
              <span className="text-[9px] md:text-[10px] tracking-[0.26em] md:tracking-[0.3em] uppercase text-slate-500 font-mono whitespace-nowrap">
                Data × AI × Digital Solutions
              </span>
              <span className="h-px flex-1 bg-[#e2dacb]"></span>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-9 lg:gap-8 text-[13.5px] text-slate-600">
          {/* Brand block */}
          <div className="col-span-2 lg:col-span-1">
            <p className="text-[10px] tracking-[0.3em] uppercase text-slate-400 font-mono">VYSON AI</p>
            <p className="mt-4 leading-[1.75] max-w-[250px]">
              We help businesses improve their digital presence, manage operations and automate repetitive work
              using AI and technology.
            </p>
            <p className="mt-4 text-[10px] tracking-[0.22em] uppercase text-slate-400 font-mono">
              Analyze. Solve. Build. Automate.
            </p>
          </div>

          {/* Pages */}
          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-slate-400 font-mono mb-4">Pages</p>
            <ul className="space-y-2.5">
              {pageLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="group inline-flex items-center gap-1.5 hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span className="block w-0 h-px bg-blue-700 transition-all group-hover:w-3"></span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-slate-400 font-mono mb-4">Solutions</p>
            <ul className="space-y-2.5">
              {solutionLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="group inline-flex items-center gap-1.5 hover:text-blue-700 transition-colors cursor-pointer"
                  >
                    <span className="block w-0 h-px bg-blue-700 transition-all group-hover:w-3"></span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-slate-400 font-mono mb-4">Contact</p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:viijetar@vysonai.com"
                  className="inline-flex items-center gap-2 hover:text-blue-700 transition-colors cursor-pointer break-all"
                >
                  <i className="ri-mail-line w-4 h-4 flex items-center justify-center text-blue-700"></i>
                  viijetar@vysonai.com
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <i className="ri-map-pin-line w-4 h-4 flex items-center justify-center text-blue-700"></i>
                Gujarat, India
              </li>
              <li className="inline-flex items-center gap-2">
                <i className="ri-time-line w-4 h-4 flex items-center justify-center text-blue-700"></i>
                Reply within one business day
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-ink text-paper text-[12.5px] hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              Book a Free Discovery Call
              <i className="ri-arrow-right-up-line w-4 h-4 flex items-center justify-center"></i>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-[#e2dacb] pt-6 text-[12px] text-slate-500">
          <p>© 2026 VYSON AI. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap">
              Terms of Use
            </Link>
            <span className="text-[10px] tracking-[0.22em] uppercase text-slate-400 font-mono">
              Data × AI × Digital Solutions
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}