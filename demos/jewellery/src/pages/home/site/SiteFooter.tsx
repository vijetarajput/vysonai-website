import { footerLinks, footerObject } from '@/mocks/site';
import CursorFollowImage from './CursorFollowImage';

/*
 * Grid map: contact cols 1–3; object cols 5–6; link groups cols 7–8 / 9–10 / 11–12.
 * Wordmark full content width with 96px breathing room; legal bar on the same 12 cols.
 */
const linkCols = ['md:!col-start-7', 'md:!col-start-9', 'md:!col-start-11'];

export default function SiteFooter() {
  return (
    <footer id="footer" className="relative overflow-hidden text-white pt-[var(--s-128)]">
      <div className="aur-wrap">
        <div className="aur-grid gap-y-[var(--s-48)] items-start">
          <div className="md:!col-span-3 flex flex-col gap-[var(--s-24)] aur-micro relative z-10">
            <p className="t-berry">Contact</p>
            <p className="text-white/75">care@aurele-paris.com<br />+33 1 42 60 18 24</p>
            <p className="text-white/75">Atelier<br />14 Rue Saint-Honoré, 75001 Paris</p>
          </div>
          <div className="md:!col-start-4 md:!col-span-3 flex md:justify-center relative z-0">
            <CursorFollowImage src={footerObject} alt="Sculptural gold cuff" title="AURÉLE Arc Cuff" slotClassName="w-40 h-40 md:w-48 md:h-48" delay={-4.5} />
          </div>
          {footerLinks.map((g, i) => (
            <nav key={g.title} className={`!col-span-6 md:!col-span-2 ${linkCols[i]} aur-micro relative z-10`} aria-label={g.title}>
              <p className="t-berry mb-[var(--s-24)]">{g.title}</p>
              <ul className="flex flex-col gap-[var(--s-8)]">
                {g.links.map((l) => (
                  <li key={l}><a href="#products" className="text-white/80 hover:text-white cursor-pointer whitespace-nowrap">{l}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <p className="relative z-10 aur-h text-center text-[22.5vw] leading-[0.8] mt-[var(--s-96)] select-none" aria-label="AURÉLE">AURÉLE</p>
      <div className="aur-wrap">
        <div className="relative z-10 aur-grid gap-y-[var(--s-8)] py-[var(--s-24)] mt-[var(--s-24)] border-t border-white/15 aur-micro text-white/60">
          <a href="#footer" className="md:!col-span-3 cursor-pointer">Privacy policy</a>
          <span className="md:!col-span-6 md:text-center">© 2026 AURÉLE. A fictional jewelry house. Holiday offers until 24 Dec.</span>
          <a href="#footer" className="md:!col-span-3 md:text-right cursor-pointer">Terms &amp; conditions</a>
        </div>
      </div>
    </footer>
  );
}