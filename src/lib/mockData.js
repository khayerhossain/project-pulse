export const USERS = [
  {
    id: 'u1',
    name: 'Admin User',
    email: 'admin@pulse.com',
    role: 'admin',
    avatar: 'https://i.pravatar.cc/150?u=admin',
  },
  {
    id: 'u2',
    name: 'John Employee',
    email: 'john@pulse.com',
    role: 'employee',
    avatar: 'https://i.pravatar.cc/150?u=john',
  },
  {
    id: 'u3',
    name: 'Sarah Client',
    email: 'sarah@client.com',
    role: 'client',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    company: 'TechCorp Inc.',
  },
];

export const PROJECTS = [
  {
    id: 'p1',
    name: 'TechCorp CRM Revamp',
    client: 'TechCorp Inc.',
    clientId: 'u3',
    managerId: 'u1', // assigned admin/manager
    teamIds: ['u2'],
    startDate: '2024-01-15',
    deadline: '2024-06-30',
    status: 'In Progress',
    description: 'Complete overhaul of the legacy CRM system with modern UI and AI features.',
    healthScore: 85, // Computed dynamically in real app, mocked here for list views
    recentActivity: [
      { id: 'a1', type: 'check-in', user: 'John Employee', date: '2024-05-20', content: 'Completed phase 2 api integration' },
      { id: 'a2', type: 'feedback', user: 'Sarah Client', date: '2024-05-18', content: 'Love the new dashboard design!' },
    ]
  },
  {
    id: 'p2',
    name: 'Alpha Logistics App',
    client: 'Alpha Logistics',
    clientId: 'u4', // details not in top list for brevity
    managerId: 'u1',
    teamIds: ['u2'],
    startDate: '2024-03-01',
    deadline: '2024-09-15',
    status: 'At Risk',
    description: 'Mobile logistics tracking application for field drivers.',
    healthScore: 45,
    recentActivity: [
      { id: 'a3', type: 'risk', user: 'John Employee', date: '2024-05-21', content: 'API Rate limits causing delays' },
    ]
  },
  {
    id: 'p3',
    name: 'Beta E-commerce',
    client: 'Beta Retail',
    clientId: 'u5',
    managerId: 'u1',
    teamIds: [],
    startDate: '2024-02-10',
    deadline: '2024-08-20',
    status: 'On Track',
    description: 'Headless e-commerce platform using Shopify.',
    healthScore: 92,
    recentActivity: []
  }
];

export const RISKS = [
  {
    id: 'r1',
    projectId: 'p2',
    reportedBy: 'u2',
    title: '3rd Party API Instability',
    severity: 'High', // Low, Medium, High, Critical
    status: 'Open', // Open, Resolved
    date: '2024-05-21',
  },
  {
    id: 'r2',
    projectId: 'p1',
    reportedBy: 'u2',
    title: 'Scope Creep in Reporting Module',
    severity: 'Medium',
    status: 'Resolved',
    date: '2024-04-10',
  }
];

export const CHECKINS = [
  {
    id: 'c1',
    projectId: 'p1',
    userId: 'u2',
    week: '2024-W21',
    progress: 'Implemented the new authentication flow and user profile pages.',
    blockers: 'None currently.',
    confidence: 5, // 1-5
    date: '2024-05-24',
  }
];

export const FEEDBACK = [
  {
    id: 'f1',
    projectId: 'p1',
    userId: 'u3',
    week: '2024-W20',
    satisfaction: 5, // 1-5
    communication: 4, // 1-5
    comment: 'The progress is great, but lets meet faster next time.',
    flaggedIssue: false,
    date: '2024-05-18',
  }
];
