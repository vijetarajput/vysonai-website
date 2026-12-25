import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import PageHero from '@/components/feature/PageHero';
import CrmCapabilities from './components/CrmCapabilities';
import DemoInvite from '@/pages/solutions/components/DemoInvite';
import usePageSeo from '@/hooks/usePageSeo';
import { pageSeo } from '@/lib/pageSeo';

export default function CrmPage() {
  usePageSeo(pageSeo.crm);

  return (
    <main className="min-h-screen bg-night-950">
      <Navbar />
      <PageHero
        eyebrow="CRM & ERP"
        crumb="Solutions"
        title={
          <>
            Every enquiry, customer and
            <br className="hidden md:block" /> job in one clear place.
          </>
        }
        intro="Smart business management systems to organise enquiries, customers, sales, operations and business information — so decisions are based on what is in the system, not on who you happen to ask."
        image="/images/hero-crm.webp"
        imageAlt="Modern CRM dashboard displayed on a laptop in a professional office environment"
        badgeIcon="ri-dashboard-3-line"
        badgeLabel="One system"
        badgeMeta="enquiries · sales · ops"
        chips={[
          { value: '6 to 10', label: 'weeks typical' },
          { value: 'Clear', label: 'written scope' },
          { value: 'Training', label: 'included' },
        ]}
        watermark="C"
      />
      <CrmCapabilities />
      <DemoInvite
        variant="crm"
        eyebrow="CRM & ERP Solutions"
        title={
          <>
            See It Working
            <br className="hidden md:block" /> Before You Decide.
          </>
        }
        paragraphs={[
          'Open the live demos to see how a business can manage its customers, leads, sales, stock and reports in one system.',
          'Then tell us how your business works, and we’ll explore the right solution for you.',
        ]}
      />
      <Footer />
    </main>
  );
}