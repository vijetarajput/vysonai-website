import ScreenShell from './ScreenShell';

const kpis = [
  { label: 'New leads', value: '8' },
  { label: 'Follow-ups', value: '11' },
  { label: 'Won', value: '7' },
];

const stages = [
  {
    name: 'New',
    dot: 'bg-blue-400',
    leads: [
      { name: 'Northline Studio', source: 'Meta ads' },
      { name: 'Nair Dental', source: 'WhatsApp' },
    ],
  },
  {
    name: 'Active',
    dot: 'bg-amber-400',
    leads: [
      { name: 'Shah Jewellers', source: 'WhatsApp' },
      { name: 'Bluegate Interiors', source: 'Website' },
    ],
  },
  {
    name: 'Won',
    dot: 'bg-emerald-400',
    leads: [{ name: 'Desai Textiles', source: 'Referral' }],
  },
];

export default function CrmScreen() {
  return (
    <ScreenShell title="CRM · sales pipeline">
      <div className="mt-4 grid grid-cols-3 gap-2">
        {kpis.map((k) => (
          <div key={k.label} className="min-w-0 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
            <p className="text-[19px] leading-none text-white/90 font-medium tabular-nums">{k.value}</p>
            <p className="mt-1.5 text-[9.5px] text-white/50 truncate">{k.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 grid flex-1 grid-cols-3 gap-2">
        {stages.map((stage) => (
          <div key={stage.name} className="min-w-0 rounded-xl border border-white/10 bg-white/[0.025] p-2">
            <div className="flex items-center gap-1.5 px-0.5">
              <span className={`w-1.5 h-1.5 shrink-0 rounded-full ${stage.dot}`}></span>
              <span className="text-[10px] text-white/60 truncate">{stage.name}</span>
            </div>
            <div className="mt-2 space-y-1.5">
              {stage.leads.map((lead) => (
                <div key={lead.name} className="rounded-lg border border-white/10 bg-white/[0.06] px-2 py-2">
                  <p className="text-[10.5px] leading-snug text-white/85">{lead.name}</p>
                  <p className="mt-1 text-[9px] text-white/45 truncate">{lead.source}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-blue-400/20 bg-blue-500/15 px-3 py-2.5">
        <i className="ri-calendar-check-line w-4 h-4 shrink-0 flex items-center justify-center text-[14px] text-blue-200"></i>
        <p className="min-w-0 text-[11px] leading-snug text-white/80">Follow up with Shah Jewellers today, 4:00 PM</p>
      </div>
    </ScreenShell>
  );
}
