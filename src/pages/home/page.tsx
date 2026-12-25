import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import EnquiryFlow from './components/EnquiryFlow';
import WhyVyson from './components/WhyVyson';
import AuditCTA from './components/AuditCTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="dark min-h-screen bg-night-950">
      <Navbar dark />
      <Hero />
      <Solutions />
      <EnquiryFlow />
      <WhyVyson />
      <AuditCTA />
      <Footer dark />
    </main>
  );
}