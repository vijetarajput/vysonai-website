import { pageSeo } from '@/lib/pageSeo';
import type { DemoScenario, PageContent } from './content';

export type FollowUpScenario = DemoScenario & {
  lead: { name: string; need: string };
  /** The board column the lead stands in after each message. */
  columns: number[];
  /** Other leads already on the board, one list per column. */
  others: [string[], string[], string[]];
};

export const boardColumns = ['New', 'Follow-up', 'Won'];

export const followUpScenarios: FollowUpScenario[] = [
  {
    id: 'interior',
    label: 'Interior',
    icon: 'ri-sofa-line',
    business: 'Your Interior Studio',
    lead: { name: 'Neha', need: 'Kitchen design' },
    columns: [0, 0, 1, 1, 2],
    others: [['Sameer', 'Pooja'], ['Farhan'], ['Divya']],
    messages: [
      { from: 'ai', text: 'New enquiry from your website', fact: { label: 'Came from', value: 'Website' } },
      { from: 'ai', text: 'Given to Rahul, who is told right away', fact: { label: 'Owner', value: 'Rahul' } },
      { from: 'ai', text: 'Quote sent. Next follow-up set for Friday', fact: { label: 'Follow-up', value: 'Fri, 11 AM' } },
      { from: 'ai', text: 'Friday, 11 AM: Rahul is reminded to call' },
      { from: 'ai', text: 'Neha said yes on the call' },
    ],
    outcome: { icon: 'ri-trophy-line', title: 'Deal won', detail: 'Neha, kitchen design' },
  },
  {
    id: 'trader',
    label: 'Trader',
    icon: 'ri-truck-line',
    business: 'Your Trading Company',
    lead: { name: 'Amit', need: '200 steel bottles' },
    columns: [0, 0, 1, 1, 2],
    others: [['Kiran'], ['Joseph', 'Meena'], ['Harsh']],
    messages: [
      { from: 'ai', text: 'New enquiry on WhatsApp', fact: { label: 'Came from', value: 'WhatsApp' } },
      { from: 'ai', text: 'Given to Meera, who handles Surat', fact: { label: 'Owner', value: 'Meera' } },
      { from: 'ai', text: 'Price list sent. Check back in 2 days', fact: { label: 'Follow-up', value: 'In 2 days' } },
      { from: 'ai', text: 'No reply yet: Meera is reminded to call' },
      { from: 'ai', text: 'Amit confirmed the order' },
    ],
    outcome: { icon: 'ri-shopping-bag-line', title: 'Order confirmed', detail: 'Amit, 200 steel bottles' },
  },
  {
    id: 'coaching',
    label: 'Coaching',
    icon: 'ri-graduation-cap-line',
    business: 'Your Coaching Class',
    lead: { name: 'Karan', need: 'Class 10 maths' },
    columns: [0, 0, 1, 1, 2],
    others: [['Isha', 'Rohan'], ['Tanvi'], ['Nikhil']],
    messages: [
      { from: 'ai', text: 'New enquiry from an Instagram ad', fact: { label: 'Came from', value: 'Instagram' } },
      { from: 'ai', text: 'Given to Sana at the front desk', fact: { label: 'Owner', value: 'Sana' } },
      { from: 'ai', text: 'Demo class booked for Saturday', fact: { label: 'Follow-up', value: 'Sat, 5 PM' } },
      { from: 'ai', text: 'After the class: Sana is reminded to call' },
      { from: 'ai', text: 'Karan joined the batch' },
    ],
    outcome: { icon: 'ri-user-add-line', title: 'New admission', detail: 'Karan, Class 10 maths' },
  },
];

export const followUpStages = [
  { icon: 'ri-mail-unread-line', label: 'Enquiry comes in' },
  { icon: 'ri-user-add-line', label: 'Owner assigned' },
  { icon: 'ri-alarm-line', label: 'Reminder on time' },
  { icon: 'ri-trophy-line', label: 'Deal won' },
];

export const leadFollowUp: PageContent = {
  seo: pageSeo.leadFollowUp,
  eyebrow: 'Lead Follow-up Automation',
  title: ['Follow up every lead,', 'automatically.'],
  intro:
    'Every enquiry lands in one CRM, gets an owner and a reminder. Nobody on your team has to remember who to call.',
  faq: [
    {
      question: 'How much does it cost?',
      answer: 'It depends on your team size and what we connect. After a free call you get a written estimate before you commit.',
    },
    {
      question: 'Where can the leads come from?',
      answer: 'Your website, WhatsApp, calls, and Facebook or Instagram lead forms. We start with the ones that bring you the most enquiries.',
    },
    {
      question: 'My leads are in Excel. Can you use them?',
      answer: 'Yes. We clean the sheet with you first, then bring it into the CRM so your team starts with its real leads.',
    },
    {
      question: 'Does it message customers by itself?',
      answer: 'Only if you want it to. It can remind your team to call, or send a message you have approved.',
    },
    {
      question: 'I already use a CRM. Do I have to change it?',
      answer: 'Not always. We check whether follow-ups can be added to what you have before suggesting anything new.',
    },
    {
      question: 'Do you work outside Ahmedabad?',
      answer: 'Yes. We are based in Ahmedabad and set up CRM for small businesses in Gujarat and every other part of India.',
    },
  ],
  related: [
    { label: 'All CRM & ERP solutions', to: '/solutions/crm-erp' },
    { label: 'AI-enabled CRM guide', to: '/blog/ai-enabled-crm-for-small-business-india' },
  ],
};
