export type Inline = string | { text: string; to: string };

export type BlogBlock =
  | { kind: 'p'; parts: Inline[] }
  | { kind: 'list'; items: string[] }
  | { kind: 'note'; text: string };

export type BlogSection = {
  id: string;
  heading: string;
  blocks: BlogBlock[];
};

export type BlogFaq = {
  question: string;
  answer: string;
};

export type BlogCta = {
  eyebrow?: string;
  text: string;
  label: string;
  to: string;
};

export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  dateLabel: string;
  dateISO: string;
  readTime: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  faqHeading?: string;
  cta?: BlogCta;
  sections: BlogSection[];
  faq: BlogFaq[];
};

export const posts: BlogPost[] = [
  {
    slug: 'ai-receptionist-for-small-business-india',
    category: 'AI Agents',
    title: 'AI Receptionist for Small Business in India: How to Never Miss a Call or a Lead',
    summary:
      'How an AI receptionist answers calls and WhatsApp, captures leads and books appointments for small businesses in India.',
    dateLabel: '26 November 2026',
    dateISO: '2026-11-26',
    readTime: '4 min read',
    intro:
      'An AI receptionist is software that answers your business calls and WhatsApp messages, replies to common questions, captures the caller\'s details and books appointments. When a call is sensitive or unusual, it passes it to a person on your team. For a small business in India, it means every enquiry gets a reply, even after working hours.',
    seoTitle: 'AI Receptionist for Small Business India: Never Miss a Call',
    seoDescription:
      'An AI receptionist answers calls and WhatsApp, captures leads and books appointments for small businesses in India. Learn how it works.',
    faqHeading: 'Frequently asked questions',
    sections: [
      {
        id: 'why-calls-are-missed',
        heading: 'Why small businesses miss calls and leads',
        blocks: [
          {
            kind: 'p',
            parts: [
              'When you are with a customer, on a site visit or closed for the day, calls and WhatsApp messages go unanswered. Many people do not call twice. They contact the next business instead. An AI receptionist helps you respond to every enquiry so fewer leads are lost.',
            ],
          },
        ],
      },
      {
        id: 'what-it-can-do',
        heading: 'What an AI call receptionist can do',
        blocks: [
          {
            kind: 'p',
            parts: [
              'Think of it as the first person who picks up. Here is what an ',
              { text: 'AI call receptionist', to: '/solutions/automation' },
              ' handles on a normal day.',
            ],
          },
          {
            kind: 'list',
            items: [
              'Answer incoming calls during and outside working hours',
              'Answer common questions about your services, timings and location',
              "Capture the caller's name, phone number and what they need",
              'Book appointments on your behalf',
              'Pass sensitive or unusual calls to a human on your team',
            ],
          },
        ],
      },
      {
        id: 'whatsapp',
        heading: 'AI receptionist on WhatsApp (WhatsApp customer support)',
        blocks: [
          {
            kind: 'p',
            parts: [
              'Most customers in India already use WhatsApp. A WhatsApp receptionist replies instantly to common questions, records each enquiry, sends order, payment and appointment updates, and follows up at the right time. This gives you ',
              { text: 'WhatsApp customer support', to: '/solutions/automation' },
              ' without hiring extra staff.',
            ],
          },
        ],
      },
      {
        id: 'where-leads-go',
        heading: 'Where do the leads go? (CRM and lead capture)',
        blocks: [
          {
            kind: 'p',
            parts: [
              'Every call and chat is recorded as a lead in one place, with the owner and the next follow-up date. A simple ',
              { text: 'CRM for small business', to: '/solutions/crm-erp' },
              ' keeps leads, customers and sales together so nothing is forgotten. Learn more about our ',
              { text: 'CRM and ERP solutions', to: '/solutions/crm-erp' },
              '.',
            ],
          },
        ],
      },
      {
        id: 'who-its-for',
        heading: 'Who is it useful for?',
        blocks: [
          {
            kind: 'p',
            parts: [
              'Businesses that depend on calls and enquiries, such as clinics, salons, gyms, coaching centres, local service providers and small shops.',
            ],
          },
        ],
      },
      {
        id: 'how-to-get-started',
        heading: 'How to get started',
        blocks: [
          {
            kind: 'p',
            parts: [
              'Book a free 60-minute Solution Discovery Call. We look at how your business handles calls and enquiries today and recommend where an AI agent can help first. A typical automation workflow takes 2 to 4 weeks to set up, and a human stays involved in each one.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: 'What is an AI receptionist?',
        answer:
          'It is software that answers your calls and WhatsApp messages, captures lead details and books appointments, and passes sensitive cases to your team.',
      },
      {
        question: 'Can an AI receptionist answer calls outside working hours?',
        answer:
          "Yes. It can answer incoming calls during and outside working hours and capture the caller's details.",
      },
      {
        question: 'Can it work on WhatsApp too?',
        answer:
          'Yes. A WhatsApp receptionist can reply instantly to common questions and record each enquiry.',
      },
      {
        question: 'Is it only for large companies?',
        answer:
          'No. It is designed for small businesses in India that cannot answer every call and message themselves.',
      },
      {
        question: 'How do I get started?',
        answer: 'Book a free 60-minute Solution Discovery Call with VYSON AI.',
      },
    ],
  },
  {
    slug: 'how-an-ai-receptionist-helps-small-businesses-never-miss-a-call',
    category: 'AI Agents',
    title: 'How an AI receptionist helps small businesses never miss a call',
    summary:
      'A phone that is answered every time, even when your team is busy — and what that changes for a small business.',
    dateLabel: '12 November 2026',
    dateISO: '2026-11-12',
    readTime: '5 min read',
    intro:
      'If you run a small business, you have probably lost an enquiry because nobody could pick up the phone. This guide explains what an AI receptionist does, where it helps, where it stops, and how to know whether it is worth setting up for your business.',
    seoTitle: 'How an AI Receptionist Helps Small Businesses Never Miss a Call | VYSON-AI',
    seoDescription:
      'A plain-English guide to AI receptionists for small businesses in India: what they do on a call, why missed calls cost enquiries, how they connect to WhatsApp and your CRM, and their limits.',
    sections: [
      {
        id: 'what-it-is',
        heading: 'What an AI receptionist actually is',
        blocks: [
          {
            kind: 'p',
            parts: [
              'An AI receptionist is a voice assistant that answers your business phone line. It speaks in short, simple sentences, listens to the caller, answers the questions you have approved, and writes down what the caller needs.',
            ],
          },
          {
            kind: 'p',
            parts: [
              'It is not a recorded menu and it is not a chat window on a website. The caller simply talks, the way they would to a person sitting at your front desk.',
            ],
          },
          {
            kind: 'list',
            items: [
              'It answers within the first few rings, including after working hours.',
              'It asks the questions you have agreed on, in the order you agreed on.',
              'It records the name, the number and the reason for the call.',
              'It sends you that summary in writing, so nothing depends on memory.',
            ],
          },
        ],
      },
      {
        id: 'missed-calls',
        heading: 'Why a missed call is more expensive than it looks',
        blocks: [
          {
            kind: 'p',
            parts: [
              'When a customer calls a small business and nobody picks up, they usually do not try again. They call the next number on their list. The call took them a minute; the enquiry that went with it can be gone for good, and you may never know it happened.',
            ],
          },
          {
            kind: 'p',
            parts: [
              'Missed calls usually happen at the same few times: lunch, after closing, during a site visit, or when the one person who handles the phone is already on another call. An AI receptionist covers those gaps without adding a shift or asking someone to stay late.',
            ],
          },
          {
            kind: 'note',
            text: 'The goal is not to replace conversations. It is to make sure the first minute of every call is handled.',
          },
        ],
      },
      {
        id: 'typical-call',
        heading: 'What happens on a typical call',
        blocks: [
          {
            kind: 'p',
            parts: [
              'Every business is different, but most setups follow the same simple pattern. Here is what a caller experiences, step by step.',
            ],
          },
          {
            kind: 'list',
            items: [
              'Greeting — it answers with your business name and asks how it can help.',
              'Common questions — timings, location, services and availability, answered the same way every time.',
              'Details — it asks for a name, a number and a short description of what the caller needs.',
              'Next step — it either books a time or explains that someone will call back.',
              'Summary — you receive the details in writing, ready to act on.',
            ],
          },
          {
            kind: 'p',
            parts: [
              'If a caller asks something outside what it has been taught, it says so honestly and passes the call on. That boundary matters more than it sounds: it is better to hand a call to a person than to guess an answer about your business.',
            ],
          },
        ],
      },
      {
        id: 'with-whatsapp-and-crm',
        heading: 'Where it fits with WhatsApp and your CRM',
        blocks: [
          {
            kind: 'p',
            parts: [
              'Calls are only one way customers reach a business. The same person often calls first, then sends a WhatsApp message, then fills in a form. If those three places are not connected, the same enquiry gets answered twice — or not at all.',
            ],
          },
          {
            kind: 'p',
            parts: [
              'This is why a phone assistant is usually connected to WhatsApp and to one simple CRM record. Every channel writes into the same list of enquiries, one person owns the follow-up, and you can see what is still waiting for a reply. If you want the full picture, our ',
              { text: 'automation solutions', to: '/solutions/automation' },
              ' page explains how calls, messages and lead forms are joined together.',
            ],
          },
        ],
      },
      {
        id: 'what-it-does-not-do',
        heading: 'What it does not do',
        blocks: [
          {
            kind: 'p',
            parts: [
              'An AI receptionist handles the first minute of a call. It does not replace your team, your judgement or your relationships. Being clear about this before you start saves a lot of disappointment later.',
            ],
          },
          {
            kind: 'list',
            items: [
              'It does not agree prices or terms you have not approved.',
              'It does not invent an answer when it is unsure.',
              'It does not hide that it is an assistant if a caller asks.',
              'It does not refuse to pass a caller to a person when they ask for one.',
            ],
          },
          {
            kind: 'p',
            parts: [
              'A good setup always leaves a clear way out — to a real person, an email, or a scheduled call. The technology should remove friction, not add a wall between you and your customers.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: 'Will customers know they are talking to an AI?',
        answer:
          'You decide how it introduces itself. Many businesses say plainly that it is an assistant and that a person can call back if needed. Most callers care about being answered quickly and understood correctly, not about who is speaking.',
      },
      {
        question: 'Do I need a new phone number?',
        answer:
          'Usually not. In most setups the assistant sits in front of your existing number, or you give it a separate number used only after working hours. We agree this with you before anything is switched on.',
      },
      {
        question: 'What if callers speak Hindi or Gujarati?',
        answer:
          'Language support depends on the voice system you choose. We check which languages your callers actually use, set up the ones that matter, and test them with real examples before launch.',
      },
      {
        question: 'How long does setup take?',
        answer:
          'It depends on how many questions your callers ask. A smaller setup can be tested quickly; a fuller one takes longer. You see a working version with your own questions before it goes live.',
      },
      {
        question: 'What happens if the connection fails?',
        answer:
          'We always keep a fallback. If the assistant cannot continue, the call is forwarded to your number or the caller is asked to leave a message, so the enquiry is not lost.',
      },
    ],
  },
  {
    slug: 'benefits-of-ai-virtual-receptionist-small-business',
    category: 'AI Agents',
    title: 'What Are the Main Benefits of an AI Virtual Receptionist for Small Businesses?',
    summary:
      'Fewer missed calls, faster replies, captured leads and a lower cost than a full-time hire — the main benefits of an AI virtual receptionist for small businesses in India.',
    dateLabel: '8 December 2026',
    dateISO: '2026-12-08',
    readTime: '4 min read',
    intro:
      'An AI virtual receptionist answers your business calls and WhatsApp messages, replies to common questions, notes down who called and why, and books appointments, so your business no longer loses enquiries when nobody can pick up. The main benefits are fewer missed calls, faster replies, more leads captured and a lower cost than hiring a full-time receptionist.',
    seoTitle: 'Benefits of an AI Virtual Receptionist for Small Business',
    seoDescription:
      'The main benefits of an AI virtual receptionist for small businesses in India: fewer missed calls, faster replies, captured leads and lower costs.',
    faqHeading: 'Frequently asked questions',
    cta: {
      eyebrow: 'Next step',
      text: 'If you would like to see how an AI receptionist would handle your own calls and WhatsApp enquiries, we can look at it together. No cost and no commitment.',
      label: 'Book a Free Solution Discovery Call',
      to: '/contact',
    },
    sections: [
      {
        id: 'never-miss-a-call',
        heading: 'Never miss a call or a WhatsApp message',
        blocks: [
          {
            kind: 'p',
            parts: [
              'When you are with a customer, on a site visit or simply busy, calls go unanswered. Many people do not ring twice, they contact the next business instead. An AI receptionist picks up on your existing number and replies to WhatsApp messages at the same time, so an enquiry is never left waiting just because your team was occupied. You can read more in our guide on an ',
              { text: 'AI receptionist for small businesses in India', to: '/blog/ai-receptionist-for-small-business-india' },
              '.',
            ],
          },
        ],
      },
      {
        id: 'faster-replies',
        heading: 'Faster replies to every enquiry',
        blocks: [
          {
            kind: 'p',
            parts: [
              'Speed matters more than most owners expect. Someone who messages three businesses usually goes with the first one that replies properly. An AI receptionist answers in seconds, gives a clear reply to the usual questions, and tells the caller what happens next.',
            ],
          },
        ],
      },
      {
        id: 'lead-capture',
        heading: 'Every enquiry becomes a captured lead',
        blocks: [
          {
            kind: 'p',
            parts: [
              'Every call and chat is written down: the name, the number, what the person needs and when to follow up. Instead of a note on a scrap of paper, the enquiry lands in one list your team can work through. Fewer leads quietly disappear.',
            ],
          },
        ],
      },
      {
        id: 'appointment-booking',
        heading: 'Appointment booking without the back-and-forth',
        blocks: [
          {
            kind: 'p',
            parts: [
              'Rather than promising to call back to fix a time, the assistant can offer available slots and confirm the booking, then send the details to the customer. That removes the round of messages that normally sits between an enquiry and a confirmed appointment.',
            ],
          },
        ],
      },
      {
        id: 'lower-cost',
        heading: 'A lower cost than a full-time hire',
        blocks: [
          {
            kind: 'p',
            parts: [
              'A full-time receptionist means a monthly salary, plus training, leave and a desk. An AI receptionist handles calls and messages for a fraction of that, and it does not need a shift change. It is not a replacement for your team either: it takes the repetitive first step so your people can do the work that needs a person.',
            ],
          },
        ],
      },
      {
        id: 'after-hours',
        heading: 'It works after hours',
        blocks: [
          {
            kind: 'p',
            parts: [
              'Enquiries rarely arrive neatly inside office hours. Calls in the evening, on Sundays and during holidays can still be answered, and appointments can still be booked. The next morning your team starts with a filled-in list instead of a phone full of missed calls.',
            ],
          },
        ],
      },
      {
        id: 'humans-in-control',
        heading: 'Humans stay in control for sensitive calls',
        blocks: [
          {
            kind: 'p',
            parts: [
              'The assistant is not allowed to guess. Prices, complaints, negotiations and anything unusual are passed to a person, and if a caller asks to speak to someone, it hands the call over. You decide which questions it may answer and which it must not.',
            ],
          },
          {
            kind: 'p',
            parts: [
              'That boundary is what makes it usable day to day. If you would like to see how the calls, messages and follow-ups are joined together, our ',
              { text: 'automation solutions', to: '/solutions/automation' },
              ' page explains the setup in plain terms.',
            ],
          },
        ],
      },
      {
        id: 'not-the-right-fit',
        heading: 'When an AI receptionist is not the right fit',
        blocks: [
          {
            kind: 'p',
            parts: [
              'If your business receives only a handful of calls a week, or nearly every enquiry needs a long technical conversation, the effort may not pay for itself. It also will not fix a slow follow-up process on its own, because a person still has to act on the leads it captures.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: 'What is an AI virtual receptionist?',
        answer:
          'It is software that answers your business calls and WhatsApp messages, replies to common questions, records the caller details and books appointments, and passes sensitive calls to a person on your team.',
      },
      {
        question: 'Is an AI receptionist good for small businesses in India?',
        answer:
          'Yes, when the business relies on calls and enquiries. It helps clinics, salons, gyms, coaching centres, service providers and shops reply to every enquiry without adding a full-time salary.',
      },
      {
        question: 'Will callers know they are talking to an AI?',
        answer:
          'You decide how it introduces itself. Many businesses say plainly that it is an assistant and that a person can call back if needed. Most callers care about a quick, correct reply.',
      },
      {
        question: 'Can an AI receptionist book appointments?',
        answer:
          'Yes. It can offer available slots, confirm a booking and send the details to the customer, then pass the record to your team.',
      },
    ],
  },
  {
    slug: 'ai-enabled-crm-for-small-business-india',
    category: 'CRM',
    title: 'What Is an AI-Enabled CRM and Does Your Small Business Need One?',
    summary:
      'What an AI-enabled CRM actually does for a small business in India, the signs you have outgrown Excel and WhatsApp, and when you can wait.',
    dateLabel: '8 December 2026',
    dateISO: '2026-12-08',
    readTime: '5 min read',
    intro:
      'A CRM is one place where every enquiry, customer and follow-up is kept, instead of living across a notebook, a spreadsheet and a dozen WhatsApp chats. An AI-enabled CRM does the repetitive parts for you: it captures leads from calls, messages and website forms, reminds you when to follow up, and summarises what was said.',
    seoTitle: 'AI-Enabled CRM for Small Business in India: A Simple Guide',
    seoDescription:
      'What an AI-enabled CRM does for small businesses in India: lead capture, WhatsApp follow-ups, sales pipeline and reports in one place.',
    faqHeading: 'Frequently asked questions',
    cta: {
      eyebrow: 'Next step',
      text: 'If you would like to see how a simple CRM would fit your own leads and follow-ups, we can look at it together. No cost and no commitment.',
      label: 'Book a Free Solution Discovery Call',
      to: '/contact',
    },
    sections: [
      {
        id: 'what-is-a-crm',
        heading: 'What a CRM is, in simple words',
        blocks: [
          {
            kind: 'p',
            parts: [
              'CRM stands for customer relationship management, which sounds heavier than it is. In practice it is a list of people who contacted you, what they asked for, what you promised them and what happens next. The only real difference from your notebook is that everyone can see the same list and nothing is lost when someone is on leave.',
            ],
          },
        ],
      },
      {
        id: 'what-makes-it-ai-enabled',
        heading: 'What makes a CRM AI-enabled',
        blocks: [
          {
            kind: 'p',
            parts: [
              'A regular CRM waits for you to type things in. An AI-enabled one does some of that work itself, which matters when you are the person answering the phone, visiting a site and closing the sale.',
            ],
          },
          {
            kind: 'list',
            items: [
              'It captures leads automatically from calls, WhatsApp messages and website forms',
              'It sets follow-up reminders so a quiet enquiry does not disappear',
              'It summarises long call or chat conversations in a few lines',
              'It suggests a reply you can edit and send, instead of starting from a blank box',
            ],
          },
          {
            kind: 'p',
            parts: [
              'If you want to see how these pieces connect to your calls and messages, our ',
              { text: 'automation solutions', to: '/solutions/automation' },
              ' page explains the whole flow in plain terms.',
            ],
          },
        ],
      },
      {
        id: 'outgrown-excel',
        heading: 'Signs you have outgrown Excel, notebooks or WhatsApp chats',
        blocks: [
          {
            kind: 'p',
            parts: [
              'Most small businesses do not decide to buy a CRM. They notice that the old way has quietly stopped working. A few familiar signs:',
            ],
          },
          {
            kind: 'list',
            items: [
              'Two people call the same customer because nobody knew it was already handled',
              'You search old chats to find a phone number or a promised price',
              'Enquiries sit unanswered because the message arrived on a different phone',
              'You cannot say how many leads came in last month, or how many turned into work',
            ],
          },
        ],
      },
      {
        id: 'what-to-look-for',
        heading: 'What a small business should look for',
        blocks: [
          {
            kind: 'p',
            parts: [
              'Keep the checklist short. Most small teams regret a big system more than a simple one.',
            ],
          },
          {
            kind: 'list',
            items: [
              'A real WhatsApp connection, because that is where your customers already are',
              'Simple screens your team can learn in a day, not a week',
              'Training and support in your language, not just a help centre link',
              'Your data stays yours, and you can export it if you ever leave',
            ],
          },
          {
            kind: 'p',
            parts: [
              'You can read more about how we approach ',
              { text: 'CRM and ERP for small business', to: '/solutions/crm-erp' },
              ' before comparing tools.',
            ],
          },
        ],
      },
      {
        id: 'common-mistakes',
        heading: 'Common mistakes',
        blocks: [
          {
            kind: 'p',
            parts: [
              'The same few problems come up again and again. Buying too many features is the first, because unused screens slow a team down. The second is importing years of old contacts and never cleaning them, so nobody trusts the list. The third is setting it up once and assuming it will run itself, when in truth a CRM only helps if someone owns the follow-up.',
            ],
          },
          {
            kind: 'note',
            text: 'A small CRM that your team actually opens every day beats a full one that nobody logs into.',
          },
        ],
      },
      {
        id: 'not-needed-yet',
        heading: 'When a CRM is not needed yet',
        blocks: [
          {
            kind: 'p',
            parts: [
              'If you receive a handful of enquiries a week and one person answers all of them, a tidy spreadsheet may be enough for now. The same is true if your first problem is simply that calls go unanswered; fix that first with something like an ',
              { text: 'AI receptionist for small businesses in India', to: '/blog/ai-receptionist-for-small-business-india' },
              ', and add the CRM once leads are arriving steadily.',
            ],
          },
          {
            kind: 'p',
            parts: [
              'If you are unsure which stage you are at, ',
              { text: 'talk to us', to: '/contact' },
              ' and we will tell you honestly, even if the answer is to wait.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: 'What is a CRM?',
        answer:
          'It is one place to keep every customer and enquiry, with the details, the conversation history and the next follow-up date, so nothing depends on memory or a personal phone.',
      },
      {
        question: 'What is an AI-enabled CRM?',
        answer:
          'It is a CRM that also captures leads from calls, WhatsApp and website forms, sets follow-up reminders, summarises conversations and suggests replies you can edit before sending.',
      },
      {
        question: 'Is a CRM useful for a small business in India?',
        answer:
          'Yes, once enquiries come from more than one place or more than one person handles them. Before that, a simple spreadsheet may serve you better.',
      },
      {
        question: 'What is the difference between a CRM and an ERP?',
        answer:
          'A CRM looks after customers and sales, from the first enquiry to repeat orders. An ERP looks after operations such as stock, purchases, accounts and staff, and many businesses start with the CRM first.',
      },
    ],
  },
];

export const blogPostBySlug = (slug: string): BlogPost | undefined =>
  posts.find((post) => post.slug === slug);