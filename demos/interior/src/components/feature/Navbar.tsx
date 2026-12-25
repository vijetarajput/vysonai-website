import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { contact } from '@/mocks/site';
import { scrollToSection, scrollToTop } from '@/components/feature/SmoothScroll';

type SectionLink = { label: string; id?: string; to?: string };

const SECTION_LINKS: SectionLink[] = [
  { label: 'Work', id: 'projects' },
  { label: 'Index', to: '/projects' },
  { label: 'Studio', id: 'philosophy' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const solid = pathname !== '/' || scrolled || open;

  // Already on the home page: glide back up to the hero instead of reloading the route.
  const goHome = (e: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (pathname === '/') {
      e.preventDefault();
      scrollToTop();
    }
  };

  // Section links scroll in place on the home page, otherwise they land on the home page first.
  const goSection = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    setOpen(false);
    if (pathname === '/') {
      e.preventDefault();
      scrollToSection(id);
      return;
    }
    // Navigating from another page: use the hash deep link.
  };

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${solid ? 'bg-background-50 text-foreground-950 border-b border-foreground-950/10' : 'bg-transparent text-background-50 border-b border-transparent'}`}>
      <nav className="relative grid grid-cols-[1fr_auto_1fr] items-center px-4 md:px-12 h-16 md:h-20">
        <button type="button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="md:hidden w-8 h-8 flex items-center justify-center cursor-pointer whitespace-nowrap">
          <i className={`${open ? 'ri-close-line' : 'ri-menu-line'} text-xl`} />
        </button>
        <div className="hidden md:flex items-center gap-8" aria-hidden="false">
          <Link
            to="/"
            onClick={goHome}
            aria-current={pathname === '/' ? 'page' : undefined}
            className="mono link-line whitespace-nowrap cursor-pointer opacity-90 hover:opacity-100"
          >
            Home
          </Link>
          {SECTION_LINKS.map((l) => (l.to ? (
            <Link key={l.label} to={l.to} className="mono link-line whitespace-nowrap cursor-pointer opacity-90 hover:opacity-100">{l.label}</Link>
          ) : (
            <a
              key={l.label}
              href={`${__BASE_PATH__}#${l.id}`}
              onClick={(e) => goSection(e, l.id as string)}
              className="mono link-line whitespace-nowrap cursor-pointer opacity-90 hover:opacity-100"
            >
              {l.label}
            </a>
          )))}
        </div>
        <Link to="/" onClick={goHome} className="font-heading text-[16px] md:text-[22px] uppercase tracking-[0.22em] whitespace-nowrap cursor-pointer">Atelier Noir</Link>
        <div className="flex items-center justify-end gap-6 md:gap-10">
          <a href={`mailto:${contact.email}`} className="mono link-line hidden lg:inline whitespace-nowrap cursor-pointer opacity-90 hover:opacity-100">{contact.email}</a>
          <Link to="/inquiry" className="mono u-line whitespace-nowrap cursor-pointer">Inquire<span className="hidden sm:inline">&nbsp;Now</span></Link>
        </div>
      </nav>
      {open && (
        <div className="md:hidden bg-background-50 text-foreground-950 border-t border-foreground-950/10 px-4 py-6 flex flex-col gap-5">
          <Link to="/" onClick={goHome} aria-current={pathname === '/' ? 'page' : undefined} className="mono cursor-pointer">Home</Link>
          {SECTION_LINKS.map((l) => (l.to ? (
            <Link key={l.label} to={l.to} onClick={() => setOpen(false)} className="mono cursor-pointer">{l.label}</Link>
          ) : (
            <a
              key={l.label}
              href={`${__BASE_PATH__}#${l.id}`}
              onClick={(e) => goSection(e, l.id as string)}
              className="mono cursor-pointer"
            >
              {l.label}
            </a>
          )))}
          <a href={`mailto:${contact.email}`} className="mono link-line w-fit break-all cursor-pointer opacity-90 hover:opacity-100">{contact.email}</a>
          <Link to="/inquiry" onClick={() => setOpen(false)} className="mono cursor-pointer">Start an inquiry</Link>
        </div>
      )}
    </header>
  );
}