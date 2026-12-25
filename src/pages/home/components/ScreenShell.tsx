import type { ReactNode } from 'react';

interface ScreenShellProps {
  title: string;
  children: ReactNode;
}

/** Dark panel shared by every product screen in the homepage hero. */
export default function ScreenShell({ title, children }: ScreenShellProps) {
  return (
    <div className="flex h-full flex-col rounded-[22px] border border-white/10 bg-[#0d1b24] p-5 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="relative flex w-2 h-2 shrink-0">
            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60"></span>
            <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400"></span>
          </span>
          <span className="text-[9.5px] tracking-[0.24em] uppercase text-white/70 font-mono truncate">{title}</span>
        </div>
        <span className="shrink-0 rounded-full border border-white/15 px-2 py-0.5 text-[8.5px] tracking-[0.2em] uppercase text-white/45 font-mono">
          Sample
        </span>
      </div>
      {children}
    </div>
  );
}
