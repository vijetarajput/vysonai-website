import { Link } from 'react-router-dom';
import type { Project } from '@/mocks/site';

type ProjectRowProps = {
  project: Project;
  index: number;
  total: number;
  /** Alternating chapter rhythm: every other residence sits on the dark ground. */
  dark: boolean;
  /** Currently selected city filter — carried to the detail page so "Back to index" restores it. */
  city: string;
};

const IMAGE_CAPTIONS = ['Interior', 'Detail'];

export default function ProjectRow({ project, index, total, dark, city }: ProjectRowProps) {
  const number = String(index + 1).padStart(2, '0');
  const totalLabel = String(total).padStart(2, '0');
  const headingId = `residence-${project.slug}`;

  const c = dark
    ? {
        row: 'bg-foreground-950 text-background-50',
        rule: 'border-background-50/15',
        num: 'text-background-50/40',
        numSoft: 'text-background-50/25',
        meta: 'text-background-50/60',
        caption: 'text-background-50/55',
        captionRule: 'bg-background-50/25',
        blockHead: 'text-background-50',
        blockBody: 'text-background-50/65',
        link: 'text-background-50',
        img: 'bg-foreground-900',
        focus: 'focus-visible:outline-background-50',
      }
    : {
        row: 'bg-background-50 text-foreground-950',
        rule: 'border-foreground-950/10',
        num: 'text-foreground-400',
        numSoft: 'text-foreground-300',
        meta: 'text-foreground-500',
        caption: 'text-foreground-500',
        captionRule: 'bg-foreground-950/15',
        blockHead: 'text-foreground-950',
        blockBody: 'text-foreground-700',
        link: 'text-foreground-950',
        img: 'bg-background-100',
        focus: 'focus-visible:outline-foreground-950',
      };

  const focusRing = `focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 ${c.focus}`;

  return (
    <article
      className={`${c.row} ${index === 0 ? 'border-t-0' : 'border-t'} ${c.rule} px-4 md:px-12 py-12 md:py-20`}
      aria-labelledby={headingId}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-3 lg:sticky lg:top-36 lg:self-start">
          <div className="flex items-baseline justify-between gap-4 lg:block">
            <span className={`mono tabular-nums ${c.num}`} data-fade>
              {number} <span className={c.numSoft}>/ {totalLabel}</span>
            </span>
            <span className={`mono ${c.meta} lg:mt-3 lg:block`} data-fade>{project.city}</span>
          </div>
          <h2 id={headingId} className="t-h3 mt-4" data-fade>
            <Link to={`/projects/${project.slug}`} state={{ city }} className={`link-line cursor-pointer ${focusRing}`}>
              {project.name}
            </Link>
          </h2>
          <p className={`mono mt-3 ${c.meta}`} data-fade>{project.year} — {project.area}</p>
          <div className="mt-6 space-y-5 max-w-[340px]">
            {project.blocks.map((b) => (
              <div key={b.h} data-fade>
                <h3 className={`mono mb-2 ${c.blockHead}`}>{b.h}</h3>
                <p className={`text-[15px] leading-[1.6] ${c.blockBody}`}>{b.p}</p>
              </div>
            ))}
          </div>
          <Link
            to={`/projects/${project.slug}`}
            state={{ city }}
            className={`mono u-line mt-7 inline-flex w-fit items-center gap-2 cursor-pointer whitespace-nowrap ${c.link} ${focusRing}`}
            data-fade
          >
            View residence
            <i className="ri-arrow-right-up-line text-[13px]" aria-hidden="true" />
          </Link>
        </div>

        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {project.images.slice(0, 2).map((src, i) => (
            <figure key={src} className="min-w-0">
              <Link
                to={`/projects/${project.slug}`}
                state={{ city }}
                data-clip
                className={`group block h-[62vh] sm:h-[420px] md:h-[520px] overflow-hidden ${c.img} cursor-pointer ${focusRing}`}
                aria-label={`${project.name} — view residence`}
              >
                <img
                  src={src}
                  alt={`${project.name} in ${project.city} — interior ${i + 1}`}
                  title={`${project.name} — ATELIER NOIR`}
                  className="w-full h-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                />
              </Link>
              <figcaption className={`mono mt-3 flex items-center gap-3 ${c.caption}`}>
                <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <span className={`h-px w-6 ${c.captionRule}`} aria-hidden="true" />
                <span>{IMAGE_CAPTIONS[i] ?? 'Interior'}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </article>
  );
}