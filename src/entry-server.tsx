import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import { blogPostSeo, pageSeo, withFaq, type PageSeo } from './lib/pageSeo';
import { SITE_URL, toJsonLd } from './lib/structuredData';
import { posts } from './pages/blog/posts';
import { aiReceptionist, whatsappAutomation } from './pages/solutions/services/content';
import { leadFollowUp } from './pages/solutions/services/crmContent';
import { threeDWebsites } from './pages/solutions/services/websiteContent';

const seoOfEveryPage: PageSeo[] = [
  ...Object.values({
    ...pageSeo,
    aiReceptionist: withFaq(aiReceptionist.seo, aiReceptionist.faq),
    whatsappAutomation: withFaq(whatsappAutomation.seo, whatsappAutomation.faq),
    threeDWebsites: withFaq(threeDWebsites.seo, threeDWebsites.faq),
    leadFollowUp: withFaq(leadFollowUp.seo, leadFollowUp.faq),
  }),
  ...posts.map(blogPostSeo),
];

/** Every page the build writes as HTML. Used by scripts/prerender.mjs. */
export const pages = seoOfEveryPage.map(({ title, description, canonical, schema }) => ({
  path: canonical.slice(SITE_URL.length),
  title,
  description,
  canonical,
  jsonLd: toJsonLd(schema),
}));

export async function render(path: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={path}>
        <AppShell />
      </StaticRouter>
    </StrictMode>,
    { onError: (error) => { throw error; } },
  );
  return new Response(prelude).text();
}
