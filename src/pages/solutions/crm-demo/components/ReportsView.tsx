import { demoMonthly, demoSources, demoOperations } from '@/mocks/crmDemo';

const maxWon = Math.max(...demoMonthly.map((m) => m.won));

export default function ReportsView() {
  return (
    <div className="space-y-4 md:space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <h1
            className="text-[22px] md:text-[26px] leading-tight font-semibold text-slate-950"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            Reports &amp; performance
          </h1>
          <p className="mt-1 text-[11.5px] text-slate-500">
            A short set of numbers, not a wall of charts. Sample figures.
          </p>
        </div>
        <p className="text-[9px] tracking-[0.18em] uppercase text-amber-700 font-mono">Sample data</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
        {/* Won deals */}
        <section className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-4 md:p-5">
          <div className="flex items-baseline justify-between">
            <h2
              className="text-[15px] font-semibold text-slate-950"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Deals won per month
            </h2>
            <span className="text-[9px] tracking-[0.16em] uppercase text-slate-400 font-mono">6 months</span>
          </div>

          <div className="mt-6 flex items-end gap-3 md:gap-4 h-[150px]">
            {demoMonthly.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center justify-end gap-2 h-full">
                <span className="text-[10px] text-slate-500 font-mono tabular-nums">{m.won}</span>
                <span
                  className="w-full rounded-t-sm bg-slate-800"
                  style={{ height: `${Math.round((m.won / maxWon) * 100)}%` }}
                ></span>
                <span className="text-[9px] tracking-[0.12em] uppercase text-slate-400 font-mono">{m.month}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Sources */}
        <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-5">
          <h2
            className="text-[15px] font-semibold text-slate-950"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            Where enquiries come from
          </h2>
          <ul className="mt-5 space-y-4">
            {demoSources.map((s) => (
              <li key={s.label}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[11px] text-slate-600">{s.label}</span>
                  <span className="text-[10.5px] text-slate-900 font-mono tabular-nums">{s.value}%</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div className={`h-full ${s.tone}`} style={{ width: `${s.value}%` }}></div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Operations */}
      <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 md:px-5 py-3.5 border-b border-slate-100">
          <h2
            className="text-[15px] font-semibold text-slate-950"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            Operations snapshot
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          {demoOperations.map((o) => (
            <div key={o.label} className="p-4 md:p-5">
              <p className="text-[9px] tracking-[0.18em] uppercase text-slate-400 font-mono leading-relaxed">
                {o.label}
              </p>
              <p
                className="mt-2 text-[28px] leading-none font-semibold text-slate-950 tabular-nums"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                {o.value}
              </p>
              <p className="mt-1.5 text-[10.5px] text-slate-500">{o.note}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-500">
        <i className="ri-information-line w-3.5 h-3.5 flex items-center justify-center text-[13px] text-slate-400 mt-0.5 shrink-0"></i>
        <span>
          These figures are illustrative only. A real dashboard reports on the numbers you decide matter,
          from your own system.
        </span>
      </p>
    </div>
  );
}