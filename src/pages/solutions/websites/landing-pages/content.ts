import { pageSeo } from '@/lib/pageSeo';
import { events, outsideAhmedabad, type DemoScenario, type PageContent } from '@/pages/solutions/services/content';

export type AdPage = DemoScenario & {
  domain: string;
  ad: { text: string; colors: [string, string] };
  headline: string;
  offer: string;
  button: string;
  form: { name: string; phone: string };
};

export const scenarios: AdPage[] = [
  {
    id: 'coaching',
    label: 'Coaching',
    icon: 'ri-graduation-cap-line',
    business: 'Your Coaching Class',
    domain: 'your-coaching-class.com/new-batch',
    ad: { text: 'New NEET batch from Monday', colors: ['#3b5bdb', '#1c2f7c'] },
    headline: 'NEET batch starts Monday',
    offer: 'First class is free',
    button: 'Book my seat',
    form: { name: 'Isha', phone: '98xxx xxx21' },
    messages: events(
      ['Isha sees your ad on Instagram', 'Came from', 'Instagram ad'],
      ['The page repeats the ad’s promise', 'Offer', 'Free class'],
      ['One page, one button, nothing to search'],
      ['She leaves her name and number', 'Name', 'Isha'],
      ['You know which ad brought her'],
    ),
    outcome: { icon: 'ri-user-add-line', title: 'Seat booked', detail: 'Isha, free class' },
  },
  {
    id: 'property',
    label: 'Property',
    icon: 'ri-building-line',
    business: 'Your Property Project',
    domain: 'your-project.com/site-visit',
    ad: { text: '2 BHK homes near the metro', colors: ['#c2703d', '#6b3216'] },
    headline: '2 BHK near the metro',
    offer: 'Site visit with pick-up',
    button: 'Plan a visit',
    form: { name: 'Farhan', phone: '97xxx xxx08' },
    messages: events(
      ['Farhan taps your Facebook ad', 'Came from', 'Facebook ad'],
      ['He sees the same homes as in the ad', 'Offer', 'Site visit'],
      ['Location and price range come first'],
      ['He picks a visit for Sunday', 'Name', 'Farhan'],
      ['Sales calls him to confirm the time'],
    ),
    outcome: { icon: 'ri-map-pin-line', title: 'Site visit planned', detail: 'Farhan, Sunday' },
  },
  {
    id: 'festival',
    label: 'Festival offer',
    icon: 'ri-gift-line',
    business: 'Your Sweets Shop',
    domain: 'your-sweets-shop.com/diwali-boxes',
    ad: { text: 'Diwali boxes for your office', colors: ['#c9971f', '#7a4b09'] },
    headline: 'Diwali boxes for offices',
    offer: 'Your logo on every box',
    button: 'Get the price list',
    form: { name: 'Meena', phone: '99xxx xxx54' },
    messages: events(
      ['Meena finds you in a Google ad', 'Came from', 'Google ad'],
      ['The page is only about office boxes', 'Offer', 'Logo on box'],
      ['She sees sizes and the last order date'],
      ['She asks for the price list', 'Name', 'Meena'],
      ['The list goes out while she is interested'],
    ),
    outcome: { icon: 'ri-price-tag-3-line', title: 'Price list requested', detail: 'Meena, office boxes' },
  },
];

export const stages = [
  { icon: 'ri-megaphone-line', label: 'Taps the ad' },
  { icon: 'ri-pages-line', label: 'Page matches' },
  { icon: 'ri-edit-line', label: 'Fills the form' },
  { icon: 'ri-user-add-line', label: 'Lead is yours' },
];

export const landingPages: PageContent = {
  seo: pageSeo.landingPages,
  eyebrow: 'Landing Pages for Ads',
  title: ['One ad. One page.', 'One clear button.'],
  intro: 'When someone taps your ad, they land on a page about that offer only, so they do not get lost on your website.',
  faq: [
    { question: 'How much does a landing page cost?', answer: 'It depends on the design and what the form connects to. You get a written estimate before you commit.' },
    {
      question: 'Why not send people to my homepage?',
      answer: 'A homepage talks about everything. Someone who tapped an ad wants that one offer, so a page about it is easier to act on.',
    },
    { question: 'Do you run the ads too?', answer: 'We build the page and connect the leads. If you already have someone running ads, we work with them.' },
    { question: 'Can I see which ad brought a lead?', answer: 'Yes. Each form entry can carry the name of the ad or campaign it came from.' },
    { question: 'Do you promise a number of leads?', answer: 'No. That depends on your offer, budget and market. We measure what happens on the page and improve it with you.' },
    outsideAhmedabad('build landing pages'),
  ],
  related: [
    { label: 'Meta ads lead automation', to: '/solutions/automation/meta-ads-lead-automation' },
    { label: 'Business websites', to: '/solutions/websites-web-apps/business-websites' },
  ],
};
