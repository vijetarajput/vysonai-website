import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { askAssistant, type ChatMessage } from '@/lib/assistant';
import {
  BOOKING_STEPS,
  FOLLOW_UP_CHOICES,
  asksSomething,
  cancelsBooking,
  checkAnswer,
  firstName,
  followUpQuestion,
  isBareYes,
  replyAfterBooking,
  toEnquiry,
  wantsCall,
  wantsToChangeDetails,
  type BookingAnswers,
} from '@/lib/booking';
import { submitEnquiry } from '@/lib/submitEnquiry';

type Props = { visible: boolean; onClose: () => void };
type Message = { id: number; role: 'user' | 'assistant'; text: string };
type Booking = {
  step: number;
  answers: BookingAnswers;
  status: 'typing' | 'asking' | 'sending' | 'failed';
  /** The details were already sent in this chat, so only a note can be added. */
  followUp: boolean;
};

const LAST_STEP = BOOKING_STEPS.length - 1;
const CONTACT_EMAIL = 'contact@vysonai.com';
const joinLines = (...lines: (string | undefined)[]) => lines.filter(Boolean).join('\n');
/** How long the typing dots show before the assistant's next line, longer for a longer line. */
const typingTime = (text: string) => Math.min(2200, 900 + text.length * 9);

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

export default function ChatPanel({ visible, onClose }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  /** The dots before one of the website's own lines; "replying" covers the live assistant. */
  const [typing, setTyping] = useState(false);
  const [replying, setReplying] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);

  /** What the assistant is told of the conversation. The call details never go in here. */
  const conversationRef = useRef<ChatMessage[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastReplyRef = useRef('');
  /** The details already sent in this chat, so that they are not asked for twice. */
  const sentRef = useRef<BookingAnswers | null>(null);
  /** Set once the details are sent, until the visitor says something new. */
  const justBookedRef = useRef(false);
  /** What we last took for a question during the booking. Typed twice, it is the answer. */
  const lastAsideRef = useRef('');
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const add = (role: Message['role'], text: string) => {
    const id = nextId.current++;
    if (role === 'assistant') lastReplyRef.current = text;
    setMessages((all) => [...all, { id, role, text }]);
    return id;
  };

  /** Shows a line after a moment of typing dots. */
  const tellVisitor = (text: string, onSaid?: () => void) => {
    clearTimeout(typingTimer.current);
    setTyping(true);
    typingTimer.current = setTimeout(() => {
      setTyping(false);
      add('assistant', text);
      onSaid?.();
    }, typingTime(text));
  };

  /** Says a line of the current question, then waits for the answer. */
  const prompt = (text: string, step: number, answers: BookingAnswers, followUp = false) => {
    setBooking({ step, answers, status: 'typing', followUp });
    tellVisitor(text, () => setBooking({ step, answers, status: 'asking', followUp }));
  };

  const ask = (step: number, answers: BookingAnswers) =>
    prompt(BOOKING_STEPS[step].question(answers), step, answers);

  const startBooking = () => {
    if (booking) return;
    abortRef.current?.abort();
    setReplying(false);
    const sent = sentRef.current;
    if (sent) prompt(followUpQuestion(sent), LAST_STEP, { ...sent, extra: '' }, true);
    else ask(0, {});
  };

  const endBooking = (sent: boolean, text: string) => {
    abortRef.current?.abort();
    setReplying(false);
    setBooking(null);
    justBookedRef.current = sent;
    tellVisitor(text);
  };

  const stopBooking = () =>
    endBooking(false, 'No problem, I have stopped. What else can I help you with?');

  const send = async (answers: BookingAnswers, followUp: boolean) => {
    setBooking({ step: LAST_STEP, answers, status: 'sending', followUp });
    const result = await submitEnquiry(
      toEnquiry(
        followUp ? { ...answers, extra: `Added later in the same chat: ${answers.extra}` } : answers,
      ),
    );
    if (result.ok === true) {
      sentRef.current = answers;
      endBooking(
        true,
        followUp
          ? `Done, ${firstName(answers)}! I have passed this on to our team. Is there anything else you would like to know?`
          : `Thank you so much, ${firstName(answers)}! Your details have reached our team. We will contact you shortly to arrange the call. Is there anything else you would like to know?`,
      );
      return;
    }
    setBooking({ step: LAST_STEP, answers, status: 'failed', followUp });
    tellVisitor(
      `Sorry, your details could not be sent. Please try again, or email us at ${CONTACT_EMAIL}.`,
    );
  };

  const answer = (raw: string) => {
    if (booking?.status !== 'asking') return;
    const { field } = BOOKING_STEPS[booking.step];
    const text = raw.trim();
    add('user', text);
    if (cancelsBooking(text)) {
      stopBooking();
      return;
    }
    if (booking.followUp && wantsToChangeDetails(text)) {
      ask(0, {});
      return;
    }
    if (field === 'extra' && isBareYes(text)) {
      prompt('Sure, please type it here.', booking.step, booking.answers, booking.followUp);
      return;
    }
    if (text !== lastAsideRef.current && asksSomething(field, text)) {
      lastAsideRef.current = text;
      // A last question is also worth passing on to the team.
      const answers =
        field === 'extra'
          ? { ...booking.answers, extra: joinLines(booking.answers.extra, text) }
          : booking.answers;
      void chat(text, { ...booking, answers });
      return;
    }
    const checked = checkAnswer(field, text);
    if ('error' in checked) {
      prompt(checked.error, booking.step, booking.answers, booking.followUp);
      return;
    }
    const answers = { ...booking.answers, [field]: joinLines(booking.answers[field], checked.value) };
    if (booking.step < LAST_STEP) ask(booking.step + 1, answers);
    else if (booking.followUp && !answers.extra) {
      endBooking(
        true,
        'Alright! Our team will contact you shortly. Is there anything else you would like to know?',
      );
    } else void send(answers, booking.followUp);
  };

  /** Answers a question. During a booking, it then asks the current booking question again. */
  const chat = async (text: string, during?: Booking) => {
    if (during) setBooking({ ...during, status: 'typing' });
    const controller = new AbortController();
    abortRef.current?.abort();
    abortRef.current = controller;
    setReplying(true);
    const asked: ChatMessage[] = [...conversationRef.current, { role: 'user', content: text }];
    let answered = '';
    let id = 0;
    try {
      const outcome = await askAssistant(
        asked,
        (reply) => {
          if (controller.signal.aborted) return;
          answered = reply;
          lastReplyRef.current = reply;
          if (!id) id = add('assistant', reply);
          else setMessages((all) => all.map((m) => (m.id === id ? { ...m, text: reply } : m)));
        },
        controller.signal,
        { booking: Boolean(during), booked: Boolean(sentRef.current) },
      );
      if (controller.signal.aborted) return;
      if (outcome === 'call') {
        if (!during) startBooking();
      } else conversationRef.current = [...asked, { role: 'assistant', content: answered }];
    } catch {
      if (controller.signal.aborted) return;
      add(
        'assistant',
        during || sentRef.current
          ? 'Good question. Our team will answer that on the call.'
          : 'To answer this properly, our team needs to talk with you. Shall I book a free call for you?',
      );
    } finally {
      if (abortRef.current === controller) setReplying(false);
    }
    if (during) prompt(BOOKING_STEPS[during.step].again, during.step, during.answers, during.followUp);
  };

  const submitText = (raw: string) => {
    const text = raw.trim();
    // While the next question is on its way, the text stays in the box.
    if (!text || typing || replying) return;
    setInput('');
    if (booking) {
      answer(text);
      return;
    }
    // "Yes" here means another question, not another call.
    const previousReply = justBookedRef.current ? '' : lastReplyRef.current;
    const closing = justBookedRef.current ? replyAfterBooking(text) : undefined;
    justBookedRef.current = false;
    add('user', text);
    if (closing) tellVisitor(closing);
    else if (wantsCall(text, previousReply)) startBooking();
    else void chat(text);
  };

  useEffect(
    () => () => {
      abortRef.current?.abort();
      clearTimeout(typingTimer.current);
    },
    [],
  );

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, replying, typing, booking, visible]);

  useEffect(() => {
    if (visible) inputRef.current?.focus();
  }, [visible, booking?.step, booking?.status]);

  const step = booking ? BOOKING_STEPS[booking.step] : null;
  const choices = booking?.followUp ? FOLLOW_UP_CHOICES : step?.choices;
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
            {!booking
              ? 'Ask us anything about our work'
              : booking.followUp
                ? 'Your call is already requested'
                : `Arranging your call, question ${booking.step + 1} of ${BOOKING_STEPS.length}`}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {booking && booking.status !== 'sending' && (
            <button
              type="button"
              onClick={stopBooking}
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
            automation. To arrange a call, just tell me and I will take your details here.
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
        {asking && choices && (
          <div className="chat-bubble-in flex flex-wrap gap-2">
            {choices.map((choice) => (
              <button key={choice} type="button" onClick={() => answer(choice)} className={chipClass}>
                {choice}
              </button>
            ))}
          </div>
        )}
        {booking?.status === 'failed' && (
          <button type="button" onClick={() => void send(booking.answers, booking.followUp)} className={chipClass}>
            Send again
          </button>
        )}
      </div>

      <footer className="border-t border-slate-200 px-3 py-3">
        {asking && booking.step === 0 && (
          <p className="mb-2 px-1 text-[12px] text-slate-500">
            Used only to arrange your call.{' '}
            <Link to="/privacy-policy" className="underline underline-offset-2">
              Privacy Policy
            </Link>
          </p>
        )}
        {!booking && (
          <div className="mb-2 flex items-center justify-between gap-3 pr-1">
            <button type="button" onClick={startBooking} className={chipClass}>
              Arrange a call
            </button>
            <Link
              to="/privacy-policy"
              className="text-[12px] text-slate-500 underline underline-offset-2"
            >
              Privacy
            </Link>
          </div>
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
            disabled={!input.trim() || typing || replying}
            aria-label="Send"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-500 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
          >
            <i className="ri-send-plane-2-fill text-lg" aria-hidden="true"></i>
          </button>
        </form>
      </footer>
    </section>
  );
}
