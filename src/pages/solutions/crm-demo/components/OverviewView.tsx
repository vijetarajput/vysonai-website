import { demoKpis, demoLeads, demoTasks, demoActivity, demoMonthly } from '@/mocks/crmDemo';
import { stageTone } from '../stageTone';

const maxEnquiries = Math.max(...demoMonthly.map((m) => m.enquiries));

export default function OverviewView() {
  return (
    <div className="space-y-4 md:space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <h1
            className="text-[22px] md:text-[26px] leading-tight font-semibold text-slate-950"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            Business overview
          </h1>
          <p className="mt-1 text-[11.5px] text-slate-500">
            Enquiries, follow-ups and pipeline in one view. Sample workspace.
          </p>
        </div>
        <p className="text-[9px] tracking-[0.18em] uppercase text-amber-700 font-mono">Sample data</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {demoKpis.map((k) => (
          <div key={k.label} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[9px] tracking-[0.18em] uppercase text-slate-400 font-mono leading-relaxed">
                {k.label}
              </p>
              <i className={`${k.icon} w-4 h-4 flex items-center justify-center text-[15px] text-slate-300 shrink-0`}></i>
            </div>
            <p
              className="mt-2 text-[26px] md:text-[30px] leading-none font-semibold text-slate-950 tabular-nums"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              {k.value}
            </p>
            <p className="mt-1.5 text-[10.5px] text-slate-500">{k.note}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-4 md:space-y-5 min-w-0">
          {/* Recent enquiries */}
          <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="flex items-center justify-between px-4 md:px-5 py-3.5 border-b border-slate-100">
              <h2
                className="text-[15px] font-semibold text-slate-950"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                Recent enquiries
              </h2>
              <span className="text-[9px] tracking-[0.18em] uppercase text-slate-400 font-mono">Sample</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left">
                <thead>
                  <tr className="border-b border-slate-100">
                    {['Company', 'Source', 'Stage', 'Value'].map((h) => (
                      <th
                        key={h}
                        className="px-4 md:px-5 py-2 text-[9px] tracking-[0.16em] uppercase text-slate-400 font-mono font-normal"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {demoLeads.slice(0, 5).map((l) => (
                    <tr key={l.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60">
                      <td className="px-4 md:px-5 py-2.5">
                        <p className="text-[12px] text-slate-900 leading-tight">{l.company}</p>
                        <p className="text-[10px] text-slate-400">{l.contact}</p>
                      </td>
                      <td className="px-4 md:px-5 py-2.5 text-[11px] text-slate-500 whitespace-nowrap">{l.source}</td>
                      <td className="px-4 md:px-5 py-2.5">
                        <span
                          className={`inline-flex rounded-full border px-2 py-0.5 text-[9px] tracking-[0.1em] uppercase font-mono whitespace-nowrap ${stageTone(
                            l.stage,
                          )}`}
                        >
                          {l.stage}
                        </span>
                      </td>
                      <td className="px-4 md:px-5 py-2.5 text-[11px] text-slate-700 font-mono tabular-nums whitespace-nowrap">
                        ${l.value.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Enquiries by month */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-5">
            <div className="flex items-baseline justify-between">
              <h2
                className="text-[15px] font-semibold text-slate-950"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                Enquiries by month
              </h2>
              <span className="text-[9px] tracking-[0.16em] uppercase text-slate-400 font-mono">Last 6 months</span>
            </div>
            <div className="mt-5 flex items-end gap-2 md:gap-3 h-[120px]">
              {demoMonthly.map((m) => (
                <div key={m.month} className="flex-1 flex flex-col items-center justify-end gap-2 h-full">
                  <span className="text-[10px] text-slate-500 tabular-nums font-mono">{m.enquiries}</span>
                  <span
                    className="w-full rounded-t-sm bg-blue-200"
                    style={{ height: `${Math.round((m.enquiries / maxEnquiries) * 100)}%` }}
                  ></span>
                  <span className="text-[9px] tracking-[0.12em] uppercase text-slate-400 font-mono">{m.month}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-4 md:space-y-5 min-w-0">
          <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100">
              <h2
                className="text-[15px] font-semibold text-slate-950"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                Due today
              </h2>
              <span className="text-[9px] text-slate-400 font-mono">
                {demoTasks.filter((t) => !t.done).length} open
              </span>
            </div>
            <ul>
              {demoTasks.slice(0, 4).map((t) => (
                <li key={t.id} className="flex items-start gap-2.5 px-4 py-3 border-b border-slate-50 last:border-0">
                  <span
                    className={`mt-0.5 w-3.5 h-3.5 rounded-sm border shrink-0 ${
                      t.done ? 'bg-blue-700 border-blue-700' : 'border-slate-300 bg-white'
                    }`}
                  ></span>
                  <div className="min-w-0">
                    <p className={`text-[11.5px] leading-snug ${t.done ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                      {t.title}
                    </p>
                    <p className="mt-0.5 text-[9.5px] text-slate-400">
                      {t.company} · {t.due}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-4 py-3.5 border-b border-slate-100">
              <h2
                className="text-[15px] font-semibold text-slate-950"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                Activity
              </h2>
            </div>
            <ul className="px-4 py-3 space-y-3">
              {demoActivity.slice(0, 4).map((a, i) => (
                <li key={`${a.who}-${i}`} className="flex gap-2.5">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></span>
                  <div className="min-w-0">
                    <p className="text-[11px] text-slate-800 leading-snug">
                      <span className="font-medium">{a.who}</span> · {a.action}
                    </p>
                    <p className="text-[9.5px] text-slate-400 truncate">{a.detail}</p>
                  </div>
                  <span className="ml-auto text-[9px] text-slate-300 font-mono shrink-0">{a.time}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}