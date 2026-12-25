import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import LegalHero from '@/components/feature/LegalHero';
import { LegalBody, LegalToc } from '@/components/feature/LegalContent';
import usePageSeo from '@/hooks/usePageSeo';
import { CONTACT_EMAIL, LAST_UPDATED, policySections } from './content';

export default function PrivacyPolicyPage() {
  usePageSeo({
    title: 'Privacy Policy | VYSON-AI',
    description:
      'How VYSON-AI collects, uses and protects the information you share through our website, contact form, Solution Discovery Call form and chat widget. Plain English privacy policy.',
    canonical: 'https://www.vysonai.com/privacy-policy',
  });

  return (
    <main className="min-h-screen bg-night-950">
      <Navbar />

      <LegalHero
        crumb="VYSON-AI / Legal"
        title="Privacy Policy"
        lastUpdated={LAST_UPDATED}
        intro="This page explains, in simple terms, what information VYSON-AI collects when you use this website or contact us, why we collect it, who we share it with, and the choices you have. We only ask for what we need to reply to you and to do the work you hire us for."
      />

      <section className="relative w-full pb-16 md:pb-24">
        <div className="relative px-4 md:px-16 lg:px-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-start">
            <div className="lg:col-span-4 w-full min-w-0">
              <LegalToc sections={policySections} contactEmail={CONTACT_EMAIL} />
            </div>

            <div className="lg:col-span-8 w-full min-w-0">
              <LegalBody sections={policySections} />

              <div className="mt-4 rounded-[20px] border border-white/10 bg-night-800/60 p-6 md:p-8">
                <p className="text-[10px] tracking-[0.28em] uppercase text-blue-300 font-mono mb-3">
                  Still have a question?
                </p>
                <p className="text-[14px] leading-[1.85] text-slate-300 max-w-[540px]">
                  Email{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-300 hover:underline break-all">
                    {CONTACT_EMAIL}
                  </a>{' '}
                  and a real person will reply. You can also read the rules for using this website in our{' '}
                  <Link
                    to="/terms"
                    className="text-blue-300 underline decoration-blue-300/40 underline-offset-2 hover:decoration-blue-300 transition-colors cursor-pointer"
                  >
                    Terms of Use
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
                    to="/terms"
                    className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-night-900 px-4 py-2.5 text-[12.5px] text-slate-200 hover:border-blue-400/60 hover:text-blue-300 transition cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-file-text-line w-4 h-4 flex items-center justify-center"></i>
                    Terms of Use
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