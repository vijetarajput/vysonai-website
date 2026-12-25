import { Link } from 'react-router-dom';
import type { DemoView } from '../types';
import { demoViews } from '../types';

type Props = {
  view: DemoView;
};

export default function DemoHeader({ view }: Props) {
  const current = demoViews.find((v) => v.id === view);

  return (
    <header className="sticky top-0 z-40 bg-night-900 border-b border-white/10">
      <div className="h-14 px-4 md:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link to="/solutions/crm-erp" className="flex items-baseline gap-0.5 cursor-pointer shrink-0">
            <span
              className="text-[16px] tracking-tight text-white leading-none"
              style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 600 }}
            >
              VYSON
            </span>
            <span className="text-blue-400 text-[16px] leading-none font-mono">-AI</span>
          </Link>
          <span className="hidden sm:block h-4 w-px bg-white/10"></span>
          <div className="hidden sm:flex items-center gap-2 min-w-0">
            <span className="text-[11px] text-slate-400 whitespace-nowrap">CRM &amp; ERP</span>
            <i className="ri-arrow-right-s-line w-3.5 h-3.5 flex items-center justify-center text-[13px] text-slate-500"></i>
            <span className="text-[11px] text-white font-medium whitespace-nowrap truncate">
              {current?.label}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            <span className="text-[8.5px] tracking-[0.2em] uppercase text-amber-200 font-mono whitespace-nowrap">
              Demo environment
            </span>
          </span>
          <Link
            to="/solutions/crm-erp"
            className="inline-flex items-center gap-1.5 text-[11px] text-slate-300 hover:text-blue-300 transition cursor-pointer whitespace-nowrap"
          >
            <i className="ri-arrow-left-line w-3.5 h-3.5 flex items-center justify-center text-[13px]"></i>
            <span className="hidden sm:inline">Back to CRM &amp; ERP</span>
            <span className="sm:hidden">Back</span>
          </Link>
        </div>
      </div>
    </header>
  );
}