import { pageSeo } from '@/lib/pageSeo';
import { events, outsideAhmedabad, type DemoScenario, type PageContent } from '@/pages/solutions/services/content';

export type Report = DemoScenario & {
  period: string;
  /** The three headline numbers, in the order in which they are filled in. */
  numbers: { name: string; value: string }[];
  bars: { name: string; value: number }[];
  /** What the bars show, and the name of the bar that stands out. */
  chartTitle: string;
  highlight: string;
};

export const scenarios: Report[] = [
  {
    id: 'restaurant',
    label: 'Restaurant',
    icon: 'ri-restaurant-line',
    business: 'Your Restaurant',
    period: 'Last week',
    numbers: [
      { name: 'Sales', value: '₹3.4 lakh' },
      { name: 'Orders', value: '612' },
      { name: 'Unpaid', value: '₹18,000' },
    ],
    chartTitle: 'Sales by day',
    bars: [
      { name: 'M', value: 38 },
      { name: 'T', value: 30 },
      { name: 'W', value: 42 },
      { name: 'T', value: 47 },
      { name: 'F', value: 74 },
      { name: 'S', value: 100 },
      { name: 'S', value: 88 },
    ],
    highlight: 'Tuesday is quiet',
    messages: events(
      ['Sales come in from billing', 'Sales', '₹3.4 lakh'],
      ['Orders are counted'],
      ['Unpaid bills are added', 'Unpaid', '₹18,000'],
      ['The quiet day is pointed out', 'Quiet day', 'Tuesday'],
      ['Monday, 9 AM: the report is on your phone'],
    ),
    outcome: { icon: 'ri-send-plane-line', title: 'Report sent', detail: 'Monday, 9 AM, on WhatsApp' },
  },
  {
    id: 'agency',
    label: 'Agency',
    icon: 'ri-megaphone-line',
    business: 'Your Agency',
    period: 'This month',
    numbers: [
      { name: 'New leads', value: '86' },
      { name: 'Won', value: '14' },
      { name: 'Billed', value: '₹6.2 lakh' },
    ],
    chartTitle: 'Leads by source',
    bars: [
      { name: 'Web', value: 62 },
      { name: 'Ads', value: 100 },
      { name: 'Refer', value: 78 },
      { name: 'Call', value: 24 },
    ],
    highlight: 'Referrals close most',
    messages: events(
      ['Leads are read from the CRM', 'New leads', '86'],
      ['Won deals are matched to them'],
      ['Bills are added', 'Billed', '₹6.2 lakh'],
      ['The best source is pointed out', 'Best source', 'Referrals'],
      ['The report reaches both partners'],
    ),
    outcome: { icon: 'ri-send-plane-line', title: 'Report sent', detail: 'To both partners, by email' },
  },
  {
    id: 'factory',
    label: 'Factory',
    icon: 'ri-building-2-line',
    business: 'Your Factory',
    period: 'Yesterday',
    numbers: [
      { name: 'Made', value: '4,120' },
      { name: 'Sent out', value: '3,900' },
      { name: 'Rejected', value: '46' },
    ],
    chartTitle: 'Output by line',
    bars: [
      { name: 'Line 1', value: 92 },
      { name: 'Line 2', value: 100 },
      { name: 'Line 3', value: 54 },
    ],
    highlight: 'Line 3 is slow',
    messages: events(
      ['Output is read from the shift sheet', 'Made', '4,120'],
      ['Dispatch is added'],
      ['Rejected pieces are counted', 'Rejected', '46'],
      ['The slow line is pointed out', 'Check', 'Line 3'],
      ['8 AM: the report is ready before the round'],
    ),
    outcome: { icon: 'ri-send-plane-line', title: 'Report sent', detail: 'Every morning, 8 AM' },
  },
];

export const stages = [
  { icon: 'ri-database-2-line', label: 'Data comes in' },
  { icon: 'ri-calculator-line', label: 'Numbers added' },
  { icon: 'ri-search-eye-line', label: 'Problem shown' },
  { icon: 'ri-send-plane-line', label: 'Sent to you' },
];

export const businessReports: PageContent = {
  seo: pageSeo.businessReports,
  eyebrow: 'Automatic Business Reports',
  title: ['Your numbers,', 'ready every morning.'],
  intro: 'Sales, leads and payments are added up for you. You get a short report on your phone, with the one thing to look at first.',
  faq: [
    { question: 'How much does it cost?', answer: 'It depends on where your numbers are today and how many reports you want. You get a written estimate before you commit.' },
    { question: 'Where do the numbers come from?', answer: 'From what you already use, such as your CRM, billing program or sheets. We check each source before promising a connection.' },
    { question: 'How often can I get the report?', answer: 'Daily, weekly or monthly. Most owners start with one weekly report and then decide.' },
    { question: 'What if a number looks wrong?', answer: 'You can open it and see the entries behind it. We also compare the first reports with your own totals.' },
    { question: 'I am not good with charts. Is it simple?', answer: 'Yes. We keep a few numbers and one line that says what needs attention.' },
    outsideAhmedabad('set up business reports'),
  ],
  related: [
    { label: 'Sales pipeline automation', to: '/solutions/crm-erp/sales-pipeline-automation' },
    { label: 'Stock and order automation', to: '/solutions/crm-erp/stock-order-automation' },
  ],
};
