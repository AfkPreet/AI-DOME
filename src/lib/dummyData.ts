import { ChartSeriesPoint, DocumentItem, Folder, IdeaCardData, MarketItem, Member, Meeting, Milestone, TrendItem, ImpactKpi, Referral } from './types';

export const heroProfile = {
  name: 'Dana Rivers',
  role: 'Global Head of Exam Integrity'
};

export const kpis: ImpactKpi[] = [
  { id: 'members', label: 'Community Members', value: 428, change: '+12% MoM' },
  { id: 'exams', label: 'Exams Protected (YTD)', value: 123_500, change: '+8.4% QoQ' },
  { id: 'sessions', label: 'High-Risk Sessions Detected', value: 2140, change: '-6.1% MoM' },
  { id: 'countries', label: 'Countries Represented', value: 42, change: '+3 vs last quarter' }
];

export const milestones: Milestone[] = [
  { id: '1', title: 'E-ATP Spotlight', date: 'Jan 2025', description: 'AI-DOME charter introduced at E-ATP keynote.' },
  { id: '2', title: 'New Member Org', date: 'Mar 2025', description: 'Major certification body joined the community.' },
  { id: '3', title: 'Policy Toolkit v2', date: 'Jun 2025', description: 'Released updated breach response templates.' },
  { id: '4', title: 'Regional Summit', date: 'Sep 2025', description: 'Hosted APAC exam integrity roundtable.' }
];

export const examVolumeSeries: ChartSeriesPoint[] = [
  { label: 'Jan', value: 8200 },
  { label: 'Feb', value: 9100 },
  { label: 'Mar', value: 10400 },
  { label: 'Apr', value: 11200 },
  { label: 'May', value: 12000 },
  { label: 'Jun', value: 13100 },
  { label: 'Jul', value: 13850 }
];

export const members: Member[] = [
  {
    id: 'm1',
    name: 'Alicia Tan',
    organization: 'Global Exams Council',
    country: 'Singapore',
    role: 'Board Member',
    region: 'APAC',
    focusAreas: ['AI misuse', 'Remote proctoring'],
    bio: 'Leads regional exam integrity for distributed certification programs.',
    expertise: ['Risk management', 'Policy'],
    links: { linkedin: '#', website: '#' }
  },
  {
    id: 'm2',
    name: 'Carlos Mendes',
    organization: 'Iberia Testing Authority',
    country: 'Portugal',
    role: 'Observer',
    region: 'EMEA',
    focusAreas: ['Test center operations', 'Incident response'],
    bio: 'Runs operations for 50+ test sites with hybrid delivery.',
    expertise: ['Ops', 'Security'],
    links: { linkedin: '#', website: '#' }
  },
  {
    id: 'm3',
    name: 'Dr. Priya Nair',
    organization: 'Open University Alliance',
    country: 'India',
    role: 'Board Member',
    region: 'APAC',
    focusAreas: ['Research', 'Policy'],
    bio: 'Researches AI-driven malpractice detection for open-book exams.',
    expertise: ['Data', 'Policy'],
    links: { linkedin: '#', website: '#' }
  },
  {
    id: 'm4',
    name: 'Elias Moore',
    organization: 'Northern Assessments',
    country: 'Canada',
    role: 'Guest',
    region: 'Americas',
    focusAreas: ['Remote proctoring', 'Vendor strategy'],
    bio: 'Advises government licensure boards on secure remote delivery.',
    expertise: ['Strategy', 'Vendor mgmt'],
    links: { linkedin: '#', website: '#' }
  }
];

export const meetings: Meeting[] = [
  {
    id: 'meet-1',
    title: 'Cheating Trends Briefing',
    host: 'Dana Rivers',
    datetime: '2025-12-14T15:00:00Z',
    tags: ['Cheating Trends', 'Remote'],
    status: 'upcoming',
    agenda: 'Deep dive on AI-aided proxy testing attempts observed in Q4.'
  },
  {
    id: 'meet-2',
    title: 'Product Roadmap Sync',
    host: 'Liam Patel',
    datetime: '2025-12-20T17:00:00Z',
    tags: ['Product', 'Roadmap'],
    status: 'upcoming',
    agenda: 'Next-gen secure browser and behavioral analytics update.'
  },
  {
    id: 'meet-3',
    title: 'Incident Response Playbooks',
    host: 'Alicia Tan',
    datetime: '2025-10-10T13:00:00Z',
    tags: ['Operations'],
    status: 'past',
    summary: 'Shared breach notification templates and escalation ladder.',
    resources: ['Minutes PDF', 'Recording link']
  },
  {
    id: 'meet-4',
    title: 'Vendor Risk Assessments',
    host: 'Carlos Mendes',
    datetime: '2025-08-05T16:00:00Z',
    tags: ['Vendors', 'Risk'],
    status: 'past',
    summary: 'Compared vendor SOC2 posture and incident SLAs.',
    resources: ['Slide deck', 'Risk matrix']
  }
];

export const ideaCards: IdeaCardData[] = [
  { id: 'i1', title: 'AI anomaly scoring', description: 'Blend keystroke and webcam cues for risk scoring.', tag: 'Research' },
  { id: 'i2', title: 'Board briefing kit', description: 'Quarterly security narrative template.', tag: 'Policy' },
  { id: 'i3', title: 'Community referrals', description: 'Track member-sourced vendor intel.', tag: 'Event' },
  { id: 'i4', title: 'Zero trust centers', description: 'Blueprint for device posture checks.', tag: 'Feature idea' }
];

export const folders: Folder[] = [
  {
    id: 'f-root',
    name: 'Repository',
    children: [
      {
        id: 'f-1',
        name: 'Board Minutes',
        children: [
          { id: 'f-1a', name: '2025' },
          { id: 'f-1b', name: '2024' }
        ]
      },
      { id: 'f-2', name: 'Best Practices' },
      { id: 'f-3', name: 'Templates' }
    ]
  }
];

export const documents: DocumentItem[] = [
  { id: 'd1', name: 'Q3 Board Minutes', category: 'Minutes', lastUpdated: '2025-10-02', folderId: 'f-1a' },
  { id: 'd2', name: 'Remote Delivery SOP', category: 'Best Practice', lastUpdated: '2025-09-12', folderId: 'f-2' },
  { id: 'd3', name: 'Incident Comms Template', category: 'Template', lastUpdated: '2025-08-23', folderId: 'f-3' }
];

export const trends: TrendItem[] = [
  {
    id: 't1',
    title: 'Generative AI answer relays detected',
    examType: 'Remote certification',
    severity: 'High',
    description: 'Coordinated relays using voice-to-text overlays during remote exams.',
    tags: ['Remote', 'AI misuse'],
    source: 'Integrity Labs Q4 alert'
  },
  {
    id: 't2',
    title: 'In-center device drop-offs',
    examType: 'Center-based',
    severity: 'Medium',
    description: 'Preloaded USB exploits found in lockers near test stations.',
    tags: ['In-center', 'Hardware'],
    source: 'Regional ops brief'
  },
  {
    id: 't3',
    title: 'Proxy tester marketplaces rising',
    examType: 'Remote & center',
    severity: 'High',
    description: 'Growth in verified proxy identities advertised to candidates.',
    tags: ['Market', 'Fraud-as-a-service'],
    source: 'Threat intel digest'
  }
];

export const marketWatch: MarketItem[] = [
  { id: 'mw1', headline: 'New secure browser SDK lands', tags: ['Tech'], published: '2d ago' },
  { id: 'mw2', headline: 'Regulator drafts AI proctoring guidance', tags: ['Regulation'], published: '1w ago' },
  { id: 'mw3', headline: 'Vendor consolidation in LATAM', tags: ['Vendor News'], published: '3w ago' }
];

export const impactBreakdown = {
  yoy: [
    { label: '2023', value: 88000 },
    { label: '2024', value: 104000 },
    { label: '2025', value: 123500 }
  ],
  deliveryMode: [
    { label: 'Remote', value: 68 },
    { label: 'Center-based', value: 32 }
  ]
};

export const toolkitCards = [
  { id: 'tool-1', title: 'Suggested LinkedIn post', action: 'Copy snippet' },
  { id: 'tool-2', title: 'Board-ready one-pager', action: 'Download' },
  { id: 'tool-3', title: 'Slide deck template', action: 'Download' },
  { id: 'tool-4', title: 'Talking points', action: 'Copy snippet' }
];

export const referralsSeed: Referral[] = [
  {
    id: 'r1',
    organization: 'National Testing Agency',
    contact: 'Maya Iyer',
    email: 'maya@example.com',
    reason: 'Needs scalable remote security',
    volume: '25k exams/yr',
    submittedAt: new Date().toISOString()
  }
];
