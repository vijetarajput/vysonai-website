import { demoLeads, demoStages } from '@/mocks/crmDemo';

const findLead = (id: string) => demoLeads.find((l) => l.id === id);

export default function PipelineView() {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <h1
            className="text-[22px] md:text-[26px] leading-tight font-semibold text-slate-950"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            Sales pipeline
          </h1>
          <p className="mt-1 text-[11.5px] text-slate-500">
            Opportunities by stage. Drag-and-drop is disabled in this demonstration.
          </p>
        </div>
        <p className="text-[9px] tracking-[0.18em] uppercase text-amber-700 font-mono">Sample data</p>
      </div>

      <div className="flex gap-3 md:gap-4 overflow-x-auto pb-3">
        {demoStages.map((stage) => {
          const leads = stage.leads.map(findLead).filter(Boolean);
          const total = leads.reduce((sum, l) => sum + (l ? l.value : 0), 0);
          return (
            <div
              key={stage.name}
              className="shrink-0 w-[232px] md:w-[248px] rounded-xl border border-slate-200 bg-slate-50/70 min-h-[420px]"
            >
              <div className="flex items-center justify-between px-3.5 py-3 border-b border-slate-200/80">
                <p className="text-[10.5px] tracking-[0.12em] uppercase text-slate-600 font-mono">{stage.name}</p>
                <span className="text-[9.5px] text-slate-500 font-mono tabular-nums">{leads.length}</span>
              </div>
              <p className="px-3.5 pt-2.5 text-[10px] text-slate-400 font-mono tabular-nums">
                ${total.toLocaleString()}
              </p>

              <div className="p-2.5 space-y-2">
                {leads.map((l) =>
                  l ? (
                    <div
                      key={l.id}
                      className="rounded-lg border border-slate-200 bg-white p-3 hover:border-blue-300 transition-colors cursor-default"
                    >
                      <p className="text-[11.5px] text-slate-900 leading-tight">{l.company}</p>
                      <p className="mt-0.5 text-[9.5px] text-slate-400">{l.contact}</p>
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="text-[10px] text-slate-600 font-mono tabular-nums">
                          ${l.value.toLocaleString()}
                        </span>
                        <span className="w-5 h-5 rounded-full bg-slate-100 text-[8px] text-slate-600 font-mono flex items-center justify-center">
                          {l.owner.split(' ').map((n) => n[0]).join('')}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-1.5">
                        <i className="ri-time-line w-3 h-3 flex items-center justify-center text-[11px] text-slate-300"></i>
                        <span className="text-[9px] text-slate-400">{l.updated}</span>
                      </div>
                    </div>
                  ) : null,
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-500">
        <i className="ri-information-line w-3.5 h-3.5 flex items-center justify-center text-[13px] text-slate-400 mt-0.5 shrink-0"></i>
        <span>Stages and names are illustrative. A real build is shaped around your own sales process.</span>
      </p>
    </div>
  );
}