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
  { label: 'Reason', value: 'Website enquiry' },
];

export default function AiReceptionistCard() {
  return (
    <div className="relative w-full">
      <div className="relative rounded-[22px] border border-white/10 bg-ink p-5 md:p-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="relative flex w-2 h-2 shrink-0">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60"></span>
              <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400"></span>
            </span>
            <span className="text-[9.5px] tracking-[0.24em] uppercase text-white/70 font-mono truncate">
              AI receptionist · live call
            </span>
          </div>
          <span className="shrink-0 rounded-full border border-white/15 px-2 py-0.5 text-[8.5px] tracking-[0.2em] uppercase text-white/45 font-mono">
            Sample
          </span>
        </div>

        {/* Caller */}
        <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
          <span className="w-8 h-8 shrink-0 rounded-full bg-blue-500/20 border border-blue-400/25 flex items-center justify-center">
            <i className="ri-phone-line w-4 h-4 flex items-center justify-center text-[13px] text-blue-200"></i>
          </span>
          <div className="min-w-0">
            <p className="text-[11.5px] leading-tight text-white/85">Incoming call</p>
            <p className="text-[9px] tracking-[0.14em] uppercase text-white/35 font-mono truncate">
              Answered outside working hours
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

        <div className="mt-3 flex items-center gap-2">
          <span className="h-px flex-1 bg-white/10"></span>
          <span className="text-[8.5px] tracking-[0.2em] uppercase text-white/35 font-mono whitespace-nowrap">
            Summary passed to your team
          </span>
          <i className="ri-arrow-right-line w-3.5 h-3.5 flex items-center justify-center text-[12px] text-white/40"></i>
        </div>
      </div>

      {/* Sample workspace numbers kept as supporting detail */}
      <div className="mt-3 grid grid-cols-3 gap-2.5 rounded-2xl border border-hair bg-white/85 px-3 py-3 backdrop-blur-sm">
        {[
          { v: '42', l: 'Enquiries' },
          { v: '11', l: 'Follow-ups' },
          { v: '3m', l: 'Reply time' },
        ].map((k) => (
          <div key={k.l} className="min-w-0">
            <p
              className="text-[18px] leading-none text-ink font-semibold"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              {k.v}
            </p>
            <p className="mt-1.5 text-[8px] tracking-[0.16em] uppercase text-slate-400 font-mono truncate">{k.l}</p>
          </div>
        ))}
      </div>

      <p className="mt-2.5 text-center text-[8.5px] tracking-[0.16em] uppercase text-slate-400 font-mono">
        Illustrative sample data · not customer results
      </p>
    </div>
  );
}