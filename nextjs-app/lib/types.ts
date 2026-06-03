export interface KpiData {
  revenue: string;
  leads: number;
  visits: number;
  bookings: number;
  sold: number;
  total: number;
  cpl: string;
  convRate: string;
}

export interface FunnelStage {
  label: string;
  count: number;
  pct: number;
  color: string;
}

export interface Channel {
  name: string;
  leads: number;
  cpl: string;
  conv: string;
  color: string;
}

export interface ConfigMix {
  type: string;
  count: number;
  area: string;
  price: string;
}

export interface Tower {
  name: string;
  floors: number;
  units: number;
  sold: number;
}

export interface Project {
  id: string;
  name: string;
  city: string;
  area: string;
  type: string;
  config: string;
  color: string;
  color2: string;
  possession: string;
  totalUnits: number;
  soldUnits: number;
  description: string;
  kpis: KpiData;
  revSeries: number[];
  leadSeries: number[];
  visitSeries: number[];
  prevRevSeries: number[];
  funnel: FunnelStage[];
  channels: Channel[];
  configMix: ConfigMix[];
  towers?: Tower[];
  reraNo: string;
  launchDate: string;
}

export interface Lead {
  id: string;
  type: 'Buy' | 'Rent';
  propertyType: string;
  localities: string[];
  budget: string;
  area: string;
  contactName: string;
  contactNo: string;
  inquiryDate: string;
  status: 'Fresh' | 'Follow-up' | 'Closed' | 'Not Interested' | 'Site Visit';
  source: string;
  city: string;
  bhk?: string;
  projectInterest?: string;
}

export interface Inquiry extends Lead {
  followUpDate?: string;
  note?: string;
  assignedTo?: string;
  lastActivity?: string;
  activityTimeline?: ActivityItem[];
}

export interface ActivityItem {
  date: string;
  type: string;
  note: string;
  by: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  badge?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  email: string;
  phone: string;
  department: string;
  status: 'active' | 'inactive' | 'pending';
  lastActive: string;
  joinedDate: string;
  permissions: Record<string, boolean>;
}

export interface Tender {
  id: string;
  tenderId: string;
  authority: string;
  title: string;
  location: string;
  city: string;
  price: string;
  emd: string;
  deadline: string;
  daysLeft: number;
  category: string;
  corrigendum?: string;
}

export interface BillingRecord {
  id: string;
  date: string;
  plan: string;
  amount: string;
  status: 'Paid' | 'Pending' | 'Failed';
  invoiceNo: string;
}

export type RouteKey =
  | 'dashboard'
  | 'analytics'
  | 'inquiries'
  | 'leads'
  | 'projects'
  | 'interaction'
  | 'marketing'
  | 'team'
  | 'tenders'
  | 'ai'
  | 'subscription'
  | 'reports';
