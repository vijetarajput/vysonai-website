import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type StatChip = { value: string; label: string };

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  image?: string;
  imageAlt?: string;
  /** 'circle' is for a square image with a round portrait in the middle: only the round part shows. */
  imageFit?: 'cover' | 'circle';
  badgeAvatar?: string;
  badgeIcon?: string;
  badgeLabel?: string;
  badgeMeta?: string;
  photoBadge?: string;
  badgeTo?: string;
  imageCaption?: { name: string; meta: string };
  showEyebrow?: boolean;
  chips?: StatChip[];
  watermark?: string;
  crumb?: string;
};

const defaultImage =
  '/images/hero-default.webp';

export default function PageHero({
  eyebrow,
  title,
  intro,
  image = defaultImage,
  imageAlt = 'Small business owner at work',
  imageFit = 'cover',
  badgeAvatar,
  badgeIcon = 'ri-pulse-line',
  badgeLabel = 'Always on',
  badgeMeta = 'live · 24/7',
  photoBadge,
  badgeTo,
  imageCaption,
  showEyebrow = true,
  chips = [],
  watermark,
  crumb = 'VYSON-AI',
}: Props) {
  return (
    <section className="relative w-full bg-night-950 pt-28 md:pt-32 lg:pt-28 pb-16 lg:pb-14 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -right-24 w-[620px] h-[620px] rounded-full bg-blue-600/20 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full bg-blue-500/10 blur-3xl"></div>
      <div className="absolute inset-0 bg-grid-fine opacity-60 mask-radial-fade pointer-events-none"></div>

      <div className="hidden lg:flex absolute top-40 right-6 flex-col gap-3 items-end pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className={`block h-px ${i % 3 === 0 ? 'w-5 bg-blue-400/40' : 'w-2 bg-slate-600'}`}
          ></span>
        ))}
      </div>

      <span className="hidden md:block absolute top-24 left-[46%] w-1.5 h-1.5 rounded-full bg-blue-400/50 animate-float-soft pointer-events-none"></span>
      <span className="hidden lg:block absolute bottom-24 left-[46%] w-1 h-1 rounded-full bg-blue-400/60 pointer-events-none"></span>

      {watermark && (
        <span
          className="hidden lg:block absolute top-[14%] right-[2%] text-[280px] leading-none font-light text-blue-300/[0.04] pointer-events-none select-none"
          style={{ fontFamily: '"Cormorant Garamond", serif' }}
        >
          {watermark}
        </span>
      )}

      <div className="relative px-6 md:px-16 lg:px-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <div data-reveal className="flex items-center gap-3 mb-8 lg:mb-10">
              <span className="block h-px w-12 bg-blue-400/70"></span>
              <span className="text-[10px] tracking-[0.35em] uppercase text-blue-300 font-mono">
                {crumb} / {eyebrow}
              </span>
              <span className="block h-px flex-1 max-w-[160px] bg-white/10"></span>
            </div>

            <div data-reveal style={{ ['--reveal-delay' as never]: '60ms' }}>
              {showEyebrow && (
                <p className="text-[11px] tracking-[0.3em] uppercase text-blue-300 font-mono mb-6">
                  <span className="inline-block w-6 h-px bg-blue-400/70 align-middle mr-3"></span>
                  {eyebrow}
                </p>
              )}
              <h1
                className="text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[3.75rem] leading-[1.05] font-bold text-white tracking-tight mb-7 [text-wrap:balance]"
                style={{ fontFamily: '"Cormorant Garamond", "Times New Roman", serif' }}
              >
                {title}
              </h1>
              <p className="text-[15px] md:text-[16px] leading-[1.8] text-slate-300 max-w-[600px]">{intro}</p>
            </div>

            {chips.length > 0 && (
              <div data-reveal-stagger className="mt-10 flex flex-wrap gap-3">
                {chips.map((c) => (
                  <div
                    key={c.label}
                    className="stagger-child inline-flex items-center gap-3 px-4 py-2.5 rounded-full border border-blue-400/25 bg-night-900"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                    <span
                      className="text-[15px] text-white font-light"
                      style={{ fontFamily: '"Cormorant Garamond", serif' }}
                    >
                      {c.value}
                    </span>
                    <span className="text-[10px] tracking-[0.25em] uppercase text-slate-400 font-mono">
                      {c.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 relative lg:pt-6">
            <div
              data-reveal="scale"
              // On wide screens the photo is sized from the window height, so the whole hero fits in one view
              className={`relative w-full max-w-[440px] mx-auto lg:mr-0 ${
                imageCaption
                  ? 'lg:max-w-[clamp(280px,calc(100vh-346px),440px)]'
                  : 'lg:max-w-[clamp(280px,calc(80vh-176px),440px)]'
              }`}
              style={{ ['--reveal-delay' as never]: '200ms' }}
            >
              <div className="relative">
                {imageFit === 'cover' && (
                  <>
                    <div className="absolute -top-6 -left-6 w-[78%] h-[58%] rounded-[24px] bg-blue-500/10 border border-blue-400/25 hidden md:block"></div>
                    <div className="absolute -bottom-6 -right-6 w-[42%] h-[28%] rounded-[20px] bg-blue-700 hidden md:block"></div>
                  </>
                )}

                <div
                  className={`relative w-full overflow-hidden img-zoom ${
                    imageFit === 'circle'
                      ? 'aspect-square rounded-full bg-white ring-2 ring-blue-400/50 ring-offset-[10px] ring-offset-night-950'
                      : 'aspect-[4/5] rounded-[28px] bg-night-800'
                  }`}
                >
                  <img
                    src={image}
                    alt={imageAlt}
                    title={imageAlt}
                    width={1100}
                    height={imageFit === 'circle' ? 1100 : 1300}
                    fetchPriority="high"
                    decoding="async"
                    className={
                      imageFit === 'circle'
                        ? 'absolute -left-[20%] -top-[20.2%] w-[140%] h-[140%] max-w-none object-cover'
                        : 'w-full h-full object-cover object-top'
                    }
                  />
                  {imageFit === 'cover' && (
                    <>
                      <span className="absolute top-4 left-4 w-7 h-7 border-t-2 border-l-2 border-white/80 rounded-tl-md"></span>
                      <span className="absolute top-4 right-4 w-7 h-7 border-t-2 border-r-2 border-white/80 rounded-tr-md"></span>
                      <span className="absolute bottom-4 left-4 w-7 h-7 border-b-2 border-l-2 border-white/80 rounded-bl-md"></span>
                      <span className="absolute bottom-4 right-4 w-7 h-7 border-b-2 border-r-2 border-white/80 rounded-br-md"></span>
                    </>
                  )}
                </div>

                <span
                  className={`absolute left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${
                    imageFit === 'circle'
                      ? '-top-4 bg-night-900 border border-blue-400/40'
                      : 'top-5 bg-night-950/75 backdrop-blur-sm'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-[10px] tracking-[0.12em] uppercase text-white font-mono whitespace-nowrap">
                    {photoBadge ?? badgeMeta}
                  </span>
                </span>

                {badgeTo ? (
                  <Link
                    to={badgeTo}
                    className={`absolute ${imageCaption ? '-bottom-10' : '-bottom-7'} -left-3 md:-left-8 bg-night-900 rounded-2xl border border-blue-400/25 p-4 pr-6 flex items-center gap-3 max-w-[240px] cursor-pointer transition-colors hover:border-blue-400/60`}
                  >
                    {badgeAvatar ? (
                      <img
                        src={badgeAvatar}
                        alt={badgeLabel}
                        width={44}
                        height={44}
                        decoding="async"
                        className="w-11 h-11 rounded-full object-cover object-top shrink-0 border border-blue-400/25"
                      />
                    ) : (
                      <span className="w-11 h-11 rounded-full bg-blue-700 flex items-center justify-center shrink-0">
                        <i className={`${badgeIcon} w-5 h-5 flex items-center justify-center text-white text-[18px]`}></i>
                      </span>
                    )}
                    <div>
                      <p
                        className="text-[15px] text-white leading-tight font-semibold"
                        style={{ fontFamily: '"Cormorant Garamond", serif' }}
                      >
                        {badgeLabel}
                      </p>
                      <p className="text-[10px] tracking-[0.25em] uppercase text-slate-400 font-mono mt-1">
                        {badgeMeta}
                      </p>
                    </div>
                  </Link>
                ) : (
                  <div className={`absolute ${imageCaption ? '-bottom-10' : '-bottom-7'} -left-3 md:-left-8 bg-night-900 rounded-2xl border border-blue-400/25 p-4 pr-6 flex items-center gap-3 max-w-[240px]`}>
                    {badgeAvatar ? (
                      <img
                        src={badgeAvatar}
                        alt={badgeLabel}
                        width={44}
                        height={44}
                        decoding="async"
                        className="w-11 h-11 rounded-full object-cover object-top shrink-0 border border-blue-400/25"
                      />
                    ) : (
                      <span className="w-11 h-11 rounded-full bg-blue-700 flex items-center justify-center shrink-0">
                        <i className={`${badgeIcon} w-5 h-5 flex items-center justify-center text-white text-[18px]`}></i>
                      </span>
                    )}
                    <div>
                      <p
                        className="text-[15px] text-white leading-tight font-semibold"
                        style={{ fontFamily: '"Cormorant Garamond", serif' }}
                      >
                        {badgeLabel}
                      </p>
                      <p className="text-[10px] tracking-[0.25em] uppercase text-slate-400 font-mono mt-1">
                        {badgeMeta}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {imageCaption && (
                <div className="mt-14 text-center">
                  <p
                    className="text-[15px] text-white leading-tight font-semibold"
                    style={{ fontFamily: '"Cormorant Garamond", serif' }}
                  >
                    {imageCaption.name}
                  </p>
                  <p className="text-[10px] tracking-[0.25em] uppercase text-slate-400 font-mono mt-1.5">
                    {imageCaption.meta}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}