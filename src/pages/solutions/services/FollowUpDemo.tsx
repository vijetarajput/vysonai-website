import { boardColumns, followUpScenarios, followUpStages } from './crmContent';
import { DemoControls, DemoStage, FactList, OutcomeCard } from './DemoParts';
import WindowBar from './WindowBar';
import useDemoPlayer from './useDemoPlayer';

/** How many of the latest events fit under the board. */
const EVENTS_SHOWN = 4;

export default function FollowUpDemo() {
  const player = useDemoPlayer(followUpScenarios);
  const { scenario, shown, typing, finished, facts } = player;
  const { lead, columns, others } = scenario;
  const firstEvent = Math.max(shown - EVENTS_SHOWN, 0);
  const column = columns[Math.max(shown - 1, 0)];

  let stage = 0;
  if (facts[1].noted) stage = 1;
  if (facts[2].noted) stage = 2;
  if (finished) stage = 3;

  return (
    <div role="region" aria-label="Example of a lead followed up in the CRM">
      <DemoStage>
        {/* The CRM board */}
        <div className="demo-phone demo-window absolute left-0 top-1 flex h-[430px] w-full flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#0a151d] sm:h-[400px] sm:w-[450px]">
          <WindowBar label={`${scenario.business}: leads`} />

          <div className="relative grid flex-1 grid-cols-3">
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
            {shown > 0 && (
              <div
                key={scenario.id}
                className="absolute top-10 w-1/3 px-1.5 transition-[left] duration-700 ease-in-out"
                style={{ left: `${(column * 100) / 3}%` }}
              >
                <div
                  className={`demo-pop h-[70px] rounded-lg border px-2.5 py-2 shadow-lg shadow-black/40 transition-colors duration-500 ${
                    finished ? 'border-emerald-400/60 bg-[#14513f]' : 'border-blue-400/60 bg-blue-700'
                  }`}
                >
                  <p className="text-[13px] font-medium text-white">{lead.name}</p>
                  <p className="mt-0.5 text-[11.5px] leading-[1.3] text-white/85">{lead.need}</p>
                </div>
              </div>
            )}
          </div>

          {/* What the CRM just did */}
          <div className="flex h-[118px] shrink-0 flex-col justify-end gap-1.5 overflow-hidden border-t border-white/10 bg-[#0d1b24] p-3 sm:pr-[120px]">
            {scenario.messages.slice(firstEvent, shown).map((event, index) => (
              <p
                key={`${scenario.id}-${firstEvent + index}`}
                className={`demo-pop flex shrink-0 items-start gap-2 text-[12px] leading-[1.4] ${
                  firstEvent + index === shown - 1 ? 'text-white' : 'text-white/55'
                }`}
              >
                <i className="ri-flashlight-line mt-px flex h-4 w-4 shrink-0 items-center justify-center text-[13px] text-blue-300"></i>
                {event.text}
              </p>
            ))}
            {typing && (
              <span aria-hidden="true" className="flex shrink-0 gap-1 py-1.5 pl-1">
                {[0, 1, 2].map((dot) => (
                  <span key={dot} className="demo-dot h-1.5 w-1.5 rounded-full bg-white/60" style={{ animationDelay: `${dot * 0.16}s` }}></span>
                ))}
              </span>
            )}
          </div>
        </div>

        <div className="demo-card demo-card-near absolute left-0 top-[452px] w-[172px] rounded-2xl border border-blue-400/30 bg-[#12263a] p-3 sm:left-auto sm:right-0 sm:top-[205px] sm:w-[205px] sm:p-3.5">
          <p className="text-[12px] font-medium text-blue-200">{lead.name}’s follow-up</p>
          <FactList scenarioId={scenario.id} facts={facts} />
        </div>

        <OutcomeCard scenario={scenario} finished={finished} position="right-0 top-[470px] sm:bottom-3 sm:top-auto ![--demo-z:95px]" />
      </DemoStage>
      <DemoControls
        player={player}
        scenarios={followUpScenarios}
        stages={followUpStages}
        stage={stage}
        note="Example leads, not real customers"
      />
    </div>
  );
}
