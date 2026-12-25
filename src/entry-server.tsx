import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import { blogPostSeo, pageSeo, withFaq, type PageSeo } from './lib/pageSeo';
import { SITE_URL, toJsonLd } from './lib/structuredData';
import { posts } from './pages/blog/posts';
import { linkedIn } from './pages/solutions/automation/linkedin/content';
import { metaAds } from './pages/solutions/automation/meta-ads/content';
import { businessReports } from './pages/solutions/crm/business-reports/content';
import { customerRecords } from './pages/solutions/crm/customer-records/content';
import { salesPipeline } from './pages/solutions/crm/sales-pipeline/content';
import { stockOrders } from './pages/solutions/crm/stock-orders/content';
import { taskReminders } from './pages/solutions/crm/task-reminders/content';
import { aiReceptionist, whatsappAutomation } from './pages/solutions/services/content';
import { leadFollowUp } from './pages/solutions/services/crmContent';
import { threeDWebsites } from './pages/solutions/services/websiteContent';
import { businessWebsites } from './pages/solutions/websites/business-websites/content';
import { landingPages } from './pages/solutions/websites/landing-pages/content';
import { portfolioCatalogue } from './pages/solutions/websites/portfolio-catalogue/content';
import { webApps } from './pages/solutions/websites/web-apps/content';

/** Pages with questions and answers, which also go into their structured data. */
const solutionPages = [
  aiReceptionist,
  whatsappAutomation,
  threeDWebsites,
  leadFollowUp,
  businessWebsites,
  portfolioCatalogue,
  webApps,
  landingPages,
  customerRecords,
  salesPipeline,
  taskReminders,
  stockOrders,
  businessReports,
  metaAds,
  linkedIn,
];

const seoOfEveryPage: PageSeo[] = [
  ...Object.values(pageSeo).map((seo) => {
    const solution = solutionPages.find((page) => page.seo === seo);
    return solution ? withFaq(seo, solution.faq) : seo;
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
