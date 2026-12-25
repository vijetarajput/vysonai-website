import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import PageHero from '@/components/feature/PageHero';
import CtaBand from '@/components/feature/CtaBand';
import WebCapabilities from './components/WebCapabilities';
import ProjectShowcase from './components/ProjectShowcase';
import ProjectProcess from './components/ProjectProcess';
import usePageSeo from '@/hooks/usePageSeo';
import { pageSeo } from '@/lib/pageSeo';

export default function WebsitesPage() {
  usePageSeo(pageSeo.websites);

  return (
    <main className="min-h-screen bg-night-950">
      <Navbar />
      <PageHero
        eyebrow="Websites & Web Apps"
        crumb="Solutions"
        title={
          <>
            A digital presence that
            <br className="hidden md:block" /> does some of the work.
          </>
        }
        intro="Modern, responsive websites and web applications for businesses in Ahmedabad and across India, designed to strengthen your digital presence and support your business goals — structured around what your customers need to know."
        image="/images/hero-websites.webp"
        imageAlt="Website layout being reviewed on a large screen"
        badgeIcon="ri-global-line"
        badgeLabel="Websites & apps"
        badgeMeta="built for enquiry"
        chips={[
          { value: '3 to 6', label: 'weeks typical' },
          { value: 'Responsive', label: 'by default' },
          { value: 'Handover', label: 'included' },
        ]}
        watermark="W"
      />
      <ProjectShowcase />
      <WebCapabilities />
      <ProjectProcess />
      <CtaBand
        eyebrow="Next step"
        title="Tell us what your current website is not doing."
        text="Bring the site you have today. We will look at how it reads on a phone, where enquiries drop off, and whether it needs a rebuild or a focused set of fixes."
        primaryLabel="Book a Free Discovery Call"
        secondaryLabel="Explore CRM & ERP"
        secondaryTo="/solutions/crm-erp"
      />
      <Footer />
    </main>
  );
}