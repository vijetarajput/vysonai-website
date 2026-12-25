import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import type { DemoScenario } from './content';

const TYPING_MS = 1000;
const HOLD_MS = 4200;
const readingTime = (text: string) => 700 + text.length * 22;

/**
 * Plays the scenarios one after another. `shown` counts the messages already sent,
 * and `typing` is true while the next one is being typed or spoken.
 */
export default function useDemoPlayer(scenarios: DemoScenario[]) {
  const reducedMotion = usePrefersReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reducedMotion;
  // Starts on a finished conversation: that is what the prebuilt page, and visitors
  // who asked for less motion, see. Playback then begins with the first message.
  const [{ active, shown, typing }, setFrame] = useState({
    active: 0,
    shown: scenarios[0].messages.length,
    typing: false,
  });
  const [started, setStarted] = useState(false);
  const scenario = scenarios[active];
  const finished = shown === scenario.messages.length;

  useEffect(() => {
    if (!playing) return undefined;
    if (!started) {
      setStarted(true);
      setFrame({ active: 0, shown: 0, typing: true });
      return undefined;
    }
    let delay = TYPING_MS;
    if (finished) delay = HOLD_MS;
    else if (!typing) delay = readingTime(scenario.messages[shown - 1].text);

    const timer = window.setTimeout(() => {
      if (finished) setFrame({ active: (active + 1) % scenarios.length, shown: 0, typing: true });
      else if (typing) setFrame({ active, shown: shown + 1, typing: false });
      else setFrame({ active, shown, typing: true });
    }, delay);
    return () => window.clearTimeout(timer);
  }, [playing, started, finished, typing, active, shown, scenario, scenarios.length]);

  const select = (index: number) => {
    setChoice(true);
    setStarted(true);
    setFrame({ active: index, shown: 0, typing: true });
  };

  return { active, scenario, shown, typing, finished, playing, select, togglePlaying: () => setChoice(!playing) };
}
