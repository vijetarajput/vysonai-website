export const SITE_URL = 'https://www.vysonai.com';

export type PageSeo = {
  title: string;
  description: string;
  canonical: string;
};

const page = (path: string, title: string, description: string): PageSeo => ({
  title,
  description,
  canonical: `${SITE_URL}${path}`,
});

/**
 * Search title, description and address of every fixed page. The pages use it in the
 * browser, and vite.config.ts writes the same values into each page's HTML at build time.
 */
export const pageSeo = {
  home: page(
    '/',
    'VYSON AI | AI Automation & Website Company in Ahmedabad',
    'VYSON AI in Ahmedabad, Gujarat builds AI agents, WhatsApp automation, websites and CRM for small businesses. Book a free 30-minute call.',
  ),
  solutions: page(
    '/solutions',
    'AI, CRM & Website Solutions in Ahmedabad | VYSON AI',
    'AI-enabled websites, CRM and ERP systems, and automation for calls, WhatsApp and leads. Built for small businesses in Ahmedabad and across India.',
  ),
  websites: page(
    '/solutions/websites-web-apps',
    'AI Website Development Company in Ahmedabad | VYSON AI',
    'AI-enabled websites and web apps for businesses in Ahmedabad and across Gujarat. Fast on every phone and built to turn visitors into enquiries.',
  ),
  crm: page(
    '/solutions/crm-erp',
    'CRM Automation & ERP Company in Ahmedabad | VYSON AI',
    'CRM and ERP systems for small businesses in Ahmedabad and Gujarat: leads, follow-ups, sales pipeline, operations and reports in one place.',
  ),
  crmDemo: page(
    '/solutions/crm-erp/demo',
    'CRM Demo With Sample Data | VYSON AI',
    'Try the VYSON AI CRM demo with sample data: leads, sales pipeline, tasks and reports in one place.',
  ),
  automation: page(
    '/solutions/automation',
    'AI Automation Company in Ahmedabad, Gujarat | VYSON AI',
    'AI automation for businesses in Ahmedabad and Gujarat: AI voice receptionist, WhatsApp automation, Meta ads leads and LinkedIn outreach.',
  ),
  aiReceptionist: page(
    '/solutions/automation/ai-receptionist',
    'AI Receptionist for Businesses in India | VYSON AI, Ahmedabad',
    'AI receptionist for businesses across India. Answers calls when you are busy or closed, notes details and books appointments. Based in Ahmedabad, Gujarat.',
  ),
  whatsappAutomation: page(
    '/solutions/automation/whatsapp-automation',
    'WhatsApp Automation for Business in India | VYSON AI, Ahmedabad',
    'WhatsApp automation for businesses across India: instant replies, enquiries saved to your CRM, reminders and follow-ups. Based in Ahmedabad, Gujarat.',
  ),
  about: page(
    '/about',
    'About VYSON AI | AI & Automation Company in Ahmedabad',
    'Meet VYSON AI and its founder, Viijeta R. From Ahmedabad, Gujarat, we build AI agents, WhatsApp support, websites and CRM for small businesses.',
  ),
  contact: page(
    '/contact',
    'Contact VYSON AI, Ahmedabad | Book a Free Discovery Call',
    'Book a free 30-minute Solution Discovery Call with VYSON AI, Ahmedabad. Tell us how your business runs and get a straight answer on what to improve.',
  ),
  blog: page(
    '/blog',
    'Blog | AI Agents, WhatsApp Automation & CRM Guides | VYSON-AI',
    'Practical guides on AI agents, WhatsApp automation, CRM and websites for small businesses in India. Plain-English explanations, no jargon, no invented statistics.',
  ),
  privacy: page(
    '/privacy-policy',
    'Privacy Policy | VYSON-AI',
    'How VYSON-AI collects, uses and protects the information you share through our website, contact form, Solution Discovery Call form and chat widget. Plain English privacy policy.',
  ),
  terms: page(
    '/terms',
    'Terms of Use | VYSON-AI',
    'The terms for using the VYSON-AI website and services — our free Solution Discovery Call, estimates, AI and automation disclaimers, intellectual property and liability, in plain English.',
  ),
};

export const blogPostSeo = (post: { slug: string; seoTitle: string; seoDescription: string }): PageSeo =>
  page(`/blog/${post.slug}`, post.seoTitle, post.seoDescription);
