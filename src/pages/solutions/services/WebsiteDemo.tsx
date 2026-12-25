import { Suspense, lazy, useEffect, useState } from 'react';
import { DemoControls, DemoStage, OutcomeCard } from './DemoParts';
import WindowBar from './WindowBar';
import useDemoPlayer from './useDemoPlayer';
import { COLOR_CHANGE_AFTER, websiteScenarios, websiteStages } from './websiteContent';

const Product3D = lazy(() => import('./Product3D'));

export default function WebsiteDemo() {
  const player = useDemoPlayer(websiteScenarios);
  const { scenario, shown, typing, finished, playing } = player;
  const { theme } = scenario;
  const messages = scenario.messages.slice(0, shown);
  const next = typing ? scenario.messages[shown] : undefined;

  // The 3D model is drawn in the browser only, after the page itself is up.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  let stage = Math.min(shown, 2);
  if (finished) stage = 3;

  return (
    <div role="region" aria-label="Example of a 3D website with an AI assistant">
      <DemoStage>
        {/* The website */}
        <div className="demo-phone demo-window absolute left-0 top-1 flex h-[340px] w-full flex-col overflow-hidden rounded-2xl border border-white/20 sm:h-[390px] sm:w-[450px]">
          <WindowBar label={scenario.domain} />
          <div className="relative min-h-0 flex-1 transition-colors" style={{ background: theme.background, color: theme.text }}>
            <div key={scenario.id} className="demo-pop pointer-events-none relative z-10 p-5">
              <p className="text-[11.5px] opacity-75">{scenario.business}</p>
              <p className="mt-1.5 font-serif text-[25px] font-semibold leading-[1.1] sm:text-[30px]">{scenario.headline}</p>
              <span
                className="mt-3 inline-block rounded-full px-3 py-1.5 text-[11.5px] font-medium"
                style={{ background: theme.accent, color: theme.onAccent }}
              >
                {scenario.button}
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 top-[84px] sm:right-[110px]">
              {mounted && (
                <Suspense fallback={null}>
                  <Product3D
                    kind={scenario.product}
                    color={scenario.colors[shown >= COLOR_CHANGE_AFTER ? 1 : 0]}
                    spinning={playing}
                  />
                </Suspense>
              )}
            </div>
            <p className="pointer-events-none absolute bottom-3 left-5 flex items-center gap-1.5 text-[11px] opacity-75">
              <i className="ri-drag-move-line flex h-3.5 w-3.5 items-center justify-center text-[13px]"></i>
              Drag to turn
            </p>
          </div>
        </div>

        {/* The assistant on the website */}
        <div className="demo-card demo-card-near pointer-events-none absolute right-0 top-[272px] flex h-[242px] w-[205px] flex-col overflow-hidden rounded-2xl border border-blue-400/30 bg-[#12263a] sm:top-[150px] sm:h-[290px] sm:w-[222px]">
          <p className="flex items-center gap-2 border-b border-white/10 px-3 py-2.5 text-[12px] font-medium text-white">
            <i className="ri-robot-2-line flex h-4 w-4 items-center justify-center text-[15px] text-blue-300"></i>
            AI assistant
          </p>
          <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden p-3">
            {messages.map((message, index) => (
              <p
                key={`${scenario.id}-${index}`}
                className={`demo-pop max-w-[90%] shrink-0 rounded-2xl px-3 py-2 text-[12px] leading-[1.4] text-white ${
                  message.from === 'customer' ? 'self-end rounded-br-md bg-blue-600' : 'self-start rounded-bl-md bg-white/10'
                }`}
              >
                {message.text}
              </p>
            ))}
            {next && (
              <span
                aria-hidden="true"
                className={`flex shrink-0 gap-1 rounded-2xl bg-white/[0.07] px-3 py-2.5 ${next.from === 'customer' ? 'self-end' : 'self-start'}`}
              >
                {[0, 1, 2].map((dot) => (
                  <span key={dot} className="demo-dot h-1.5 w-1.5 rounded-full bg-white/60" style={{ animationDelay: `${dot * 0.16}s` }}></span>
                ))}
              </span>
            )}
          </div>
        </div>

        <OutcomeCard scenario={scenario} finished={finished} position="left-0 top-[492px] sm:left-8 sm:bottom-3 sm:top-auto ![--demo-z:95px]" />
      </DemoStage>
      <DemoControls
        player={player}
        scenarios={websiteScenarios}
        stages={websiteStages}
        stage={stage}
        note="Example websites, not real customers"
      />
    </div>
  );
}
