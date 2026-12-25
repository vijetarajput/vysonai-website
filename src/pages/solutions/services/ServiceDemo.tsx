import type { ServiceContent } from './content';
import { DemoControls, DemoStage, FactList, OutcomeCard } from './DemoParts';
import useDemoPlayer from './useDemoPlayer';

type Props = Pick<ServiceContent, 'channel' | 'scenarios' | 'stages'>;

export default function ServiceDemo({ channel, scenarios, stages }: Props) {
  const player = useDemoPlayer(scenarios);
  const { scenario, shown, typing, finished, playing, facts } = player;
  const isCall = channel === 'call';
  const messages = scenario.messages.slice(0, shown);
  const next = typing ? scenario.messages[shown] : undefined;

  let stage = 0;
  if (messages.some((message) => message.from === 'ai')) stage = 1;
  if (stage === 1 && facts.some((fact) => fact.noted)) stage = 2;
  if (finished) stage = 3;

  return (
    <div role="region" aria-label={isCall ? 'Example of a call answered by AI' : 'Example of a WhatsApp chat answered by AI'}>
      <DemoStage>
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
          <FactList scenarioId={scenario.id} facts={facts} />
        </div>

        <OutcomeCard scenario={scenario} finished={finished} position="right-0 top-[462px] sm:bottom-14 sm:top-auto" />
      </DemoStage>
      <DemoControls
        player={player}
        scenarios={scenarios}
        stages={stages}
        stage={stage}
        note="Example conversation, not a real customer"
      />
    </div>
  );
}
