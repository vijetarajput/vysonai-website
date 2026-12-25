import { pageSeo } from '@/lib/pageSeo';
import { events, outsideAhmedabad, type DemoScenario, type PageContent } from '@/pages/solutions/services/content';

export type Pipeline = DemoScenario & {
  stageNames: [string, string, string, string];
  /** Value of the open deals in each stage, in thousand rupees, before the demo and after each event. */
  values: [number, number, number, number][];
  /** Position in `stageNames` of the stage where a deal is stuck. */
  stuck: number;
};

export const scenarios: Pipeline[] = [
  {
    id: 'solar',
    label: 'Solar',
    icon: 'ri-sun-line',
    business: 'Your Solar Company',
    stageNames: ['Enquiry', 'Site visit', 'Quote sent', 'Won'],
    values: [
      [300, 260, 420, 120],
      [480, 260, 420, 120],
      [300, 440, 420, 120],
      [300, 440, 420, 120],
      [300, 440, 420, 120],
      [300, 440, 240, 300],
    ],
    stuck: 2,
    messages: events(
      ['A new roof enquiry is added: ₹1.8 lakh', 'New deal', '₹1.8 lakh'],
      ['Site visit done, the deal moves ahead'],
      ['One quote is silent for 9 days', 'Stuck', 'Quote sent'],
      ['The owner is told whom to call', 'Call', 'Mr. Joshi'],
      ['Mr. Joshi says yes: ₹1.8 lakh won'],
    ),
    outcome: { icon: 'ri-trophy-line', title: 'Stuck deal won', detail: 'Mr. Joshi, ₹1.8 lakh' },
  },
  {
    id: 'interiors',
    label: 'Interiors',
    icon: 'ri-paint-brush-line',
    business: 'Your Interior Firm',
    stageNames: ['Enquiry', 'Design', 'Quote sent', 'Won'],
    values: [
      [250, 500, 300, 200],
      [600, 500, 300, 200],
      [250, 850, 300, 200],
      [250, 850, 300, 200],
      [250, 350, 800, 200],
      [250, 350, 300, 700],
    ],
    stuck: 1,
    messages: events(
      ['A 3 BHK enquiry is added: ₹3.5 lakh', 'New deal', '₹3.5 lakh'],
      ['First meeting done, design starts'],
      ['An older design waits for approval', 'Stuck', 'Design'],
      ['After a call, its quote goes out', 'Call', 'Mrs. Rao'],
      ['Mrs. Rao confirms: ₹5 lakh won'],
    ),
    outcome: { icon: 'ri-trophy-line', title: 'Project won', detail: 'Mrs. Rao, ₹5 lakh' },
  },
  {
    id: 'software',
    label: 'Software',
    icon: 'ri-computer-line',
    business: 'Your Software Firm',
    stageNames: ['Enquiry', 'Demo', 'Trial', 'Won'],
    values: [
      [180, 220, 260, 150],
      [270, 220, 260, 150],
      [180, 310, 260, 150],
      [180, 310, 260, 150],
      [180, 310, 260, 150],
      [180, 310, 140, 270],
    ],
    stuck: 2,
    messages: events(
      ['A school asks for a demo: ₹90,000', 'New deal', '₹90,000'],
      ['Demo done, the deal moves ahead'],
      ['A trial ends in 2 days with no reply', 'Stuck', 'Trial'],
      ['Sales gets the name and number', 'Call', 'Green Mart'],
      ['Green Mart buys: ₹1.2 lakh won'],
    ),
    outcome: { icon: 'ri-trophy-line', title: 'Trial converted', detail: 'Green Mart, ₹1.2 lakh' },
  },
];

export const stages = [
  { icon: 'ri-add-circle-line', label: 'Deal added' },
  { icon: 'ri-arrow-right-circle-line', label: 'Moves ahead' },
  { icon: 'ri-alarm-warning-line', label: 'Stuck deal found' },
  { icon: 'ri-trophy-line', label: 'Deal won' },
];

export const salesPipeline: PageContent = {
  seo: pageSeo.salesPipeline,
  eyebrow: 'Sales Pipeline Automation',
  title: ['See which deals', 'are stuck, and why.'],
  intro: 'Every open deal, its value and its stage on one screen. When a deal goes quiet, you know whom to call today.',
  faq: [
    { question: 'How much does it cost?', answer: 'It depends on your sales steps and team size. You get a written estimate before you commit.' },
    { question: 'We do not have fixed sales steps. Can we still use it?', answer: 'Yes. We go through your last few sales with you and write down the steps you already follow.' },
    { question: 'How does it know that a deal is stuck?', answer: 'You set the limit, for example no reply for 7 days after a quote. After that the deal is marked and someone is told.' },
    { question: 'Will my sales team really use it?', answer: 'We keep it to a few taps for each deal and train the team on their own leads, not on sample data.' },
    { question: 'Can I see each person’s deals?', answer: 'Yes. You can look at the whole team or one person at a time.' },
    outsideAhmedabad('set up sales pipelines'),
  ],
  related: [
    { label: 'Lead follow-up automation', to: '/solutions/crm-erp/lead-follow-up-automation' },
    { label: 'Automatic business reports', to: '/solutions/crm-erp/automatic-business-reports' },
  ],
};
