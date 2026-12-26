import type { LegalSection } from '@/lib/legal';

export const LAST_UPDATED = 'December 2026';
export const CONTACT_EMAIL = 'contact@vysonai.com';
export const LOCATION = 'Gujarat, India';

export const policySections: LegalSection[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    blocks: [
      {
        kind: 'p',
        text: 'VYSON-AI ("we", "us", "our") builds AI-enabled websites, CRM and ERP systems, and automation and AI agents for small and medium businesses. This policy explains what personal information we collect when you visit our website, send us an enquiry or book a free Solution Discovery Call — and what we do with it.',
      },
      {
        kind: 'p',
        text: `We are based in ${LOCATION}, and we work with clients in India and the UK. For anything in this policy, you can reach us at ${CONTACT_EMAIL}.`,
      },
      {
        kind: 'p',
        text: 'We have written this in plain English on purpose. If any part of it is unclear, email us and we will explain it.',
      },
    ],
  },
  {
    id: 'what-we-collect',
    title: 'What information we collect',
    blocks: [
      { kind: 'p', text: 'We only collect what we need to reply to you and to run our business. That is:' },
      {
        kind: 'list',
        items: [
          {
            label: 'Details you give us',
            text: 'your name, email address, phone number, business name, and anything you write in the message field of our contact form or Solution Discovery Call form.',
          },
          {
            label: 'Basic technical data',
            text: 'your browser type, device type, the pages you visit, how long you stay, and an approximate location based on your IP address.',
          },
          {
            label: 'Chat messages',
            text: 'anything you type in our chat widget. Google’s Gemini AI reads your questions to write the answers, and Google may use them to improve its products, including review by people. Please do not type private details in a question. The details you give to arrange a call are not sent to it.',
          },
          {
            label: 'Enquiries',
            text: 'when you send an enquiry, Gemini may read your business type, the solution you chose and your message, to write our first reply by email. Your name, company, email address and phone number are not sent to it. The same terms apply as for chat messages, so please do not write private details in the message.',
          },
          {
            label: 'WhatsApp messages',
            text: 'we may reply to your enquiry on WhatsApp, where an AI assistant asks a few questions and books your call. Gemini may read what you write there, with email addresses and phone numbers taken out. The same terms apply as for chat messages. Write STOP to get no more messages.',
          },
          {
            label: 'Project details',
            text: 'information you share while we scope or deliver work, such as the tools you use, how your team works and who to contact.',
          },
        ],
      },
      { kind: 'p', text: 'We do not collect payment card details through this website.' },
    ],
  },
  {
    id: 'how-we-collect',
    title: 'How we collect it',
    blocks: [
      { kind: 'p', text: 'There are three ways information reaches us:' },
      {
        kind: 'list',
        items: [
          {
            label: 'Directly from you',
            text: 'when you fill in our contact or Solution Discovery Call form, email us, or speak with us on a call.',
          },
          {
            label: 'Automatically',
            text: 'through cookies and basic analytics while you browse the website.',
          },
          {
            label: 'Through the chat widget',
            text: 'when you choose to start a conversation with our assistant.',
          },
        ],
      },
      {
        kind: 'p',
        text: 'We do not buy personal data from third parties, and we do not add you to lists you did not ask for.',
      },
    ],
  },
  {
    id: 'why-we-use-it',
    title: 'Why we use it',
    blocks: [
      { kind: 'p', text: 'Your information is used for these purposes only:' },
      {
        kind: 'list',
        items: [
          { text: 'To reply to your enquiry and answer your questions.' },
          { text: 'To book, prepare for and run your free Solution Discovery Call.' },
          { text: 'To provide the services you ask us to deliver, and to stay in touch about the work.' },
          { text: 'To improve our website, our content and our services.' },
          { text: 'To meet our legal, tax and accounting obligations.' },
          { text: 'To keep a record of the consent you gave us, in case we are ever asked to show it.' },
        ],
      },
      {
        kind: 'p',
        text: 'We rely on your consent when you submit a form, and on our legitimate interest in responding to enquiries and running our services. Where the law obliges us, we rely on a legal obligation.',
      },
    ],
  },
  {
    id: 'who-we-share-with',
    title: 'Who we share it with',
    blocks: [
      { kind: 'p', text: 'We never sell your personal information, and we do not share it for advertising.' },
      {
        kind: 'p',
        text: 'We only share it with the service providers that help us run the website and our business, and only as much as they need:',
      },
      {
        kind: 'list',
        items: [
          { text: 'Website hosting and infrastructure providers.' },
          { text: 'Form handling and email delivery providers.' },
          { text: 'Google, whose Gemini AI writes the answers in our chat widget and our first reply to an enquiry.' },
          { text: 'Meta, which delivers WhatsApp messages, and the database provider that keeps the WhatsApp chat.' },
          { text: 'Analytics providers that show us how the website is being used.' },
          { text: 'Our own team members and contractors who work on your enquiry or project.' },
        ],
      },
      {
        kind: 'p',
        text: 'These providers may only use your information to deliver their service to us. We may also share information where the law requires it.',
      },
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies and analytics',
    blocks: [
      {
        kind: 'p',
        text: 'Cookies are small files stored on your device. We use them to keep the website working and to understand how visitors use it.',
      },
      {
        kind: 'list',
        items: [
          {
            label: 'Essential cookies',
            text: 'keep the website secure and working properly.',
          },
          {
            label: 'Analytics cookies',
            text: 'tell us which pages are visited, roughly where visitors come from and which device they use. We look at this as a whole, not to identify you personally.',
          },
        ],
      },
      {
        kind: 'p',
        text: 'You can block or delete cookies in your browser settings at any time. The website will still work, though some parts may behave slightly differently. Our chat widget may also keep a small amount of data on your device so a conversation is not lost when you move to another page.',
      },
      {
        kind: 'p',
        text: 'We use Google Analytics to understand how visitors use our website. It uses cookies and collects anonymised usage data such as pages visited and device type.',
      },
    ],
  },
  {
    id: 'how-long',
    title: 'How long we keep data',
    blocks: [
      { kind: 'p', text: 'We keep your information only as long as we need it:' },
      {
        kind: 'list',
        items: [
          {
            label: 'Enquiries and discovery call requests',
            text: 'up to 24 months after our last contact, so we can pick the conversation up again if you come back.',
          },
          { label: 'Chat conversations', text: 'up to 12 months.' },
          {
            label: 'WhatsApp chats with our AI assistant',
            text: '30 days after the last message. If you wrote STOP, we remember that for a year.',
          },
          {
            label: 'Client and project records',
            text: 'for the length of our agreement and up to 7 years afterwards, because tax and accounting rules require it.',
          },
          { label: 'Analytics data', text: 'in an aggregated form for up to 26 months.' },
        ],
      },
      { kind: 'p', text: 'When we no longer need your information, we delete it or make it anonymous.' },
    ],
  },
  {
    id: 'how-we-protect',
    title: 'How we protect data',
    blocks: [
      {
        kind: 'p',
        text: 'The website runs over HTTPS, access to our systems is restricted to the people who need it, and we keep software up to date. We review how we handle information as our team and client base grow.',
      },
      {
        kind: 'p',
        text: 'No website can promise perfect security. If something does go wrong and your information is affected, we will tell you and the relevant authority as the law requires.',
      },
    ],
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    blocks: [
      { kind: 'p', text: 'Depending on where you live, you have the right to:' },
      {
        kind: 'list',
        items: [
          { label: 'Access', text: 'ask for a copy of the personal information we hold about you.' },
          { label: 'Correction', text: 'ask us to fix information that is wrong or out of date.' },
          { label: 'Deletion', text: 'ask us to delete information we no longer need.' },
          { label: 'Withdraw consent', text: 'take back the permission you gave us, at any time.' },
          { label: 'Object to marketing', text: 'tell us to stop contacting you for marketing, and we will stop.' },
        ],
      },
      {
        kind: 'p',
        text: `To use any of these rights, email us at ${CONTACT_EMAIL}. Tell us what you would like and we will reply within one month. We may ask a question or two so we can be sure it is really you. Using your rights is free.`,
      },
    ],
  },
  {
    id: 'third-party-links',
    title: 'Third-party links',
    blocks: [
      {
        kind: 'p',
        text: 'Our website may link to other websites, such as a client project or a tool we recommend. We do not control those websites, and this policy does not cover them. Please read their privacy policy before you share information with them.',
      },
    ],
  },
  {
    id: 'children',
    title: "Children's privacy",
    blocks: [
      {
        kind: 'p',
        text: 'Our services are built for businesses. This website is not intended for anyone under 18, and we do not knowingly collect information from children. If you believe a child has sent us personal information, email us and we will delete it.',
      },
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    blocks: [
      {
        kind: 'p',
        text: 'We may update this policy as our services or the law change. The date at the top of this page shows when it was last updated. If a change is significant, we will make it easy to notice on this page.',
      },
    ],
  },
  {
    id: 'contact',
    title: 'Contact us',
    blocks: [
      {
        kind: 'p',
        text: `Questions about this policy, or about how we handle your information? Email ${CONTACT_EMAIL} and a real person will reply, usually within one business day.`,
      },
      {
        kind: 'note',
        text: `VYSON-AI · ${LOCATION} · ${CONTACT_EMAIL}`,
      },
    ],
  },
];