import { Link } from 'react-router-dom';
import { solutionGroups } from '@/lib/solutionGroups';

const tiles = solutionGroups.find((group) => group.slug === 'automation')?.items ?? [];

export default function AutomationTiles() {
  return (
    <div data-reveal-stagger className="mb-16 md:mb-20 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {tiles.map((tile) => (
        <Link
          key={tile.to}
          to={tile.to}
          className="stagger-child group flex flex-col rounded-[20px] border border-white/10 bg-night-900 p-6 transition-colors hover:border-blue-400/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
        >
          <span className="w-11 h-11 rounded-full border border-blue-400/25 flex items-center justify-center">
            <i className={`${tile.icon} w-5 h-5 flex items-center justify-center text-[18px] text-blue-300`}></i>
          </span>
          <h2 className="mt-5 font-serif text-[21px] leading-tight font-semibold text-white tracking-tight">
            {tile.title}
          </h2>
          <p className="mt-2.5 mb-5 text-[13.5px] leading-[1.7] text-slate-300">{tile.text}</p>
          <span className="mt-auto inline-flex items-center gap-2 text-[13.5px] font-medium text-blue-300 group-hover:text-white transition-colors">
            {tile.hasPage ? 'See live demo' : 'See how it works'}
            <i
              className={`${tile.hasPage ? 'ri-arrow-right-line' : 'ri-arrow-down-line'} w-4 h-4 flex items-center justify-center`}
            ></i>
          </span>
        </Link>
      ))}
    </div>
  );
}
