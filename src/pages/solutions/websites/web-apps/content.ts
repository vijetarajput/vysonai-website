import { pageSeo } from '@/lib/pageSeo';
import { events, outsideAhmedabad, type DemoScenario, type PageContent } from '@/pages/solutions/services/content';

export type Portal = DemoScenario & {
  domain: string;
  user: string;
  heading: string;
  rows: { icon: string; name: string; status: string }[];
  /** Position in `rows` of the one the user works on. */
  active: number;
  /** Its status and progress after the user has acted. */
  after: { status: string; progress: number };
  before: { progress: number };
  button: string;
};

export const scenarios: Portal[] = [
  {
    id: 'dealers',
    label: 'Dealers',
    icon: 'ri-store-2-line',
    business: 'Dealer ordering',
    domain: 'orders.your-company.com',
    user: 'Shree Traders',
    heading: 'Your orders',
    rows: [
      { icon: 'ri-truck-line', name: 'Order 214', status: 'On the way' },
      { icon: 'ri-shopping-cart-2-line', name: 'New order', status: '3 items in cart' },
      { icon: 'ri-file-text-line', name: 'Invoice 198', status: 'Paid' },
    ],
    active: 1,
    before: { progress: 30 },
    after: { status: 'Order placed', progress: 100 },
    button: 'Place order',
    messages: events(
      ['The dealer signs in from the shop', 'Signed in', 'Shree Traders'],
      ['Orders, delivery and bills in one place'],
      ['A repeat order is ready in the cart', 'Order', '3 items'],
      ['One tap places the order', 'Needs a call', 'No'],
      ['Your team sees it in the same system'],
    ),
    outcome: { icon: 'ri-shopping-cart-2-line', title: 'Order placed', detail: 'Shree Traders, 3 items' },
  },
  {
    id: 'clients',
    label: 'Clients',
    icon: 'ri-folder-user-line',
    business: 'Client portal',
    domain: 'clients.your-firm.com',
    user: 'Neha Patel',
    heading: 'Your documents',
    rows: [
      { icon: 'ri-file-list-3-line', name: 'Bank statement', status: 'Received' },
      { icon: 'ri-file-text-line', name: 'Tax return', status: 'Ready to approve' },
      { icon: 'ri-image-line', name: 'PAN card', status: 'Received' },
    ],
    active: 1,
    before: { progress: 66 },
    after: { status: 'Approved', progress: 100 },
    button: 'Approve',
    messages: events(
      ['Your client signs in', 'Signed in', 'Neha Patel'],
      ['She sees what is done and what is pending'],
      ['The return is waiting for her approval', 'Pending', 'Tax return'],
      ['She approves it on her phone', 'Approved on', 'Phone'],
      ['Your team can file it now'],
    ),
    outcome: { icon: 'ri-checkbox-circle-line', title: 'Return approved', detail: 'Neha, no emails needed' },
  },
  {
    id: 'staff',
    label: 'Staff',
    icon: 'ri-team-line',
    business: 'Site visit app',
    domain: 'app.your-service-team.com',
    user: 'Karan',
    heading: 'Today’s visits',
    rows: [
      { icon: 'ri-checkbox-circle-line', name: 'AC service, 10 AM', status: 'Finished' },
      { icon: 'ri-tools-line', name: 'AC repair, 1 PM', status: 'In progress' },
      { icon: 'ri-map-pin-line', name: 'New fitting, 4 PM', status: 'Next' },
    ],
    active: 1,
    before: { progress: 50 },
    after: { status: 'Finished', progress: 100 },
    button: 'Mark finished',
    messages: events(
      ['Karan opens the app at work', 'Signed in', 'Karan'],
      ['His visits for the day are listed'],
      ['He adds a photo of the repair', 'Job', 'AC repair'],
      ['He marks the job finished', 'Photo', 'Attached'],
      ['The office can send the bill right away'],
    ),
    outcome: { icon: 'ri-tools-line', title: 'Job finished', detail: 'AC repair, photo attached' },
  },
];

export const stages = [
  { icon: 'ri-login-box-line', label: 'Signs in' },
  { icon: 'ri-layout-grid-line', label: 'Sees everything' },
  { icon: 'ri-cursor-line', label: 'Gets it done' },
  { icon: 'ri-refresh-line', label: 'Team is updated' },
];

export const webApps: PageContent = {
  seo: pageSeo.webApps,
  eyebrow: 'Web Apps & Client Portals',
  title: ['Your own app,', 'without the app store.'],
  intro: 'Clients, dealers or staff sign in from any browser and do the work themselves. No more calls to ask “what is the status?”',
  faq: [
    {
      question: 'How much does a web app cost?',
      answer: 'It depends on who signs in and what they can do. We suggest a small first version and give you a written estimate for it.',
    },
    {
      question: 'What is the difference between a website and a web app?',
      answer: 'A website tells people about you. In a web app they sign in and do something, such as order, approve or upload.',
    },
    { question: 'Does it work on phones?', answer: 'Yes. It opens in the phone’s browser, so nobody has to install anything.' },
    {
      question: 'Can each person see only their own data?',
      answer: 'Yes. We agree with you who can see and change what, and test it for each type of user before launch.',
    },
    { question: 'We do this in Excel today. Can you start from that?', answer: 'Yes. Your sheet is a good starting point, because it shows what your team really tracks.' },
    outsideAhmedabad('build web apps'),
  ],
  related: [
    { label: 'Customer record automation', to: '/solutions/crm-erp/customer-record-automation' },
    { label: 'Stock and order automation', to: '/solutions/crm-erp/stock-order-automation' },
  ],
};
