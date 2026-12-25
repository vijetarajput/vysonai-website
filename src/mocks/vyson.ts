export const solutions = [
  {
    no: '01',
    slug: 'websites-web-apps',
    title: 'AI-Enabled Websites & Web Apps',
    menuLabel: 'Websites & Web Apps',
    icon: 'ri-global-line',
    short:
      'Modern, responsive websites and web applications designed to strengthen your digital presence and support your business goals.',
    cta: 'Explore Website Projects',
    to: '/solutions/websites-web-apps',
    image:
      '/images/solution-websites.webp',
    points: ['Designed for clarity and trust', 'Fast, responsive on every device', 'Built to turn visitors into enquiries'],
  },
  {
    no: '02',
    slug: 'crm-erp',
    title: 'CRM & ERP Solutions',
    menuLabel: 'CRM & ERP',
    icon: 'ri-dashboard-3-line',
    short:
      'Smart business management systems to organise enquiries, customers, sales, operations and business information in one place.',
    cta: 'Explore CRM & ERP Solutions',
    to: '/solutions/crm-erp',
    image:
      '/images/solution-crm.webp',
    points: ['Every enquiry in one place', 'Clear sales pipeline and follow-ups', 'Reports that answer real questions'],
  },
  {
    no: '03',
    slug: 'automation',
    title: 'Business Automation & AI Agents',
    menuLabel: 'Automation & AI Agents',
    icon: 'ri-robot-2-line',
    short:
      'Automate repetitive tasks, improve customer communication and streamline business workflows with practical AI-powered solutions.',
    cta: 'Explore Automation Solutions',
    to: '/solutions/automation',
    image:
      '/images/solution-automation.webp',
    points: ['Calls, WhatsApp and web chat handled', 'Lead capture connected to your CRM', 'Handover to a human when it matters'],
  },
];

export const heroSteps = [
  {
    no: '01',
    word: 'Analyze',
    text: 'We look at how your business actually runs today and where time is being lost.',
  },
  {
    no: '02',
    word: 'Solve',
    text: 'We agree on the smallest change that removes real day-to-day friction.',
  },
  {
    no: '03',
    word: 'Build',
    text: 'Website, CRM or automation — built around your process, not a template.',
  },
  {
    no: '04',
    word: 'Automate',
    text: 'The repetitive work runs on its own, with your team in control.',
  },
];

// The demos are part of this site: see "Demo websites" in README.md.
// A project with an empty url shows a blank preview and no link.
export const webProjects = [
  {
    no: '01',
    title: 'Interior Studio Website',
    type: 'Portfolio-led website',
    blurb:
      'A modern website concept for an interior design studio, showcasing its portfolio, services and creative brand identity.',
    url: '/demos/interior/',
    domain: 'vysonai.com/demos/interior',
  },
  {
    no: '02',
    title: 'Gym & Fitness Studio Website',
    type: 'Fitness & membership website',
    blurb:
      'A professional fitness website concept featuring gym services, fitness programmes and membership information.',
    url: '/demos/gym/',
    domain: 'vysonai.com/demos/gym',
  },
  {
    no: '03',
    title: 'Jewellery Brand Website',
    type: 'E-commerce catalogue website',
    blurb:
      'An elegant e-commerce website concept for a jewellery brand, showcasing jewellery collections and product presentation.',
    url: '/demos/jewellery/',
    domain: 'vysonai.com/demos/jewellery',
  },
  {
    no: '04',
    title: 'Tableware & Kitchenware Brand Website',
    type: 'Product-focused website',
    blurb:
      'A modern product-focused website concept for a tableware and kitchenware seller, showcasing tableware, dinnerware and kitchen products.',
    url: '/demos/tableware/',
    domain: 'vysonai.com/demos/tableware',
  },
];

export type Capability = {
  icon: string;
  title: string;
  text: string;
  /** The solution's own page, and the name it goes by there and in the menu. */
  page: { name: string; to: string };
};

export const webCapabilities: Capability[] = [
  {
    icon: 'ri-box-3-line',
    title: '3D AI Websites',
    text: 'Visitors turn your product around on the screen, ask the AI assistant about it and leave an enquiry.',
    page: { name: '3D AI Websites', to: '/solutions/websites-web-apps/3d-ai-websites' },
  },
  {
    icon: 'ri-building-line',
    title: 'Business & company websites',
    text: 'A clear, credible website that explains what you do, who it is for and how to start a conversation.',
    page: { name: 'Business Websites', to: '/solutions/websites-web-apps/business-websites' },
  },
  {
    icon: 'ri-gallery-line',
    title: 'Portfolio & catalogue sites',
    text: 'Image-first layouts for studios, jewellers and makers, with projects or collections that are easy to browse.',
    page: { name: 'Portfolio & Catalogue Websites', to: '/solutions/websites-web-apps/portfolio-catalogue-websites' },
  },
  {
    icon: 'ri-apps-2-line',
    title: 'Web apps & client portals',
    text: 'Logged-in areas, dashboards and internal tools for the work that spreadsheets handle badly.',
    page: { name: 'Web Apps & Client Portals', to: '/solutions/websites-web-apps/web-apps-client-portals' },
  },
  {
    icon: 'ri-rocket-2-line',
    title: 'Campaign & landing pages',
    text: 'Focused pages for a launch or an ad campaign, with one clear action and enquiry tracking.',
    page: { name: 'Landing Pages for Ads', to: '/solutions/websites-web-apps/landing-pages' },
  },
];

export const crmCapabilities: Capability[] = [
  {
    icon: 'ri-contacts-book-2-line',
    title: 'Customer and lead information',
    text: 'One record per customer, with every conversation, note and document attached to it.',
    page: { name: 'Customer Record Automation', to: '/solutions/crm-erp/customer-record-automation' },
  },
  {
    icon: 'ri-mail-unread-line',
    title: 'Enquiries and follow-ups',
    text: 'New enquiries land in a queue with an owner assigned, so nothing sits unanswered.',
    page: { name: 'Lead Follow-up Automation', to: '/solutions/crm-erp/lead-follow-up-automation' },
  },
  {
    icon: 'ri-node-tree',
    title: 'Sales pipeline',
    text: 'See how many opportunities are open, what stage each one is at and what is stalling.',
    page: { name: 'Sales Pipeline Automation', to: '/solutions/crm-erp/sales-pipeline-automation' },
  },
  {
    icon: 'ri-checkbox-multiple-line',
    title: 'Tasks and activities',
    text: 'Next steps with dates, so follow-ups happen when they should rather than when someone remembers.',
    page: { name: 'Task & Reminder Automation', to: '/solutions/crm-erp/task-reminder-automation' },
  },
  {
    icon: 'ri-building-4-line',
    title: 'Business operations',
    text: 'Orders, stock, vendors and internal processes organised in the same system as your sales.',
    page: { name: 'Stock & Order Automation', to: '/solutions/crm-erp/stock-order-automation' },
  },
  {
    icon: 'ri-bar-chart-box-line',
    title: 'Reports and dashboards',
    text: 'A short set of numbers that tell you what is working this month — not a wall of charts.',
    page: { name: 'Automatic Business Reports', to: '/solutions/crm-erp/automatic-business-reports' },
  },
];

export const whyVyson = [
  {
    icon: 'ri-compass-3-line',
    title: 'Practical, not theoretical',
    text: 'We start with how your business runs today and the task that costs you the most time, not with a product to sell.',
  },
  {
    icon: 'ri-shape-line',
    title: 'Built around your process',
    text: 'No forcing your team into a rigid template. The system follows the way you already work.',
  },
  {
    icon: 'ri-links-line',
    title: 'One partner, three layers',
    text: 'Website, business systems and automation from one team, so everything fits together instead of fighting each other.',
  },
  {
    icon: 'ri-road-map-line',
    title: 'Clear scope, long-term value',
    text: 'Written scope, staged delivery and a proper handover, so the work stays useful after launch.',
  },
];

export const solutionDetails = [
  {
    slug: 'websites-web-apps',
    lead:
      'A website should do more than look current. We design and build websites and web applications that explain what you do clearly, load quickly on a phone, and make it easy for the right person to get in touch.',
    meta: 'Typical timeline · 3 to 6 weeks',
  },
  {
    slug: 'crm-erp',
    lead:
      'Most growing businesses run on a mix of spreadsheets, WhatsApp and memory. A CRM or ERP system brings enquiries, customers, sales and operations into one place, so you can see what is happening without asking five people.',
    meta: 'Typical timeline · 6 to 10 weeks',
  },
  {
    slug: 'automation',
    lead:
      'Automation works best when it starts with one repetitive task that genuinely costs you hours. We build practical AI agents around calls, WhatsApp, lead forms and outreach — then connect them to the systems you already use.',
    meta: 'Typical timeline · 2 to 4 weeks per workflow',
  },
];

export const process = [
  {
    no: '01',
    title: 'Free 30-minute Solution Discovery Call',
    text: 'We look at how your business works today and where time is being lost. No cost, no commitment, no slide deck.',
    meta: 'Week one',
  },
  {
    no: '02',
    title: 'A working demo for your business',
    text: 'You see the screens and the workflow with your kind of data before anything is built or paid for.',
    meta: 'Week two',
  },
  {
    no: '03',
    title: 'Build, launch and hand over',
    text: 'Clear stages, regular updates and training, so your team can run the system without us in the room.',
    meta: 'Week three onwards',
  },
];

export const automationServices = [
  {
    id: 'voice-receptionist',
    letter: 'A',
    title: 'AI Voice Receptionist',
    page: { name: 'AI Voice Receptionist', to: '/solutions/automation/ai-receptionist' },
    short: 'Answers calls, notes the caller’s details and helps schedule appointments.',
    icon: 'ri-phone-line',
    intro:
      'AI-powered voice assistants that can answer incoming calls, respond to common enquiries, capture customer details and help schedule appointments.',
    bullets: [
      'Answers incoming calls during and outside working hours',
      'Responds to the questions customers ask most often',
      'Captures name, number and the reason for the call',
      'Helps schedule appointments and passes the summary to your team',
    ],
    flow: ['Call comes in', 'Greets and answers', 'Captures details', 'Books or hands over'],
  },
  {
    id: 'whatsapp-automation',
    letter: 'B',
    title: 'WhatsApp Automation',
    page: { name: 'WhatsApp Automation', to: '/solutions/automation/whatsapp-automation' },
    short: 'Instant replies, enquiry handling, notifications and follow-ups on WhatsApp.',
    icon: 'ri-whatsapp-line',
    intro:
      'Automate customer responses, enquiry handling, notifications, follow-ups and appointment-related communication.',
    bullets: [
      'Instant replies to common questions, day or night',
      'Enquiries collected and passed into your CRM',
      'Order, payment and appointment notifications sent automatically',
      'Follow-up messages timed for when customers actually reply',
    ],
    flow: ['Message received', 'Answered instantly', 'Lead recorded', 'Follow-up scheduled'],
  },
  {
    id: 'meta-ads',
    letter: 'C',
    title: 'Meta Ads & Lead Automation',
    page: { name: 'Meta Ads Lead Automation', to: '/solutions/automation/meta-ads-lead-automation' },
    short: 'Facebook and Instagram leads captured, organised and followed up on time.',
    icon: 'ri-megaphone-line',
    intro:
      'Connect Facebook and Instagram lead forms with automated workflows to capture enquiries, organise leads in a CRM, notify the business and support timely follow-ups.',
    bullets: [
      'Lead forms connected to one central list',
      'New leads assigned and labelled automatically',
      'Instant notification to the person who should respond',
      'Reminders so first contact happens while interest is fresh',
    ],
    flow: ['Lead form filled', 'Lead captured', 'Team notified', 'Follow-up tracked'],
  },
  {
    id: 'linkedin-outreach',
    letter: 'D',
    title: 'LinkedIn Lead Generation & Outreach',
    page: { name: 'LinkedIn Lead Generation', to: '/solutions/automation/linkedin-lead-generation' },
    short: 'Prospect research and personalised messages you review and approve.',
    icon: 'ri-linkedin-box-line',
    intro:
      'Targeted prospect research, business lead identification, personalised outreach support and lead management to help businesses build meaningful connections.',
    bullets: [
      'Prospect lists built around your ideal customer profile',
      'Personalised messages you review and approve',
      'Replies tracked in the same place as your other leads',
      'Follow-up sequence that stops when someone responds',
    ],
    flow: ['Define profile', 'Research prospects', 'Reviewed outreach', 'Replies into CRM'],
  },
];