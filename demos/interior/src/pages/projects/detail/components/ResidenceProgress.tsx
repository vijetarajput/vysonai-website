import { Link } from 'react-router-dom';
import { projects } from '@/mocks/site';

type ResidenceProgressProps = {
  currentSlug: string;
  /** Active city filter carried through from the index, so returning keeps the chapter. */
  city?: string;
  /** Warm the next hero image on hover / focus only. */
  onPreload?: (src: string) => void;
};

export default function ResidenceProgress({ currentSlug, city = 'All', onPreload }: ResidenceProgressProps) {
  const total = projects.length;

  return (
    <nav aria-label="Residence progress">
      <div className="flex items-baseline justify-between gap-4 pb-3">
        <p className="mono text-accent-700">Residences</p>
        <p className="mono tabular-nums text-foreground-400">
          {String(projects.findIndex((p) => p.slug === currentSlug) + 1).padStart(2, '0')} /{' '}
          {String(total).padStart(2, '0')}
        </p>
      </div>

      <ol className="flex items-stretch border-t border-foreground-950/10">
        {projects.map((project, i) => {
          const active = project.slug === currentSlug;
          const number = String(i + 1).padStart(2, '0');

          return (
            <li key={project.slug} className="min-w-0 flex-1">
              <Link
                to={`/projects/${project.slug}`}
                state={{ city }}
                aria-current={active ? 'page' : undefined}
                aria-label={`Residence ${i + 1} of ${total}: ${project.name}, ${project.city}${active ? ' — current residence' : ''}`}
                onMouseEnter={() => onPreload?.(project.images[0])}
                onFocus={() => onPreload?.(project.images[0])}
                className="group flex flex-col gap-2 rounded-sm px-1 pb-4 pt-3 cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground-950"
              >
                <span
                  className={`mono tabular-nums transition-colors duration-300 ease-out ${
                    active ? 'text-foreground-950' : 'text-foreground-400 group-hover:text-foreground-700'
                  }`}
                >
                  {number}
                </span>
                <span
                  className={`h-px w-full origin-left transition-all duration-300 ease-out ${
                    active
                      ? 'bg-foreground-950'
                      : 'bg-foreground-950/15 group-hover:bg-foreground-950/40'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`mono hidden truncate transition-colors duration-300 ease-out sm:block ${
                    active ? 'text-foreground-800' : 'text-foreground-400 group-hover:text-foreground-600'
                  }`}
                >
                  {project.city}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}