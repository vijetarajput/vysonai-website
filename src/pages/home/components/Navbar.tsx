import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SolutionsMenu from './SolutionsMenu';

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
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const desktopNav = useRef<HTMLElement>(null);
  const solutionsButton = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSolutionsOpen(false);
  }, [pathname]);

  // The desktop dropdown closes on Escape and on a click or focus anywhere outside it.
  // The phone menu is separate: there the list opens in place and stays open.
  useEffect(() => {
    if (!solutionsOpen || open) return;
    const onOutside = (e: Event) => {
      if (!desktopNav.current?.contains(e.target as Node)) setSolutionsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setSolutionsOpen(false);
      solutionsButton.current?.focus();
    };
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [solutionsOpen, open]);

  const closeMenus = () => {
    setOpen(false);
    setSolutionsOpen(false);
  };

  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-xl border-b bg-night-950/85 border-white/10' : 'bg-transparent'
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
            src="/images/vyson-icon-light.webp"
            alt="VYSON AI logo"
            width={128}
            height={128}
            fetchPriority="high"
            decoding="async"
            className="h-9 md:h-11 lg:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="font-serif text-[1.35rem] md:text-[1.6rem] lg:text-[1.75rem] font-semibold tracking-tight leading-none text-white whitespace-nowrap">
            Vyson<span className="text-blue-400">-Ai</span>
          </span>
        </Link>

        {/* Desktop nav — centered pill */}
        <nav
          ref={desktopNav}
          className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 px-2 py-1.5 rounded-full border border-white/15 bg-night-900/70 backdrop-blur-md"
          onMouseLeave={() => setHoverIdx(null)}
        >
          {navLinks.map((l, i) => {
            const active = isActive(l.to);
            const className = `relative px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] rounded-full transition cursor-pointer whitespace-nowrap font-mono ${
              hoverIdx === i || active ? 'text-white' : 'text-slate-300 hover:text-white'
            }`;
            const highlight = (hoverIdx === i || (hoverIdx === null && active)) && (
              <span className="absolute inset-0 rounded-full bg-blue-500/30"></span>
            );
            if (l.to === '/solutions') {
              return (
                <button
                  key={l.label}
                  ref={solutionsButton}
                  type="button"
                  aria-expanded={solutionsOpen}
                  aria-controls="solutions-menu"
                  onClick={() => setSolutionsOpen(!solutionsOpen)}
                  onMouseEnter={() => setHoverIdx(i)}
                  className={className}
                >
                  {highlight}
                  <span className="relative inline-flex items-center gap-1">
                    {l.label}
                    <i
                      className={`ri-arrow-down-s-line w-3.5 h-3.5 -mr-1 flex items-center justify-center text-[14px] transition-transform ${
                        solutionsOpen ? 'rotate-180' : ''
                      }`}
                    ></i>
                  </span>
                </button>
              );
            }
            return (
              <Link key={l.label} to={l.to} onMouseEnter={() => setHoverIdx(i)} className={className}>
                {highlight}
                <span className="relative">{l.label}</span>
              </Link>
            );
          })}

          {/* Always in the page, so search engines can follow the links */}
          <div
            id="solutions-menu"
            onMouseEnter={() => setHoverIdx(null)}
            className={`absolute left-1/2 top-full mt-3 w-[min(980px,calc(100vw-2.5rem))] max-h-[calc(100vh-6.5rem)] -translate-x-1/2 overflow-y-auto rounded-[20px] border border-white/15 bg-night-900 p-6 shadow-2xl shadow-black/60 transition duration-200 ${
              solutionsOpen ? 'visible opacity-100' : 'invisible opacity-0 -translate-y-1'
            }`}
          >
            <SolutionsMenu onNavigate={closeMenus} />
          </div>
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-md bg-blue-700 text-white text-[12.5px] font-medium hover:bg-blue-500 transition cursor-pointer whitespace-nowrap"
          >
            <span>Book a Free Discovery Call</span>
            <i className="ri-arrow-right-up-line w-4 h-4 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"></i>
          </Link>
        </div>

        {/* Tablet CTA */}
        <Link
          to="/contact"
          className="hidden md:inline-flex lg:hidden items-center gap-2 px-3.5 py-2 rounded-md bg-blue-700 text-white text-[12px] font-medium hover:bg-blue-500 transition cursor-pointer whitespace-nowrap mr-2"
        >
          Book a Free Discovery Call
        </Link>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => {
            setOpen(!open);
            setSolutionsOpen(false);
          }}
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-md border border-white/20 text-white cursor-pointer"
        >
          <i className={`${open ? 'ri-close-line' : 'ri-menu-line'} text-xl w-5 h-5 flex items-center justify-center`}></i>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden max-h-[calc(100dvh-4rem)] md:max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-night-950/95 backdrop-blur-xl">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {navLinks.map((l) => {
              const className = `px-3 py-3 text-sm rounded-md hover:bg-white/5 cursor-pointer font-mono uppercase tracking-[0.16em] ${
                isActive(l.to) ? 'text-blue-300' : 'text-slate-200'
              }`;
              if (l.to === '/solutions') {
                return (
                  <div key={l.label}>
                    <button
                      type="button"
                      aria-expanded={solutionsOpen}
                      onClick={() => setSolutionsOpen(!solutionsOpen)}
                      className={`w-full flex items-center justify-between ${className}`}
                    >
                      {l.label}
                      <i
                        className={`ri-arrow-down-s-line w-5 h-5 flex items-center justify-center text-xl transition-transform ${
                          solutionsOpen ? 'rotate-180' : ''
                        }`}
                      ></i>
                    </button>
                    {solutionsOpen && (
                      <div className="my-2 ml-3 border-l border-white/15 pl-4">
                        <SolutionsMenu onNavigate={closeMenus} />
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link key={l.label} to={l.to} onClick={closeMenus} className={className}>
                  {l.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              onClick={closeMenus}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-blue-700 text-white text-[13px] font-medium hover:bg-blue-500 cursor-pointer whitespace-nowrap"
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