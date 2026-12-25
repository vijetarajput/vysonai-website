import { demoViews, type DemoView } from '../types';

type Props = {
  view: DemoView;
  onChange: (view: DemoView) => void;
};

export default function DemoSidebar({ view, onChange }: Props) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-[236px] shrink-0 border-r border-slate-200 bg-white">
        <div className="sticky top-14">
          <p className="px-5 pt-6 pb-2 text-[9px] tracking-[0.25em] uppercase text-slate-400 font-mono">Workspace</p>
          <nav className="px-3 space-y-1">
            {demoViews.map((v) => {
              const active = v.id === view;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onChange(v.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[12.5px] text-left transition cursor-pointer ${
                    active
                      ? 'bg-blue-50 text-blue-800 font-medium'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <i
                    className={`${v.icon} w-4 h-4 flex items-center justify-center text-[15px] ${
                      active ? 'text-blue-700' : 'text-slate-400'
                    }`}
                  ></i>
                  <span className="truncate">{v.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mx-3 mt-6 rounded-xl border border-amber-200 bg-amber-50 p-3.5">
            <p className="flex items-center gap-1.5 text-[9px] tracking-[0.2em] uppercase text-amber-800 font-mono">
              <i className="ri-information-line w-3.5 h-3.5 flex items-center justify-center text-[12px]"></i>
              Demo only
            </p>
            <p className="mt-2 text-[11.5px] leading-[1.6] text-amber-900/80">
              Sample data, no live connection. Nothing you type is stored.
            </p>
          </div>

          <div className="px-5 py-6 mt-4">
            <p className="text-[9px] tracking-[0.22em] uppercase text-slate-300 font-mono">Account</p>
            <div className="mt-2.5 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-slate-900 text-white text-[10px] font-mono flex items-center justify-center">
                RS
              </span>
              <div className="min-w-0">
                <p className="text-[11.5px] text-slate-800 truncate">Riya Shah</p>
                <p className="text-[9.5px] text-slate-400 truncate">Sales lead · sample</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile tabs */}
      <div className="md:hidden sticky top-14 z-30 bg-white border-b border-slate-200">
        <div className="flex gap-1 overflow-x-auto px-3 py-2">
          {demoViews.map((v) => {
            const active = v.id === view;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => onChange(v.id)}
                className={`shrink-0 inline-flex items-center gap-2 px-3 py-2 rounded-full text-[11px] whitespace-nowrap transition cursor-pointer ${
                  active ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                <i className={`${v.icon} w-3.5 h-3.5 flex items-center justify-center text-[13px]`}></i>
                {v.label}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}