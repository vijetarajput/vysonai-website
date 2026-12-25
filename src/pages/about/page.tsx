import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import PageHero from '@/components/feature/PageHero';
import CtaBand from '@/components/feature/CtaBand';
import Story from './components/Story';
import Principles from './components/Principles';
import WhatWeDo from './components/WhatWeDo';
import usePageSeo from '@/hooks/usePageSeo';
import { pageSeo } from '@/lib/pageSeo';
const founderImage =
  '/images/founder.webp';

export default function AboutPage() {
  usePageSeo(pageSeo.about);

  return (
    <main className="min-h-screen bg-night-950">
      <Navbar />
      <PageHero
        eyebrow="About"
        crumb="VYSON AI"
        title={
          <>
            Technology should take work
            <br className="hidden md:block" /> off your plate.
          </>
        }
        intro="VYSON AI (vysonai.com) is based in Ahmedabad, Gujarat, and builds AI agents, WhatsApp customer support, websites and CRM for small businesses in India. We keep the scope clear, deliver working software, and build for long-term value."
        image={founderImage}
        imageAlt="Viijeta R, founder of VYSON AI and University of East London alumna"
        imageFit="contain"
        badgeAvatar={founderImage}
        badgeIcon="ri-user-line"
        badgeLabel="Talk to me directly"
        badgeMeta="Your idea, straight to the founder"
        photoBadge="Direct access · talk to the founder"
        badgeTo="/contact"
        imageCaption={{
          name: 'Viijeta R',
          meta: 'Founder, VYSON AI · University of East London alumna',
        }}
        showEyebrow={false}
        chips={[
          { value: 'Practical', label: 'approach' },
          { value: 'Customised', label: 'solutions' },
          { value: 'Long-term', label: 'value' },
        ]}
        watermark="A"
      />
      <Story />
      <WhatWeDo />
      <Principles />
      <CtaBand
        eyebrow="Next step"
        title="Start with a conversation about the problem."
        text="Not a pitch about AI. Thirty minutes on how your business runs today, where the time goes, and whether any of it is worth changing now."
        primaryLabel="Book a Free Discovery Call"
        secondaryLabel="Explore solutions"
      />
      <Footer />
    </main>
  );
}