import type { ComponentType } from 'react';
import type { DemoScenario } from './content';
import { DemoControls, DemoStage, FactList, OutcomeCard } from './DemoParts';
import WindowBar from './WindowBar';
import useDemoPlayer from './useDemoPlayer';

/** How many lines fit under the screen: the latest events, and the dots before the next one. */
const LINES_SHOWN = 4;

/** Which of the four stages is lit after each event. The last one is lit when the demo ends. */
const STAGE_AFTER = [0, 0, 1, 2, 2];

export type ScreenProps<Scenario> = {
  scenario: Scenario;
  /** How many events have happened, from 0 up to the number of messages. */
  step: number;
};

type Props<Scenario extends DemoScenario> = {
  /** What the demo shows, for screen readers. */
  label: string;
  note: string;
  scenarios: Scenario[];
  stages: { icon: string; label: string }[];
  windowLabel: (scenario: Scenario) => string;
  cardTitle: (scenario: Scenario) => string;
  /** The picture inside the window. On wide screens the notes card covers its lower right corner. */
  Screen: ComponentType<ScreenProps<Scenario>>;
};

/** A program or website in a 3D window, with what just happened, the noted details and the outcome. */
export default function WindowDemo<Scenario extends DemoScenario>({
  label,
  note,
  scenarios,
  stages,
  windowLabel,
  cardTitle,
  Screen,
}: Props<Scenario>) {
  const player = useDemoPlayer(scenarios);
  const { scenario, shown, typing, finished, facts } = player;
  const firstEvent = Math.max(shown - LINES_SHOWN + (typing ? 1 : 0), 0);
  const stage = finished ? stages.length - 1 : (STAGE_AFTER[shown] ?? 2);

  return (
    <div role="region" aria-label={label}>
      <DemoStage>
        <div className="demo-phone demo-window absolute left-0 top-1 flex h-[430px] w-full flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#0a151d] sm:h-[400px] sm:w-[450px]">
          <WindowBar label={windowLabel(scenario)} />
          <div className="relative min-h-0 flex-1 overflow-hidden">
            <Screen key={scenario.id} scenario={scenario} step={shown} />
          </div>

          {/* What just happened */}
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
          <p className="text-[12px] font-medium text-blue-200">{cardTitle(scenario)}</p>
          <FactList scenarioId={scenario.id} facts={facts} />
        </div>

        <OutcomeCard scenario={scenario} finished={finished} position="right-0 top-[470px] sm:bottom-3 sm:top-auto ![--demo-z:95px]" />
      </DemoStage>
      <DemoControls player={player} scenarios={scenarios} stages={stages} stage={stage} note={note} />
    </div>
  );
}
