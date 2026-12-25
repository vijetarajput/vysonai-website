import { useCallback, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import useReveal from '@/hooks/useReveal';
import ResidenceProgress from './components/ResidenceProgress';
import {
  findProject,
  nextProject,
  prevProject,
  pressPlaceholders,
  projects,
} from '@/mocks/site';

/** Decode a single hero image ahead of time. Never blocks the main thread. */
const preload = (src?: string) => {
  if (!src || typeof window === 'undefined') return;
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
};

const focusRing =
  'focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-foreground-950';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  // City filter handed over from the index — kept on every hop and restored on the way back.
  const cityState = (location.state as { city?: string } | null)?.city ?? 'All';
  const backTo = cityState === 'All' ? '/projects' : `/projects?city=${encodeURIComponent(cityState)}`;

  const project = findProject(slug);
  const next = project ? nextProject(project.slug) : null;
  const prev = project ? prevProject(project.slug) : null;

  // Preload only the next residence's primary image — not the whole set.
  useEffect(() => {
    if (!next) return;
    preload(next.images[0]);
  }, [next]);

  const goTo = useCallback(
    (target: string) => {
      navigate(`/projects/${target}`, { state: { city: cityState } });
    },
    [navigate, cityState],
  );

  // Arrow keys move between residences, unless the user is typing.
  useEffect(() => {
    if (!next || !prev) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const el = document.activeElement as HTMLElement | null;
      if (el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable)) return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goTo(next.slug);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goTo(prev.slug);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [next, prev, goTo]);

  if (!project || !next || !prev) {
    return (
      <div className="min-w-0 bg-background-50">
        <Navbar />
        <main className="pt-16 md:pt-20 px-4 md:px-12 py-24 md:py-32 min-h-[70vh] flex flex-col justify-center">
          <p className="mono text-accent-700">Not in the index</p>
          <h1 className="t-h2 mt-6">Residence<br /><span className="text-foreground-500">not found</span></h1>
          <p className="t-body mt-6 max-w-[440px] text-foreground-700">
            This project may have been renamed or moved. The full index of six residences is still here.
          </p>
          <Link to="/projects" className={`mono u-line mt-8 w-fit whitespace-nowrap cursor-pointer ${focusRing}`}>
            Back to projects index
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const index = projects.findIndex((p) => p.slug === project.slug);

  return (
    <div className="min-w-0 bg-background-50">
      <Navbar />
      <main ref={ref} className="pt-16 md:pt-20">
        {/* Screen-reader announcement for position + the residence up next */}
        <p className="sr-only" aria-live="polite">
          Residence {index + 1} of {projects.length}: {project.name}, {project.city}. Next residence: {next.name}.
        </p>

        <section className="px-4 md:px-12 pt-8 md:pt-14">
          <nav aria-label="Breadcrumb" data-fade>
            <Link
              to={backTo}
              aria-label="Back to the projects index"
              className={`group mono inline-flex min-h-[44px] items-center gap-2.5 rounded-sm text-foreground-500 transition-colors duration-500 ease-out hover:text-foreground-950 cursor-pointer whitespace-nowrap ${focusRing}`}
            >
              <i className="ri-arrow-left-line text-[14px] transition-transform duration-500 ease-out group-hover:-translate-x-1" aria-hidden="true" />
              <span>Back to index</span>
            </Link>
          </nav>

          <h1 className="t-h2 mt-6" data-fade>{project.name}</h1>
          <p className="t-body mt-6 max-w-[620px] text-foreground-800" data-fade>{project.summary}</p>
        </section>

        <div className="mt-10 md:mt-14 h-[52vh] md:h-[78vh] w-full overflow-hidden bg-background-100" data-clip>
          <img
            src={project.images[0]}
            alt={`${project.name} in ${project.city} — main interior view`}
            title={`${project.name} — ATELIER NOIR`}
            fetchPriority="high"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <section className="px-4 md:px-12">
          <dl className="grid grid-cols-2 md:grid-cols-4 border-t border-foreground-950/10">
            {[
              { label: 'Year', value: project.year },
              { label: 'Area', value: project.area },
              { label: 'Location', value: project.city },
              { label: 'Scope', value: project.scope },
            ].map((m) => (
              <div key={m.label} className="border-b border-foreground-950/10 py-6 md:py-8 pr-4 md:border-b-0 md:border-r md:last:border-r-0 md:pl-6 md:first:pl-0" data-fade>
                <dt className="mono text-foreground-500">{m.label}</dt>
                <dd className="t-body mt-2 text-foreground-950">{m.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="px-4 md:px-12 pt-10 md:pt-12" data-fade>
          <ResidenceProgress currentSlug={project.slug} city={cityState} onPreload={preload} />
        </section>

        {/* Previous / next residence — reachable by mouse, keyboard and screen readers */}
        <nav
          aria-label="Move between residences"
          className="px-4 md:px-12 pb-10 md:pb-14 pt-8 md:pt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <Link
            to={`/projects/${prev.slug}`}
            state={{ city: cityState }}
            onMouseEnter={() => preload(prev.images[0])}
            onFocus={() => preload(prev.images[0])}
            aria-label={`Previous residence: ${prev.name}, ${prev.city}`}
            className={`group mono inline-flex items-center gap-3 text-foreground-600 transition-colors hover:text-foreground-950 cursor-pointer ${focusRing}`}
          >
            <i className="ri-arrow-left-line text-[14px] transition-transform duration-500 group-hover:-translate-x-1" aria-hidden="true" />
            <span className="whitespace-nowrap">Previous — {prev.name}</span>
          </Link>
          <span className="mono hidden text-foreground-400 sm:block" aria-hidden="true">
            Use ← → to move between residences
          </span>
          <Link
            to={`/projects/${next.slug}`}
            state={{ city: cityState }}
            onMouseEnter={() => preload(next.images[0])}
            onFocus={() => preload(next.images[0])}
            aria-label={`Next residence: ${next.name}, ${next.city}`}
            className={`group mono inline-flex items-center gap-3 text-foreground-600 transition-colors hover:text-foreground-950 cursor-pointer sm:justify-end ${focusRing}`}
          >
            <span className="whitespace-nowrap">Next — {next.name}</span>
            <i className="ri-arrow-right-line text-[14px] transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </nav>

        <section className="px-4 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 border-t border-foreground-950/10">
          <div className="lg:col-span-3">
            <p className="mono text-accent-700" data-fade>The Brief</p>
          </div>
          <div className="lg:col-span-7 space-y-6">
            {project.brief.map((para) => (
              <p key={para.slice(0, 24)} className="t-body text-[17px] leading-[1.75] text-foreground-800" data-fade>
                {para}
              </p>
            ))}
          </div>
        </section>

        <section className="px-4 md:px-12 pb-16 md:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
          <div className="lg:col-span-7 h-[420px] md:h-[680px] overflow-hidden bg-background-100" data-clip>
            <img
              src={project.images[1]}
              alt={`${project.name} — interior detail`}
              title={`${project.name} — ATELIER NOIR`}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="lg:col-span-5 lg:pt-24 h-[360px] md:h-[480px] overflow-hidden bg-background-100" data-clip>
            <img
              src={project.images[2]}
              alt={`${project.name} — room view`}
              title={`${project.name} — ATELIER NOIR`}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </section>

        <section
          aria-labelledby="materials-heading"
          className="px-4 md:px-12 pb-16 md:pb-24 pt-14 md:pt-20 border-t border-foreground-950/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-3 lg:sticky lg:top-32 lg:self-start">
              <h2 id="materials-heading" className="mono text-accent-700" data-fade>
                Materials &amp; Craft
              </h2>
              <p className="mt-4 max-w-[280px] text-[13px] leading-[1.7] text-foreground-500" data-fade>
                A working index of the surfaces, joinery and finishes that give this residence its character.
              </p>
              <p className="mono mt-6 tabular-nums text-foreground-400" data-fade>
                {String(project.materials.length).padStart(2, '0')} — Index
              </p>
            </div>

            <ol className="lg:col-span-8 lg:col-start-5 border-t border-foreground-950/15">
              {project.materials.map((material, i) => (
                <li key={material} className="group border-b border-foreground-950/15" data-fade>
                  <div className="flex items-baseline gap-4 md:gap-8 py-5 md:py-6 transition-colors duration-500 ease-out group-hover:bg-background-100/70">
                    <span className="mono w-6 shrink-0 tabular-nums text-foreground-400 transition-colors duration-500 ease-out group-hover:text-accent-700">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="t-h3 flex-1 text-[19px] md:text-[26px] text-foreground-950 transition-transform duration-500 ease-out group-hover:translate-x-1">
                      {material}
                    </span>
                    <span
                      className="hidden sm:block h-px w-8 shrink-0 bg-foreground-950/20 transition-all duration-500 ease-out group-hover:w-14 group-hover:bg-accent-500"
                      aria-hidden="true"
                    />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Selected press & recognition — placeholders only, nothing invented */}
        <section
          aria-labelledby="press-heading"
          className="px-4 md:px-12 pb-16 md:pb-28 border-t border-foreground-950/10 pt-14 md:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16"
        >
          <div className="lg:col-span-3">
            <h2 id="press-heading" className="mono text-accent-700" data-fade>
              Selected Press &amp; Recognition
            </h2>
            <p className="mt-4 max-w-[260px] text-[13px] leading-[1.6] text-foreground-500" data-fade>
              Placeholder entries. Verified publications, awards and mentions are added here once confirmed — none are
              listed until then.
            </p>
          </div>
          <ul className="lg:col-span-9 border-t border-foreground-950/10">
            {pressPlaceholders.map((entry) => (
              <li
                key={entry.kind}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-foreground-950/10 py-5 md:py-6"
                data-fade
              >
                <div className="min-w-0">
                  <p className="t-h3 text-[20px] md:text-[24px] text-foreground-800">{entry.outlet}</p>
                  <p className="mono mt-2 text-foreground-500">{entry.kind}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="rounded-full border border-foreground-950/20 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-foreground-500">
                    Placeholder
                  </span>
                  <span className="mono tabular-nums text-foreground-400">{entry.year}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-foreground-950 text-background-50">
          <div className="px-4 md:px-12 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-6">
              <p className="mono text-background-50/50" data-fade>Next residence</p>
              <h2 className="t-h2 mt-5" data-fade>
                <Link
                  to={`/projects/${next.slug}`}
                  state={{ city: cityState }}
                  onMouseEnter={() => preload(next.images[0])}
                  onFocus={() => preload(next.images[0])}
                  className="link-line cursor-pointer rounded-sm focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-background-50"
                >
                  {next.name}
                </Link>
              </h2>
              <p className="mono mt-4 text-background-50/60" data-fade>{next.city} — {next.year}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  to={`/projects/${next.slug}`}
                  state={{ city: cityState }}
                  onMouseEnter={() => preload(next.images[0])}
                  onFocus={() => preload(next.images[0])}
                  className="mono u-line whitespace-nowrap cursor-pointer rounded-sm focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-background-50"
                  data-fade
                >
                  View residence
                </Link>
                <Link
                  to="/inquiry"
                  className="mono u-line whitespace-nowrap cursor-pointer rounded-sm text-background-50/70 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-background-50"
                  data-fade
                >
                  Start a project
                </Link>
              </div>
            </div>
            <Link
              to={`/projects/${next.slug}`}
              state={{ city: cityState }}
              onMouseEnter={() => preload(next.images[0])}
              onFocus={() => preload(next.images[0])}
              className="lg:col-span-5 lg:col-start-8 block h-[300px] md:h-[380px] overflow-hidden cursor-pointer group rounded-sm focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-background-50"
              aria-label={`Next residence: ${next.name}, ${next.city}`}
              data-clip
            >
              <img
                src={next.images[0]}
                alt={`${next.name} in ${next.city}`}
                title={`${next.name} — ATELIER NOIR`}
                className="w-full h-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
              />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}