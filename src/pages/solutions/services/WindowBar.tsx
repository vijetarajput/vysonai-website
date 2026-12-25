/** Top bar of the browser window in the website and CRM demos. */
export default function WindowBar({ label }: { label: string }) {
  return (
    <div className="flex h-8 shrink-0 items-center gap-1.5 border-b border-white/10 bg-[#0d1b24] px-3">
      {[0, 1, 2].map((dot) => (
        <span key={dot} aria-hidden="true" className="h-2 w-2 rounded-full bg-white/20"></span>
      ))}
      <span className="ml-2 min-w-0 flex-1 truncate rounded bg-white/[0.07] px-2 py-0.5 text-[11px] text-white/60">{label}</span>
    </div>
  );
}
