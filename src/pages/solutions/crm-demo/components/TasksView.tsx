import { useMemo, useState } from 'react';
import { demoTasks } from '@/mocks/crmDemo';

type Filter = 'all' | 'open' | 'done';

export default function TasksView() {
  const [done, setDone] = useState<string[]>(demoTasks.filter((t) => t.done).map((t) => t.id));
  const [filter, setFilter] = useState<Filter>('all');

  const toggle = (id: string) => {
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const rows = useMemo(
    () =>
      demoTasks.filter((t) => {
        if (filter === 'open') return !done.includes(t.id);
        if (filter === 'done') return done.includes(t.id);
        return true;
      }),
    [filter, done],
  );

  const progress = Math.round((done.length / demoTasks.length) * 100);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1
            className="text-[22px] md:text-[26px] leading-tight font-semibold text-white"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            Tasks &amp; activities
          </h1>
          <p className="mt-1 text-[11.5px] text-slate-400">Tick a task to see how progress updates.</p>
        </div>

        <div className="inline-flex items-center gap-1 px-1 py-1 rounded-full border border-white/10 bg-night-900 self-start">
          {(['all', 'open', 'done'] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-[10px] tracking-[0.14em] uppercase font-mono transition cursor-pointer whitespace-nowrap ${
                filter === f ? 'bg-blue-700 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-night-900 p-4 md:p-5">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-[10px] tracking-[0.18em] uppercase text-slate-400 font-mono">Progress today</p>
          <p className="text-[11px] text-slate-300 font-mono tabular-nums">
            {done.length} / {demoTasks.length} complete
          </p>
        </div>
        <div className="mt-3 h-1.5 rounded-full bg-night-800 overflow-hidden">
          <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-night-900 overflow-hidden">
        <ul>
          {rows.map((t) => {
            const isDone = done.includes(t.id);
            const overdue = t.due.includes('Overdue');
            return (
              <li
                key={t.id}
                className="flex items-start gap-3 px-4 md:px-5 py-3.5 border-b border-white/10 last:border-0 hover:bg-white/5 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(t.id)}
                  aria-pressed={isDone}
                  aria-label={`Mark "${t.title}" as ${isDone ? 'open' : 'done'}`}
                  className={`mt-0.5 w-4 h-4 rounded border shrink-0 flex items-center justify-center transition cursor-pointer ${
                    isDone ? 'bg-blue-700 border-blue-500' : 'bg-night-900 border-white/20 hover:border-blue-400'
                  }`}
                >
                  {isDone && (
                    <i className="ri-check-line w-3 h-3 flex items-center justify-center text-[10px] text-white"></i>
                  )}
                </button>
                <div className="min-w-0 flex-1">
                  <p className={`text-[12px] leading-snug ${isDone ? 'text-slate-400 line-through' : 'text-white'}`}>
                    {t.title}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    {t.company} · {t.id}
                  </p>
                </div>
                <span
                  className={`shrink-0 text-[9px] tracking-[0.1em] uppercase font-mono rounded-full px-2 py-0.5 border whitespace-nowrap ${
                    overdue ? 'border-rose-400/30 bg-rose-400/10 text-rose-200' : 'border-white/10 bg-night-800 text-slate-400'
                  }`}
                >
                  {t.due}
                </span>
              </li>
            );
          })}
        </ul>

        {rows.length === 0 && (
          <p className="px-5 py-10 text-center text-[12px] text-slate-400">Nothing in this list right now.</p>
        )}
      </div>
    </div>
  );
}