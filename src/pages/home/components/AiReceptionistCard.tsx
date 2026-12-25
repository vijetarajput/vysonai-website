import ScreenShell from './ScreenShell';

const transcript = [
  {
    from: 'ai' as const,
    text: 'Thanks for calling. How can I help today?',
  },
  {
    from: 'caller' as const,
    text: 'I would like to know about your website services.',
  },
  {
    from: 'ai' as const,
    text: 'Happy to help. Can I take your name and number?',
  },
];

const captured = [
  { label: 'Name', value: 'Sample caller' },
  { label: 'Number', value: 'Captured' },
  { label: 'Reason', value: 'Website' },
];

export default function AiReceptionistCard() {
  return (
    <ScreenShell title="AI receptionist">
      {/* Caller */}
      <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
        <span className="w-8 h-8 shrink-0 rounded-full bg-blue-500/20 border border-blue-400/25 flex items-center justify-center">
          <i className="ri-phone-line w-4 h-4 flex items-center justify-center text-[13px] text-blue-200"></i>
        </span>
        <div className="min-w-0">
          <p className="text-[11.5px] leading-tight text-white/85">Incoming call</p>
          <p className="text-[9px] tracking-[0.14em] uppercase text-white/35 font-mono truncate">
            Outside working hours
          </p>
        </div>
      </div>

      {/* Transcript */}
      <div className="mt-3 space-y-2">
        {transcript.map((t, i) => (
          <p
            key={i}
            className={`max-w-[86%] rounded-2xl px-3 py-2 text-[11.5px] leading-[1.55] ${
              t.from === 'ai'
                ? 'bg-blue-500/15 border border-blue-400/20 text-white/85 rounded-tl-md'
                : 'ml-auto bg-white/[0.06] border border-white/10 text-white/60 rounded-tr-md'
            }`}
          >
            {t.text}
          </p>
        ))}
      </div>

      {/* Captured details */}
      <div className="mt-3.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[8.5px] tracking-[0.22em] uppercase text-white/40 font-mono">
            Details captured
          </span>
          <i className="ri-check-double-line w-3.5 h-3.5 flex items-center justify-center text-[12px] text-emerald-400/80"></i>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {captured.map((c) => (
            <div key={c.label} className="min-w-0">
              <p className="text-[8px] tracking-[0.18em] uppercase text-white/30 font-mono">{c.label}</p>
              <p className="mt-1 text-[10.5px] leading-tight text-white/75 truncate">{c.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-3 flex items-center gap-2">
        <span className="h-px flex-1 bg-white/10"></span>
        <span className="text-[8.5px] tracking-[0.2em] uppercase text-white/35 font-mono whitespace-nowrap">
          Summary passed to your team
        </span>
        <i className="ri-arrow-right-line w-3.5 h-3.5 flex items-center justify-center text-[12px] text-white/40"></i>
      </div>
    </ScreenShell>
  );
}
