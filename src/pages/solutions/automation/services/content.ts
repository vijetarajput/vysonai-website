import { pageSeo, type PageSeo } from '@/lib/pageSeo';

type Item = { icon: string; title: string; text: string };

export type ServiceContent = {
  seo: PageSeo;
  eyebrow: string;
  title: [string, string];
  intro: string;
  imageAlt: string;
  badge: { icon: string; label: string; meta: string };
  chips: { value: string; label: string }[];
  watermark: string;
  work: { heading: string; text: string; bullets: string[]; flow: string[]; flowNote: string };
  uses: { heading: string; text: string; items: Item[] };
  setup: { heading: string; text: string; steps: { title: string; text: string }[] };
  faq: { question: string; answer: string }[];
  related: { label: string; to: string }[];
  cta: { title: string; text: string; secondaryLabel: string; secondaryTo: string };
};

export const aiReceptionist: ServiceContent = {
  seo: pageSeo.aiReceptionist,
  eyebrow: 'AI Receptionist',
  title: ['AI receptionist', 'in Ahmedabad.'],
  intro:
    'Based in Ahmedabad, VYSON AI sets up AI receptionists for businesses across Gujarat and India. Calls are answered when your team is busy or closed, the caller’s details are written down, and appointments are requested without anyone waiting on hold.',
  imageAlt: 'AI receptionist workflow connecting calls, messages and customer leads',
  badge: { icon: 'ri-phone-line', label: 'Calls answered', meta: 'day · night · holidays' },
  chips: [
    { value: '2 to 4', label: 'weeks typical' },
    { value: 'Demo', label: 'before you pay' },
    { value: 'Human', label: 'handover kept' },
  ],
  watermark: 'R',
  work: {
    heading: 'What the AI receptionist does on a call',
    text: 'It is a voice assistant on your business phone line. The caller simply talks, the way they would to a person at your front desk.',
    bullets: [
      'Answers incoming calls during and outside working hours',
      'Replies to the questions you have approved, such as timings, location and services',
      'Notes the caller’s name, number and reason for calling',
      'Helps schedule appointments and sends your team a written summary',
    ],
    flow: ['Call comes in', 'Greets and answers', 'Captures details', 'Books or hands over'],
    flowNote: 'If it is unsure, it does not guess. The call goes to your team.',
  },
  uses: {
    heading: 'Where it helps a local business',
    text: 'It is most useful where the same few people serve customers and pick up the phone.',
    items: [
      {
        icon: 'ri-stethoscope-line',
        title: 'Clinics',
        text: 'Appointment requests and timing questions are handled while the front desk looks after patients.',
      },
      {
        icon: 'ri-store-2-line',
        title: 'Showrooms and shops',
        text: 'Callers get opening hours and location, and product enquiries are noted for a call back.',
      },
      {
        icon: 'ri-building-line',
        title: 'Property and interiors',
        text: 'Enquiries that arrive during a site visit are saved with the caller’s need and number.',
      },
      {
        icon: 'ri-graduation-cap-line',
        title: 'Classes and institutes',
        text: 'Batch, timing and admission questions are answered the same way every time.',
      },
    ],
  },
  setup: {
    heading: 'How we set it up',
    text: 'You hear it working with your own questions before it answers a real customer.',
    steps: [
      { title: 'Free 30-minute call', text: 'We look at which calls you miss, when you miss them and what callers usually ask.' },
      { title: 'A demo for your business', text: 'You call the assistant yourself and tell us what to change in its answers.' },
      { title: 'Launch and tune', text: 'It goes live with a fallback to your team. We review what it missed and improve it.' },
    ],
  },
  faq: [
    {
      question: 'Can the AI receptionist speak Hindi or Gujarati?',
      answer:
        'It depends on the voice system chosen for your setup. We check which languages your callers use and test them with real examples before launch, so you can hear the quality and decide.',
    },
    {
      question: 'Do I need a new phone number?',
      answer:
        'Usually not. In most setups the assistant works with your existing number, or takes calls only after working hours. We agree this with you before anything is switched on.',
    },
    {
      question: 'How much does an AI receptionist cost?',
      answer:
        'It depends on how many calls you get and what the assistant has to do. After the free call you get a written scope and estimate, so you know the cost before you commit.',
    },
    {
      question: 'Do you work with businesses outside Ahmedabad?',
      answer:
        'Yes. We are based in Ahmedabad and set up AI receptionists for small businesses across Gujarat and the rest of India. It starts with the same free 30-minute call, wherever you are.',
    },
    {
      question: 'What happens when a caller wants to talk to a person?',
      answer: 'The call is passed to your team, or the caller’s details are saved for a call back. It never refuses to hand over.',
    },
  ],
  related: [
    { label: 'WhatsApp automation in Ahmedabad', to: '/solutions/automation/whatsapp-automation' },
    { label: 'Guide: AI receptionist for small business in India', to: '/blog/ai-receptionist-for-small-business-india' },
    { label: 'Guide: how an AI receptionist handles a call', to: '/blog/how-an-ai-receptionist-helps-small-businesses-never-miss-a-call' },
  ],
  cta: {
    title: 'Tell us which calls you are missing.',
    text: 'We will look at when your phone goes unanswered and tell you honestly whether an AI receptionist is worth it for your business.',
    secondaryLabel: 'See all automation',
    secondaryTo: '/solutions/automation',
  },
};

export const whatsappAutomation: ServiceContent = {
  seo: pageSeo.whatsappAutomation,
  eyebrow: 'WhatsApp Automation',
  title: ['WhatsApp automation', 'company in Ahmedabad.'],
  intro:
    'Based in Ahmedabad, VYSON AI builds WhatsApp automation for businesses across Gujarat and India. Common questions get an instant reply, every enquiry is saved, and follow-ups go out on time, while your team steps in whenever a person is needed.',
  imageAlt: 'WhatsApp automation workflow connecting chat messages, customer leads and follow-ups',
  badge: { icon: 'ri-whatsapp-line', label: 'Instant replies', meta: 'enquiry · follow-up · crm' },
  chips: [
    { value: '2 to 4', label: 'weeks typical' },
    { value: 'Demo', label: 'before you pay' },
    { value: 'Human', label: 'handover kept' },
  ],
  watermark: 'W',
  work: {
    heading: 'What WhatsApp automation takes off your plate',
    text: 'Your customers keep using WhatsApp as they do today. The repeated typing, saving and reminding happens on its own.',
    bullets: [
      'Instant replies to common questions, day or night',
      'Enquiries collected and passed into your CRM',
      'Order, payment and appointment notifications sent automatically',
      'Follow-up messages, so interested customers are not forgotten',
    ],
    flow: ['Message received', 'Answered instantly', 'Lead recorded', 'Follow-up scheduled'],
    flowNote: 'Anything unusual is handed to your team, with the conversation attached.',
  },
  uses: {
    heading: 'Where it helps a local business',
    text: 'It fits best where customers already message you and the same questions come up every day.',
    items: [
      {
        icon: 'ri-shopping-bag-3-line',
        title: 'Retail and jewellery',
        text: 'Product questions get a first reply at once, and serious buyers are passed to your sales person.',
      },
      {
        icon: 'ri-truck-line',
        title: 'Traders and manufacturers',
        text: 'Quote requests are collected with item, quantity and city, instead of getting lost in chats.',
      },
      {
        icon: 'ri-calendar-check-line',
        title: 'Clinics and salons',
        text: 'Appointment requests, confirmations and reminders are sent without someone typing each one.',
      },
      {
        icon: 'ri-megaphone-line',
        title: 'Businesses running ads',
        text: 'People who message from a Facebook or Instagram ad get a reply while they are still interested.',
      },
    ],
  },
  setup: {
    heading: 'How we set it up',
    text: 'We start with one job, usually the first reply to an enquiry, and add the next once it works well.',
    steps: [
      { title: 'Free 30-minute call', text: 'We go through the messages you get most and where replies are slow today.' },
      { title: 'A demo for your business', text: 'You chat with it using your own questions and correct any answer you do not like.' },
      { title: 'Launch and tune', text: 'It goes live with your team able to take over. We review the chats and improve the replies.' },
    ],
  },
  faq: [
    {
      question: 'What is the difference between an AI chatbot and a WhatsApp bot?',
      answer:
        'An AI chatbot understands a question written in the customer’s own words. A basic WhatsApp bot follows fixed menus and buttons. We can combine both on WhatsApp: AI for questions, and simple buttons for steps such as booking.',
    },
    {
      question: 'Can I keep my current WhatsApp number?',
      answer:
        'Often yes, but it depends on how the number is used today. We check this with you first, because moving a number can change how you use it on your phone.',
    },
    {
      question: 'How much does WhatsApp automation cost?',
      answer:
        'It depends on the number of messages and what has to be connected. WhatsApp also charges for some business messages. After the free call you get a written scope and estimate before you commit.',
    },
    {
      question: 'Do you work with businesses outside Ahmedabad?',
      answer:
        'Yes. We are based in Ahmedabad and set up WhatsApp automation for small businesses across Gujarat and the rest of India. It starts with the same free 30-minute call, wherever you are.',
    },
    {
      question: 'Can my team still reply themselves?',
      answer: 'Yes. Your team can take over a conversation at any time, and sensitive or unusual messages are always passed to a person.',
    },
  ],
  related: [
    { label: 'AI receptionist in Ahmedabad', to: '/solutions/automation/ai-receptionist' },
    { label: 'CRM & ERP solutions', to: '/solutions/crm-erp' },
    { label: 'Guide: AI-enabled CRM for small business', to: '/blog/ai-enabled-crm-for-small-business-india' },
  ],
  cta: {
    title: 'Show us the messages you answer every day.',
    text: 'We will look at which replies can run on their own, which need a person, and what is worth automating first.',
    secondaryLabel: 'See all automation',
    secondaryTo: '/solutions/automation',
  },
};
