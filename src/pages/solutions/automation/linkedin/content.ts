import { pageSeo } from '@/lib/pageSeo';
import { events, outsideAhmedabad, type DemoScenario, type PageContent } from '@/pages/solutions/services/content';

export type Outreach = DemoScenario & {
  /** Who the business wants to reach. */
  profile: string[];
  prospects: { name: string; role: string; fits: boolean }[];
  /** Position in `prospects` of the person written to. */
  chosen: number;
  draft: string;
  reply: string;
};

export const scenarios: Outreach[] = [
  {
    id: 'exporter',
    label: 'Exporter',
    icon: 'ri-ship-line',
    business: 'Your Export Company',
    profile: ['Buyers', 'Home decor', 'Dubai'],
    prospects: [
      { name: 'Layla', role: 'Buyer, home stores', fits: true },
      { name: 'Omar', role: 'HR manager', fits: false },
      { name: 'Joseph', role: 'Owner, decor shop', fits: true },
    ],
    chosen: 0,
    draft: 'Hi Layla, we make brass decor in India for home stores. May I send a few photos?',
    reply: 'Yes, please share your catalogue.',
    messages: events(
      ['You say who you want to reach', 'Looking for', 'Decor buyers'],
      ['Matching people are listed for you', 'Good fits', '2 of 3'],
      ['A message is drafted for Layla'],
      ['You read it and approve it', 'Approved by', 'You'],
      ['Layla replies, and follow-ups stop'],
    ),
    outcome: { icon: 'ri-chat-check-line', title: 'Conversation started', detail: 'Layla wants the catalogue' },
  },
  {
    id: 'training',
    label: 'Training',
    icon: 'ri-presentation-line',
    business: 'Your Training Company',
    profile: ['HR heads', '100+ staff', 'Pune'],
    prospects: [
      { name: 'Vikram', role: 'Sales trainee', fits: false },
      { name: 'Meera', role: 'HR head, 240 staff', fits: true },
      { name: 'Sunil', role: 'HR head, 130 staff', fits: true },
    ],
    chosen: 1,
    draft: 'Hi Meera, we train new team leaders in two days. Is that a topic for you this year?',
    reply: 'It is. Can we talk on Thursday?',
    messages: events(
      ['You say who you want to reach', 'Looking for', 'HR heads, Pune'],
      ['Matching people are listed for you', 'Good fits', '2 of 3'],
      ['A message is drafted for Meera'],
      ['You change one line and approve it', 'Approved by', 'You'],
      ['Meera asks for a call'],
    ),
    outcome: { icon: 'ri-calendar-check-line', title: 'Meeting requested', detail: 'Meera, Thursday' },
  },
  {
    id: 'parts',
    label: 'Machine parts',
    icon: 'ri-settings-3-line',
    business: 'Your Parts Company',
    profile: ['Purchase heads', 'Pumps', 'Gujarat'],
    prospects: [
      { name: 'Hitesh', role: 'Purchase, pump maker', fits: true },
      { name: 'Anil', role: 'Purchase, valve maker', fits: true },
      { name: 'Ritu', role: 'Student', fits: false },
    ],
    chosen: 0,
    draft: 'Hi Hitesh, we cast pump bodies in Rajkot. Would a sample help you compare?',
    reply: 'Send me your size list first.',
    messages: events(
      ['You say who you want to reach', 'Looking for', 'Purchase heads'],
      ['Matching people are listed for you', 'Good fits', '2 of 3'],
      ['A message is drafted for Hitesh'],
      ['You read it and approve it', 'Approved by', 'You'],
      ['Hitesh replies, and it is saved in the CRM'],
    ),
    outcome: { icon: 'ri-chat-check-line', title: 'New business contact', detail: 'Hitesh wants the size list' },
  },
];

export const stages = [
  { icon: 'ri-focus-3-line', label: 'You pick whom' },
  { icon: 'ri-user-search-line', label: 'People found' },
  { icon: 'ri-edit-line', label: 'You approve' },
  { icon: 'ri-chat-check-line', label: 'They reply' },
];

export const linkedIn: PageContent = {
  seo: pageSeo.linkedIn,
  eyebrow: 'LinkedIn Lead Generation',
  title: ['Reach the right people', 'on LinkedIn.'],
  intro: 'We find people who fit your business and draft a personal message for each. You approve it before anything is sent.',
  faq: [
    { question: 'How much does it cost?', answer: 'It depends on how many people you want to reach and how narrow the group is. You get a written estimate before you commit.' },
    { question: 'Will my LinkedIn account be safe?', answer: 'LinkedIn limits automated activity, so we keep the numbers small and a person sends or approves each message. No method is completely free of risk.' },
    { question: 'Do you send the same message to everyone?', answer: 'No. Each message mentions the person’s work and why you are writing. You can change any line.' },
    { question: 'Which businesses is this good for?', answer: 'Those who sell to other businesses, such as exporters, manufacturers, software and training companies. For local shops, WhatsApp or ads usually fit better.' },
    { question: 'Do you promise replies?', answer: 'No. We start with a small group, see who answers and improve the message from there.' },
    outsideAhmedabad('do LinkedIn outreach'),
  ],
  related: [
    { label: 'Lead follow-up automation', to: '/solutions/crm-erp/lead-follow-up-automation' },
    { label: 'Meta ads lead automation', to: '/solutions/automation/meta-ads-lead-automation' },
  ],
};
