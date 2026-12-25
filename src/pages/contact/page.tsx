import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import PageHero from '@/components/feature/PageHero';
import ContactSplit from './components/ContactSplit';
import BeforeCall from './components/BeforeCall';
import usePageSeo from '@/hooks/usePageSeo';
import { pageSeo } from '@/lib/pageSeo';

export default function ContactPage() {
  usePageSeo(pageSeo.contact);

  return (
    <main className="min-h-screen bg-night-950">
      <Navbar />
      <PageHero
        eyebrow="Contact"
        crumb="VYSON AI"
        title={
          <>
            Start with a 30-minute
            <br className="hidden md:block" /> Solution Discovery Call.
          </>
        }
        intro="We are based in Ahmedabad, Gujarat. Tell us how your business runs today and what you would like to improve. We will arrange a free call, look at the details and give you a straight answer about what is worth doing."
        image="/images/hero-contact.webp"
        imageAlt="A consultant ready for a 30-minute solution discovery call"
        badgeIcon="ri-mail-send-line"
        badgeLabel="One business day"
        badgeMeta="real humans · always"
        chips={[
          { value: '30 min', label: 'discovery call' },
          { value: 'Free', label: 'no cost' },
          { value: '0', label: 'commitment' },
        ]}
        watermark="C"
      />
      <ContactSplit />
      <BeforeCall />
      <Footer />
    </main>
  );
}