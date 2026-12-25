import { Link } from 'react-router-dom';
import { solutionGroups } from '@/lib/solutionGroups';

/** Every solution listed under its category. Shown in the desktop dropdown and the phone menu. */
export default function SolutionsMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {solutionGroups.map((group) => (
          <div key={group.slug}>
            <Link
              to={group.to}
              onClick={onNavigate}
              className="group flex items-center gap-2 border-b border-white/10 pb-3 pt-1 text-[14.5px] font-medium text-white hover:text-blue-300 transition-colors"
            >
              <i className={`${group.icon} w-4 h-4 flex items-center justify-center text-[16px] text-blue-300`}></i>
              {group.menuLabel}
              <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center text-blue-300 transition-transform group-hover:translate-x-1"></i>
            </Link>
            <ul className="mt-2">
              {group.items.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={onNavigate}
                    className="-mx-2 block rounded-md px-2 py-2.5 lg:py-2 text-[13.5px] leading-snug text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-col items-start gap-x-6 gap-y-1 lg:flex-row lg:items-center lg:justify-between">
        <Link
          to="/solutions"
          onClick={onNavigate}
          className="group inline-flex items-center gap-2 py-2 text-[13.5px] font-medium text-blue-300 hover:text-white transition-colors"
        >
          See all solutions
          <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1"></i>
        </Link>
        <Link
          to="/contact#contact-form"
          onClick={onNavigate}
          className="group inline-flex items-center gap-2 py-2 text-[13.5px] text-slate-300 hover:text-white transition-colors"
        >
          <span>
            Not listed? <span className="font-medium text-blue-300 group-hover:text-white transition-colors">Talk to us</span>
          </span>
          <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center text-blue-300 transition-transform group-hover:translate-x-1"></i>
        </Link>
      </div>
    </>
  );
}
