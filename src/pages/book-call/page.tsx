import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import usePageSeo from '@/hooks/usePageSeo';
import { bookingToken } from '@/lib/bookingLink';
import { pageSeo } from '@/lib/pageSeo';

type Question = { id: string; label: string; options: string[] };
type Details = { name: string; mobile: string; slots: string[]; questions: Question[] };
type Reply = Partial<Details> & { ok?: boolean; code?: string; slot?: string; confirmed?: boolean };

const CONTACT_EMAIL = 'contact@vysonai.com';

async function post(body: object): Promise<Reply> {
  try {
    const response = await fetch('/api/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(25_000),
    });
    return (await response.json()) as Reply;
  } catch {
    return { ok: false, code: 'NETWORK' };
  }
}

const format = (slot: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-IN', options).format(new Date(slot));
const dayOf = (slot: string) => format(slot, { weekday: 'short', day: 'numeric', month: 'short' });
const timeOf = (slot: string) => format(slot, { hour: 'numeric', minute: '2-digit', hour12: true });
const zoneOf = (slot: string) =>
  new Intl.DateTimeFormat('en-IN', { timeZoneName: 'long' })
    .formatToParts(new Date(slot))
    .find((part) => part.type === 'timeZoneName')?.value ?? 'your local time';

const choice = (chosen: boolean) =>
  `min-h-[44px] rounded-md border px-4 py-2.5 text-[14px] transition cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400 ${
    chosen
      ? 'border-blue-400 bg-blue-700 text-white'
      : 'border-white/15 bg-night-950 text-slate-200 hover:border-blue-400/60'
  }`;

function Choices({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; text: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 text-[15px] font-medium text-white">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className={choice(option.value === value)}
          >
            {option.text}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function BookCallPage() {
  usePageSeo(pageSeo.bookCall);

  const [details, setDetails] = useState<Details | null>(null);
  const [problem, setProblem] = useState<'link' | 'network' | null>(null);
  const [day, setDay] = useState('');
  const [slot, setSlot] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [booked, setBooked] = useState<{ slot: string; confirmed: boolean } | null>(null);

  const load = useCallback(async () => {
    setProblem(null);
    const token = bookingToken();
    const reply = token ? await post({ token }) : { ok: false, code: 'BAD_LINK' };
    if (reply.ok && 'slots' in reply && reply.slots && reply.questions) {
      setDetails({
        name: reply.name ?? '',
        mobile: reply.mobile ?? '',
        slots: reply.slots,
        questions: reply.questions,
      });
      setDay(dayOf(reply.slots[0]));
    } else {
      setProblem(reply.code === 'BAD_LINK' || reply.code === 'OFF' ? 'link' : 'network');
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const book = async () => {
    if (!slot || sending) return;
    setSending(true);
    setError('');
    const reply = await post({ token: bookingToken(), slot, answers });
    setSending(false);
    if (reply.ok && reply.slot) {
      setBooked({ slot: reply.slot, confirmed: reply.confirmed === true });
      window.scrollTo({ top: 0 });
    } else if (reply.code === 'SLOT_GONE' && reply.slots && details) {
      setDetails({ ...details, slots: reply.slots });
      setDay(dayOf(reply.slots[0]));
      setSlot('');
      setError('That time is no longer open. Please pick another one.');
    } else {
      setError(`Your call could not be booked. Please try again, or write to ${CONTACT_EMAIL}.`);
    }
  };

  const days = [...new Set(details?.slots.map(dayOf))];
  const heading = booked
    ? 'Your call is booked.'
    : details?.name
      ? `${details.name}, pick a time for your call.`
      : 'Pick a time for your call.';

  return (
    <main className="min-h-screen bg-night-950">
      <Navbar />
      <section className="px-4 md:px-16 lg:px-28 pt-28 md:pt-32 pb-16 md:pb-24">
        <div className="max-w-[720px]">
          <h1
            className="text-4xl md:text-5xl leading-[1.05] font-bold text-white tracking-tight"
            style={{ fontFamily: '"Cormorant Garamond", "Times New Roman", serif' }}
          >
            {heading}
          </h1>

          {booked ? (
            <div className="mt-6 text-[16px] leading-[1.8] text-slate-300" role="status">
              <p className="text-[20px] text-white">
                {dayOf(booked.slot)}, {timeOf(booked.slot)}
              </p>
              <p className="mt-3">We will call you on {details?.mobile}. The call takes about 30 minutes.</p>
              <p className="mt-3">
                {booked.confirmed
                  ? 'A confirmation with a calendar invite is on its way to your email. To change the time, reply to it.'
                  : `To change the time, write to ${CONTACT_EMAIL}.`}
              </p>
            </div>
          ) : problem ? (
            <div className="mt-6 text-[16px] leading-[1.8] text-slate-300">
              <p>
                {problem === 'link'
                  ? 'This page opens from the link in our email, and that link is missing or no longer works. You can send us a new enquiry instead.'
                  : 'The open times could not be loaded.'}
              </p>
              {problem === 'link' ? (
                <Link
                  to="/contact#contact-form"
                  className="mt-6 inline-flex min-h-[44px] items-center rounded-md bg-blue-700 px-5 py-3 text-[14px] font-medium text-white hover:bg-blue-500 transition"
                >
                  Go to the enquiry form
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => void load()}
                  className="mt-6 min-h-[44px] rounded-md bg-blue-700 px-5 py-3 text-[14px] font-medium text-white hover:bg-blue-500 transition cursor-pointer"
                >
                  Try again
                </button>
              )}
            </div>
          ) : !details ? (
            <p className="mt-6 text-[16px] text-slate-300" role="status">
              Loading the open times…
            </p>
          ) : (
            <>
              <p className="mt-5 text-[16px] leading-[1.8] text-slate-300">
                It is free, takes 30 minutes and does not commit you to anything. We will call you on{' '}
                {details.mobile}.
              </p>
              <div className="mt-8 space-y-8 rounded-[24px] border border-white/10 bg-night-900 p-6 md:p-8">
                <Choices
                  label="Day"
                  options={days.map((value) => ({ value, text: value }))}
                  value={day}
                  onChange={(value) => {
                    setDay(value);
                    setSlot('');
                  }}
                />
                <div>
                  <Choices
                    label="Time"
                    options={details.slots
                      .filter((value) => dayOf(value) === day)
                      .map((value) => ({ value, text: timeOf(value) }))}
                    value={slot}
                    onChange={setSlot}
                  />
                  <p className="mt-3 text-[13px] text-slate-400">Shown in {zoneOf(details.slots[0])}.</p>
                </div>
                <div className="space-y-7 border-t border-white/10 pt-7">
                  <p className="text-[14px] text-slate-400">
                    Three optional questions, so that we come prepared.
                  </p>
                  {details.questions.map((question) => (
                    <Choices
                      key={question.id}
                      label={question.label}
                      options={question.options.map((value) => ({ value, text: value }))}
                      value={answers[question.id] ?? ''}
                      onChange={(value) => setAnswers((all) => ({ ...all, [question.id]: value }))}
                    />
                  ))}
                </div>
                <div>
                  <button
                    type="button"
                    disabled={!slot || sending}
                    onClick={() => void book()}
                    className="min-h-[48px] w-full rounded-md bg-blue-700 px-5 py-3 text-[15px] font-medium text-white transition hover:bg-blue-500 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {sending
                      ? 'Booking…'
                      : slot
                        ? `Book ${dayOf(slot)}, ${timeOf(slot)}`
                        : 'Pick a time first'}
                  </button>
                  {error && (
                    <p className="mt-3 text-[14px] text-red-300" role="alert">
                      {error}
                    </p>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
