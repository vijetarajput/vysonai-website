import type { webProjects } from '@/mocks/vyson';

/** Browser frame with a live preview of the real site. */
export default function SitePreview({ project }: { project: (typeof webProjects)[number] }) {
  return (
    <div className="rounded-[12px] overflow-hidden border border-white/10 bg-night-900">
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 bg-night-900">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
        <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
        <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
        <span className="ml-2 flex-1 min-w-0 flex items-center gap-1.5 h-5 rounded-sm bg-night-800 px-2">
          <i className="ri-lock-2-line w-3 h-3 flex items-center justify-center text-[10px] text-slate-400 shrink-0"></i>
          <span className="truncate text-[10px] tracking-tight text-slate-400 font-mono">{project.domain}</span>
        </span>
      </div>

      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open the ${project.title} live demo in a new tab`}
          className="relative block w-full aspect-[16/10] overflow-hidden bg-night-800 cursor-pointer"
        >
          <iframe
            src={project.url}
            title={`${project.title} — live preview`}
            loading="lazy"
            tabIndex={-1}
            aria-hidden="true"
            className="absolute top-0 left-0 w-[400%] h-[400%] border-0 pointer-events-none origin-top-left"
            style={{ transform: 'scale(0.25)' }}
          ></iframe>

          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-night-950/80 px-2.5 py-1 text-[9px] tracking-[0.18em] uppercase text-white font-mono backdrop-blur-sm pointer-events-none">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Live
          </span>
        </a>
      ) : (
        <div className="w-full aspect-[16/10] bg-night-800" aria-hidden="true"></div>
      )}
    </div>
  );
}
