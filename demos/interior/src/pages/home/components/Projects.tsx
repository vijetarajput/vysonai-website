import { useRef } from 'react';
import { Link } from 'react-router-dom';
import useReveal from '@/hooks/useReveal';
import { projects } from '@/mocks/site';

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section ref={ref} id="projects" className="bg-background-50 pb-20 md:pb-28">
      <h2 className="t-h2 text-center px-4 md:px-12 pt-24 md:pt-40 pb-14 md:pb-20">
        <span data-split-group><span className="sw"><span data-split>What we&apos;ve&nbsp;</span></span><span className="sw"><span data-split>done</span></span></span>
      </h2>
      <div className="relative">
        {projects.map((p, idx) => (
          <article
            key={p.name}
            data-stack-page
            style={{ zIndex: idx + 1 }}
            className="relative md:sticky md:top-0 md:h-screen bg-background-50 border-t border-foreground-950/10 overflow-hidden"
          >
            <div data-stack-inner className="h-full px-4 md:px-12 py-10 md:pt-28 md:pb-10 flex flex-col">
              <div className="flex items-baseline justify-between gap-4 mb-6">
                <h3 className="t-h3">
                  <Link to={`/projects/${p.slug}`} className="link-line cursor-pointer">{p.name}</Link>{' '}
                  <span className="text-foreground-500">{p.city}</span>
                </h3>
                <span className="mono tabular-nums text-foreground-500 whitespace-nowrap">
                  {String(idx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 flex-1 min-h-0">
                {p.images.slice(0, 2).map((src, i) => (
                  <div key={src} className="group md:col-span-4 h-[70vh] md:h-full overflow-hidden cursor-pointer">
                    <img src={src} alt={`${p.name} interior ${i + 1}`} title={`${p.name} — ATELIER NOIR`} className="w-full h-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]" />
                  </div>
                ))}
                <div className="md:col-span-3 md:col-start-10 space-y-6 max-w-[360px] md:self-end">
                  {p.blocks.map((b) => (
                    <div key={b.h}>
                      <h4 className="mono mb-3">{b.h}</h4>
                      <p className="text-[15px] leading-[1.6] text-foreground-700">{b.p}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="px-4 md:px-12 py-12 md:py-16 border-t border-foreground-950/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="mono text-foreground-500">Six residences — Ahmedabad, Gandhinagar, Vadodara</p>
        <Link to="/projects" className="mono u-line whitespace-nowrap cursor-pointer w-fit">View the full index</Link>
      </div>
    </section>
  );
}