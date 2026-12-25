import { pageSeo } from '@/lib/pageSeo';
import type { DemoScenario, PageContent } from './content';

export type ProductKind = 'ring' | 'sofa' | 'mug' | 'dumbbell';

export type WebsiteScenario = DemoScenario & {
  product: ProductKind;
  headline: string;
  button: string;
  domain: string;
  /** Page background, text and button colour of the example site. */
  theme: { background: string; text: string; accent: string; onAccent: string };
  /** Product colour at the start, and after the assistant has shown the other option. */
  colors: [string, string];
};

/** The product takes its second colour once the assistant's first answer is shown. */
export const COLOR_CHANGE_AFTER = 2;

export const websiteScenarios: WebsiteScenario[] = [
  {
    id: 'jewellery',
    label: 'Jewellery',
    icon: 'ri-vip-diamond-line',
    business: 'Your Jewellery Store',
    domain: 'your-jewellery-store.com',
    headline: 'Rings for every day',
    button: 'Book a store visit',
    product: 'ring',
    theme: { background: 'linear-gradient(150deg, #3a0f1f, #1c0710)', text: '#fdf3e7', accent: '#e9bf72', onAccent: '#2a0b16' },
    colors: ['#f0b64a', '#e8ebf0'],
    messages: [
      { from: 'customer', text: 'Can I see this in white gold?' },
      { from: 'ai', text: 'Yes, here it is. Shall I send you the price?' },
      { from: 'customer', text: 'Yes please. I am Riya.' },
      { from: 'ai', text: 'Thank you, Riya. The store will message you today.' },
    ],
    outcome: { icon: 'ri-user-add-line', title: 'Enquiry saved', detail: 'Riya, white gold ring' },
  },
  {
    id: 'interior',
    label: 'Interior',
    icon: 'ri-sofa-line',
    business: 'Your Interior Studio',
    domain: 'your-interior-studio.com',
    headline: 'Homes that feel like you',
    button: 'See our projects',
    product: 'sofa',
    theme: { background: 'linear-gradient(150deg, #f4ece1, #dccbb6)', text: '#33261b', accent: '#7a4a2b', onAccent: '#ffffff' },
    colors: ['#c98a5e', '#2f7a63'],
    messages: [
      { from: 'customer', text: 'How would this sofa look in green?' },
      { from: 'ai', text: 'Like this! Which city is your home in?' },
      { from: 'customer', text: 'Vadodara, a 2 BHK. This is Neha.' },
      { from: 'ai', text: 'Lovely, Neha. Our designer will call you tomorrow.' },
    ],
    outcome: { icon: 'ri-phone-line', title: 'Designer call set', detail: 'Neha, 2 BHK in Vadodara' },
  },
  {
    id: 'tableware',
    label: 'Kitchen',
    icon: 'ri-cup-line',
    business: 'Your Tableware Brand',
    domain: 'your-tableware-brand.com',
    headline: 'Made for daily chai',
    button: 'Shop the range',
    product: 'mug',
    theme: { background: 'linear-gradient(150deg, #dcefee, #a9d2d0)', text: '#0e3435', accent: '#0f5f60', onAccent: '#ffffff' },
    colors: ['#f6f1e7', '#2f62c9'],
    messages: [
      { from: 'customer', text: 'Does this mug come in blue?' },
      { from: 'ai', text: 'Yes, like this. How many do you need?' },
      { from: 'customer', text: '60 for my cafe. Amit here.' },
      { from: 'ai', text: 'Great, Amit. We will send a bulk price today.' },
    ],
    outcome: { icon: 'ri-shopping-bag-line', title: 'Bulk order enquiry', detail: 'Amit, 60 blue mugs' },
  },
  {
    id: 'gym',
    label: 'Gym',
    icon: 'ri-run-line',
    business: 'Your Gym',
    domain: 'your-gym.com',
    headline: 'Stronger every week',
    button: 'Start a free trial',
    product: 'dumbbell',
    theme: { background: 'linear-gradient(150deg, #1d2126, #0b0d10)', text: '#ffffff', accent: '#ff7a1a', onAccent: '#1a0d02' },
    colors: ['#ff7a1a', '#ff7a1a'],
    messages: [
      { from: 'customer', text: 'Do you have a morning batch?' },
      { from: 'ai', text: 'Yes, 6 AM and 7 AM. Want a free trial?' },
      { from: 'customer', text: '7 AM tomorrow. I am Karan.' },
      { from: 'ai', text: 'Booked, Karan. See you at 7.' },
    ],
    outcome: { icon: 'ri-calendar-check-line', title: 'Free trial booked', detail: 'Karan, tomorrow 7 AM' },
  },
];

export const websiteStages = [
  { icon: 'ri-global-line', label: 'Visitor opens site' },
  { icon: 'ri-box-3-line', label: 'Product in 3D' },
  { icon: 'ri-robot-2-line', label: 'AI answers' },
  { icon: 'ri-user-add-line', label: 'Enquiry saved' },
];

export const threeDWebsites: PageContent = {
  seo: pageSeo.threeDWebsites,
  eyebrow: '3D AI Websites',
  title: ['3D websites', 'that talk to visitors.'],
  intro:
    'Visitors turn your product around, see it in another colour and ask questions. The AI answers and saves the enquiry.',
  faq: [
    {
      question: 'How much does a 3D website cost?',
      answer: 'It depends on how many products you want in 3D and what the AI should handle. You get a written estimate before you commit.',
    },
    {
      question: 'Will 3D make my website slow?',
      answer: 'We keep the 3D light and load it after the page itself, then test on ordinary phones before launch.',
    },
    {
      question: 'Do I need 3D files of my products?',
      answer: 'No. If you have them, we use them. If not, we discuss which products are worth modelling and start with a few.',
    },
    {
      question: 'What can the AI on the website answer?',
      answer: 'What you give it: products, prices, timings, common questions. Anything it is not sure about goes to your team.',
    },
    {
      question: 'Can you add this to my current website?',
      answer: 'Often yes. We look at how your site is built first, then tell you whether to add to it or rebuild.',
    },
    {
      question: 'Do you work outside Ahmedabad?',
      answer: 'Yes. We are based in Ahmedabad and build websites for businesses in Gujarat and every other part of India.',
    },
  ],
  related: [
    { label: 'All website solutions', to: '/solutions/websites-web-apps' },
    { label: 'WhatsApp automation', to: '/solutions/automation/whatsapp-automation' },
  ],
};
