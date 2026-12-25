export function stageTone(stage: string): string {
  switch (stage) {
    case 'Won':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Proposal':
      return 'bg-amber-50 text-amber-800 border-amber-200';
    case 'Qualified':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'Contacted':
      return 'bg-slate-100 text-slate-700 border-slate-200';
    case 'Lost':
      return 'bg-rose-50 text-rose-700 border-rose-200';
    default:
      return 'bg-white text-slate-600 border-slate-200';
  }
}