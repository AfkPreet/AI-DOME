export type Role = 'Board Member' | 'Observer' | 'Guest';

export interface Member {
  id: string;
  name: string;
  organization: string;
  country: string;
  role: Role;
  focusAreas: string[];
  region: string;
  bio: string;
  expertise: string[];
  links?: {
    linkedin?: string;
    website?: string;
  };
}

export interface Meeting {
  id: string;
  title: string;
  host: string;
  datetime: string;
  tags: string[];
  status: 'upcoming' | 'past' | 'all';
  summary?: string;
  resources?: string[];
  agenda?: string;
}

export interface IdeaCardData {
  id: string;
  title: string;
  description: string;
  tag: 'Feature idea' | 'Policy' | 'Research' | 'Event';
}

export interface Folder {
  id: string;
  name: string;
  children?: Folder[];
}

export interface DocumentItem {
  id: string;
  name: string;
  category: string;
  lastUpdated: string;
  folderId: string;
}

export interface TrendItem {
  id: string;
  title: string;
  examType: string;
  severity: 'Low' | 'Medium' | 'High';
  description: string;
  tags: string[];
  source: string;
}

export interface MarketItem {
  id: string;
  headline: string;
  tags: string[];
  published: string;
}

export interface Referral {
  id: string;
  organization: string;
  contact: string;
  email: string;
  reason: string;
  volume: string;
  submittedAt: string;
}

export interface ImpactKpi {
  id: string;
  label: string;
  value: number;
  change?: string;
}

export interface Milestone {
  id: string;
  title: string;
  date: string;
  description: string;
}

export interface ChartSeriesPoint {
  label: string;
  value: number;
}
