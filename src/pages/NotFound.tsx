import { Link, useLocation } from 'react-router-dom';

export default function NotFound() {
  const location = useLocation();

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-night-950 px-6 text-center">
      <div className="absolute inset-0 bg-grid-fine opacity-50 mask-radial-fade pointer-events-none"></div>
      <span
        className="absolute text-[9rem] md:text-[16rem] leading-none font-light text-night-800 select-none pointer-events-none"
        style={{ fontFamily: '"Cormorant Garamond", serif' }}
      >
        404
      </span>

      <div className="relative z-10 max-w-md">
        <p className="text-[10px] tracking-[0.3em] uppercase text-blue-300 font-mono mb-5">Page not found</p>
        <h1
          className="text-[28px] md:text-[34px] leading-tight font-bold text-white tracking-tight"
          style={{ fontFamily: '"Cormorant Garamond", serif' }}
        >
          This page is not one of ours.
        </h1>
        <p className="mt-3 text-[13px] text-slate-400 font-mono break-all">{location.pathname}</p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-700 px-5 py-3 text-[13.5px] font-medium text-white hover:bg-blue-500 transition cursor-pointer whitespace-nowrap"
          >
            Back to home
            <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
          </Link>
          <Link
            to="/solutions"
            className="inline-flex items-center justify-center rounded-md border border-white/10 px-5 py-3 text-[13.5px] text-slate-200 hover:border-blue-400/60 hover:text-blue-300 transition cursor-pointer whitespace-nowrap"
          >
            See our solutions
          </Link>
        </div>
      </div>
    </main>
  );
}