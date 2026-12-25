import { pageSeo } from '@/lib/pageSeo';
import { events, outsideAhmedabad, type DemoScenario, type PageContent } from '@/pages/solutions/services/content';

export type StockRoom = DemoScenario & {
  unit: { one: string; many: string };
  products: { name: string; color: string; low: number }[];
  /** Boxes of each product before the demo and after each event. */
  counts: [number, number, number][];
};

/** The most boxes a shelf can show. */
export const SHELF_BOXES = 9;

export const scenarios: StockRoom[] = [
  {
    id: 'medical',
    label: 'Medical',
    icon: 'ri-capsule-line',
    business: 'Your Medical Supplies',
    unit: { one: 'box', many: 'boxes' },
    products: [
      { name: 'Masks', color: '#4f8df7', low: 3 },
      { name: 'Gloves', color: '#22a58c', low: 3 },
      { name: 'Syringes', color: '#d38b3a', low: 3 },
    ],
    counts: [[8, 7, 6], [8, 7, 6], [8, 2, 6], [8, 2, 6], [8, 2, 6], [8, 9, 6]],
    messages: events(
      ['A hospital orders 5 boxes of gloves', 'Sold', '5 boxes'],
      ['Stock is reduced, and gloves are low', 'Low stock', 'Gloves'],
      ['A purchase order is written for you'],
      ['You approve it with one tap', 'Ordered', '7 boxes'],
      ['New boxes arrive and are counted in'],
    ),
    outcome: { icon: 'ri-archive-line', title: 'Shelf is full again', detail: 'Gloves, 9 boxes' },
  },
  {
    id: 'tiles',
    label: 'Tiles',
    icon: 'ri-layout-grid-line',
    business: 'Your Tiles Showroom',
    unit: { one: 'pallet', many: 'pallets' },
    products: [
      { name: 'Marble', color: '#a9b4c6', low: 3 },
      { name: 'Wooden', color: '#a86d3d', low: 3 },
      { name: 'Outdoor', color: '#5f9156', low: 3 },
    ],
    counts: [[7, 5, 8], [4, 5, 8], [2, 5, 8], [2, 5, 8], [2, 5, 8], [8, 5, 8]],
    messages: events(
      ['A builder books 3 pallets of marble', 'Sold', '3 pallets'],
      ['A second order leaves only 2', 'Low stock', 'Marble'],
      ['A purchase order is written for you'],
      ['You approve it with one tap', 'Ordered', '6 pallets'],
      ['The truck is unloaded and counted in'],
    ),
    outcome: { icon: 'ri-truck-line', title: 'Stock is back', detail: 'Marble, 8 pallets' },
  },
  {
    id: 'grocery',
    label: 'Grocery',
    icon: 'ri-shopping-basket-line',
    business: 'Your Wholesale Store',
    unit: { one: 'sack', many: 'sacks' },
    products: [
      { name: 'Rice', color: '#d8c08a', low: 3 },
      { name: 'Sugar', color: '#c8d3e6', low: 3 },
      { name: 'Dal', color: '#e0922f', low: 3 },
    ],
    counts: [[6, 8, 6], [6, 8, 3], [6, 8, 1], [6, 8, 1], [6, 8, 1], [6, 8, 9]],
    messages: events(
      ['Two shops order dal this morning', 'Sold', '3 sacks'],
      ['One more order leaves a single sack', 'Low stock', 'Dal'],
      ['A purchase order is written for you'],
      ['You approve it with one tap', 'Ordered', '8 sacks'],
      ['The delivery is counted in'],
    ),
    outcome: { icon: 'ri-shopping-basket-line', title: 'Ready for tomorrow', detail: 'Dal, 9 sacks' },
  },
];

export const stages = [
  { icon: 'ri-shopping-cart-2-line', label: 'Order comes in' },
  { icon: 'ri-alarm-warning-line', label: 'Low stock seen' },
  { icon: 'ri-file-list-3-line', label: 'Reorder ready' },
  { icon: 'ri-archive-line', label: 'Shelf is full' },
];

export const stockOrders: PageContent = {
  seo: pageSeo.stockOrders,
  eyebrow: 'Stock & Order Automation',
  title: ['Know your stock', 'before it runs out.'],
  intro: 'Each sale reduces the stock by itself. When something runs low, the purchase order is ready for your approval.',
  faq: [
    { question: 'How much does it cost?', answer: 'It depends on how many products and godowns you have. You get a written estimate before you commit.' },
    { question: 'Can it order from suppliers by itself?', answer: 'It can prepare the order. We suggest that a person approves it, because prices and demand change.' },
    { question: 'I use Tally or another billing program. Will it connect?', answer: 'It depends on the program and version. We check that first and tell you honestly what can be connected.' },
    { question: 'We have two godowns. Is that possible?', answer: 'Yes. Stock can be counted separately for each place, with transfers between them.' },
    { question: 'Do I have to count everything before starting?', answer: 'A first count helps. We can start with your fastest-selling products and add the rest later.' },
    outsideAhmedabad('set up stock and order systems'),
  ],
  related: [
    { label: 'Automatic business reports', to: '/solutions/crm-erp/automatic-business-reports' },
    { label: 'Web apps and client portals', to: '/solutions/websites-web-apps/web-apps-client-portals' },
  ],
};
