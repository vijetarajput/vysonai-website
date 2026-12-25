import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import PageHero from '@/components/feature/PageHero';
import CtaBand from '@/components/feature/CtaBand';
import SolutionRows from './components/SolutionRows';
import usePageSeo from '@/hooks/usePageSeo';
import { pageSeo } from '@/lib/pageSeo';

export default function SolutionsPage() {
  usePageSeo(pageSeo.solutions);

  return (
    <main className="min-h-screen bg-night-950">
      <Navbar />
      <PageHero
        eyebrow="Solutions"
        crumb="VYSON AI"
        title={
          <>
            AI, automation and digital
            <br className="hidden md:block" /> systems that work together.
          </>
        }
        intro="VYSON AI works with businesses in Ahmedabad and across India on three layers: your digital presence, the systems that run the business, and the repetitive work that can be automated. Start with one layer — or connect all three."
        image="/images/hero-solutions.webp"
        imageAlt="Three connected layers of AI, CRM and website solutions for small businesses"
        badgeIcon="ri-stack-line"
        badgeLabel="Three layers"
        badgeMeta="ai · crm · websites"
        chips={[
          { value: 'Websites', label: 'layer one' },
          { value: 'CRM & ERP', label: 'layer two' },
          { value: 'Automation', label: 'layer three' },
        ]}
        watermark="S"
      />
      <SolutionRows />
      <CtaBand
        eyebrow="Not sure where to start"
        title="The free 30-minute Solution Discovery Call answers that question."
        text="Thirty minutes, no cost, no commitment. We look at how your business runs today and tell you which of the three areas is worth attention first."
        primaryLabel="Book a Free Discovery Call"
        secondaryLabel="Talk to us"
        secondaryTo="/contact"
      />
      <Footer />
    </main>
  );
}