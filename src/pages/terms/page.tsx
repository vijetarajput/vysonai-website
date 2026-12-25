import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import LegalHero from '@/components/feature/LegalHero';
import { LegalBody, LegalToc } from '@/components/feature/LegalContent';
import usePageSeo from '@/hooks/usePageSeo';
import { CONTACT_EMAIL, LAST_UPDATED, termsSections } from './content';

export default function TermsPage() {
  usePageSeo({
    title: 'Terms of Use | VYSON-AI',
    description:
      'The terms for using the VYSON-AI website and services — our free Solution Discovery Call, estimates, AI and automation disclaimers, intellectual property and liability, in plain English.',
    canonical: 'https://www.vysonai.com/terms',
  });

  return (
    <main className="min-h-screen bg-night-950">
      <Navbar />

      <LegalHero
        crumb="VYSON-AI / Legal"
        title="Terms of Use"
        lastUpdated={LAST_UPDATED}
        intro="These terms explain how you can use this website and how we work with clients — from the free Solution Discovery Call to the delivery of a project. They are written to be read, not to be skipped."
      />

      <section className="relative w-full pb-16 md:pb-24">
        <div className="relative px-4 md:px-16 lg:px-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-start">
            <div className="lg:col-span-4 w-full min-w-0">
              <LegalToc sections={termsSections} contactEmail={CONTACT_EMAIL} />
            </div>

            <div className="lg:col-span-8 w-full min-w-0">
              <LegalBody sections={termsSections} />

              <div className="mt-4 rounded-[20px] border border-white/10 bg-night-800/60 p-6 md:p-8">
                <p className="text-[10px] tracking-[0.28em] uppercase text-blue-300 font-mono mb-3">
                  Before you start
                </p>
                <p className="text-[14px] leading-[1.85] text-slate-300 max-w-[540px]">
                  Email{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-300 hover:underline break-all">
                    {CONTACT_EMAIL}
                  </a>{' '}
                  with any question about these terms, or read how we handle your details in our{' '}
                  <Link
                    to="/privacy-policy"
                    className="text-blue-300 underline decoration-blue-300/40 underline-offset-2 hover:decoration-blue-300 transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-4 py-2.5 text-[12.5px] text-white hover:bg-blue-500 transition cursor-pointer whitespace-nowrap"
                  >
                    Book a Free Discovery Call
                    <i className="ri-arrow-right-up-line w-4 h-4 flex items-center justify-center"></i>
                  </Link>
                  <Link
                    to="/privacy-policy"
                    className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-night-900 px-4 py-2.5 text-[12.5px] text-slate-200 hover:border-blue-400/60 hover:text-blue-300 transition cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-shield-check-line w-4 h-4 flex items-center justify-center"></i>
                    Privacy Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}