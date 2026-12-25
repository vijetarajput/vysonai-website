import { pageSeo, type PageSeo } from '@/lib/pageSeo';

export type DemoMessage = {
  from: 'ai' | 'customer';
  text: string;
  /** A detail the assistant notes down as soon as this message is sent. */
  fact?: { label: string; value: string };
};

export type DemoScenario = {
  id: string;
  label: string;
  icon: string;
  business: string;
  messages: DemoMessage[];
  outcome: { icon: string; title: string; detail: string };
};

export type PageContent = {
  seo: PageSeo;
  eyebrow: string;
  title: [string, string];
  intro: string;
  faq: { question: string; answer: string }[];
  related: { label: string; to: string }[];
};

export type ServiceContent = PageContent & {
  channel: 'call' | 'whatsapp';
  scenarios: DemoScenario[];
  /** The four stages lit up under the demo: start, reply, details noted, outcome. */
  stages: { icon: string; label: string }[];
};

export const aiReceptionist: ServiceContent = {
  seo: pageSeo.aiReceptionist,
  channel: 'call',
  eyebrow: 'AI Receptionist',
  title: ['AI receptionist', 'for your business.'],
  intro:
    'It answers your calls when you are busy or closed, notes who called and why, and books the next step.',
  scenarios: [
    {
      id: 'clinic',
      label: 'Clinic',
      icon: 'ri-stethoscope-line',
      business: 'City Clinic',
      messages: [
        { from: 'ai', text: 'Good evening, City Clinic. How can I help?' },
        { from: 'customer', text: 'I need an appointment for tomorrow.', fact: { label: 'Reason', value: 'Appointment' } },
        { from: 'ai', text: 'Sure. Morning or evening?' },
        { from: 'customer', text: 'Evening, around 6. I am Riya.', fact: { label: 'Name', value: 'Riya' } },
        { from: 'ai', text: 'Thank you, Riya. You are booked for 6 PM tomorrow.', fact: { label: 'Time', value: '6:00 PM' } },
      ],
      outcome: { icon: 'ri-calendar-check-line', title: 'Appointment booked', detail: 'Tomorrow, 6:00 PM' },
    },
    {
      id: 'showroom',
      label: 'Showroom',
      icon: 'ri-store-2-line',
      business: 'Home Furniture',
      messages: [
        { from: 'ai', text: 'Hello, Home Furniture. How can I help?' },
        { from: 'customer', text: 'Are you open on Sunday?' },
        { from: 'ai', text: 'Yes, 11 AM to 7 PM. What are you looking for?' },
        { from: 'customer', text: 'A sofa for my living room.', fact: { label: 'Reason', value: 'Sofa' } },
        { from: 'ai', text: 'Shall our sales person call you? Your name, please?' },
        { from: 'customer', text: 'Yes, call me at 5. Amit.', fact: { label: 'Name', value: 'Amit' } },
      ],
      outcome: { icon: 'ri-phone-line', title: 'Call back set', detail: 'Today, 5:00 PM' },
    },
    {
      id: 'property',
      label: 'Property',
      icon: 'ri-building-line',
      business: 'Skyline Homes',
      messages: [
        { from: 'ai', text: 'Hello, Skyline Homes. How can I help?' },
        { from: 'customer', text: 'Is the 2 BHK still available?', fact: { label: 'Reason', value: '2 BHK' } },
        { from: 'ai', text: 'Yes, it is. Would you like to visit the site?' },
        { from: 'customer', text: 'Saturday morning works. This is Neha.', fact: { label: 'Name', value: 'Neha' } },
        { from: 'ai', text: 'Done, Neha. See you on Saturday at 11 AM.', fact: { label: 'Time', value: '11:00 AM' } },
      ],
      outcome: { icon: 'ri-map-pin-line', title: 'Site visit booked', detail: 'Saturday, 11:00 AM' },
    },
  ],
  stages: [
    { icon: 'ri-phone-line', label: 'Call comes in' },
    { icon: 'ri-robot-2-line', label: 'AI answers' },
    { icon: 'ri-file-list-3-line', label: 'Details noted' },
    { icon: 'ri-calendar-check-line', label: 'Next step booked' },
  ],
  faq: [
    {
      question: 'How much does an AI receptionist cost?',
      answer: 'It depends on your calls. After a free call you get a written estimate before you commit.',
    },
    {
      question: 'Can it speak Hindi or Gujarati?',
      answer:
        'It depends on the voice system chosen for you. We test your callers’ languages with real examples before launch, so you hear it first.',
    },
    {
      question: 'Do I need a new phone number?',
      answer: 'Usually not. It can work with your existing number, or only after working hours.',
    },
    {
      question: 'What if a caller wants a person?',
      answer: 'The call goes to your team, or the caller’s details are saved for a call back.',
    },
    {
      question: 'Do you work outside Ahmedabad?',
      answer: 'Yes. We are based in Ahmedabad and set up AI receptionists for small businesses in Gujarat and every other part of India.',
    },
  ],
  related: [
    { label: 'WhatsApp automation', to: '/solutions/automation/whatsapp-automation' },
    { label: 'AI receptionist guide', to: '/blog/ai-receptionist-for-small-business-india' },
  ],
};

export const whatsappAutomation: ServiceContent = {
  seo: pageSeo.whatsappAutomation,
  channel: 'whatsapp',
  eyebrow: 'WhatsApp Automation',
  title: ['WhatsApp automation', 'for your business.'],
  intro:
    'Customers get an instant reply, every enquiry is saved, and follow-ups go out on time.',
  scenarios: [
    {
      id: 'jewellery',
      label: 'Jewellery',
      icon: 'ri-vip-diamond-line',
      business: 'Your Jewellery Store',
      messages: [
        { from: 'customer', text: 'Hi, gold ring dekhni hai', fact: { label: 'Wants', value: 'Gold ring' } },
        { from: 'ai', text: 'Namaste! Daily wear ke liye ya function ke liye?' },
        { from: 'customer', text: 'Function. Budget 50 hazaar', fact: { label: 'Budget', value: '₹50,000' } },
        { from: 'ai', text: 'Badhiya. Store par designs dekhne kab aayenge?' },
        { from: 'customer', text: 'Saturday 4 baje', fact: { label: 'Visit', value: 'Sat, 4 PM' } },
        { from: 'ai', text: 'Done! Saturday 4 baje milte hain.' },
      ],
      outcome: { icon: 'ri-calendar-check-line', title: 'Store visit booked', detail: 'Saturday, 4:00 PM' },
    },
    {
      id: 'trader',
      label: 'Trader',
      icon: 'ri-truck-line',
      business: 'Your Trading Company',
      messages: [
        { from: 'customer', text: 'Need 200 steel bottles', fact: { label: 'Item', value: '200 bottles' } },
        { from: 'ai', text: 'Sure. Which city should we deliver to?' },
        { from: 'customer', text: 'Surat', fact: { label: 'City', value: 'Surat' } },
        { from: 'ai', text: 'And when do you need them?' },
        { from: 'customer', text: 'Within 10 days', fact: { label: 'Needed', value: '10 days' } },
        { from: 'ai', text: 'Thank you. Our sales team will send your quote.' },
      ],
      outcome: { icon: 'ri-notification-3-line', title: 'Sales team alerted', detail: 'Quote request, Surat' },
    },
    {
      id: 'salon',
      label: 'Salon',
      icon: 'ri-scissors-line',
      business: 'Your Salon',
      messages: [
        { from: 'customer', text: 'Can I get a haircut today?', fact: { label: 'Wants', value: 'Haircut' } },
        { from: 'ai', text: 'Yes! 4 PM or 6 PM?' },
        { from: 'customer', text: '6 PM. Karan here', fact: { label: 'Name', value: 'Karan' } },
        { from: 'ai', text: 'Booked for 6 PM, Karan. I will remind you at 5.', fact: { label: 'Time', value: '6:00 PM' } },
      ],
      outcome: { icon: 'ri-alarm-line', title: 'Reminder scheduled', detail: 'Today, 5:00 PM' },
    },
  ],
  stages: [
    { icon: 'ri-whatsapp-line', label: 'Message arrives' },
    { icon: 'ri-robot-2-line', label: 'AI replies' },
    { icon: 'ri-user-add-line', label: 'Lead saved' },
    { icon: 'ri-calendar-check-line', label: 'Follow-up set' },
  ],
  faq: [
    {
      question: 'How much does WhatsApp automation cost?',
      answer:
        'It depends on your messages and what we connect. WhatsApp also charges for some business messages. You get a written estimate before you commit.',
    },
    {
      question: 'Can I keep my current WhatsApp number?',
      answer: 'Often yes. We check first, because moving a number can change how you use it on your phone.',
    },
    {
      question: 'Can my team still reply?',
      answer: 'Yes. Your team can take over any chat, and unusual messages are passed to a person.',
    },
    {
      question: 'AI chatbot or WhatsApp bot: what is the difference?',
      answer: 'A basic bot follows fixed menus. An AI chatbot understands what the customer types. We can combine both on WhatsApp.',
    },
    {
      question: 'Do you work outside Ahmedabad?',
      answer: 'Yes. We are based in Ahmedabad and set up WhatsApp automation for small businesses in Gujarat and every other part of India.',
    },
  ],
  related: [
    { label: 'AI receptionist', to: '/solutions/automation/ai-receptionist' },
    { label: 'CRM & ERP solutions', to: '/solutions/crm-erp' },
  ],
};

/** The events of a window demo: what happened, and the detail it adds to the notes card. */
export const events = (...items: [text: string, label?: string, value?: string][]): DemoMessage[] =>
  items.map(([text, label, value]) => ({ from: 'ai', text, ...(label && value ? { fact: { label, value } } : {}) }));

export const outsideAhmedabad = (work: string) => ({
  question: 'Do you work outside Ahmedabad?',
  answer: `Yes. We are based in Ahmedabad and ${work} for businesses in Gujarat and every other part of India.`,
});
