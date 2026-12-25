export function stageTone(stage: string): string {
  switch (stage) {
    case 'Won':
      return 'bg-emerald-400/10 text-emerald-200 border-emerald-400/30';
    case 'Proposal':
      return 'bg-amber-400/10 text-amber-200 border-amber-400/30';
    case 'Qualified':
      return 'bg-blue-500/10 text-blue-300 border-blue-400/25';
    case 'Contacted':
      return 'bg-night-800 text-slate-200 border-white/10';
    case 'Lost':
      return 'bg-rose-400/10 text-rose-200 border-rose-400/30';
    default:
      return 'bg-night-900 text-slate-300 border-white/10';
  }
}