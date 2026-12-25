import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import EnquiryFlow from './components/EnquiryFlow';
import WhyVyson from './components/WhyVyson';
import AuditCTA from './components/AuditCTA';
import Footer from './components/Footer';
import usePageSeo from '@/hooks/usePageSeo';
import { pageSeo } from '@/lib/pageSeo';

export default function Home() {
  usePageSeo(pageSeo.home);

  return (
    <main className="min-h-screen bg-night-950">
      <Navbar />
      <Hero />
      <Solutions />
      <EnquiryFlow />
      <WhyVyson />
      <AuditCTA />
      <Footer />
    </main>
  );
}