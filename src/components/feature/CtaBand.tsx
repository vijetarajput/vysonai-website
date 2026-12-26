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
    <section className="relative w-full bg-night-950 px-4 md:px-16 lg:px-28 py-16 md:py-20 overflow-hidden">
      <div className="bg-sky-waves rounded-[28px] md:rounded-[36px] px-5 py-12 md:px-12 md:py-16 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          <div data-reveal className="lg:col-span-8">
            <p className="text-[10px] tracking-[0.3em] uppercase text-blue-700 font-mono mb-5">
              <span className="inline-block w-6 h-px bg-blue-700/70 align-middle mr-3"></span>
              {eyebrow}
            </p>
            <h2
              className="text-[1.8rem] md:text-[2.2rem] lg:text-[2.5rem] leading-[1.14] font-bold text-slate-950 tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              {title}
            </h2>
            <p className="mt-4 text-[14px] leading-[1.8] text-slate-700 max-w-[560px]">{text}</p>
          </div>

          <div data-reveal className="lg:col-span-4 flex flex-col gap-3 lg:items-start">
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:items-start">
              <Link
                to={primaryTo}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-blue-700 text-white text-[13.5px] font-medium hover:bg-slate-950 transition cursor-pointer whitespace-nowrap"
              >
                {primaryLabel}
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
              </Link>
              <Link
                to={secondaryTo}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-slate-900/30 text-slate-950 text-[13.5px] hover:bg-white/60 transition cursor-pointer whitespace-nowrap"
              >
                {secondaryLabel}
              </Link>
            </div>
            <p className="text-[11.5px] leading-[1.7] text-slate-700 max-w-[270px]">
              60 minutes. We find where AI can save your time and win you more customers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}