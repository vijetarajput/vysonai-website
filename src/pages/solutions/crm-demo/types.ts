export type DemoView = 'overview' | 'leads' | 'pipeline' | 'tasks' | 'reports';

export const demoViews: { id: DemoView; label: string; icon: string }[] = [
  { id: 'overview', label: 'Overview', icon: 'ri-layout-grid-line' },
  { id: 'leads', label: 'Enquiries & leads', icon: 'ri-contacts-book-2-line' },
  { id: 'pipeline', label: 'Sales pipeline', icon: 'ri-node-tree' },
  { id: 'tasks', label: 'Tasks', icon: 'ri-checkbox-multiple-line' },
  { id: 'reports', label: 'Reports', icon: 'ri-bar-chart-box-line' },
];