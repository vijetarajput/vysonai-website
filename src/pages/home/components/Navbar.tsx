import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

type Props = {
  /** Set on dark pages, where the logo needs its light version. */
  dark?: boolean;
};

export default function Navbar({ dark = false }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-xl bg-white/85 border-b border-blue-100 dark:bg-night-950/85 dark:border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="w-full px-4 md:px-10 h-16 md:h-20 flex items-center justify-between">
        {/* Logo + wordmark */}
        <Link
          to="/"
          aria-label="VYSON AI — home"
          className="flex items-center gap-2.5 md:gap-3 shrink-0 py-2 pr-3 -ml-1 cursor-pointer group"
        >
          <img
            src={dark ? '/images/vyson-icon-light.webp' : '/images/vyson-icon.webp'}
            alt="VYSON AI logo"
            width={128}
            height={128}
            fetchPriority="high"
            decoding="async"
            className="h-9 md:h-11 lg:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="font-serif text-[1.35rem] md:text-[1.6rem] lg:text-[1.75rem] font-semibold tracking-tight leading-none text-slate-900 dark:text-white whitespace-nowrap">
            Vyson<span className="text-blue-600 dark:text-blue-400">-Ai</span>
          </span>
        </Link>

        {/* Desktop nav — centered pill */}
        <nav
          className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 px-2 py-1.5 rounded-full border border-blue-200/70 bg-white/60 dark:border-white/15 dark:bg-night-900/70 backdrop-blur-md"
          onMouseLeave={() => setHoverIdx(null)}
        >
          {navLinks.map((l, i) => {
            const active = isActive(l.to);
            return (
              <Link
                key={l.label}
                to={l.to}
                onMouseEnter={() => setHoverIdx(i)}
                className={`relative px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] rounded-full transition cursor-pointer whitespace-nowrap font-mono ${
                  hoverIdx === i || active ? 'text-blue-700 dark:text-white' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {(hoverIdx === i || (hoverIdx === null && active)) && (
                  <span className="absolute inset-0 rounded-full bg-blue-100/80 dark:bg-blue-500/30"></span>
                )}
                <span className="relative">{l.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-md bg-blue-700 text-white text-[12.5px] font-medium hover:bg-slate-900 dark:hover:bg-blue-500 transition cursor-pointer whitespace-nowrap"
          >
            <span>Book a Free Discovery Call</span>
            <i className="ri-arrow-right-up-line w-4 h-4 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"></i>
          </Link>
        </div>

        {/* Tablet CTA */}
        <Link
          to="/contact"
          className="hidden md:inline-flex lg:hidden items-center gap-2 px-3.5 py-2 rounded-md bg-blue-700 text-white text-[12px] font-medium hover:bg-slate-900 dark:hover:bg-blue-500 transition cursor-pointer whitespace-nowrap mr-2"
        >
          Book a Free Discovery Call
        </Link>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-md border border-blue-200 text-slate-900 dark:border-white/20 dark:text-white cursor-pointer"
        >
          <i className={`${open ? 'ri-close-line' : 'ri-menu-line'} text-xl w-5 h-5 flex items-center justify-center`}></i>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-blue-100 bg-white/95 dark:border-white/10 dark:bg-night-950/95 backdrop-blur-xl">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`px-3 py-3 text-sm rounded-md hover:bg-blue-50 dark:hover:bg-white/5 cursor-pointer font-mono uppercase tracking-[0.16em] ${
                  isActive(l.to) ? 'text-blue-700 dark:text-blue-300' : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-blue-700 text-white text-[13px] font-medium hover:bg-slate-900 dark:hover:bg-blue-500 cursor-pointer whitespace-nowrap"
            >
              Book a Free Discovery Call
              <i className="ri-arrow-right-up-line w-4 h-4 flex items-center justify-center"></i>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}