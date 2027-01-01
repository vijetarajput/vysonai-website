export const SITE_URL = 'https://www.vysonai.com';

const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'VYSON AI',
  alternateName: ['VYSON-AI', 'Vyson AI'],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/vyson-icon-180.png`,
  image: `${SITE_URL}/images/share.jpg`,
  description:
    'VYSON AI builds AI agents, WhatsApp customer support, websites and CRM for small businesses in India.',
  email: 'contact@vysonai.com',
  founder: { '@type': 'Person', name: 'Vijeta Singh Rajput' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ahmedabad',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
  areaServed: { '@type': 'Country', name: 'India' },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: 'contact@vysonai.com',
    url: `${SITE_URL}/contact`,
  },
};

const WEBSITE = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'VYSON AI',
  url: `${SITE_URL}/`,
  inLanguage: 'en',
  publisher: { '@id': ORGANIZATION['@id'] },
};

export type Crumb = { name: string; path: string };

export const breadcrumbs = (crumbs: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: `${SITE_URL}${crumb.path}`,
  })),
});

export const service = (name: string, description: string, url: string) => ({
  '@type': 'Service',
  name,
  serviceType: name,
  description,
  url,
  provider: { '@id': ORGANIZATION['@id'] },
  areaServed: { '@type': 'Country', name: 'India' },
});

export const faqPage = (faq: { question: string; answer: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: faq.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
});

export const blogPosting = (post: { title: string; summary: string; dateISO: string }, url: string) => ({
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.summary,
  datePublished: post.dateISO,
  inLanguage: 'en',
  url,
  mainEntityOfPage: url,
  image: ORGANIZATION.image,
  author: { '@id': ORGANIZATION['@id'] },
  publisher: { '@id': ORGANIZATION['@id'] },
});

/** The page's structured data as one JSON string: the business, the site, then what the page adds. */
export const toJsonLd = (schema: object[]) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': [ORGANIZATION, WEBSITE, ...schema] });
