import { useEffect, useState, type MouseEvent } from 'react';
import type { LegalSection } from '@/lib/legal';

type TocProps = {
  sections: LegalSection[];
  contactEmail: string;
};

export function LegalToc({ sections, contactEmail }: TocProps) {
  const [active, setActive] = useState(sections[0]?.id ?? '');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-140px 0px -65% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 104;
    window.scrollTo({ top, behavior: 'smooth' });
    window.history.replaceState(null, '', `#${id}`);
    setActive(id);
  };

  return (
    <aside className="w-full lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:overscroll-contain pr-0 lg:pr-1">
      <div className="rounded-[20px] border border-slate-200 bg-slate-50/80 p-4 md:p-5">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="legal-toc-list"
          className="lg:hidden w-full flex items-center justify-between gap-3 cursor-pointer text-left"
        >
          <span className="flex items-center gap-3">
            <span className="block h-px w-6 bg-blue-700/60"></span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-slate-500 font-mono whitespace-nowrap">
              On this page
            </span>
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-blue-700 font-mono whitespace-nowrap">
            {open ? 'Hide' : 'Show'}
            <i
              className={`${
                open ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'
              } w-4 h-4 flex items-center justify-center`}
            ></i>
          </span>
        </button>

        <div className="hidden lg:flex items-center gap-3 mb-4">
          <span className="block h-px w-6 bg-blue-700/60"></span>
          <p className="text-[10px] tracking-[0.3em] uppercase text-slate-500 font-mono whitespace-nowrap">
            On this page
          </p>
        </div>

        <nav
          id="legal-toc-list"
          aria-label="Contents"
          className={`${open ? 'block' : 'hidden'} lg:block mt-4 lg:mt-0`}
        >
          <ol className="space-y-0.5">
            {sections.map((section, index) => {
              const isActive = active === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(event) => {
                      handleClick(event, section.id);
                      setOpen(false);
                    }}
                    className={`group flex items-start gap-3 rounded-md px-2.5 py-2 text-[12.5px] leading-snug transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-white text-blue-700 shadow-[0_1px_0_rgba(15,23,42,0.04)]'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    <span
                      className={`mt-0.5 text-[10px] font-mono tabular-nums shrink-0 ${
                        isActive ? 'text-blue-700' : 'text-slate-400'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">{section.title}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>

      <div className="mt-5 hidden lg:block rounded-[20px] border border-blue-100 bg-blue-50/60 p-5">
        <p className="text-[10px] tracking-[0.28em] uppercase text-blue-700 font-mono mb-2">Questions</p>
        <p className="text-[12.5px] leading-[1.7] text-slate-600 mb-3">
          Need something clarified before we start? Ask us directly — no forms needed.
        </p>
        <a
          href={`mailto:${contactEmail}`}
          className="inline-flex items-center gap-2 text-[12px] text-blue-700 hover:text-slate-950 transition-colors cursor-pointer break-all"
        >
          <i className="ri-mail-line w-4 h-4 flex items-center justify-center"></i>
          {contactEmail}
        </a>
      </div>
    </aside>
  );
}

type BodyProps = {
  sections: LegalSection[];
};

function Block({ block }: { block: LegalSection['blocks'][number] }) {
  if (block.kind === 'p') {
    return <p className="text-[14.5px] md:text-[15px] leading-[1.9] text-slate-600">{block.text}</p>;
  }

  if (block.kind === 'note') {
    return (
      <p className="inline-flex flex-wrap items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-[12px] tracking-[0.06em] text-slate-500 font-mono">
        <i className="ri-shield-check-line w-4 h-4 flex items-center justify-center text-blue-700"></i>
        {block.text}
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {block.items.map((item) => (
        <li key={item.text} className="flex items-start gap-3">
          <span className="mt-[9px] w-1.5 h-1.5 shrink-0 rounded-full bg-blue-600/70"></span>
          <span className="min-w-0 text-[14.5px] md:text-[15px] leading-[1.9] text-slate-600">
            {item.label && <strong className="font-semibold text-slate-950">{item.label}: </strong>}
            {item.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function LegalBody({ sections }: BodyProps) {
  return (
    <div className="space-y-0">
      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-28 border-t border-slate-200 py-9 first:border-t-0 first:pt-0 md:py-11"
        >
          <div className="flex items-start gap-4 md:gap-6">
            <span
              className="hidden sm:block pt-2 text-[11px] tracking-[0.18em] text-blue-700/70 font-mono tabular-nums shrink-0"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0 flex-1">
              <h2
                className="text-[1.45rem] md:text-[1.75rem] leading-[1.25] font-bold text-slate-950 tracking-tight mb-4"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                <span className="sm:hidden text-blue-700/70 font-mono text-[11px] tracking-[0.18em] mr-2 align-middle">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {section.title}
              </h2>
              <div className="space-y-4">
                {section.blocks.map((block, blockIndex) => (
                  <Block key={`${section.id}-${blockIndex}`} block={block} />
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}