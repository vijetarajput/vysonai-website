import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import usePageSeo from '@/hooks/usePageSeo';
import useJsonLd from '@/hooks/useJsonLd';
import type { ServiceContent } from './content';
import ServiceDemo from './ServiceDemo';

const serif = { fontFamily: '"Cormorant Garamond", "Times New Roman", serif' };

export default function ServicePage({ content }: { content: ServiceContent }) {
  const { seo, channel, eyebrow, title, intro, scenarios, stages, faq, related } = content;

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

      <section className="relative w-full overflow-hidden bg-night-950 pt-28 pb-16 md:pt-32 md:pb-20 lg:pt-28">
        <div className="pointer-events-none absolute -top-24 -right-24 h-[620px] w-[620px] rounded-full bg-blue-600/20 blur-3xl"></div>
        <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-60 mask-radial-fade"></div>

        <div className="relative grid grid-cols-1 items-center gap-12 px-6 md:px-16 lg:grid-cols-12 lg:gap-10 lg:px-28">
          <div data-reveal className="lg:col-span-5">
            <p className="mb-6 text-[11px] tracking-[0.3em] uppercase text-blue-300 font-mono">
              <span className="mr-3 inline-block h-px w-6 bg-blue-400/70 align-middle"></span>
              {eyebrow}
            </p>
            <h1 className="text-4xl md:text-5xl xl:text-[3.5rem] leading-[1.05] font-bold text-white tracking-tight" style={serif}>
              {title[0]}
              <br className="hidden md:block" /> {title[1]}
            </h1>
            <p className="mt-6 max-w-[440px] text-[15px] leading-[1.8] text-slate-300">{intro}</p>
            <Link
              to="/contact"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-md bg-blue-700 px-6 py-3.5 text-[13.5px] font-medium text-white transition hover:bg-blue-500 cursor-pointer whitespace-nowrap sm:inline-flex sm:w-auto"
            >
              Get a demo for my business
              <i className="ri-arrow-right-line flex h-4 w-4 items-center justify-center"></i>
            </Link>
            <p className="mt-5 flex items-start gap-2 text-[12.5px] leading-[1.6] text-slate-400">
              <i className="ri-map-pin-line mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center text-blue-400"></i>
              Based in Ahmedabad, working across India
            </p>
          </div>

          <div className="lg:col-span-7">
            <ServiceDemo channel={channel} scenarios={scenarios} stages={stages} />
          </div>
        </div>
      </section>

      <section className="relative w-full border-t border-white/10 bg-night-950 py-14 md:py-16">
        <div className="mx-auto max-w-[820px] px-6 md:px-16 lg:px-0">
          <h2 className="text-[1.8rem] md:text-[2.1rem] leading-[1.14] font-bold text-white tracking-tight" style={serif}>
            Quick answers
          </h2>
          <div className="mt-6 border-b border-white/10">
            {faq.map((item) => (
              <details key={item.question} className="group border-t border-white/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[14.5px] text-white [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <i className="ri-add-line flex h-5 w-5 shrink-0 items-center justify-center text-[18px] text-blue-300 transition-transform group-open:rotate-45"></i>
                </summary>
                <p className="max-w-[640px] pb-5 text-[14px] leading-[1.8] text-slate-300">{item.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
            {related.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-blue-300 underline decoration-blue-300/40 underline-offset-2 transition-colors hover:decoration-blue-300"
              >
                {link.label}
              </Link>
            ))}
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
