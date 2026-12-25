import { useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import useReveal from '@/hooks/useReveal';
import { cities, projects } from '@/mocks/site';
import ProjectRow from './components/ProjectRow';

const FILTERS = ['All', ...cities];

export default function ProjectsPage() {
  const ref = useRef<HTMLElement>(null);
  // The city lives in the URL, so browser back / forward and shared links restore it.
  const [searchParams, setSearchParams] = useSearchParams();
  const cityParam = searchParams.get('city');
  const activeCity = cityParam && cities.includes(cityParam) ? cityParam : 'All';
  useReveal(ref);

  const selectCity = (city: string) => {
    setSearchParams(city === 'All' ? {} : { city }, { replace: true });
  };

  const visible = activeCity === 'All' ? projects : projects.filter((p) => p.city === activeCity);

  return (
    <div className="min-w-0 bg-background-50">
      <Navbar />
      <main ref={ref} className="pt-16 md:pt-20">
        <section className="px-4 md:px-12 pt-16 md:pt-24 pb-10 md:pb-14 border-b border-foreground-950/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-7">
              <p className="mono text-accent-700" data-fade>
                Selected Work — {String(projects.length).padStart(2, '0')} Residences
              </p>
              <h1 className="t-h2 mt-6" data-fade>
                <span className="block">Projects</span>
                <span className="block text-foreground-500 lg:pl-[24%]">Index</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="t-body max-w-[440px] text-foreground-800" data-fade>
                Six homes across Gujarat, each one drawn around the light, the material and the rituals of the
                people who live in it. Browse the index, then tell us which one feels closest to what you have
                in mind.
              </p>
            </div>
          </div>
        </section>

        {/* Sticky city filter — sits just below the fixed navbar in an opaque band,
            so it never lets project imagery or copy show through as you scroll. */}
        <div className="sticky top-16 md:top-20 z-30 border-b border-foreground-950/10 bg-background-50/95 backdrop-blur-md">
          <div className="px-4 md:px-12 h-14 md:h-16 flex items-center justify-between gap-4">
            <div
              className="min-w-0 flex-1 flex items-center gap-1 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              role="group"
              aria-label="Filter residences by city"
            >
              {FILTERS.map((city) => {
                const isActive = activeCity === city;
                return (
                  <button
                    key={city}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectCity(city)}
                    className={`mono inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full px-3.5 md:px-4 transition-colors duration-300 ease-out cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground-950 ${
                      isActive
                        ? 'bg-foreground-950 text-background-50'
                        : 'text-foreground-500 hover:text-foreground-950 hover:bg-foreground-950/[0.04]'
                    }`}
                  >
                    {city}
                  </button>
                );
              })}
            </div>
            <p className="mono tabular-nums text-foreground-400 whitespace-nowrap hidden sm:block">
              {String(visible.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </p>
          </div>
        </div>

        <section aria-live="polite" aria-label="Residences" className="scroll-mt-32 md:scroll-mt-36">
          {visible.map((project, idx) => (
            <ProjectRow
              key={project.slug}
              project={project}
              index={idx}
              total={visible.length}
              dark={idx % 2 === 1}
              city={activeCity}
            />
          ))}
        </section>

        <section className="bg-background-50 px-4 md:px-12 py-16 md:py-24 border-t border-foreground-950/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <p className="mono text-foreground-500" data-fade>Next</p>
              <p className="t-h3 mt-4 max-w-[620px]" data-fade>
                <span className="block">Your residence</span>
                <span className="block text-foreground-500">could be the seventh.</span>
              </p>
            </div>
            <Link to="/inquiry" className="mono u-line whitespace-nowrap cursor-pointer w-fit" data-fade>
              Start a project
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}