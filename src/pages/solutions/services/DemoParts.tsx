import type { PointerEvent, ReactNode } from 'react';
import type { DemoScenario } from './content';
import type { DemoPlayer, NotedFact } from './useDemoPlayer';

const tilt = (event: PointerEvent<HTMLDivElement>) => {
  if (event.pointerType !== 'mouse') return;
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--tilt-x', String((event.clientX - box.left) / box.width - 0.5));
  event.currentTarget.style.setProperty('--tilt-y', String((event.clientY - box.top) / box.height - 0.5));
};

const resetTilt = (event: PointerEvent<HTMLDivElement>) => {
  event.currentTarget.style.setProperty('--tilt-x', '0');
  event.currentTarget.style.setProperty('--tilt-y', '0');
};

/** The 3D space the demo stands in. It leans towards the mouse. */
export function DemoStage({ children }: { children: ReactNode }) {
  return (
    <div className="demo-stage relative mx-auto max-w-[540px]" onPointerMove={tilt} onPointerLeave={resetTilt}>
      <div aria-hidden="true" className="demo-ring absolute left-1/2 top-1/2 h-[420px] w-[420px] rounded-full border border-blue-400/25"></div>
      <div
        aria-hidden="true"
        className="demo-ring demo-ring-slow absolute left-1/2 top-1/2 h-[540px] w-[540px] rounded-full border border-dashed border-blue-400/15"
      ></div>

      <div className="demo-scene relative h-[632px] sm:h-[490px]">
        {children}
      </div>
    </div>
  );
}

export function FactList({ scenarioId, facts }: { scenarioId: string; facts: NotedFact[] }) {
  return (
    <dl className="mt-2.5 space-y-2">
      {facts.map((fact) => (
        <div key={`${scenarioId}-${fact.label}`} className="flex items-center justify-between gap-2 border-t border-white/10 pt-2">
          <dt className="text-[11px] text-white/55">{fact.label}</dt>
          <dd className="text-right text-[12px] font-medium text-white">
            {fact.noted ? (
              <span className="demo-pop block">{fact.value}</span>
            ) : (
              <span aria-hidden="true" className="block h-2 w-12 rounded-full bg-white/10"></span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

type OutcomeProps = { scenario: DemoScenario; finished: boolean; position: string };

export function OutcomeCard({ scenario, finished, position }: OutcomeProps) {
  return (
    <div
      className={`demo-card demo-card-far absolute w-[160px] rounded-2xl border p-3.5 transition-colors duration-500 sm:w-[200px] ${position} ${
        finished ? 'border-emerald-400/50 bg-[#123a35]' : 'border-white/10 bg-[#101f2b]'
      }`}
    >
      {finished ? (
        <div key={scenario.id} className="demo-pop">
          <i className={`${scenario.outcome.icon} flex h-6 w-6 items-center justify-center text-[20px] text-emerald-300`}></i>
          <p className="mt-2 text-[13px] font-medium leading-tight text-white">{scenario.outcome.title}</p>
          <p className="mt-1 text-[11.5px] text-emerald-100/80">{scenario.outcome.detail}</p>
        </div>
      ) : (
        <div aria-hidden="true">
          <span className="block h-6 w-6 rounded-full bg-white/10"></span>
          <span className="mt-2 block h-2.5 w-24 rounded-full bg-white/10"></span>
          <span className="mt-2.5 block h-2 w-16 rounded-full bg-white/[0.07]"></span>
        </div>
      )}
    </div>
  );
}

type ControlsProps = {
  player: DemoPlayer;
  scenarios: DemoScenario[];
  stages: { icon: string; label: string }[];
  /** How many of the stages are lit, counted from 0. */
  stage: number;
  note: string;
};

/** Pick a business, pause, and the stages lit in step with the demo. */
export function DemoControls({ player, scenarios, stages, stage, note }: ControlsProps) {
  const { active, playing, select, togglePlaying } = player;
  return (
    <>
      {/* Pick a business */}
      <div className="mx-auto mt-4 flex max-w-[540px] flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        {scenarios.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={index === active}
            onClick={() => select(index)}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-2.5 text-[12.5px] transition-colors cursor-pointer sm:px-4 ${
              index === active
                ? 'border-blue-400 bg-blue-700 text-white'
                : 'border-white/15 bg-night-900 text-slate-300 hover:border-blue-400/60 hover:text-white'
            }`}
          >
            <i className={`${item.icon} hidden h-4 w-4 items-center justify-center text-[14px] sm:flex`}></i>
            {item.label}
          </button>
        ))}
        <button
          type="button"
          aria-label={playing ? 'Pause demo' : 'Play demo'}
          onClick={togglePlaying}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-night-900 text-white transition-colors hover:border-blue-400/60 cursor-pointer"
        >
          <i className={`${playing ? 'ri-pause-fill' : 'ri-play-fill'} flex h-4 w-4 items-center justify-center text-[15px]`}></i>
        </button>
      </div>
      <p className="mt-3 text-center text-[11.5px] text-slate-400">{note}</p>

      {/* Stages, lit in step with the demo */}
      <ol className="mx-auto mt-8 grid max-w-[540px] grid-cols-4">
        {stages.map((item, index) => {
          const done = index <= stage;
          return (
            <li key={item.label} className="relative flex flex-col items-center gap-2 px-1 text-center">
              {index > 0 && (
                <span aria-hidden="true" className="absolute right-1/2 top-5 h-px w-full bg-white/15">
                  <span
                    className={`block h-full origin-left bg-blue-400 transition-transform duration-700 ${done ? 'scale-x-100' : 'scale-x-0'}`}
                  ></span>
                </span>
              )}
              <span
                className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-500 ${
                  done ? 'border-blue-400 bg-blue-700 text-white' : 'border-white/15 bg-night-900 text-slate-400'
                }`}
              >
                <i className={`${item.icon} flex h-4 w-4 items-center justify-center text-[16px]`}></i>
              </span>
              <span className={`text-[11.5px] leading-tight transition-colors ${done ? 'text-white' : 'text-slate-400'}`}>{item.label}</span>
            </li>
          );
        })}
      </ol>
    </>
  );
}
