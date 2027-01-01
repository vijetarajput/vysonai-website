import { SITE_URL, blogPosting, breadcrumbs, faqPage, service, type Crumb } from './structuredData';

export type PageSeo = {
  title: string;
  description: string;
  canonical: string;
  /** What this page adds to the structured data of the business and the site. */
  schema: object[];
};

const page = (path: string, title: string, description: string, parents: Crumb[] = [], name?: string): PageSeo => ({
  title,
  description,
  canonical: `${SITE_URL}${path}`,
  schema: name ? [breadcrumbs([...parents, { name, path }])] : [],
});

const servicePage = (path: string, title: string, description: string, parents: Crumb[], name: string): PageSeo => {
  const seo = page(path, title, description, parents, name);
  return { ...seo, schema: [...seo.schema, service(name, description, seo.canonical)] };
};

const SOLUTIONS = { name: 'Solutions', path: '/solutions' };
const AUTOMATION = { name: 'Automation & AI Agents', path: '/solutions/automation' };
const CRM = { name: 'CRM & ERP Solutions', path: '/solutions/crm-erp' };
const WEBSITES = { name: 'Websites & Web Apps', path: '/solutions/websites-web-apps' };
const BLOG = { name: 'Blog', path: '/blog' };

/**
 * Search title, description and address of every fixed page. The pages use it in the
 * browser, and scripts/prerender.mjs writes the same values into each page's HTML at build time.
 */
export const pageSeo = {
  home: page(
    '/',
    'VYSON AI | AI Automation & Website Company in Ahmedabad',
    'VYSON AI in Ahmedabad, Gujarat builds AI agents, WhatsApp automation, websites and CRM for small businesses. Book a free 60-minute call.',
  ),
  solutions: page(
    '/solutions',
    'AI, CRM & Website Solutions in Ahmedabad | VYSON AI',
    'AI-enabled websites, CRM and ERP systems, and automation for calls, WhatsApp and leads. Built for small businesses in Ahmedabad and across India.',
    [],
    'Solutions',
  ),
  websites: servicePage(
    '/solutions/websites-web-apps',
    'AI Website Development Company in Ahmedabad | VYSON AI',
    'AI-enabled websites and web apps for businesses in Ahmedabad and across Gujarat. Fast on every phone and built to turn visitors into enquiries.',
    [SOLUTIONS],
    'AI-Enabled Websites & Web Apps',
  ),
  threeDWebsites: servicePage(
    '/solutions/websites-web-apps/3d-ai-websites',
    '3D Website Design With AI Chat in India | VYSON AI, Ahmedabad',
    '3D websites with an AI assistant for shops, studios and brands across India. Visitors turn your product around, ask questions and leave an enquiry.',
    [SOLUTIONS, WEBSITES],
    '3D AI Websites',
  ),
  businessWebsites: servicePage(
    '/solutions/websites-web-apps/business-websites',
    'Business Website Design Company in India | VYSON AI, Ahmedabad',
    'Business websites for clinics, firms and factories across India. Clear pages, fast on every phone and built to bring enquiries. Based in Ahmedabad, Gujarat.',
    [SOLUTIONS, WEBSITES],
    'Business Websites',
  ),
  portfolioCatalogue: servicePage(
    '/solutions/websites-web-apps/portfolio-catalogue-websites',
    'Portfolio & Catalogue Website Design in India | VYSON AI',
    'Portfolio and product catalogue websites for studios, stores and makers across India. Visitors filter, pick a piece and ask you about it on WhatsApp.',
    [SOLUTIONS, WEBSITES],
    'Portfolio & Catalogue Websites',
  ),
  webApps: servicePage(
    '/solutions/websites-web-apps/web-apps-client-portals',
    'Web App & Client Portal Development in India | VYSON AI',
    'Web apps and portals where clients, dealers or staff sign in to order, approve and track work. For businesses across India, based in Ahmedabad.',
    [SOLUTIONS, WEBSITES],
    'Web Apps & Client Portals',
  ),
  landingPages: servicePage(
    '/solutions/websites-web-apps/landing-pages',
    'Landing Page Design for Ads in India | VYSON AI, Ahmedabad',
    'Landing pages for Google, Facebook and Instagram ads. One offer, one button, and every lead tagged with its ad. For businesses across India.',
    [SOLUTIONS, WEBSITES],
    'Landing Pages for Ads',
  ),
  crm: servicePage(
    '/solutions/crm-erp',
    'CRM Automation & ERP Company in Ahmedabad | VYSON AI',
    'CRM and ERP systems for small businesses in Ahmedabad and Gujarat: leads, follow-ups, sales pipeline, operations and reports in one place.',
    [SOLUTIONS],
    'CRM & ERP Solutions',
  ),
  leadFollowUp: servicePage(
    '/solutions/crm-erp/lead-follow-up-automation',
    'Lead Follow-up Automation CRM in India | VYSON AI, Ahmedabad',
    'CRM with automatic lead follow-up for businesses across India. Every enquiry gets an owner, a reminder and a next step. Based in Ahmedabad, Gujarat.',
    [SOLUTIONS, CRM],
    'Lead Follow-up Automation',
  ),
  customerRecords: servicePage(
    '/solutions/crm-erp/customer-record-automation',
    'Customer Record Automation for Business in India | VYSON AI',
    'Bring customer details from WhatsApp, calls, email and Excel into one CRM record. For small businesses across India, based in Ahmedabad, Gujarat.',
    [SOLUTIONS, CRM],
    'Customer Record Automation',
  ),
  salesPipeline: servicePage(
    '/solutions/crm-erp/sales-pipeline-automation',
    'Sales Pipeline Automation CRM in India | VYSON AI, Ahmedabad',
    'See every open deal, its value and its stage, and get told when one is stuck. Sales pipeline CRM for small businesses across India.',
    [SOLUTIONS, CRM],
    'Sales Pipeline Automation',
  ),
  taskReminders: servicePage(
    '/solutions/crm-erp/task-reminder-automation',
    'Task & Reminder Automation for Teams in India | VYSON AI',
    'Tasks with an owner, a time and automatic reminders, so work is done without chasing. For small business teams across India.',
    [SOLUTIONS, CRM],
    'Task & Reminder Automation',
  ),
  stockOrders: servicePage(
    '/solutions/crm-erp/stock-order-automation',
    'Stock & Order Management Automation in India | VYSON AI',
    'Stock that updates with every sale, low stock alerts and purchase orders ready to approve. ERP for traders and stores across India.',
    [SOLUTIONS, CRM],
    'Stock & Order Automation',
  ),
  businessReports: servicePage(
    '/solutions/crm-erp/automatic-business-reports',
    'Automatic Business Reports & Dashboards in India | VYSON AI',
    'Sales, leads and payments added up for you and sent as a short report, daily or weekly. For business owners across India, based in Ahmedabad.',
    [SOLUTIONS, CRM],
    'Automatic Business Reports',
  ),
  crmDemo: page(
    '/solutions/crm-erp/demo',
    'CRM Demo With Sample Data | VYSON AI',
    'Try the VYSON AI CRM demo with sample data: leads, sales pipeline, tasks and reports in one place.',
    [SOLUTIONS, CRM],
    'CRM Demo',
  ),
  automation: servicePage(
    '/solutions/automation',
    'AI Automation Company in Ahmedabad, Gujarat | VYSON AI',
    'AI automation for businesses in Ahmedabad and Gujarat: AI voice receptionist, WhatsApp automation, Meta ads leads and LinkedIn outreach.',
    [SOLUTIONS],
    'Business Automation & AI Agents',
  ),
  aiReceptionist: servicePage(
    '/solutions/automation/ai-receptionist',
    'AI Receptionist for Businesses in India | VYSON AI, Ahmedabad',
    'AI receptionist for businesses across India. Answers calls when you are busy or closed, notes details and books appointments. Based in Ahmedabad, Gujarat.',
    [SOLUTIONS, AUTOMATION],
    'AI Receptionist',
  ),
  whatsappAutomation: servicePage(
    '/solutions/automation/whatsapp-automation',
    'WhatsApp Automation for Business in India | VYSON AI, Ahmedabad',
    'WhatsApp automation for businesses across India: instant replies, enquiries saved to your CRM, reminders and follow-ups. Based in Ahmedabad, Gujarat.',
    [SOLUTIONS, AUTOMATION],
    'WhatsApp Automation',
  ),
  metaAds: servicePage(
    '/solutions/automation/meta-ads-lead-automation',
    'Meta Ads Lead Automation in India | VYSON AI, Ahmedabad',
    'Facebook and Instagram leads sent straight to the right person with a label and reminder. Lead automation for businesses across India.',
    [SOLUTIONS, AUTOMATION],
    'Meta Ads Lead Automation',
  ),
  linkedIn: servicePage(
    '/solutions/automation/linkedin-lead-generation',
    'LinkedIn Lead Generation & Outreach in India | VYSON AI',
    'Find the right people on LinkedIn and send personal messages you approve first. B2B lead generation for companies across India.',
    [SOLUTIONS, AUTOMATION],
    'LinkedIn Lead Generation',
  ),
  about: page(
    '/about',
    'About VYSON AI | AI & Automation Company in Ahmedabad',
    'Meet VYSON AI and its founder, Vijeta Singh Rajput. From Ahmedabad, Gujarat, we build AI agents, WhatsApp support, websites and CRM for small businesses.',
    [],
    'About',
  ),
  contact: page(
    '/contact',
    'Contact VYSON AI, Ahmedabad | Book a Free Discovery Call',
    'Book a free 60-minute Solution Discovery Call with VYSON AI, Ahmedabad. Tell us how your business runs and get a straight answer on what to improve.',
    [],
    'Contact',
  ),
  bookCall: page(
    '/book-call',
    'Pick a Time for Your Call | VYSON AI',
    'Choose a time for your free 60-minute Solution Discovery Call with VYSON AI.',
  ),
  blog: page(
    '/blog',
    'Blog | AI Agents, WhatsApp Automation & CRM Guides | VYSON-AI',
    'Practical guides on AI agents, WhatsApp automation, CRM and websites for small businesses in India. Plain-English explanations, no jargon, no invented statistics.',
    [],
    'Blog',
  ),
  privacy: page(
    '/privacy-policy',
    'Privacy Policy | VYSON-AI',
    'How VYSON-AI collects, uses and protects the information you share through our website, contact form, Solution Discovery Call form and chat widget. Plain English privacy policy.',
    [],
    'Privacy Policy',
  ),
  terms: page(
    '/terms',
    'Terms of Use | VYSON-AI',
    'The terms for using the VYSON-AI website and services — our free Solution Discovery Call, estimates, AI and automation disclaimers, intellectual property and liability, in plain English.',
    [],
    'Terms of Use',
  ),
};

type SeoPost = {
  slug: string;
  title: string;
  summary: string;
  dateISO: string;
  seoTitle: string;
  seoDescription: string;
  faq: { question: string; answer: string }[];
};

export const blogPostSeo = (post: SeoPost): PageSeo => {
  const seo = page(`/blog/${post.slug}`, post.seoTitle, post.seoDescription, [BLOG], post.title);
  return { ...seo, schema: [...seo.schema, blogPosting(post, seo.canonical), faqPage(post.faq)] };
};

export const withFaq = (seo: PageSeo, faq: SeoPost['faq']): PageSeo => ({
  ...seo,
  schema: [...seo.schema, faqPage(faq)],
});
