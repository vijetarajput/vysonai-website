import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import useReveal from '@/hooks/useReveal';
import { contact, projects } from '@/mocks/site';
import InquiryForm from './components/InquiryForm';

const STEPS = [
  { n: '01', h: 'You write', p: 'Share the address, the scope and roughly what you have in mind. Two minutes is enough.' },
  { n: '02', h: 'We reply', p: 'Within two working days you receive a note from a designer with initial thoughts and a few questions.' },
  { n: '03', h: 'We meet', p: 'A site visit at your convenience — we measure, photograph and listen before anything is drawn.' },
  { n: '04', h: 'We propose', p: 'A written scope, timeline and fee, so you know exactly what the project involves before you commit.' },
];

export default function InquiryPage() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <div className="min-w-0 bg-background-50">
      <Navbar />
      <main ref={ref} className="pt-16 md:pt-20">
        <section className="px-4 md:px-12 pt-16 md:pt-24 pb-20 md:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="mono text-accent-700" data-fade>New Inquiry</p>
              <h1 className="t-h2 mt-6" data-fade>
                <span className="block">Start a</span>
                <span className="block text-right md:text-left md:pl-[18%]">Project</span>
              </h1>
              <p className="t-body mt-8 max-w-[460px] text-foreground-800" data-fade>
                Tell us a little about the space and how you would like to live in it. If it feels like a fit, we will arrange a visit —
                there is no charge and no obligation in a first conversation.
              </p>

              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-foreground-950/10 pt-10" data-fade>
                <div>
                  <p className="mono text-foreground-500 mb-2">Studio</p>
                  <address className="t-body not-italic text-foreground-900">
                    {contact.address[0]}<br />
                    {contact.address[1]}
                  </address>
                </div>
                <div>
                  <p className="mono text-foreground-500 mb-2">Reach us</p>
                  <a href={contact.phoneHref} className="t-body block link-line w-fit text-foreground-900 cursor-pointer">{contact.phone}</a>
                  <a href={`mailto:${contact.email}`} className="t-body block link-line w-fit mt-2 text-foreground-900 cursor-pointer break-all">{contact.email}</a>
                  <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="mono block link-line w-fit mt-4 text-foreground-700">Instagram</a>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 mono text-foreground-600" data-fade>
                <span className="inline-flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-accent-500" />Accepting projects for {new Date().getFullYear() + 1}</span>
                <span className="hidden sm:inline text-foreground-300">/</span>
                <span>Ahmedabad &amp; across Gujarat</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="mb-6 flex flex-col gap-2 border-b border-foreground-950/10 pb-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <p className="mono text-foreground-500">Prefer email?</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="t-body link-line w-fit max-w-full break-all text-foreground-900 cursor-pointer"
                >
                  {contact.email}
                </a>
              </div>
              <InquiryForm />
            </div>
          </div>
        </section>

        <section className="bg-foreground-950 text-background-50 px-4 md:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="mono text-background-50/50">How it works</p>
              <h2 className="t-h3 mt-5">
                <span className="block">From first note</span>
                <span className="block">to first drawing</span>
              </h2>
              <p className="t-body mt-6 max-w-[320px] text-background-50/70">
                A simple, unhurried process — the same one we have used for {projects.length * 20}+ homes.
              </p>
            </div>
            <ol className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
              {STEPS.map((s) => (
                <li key={s.n} className="border-t border-background-50/20 pt-5" data-fade>
                  <span className="mono text-background-50/50 tabular-nums">{s.n}</span>
                  <h3 className="t-h3 mt-3 text-background-50">{s.h}</h3>
                  <p className="t-body mt-3 text-background-50/75">{s.p}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-4 md:px-12 py-16 md:py-20 border-b border-foreground-950/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="t-h3 max-w-[560px]">
              <span className="block">Prefer to see the work</span>
              <span className="block text-foreground-500">before you write?</span>
            </p>
            <Link to="/projects" className="mono u-line whitespace-nowrap cursor-pointer w-fit">Browse selected projects</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}