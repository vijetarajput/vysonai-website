import { automationServices, crmCapabilities, solutions, webCapabilities, type Capability } from '@/mocks/vyson';

export type SolutionItem = {
  title: string;
  text: string;
  icon: string;
  /** Its own page, or its place on the category page when it has none. */
  to: string;
  hasPage: boolean;
};

const fromCapability =
  (categoryPath: string) =>
  ({ id, title, text, icon, page }: Capability): SolutionItem => ({
    title: page?.name ?? title,
    text,
    icon,
    to: page?.to ?? `${categoryPath}#${id}`,
    hasPage: Boolean(page),
  });

const itemsBySlug: Record<string, (categoryPath: string) => SolutionItem[]> = {
  'websites-web-apps': (path) => webCapabilities.map(fromCapability(path)),
  'crm-erp': (path) => crmCapabilities.map(fromCapability(path)),
  automation: (path) =>
    automationServices.map((s) => ({
      title: s.title,
      text: s.short,
      icon: s.icon,
      to: s.to ?? `${path}#${s.id}`,
      hasPage: Boolean(s.to),
    })),
};

/** Every solution under its category, for the menu and the Solutions page. */
export const solutionGroups = solutions.map((category) => ({
  ...category,
  items: itemsBySlug[category.slug](category.to),
}));
