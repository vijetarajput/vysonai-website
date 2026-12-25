import { useState } from 'react';
import { Link } from 'react-router-dom';

type Mode = 'manual' | 'automated';

const channels = [
  { icon: 'ri-whatsapp-line', text: 'WhatsApp message' },
  { icon: 'ri-phone-line', text: 'Phone call' },
  { icon: 'ri-global-line', text: 'Website form' },
  { icon: 'ri-instagram-line', text: 'Instagram or Facebook lead' },
];

const flows = {
  manual: {
    label: 'By hand',
    hub: {
      icon: 'ri-user-line',
      title: 'You or your team',
      text: 'Reads, replies and sorts each enquiry whenever there is time.',
    },
    results: [
      { icon: 'ri-file-list-3-line', text: 'Details retyped into a sheet' },
      { icon: 'ri-chat-1-line', text: 'Colleague told over chat' },
      { icon: 'ri-brain-line', text: 'Follow-up kept in memory' },
      { icon: 'ri-question-line', text: 'Easy to miss on a busy day' },
    ],
  },
  automated: {
    label: 'With automation',
    hub: {
      icon: 'ri-robot-2-line',
      title: 'Your AI agent',
      text: 'Replies, asks what they need and sorts the enquiry.',
    },
    results: [
      { icon: 'ri-user-add-line', text: 'Lead saved in your CRM' },
      { icon: 'ri-notification-3-line', text: 'Right person notified' },
      { icon: 'ri-calendar-check-line', text: 'Follow-up scheduled' },
      { icon: 'ri-user-voice-line', text: 'Handed to a person when it matters' },
    ],
  },
};

const modes: Mode[] = ['manual', 'automated'];

/** Four curves meeting at (or leaving from) the middle card. Rows are equal height, so each curve lands on its row. */
function Connectors({ side, mode }: { side: 'in' | 'out'; mode: Mode }) {
  return (
    <div aria-hidden="true" className="relative hidden lg:block">
      <svg viewBox="0 0 100 400" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        {[50, 150, 250, 350].map((y, i) => {
          const d = side === 'in' ? `M0 ${y} C55 ${y} 45 200 100 200` : `M0 200 C55 200 45 ${y} 100 ${y}`;
          return (
            <g key={y} fill="none">
              <path
                d={d}
                vectorEffect="non-scaling-stroke"
                strokeWidth="1.5"
                strokeDasharray={mode === 'manual' ? '4 6' : undefined}
                className={mode === 'manual' ? 'stroke-slate-600' : 'stroke-blue-500/50'}
              />
              {mode === 'automated' && (
                <path
                  d={d}
                  vectorEffect="non-scaling-stroke"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="enquiry-pulse stroke-blue-200"
                  style={{ animationDelay: `${i * 0.7 + (side === 'out' ? 1.1 : 0)}s` }}
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function StackedConnector({ mode }: { mode: Mode }) {
  return (
    <span
      aria-hidden="true"
      className={`lg:hidden mx-auto h-9 border-l-2 ${
        mode === 'manual' ? 'border-dashed border-slate-600' : 'border-blue-500/60'
      }`}
    ></span>
  );
}

export default function EnquiryFlow() {
  const [mode, setMode] = useState<Mode>('automated');
  const { hub, results } = flows[mode];
  const automated = mode === 'automated';

  return (
    <section id="workflow" className="relative w-full bg-night-950 pb-20 md:pb-24 lg:pb-28 overflow-hidden">
      <div className="relative px-4 md:px-16 lg:px-28">
        <div data-reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7">
          <div className="max-w-[640px]">
            <h2 className="font-serif text-[2rem] md:text-[2.5rem] lg:text-[2.9rem] leading-[1.1] font-bold text-white tracking-tight [text-wrap:balance]">
              What happens after a customer writes to you.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.8] text-slate-300 max-w-[520px]">
              The same enquiry, handled two ways. Switch between them to see which steps your team would
              no longer do by hand.
            </p>
          </div>
          <div
            role="group"
            aria-label="Choose how the enquiry is handled"
            className="inline-flex self-start lg:self-auto shrink-0 rounded-full border border-white/15 bg-night-900 p-1"
          >
            {modes.map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
                className={`rounded-full px-5 py-2.5 text-[13.5px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                  mode === m ? 'bg-blue-700 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {flows[m].label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 md:mt-14 flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(40px,0.5fr)_minmax(0,1.05fr)_minmax(40px,0.5fr)_minmax(0,1fr)] lg:h-[372px]">
          <ul aria-label="Where enquiries arrive" className="grid grid-cols-2 gap-2.5 lg:grid-cols-1 lg:grid-rows-4 lg:gap-0">
            {channels.map((c) => (
              <li key={c.text} className="flex lg:items-center">
                <div className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-night-900 px-4 py-3.5 lg:min-h-[72px]">
                  <i className={`${c.icon} w-5 h-5 shrink-0 flex items-center justify-center text-[19px] text-slate-300`}></i>
                  <span className="text-[13.5px] leading-snug text-slate-100">{c.text}</span>
                </div>
              </li>
            ))}
          </ul>

          <Connectors side="in" mode={mode} />
          <StackedConnector mode={mode} />

          <div className="flex lg:items-center">
            <div
              className={`w-full rounded-[24px] p-7 text-center transition-colors ${
                automated ? 'bg-sky-waves text-slate-950' : 'border border-dashed border-slate-600 bg-night-900 text-white'
              }`}
            >
              <i className={`${hub.icon} mx-auto w-10 h-10 flex items-center justify-center text-[32px] ${automated ? 'text-blue-700' : 'text-slate-400'}`}></i>
              <h3 className="mt-3 font-serif text-[26px] leading-tight font-semibold tracking-tight">{hub.title}</h3>
              <p className={`mt-2 text-[14px] leading-[1.65] ${automated ? 'text-slate-700' : 'text-slate-300'}`}>{hub.text}</p>
            </div>
          </div>

          <Connectors side="out" mode={mode} />
          <StackedConnector mode={mode} />

          <ul aria-label="What happens next" className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 lg:grid-cols-1 lg:grid-rows-4 lg:gap-0">
            {results.map((r) => (
              <li key={r.text} className="flex lg:items-center">
                <div
                  className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 lg:min-h-[72px] transition-colors ${
                    automated ? 'border-blue-400/40 bg-night-800' : 'border-dashed border-slate-600 bg-night-900'
                  }`}
                >
                  <i className={`${r.icon} w-5 h-5 shrink-0 flex items-center justify-center text-[19px] ${automated ? 'text-blue-300' : 'text-slate-400'}`}></i>
                  <span className={`text-[13.5px] leading-snug ${automated ? 'text-white' : 'text-slate-300'}`}>{r.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[13.5px] leading-relaxed text-slate-400 max-w-[460px]">
            A typical setup, shown as an example. Yours is mapped around how you already work.
          </p>
          <Link
            to="/solutions/automation"
            className="group inline-flex items-center gap-2 text-[14.5px] text-white hover:text-blue-300 transition-colors cursor-pointer shrink-0"
          >
            See what we automate
            <i className="ri-arrow-right-line w-5 h-5 flex items-center justify-center transition-transform group-hover:translate-x-1"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
