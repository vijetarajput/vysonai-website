import { Link } from 'react-router-dom';

type Props = {
  eyebrow?: string;
  title: string;
  text: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
};

export default function CtaBand({
  eyebrow = 'Next step',
  title,
  text,
  primaryLabel = 'Book a Free Discovery Call',
  primaryTo = '/contact',
  secondaryLabel = 'See all solutions',
  secondaryTo = '/solutions',
}: Props) {
  return (
    <section className="relative w-full bg-slate-950 py-16 md:py-20 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-blue-600/20 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-20 left-0 w-[320px] h-[320px] rounded-full bg-blue-400/10 blur-3xl"></div>

      <div className="relative px-4 md:px-16 lg:px-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          <div data-reveal className="lg:col-span-8">
            <p className="text-[10px] tracking-[0.3em] uppercase text-blue-300 font-mono mb-5">
              <span className="inline-block w-6 h-px bg-blue-300/70 align-middle mr-3"></span>
              {eyebrow}
            </p>
            <h2
              className="text-[1.8rem] md:text-[2.2rem] lg:text-[2.5rem] leading-[1.14] font-bold text-white tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              {title}
            </h2>
            <p className="mt-4 text-[14px] leading-[1.8] text-white/60 max-w-[560px]">{text}</p>
          </div>

          <div data-reveal className="lg:col-span-4 flex flex-col gap-3 lg:items-start">
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:items-start">
              <Link
                to={primaryTo}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-white text-slate-950 text-[13.5px] font-medium hover:bg-blue-100 transition cursor-pointer whitespace-nowrap"
              >
                {primaryLabel}
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
              </Link>
              <Link
                to={secondaryTo}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-white/20 text-white text-[13.5px] hover:bg-white/10 transition cursor-pointer whitespace-nowrap"
              >
                {secondaryLabel}
              </Link>
            </div>
            <p className="text-[11.5px] leading-[1.7] text-white/60 max-w-[270px]">
              30 minutes. We find where AI can save your time and win you more customers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}