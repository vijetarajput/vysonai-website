import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { HANDOVER, startVoice, streamChat, type VoiceCall } from '@/lib/assistant';
import {
  BOOKING_STEPS,
  checkAnswer,
  firstName,
  replyAfterBooking,
  toEnquiry,
  wantsCall,
  type BookingAnswers,
} from '@/lib/booking';
import { submitEnquiry } from '@/lib/submitEnquiry';

type Props = { visible: boolean; onClose: () => void; onCallChange: (onCall: boolean) => void };
type Message = { id: number; role: 'user' | 'assistant'; text: string };
type Booking = { step: number; answers: BookingAnswers; status: 'typing' | 'asking' | 'sending' | 'failed' };

const CONTACT_EMAIL = 'contact@vysonai.com';
/** How long a spoken answer has to pause before it counts as finished. */
const ANSWER_PAUSE_MS = 2500;
/** A silent call can be ended by the server, so a visitor who is still typing hears a reminder. */
const REMINDER_MS = 20_000;
const MAX_REMINDERS = 4;
/** How long the typing dots show before the assistant's next line, longer for a longer line. */
const typingTime = (text: string, onCall: boolean) =>
  onCall ? 600 : Math.min(2200, 900 + text.length * 9);

/** Shows **bold** text and [links](https://…) from the assistant's replies. */
function formatReply(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g).map((part, index) => {
    const link = /^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/.exec(part);
    if (link) {
      return (
        <a key={index} href={link[2]} className="text-blue-700 underline underline-offset-2">
          {link[1]}
        </a>
      );
    }
    if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={index}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

export default function ChatPanel({ visible, onClose, onCallChange }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  /** The dots before one of the website's own lines; "replying" covers the live assistant. */
  const [typing, setTyping] = useState(false);
  const [replying, setReplying] = useState(false);
  const [voice, setVoice] = useState<'off' | 'connecting' | 'on'>('off');
  const [booking, setBookingState] = useState<Booking | null>(null);

  // Voice events arrive outside React, so they read the current values from refs.
  const bookingRef = useRef<Booking | null>(null);
  const callRef = useRef<VoiceCall | null>(null);
  const attemptRef = useRef(0);
  const sessionRef = useRef<string | undefined>(undefined);
  const abortRef = useRef<AbortController | null>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastReplyRef = useRef('');
  /** Set once the details are sent, until the visitor says something new. */
  const justBookedRef = useRef(false);
  const usedVoiceRef = useRef(false);
  const spokenRef = useRef('');
  const pauseTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reminderTimer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  /** The booking questions are already on screen, so their transcript is not shown. */
  const hideSpeechRef = useRef(false);
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const setBooking = (next: Booking | null) => {
    bookingRef.current = next;
    setBookingState(next);
  };

  const add = (role: Message['role'], text: string) => {
    const id = nextId.current++;
    if (role === 'assistant') lastReplyRef.current = text;
    setMessages((all) => [...all, { id, role, text }]);
    return id;
  };

  /** After a moment of typing dots, shows a line and, on a voice call, speaks it. */
  const tellVisitor = (text: string, onSaid?: () => void) => {
    clearTimeout(typingTimer.current);
    setTyping(true);
    typingTimer.current = setTimeout(() => {
      setTyping(false);
      add('assistant', text);
      callRef.current?.say(text);
      onSaid?.();
    }, typingTime(text, Boolean(callRef.current)));
  };

  const resetSpokenAnswer = () => {
    clearTimeout(pauseTimer.current);
    clearInterval(reminderTimer.current);
    spokenRef.current = '';
  };

  const remindWhileTyping = () => {
    let left = MAX_REMINDERS;
    reminderTimer.current = setInterval(() => {
      callRef.current?.say('Take your time. I am waiting for you to type your answer.');
      if (--left === 0) clearInterval(reminderTimer.current);
    }, REMINDER_MS);
  };

  /** Says a line of the current question, then waits for the answer. */
  const prompt = (text: string, step: number, answers: BookingAnswers) => {
    const { typedOnly } = BOOKING_STEPS[step];
    resetSpokenAnswer();
    setBooking({ step, answers, status: 'typing' });
    callRef.current?.setMuted(true);
    tellVisitor(text, () => {
      setBooking({ step, answers, status: 'asking' });
      callRef.current?.setMuted(typedOnly);
      if (callRef.current && typedOnly) remindWhileTyping();
    });
  };

  const ask = (step: number, answers: BookingAnswers) =>
    prompt(BOOKING_STEPS[step].question(answers), step, answers);

  const startBooking = () => {
    if (bookingRef.current) return;
    abortRef.current?.abort();
    hideSpeechRef.current = true;
    usedVoiceRef.current = Boolean(callRef.current);
    callRef.current?.bookingStarted();
    ask(0, {});
  };

  const endBooking = (sent: boolean, text: string) => {
    resetSpokenAnswer();
    setBooking(null);
    justBookedRef.current = sent;
    callRef.current?.bookingEnded(sent);
    tellVisitor(text, () => callRef.current?.setMuted(false));
  };

  const send = async (answers: BookingAnswers) => {
    resetSpokenAnswer();
    callRef.current?.setMuted(true);
    setBooking({ step: BOOKING_STEPS.length - 1, answers, status: 'sending' });
    const result = await submitEnquiry(toEnquiry(answers, usedVoiceRef.current));
    if (result.ok === true) {
      endBooking(
        true,
        `Thank you so much, ${firstName(answers)}! Your details have reached our team. We will contact you shortly to arrange the call. Is there anything else you would like to know?`,
      );
      return;
    }
    setBooking({ step: BOOKING_STEPS.length - 1, answers, status: 'failed' });
    tellVisitor(
      `Sorry, your details could not be sent. Please try again, or email us at ${CONTACT_EMAIL}.`,
    );
  };

  const answer = (raw: string) => {
    const current = bookingRef.current;
    if (!current || current.status !== 'asking') return;
    const { field } = BOOKING_STEPS[current.step];
    add('user', raw.trim());
    const checked = checkAnswer(field, raw);
    if ('error' in checked) {
      prompt(checked.error, current.step, current.answers);
      return;
    }
    const answers = { ...current.answers, [field]: checked.value };
    if (current.step + 1 < BOOKING_STEPS.length) ask(current.step + 1, answers);
    else void send(answers);
  };

  const chat = async (text: string) => {
    const controller = new AbortController();
    abortRef.current?.abort();
    abortRef.current = controller;
    setReplying(true);
    let reply = '';
    let id = 0;
    try {
      await streamChat(
        text,
        sessionRef.current,
        (event) => {
          if (controller.signal.aborted) return;
          if (event.sessionId) sessionRef.current = event.sessionId;
          if (!event.text) return;
          reply += event.text;
          lastReplyRef.current = reply;
          if (!id) id = add('assistant', reply);
          else setMessages((all) => all.map((m) => (m.id === id ? { ...m, text: reply } : m)));
        },
        controller.signal,
      );
      if (!reply && !controller.signal.aborted) throw new Error('Empty reply');
    } catch {
      if (controller.signal.aborted) return;
      add(
        'assistant',
        `Sorry, I could not answer just now. Please try again, or email us at ${CONTACT_EMAIL}.`,
      );
    } finally {
      if (abortRef.current === controller) setReplying(false);
    }
  };

  const submitText = (raw: string) => {
    const text = raw.trim();
    // While the next question is on its way, the text stays in the box.
    if (!text || typing) return;
    setInput('');
    if (bookingRef.current) {
      answer(text);
      return;
    }
    // "Yes" here means another question, not another call.
    const previousReply = justBookedRef.current ? '' : lastReplyRef.current;
    const closing = justBookedRef.current ? replyAfterBooking(text) : undefined;
    justBookedRef.current = false;
    hideSpeechRef.current = false;
    add('user', text);
    if (closing && !callRef.current) tellVisitor(closing);
    else if (wantsCall(text, previousReply)) startBooking();
    else if (callRef.current) callRef.current.sendText(text);
    else void chat(text);
  };

  const handleTranscript = (role: 'user' | 'assistant', text: string, isFinal: boolean) => {
    const current = bookingRef.current;
    if (role === 'assistant') {
      if (!isFinal || hideSpeechRef.current) return;
      add('assistant', text);
      if (HANDOVER.test(text)) startBooking();
      return;
    }
    if (!current) {
      if (!isFinal) return;
      const previousReply = justBookedRef.current ? '' : lastReplyRef.current;
      justBookedRef.current = false;
      hideSpeechRef.current = false;
      add('user', text);
      if (wantsCall(text, previousReply)) startBooking();
      return;
    }
    if (current.status !== 'asking' || BOOKING_STEPS[current.step].typedOnly) return;
    if (!spokenRef.current) callRef.current?.holdReplies();
    clearTimeout(pauseTimer.current);
    if (isFinal) spokenRef.current = `${spokenRef.current} ${text}`.trim();
    if (spokenRef.current) {
      pauseTimer.current = setTimeout(() => answer(spokenRef.current), ANSWER_PAUSE_MS);
    }
  };

  // Voice handlers live as long as the call, so they go through the latest render.
  const latest = useRef(handleTranscript);
  latest.current = handleTranscript;

  const callEnded = () => {
    attemptRef.current++;
    callRef.current = null;
    resetSpokenAnswer();
    setVoice('off');
    onCallChange(false);
  };

  const startCall = async () => {
    const attempt = ++attemptRef.current;
    const isCurrent = () => attemptRef.current === attempt;
    const failed = () => {
      if (!isCurrent()) return;
      callEnded();
      add(
        'assistant',
        'The voice call could not go on. Please allow the microphone and try again, or type to me here.',
      );
    };
    abortRef.current?.abort();
    setReplying(false);
    setVoice('connecting');
    try {
      const call = await startVoice({
        onStart: () => isCurrent() && setVoice('on'),
        onEnd: () => isCurrent() && callEnded(),
        onError: () => {
          // Noise filtering can fail without ending the call; "onEnd" reports a lost call.
          console.warn('The voice call reported a problem');
        },
        onTranscript: (...args) => isCurrent() && latest.current(...args),
      });
      if (!isCurrent()) {
        call.end();
        return;
      }
      callRef.current = call;
      onCallChange(true);
    } catch {
      failed();
    }
  };

  const endCall = () => {
    const call = callRef.current;
    callEnded();
    call?.end();
  };

  const stopEverything = useCallback(() => {
    attemptRef.current++;
    abortRef.current?.abort();
    clearTimeout(pauseTimer.current);
    clearInterval(reminderTimer.current);
    clearTimeout(typingTimer.current);
    callRef.current?.end();
    callRef.current = null;
  }, []);
  useEffect(() => stopEverything, [stopEverything]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, replying, typing, booking, visible]);

  useEffect(() => {
    if (visible) inputRef.current?.focus();
  }, [visible, booking?.step, booking?.status]);

  const step = booking ? BOOKING_STEPS[booking.step] : null;
  const sending = booking?.status === 'sending';
  const showDots =
    typing || sending || (replying && messages[messages.length - 1]?.role === 'user');
  const asking = booking?.status === 'asking';
  const chipClass =
    'rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-[12.5px] font-medium text-blue-700 transition hover:bg-blue-100 cursor-pointer';

  return (
    <section
      aria-label="Chat with VYSON AI"
      hidden={!visible}
      className={`fixed bottom-4 right-4 z-[9999] h-[min(34rem,calc(100dvh-2rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl ${
        visible ? 'flex' : 'hidden'
      }`}
    >
      <header className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
        <div className="min-w-0">
          <p className="text-[14px] font-semibold">Talk with VYSON AI</p>
          <p className="text-[12px] text-slate-500" aria-live="polite">
            {booking
              ? `Arranging your call, question ${booking.step + 1} of ${BOOKING_STEPS.length}`
              : voice === 'on'
                ? 'Voice call is on'
                : voice === 'connecting'
                  ? 'Connecting the call…'
                  : 'Type or talk to us'}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {booking && booking.status !== 'sending' && (
            <button
              type="button"
              onClick={() =>
                endBooking(false, 'No problem, I have stopped. What else can I help you with?')
              }
              className="rounded-md px-2 py-1 text-[12.5px] text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="flex h-8 w-8 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <i className="ri-close-line text-xl" aria-hidden="true"></i>
          </button>
        </div>
      </header>

      <div ref={listRef} role="log" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.length === 0 && (
          <p className="text-[13.5px] leading-relaxed text-slate-600">
            Hi, I'm the VYSON AI assistant. Ask me about websites, CRM & ERP systems or business
            automation, or tap the microphone to talk. To arrange a call, just tell me and I will
            take your details here.
          </p>
        )}
        {messages.map((message) => (
          <div
            key={message.id}
            className={`chat-bubble-in w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
              message.role === 'user' ? 'ml-auto bg-blue-600 text-white' : 'bg-slate-100'
            }`}
          >
            {message.role === 'user' ? message.text : formatReply(message.text)}
          </div>
        ))}
        {showDots && (
          <div className="chat-bubble-in flex w-fit items-center gap-1.5 rounded-2xl bg-slate-100 px-4 py-3.5">
            <span className="sr-only">{sending ? 'Sending your details' : 'Typing'}</span>
            <span className="chat-dot"></span>
            <span className="chat-dot"></span>
            <span className="chat-dot"></span>
          </div>
        )}
        {asking && step?.choices && (
          <div className="chat-bubble-in flex flex-wrap gap-2">
            {step.choices.map((choice) => (
              <button key={choice} type="button" onClick={() => answer(choice)} className={chipClass}>
                {choice}
              </button>
            ))}
          </div>
        )}
        {booking?.status === 'failed' && (
          <button type="button" onClick={() => void send(booking.answers)} className={chipClass}>
            Send again
          </button>
        )}
      </div>

      <footer className="border-t border-slate-200 px-3 py-3">
        {asking && voice === 'on' && (
          <p className="mb-2 px-1 text-[12px] text-slate-600">
            {step?.typedOnly
              ? 'Please type this answer. The microphone is off for now.'
              : 'Say your answer or type it.'}
          </p>
        )}
        {asking && voice !== 'on' && booking.step === 0 && (
          <p className="mb-2 px-1 text-[12px] text-slate-500">
            Used only to arrange your call.{' '}
            <Link to="/privacy-policy" className="underline underline-offset-2">
              Privacy Policy
            </Link>
          </p>
        )}
        {!booking && (
          <button type="button" onClick={startBooking} className={`${chipClass} mb-2`}>
            Arrange a call
          </button>
        )}
        <form
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            submitText(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            ref={inputRef}
            name={step?.field ?? 'chat'}
            type={step?.inputType === 'tel' ? 'tel' : 'text'}
            inputMode={step?.inputType ?? 'text'}
            autoComplete={step?.autoComplete ?? 'off'}
            autoCapitalize={step?.field === 'email' ? 'none' : undefined}
            aria-label={step?.placeholder ?? 'Type your message'}
            placeholder={step?.placeholder ?? 'Type your message...'}
            maxLength={step?.maxLength ?? 1000}
            value={input}
            disabled={sending || booking?.status === 'failed'}
            onChange={(event) => setInput(event.target.value)}
            className="h-10 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 text-[16px] text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600 sm:text-[14px]"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing || (replying && !booking)}
            aria-label="Send"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-500 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
          >
            <i className="ri-send-plane-2-fill text-lg" aria-hidden="true"></i>
          </button>
          <button
            type="button"
            onClick={voice === 'off' ? () => void startCall() : endCall}
            aria-label={voice === 'off' ? 'Start voice call' : 'End voice call'}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white transition cursor-pointer ${
              voice === 'off' ? 'bg-blue-600 hover:bg-blue-500' : 'bg-red-600 hover:bg-red-500'
            }`}
          >
            <i
              className={`${voice === 'off' ? 'ri-mic-line' : 'ri-phone-line'} text-lg`}
              aria-hidden="true"
            ></i>
          </button>
        </form>
      </footer>
    </section>
  );
}
