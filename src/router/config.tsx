import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import Home from "../pages/home/page";

// Every page except the home page is loaded as its own chunk, so the first
// visit only downloads the code for the page being opened.
const SolutionsPage = lazy(() => import("../pages/solutions/page"));
const WebsitesPage = lazy(() => import("../pages/solutions/websites/page"));
const ThreeDWebsitesPage = lazy(() => import("../pages/solutions/websites/3d-ai-websites/page"));
const CrmPage = lazy(() => import("../pages/solutions/crm/page"));
const LeadFollowUpPage = lazy(() => import("../pages/solutions/crm/lead-follow-up/page"));
const CrmDemoPage = lazy(() => import("../pages/solutions/crm-demo/page"));
const AutomationPage = lazy(() => import("../pages/solutions/automation/page"));
const AiReceptionistPage = lazy(() => import("../pages/solutions/automation/ai-receptionist/page"));
const WhatsappAutomationPage = lazy(() => import("../pages/solutions/automation/whatsapp-automation/page"));
const BusinessWebsitesPage = lazy(() => import("../pages/solutions/websites/business-websites/page"));
const PortfolioCataloguePage = lazy(() => import("../pages/solutions/websites/portfolio-catalogue/page"));
const WebAppsPage = lazy(() => import("../pages/solutions/websites/web-apps/page"));
const LandingPagesPage = lazy(() => import("../pages/solutions/websites/landing-pages/page"));
const CustomerRecordsPage = lazy(() => import("../pages/solutions/crm/customer-records/page"));
const SalesPipelinePage = lazy(() => import("../pages/solutions/crm/sales-pipeline/page"));
const TaskRemindersPage = lazy(() => import("../pages/solutions/crm/task-reminders/page"));
const StockOrdersPage = lazy(() => import("../pages/solutions/crm/stock-orders/page"));
const BusinessReportsPage = lazy(() => import("../pages/solutions/crm/business-reports/page"));
const MetaAdsPage = lazy(() => import("../pages/solutions/automation/meta-ads/page"));
const LinkedInPage = lazy(() => import("../pages/solutions/automation/linkedin/page"));
const AboutPage = lazy(() => import("../pages/about/page"));
const ContactPage = lazy(() => import("../pages/contact/page"));
const BookCallPage = lazy(() => import("../pages/book-call/page"));
const PrivacyPolicyPage = lazy(() => import("../pages/privacy/page"));
const TermsPage = lazy(() => import("../pages/terms/page"));
const BlogPage = lazy(() => import("../pages/blog/page"));
const BlogPostPage = lazy(() => import("../pages/blog/post/page"));
const NotFound = lazy(() => import("../pages/NotFound"));

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/solutions",
    element: <SolutionsPage />,
  },
  {
    path: "/solutions/websites-web-apps",
    element: <WebsitesPage />,
  },
  {
    path: "/solutions/websites-web-apps/3d-ai-websites",
    element: <ThreeDWebsitesPage />,
  },
  {
    path: "/solutions/websites-web-apps/business-websites",
    element: <BusinessWebsitesPage />,
  },
  {
    path: "/solutions/websites-web-apps/portfolio-catalogue-websites",
    element: <PortfolioCataloguePage />,
  },
  {
    path: "/solutions/websites-web-apps/web-apps-client-portals",
    element: <WebAppsPage />,
  },
  {
    path: "/solutions/websites-web-apps/landing-pages",
    element: <LandingPagesPage />,
  },
  {
    path: "/solutions/crm-erp",
    element: <CrmPage />,
  },
  {
    path: "/solutions/crm-erp/lead-follow-up-automation",
    element: <LeadFollowUpPage />,
  },
  {
    path: "/solutions/crm-erp/demo",
    element: <CrmDemoPage />,
  },
  {
    path: "/solutions/crm-erp/customer-record-automation",
    element: <CustomerRecordsPage />,
  },
  {
    path: "/solutions/crm-erp/sales-pipeline-automation",
    element: <SalesPipelinePage />,
  },
  {
    path: "/solutions/crm-erp/task-reminder-automation",
    element: <TaskRemindersPage />,
  },
  {
    path: "/solutions/crm-erp/stock-order-automation",
    element: <StockOrdersPage />,
  },
  {
    path: "/solutions/crm-erp/automatic-business-reports",
    element: <BusinessReportsPage />,
  },
  {
    path: "/solutions/automation",
    element: <AutomationPage />,
  },
  {
    path: "/solutions/automation/ai-receptionist",
    element: <AiReceptionistPage />,
  },
  {
    path: "/solutions/automation/whatsapp-automation",
    element: <WhatsappAutomationPage />,
  },
  {
    path: "/solutions/automation/meta-ads-lead-automation",
    element: <MetaAdsPage />,
  },
  {
    path: "/solutions/automation/linkedin-lead-generation",
    element: <LinkedInPage />,
  },
  {
    path: "/services",
    element: <Navigate to="/solutions" replace />,
  },
  {
    path: "/about",
    element: <AboutPage />,
  },
  {
    path: "/contact",
    element: <ContactPage />,
  },
  {
    path: "/book-call",
    element: <BookCallPage />,
  },
  {
    path: "/privacy-policy",
    element: <PrivacyPolicyPage />,
  },
  {
    path: "/terms",
    element: <TermsPage />,
  },
  {
    path: "/blog",
    element: <BlogPage />,
  },
  {
    path: "/blog/:slug",
    element: <BlogPostPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;