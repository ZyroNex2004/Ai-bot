export const mockEmails = [
  {
    id: 1,
    sender: 'client@hubspot.com',
    name: 'Sarah Johnson',
    subject: 'Inquiry about Enterprise Plan',
    preview: 'Hi there, I am interested in the enterprise plan and would like to schedule a demo...',
    date: '2023-10-24T10:30:00',
    priority: 'high',
    status: 'unread',
    messages: [
      { id: 1, sender: 'them', text: 'Hi there, I am interested in the enterprise plan.', date: '2023-10-24T10:30:00' },
      { id: 2, sender: 'you', text: 'Hi Sarah, thanks for reaching out. I will have our team contact you shortly.', date: '2023-10-24T10:35:00' }
    ]
  },
  {
    id: 2,
    sender: 'lead@techstart.io',
    name: 'Mike Ross',
    subject: 'Quick Question',
    preview: 'Does your tool integrate with Slack?',
    date: '2023-10-23T14:20:00',
    priority: 'medium',
    status: 'read',
    messages: []
  },
  {
    id: 3,
    sender: 'newsletter@marketing.com',
    name: 'Marketing Weekly',
    subject: 'This week in Marketing',
    preview: 'Check out the top trends for Q4...',
    date: '2023-10-21T09:00:00',
    priority: 'low',
    status: 'read',
    messages: []
  }
];

export const mockTemplates = [
  { id: 1, title: 'Introductory Email', category: 'Sales', content: 'Hello {{name}}, welcome to our platform...' },
  { id: 2, title: 'Follow Up', category: 'Follow-up', content: 'Just checking in to see if you have any questions...' },
  { id: 3, title: 'Meeting Request', category: 'Scheduling', content: 'Hi {{name}}, would you be available for a 15-minute call...' }
];

export const mockStats = {
  totalEmails: 1240,
  aiReplies: 854,
  activeClients: 42,
  pendingFollowUps: 12,
  emailTrend: [
    { day: 'Mon', sent: 40, opened: 30 },
    { day: 'Tue', sent: 55, opened: 45 },
    { day: 'Wed', sent: 45, opened: 40 },
    { day: 'Thu', sent: 60, opened: 50 },
    { day: 'Fri', sent: 85, opened: 75 },
    { day: 'Sat', sent: 20, opened: 15 },
    { day: 'Sun', sent: 15, opened: 10 },
  ]
};

export const mockActivity = [
  { id: 1, action: 'Email Sent', detail: 'Reply to Sarah Johnson', time: '2 mins ago' },
  { id: 2, action: 'AI Generated', detail: 'Follow up email created', time: '15 mins ago' },
  { id: 3, action: 'Template Used', detail: 'Introductory Email', time: '1 hour ago' },
  { id: 4, action: 'Client Added', detail: 'New lead from TechStart', time: '3 hours ago' },
];