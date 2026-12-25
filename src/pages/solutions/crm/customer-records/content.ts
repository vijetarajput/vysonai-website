import { pageSeo } from '@/lib/pageSeo';
import { events, outsideAhmedabad, type DemoScenario, type PageContent } from '@/pages/solutions/services/content';

export type CustomerRecord = DemoScenario & {
  customer: string;
  city: string;
  /** Where each piece of information came from, in the order it arrives. */
  entries: { source: 'WhatsApp' | 'Call' | 'Excel' | 'Email'; text: string }[];
};

export const sources = [
  { name: 'WhatsApp', icon: 'ri-whatsapp-line' },
  { name: 'Call', icon: 'ri-phone-line' },
  { name: 'Excel', icon: 'ri-file-excel-2-line' },
  { name: 'Email', icon: 'ri-mail-line' },
] as const;

export const scenarios: CustomerRecord[] = [
  {
    id: 'furniture',
    label: 'Furniture',
    icon: 'ri-sofa-line',
    business: 'Your Furniture Store',
    customer: 'Pooja Nair',
    city: 'Rajkot',
    entries: [
      { source: 'Excel', text: 'Bought a bed in March' },
      { source: 'WhatsApp', text: 'Asked for a study table' },
      { source: 'Call', text: 'Wants delivery on Sunday' },
      { source: 'Email', text: 'Sent her GST number' },
    ],
    messages: events(
      ['Old sales come in from Excel', 'Customer since', 'March'],
      ['Her WhatsApp message is added', 'Wants', 'Study table'],
      ['The call note lands in the same record', 'Delivery', 'Sunday'],
      ['Her email is attached as well'],
      ['Anyone can answer Pooja now'],
    ),
    outcome: { icon: 'ri-contacts-book-2-line', title: 'One full record', detail: 'Pooja, 4 sources' },
  },
  {
    id: 'travel',
    label: 'Travel',
    icon: 'ri-plane-line',
    business: 'Your Travel Agency',
    customer: 'Sameer Khan',
    city: 'Surat',
    entries: [
      { source: 'Call', text: 'Goa trip for four people' },
      { source: 'WhatsApp', text: 'Shared passport copies' },
      { source: 'Email', text: 'Approved the quote' },
      { source: 'Excel', text: 'Travelled with us in 2025' },
    ],
    messages: events(
      ['A call note opens the record', 'Trip', 'Goa, 4 people'],
      ['Passports arrive on WhatsApp', 'Papers', 'Received'],
      ['The quote approval is linked', 'Quote', 'Approved'],
      ['His last trip is matched from Excel'],
      ['No need to ask Sameer anything twice'],
    ),
    outcome: { icon: 'ri-contacts-book-2-line', title: 'Ready to book', detail: 'Sameer, all papers in' },
  },
  {
    id: 'machines',
    label: 'Machines',
    icon: 'ri-settings-3-line',
    business: 'Your Machine Company',
    customer: 'Divya Textiles',
    city: 'Bhilwara',
    entries: [
      { source: 'Excel', text: 'Two looms, bought 2024' },
      { source: 'Call', text: 'Loom 2 stops often' },
      { source: 'WhatsApp', text: 'Sent a video of the fault' },
      { source: 'Email', text: 'Asked for a service contract' },
    ],
    messages: events(
      ['Their machines come in from Excel', 'Machines', '2 looms'],
      ['The complaint is noted from the call', 'Problem', 'Loom 2 stops'],
      ['The video is saved with it', 'Video', 'Attached'],
      ['They also want a service contract'],
      ['Service and sales see the same history'],
    ),
    outcome: { icon: 'ri-tools-line', title: 'Service visit ready', detail: 'Divya Textiles, loom 2' },
  },
];

export const stages = [
  { icon: 'ri-inbox-line', label: 'Details arrive' },
  { icon: 'ri-links-line', label: 'Matched' },
  { icon: 'ri-history-line', label: 'History built' },
  { icon: 'ri-team-line', label: 'Team can see it' },
];

export const customerRecords: PageContent = {
  seo: pageSeo.customerRecords,
  eyebrow: 'Customer Record Automation',
  title: ['Every customer,', 'in one place.'],
  intro: 'WhatsApp, calls, emails and old Excel sheets come together in one record, so anyone on your team can answer a customer.',
  faq: [
    { question: 'How much does it cost?', answer: 'It depends on how many customers you have and where their details are today. You get a written estimate before you commit.' },
    { question: 'My data is messy. Can you still use it?', answer: 'Usually yes. We remove double entries and fix names with you before anything goes into the new system.' },
    { question: 'Who can see the customer details?', answer: 'Only the people you choose. Sales, service and accounts can each get their own view.' },
    { question: 'Can I take my data out later?', answer: 'Yes. It is your data, and you can export it as a sheet.' },
    { question: 'Does my team have to type everything?', answer: 'Less than today. Website forms and connected chats can be added automatically. Call notes still need a line from the person who called.' },
    outsideAhmedabad('set up customer records'),
  ],
  related: [
    { label: 'Lead follow-up automation', to: '/solutions/crm-erp/lead-follow-up-automation' },
    { label: 'AI-enabled CRM guide', to: '/blog/ai-enabled-crm-for-small-business-india' },
  ],
};
