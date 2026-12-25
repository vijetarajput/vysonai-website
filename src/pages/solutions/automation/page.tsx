import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import PageHero from '@/components/feature/PageHero';
import ComingSoon from '@/pages/solutions/components/ComingSoon';
import AutomationList from './components/AutomationList';
import AutomationPrinciples from './components/AutomationPrinciples';
import usePageSeo from '@/hooks/usePageSeo';
import { pageSeo } from '@/lib/pageSeo';

export default function AutomationPage() {
  usePageSeo(pageSeo.automation);

  return (
    <main className="min-h-screen bg-night-950">
      <Navbar />
      <PageHero
        eyebrow="Automation & AI Agents"
        crumb="Solutions"
        title={
          <>
            Repetitive work,
            <br className="hidden md:block" /> handled quietly.
          </>
        }
        intro="Automate repetitive tasks, improve customer communication and streamline business workflows with practical AI-powered solutions — calls, WhatsApp, lead forms and outreach. Built in Ahmedabad for businesses across India."
        image="/images/hero-automation.webp"
        imageAlt="AI automation workflow with connected nodes, chat messages and AI agents managing customer leads"
        badgeIcon="ri-robot-2-line"
        badgeLabel="Four workflows"
        badgeMeta="calls · chat · leads · outreach"
        chips={[
          { value: '4', label: 'workflows' },
          { value: '1', label: 'start point' },
          { value: 'Human', label: 'loop kept' },
        ]}
        watermark="A"
      />
      <AutomationList />
      <AutomationPrinciples />
      <ComingSoon
        variant="automation"
        eyebrow="Automation & AI Agents"
        title={
          <>
            Your Business Automation
            <br className="hidden md:block" /> Journey Starts Here.
          </>
        }
        paragraphs={[
          'We’re preparing interactive demonstrations of our AI-powered solutions, including voice receptionists, WhatsApp automation and intelligent business workflows.',
          'You don’t have to wait to explore what’s possible. Let’s discuss your business needs and identify opportunities to simplify and automate your operations.',
        ]}
      />
      <Footer />
    </main>
  );
}