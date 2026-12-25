import type Vapi from '@vapi-ai/web';
import { SPOKEN_NAME, speakBrand, writeBrand } from '@/lib/brandName';

/**
 * The VYSON AI assistant. Its knowledge and voice are managed in Readdy and run on
 * Vapi. Both values are public: they are the ones in Readdy's own embed script,
 * https://readdy.ai/api/public/assistant/widget?projectId=9c5df049-fb1e-4fd5-b490-3ab89a244525
 */
const ASSISTANT_ID = '88a87a06-71a2-44e5-8b3d-a6e836e03e85';
const PUBLIC_KEY = '3f316145-e21e-4681-9bf0-7479538e1e33';
const API_URL = 'https://api.vapi.ai';

/** What the assistant says on a voice call to hand over to the booking questions. */
export const HANDOVER = /take your details/i;

/** The voice reads the assistant's words as spelled, so the spelling decides how it sounds. */
const NAME_RULE = `Your words are read aloud. In every reply, always spell the company name exactly "${SPOKEN_NAME}", never "VYSON AI", "Vyson AI" or "VysonAI".`;

const VOICE_RULES =
  'This website collects the details for a call itself. When the visitor wants to book, arrange or schedule a call, audit or meeting with the company, reply only with: "Sure, I will take your details now." Never ask for their name, company, phone number or email yourself, and never tell them to fill in a form.';

const BOOKING_STARTED =
  'The website is now asking the visitor for their call details, one question at a time. Do not ask anything and do not comment on their answers until you are told that this has ended.';

export type ChatEvent = { sessionId?: string; text: string };

/** Sends one chat message and reports the reply piece by piece. */
export async function streamChat(
  input: string,
  sessionId: string | undefined,
  onEvent: (event: ChatEvent) => void,
  signal: AbortSignal,
): Promise<void> {
  const response = await fetch(`${API_URL}/chat/web`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${PUBLIC_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ input, assistantId: ASSISTANT_ID, sessionId, stream: true }),
    signal,
  });
  if (!response.ok || !response.body) throw new Error(`Chat failed with ${response.status}`);

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  const readLine = (line: string) => {
    if (!line.startsWith('data:')) return;
    const data = line.slice(5).trim();
    if (!data || data === '[DONE]') return;
    try {
      const event = JSON.parse(data);
      const isText = event.delta && event.path === 'chat.output[0].content';
      const text = isText ? event.delta : event.output;
      onEvent({ sessionId: event.sessionId, text: typeof text === 'string' ? text : '' });
    } catch {
      // Not a chat event.
    }
  };
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += value;
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? '';
    lines.forEach(readLine);
  }
  readLine(buffer);
}

export type VoiceHandlers = {
  onStart: () => void;
  onEnd: () => void;
  onError: () => void;
  onTranscript: (role: 'user' | 'assistant', text: string, isFinal: boolean) => void;
};

export type VoiceCall = ReturnType<typeof controls>;

const controls = (vapi: Vapi) => ({
  end: () => vapi.end(),
  setMuted: (muted: boolean) => vapi.setMuted(muted),
  /** Passes a typed message to the assistant, which answers aloud. */
  sendText: (content: string) =>
    vapi.send({ type: 'add-message', message: { role: 'user', content } }),
  /** Speaks this exact text in the assistant's voice, over anything it was saying. */
  say: (text: string) => {
    vapi.send({ type: 'control', control: 'unmute-assistant' });
    vapi.say(speakBrand(text), false, false, true);
  },
  /** Keeps the assistant from replying while the website listens for an answer. */
  holdReplies: () => vapi.send({ type: 'control', control: 'mute-assistant' }),
  bookingStarted: () => tell(vapi, BOOKING_STARTED),
  bookingEnded: (sent: boolean) =>
    tell(
      vapi,
      sent
        ? 'The call details were sent to the team, who will contact the visitor. Talk normally again and do not ask for the details.'
        : `The visitor stopped sharing call details. Talk normally again. ${VOICE_RULES}`,
    ),
});

const tell = (vapi: Vapi, content: string) =>
  vapi.send({
    type: 'add-message',
    message: { role: 'system', content },
    triggerResponseEnabled: false,
  });

/** Starts a voice call. The voice code is only downloaded here. */
export async function startVoice(handlers: VoiceHandlers): Promise<VoiceCall> {
  const loaded: unknown = (await import('@vapi-ai/web')).default;
  // The package is CommonJS: the built site gets its class one level deeper than the types say.
  const VapiClient =
    typeof loaded === 'function'
      ? (loaded as typeof Vapi)
      : (loaded as { default: typeof Vapi }).default;
  const vapi = new VapiClient(PUBLIC_KEY);
  vapi.on('call-start', () => {
    tell(vapi, `${NAME_RULE} ${VOICE_RULES}`);
    handlers.onStart();
  });
  vapi.on('call-end', handlers.onEnd);
  vapi.on('error', handlers.onError);
  vapi.on('message', (message) => {
    if (message?.type !== 'transcript' || !message.transcript) return;
    handlers.onTranscript(message.role, writeBrand(message.transcript), message.transcriptType === 'final');
  });
  const call = await vapi.start(ASSISTANT_ID);
  if (!call) throw new Error('The voice call did not start');
  return controls(vapi);
}
