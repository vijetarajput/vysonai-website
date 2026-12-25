import { automationServices, crmCapabilities, solutions, webCapabilities, type Capability } from '@/mocks/vyson';

export type SolutionItem = { title: string; text: string; icon: string; to: string };

const toItem = ({ text, icon, page }: Pick<Capability, 'text' | 'icon' | 'page'>): SolutionItem => ({
  title: page.name,
  text,
  icon,
  to: page.to,
});

const itemsBySlug: Record<string, SolutionItem[]> = {
  'websites-web-apps': webCapabilities.map(toItem),
  'crm-erp': crmCapabilities.map(toItem),
  automation: automationServices.map((service) => toItem({ ...service, text: service.short })),
};

/** Every solution under its category, for the menu and the Solutions page. */
export const solutionGroups = solutions.map((category) => ({ ...category, items: itemsBySlug[category.slug] }));
