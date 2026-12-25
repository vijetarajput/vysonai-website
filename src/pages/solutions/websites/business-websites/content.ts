import { pageSeo } from '@/lib/pageSeo';
import { events, outsideAhmedabad, type DemoScenario, type PageContent } from '@/pages/solutions/services/content';

export type BusinessSite = DemoScenario & {
  domain: string;
  headline: string;
  button: string;
  services: { icon: string; name: string }[];
  /** Which service the visitor opens. */
  opened: number;
  proof: string[];
  form: { name: string; need: string };
  theme: { background: string; text: string; accent: string };
};

export const scenarios: BusinessSite[] = [
  {
    id: 'clinic',
    label: 'Clinic',
    icon: 'ri-stethoscope-line',
    business: 'Your Dental Clinic',
    domain: 'your-dental-clinic.com',
    headline: 'Gentle dental care, close to home',
    button: 'Book a visit',
    services: [
      { icon: 'ri-shield-check-line', name: 'Check-up' },
      { icon: 'ri-sparkling-line', name: 'Whitening' },
      { icon: 'ri-tools-line', name: 'Braces' },
    ],
    opened: 2,
    proof: ['Open Monday to Saturday, 10 to 8', 'Two dentists, 5 chairs', 'Parking available'],
    form: { name: 'Riya', need: 'Braces for my son' },
    theme: { background: '#eef6f8', text: '#12333d', accent: '#0f6f83' },
    messages: events(
      ['Riya opens the site on her phone', 'Visitor', 'Riya'],
      ['She sees the treatments at a glance', 'Looks at', 'Braces'],
      ['Timings and address answer her doubts'],
      ['She fills a two-line form', 'Asks for', 'A visit'],
      ['The enquiry reaches the clinic'],
    ),
    outcome: { icon: 'ri-calendar-check-line', title: 'Visit requested', detail: 'Riya, braces' },
  },
  {
    id: 'factory',
    label: 'Factory',
    icon: 'ri-building-2-line',
    business: 'Your Packaging Company',
    domain: 'your-packaging-company.com',
    headline: 'Boxes that protect what you ship',
    button: 'Ask for a quote',
    services: [
      { icon: 'ri-archive-line', name: 'Cartons' },
      { icon: 'ri-gift-line', name: 'Gift boxes' },
      { icon: 'ri-price-tag-3-line', name: 'Labels' },
    ],
    opened: 0,
    proof: ['Orders from 500 pieces', 'Samples before bulk order', 'Dispatch across India'],
    form: { name: 'Amit', need: '2,000 cartons for tiles' },
    theme: { background: '#f6f0e6', text: '#3a2a17', accent: '#8a4b12' },
    messages: events(
      ['Amit finds the company on Google', 'Visitor', 'Amit'],
      ['He opens the cartons section', 'Looks at', 'Cartons'],
      ['Minimum order and dispatch are clear'],
      ['He asks for a price', 'Asks for', '2,000 pieces'],
      ['Sales gets the enquiry with all details'],
    ),
    outcome: { icon: 'ri-file-list-3-line', title: 'Quote requested', detail: 'Amit, 2,000 cartons' },
  },
  {
    id: 'ca',
    label: 'CA firm',
    icon: 'ri-scales-3-line',
    business: 'Your CA Firm',
    domain: 'your-ca-firm.com',
    headline: 'Tax and accounts, without the stress',
    button: 'Talk to a CA',
    services: [
      { icon: 'ri-file-text-line', name: 'GST' },
      { icon: 'ri-calculator-line', name: 'Income tax' },
      { icon: 'ri-building-line', name: 'New company' },
    ],
    opened: 2,
    proof: ['Fees explained before work starts', 'Papers accepted online', 'Reply in one working day'],
    form: { name: 'Neha', need: 'Register a company' },
    theme: { background: '#eef0fa', text: '#1b2350', accent: '#3a46a8' },
    messages: events(
      ['Neha comes from a friend’s link', 'Visitor', 'Neha'],
      ['She picks company registration', 'Looks at', 'New company'],
      ['She reads how fees and papers work'],
      ['She asks for a call', 'Asks for', 'A call'],
      ['The firm has her name and need'],
    ),
    outcome: { icon: 'ri-phone-line', title: 'Call requested', detail: 'Neha, new company' },
  },
];

export const stages = [
  { icon: 'ri-search-line', label: 'Visitor finds you' },
  { icon: 'ri-list-check', label: 'Sees your work' },
  { icon: 'ri-shield-check-line', label: 'Gets answers' },
  { icon: 'ri-mail-send-line', label: 'Sends enquiry' },
];

export const businessWebsites: PageContent = {
  seo: pageSeo.businessWebsites,
  eyebrow: 'Business Websites',
  title: ['A business website', 'that brings enquiries.'],
  intro: 'People see what you do, find their answer and write to you, all within a minute and on any phone.',
  faq: [
    {
      question: 'How much does a business website cost?',
      answer: 'It depends on the number of pages and what the forms connect to. You get a written estimate before you commit.',
    },
    { question: 'How long does it take?', answer: 'Most website projects take 3 to 6 weeks, depending on how soon the text and photos are ready.' },
    {
      question: 'I do not have text or photos. Is that a problem?',
      answer: 'No. We ask you simple questions about your work, write the first draft and tell you which photos are worth taking.',
    },
    { question: 'Can I change the content myself?', answer: 'Yes. We show your team how to update text and photos without a developer.' },
    outsideAhmedabad('build websites'),
  ],
  related: [
    { label: '3D AI websites', to: '/solutions/websites-web-apps/3d-ai-websites' },
    { label: 'Landing pages for ads', to: '/solutions/websites-web-apps/landing-pages' },
  ],
};
