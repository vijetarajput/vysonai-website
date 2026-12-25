export const demoKpis = [
  { label: 'Open enquiries', value: '42', note: '+8 this week', icon: 'ri-mail-unread-line' },
  { label: 'Follow-ups due today', value: '11', note: '3 overdue', icon: 'ri-calendar-check-line' },
  { label: 'Open pipeline', value: '$184,500', note: '18 opportunities', icon: 'ri-funds-line' },
  { label: 'Won this month', value: '$62,400', note: '7 deals', icon: 'ri-trophy-line' },
];

export const demoLeads = [
  {
    id: 'LD-1042',
    company: 'Meridian Interiors',
    contact: 'Aarti Mehta',
    source: 'Website',
    value: 24000,
    stage: 'Proposal',
    owner: 'R. Shah',
    updated: 'Today · 10:12',
  },
  {
    id: 'LD-1041',
    company: 'Shah Jewellers',
    contact: 'Rohit Shah',
    source: 'WhatsApp',
    value: 18500,
    stage: 'Contacted',
    owner: 'V. Desai',
    updated: 'Today · 09:40',
  },
  {
    id: 'LD-1040',
    company: 'Northline Studio',
    contact: 'Neha Patel',
    source: 'Meta ads',
    value: 9600,
    stage: 'New',
    owner: 'R. Shah',
    updated: 'Today · 08:55',
  },
  {
    id: 'LD-1039',
    company: 'Bluegate Interiors',
    contact: 'Imran Qureshi',
    source: 'Website',
    value: 31500,
    stage: 'Qualified',
    owner: 'P. Nair',
    updated: 'Yesterday',
  },
  {
    id: 'LD-1038',
    company: 'Willow & Co',
    contact: 'Sara Williams',
    source: 'LinkedIn',
    value: 42000,
    stage: 'Proposal',
    owner: 'V. Desai',
    updated: 'Yesterday',
  },
  {
    id: 'LD-1037',
    company: 'Desai Textiles',
    contact: 'Vikram Desai',
    source: 'Referral',
    value: 12800,
    stage: 'Won',
    owner: 'R. Shah',
    updated: '2 days ago',
  },
  {
    id: 'LD-1036',
    company: 'Nair Dental',
    contact: 'Priya Nair',
    source: 'WhatsApp',
    value: 7400,
    stage: 'New',
    owner: 'P. Nair',
    updated: '2 days ago',
  },
  {
    id: 'LD-1035',
    company: 'Hughes & Park',
    contact: 'Tom Hughes',
    source: 'LinkedIn',
    value: 56000,
    stage: 'Qualified',
    owner: 'V. Desai',
    updated: '3 days ago',
  },
  {
    id: 'LD-1034',
    company: 'Rao Design',
    contact: 'Ananya Rao',
    source: 'Website',
    value: 15200,
    stage: 'Won',
    owner: 'R. Shah',
    updated: '4 days ago',
  },
  {
    id: 'LD-1033',
    company: 'Okafor Consulting',
    contact: 'Daniel Okafor',
    source: 'Meta ads',
    value: 8900,
    stage: 'Lost',
    owner: 'P. Nair',
    updated: '5 days ago',
  },
];

export const demoStages = [
  { name: 'New enquiry', tone: 'slate', leads: ['LD-1040', 'LD-1036'] },
  { name: 'Contacted', tone: 'blue', leads: ['LD-1041'] },
  { name: 'Qualified', tone: 'blue', leads: ['LD-1039', 'LD-1035'] },
  { name: 'Proposal sent', tone: 'amber', leads: ['LD-1042', 'LD-1038'] },
  { name: 'Won', tone: 'green', leads: ['LD-1037', 'LD-1034'] },
];

export const demoTasks = [
  { id: 'T-01', title: 'Call Aarti Mehta about the proposal revision', company: 'Meridian Interiors', due: 'Today', done: false },
  { id: 'T-02', title: 'Send jewellery catalogue scope document', company: 'Shah Jewellers', due: 'Today', done: false },
  { id: 'T-03', title: 'Follow up on Meta ad enquiry', company: 'Northline Studio', due: 'Overdue · 1 day', done: false },
  { id: 'T-04', title: 'Prepare CRM demo walkthrough', company: 'Hughes & Park', due: 'Tomorrow', done: false },
  { id: 'T-05', title: 'Share website maintenance options', company: 'Bluegate Interiors', due: 'This week', done: true },
  { id: 'T-06', title: 'Send invoice for phase one', company: 'Desai Textiles', due: 'This week', done: true },
  { id: 'T-07', title: 'Log notes from discovery call', company: 'Willow & Co', due: 'This week', done: true },
];

export const demoActivity = [
  { who: 'Website form', action: 'New enquiry received', detail: 'Northline Studio · landing page redesign', time: '08:55' },
  { who: 'R. Shah', action: 'Moved lead to Proposal', detail: 'Meridian Interiors · $24,000', time: '09:20' },
  { who: 'WhatsApp agent', action: 'Captured enquiry', detail: 'Shah Jewellers · catalogue question', time: '09:40' },
  { who: 'V. Desai', action: 'Logged a call', detail: 'Willow & Co · 14 minutes', time: '10:05' },
  { who: 'Meta ads', action: 'Lead synced', detail: 'Campaign "Studio — October"', time: '10:30' },
  { who: 'P. Nair', action: 'Marked task complete', detail: 'Bluegate Interiors · options sent', time: '11:15' },
];

export const demoMonthly = [
  { month: 'Jun', enquiries: 34, won: 6 },
  { month: 'Jul', enquiries: 41, won: 8 },
  { month: 'Aug', enquiries: 38, won: 7 },
  { month: 'Sep', enquiries: 47, won: 9 },
  { month: 'Oct', enquiries: 52, won: 11 },
  { month: 'Nov', enquiries: 42, won: 7 },
];

export const demoSources = [
  { label: 'Website forms', value: 38, tone: 'bg-blue-600' },
  { label: 'WhatsApp', value: 24, tone: 'bg-blue-400' },
  { label: 'Meta ads', value: 22, tone: 'bg-slate-400' },
  { label: 'LinkedIn', value: 16, tone: 'bg-slate-300' },
];

export const demoOperations = [
  { label: 'Projects in delivery', value: '14', note: '4 awaiting client feedback' },
  { label: 'Invoices outstanding', value: '6', note: '$28,900 total' },
  { label: 'Stock items below minimum', value: '9', note: 'Catalogue demo only' },
];