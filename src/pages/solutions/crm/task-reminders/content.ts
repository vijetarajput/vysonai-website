import { pageSeo } from '@/lib/pageSeo';
import { events, outsideAhmedabad, type DemoScenario, type PageContent } from '@/pages/solutions/services/content';

export type TaskDay = DemoScenario & {
  /** The clock before the demo starts and after each event. */
  clock: string[];
  /** `remindedAt` and `doneAt` count events. Without `doneAt` the task is still open at the end. */
  tasks: { time: string; name: string; owner: string; remindedAt: number; doneAt?: number }[];
};

export const scenarios: TaskDay[] = [
  {
    id: 'events',
    label: 'Events',
    icon: 'ri-cake-2-line',
    business: 'Your Event Company',
    clock: ['9:00 AM', '9:30 AM', '10:15 AM', '12:45 PM', '1:30 PM', '4:00 PM'],
    tasks: [
      { time: '10 AM', name: 'Confirm the caterer', owner: 'Tanvi', remindedAt: 1, doneAt: 2 },
      { time: '1 PM', name: 'Send stage photos', owner: 'Rohan', remindedAt: 3, doneAt: 4 },
      { time: '4 PM', name: 'Collect the advance', owner: 'Tanvi', remindedAt: 4, doneAt: 5 },
      { time: '6 PM', name: 'Call the decorator', owner: 'Rohan', remindedAt: 9 },
    ],
    messages: events(
      ['Tanvi gets a reminder before 10', 'Reminded', 'Tanvi, 9:30'],
      ['Caterer confirmed, task closed'],
      ['Rohan is reminded 15 minutes early', 'Next', 'Rohan, 1 PM'],
      ['Photos sent. The advance is next', 'Done', '2 of 4'],
      ['Advance collected on time'],
    ),
    outcome: { icon: 'ri-checkbox-circle-line', title: 'Nothing missed', detail: '3 done, 1 for later' },
  },
  {
    id: 'service',
    label: 'Car service',
    icon: 'ri-car-line',
    business: 'Your Car Garage',
    clock: ['9:00 AM', '10:45 AM', '11:10 AM', '1:45 PM', '2:20 PM', '5:00 PM'],
    tasks: [
      { time: '11 AM', name: 'Call about the bumper', owner: 'Harsh', remindedAt: 1, doneAt: 2 },
      { time: '2 PM', name: 'Order brake pads', owner: 'Imran', remindedAt: 3, doneAt: 4 },
      { time: '5 PM', name: 'Give the car back', owner: 'Harsh', remindedAt: 4, doneAt: 5 },
      { time: 'Tomorrow', name: 'Ask for a review', owner: 'Harsh', remindedAt: 9 },
    ],
    messages: events(
      ['Harsh is reminded to call the owner', 'Reminded', 'Harsh, 10:45'],
      ['Call done, repair approved'],
      ['Imran is told to order the part', 'Next', 'Imran, 2 PM'],
      ['Part ordered. Handover is next', 'Done', '2 of 4'],
      ['Car returned at 5, as promised'],
    ),
    outcome: { icon: 'ri-car-line', title: 'Delivered on time', detail: 'Review call set for tomorrow' },
  },
  {
    id: 'accounts',
    label: 'Accounts',
    icon: 'ri-calculator-line',
    business: 'Your Accounts Team',
    clock: ['9:00 AM', '9:45 AM', '10:30 AM', '11:45 AM', '12:20 PM', '3:00 PM'],
    tasks: [
      { time: '10 AM', name: 'Ask for missing bills', owner: 'Isha', remindedAt: 1, doneAt: 2 },
      { time: '12 PM', name: 'Check GST entries', owner: 'Nikhil', remindedAt: 3, doneAt: 4 },
      { time: '3 PM', name: 'File the return', owner: 'Isha', remindedAt: 4, doneAt: 5 },
      { time: '5 PM', name: 'Send the receipt', owner: 'Nikhil', remindedAt: 9 },
    ],
    messages: events(
      ['Isha is reminded to ask for bills', 'Reminded', 'Isha, 9:45'],
      ['Bills received, task closed'],
      ['Nikhil gets his turn automatically', 'Next', 'Nikhil, 12 PM'],
      ['Entries checked. Filing is next', 'Done', '2 of 4'],
      ['Return filed before the last date'],
    ),
    outcome: { icon: 'ri-file-list-3-line', title: 'Filed on time', detail: '3 done, 1 for later' },
  },
];

export const stages = [
  { icon: 'ri-list-check', label: 'Task is planned' },
  { icon: 'ri-alarm-line', label: 'Person reminded' },
  { icon: 'ri-arrow-right-circle-line', label: 'Next one starts' },
  { icon: 'ri-checkbox-circle-line', label: 'Day under control' },
];

export const taskReminders: PageContent = {
  seo: pageSeo.taskReminders,
  eyebrow: 'Task & Reminder Automation',
  title: ['Work gets done.', 'Without you chasing.'],
  intro: 'Every task has a person and a time. The system reminds them before it is late, and tells you only when something slips.',
  faq: [
    { question: 'How much does it cost?', answer: 'It depends on your team and the kinds of tasks. You get a written estimate before you commit.' },
    { question: 'Where do the reminders arrive?', answer: 'Where your team already looks, such as email, WhatsApp or the CRM itself. We choose it with you.' },
    { question: 'Can tasks be created automatically?', answer: 'Yes. For example, a new order can create the packing, dispatch and payment tasks by itself.' },
    { question: 'What if someone is on leave?', answer: 'You can move their tasks to another person in one step, with all the notes.' },
    { question: 'Will I get too many messages?', answer: 'No. You decide what reaches you. Most owners only want to hear about late tasks.' },
    outsideAhmedabad('set up task systems'),
  ],
  related: [
    { label: 'Lead follow-up automation', to: '/solutions/crm-erp/lead-follow-up-automation' },
    { label: 'Stock and order automation', to: '/solutions/crm-erp/stock-order-automation' },
  ],
};
