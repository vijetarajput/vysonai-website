import { withoutCallOffer } from '@/lib/booking';

export type ChatMessage = { role: 'user' | 'assistant'; content: string };

/** The assistant's whole reply when the visitor wants a call. Must match api/chat.ts. */
const CALL_MARKER = '[CALL]';

/** Takes out a marker that the assistant wrongly added to an answer, also while it is still arriving. */
const withoutMarker = (text: string) =>
  text.replaceAll(CALL_MARKER, '').replace(/\[(?:C(?:A(?:LL?)?)?)?$/, '').trimEnd();

/** How much of the conversation goes with each question. Must stay within the limits in api/chat.ts. */
const MAX_HISTORY = 11;
const MAX_MESSAGE_CHARS = 3000;

/**
 * Asks the VYSON AI assistant (api/chat.ts) and reports the reply so far as it arrives.
 * Returns "call" when the visitor wants a call, which the website arranges itself.
 */
export async function askAssistant(
  conversation: ChatMessage[],
  onReply: (reply: string) => void,
  signal: AbortSignal,
  /** Whether the visitor is giving their details for a call, or already gave them in this chat. */
  { booking, booked }: { booking: boolean; booked: boolean },
): Promise<'answered' | 'call'> {
  const recent = conversation
    .slice(-MAX_HISTORY)
    .map((m) => ({ ...m, content: m.content.slice(0, MAX_MESSAGE_CHARS) }));
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messages: recent.slice(recent.findIndex((m) => m.role === 'user')),
      booking,
      booked,
    }),
    signal,
  });
  if (!response.ok || !response.body) throw new Error(`Chat failed with ${response.status}`);

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let reply = '';
  let shown = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    reply += value;
    const text = reply.trimStart();
    if (text.startsWith(CALL_MARKER)) return 'call';
    // Until it is longer than the marker, the reply could still turn out to be it.
    if (CALL_MARKER.startsWith(text)) continue;
    const clean = withoutMarker(text);
    shown = booked ? withoutCallOffer(clean) : clean;
    if (shown) onReply(shown);
  }
  if (!reply.trim()) throw new Error('Empty reply');
  // Nothing but the offer of a call that the visitor already has: the website explains that.
  if (booked && !shown) return 'call';
  return 'answered';
}
