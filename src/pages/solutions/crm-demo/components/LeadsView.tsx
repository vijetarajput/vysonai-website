import { useMemo, useState } from 'react';
import { demoLeads } from '@/mocks/crmDemo';
import { stageTone } from '../stageTone';

const stages = ['All stages', 'New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'];

export default function LeadsView() {
  const [query, setQuery] = useState('');
  const [stage, setStage] = useState('All stages');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return demoLeads.filter((l) => {
      const matchesStage = stage === 'All stages' || l.stage === stage;
      const matchesQuery =
        !q ||
        l.company.toLowerCase().includes(q) ||
        l.contact.toLowerCase().includes(q) ||
        l.source.toLowerCase().includes(q);
      return matchesStage && matchesQuery;
    });
  }, [query, stage]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1
            className="text-[22px] md:text-[26px] leading-tight font-semibold text-slate-950"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            Enquiries &amp; leads
          </h1>
          <p className="mt-1 text-[11.5px] text-slate-500">
            Every enquiry with a source, an owner and a next step. Sample data only.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto">
          <div className="relative min-w-0 flex-1 lg:w-[220px]">
            <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center text-[14px] text-slate-400"></i>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search company or contact"
              aria-label="Search leads"
              className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-2.5 text-[12px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500 transition box-border"
            />
          </div>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            aria-label="Filter by stage"
            className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[12px] text-slate-700 outline-none focus:border-blue-500 transition cursor-pointer"
          >
            {stages.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="flex items-center justify-between px-4 md:px-5 py-3 border-b border-slate-100">
          <p className="text-[9px] tracking-[0.18em] uppercase text-slate-400 font-mono">
            {rows.length} of {demoLeads.length} records
          </p>
          <p className="text-[9px] tracking-[0.18em] uppercase text-amber-700 font-mono">Sample data</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60">
                {['Company', 'Contact', 'Source', 'Stage', 'Value', 'Owner', 'Updated'].map((h) => (
                  <th
                    key={h}
                    className="px-4 md:px-5 py-2.5 text-[9px] tracking-[0.16em] uppercase text-slate-400 font-mono font-normal whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((l) => (
                <tr key={l.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors">
                  <td className="px-4 md:px-5 py-3">
                    <p className="text-[12px] text-slate-900 leading-tight whitespace-nowrap">{l.company}</p>
                    <p className="text-[9.5px] text-slate-400 font-mono">{l.id}</p>
                  </td>
                  <td className="px-4 md:px-5 py-3 text-[11.5px] text-slate-600 whitespace-nowrap">{l.contact}</td>
                  <td className="px-4 md:px-5 py-3 text-[11.5px] text-slate-500 whitespace-nowrap">{l.source}</td>
                  <td className="px-4 md:px-5 py-3">
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[9px] tracking-[0.1em] uppercase font-mono whitespace-nowrap ${stageTone(
                        l.stage,
                      )}`}
                    >
                      {l.stage}
                    </span>
                  </td>
                  <td className="px-4 md:px-5 py-3 text-[11.5px] text-slate-800 font-mono tabular-nums whitespace-nowrap">
                    ${l.value.toLocaleString()}
                  </td>
                  <td className="px-4 md:px-5 py-3 text-[11.5px] text-slate-600 whitespace-nowrap">{l.owner}</td>
                  <td className="px-4 md:px-5 py-3 text-[11px] text-slate-400 whitespace-nowrap">{l.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {rows.length === 0 && (
          <div className="px-5 py-12 text-center">
            <i className="ri-inbox-line w-8 h-8 flex items-center justify-center mx-auto text-[26px] text-slate-300"></i>
            <p className="mt-3 text-[12.5px] text-slate-500">No sample records match that search.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setStage('All stages');
              }}
              className="mt-4 inline-flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-blue-700 font-mono cursor-pointer"
            >
              Clear filters
              <i className="ri-refresh-line w-3.5 h-3.5 flex items-center justify-center"></i>
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3">
        {['New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${stageDot(s)}`}></span>
            <span className="text-[10px] text-slate-500 font-mono uppercase tracking-[0.12em]">{s}</span>
            <span className="text-[10px] text-slate-900 font-mono">
              {demoLeads.filter((l) => l.stage === s).length}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function stageDot(stage: string) {
  switch (stage) {
    case 'Won':
      return 'bg-emerald-500';
    case 'Proposal':
      return 'bg-amber-500';
    case 'Qualified':
      return 'bg-blue-600';
    case 'Contacted':
      return 'bg-slate-500';
    case 'Lost':
      return 'bg-rose-500';
    default:
      return 'bg-slate-300';
  }
}