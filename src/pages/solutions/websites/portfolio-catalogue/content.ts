import { pageSeo } from '@/lib/pageSeo';
import { events, outsideAhmedabad, type DemoScenario, type PageContent } from '@/pages/solutions/services/content';

export type Catalogue = DemoScenario & {
  domain: string;
  filters: string[];
  /** Position in `filters` of the one the visitor taps. */
  filter: number;
  items: { name: string; group: string; icon: string; colors: [string, string] }[];
  /** Position in `items` of the one the visitor opens. */
  opened: number;
  detail: string;
  button: string;
  /** Cloth is shown as woven fabric. Other products get their icon. */
  fabric?: boolean;
};

export const scenarios: Catalogue[] = [
  {
    id: 'sarees',
    label: 'Sarees',
    icon: 'ri-t-shirt-line',
    business: 'Your Saree Store',
    domain: 'your-saree-store.com',
    filters: ['All', 'Silk', 'Cotton'],
    filter: 1,
    items: [
      { name: 'Ruby silk', group: 'Silk', icon: 'ri-flower-line', colors: ['#a3123f', '#5c0a2b'] },
      { name: 'Sky cotton', group: 'Cotton', icon: 'ri-leaf-line', colors: ['#6fa8d6', '#2f6aa0'] },
      { name: 'Peacock silk', group: 'Silk', icon: 'ri-seedling-line', colors: ['#0f8a83', '#0b4a63'] },
      { name: 'Haldi cotton', group: 'Cotton', icon: 'ri-sun-line', colors: ['#e6ad2e', '#b06f12'] },
      { name: 'Wine silk', group: 'Silk', icon: 'ri-plant-line', colors: ['#6d2150', '#32102b'] },
      { name: 'Rose cotton', group: 'Cotton', icon: 'ri-flower-line', colors: ['#e08a9b', '#b2516c'] },
    ],
    opened: 2,
    detail: 'Pure silk with a zari border',
    fabric: true,
    button: 'Ask the price',
    messages: events(
      ['A visitor opens the collection', 'Came from', 'Instagram'],
      ['She taps Silk to narrow it down', 'Filter', 'Silk'],
      ['She opens the peacock saree', 'Liked', 'Peacock silk'],
      ['She taps “Ask the price”'],
      ['WhatsApp opens with the saree’s name in it'],
    ),
    outcome: { icon: 'ri-whatsapp-line', title: 'Price asked', detail: 'Peacock silk saree' },
  },
  {
    id: 'architect',
    label: 'Architect',
    icon: 'ri-ruler-2-line',
    business: 'Your Design Studio',
    domain: 'your-design-studio.com',
    filters: ['All', 'Homes', 'Offices'],
    filter: 1,
    items: [
      { name: 'Courtyard house', group: 'Homes', icon: 'ri-home-4-line', colors: ['#c58e63', '#7b4a2c'] },
      { name: 'Bank office', group: 'Offices', icon: 'ri-building-line', colors: ['#6f7f92', '#36424f'] },
      { name: 'Garden villa', group: 'Homes', icon: 'ri-home-heart-line', colors: ['#6c9a66', '#2f5a3b'] },
      { name: 'Tech studio', group: 'Offices', icon: 'ri-computer-line', colors: ['#5b6fc0', '#2b3777'] },
      { name: 'City flat', group: 'Homes', icon: 'ri-building-4-line', colors: ['#b7a48c', '#6d5c48'] },
      { name: 'Clinic lobby', group: 'Offices', icon: 'ri-hospital-line', colors: ['#58a5a5', '#236063'] },
    ],
    opened: 0,
    detail: 'Four bedrooms around an open court',
    button: 'Discuss a home like this',
    messages: events(
      ['A family looks through the projects', 'Came from', 'Google'],
      ['They keep only homes on the screen', 'Filter', 'Homes'],
      ['They open the courtyard house', 'Liked', 'Courtyard'],
      ['They ask about a home like this'],
      ['The studio sees which project they liked'],
    ),
    outcome: { icon: 'ri-chat-check-line', title: 'New project enquiry', detail: 'Liked: Courtyard house' },
  },
  {
    id: 'lights',
    label: 'Lights',
    icon: 'ri-lightbulb-line',
    business: 'Your Lighting Brand',
    domain: 'your-lighting-brand.com',
    filters: ['All', 'Hanging', 'Table'],
    filter: 2,
    items: [
      { name: 'Brass bell', group: 'Hanging', icon: 'ri-notification-3-line', colors: ['#c79a3b', '#7d5a17'] },
      { name: 'Reading lamp', group: 'Table', icon: 'ri-lightbulb-line', colors: ['#38618c', '#1b3350'] },
      { name: 'Paper moon', group: 'Hanging', icon: 'ri-moon-line', colors: ['#a7a1c9', '#5d5688'] },
      { name: 'Clay glow', group: 'Table', icon: 'ri-lightbulb-flash-line', colors: ['#c0613d', '#74301a'] },
      { name: 'Star cluster', group: 'Hanging', icon: 'ri-star-line', colors: ['#4c5a78', '#232c42'] },
      { name: 'Night cube', group: 'Table', icon: 'ri-lightbulb-line', colors: ['#3d8577', '#1b473f'] },
    ],
    opened: 3,
    detail: 'Handmade clay, warm light',
    button: 'Send to a dealer',
    messages: events(
      ['A dealer opens the catalogue link', 'Came from', 'WhatsApp'],
      ['He looks at table lamps only', 'Filter', 'Table'],
      ['He opens Clay glow', 'Liked', 'Clay glow'],
      ['He asks for the dealer price'],
      ['Sales gets the product and his number'],
    ),
    outcome: { icon: 'ri-price-tag-3-line', title: 'Dealer enquiry', detail: 'Clay glow lamp' },
  },
];

export const stages = [
  { icon: 'ri-gallery-line', label: 'Opens collection' },
  { icon: 'ri-filter-3-line', label: 'Finds a match' },
  { icon: 'ri-heart-3-line', label: 'Likes one' },
  { icon: 'ri-chat-check-line', label: 'Asks about it' },
];

export const portfolioCatalogue: PageContent = {
  seo: pageSeo.portfolioCatalogue,
  eyebrow: 'Portfolio & Catalogue Websites',
  title: ['Show your work.', 'Let them pick.'],
  intro: 'Your products or projects in one clean gallery. Visitors filter, open what they like and ask you about that exact piece.',
  faq: [
    {
      question: 'How much does a catalogue website cost?',
      answer: 'It depends on how many products or projects you have and how they are grouped. You get a written estimate before you commit.',
    },
    { question: 'Can I add new products myself?', answer: 'Yes. You add a photo, a name and a group, and it appears in the gallery.' },
    {
      question: 'Do I have to show prices?',
      answer: 'No. You can show prices, hide them, or let people ask on WhatsApp with the product name already filled in.',
    },
    {
      question: 'My photos are only on my phone. Will they work?',
      answer: 'Often yes. We check them first and tell you which ones need to be taken again, and how.',
    },
    { question: 'Can people pay on the website?', answer: 'If you want to sell online, we can plan payments too. Many businesses start with enquiries and add it later.' },
    outsideAhmedabad('build catalogue websites'),
  ],
  related: [
    { label: '3D AI websites', to: '/solutions/websites-web-apps/3d-ai-websites' },
    { label: 'WhatsApp automation', to: '/solutions/automation/whatsapp-automation' },
  ],
};
