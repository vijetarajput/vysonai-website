import { boardColumns, followUpScenarios, followUpStages, type FollowUpScenario } from './crmContent';
import WindowDemo, { type ScreenProps } from './WindowDemo';

/** The CRM board, with the lead moving from column to column. */
function Board({ scenario, step }: ScreenProps<FollowUpScenario>) {
  const { lead, columns, others, messages } = scenario;
  const column = columns[Math.max(step - 1, 0)];

  return (
    <div className="relative grid h-full grid-cols-3">
      {boardColumns.map((name, index) => (
        <div key={name} className={`px-2 pt-3 ${index > 0 ? 'border-l border-white/10' : ''}`}>
          <p className={`text-[12px] font-medium transition-colors ${index === column ? 'text-white' : 'text-white/55'}`}>{name}</p>
          <ul className="mt-[86px] space-y-2">
            {others[index].map((other) => (
              <li key={other} className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-[12px] text-white/55">
                {other}
                <span aria-hidden="true" className="mt-1.5 block h-1.5 w-10 rounded-full bg-white/10"></span>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {/* The lead being followed */}
      {step > 0 && (
        <div className="absolute top-10 w-1/3 px-1.5 transition-[left] duration-700 ease-in-out" style={{ left: `${(column * 100) / 3}%` }}>
          <div
            className={`demo-pop h-[70px] rounded-lg border px-2.5 py-2 shadow-lg shadow-black/40 transition-colors duration-500 ${
              step === messages.length ? 'border-emerald-400/60 bg-[#14513f]' : 'border-blue-400/60 bg-blue-700'
            }`}
          >
            <p className="text-[13px] font-medium text-white">{lead.name}</p>
            <p className="mt-0.5 text-[11.5px] leading-[1.3] text-white/85">{lead.need}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function FollowUpDemo() {
  return (
    <WindowDemo
      label="Example of a lead followed up in the CRM"
      note="Example leads, not real customers"
      scenarios={followUpScenarios}
      stages={followUpStages}
      windowLabel={(scenario) => `${scenario.business}: leads`}
      cardTitle={(scenario) => `${scenario.lead.name}’s follow-up`}
      Screen={Board}
    />
  );
}
