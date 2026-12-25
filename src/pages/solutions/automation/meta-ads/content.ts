import { pageSeo } from '@/lib/pageSeo';
import { events, outsideAhmedabad, type DemoScenario, type PageContent } from '@/pages/solutions/services/content';

export type LeadAd = DemoScenario & {
  ad: { text: string; colors: [string, string] };
  lead: { name: string; label: string; owner: string };
  /** Leads already in the list. */
  earlier: { name: string; label: string }[];
};

export const scenarios: LeadAd[] = [
  {
    id: 'fitness',
    label: 'Fitness',
    icon: 'ri-run-line',
    business: 'Your Fitness Studio',
    ad: { text: 'Free trial week', colors: ['#d9480f', '#7a2205'] },
    lead: { name: 'Karan', label: 'Morning batch', owner: 'Sana' },
    earlier: [
      { name: 'Divya', label: 'Yoga' },
      { name: 'Joseph', label: 'Evening batch' },
    ],
    messages: events(
      ['Karan taps your Instagram ad', 'Ad', 'Free trial week'],
      ['He sends the form inside Instagram'],
      ['The lead is saved and labelled', 'Label', 'Morning batch'],
      ['Sana gets a message to call him', 'Goes to', 'Sana'],
      ['Sana calls while he still remembers'],
    ),
    outcome: { icon: 'ri-phone-line', title: 'Lead contacted', detail: 'Karan, trial on Monday' },
  },
  {
    id: 'homes',
    label: 'Homes',
    icon: 'ri-home-4-line',
    business: 'Your Property Office',
    ad: { text: '3 BHK, ready to move', colors: ['#2f7d5b', '#123f2c'] },
    lead: { name: 'Mehul', label: 'Budget ₹80 lakh', owner: 'Farhan' },
    earlier: [
      { name: 'Kiran', label: 'Budget ₹50 lakh' },
      { name: 'Tanvi', label: 'On rent' },
    ],
    messages: events(
      ['Mehul taps your Facebook ad', 'Ad', '3 BHK homes'],
      ['He picks his budget in the form'],
      ['The lead is sorted by budget', 'Label', '₹80 lakh'],
      ['It goes to Farhan, who sells 3 BHK', 'Goes to', 'Farhan'],
      ['Farhan fixes a visit the same day'],
    ),
    outcome: { icon: 'ri-map-pin-line', title: 'Site visit fixed', detail: 'Mehul, today 6 PM' },
  },
  {
    id: 'study',
    label: 'Study abroad',
    icon: 'ri-earth-line',
    business: 'Your Study Consultancy',
    ad: { text: 'Study in Canada', colors: ['#c92a4b', '#5f0f22'] },
    lead: { name: 'Pooja', label: 'Canada, 2027', owner: 'Rohan' },
    earlier: [
      { name: 'Sameer', label: 'Germany' },
      { name: 'Isha', label: 'Australia' },
    ],
    messages: events(
      ['Pooja taps your Instagram ad', 'Ad', 'Study in Canada'],
      ['She sends her marks and year'],
      ['The lead is labelled by country', 'Label', 'Canada, 2027'],
      ['Rohan is told to call her', 'Goes to', 'Rohan'],
      ['No call by evening? He is reminded again'],
    ),
    outcome: { icon: 'ri-calendar-check-line', title: 'Counselling booked', detail: 'Pooja, Saturday' },
  },
];

export const stages = [
  { icon: 'ri-megaphone-line', label: 'Ad is tapped' },
  { icon: 'ri-edit-line', label: 'Form is sent' },
  { icon: 'ri-price-tag-3-line', label: 'Lead is sorted' },
  { icon: 'ri-phone-line', label: 'Team calls' },
];

export const metaAds: PageContent = {
  seo: pageSeo.metaAds,
  eyebrow: 'Meta Ads Lead Automation',
  title: ['Your ad gets a lead.', 'Your team gets a call list.'],
  intro: 'Leads from Facebook and Instagram go straight to the right person, with a label and a reminder. No more downloading sheets.',
  faq: [
    { question: 'How much does it cost?', answer: 'It depends on your forms and what we connect. Your ad budget is paid to Meta separately. You get a written estimate before you commit.' },
    { question: 'Do you also run the ads?', answer: 'This service starts when the lead arrives. If someone already runs your ads, they can continue, and we connect the leads.' },
    { question: 'How fast does the lead reach us?', answer: 'It is sent on as soon as Meta passes on the form, so your team can call while the person still remembers the ad.' },
    { question: 'Can the lead get a WhatsApp reply automatically?', answer: 'Yes, if you use WhatsApp Business messaging and the person agreed to it in the form.' },
    { question: 'We do not have a CRM. Does it still work?', answer: 'Yes. We can start with a simple shared list and move to a CRM when you need one.' },
    outsideAhmedabad('connect ad leads'),
  ],
  related: [
    { label: 'Landing pages for ads', to: '/solutions/websites-web-apps/landing-pages' },
    { label: 'WhatsApp automation', to: '/solutions/automation/whatsapp-automation' },
  ],
};
