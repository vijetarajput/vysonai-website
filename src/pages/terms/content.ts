import type { LegalSection } from '@/lib/legal';

export const LAST_UPDATED = 'December 2026';
export const CONTACT_EMAIL = 'viijetar@vysonai.com';
export const LOCATION = 'Gujarat, India';

export const termsSections: LegalSection[] = [
  {
    id: 'about-these-terms',
    title: 'About these terms',
    blocks: [
      {
        kind: 'p',
        text: 'These terms explain the rules for using the VYSON-AI website. When you browse this site, send us an enquiry or use any part of it, you agree to these terms. If you do not agree with them, please do not use the website.',
      },
      {
        kind: 'p',
        text: 'Please also read our Privacy Policy, which explains how we handle your personal information.',
      },
      {
        kind: 'p',
        text: `These terms do not replace a project agreement. If we agree in writing to do work for you, that written agreement takes priority over anything on this website. If you have a question about any of this, email ${CONTACT_EMAIL}.`,
      },
    ],
  },
  {
    id: 'our-services',
    title: 'Our services',
    blocks: [
      {
        kind: 'p',
        text: 'VYSON-AI builds AI-enabled websites and web apps, CRM and ERP solutions, and business automation and AI agents for small and medium businesses.',
      },
      {
        kind: 'p',
        text: 'This website describes what we do and how we usually approach it. It is information, not an offer. Every project is different, so the actual scope, features, price and delivery dates are agreed separately in a written proposal or agreement before work begins.',
      },
      {
        kind: 'p',
        text: 'Nothing on this website forms a contract for services until both sides have signed or confirmed a written proposal.',
      },
    ],
  },
  {
    id: 'free-business-audit',
    title: 'Free Solution Discovery Call',
    blocks: [
      {
        kind: 'p',
        text: 'The free Solution Discovery Call is a 30-minute conversation about how your business runs today and where technology could help. You get our honest recommendations based on what you tell us.',
      },
      {
        kind: 'list',
        items: [
          { text: 'It is free of charge and there is no obligation to buy anything afterwards.' },
          { text: 'It is advice based on the information you share with us, not a technical audit of your systems.' },
          { text: 'It is not a guarantee of results, savings or revenue.' },
          { text: 'You are responsible for deciding whether to act on any recommendation.' },
        ],
      },
      {
        kind: 'p',
        text: 'We may need to reschedule a call. If that happens, we will offer another time as soon as possible.',
      },
    ],
  },
  {
    id: 'estimates-and-timelines',
    title: 'Estimates and timelines',
    blocks: [
      {
        kind: 'p',
        text: 'Any timelines, delivery windows or typical durations shown on this website are examples based on similar projects. They are not a promise.',
      },
      {
        kind: 'p',
        text: 'The final scope, price and delivery timeline for your project are the ones written in your proposal or agreement. Those can change only if both sides agree to a change in writing.',
      },
      {
        kind: 'p',
        text: 'Timelines also depend on things outside our control, such as your feedback, content and approvals, third-party tools, and access to your existing systems.',
      },
    ],
  },
  {
    id: 'use-of-the-website',
    title: 'Use of the website',
    blocks: [
      { kind: 'p', text: 'You are welcome to read, share and link to this website. You must not:' },
      {
        kind: 'list',
        items: [
          { text: 'try to hack, break, overload or gain unauthorised access to the website or its systems.' },
          { text: 'scrape, copy or harvest content or data from the site in bulk, by hand or with automated tools.' },
          { text: 'use the site to send spam, malware or anything unlawful, misleading or harmful.' },
          { text: 'impersonate VYSON-AI, our team or another person, or misrepresent your connection to us.' },
          { text: 'use our name, logo or content in a way that suggests we endorse you without our written permission.' },
        ],
      },
      {
        kind: 'p',
        text: 'If you break these rules, we may block your access to the website and take further action if the law allows it.',
      },
    ],
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual property',
    blocks: [
      {
        kind: 'p',
        text: 'The content, design, layout, written copy, graphics and the VYSON-AI name and logo on this website belong to us or are used with permission. You may not copy or reuse them for commercial purposes without our written consent.',
      },
      {
        kind: 'p',
        text: 'Ownership of the work we create for clients — such as a website, a CRM build or an automation flow — is set out in that project’s written agreement. Typically, ownership or a licence transfers to you once the project is complete and paid for in full.',
      },
      {
        kind: 'p',
        text: 'Tools, frameworks, internal templates and reusable components that we bring to a project stay ours, unless the agreement says otherwise.',
      },
    ],
  },
  {
    id: 'information-you-send',
    title: 'Information you send us',
    blocks: [
      {
        kind: 'p',
        text: 'When you send us information through our forms, chat widget or email, you confirm that it is accurate and that you have the right to share it. If you send us details about your business, your customers or your team, you confirm you are allowed to do so.',
      },
      {
        kind: 'p',
        text: 'Please do not send us passwords, card details or other highly sensitive information through website forms. We will never ask you for a password in a form.',
      },
      {
        kind: 'p',
        text: 'We use what you send us only as described in our Privacy Policy.',
      },
    ],
  },
  {
    id: 'ai-and-automation',
    title: 'AI and automation disclaimer',
    blocks: [
      {
        kind: 'p',
        text: 'Some of the systems we build use AI, including chat assistants, voice agents and automated workflows. AI is useful, but it is not perfect. Outputs can be incomplete, out of date or simply wrong.',
      },
      {
        kind: 'list',
        items: [
          { text: 'AI-generated content, drafts, summaries and replies should be reviewed before they are used or sent to your customers.' },
          { text: 'Keep a human in the loop for anything important — pricing, legal, medical, financial or contractual matters.' },
          { text: 'Automations depend on the data and rules they are given. If inputs are wrong, outputs will be too.' },
          { text: 'You are responsible for how AI and automated systems are used inside your business, and for any decision made from their output.' },
        ],
      },
      {
        kind: 'p',
        text: 'We design systems with checks and human review where it matters, but we cannot guarantee that an AI output will always be correct.',
      },
    ],
  },
  {
    id: 'no-guarantees',
    title: 'No guarantees',
    blocks: [
      {
        kind: 'p',
        text: 'We do not guarantee specific business results. That includes revenue, sales, leads, conversion rates, search rankings, traffic, cost savings or time saved.',
      },
      {
        kind: 'p',
        text: 'Results depend on many things outside our control — your market, your team, your pricing, your competition and how a tool is used after launch. What we do guarantee is that we will do the work described in your agreement with reasonable skill and care.',
      },
      {
        kind: 'p',
        text: 'The website is provided as it is. We try to keep it accurate and available, but we do not promise it will always be error-free or uninterrupted.',
      },
    ],
  },
  {
    id: 'limitation-of-liability',
    title: 'Limitation of liability',
    blocks: [
      {
        kind: 'p',
        text: 'To the extent the law allows, VYSON-AI is not liable for indirect or consequential losses. That includes lost profits, lost revenue, lost business, lost data or lost opportunity, however they arise from using this website or from a project.',
      },
      {
        kind: 'p',
        text: 'Where liability cannot be excluded, our total liability for a project is limited to the amount you have paid us for that project in the twelve months before the claim arose, unless your written agreement says something different.',
      },
      {
        kind: 'p',
        text: 'Nothing in these terms limits liability that cannot legally be limited, such as liability for fraud or for death or personal injury caused by negligence.',
      },
    ],
  },
  {
    id: 'third-party-links',
    title: 'Third-party links and tools',
    blocks: [
      {
        kind: 'p',
        text: 'This website may link to other websites, or our projects may rely on third-party tools and platforms. We do not control those websites or tools, and we are not responsible for their content, pricing, availability or how they handle data.',
      },
      {
        kind: 'p',
        text: 'If a third-party service changes or stops working, we will help where we reasonably can, but we cannot guarantee the behaviour of a service we do not own.',
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy',
    blocks: [
      {
        kind: 'p',
        text: 'Our Privacy Policy explains what personal information we collect through this website, why we collect it, who we share it with and the rights you have. It forms part of these terms.',
      },
      {
        kind: 'note',
        text: 'Read the Privacy Policy at /privacy-policy',
      },
    ],
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    blocks: [
      {
        kind: 'p',
        text: 'We may update these terms as our services or the law change. The date at the top of this page shows when they were last updated. Continuing to use the website after a change means you accept the updated terms.',
      },
      {
        kind: 'p',
        text: 'Changes do not affect the terms of a project agreement that is already in place, unless both sides agree in writing.',
      },
    ],
  },
  {
    id: 'governing-law',
    title: 'Governing law and jurisdiction',
    blocks: [
      {
        kind: 'p',
        text: `These terms are governed by the laws of India. Any dispute relating to this website or these terms will be handled by the courts of Gujarat, India. If you are a business outside India, this does not remove any protection you have under the mandatory law of your own country.`,
      },
      {
        kind: 'p',
        text: 'Where a project agreement states a different governing law, that agreement applies to that project.',
      },
    ],
  },
  {
    id: 'contact',
    title: 'Contact us',
    blocks: [
      {
        kind: 'p',
        text: `Questions about these terms? Email ${CONTACT_EMAIL} and a real person will reply, usually within one business day.`,
      },
      {
        kind: 'note',
        text: `VYSON-AI · ${LOCATION} · ${CONTACT_EMAIL}`,
      },
    ],
  },
];