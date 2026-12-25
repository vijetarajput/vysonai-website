import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import PageHero from '@/components/feature/PageHero';
import CtaBand from '@/components/feature/CtaBand';
import usePageSeo from '@/hooks/usePageSeo';
import useJsonLd from '@/hooks/useJsonLd';
import type { ServiceContent } from './content';

const serif = { fontFamily: '"Cormorant Garamond", serif' };
const headingClass = 'text-[1.8rem] md:text-[2.1rem] lg:text-[2.4rem] leading-[1.14] font-bold text-white tracking-tight';

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-[11px] tracking-[0.3em] uppercase text-blue-300 font-mono mb-5">
      <span className="inline-block w-6 h-px bg-blue-300/70 align-middle mr-3"></span>
      {children}
    </p>
  );
}

export default function ServicePage({ content }: { content: ServiceContent }) {
  const { seo, work, uses, setup, faq, related, cta } = content;

  usePageSeo(seo);
  useJsonLd(
    'service-faq-jsonld',
    JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    }),
  );

  return (
    <main className="min-h-screen bg-night-950">
      <Navbar />
      <PageHero
        eyebrow={content.eyebrow}
        crumb="Automation"
        title={
          <>
            {content.title[0]}
            <br className="hidden md:block" /> {content.title[1]}
          </>
        }
        intro={content.intro}
        image="/images/hero-automation.webp"
        imageAlt={content.imageAlt}
        badgeIcon={content.badge.icon}
        badgeLabel={content.badge.label}
        badgeMeta={content.badge.meta}
        chips={content.chips}
        watermark={content.watermark}
      />

      <section className="relative w-full bg-night-950 py-16 md:py-20 lg:py-24 border-t border-white/10">
        <div className="relative px-4 md:px-16 lg:px-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div data-reveal className="lg:col-span-7">
            <Eyebrow>What it does</Eyebrow>
            <h2 className={headingClass} style={serif}>
              {work.heading}
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.85] text-slate-300 max-w-[520px]">{work.text}</p>
            <ul className="mt-6 space-y-3">
              {work.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-[13px] leading-[1.7] text-slate-300">
                  <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full border border-blue-400/25 flex items-center justify-center">
                    <i className="ri-check-line w-3 h-3 flex items-center justify-center text-[11px] text-blue-300"></i>
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="lg:col-span-5 w-full rounded-[22px] border border-white/10 bg-night-800/60 p-5 md:p-6">
            <p className="mb-5 text-[9px] tracking-[0.28em] uppercase text-slate-400 font-mono">How it runs</p>
            <ol>
              {work.flow.map((step, index) => {
                const last = index === work.flow.length - 1;
                return (
                  <li key={step} className="relative flex items-center gap-3 pb-5 last:pb-0">
                    {!last && (
                      <span aria-hidden="true" className="absolute left-[15px] top-8 bottom-0 w-px bg-blue-400/30"></span>
                    )}
                    <span
                      className={`relative w-8 h-8 shrink-0 rounded-full border flex items-center justify-center text-[10px] font-mono ${
                        last ? 'bg-blue-700 border-blue-500 text-white' : 'bg-night-900 border-blue-400/25 text-blue-300'
                      }`}
                    >
                      {index + 1}
                    </span>
                    <span className="text-[13px] leading-tight text-white">{step}</span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-5 flex items-center gap-2 rounded-lg border border-blue-400/25 bg-night-900 px-3 py-2.5 text-[11.5px] leading-snug text-slate-300">
              <i className="ri-user-shared-line w-3.5 h-3.5 shrink-0 flex items-center justify-center text-[14px] text-blue-300"></i>
              {work.flowNote}
            </p>
          </div>
        </div>
      </section>

      <section className="relative w-full bg-night-950 py-16 md:py-20 lg:py-24 border-t border-white/10">
        <div className="relative px-4 md:px-16 lg:px-28">
          <div data-reveal>
            <Eyebrow>Who it is for</Eyebrow>
            <h2 className={headingClass} style={serif}>
              {uses.heading}
            </h2>
            <p className="mt-4 text-[14px] leading-[1.85] text-slate-300 max-w-[520px]">{uses.text}</p>
          </div>
          <div data-reveal-stagger className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {uses.items.map((item) => (
              <div key={item.title} className="stagger-child rounded-[18px] border border-white/10 bg-white/[0.03] p-5 md:p-6">
                <span className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center">
                  <i className={`${item.icon} w-4 h-4 flex items-center justify-center text-[16px] text-blue-300`}></i>
                </span>
                <h3 className="mt-4 text-[18px] leading-tight font-semibold text-white tracking-tight" style={serif}>
                  {item.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-[1.75] text-slate-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative w-full bg-night-950 py-16 md:py-20 lg:py-24 border-t border-white/10">
        <div className="relative px-4 md:px-16 lg:px-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div data-reveal className="lg:col-span-4">
            <Eyebrow>Getting started</Eyebrow>
            <h2 className={headingClass} style={serif}>
              {setup.heading}
            </h2>
            <p className="mt-4 text-[14px] leading-[1.8] text-slate-300 max-w-[360px]">{setup.text}</p>
          </div>
          <div data-reveal-stagger className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {setup.steps.map((step, index) => (
              <div key={step.title} className="stagger-child rounded-[18px] border border-white/10 bg-night-900 p-5">
                <span className="text-[10px] tracking-[0.25em] uppercase text-slate-400 font-mono">{`0${index + 1}`}</span>
                <h3 className="mt-3 text-[18px] leading-tight font-semibold text-white tracking-tight" style={serif}>
                  {step.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-[1.7] text-slate-300">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative w-full bg-night-950 py-16 md:py-20 lg:py-24 border-t border-white/10">
        <div className="relative px-4 md:px-16 lg:px-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div data-reveal className="lg:col-span-4">
            <Eyebrow>Questions</Eyebrow>
            <h2 className={headingClass} style={serif}>
              What owners ask us first
            </h2>
            <ul className="mt-6 space-y-3 text-[13px] leading-[1.7]">
              {related.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-blue-300 underline decoration-blue-300/40 underline-offset-2 hover:decoration-blue-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <dl className="lg:col-span-8">
            {faq.map((item) => (
              <div key={item.question} data-reveal className="border-t border-white/10 py-6 first:border-t-0 first:pt-0">
                <dt className="text-[19px] leading-snug font-semibold text-white" style={serif}>
                  {item.question}
                </dt>
                <dd className="mt-2 text-[14px] leading-[1.85] text-slate-300">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand title={cta.title} text={cta.text} secondaryLabel={cta.secondaryLabel} secondaryTo={cta.secondaryTo} />
      <Footer />
    </main>
  );
}
