import { useEffect, useRef } from 'react';
import { useLocation, useNavigate, type NavigateFunction } from 'react-router-dom';

const OUT_MS = 280;
const IN_MS = 520;
const EASE_OUT = 'cubic-bezier(0.4, 0, 1, 1)';
const EASE_IN = 'cubic-bezier(0.22, 0.61, 0.36, 1)';

let pending = false;
let currentAnim: Animation | null = null;

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function targetPathOf(to: unknown): string | null {
  if (typeof to === 'string') return to.split(/[?#]/)[0] || '/';
  if (to && typeof to === 'object' && 'pathname' in to) return String((to as { pathname?: string }).pathname || '/');
  return null;
}

/** Fade the page out, then run the real navigation. Works for every navigation source. */
function runWithFade(raw: NavigateFunction, to: unknown, opts?: unknown) {
  const call = () => (raw as unknown as (a: unknown, b?: unknown) => void)(to, opts);
  const root = document.getElementById('root');
  const path = targetPathOf(to);
  const base = `/${__BASE_PATH__.split('/').filter(Boolean).join('/')}`.replace(/\/$/, '');
  const currentPath = window.location.pathname.slice(base.length) || '/';
  if (typeof to === 'number' || path === null || reduced() || !root || typeof root.animate !== 'function'
    || path === currentPath || (!path.startsWith('/'))) {
    call();
    return;
  }
  if (pending) return;
  pending = true;
  if (path === '/') document.documentElement.classList.add('route-dark');
  currentAnim?.cancel();
  const from = Number(getComputedStyle(root).opacity) || 1;
  const out = root.animate([{ opacity: from }, { opacity: 0 }], { duration: OUT_MS, easing: EASE_OUT, fill: 'forwards' });
  currentAnim = out;
  out.onfinish = call;
  window.setTimeout(() => { if (pending && out.playState !== 'finished') call(); }, OUT_MS + 400);
}

/** Wrap any navigate function so it fades first. */
function wrap(raw: NavigateFunction): NavigateFunction {
  if ((raw as unknown as { __pt?: boolean }).__pt) return raw;
  const fn = ((to: unknown, opts?: unknown) => runWithFade(raw, to, opts)) as unknown as NavigateFunction;
  (fn as unknown as { __pt?: boolean }).__pt = true;
  return fn;
}

/** Wait until first-screen media is decoded so the fade-in isn't fighting heavy work. */
function waitForFirstScreen(root: HTMLElement, maxMs: number) {
  const vh = window.innerHeight;
  const inView = (el: Element) => {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < vh && r.width > 0;
  };
  const jobs: Promise<unknown>[] = [];
  root.querySelectorAll('img').forEach((img) => {
    if (inView(img) && typeof img.decode === 'function') jobs.push(img.decode().catch(() => undefined));
  });
  root.querySelectorAll('video').forEach((v) => {
    if (!inView(v) || v.readyState >= 2) return;
    jobs.push(new Promise((res) => {
      v.addEventListener('loadeddata', res, { once: true });
      v.addEventListener('error', res, { once: true });
    }));
  });
  const idle = new Promise((res) => {
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) ric(() => res(null), { timeout: 300 }); else window.setTimeout(res, 50);
  });
  return Promise.race([
    Promise.all([...jobs, idle]),
    new Promise((res) => { window.setTimeout(res, maxMs); }),
  ]);
}

let installed = false;
function installNavigateHook() {
  if (installed) return;
  installed = true;
  // The editor preview navigates through window.REACT_APP_NAVIGATE; wrap it whenever it is (re)assigned.
  let stored = (window as unknown as { REACT_APP_NAVIGATE?: NavigateFunction }).REACT_APP_NAVIGATE;
  if (stored) stored = wrap(stored);
  try {
    Object.defineProperty(window, 'REACT_APP_NAVIGATE', {
      configurable: true,
      get: () => stored,
      set: (v: NavigateFunction) => { stored = typeof v === 'function' ? wrap(v) : v; },
    });
  } catch {
    /* ignore */
  }
}

export default function PageTransition() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const first = useRef(true);

  installNavigateHook();

  useEffect(() => {
    const base = `/${__BASE_PATH__.split('/').filter(Boolean).join('/')}`.replace(/\/$/, '');
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest('a');
      if (!a || a.target === '_blank' || a.hasAttribute('download') || !a.getAttribute('href')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (base && !url.pathname.startsWith(base)) return;
      if (url.pathname === window.location.pathname) return;
      e.preventDefault();
      e.stopPropagation();
      runWithFade(navigate, (url.pathname.slice(base.length) || '/') + url.search + url.hash);
    };
    // window-level capture runs before document-level listeners (including the editor's).
    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, [navigate]);

  useEffect(() => {
    if (first.current) { first.current = false; return undefined; }
    const root = document.getElementById('root');
    if (!root || typeof root.animate !== 'function') { pending = false; return undefined; }
    // Navigation not started by us (back/forward etc.): hide instantly, then fade in.
    if (!pending) {
      currentAnim?.cancel();
      currentAnim = root.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: 'forwards' });
    }
    if (pathname !== '/') document.documentElement.classList.remove('route-dark');
    window.scrollTo(0, 0);
    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;
    waitForFirstScreen(root, 900).then(() => {
      if (cancelled) return;
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          currentAnim?.cancel();
          const inAnim = root.animate([{ opacity: 0 }, { opacity: 1 }], { duration: IN_MS, easing: EASE_IN, fill: 'forwards' });
          currentAnim = inAnim;
          inAnim.onfinish = () => {
            inAnim.cancel();
            document.documentElement.classList.remove('route-dark');
          };
          pending = false;
        });
      });
    });
    return () => { cancelled = true; cancelAnimationFrame(raf1); cancelAnimationFrame(raf2); };
  }, [pathname]);

  return null;
}