import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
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
        scrolled
          ? 'backdrop-blur-xl bg-[#faf8f3]/90 border-b border-hair'
          : 'bg-gradient-to-b from-[#faf8f3]/90 via-[#faf8f3]/40 to-transparent backdrop-blur-[2px]'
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
            src="/images/vyson-icon.webp"
            alt="VYSON AI logo"
            width={128}
            height={128}
            fetchPriority="high"
            decoding="async"
            className="h-9 md:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.04]"
          />
          <span
            className="font-serif text-[1.3rem] md:text-[1.55rem] lg:text-[1.7rem] font-semibold tracking-[-0.01em] leading-none text-ink whitespace-nowrap"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            Vyson<span className="text-blue-700">-Ai</span>
          </span>
        </Link>

        {/* Desktop nav — centered pill */}
        <nav
          className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-0.5 px-1.5 py-1.5 rounded-full border border-hair bg-white/70 backdrop-blur-md"
          onMouseLeave={() => setHoverIdx(null)}
        >
          {navLinks.map((l, i) => {
            const active = isActive(l.to);
            const highlighted = hoverIdx === i || (hoverIdx === null && active);
            return (
              <Link
                key={l.label}
                to={l.to}
                onMouseEnter={() => setHoverIdx(i)}
                className={`relative px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] rounded-full transition-colors cursor-pointer whitespace-nowrap font-mono ${
                  highlighted ? 'text-ink' : 'text-slate-500 hover:text-ink'
                }`}
              >
                {highlighted && <span className="absolute inset-0 rounded-full bg-[#ece6da]"></span>}
                <span className="relative flex items-center gap-1.5">
                  {active && <span className="w-1 h-1 rounded-full bg-copper"></span>}
                  {l.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-ink text-paper text-[12.5px] font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Book a Free Discovery Call</span>
            <i className="ri-arrow-right-up-line w-4 h-4 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"></i>
          </Link>
        </div>

        {/* Tablet CTA */}
        <Link
          to="/contact"
          className="hidden md:inline-flex lg:hidden items-center gap-2 px-3.5 py-2 rounded-md bg-ink text-paper text-[12px] font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap mr-2"
        >
          Book a Free Discovery Call
        </Link>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-md border border-hair bg-white/70 text-ink cursor-pointer"
        >
          <i className={`${open ? 'ri-close-line' : 'ri-menu-line'} text-xl w-5 h-5 flex items-center justify-center`}></i>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-hair bg-[#faf8f3]/95 backdrop-blur-xl">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`px-3 py-3 text-sm rounded-md hover:bg-[#ece6da] cursor-pointer font-mono uppercase tracking-[0.16em] ${
                  isActive(l.to) ? 'text-blue-700' : 'text-slate-700'
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-ink text-paper text-[13px] font-medium hover:bg-blue-700 cursor-pointer whitespace-nowrap"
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