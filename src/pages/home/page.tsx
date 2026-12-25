import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import WhyVyson from './components/WhyVyson';
import AuditCTA from './components/AuditCTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Solutions />
      <WhyVyson />
      <AuditCTA indexLabel="04 / 04" />
      <Footer />
    </main>
  );
}