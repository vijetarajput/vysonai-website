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

type Props = {
  /** Set on dark pages, where the logo needs its light version. */
  dark?: boolean;
};

export default function Footer({ dark = false }: Props) {
  return (
    <footer id="footer" className="relative w-full bg-slate-50 pt-20 md:pt-28 pb-10 overflow-hidden border-t border-slate-200 dark:bg-night-950 dark:border-white/10">
      <div className="absolute inset-0 bg-rules-v opacity-60 dark:hidden pointer-events-none"></div>

      <div className="relative px-4 md:px-16 lg:px-28">
        {/* Brand banner */}
        <div className="relative w-full rounded-[22px] md:rounded-[28px] overflow-hidden mb-14 md:mb-20 border border-slate-200 bg-gradient-to-br from-white via-blue-50/50 to-white dark:border-white/10 dark:from-night-900 dark:via-night-800 dark:to-night-900">
          <div className="relative px-6 py-10 md:px-14 md:py-14 lg:px-16 lg:py-16">
            <Link to="/" aria-label="VYSON AI — home" className="block w-full cursor-pointer">
              <img
                src={dark ? '/images/vyson-logo-header-light.webp' : '/images/vyson-logo-header.webp'}
                alt="VYSON AI — Data, AI and digital solutions"
                title="VYSON AI — data, AI and digital solutions"
                loading="lazy"
                decoding="async"
                className="block w-full h-auto object-contain mix-blend-multiply dark:mix-blend-normal"
              />
            </Link>

            <div className="mt-8 md:mt-10 flex items-center gap-4">
              <span className="h-px flex-1 bg-slate-200 dark:bg-white/10"></span>
              <span className="text-[9px] md:text-[10px] tracking-[0.28em] md:tracking-[0.3em] uppercase text-slate-500 dark:text-slate-400 font-mono whitespace-nowrap">
                Data × AI × Digital Solutions
              </span>
              <span className="h-px flex-1 bg-slate-200 dark:bg-white/10"></span>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 lg:gap-8 text-[13.5px] text-slate-600 dark:text-slate-300">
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
                  <Link to={l.to} className="hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer whitespace-nowrap">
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
                  <Link to={l.to} className="hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <p className="text-[10px] tracking-[0.28em] uppercase text-slate-400 font-mono mb-4">Contact</p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:viijetar@vysonai.com"
                  className="inline-flex items-center gap-2 hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer break-all"
                >
                  <i className="ri-mail-line w-4 h-4 flex items-center justify-center text-blue-700 dark:text-blue-400"></i>
                  viijetar@vysonai.com
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <i className="ri-map-pin-line w-4 h-4 flex items-center justify-center text-blue-700 dark:text-blue-400"></i>
                Gujarat, India
              </li>
              <li className="inline-flex items-center gap-2">
                <i className="ri-time-line w-4 h-4 flex items-center justify-center text-blue-700 dark:text-blue-400"></i>
                Reply within one business day
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-slate-950 text-white text-[12.5px] hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-500 transition cursor-pointer whitespace-nowrap"
            >
              Book a Free Discovery Call
              <i className="ri-arrow-right-up-line w-4 h-4 flex items-center justify-center"></i>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-slate-200 pt-6 text-[12px] text-slate-500 dark:border-white/10 dark:text-slate-400">
          <p>© 2026 VYSON AI. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer whitespace-nowrap">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer whitespace-nowrap">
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