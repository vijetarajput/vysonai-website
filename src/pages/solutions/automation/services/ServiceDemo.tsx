import type { PointerEvent } from 'react';
import type { ServiceContent } from './content';
import useDemoPlayer from './useDemoPlayer';

type Props = Pick<ServiceContent, 'channel' | 'scenarios' | 'stages'>;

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

export default function ServiceDemo({ channel, scenarios, stages }: Props) {
  const { active, scenario, shown, typing, finished, playing, select, togglePlaying } = useDemoPlayer(scenarios);
  const isCall = channel === 'call';
  const messages = scenario.messages.slice(0, shown);
  const facts = scenario.messages.flatMap((message, index) => (message.fact ? [{ ...message.fact, noted: index < shown }] : []));
  const next = typing ? scenario.messages[shown] : undefined;

  let stage = 0;
  if (messages.some((message) => message.from === 'ai')) stage = 1;
  if (stage === 1 && facts.some((fact) => fact.noted)) stage = 2;
  if (finished) stage = 3;

  return (
    <div role="region" aria-label={isCall ? 'Example of a call answered by AI' : 'Example of a WhatsApp chat answered by AI'}>
      <div className="demo-stage relative mx-auto max-w-[540px]" onPointerMove={tilt} onPointerLeave={resetTilt}>
        <div aria-hidden="true" className="demo-ring absolute left-1/2 top-1/2 h-[420px] w-[420px] rounded-full border border-blue-400/25"></div>
        <div
          aria-hidden="true"
          className="demo-ring demo-ring-slow absolute left-1/2 top-1/2 h-[540px] w-[540px] rounded-full border border-dashed border-blue-400/15"
        ></div>

        <div className="demo-scene relative h-[632px] sm:h-[490px]">
          {/* Phone */}
          <div className="demo-phone absolute left-1/2 top-1 -ml-[135px] h-[440px] w-[270px] rounded-[38px] border border-white/20 bg-[#0d1b24] p-3 sm:left-6 sm:ml-0 sm:h-[470px] sm:w-[276px]">
            <div className="flex h-full flex-col overflow-hidden rounded-[27px] border border-white/10 bg-[#0a151d]">
              <div className={`flex items-center gap-2.5 px-3.5 pb-3 pt-4 ${isCall ? 'bg-blue-500/15' : 'bg-emerald-500/15'}`}>
                <span
                  className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white ${
                    isCall ? 'bg-blue-600' : 'bg-emerald-600'
                  }`}
                >
                  {isCall && !finished && <span className="absolute inset-0 animate-ping rounded-full bg-blue-500 opacity-40"></span>}
                  <i className={`relative ${isCall ? 'ri-phone-fill' : 'ri-whatsapp-line'} flex h-4 w-4 items-center justify-center text-[16px]`}></i>
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-medium leading-tight text-white">{scenario.business}</p>
                  <p className="mt-0.5 text-[10.5px] text-white/60">{isCall ? 'AI on the call' : 'AI replies instantly'}</p>
                </div>
              </div>

              {isCall && (
                <div aria-hidden="true" className="flex h-12 shrink-0 items-center justify-center gap-[3px] border-b border-white/10">
                  {Array.from({ length: 24 }, (_, index) => (
                    <span
                      key={index}
                      className={`demo-wave w-[3px] rounded-full ${next?.from === 'customer' ? 'bg-white/45' : 'bg-blue-400'}`}
                      style={{
                        height: `${10 + ((index * 7) % 5) * 5}px`,
                        animationDelay: `${(index % 7) * -0.13}s`,
                        animationPlayState: playing && !finished ? 'running' : 'paused',
                      }}
                    ></span>
                  ))}
                </div>
              )}

              <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden px-3 py-3">
                {messages.map((message, index) => (
                  <p
                    key={`${scenario.id}-${index}`}
                    className={`demo-pop max-w-[88%] shrink-0 rounded-2xl border px-3 py-2 text-[12px] leading-[1.45] ${
                      message.from === 'customer'
                        ? 'self-start rounded-bl-md border-white/10 bg-white/[0.08] text-white/85'
                        : `self-end rounded-br-md text-white ${
                            isCall ? 'border-blue-400/30 bg-blue-600/45' : 'border-emerald-400/25 bg-emerald-600/40'
                          }`
                    }`}
                  >
                    {message.text}
                  </p>
                ))}
                {next && (
                  <span
                    aria-hidden="true"
                    className={`flex shrink-0 gap-1 rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2.5 ${
                      next.from === 'customer' ? 'self-start' : 'self-end'
                    }`}
                  >
                    {[0, 1, 2].map((dot) => (
                      <span key={dot} className="demo-dot h-1.5 w-1.5 rounded-full bg-white/60" style={{ animationDelay: `${dot * 0.16}s` }}></span>
                    ))}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* What the assistant writes down */}
          <div className="demo-card demo-card-near absolute left-0 top-[452px] w-[160px] rounded-2xl border border-blue-400/30 bg-[#12263a] p-3 sm:left-auto sm:right-2 sm:top-20 sm:w-[190px] sm:p-3.5">
            <p className="text-[11px] font-medium text-blue-200">{isCall ? 'Call notes' : 'Saved in your CRM'}</p>
            <dl className="mt-2.5 space-y-2">
              {facts.map((fact) => (
                <div key={`${scenario.id}-${fact.label}`} className="flex items-center justify-between gap-2 border-t border-white/10 pt-2">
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
          </div>

          {/* Outcome */}
          <div
            className={`demo-card demo-card-far absolute right-0 top-[462px] w-[160px] rounded-2xl border p-3.5 sm:bottom-14 sm:top-auto transition-colors duration-500 sm:w-[200px] ${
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
        </div>
      </div>

      {/* Pick a business */}
      <div className="mx-auto mt-4 flex max-w-[540px] items-center justify-center gap-2">
        {scenarios.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={index === active}
            onClick={() => select(index)}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3 text-[12.5px] transition-colors cursor-pointer sm:px-4 ${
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
      <p className="mt-3 text-center text-[11.5px] text-slate-400">Example conversation, not a real customer</p>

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
    </div>
  );
}
