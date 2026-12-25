import { useEffect, useState } from 'react';
import type { DemoScenario } from './content';

const TYPING_MS = 1000;
const HOLD_MS = 4200;
const readingTime = (text: string) => 700 + text.length * 22;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Plays the scenarios one after another. `shown` counts the messages already sent,
 * and `typing` is true while the next one is being typed or spoken.
 */
export default function useDemoPlayer(scenarios: DemoScenario[]) {
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [{ active, shown, typing }, setFrame] = useState(() =>
    prefersReducedMotion()
      ? { active: 0, shown: scenarios[0].messages.length, typing: false }
      : { active: 0, shown: 0, typing: true },
  );
  const scenario = scenarios[active];
  const finished = shown === scenario.messages.length;

  useEffect(() => {
    if (!playing) return undefined;
    let delay = TYPING_MS;
    if (finished) delay = HOLD_MS;
    else if (!typing) delay = readingTime(scenario.messages[shown - 1].text);

    const timer = window.setTimeout(() => {
      if (finished) setFrame({ active: (active + 1) % scenarios.length, shown: 0, typing: true });
      else if (typing) setFrame({ active, shown: shown + 1, typing: false });
      else setFrame({ active, shown, typing: true });
    }, delay);
    return () => window.clearTimeout(timer);
  }, [playing, finished, typing, active, shown, scenario, scenarios.length]);

  const select = (index: number) => {
    setPlaying(true);
    setFrame({ active: index, shown: 0, typing: true });
  };

  return { active, scenario, shown, typing, finished, playing, select, togglePlaying: () => setPlaying((p) => !p) };
}
