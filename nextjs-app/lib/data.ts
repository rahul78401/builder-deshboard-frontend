import type { Project, Lead, Inquiry, TeamMember, Tender, BillingRecord, Notification } from './types';

export const MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

export const projects: Project[] = [
  {
    id: 'p1',
    name: 'Shilp Skyline',
    city: 'Ahmedabad',
    area: 'SG Highway',
    type: 'Residential High-Rise',
    config: '2 & 3 BHK',
    color: '#F26722',
    color2: '#E2560F',
    possession: 'Dec 2027',
    totalUnits: 320,
    soldUnits: 64,
    description: '2BHK · possession Dec 2027. 64 bookings. Premium high-rise living on SG Highway with world-class amenities.',
    kpis: {
      revenue: '₹38.4 Cr',
      leads: 840,
      visits: 312,
      bookings: 64,
      sold: 64,
      total: 320,
      cpl: '₹1,820',
      convRate: '7.6%',
    },
    revSeries: [28, 31, 25, 34, 38, 42, 36, 44, 48, 52, 46, 55],
    leadSeries: [60, 72, 58, 80, 88, 76, 92, 84, 96, 104, 88, 112],
    visitSeries: [22, 26, 20, 28, 32, 24, 36, 30, 38, 42, 34, 42],
    prevRevSeries: [22, 24, 20, 28, 30, 34, 28, 36, 40, 44, 38, 46],
    funnel: [
      { label: 'New Leads', count: 840, pct: 100, color: '#3B7DD8' },
      { label: 'Contacted', count: 504, pct: 60, color: '#7C5CE0' },
      { label: 'Site Visit', count: 312, pct: 37, color: '#F26722' },
      { label: 'Negotiation', count: 108, pct: 13, color: '#E8A013' },
      { label: 'Booked', count: 64, pct: 8, color: '#119C6A' },
    ],
    channels: [
      { name: 'Housing.com', leads: 210, cpl: '₹1,600', conv: '8.2%', color: '#F26722' },
      { name: '99acres', leads: 185, cpl: '₹1,900', conv: '7.1%', color: '#3B7DD8' },
      { name: 'MagicBricks', leads: 160, cpl: '₹2,100', conv: '6.8%', color: '#7C5CE0' },
      { name: 'Meta Ads', leads: 142, cpl: '₹1,450', conv: '9.1%', color: '#119C6A' },
      { name: 'Google Ads', leads: 88, cpl: '₹2,400', conv: '5.6%', color: '#E8A013' },
      { name: 'Referral', leads: 55, cpl: '₹800', conv: '14.5%', color: '#11A8A0' },
    ],
    configMix: [
      { type: '2 BHK', count: 192, area: '1,050–1,180 sqft', price: '₹58–68 L' },
      { type: '3 BHK', count: 128, area: '1,480–1,680 sqft', price: '₹82–98 L' },
    ],
    towers: [
      { name: 'Tower A', floors: 24, units: 96, sold: 22 },
      { name: 'Tower B', floors: 24, units: 96, sold: 18 },
      { name: 'Tower C', floors: 28, units: 128, sold: 24 },
    ],
    reraNo: 'PR/GJ/AHMEDABAD/AUDA/RAA08697/260224',
    launchDate: '2024-03-15',
  },
  {
    id: 'p2',
    name: 'Aurum Greens',
    city: 'Gandhinagar',
    area: 'Kudasan',
    type: 'Premium Villas & Plots',
    config: 'Villa & Plot',
    color: '#119C6A',
    color2: '#0D8058',
    possession: 'Mar 2026',
    totalUnits: 85,
    soldUnits: 42,
    description: 'Premium villas and plots in Kudasan, Gandhinagar. 42 bookings. Luxury living surrounded by lush greenery.',
    kpis: {
      revenue: '₹62.1 Cr',
      leads: 560,
      visits: 198,
      bookings: 42,
      sold: 42,
      total: 85,
      cpl: '₹2,640',
      convRate: '7.5%',
    },
    revSeries: [38, 42, 35, 48, 54, 58, 52, 62, 66, 68, 60, 74],
    leadSeries: [40, 48, 38, 52, 58, 50, 62, 56, 64, 68, 60, 72],
    visitSeries: [14, 18, 12, 20, 22, 16, 24, 20, 26, 28, 22, 28],
    prevRevSeries: [30, 34, 28, 40, 44, 48, 42, 52, 56, 58, 50, 62],
    funnel: [
      { label: 'New Leads', count: 560, pct: 100, color: '#3B7DD8' },
      { label: 'Contacted', count: 336, pct: 60, color: '#7C5CE0' },
      { label: 'Site Visit', count: 198, pct: 35, color: '#F26722' },
      { label: 'Negotiation', count: 72, pct: 13, color: '#E8A013' },
      { label: 'Booked', count: 42, pct: 8, color: '#119C6A' },
    ],
    channels: [
      { name: 'NRI Referrals', leads: 140, cpl: '₹2,200', conv: '12.1%', color: '#119C6A' },
      { name: 'Housing.com', leads: 130, cpl: '₹2,800', conv: '6.9%', color: '#F26722' },
      { name: 'Meta Ads', leads: 120, cpl: '₹1,800', conv: '8.3%', color: '#3B7DD8' },
      { name: '99acres', leads: 95, cpl: '₹3,100', conv: '5.2%', color: '#7C5CE0' },
      { name: 'Walk-in', leads: 75, cpl: '₹0', conv: '16.0%', color: '#E8A013' },
    ],
    configMix: [
      { type: '3 BHK Villa', count: 35, area: '2,800–3,200 sqft', price: '₹1.4–1.8 Cr' },
      { type: '4 BHK Villa', count: 24, area: '3,600–4,200 sqft', price: '₹1.9–2.4 Cr' },
      { type: 'Plot', count: 26, area: '250–400 sqyd', price: '₹55–90 L' },
    ],
    reraNo: 'PR/GJ/GANDHINAGAR/GUDA/RAA05512/180124',
    launchDate: '2023-06-10',
  },
  {
    id: 'p3',
    name: 'Marina Heights',
    city: 'Ahmedabad',
    area: 'Prahlad Nagar',
    type: 'Luxury Apartments',
    config: '3 & 4 BHK',
    color: '#3B7DD8',
    color2: '#2563C4',
    possession: 'Sep 2028',
    totalUnits: 148,
    soldUnits: 38,
    description: '3BHK · possession Sep 2028. 38 bookings. Ultra-luxury residences at the heart of Prahlad Nagar.',
    kpis: {
      revenue: '₹74.2 Cr',
      leads: 420,
      visits: 156,
      bookings: 38,
      sold: 38,
      total: 148,
      cpl: '₹3,200',
      convRate: '9.0%',
    },
    revSeries: [45, 52, 44, 58, 62, 68, 60, 72, 78, 82, 74, 88],
    leadSeries: [28, 36, 26, 40, 44, 36, 48, 42, 52, 56, 46, 58],
    visitSeries: [10, 14, 9, 16, 18, 12, 20, 16, 22, 24, 18, 22],
    prevRevSeries: [36, 42, 36, 48, 52, 56, 50, 60, 66, 70, 62, 74],
    funnel: [
      { label: 'New Leads', count: 420, pct: 100, color: '#3B7DD8' },
      { label: 'Contacted', count: 252, pct: 60, color: '#7C5CE0' },
      { label: 'Site Visit', count: 156, pct: 37, color: '#F26722' },
      { label: 'Negotiation', count: 62, pct: 15, color: '#E8A013' },
      { label: 'Booked', count: 38, pct: 9, color: '#119C6A' },
    ],
    channels: [
      { name: 'Referral', leads: 98, cpl: '₹1,200', conv: '15.3%', color: '#119C6A' },
      { name: 'Google Ads', leads: 88, cpl: '₹4,200', conv: '7.9%', color: '#F26722' },
      { name: 'Housing.com', leads: 82, cpl: '₹2,900', conv: '8.5%', color: '#3B7DD8' },
      { name: 'NRI Desk', leads: 68, cpl: '₹3,600', conv: '11.8%', color: '#7C5CE0' },
      { name: 'Walk-in', leads: 52, cpl: '₹0', conv: '19.2%', color: '#E8A013' },
      { name: 'MagicBricks', leads: 32, cpl: '₹3,800', conv: '5.4%', color: '#11A8A0' },
    ],
    configMix: [
      { type: '3 BHK', count: 96, area: '2,100–2,400 sqft', price: '₹1.8–2.2 Cr' },
      { type: '4 BHK', count: 52, area: '3,200–3,800 sqft', price: '₹2.8–3.4 Cr' },
    ],
    towers: [
      { name: 'Tower A', floors: 32, units: 80, sold: 18 },
      { name: 'Tower B', floors: 32, units: 68, sold: 20 },
    ],
    reraNo: 'PR/GJ/AHMEDABAD/AUDA/RAA09821/010324',
    launchDate: '2024-04-20',
  },
  {
    id: 'p4',
    name: 'Orchid Square',
    city: 'Gandhinagar',
    area: 'Sargasan',
    type: 'Mixed-Use Residential',
    config: '1, 2 & 3 BHK',
    color: '#7C5CE0',
    color2: '#6040C8',
    possession: 'Jun 2026',
    totalUnits: 412,
    soldUnits: 186,
    description: '1, 2 & 3BHK · possession Jun 2026. 186 bookings. Mixed-use development with retail and residential.',
    kpis: {
      revenue: '₹52.8 Cr',
      leads: 1240,
      visits: 486,
      bookings: 186,
      sold: 186,
      total: 412,
      cpl: '₹980',
      convRate: '15.0%',
    },
    revSeries: [32, 38, 30, 42, 46, 50, 44, 54, 58, 62, 56, 66],
    leadSeries: [82, 96, 74, 108, 114, 98, 124, 112, 128, 138, 118, 148],
    visitSeries: [32, 38, 28, 44, 48, 38, 52, 46, 54, 58, 48, 58],
    prevRevSeries: [26, 30, 24, 34, 38, 42, 36, 44, 48, 52, 46, 54],
    funnel: [
      { label: 'New Leads', count: 1240, pct: 100, color: '#3B7DD8' },
      { label: 'Contacted', count: 868, pct: 70, color: '#7C5CE0' },
      { label: 'Site Visit', count: 486, pct: 39, color: '#F26722' },
      { label: 'Negotiation', count: 248, pct: 20, color: '#E8A013' },
      { label: 'Booked', count: 186, pct: 15, color: '#119C6A' },
    ],
    channels: [
      { name: 'Housing.com', leads: 360, cpl: '₹850', conv: '16.1%', color: '#F26722' },
      { name: '99acres', leads: 280, cpl: '₹1,050', conv: '14.6%', color: '#3B7DD8' },
      { name: 'Meta Ads', leads: 240, cpl: '₹780', conv: '17.5%', color: '#7C5CE0' },
      { name: 'Google Ads', leads: 190, cpl: '₹1,100', conv: '12.6%', color: '#119C6A' },
      { name: 'Referral', leads: 110, cpl: '₹400', conv: '22.7%', color: '#E8A013' },
      { name: 'MagicBricks', leads: 60, cpl: '₹1,200', conv: '10.0%', color: '#11A8A0' },
    ],
    configMix: [
      { type: '1 BHK', count: 120, area: '580–650 sqft', price: '₹28–34 L' },
      { type: '2 BHK', count: 180, area: '920–1,050 sqft', price: '₹48–58 L' },
      { type: '3 BHK', count: 112, area: '1,380–1,520 sqft', price: '₹72–86 L' },
    ],
    towers: [
      { name: 'Block A', floors: 18, units: 108, sold: 52 },
      { name: 'Block B', floors: 18, units: 108, sold: 48 },
      { name: 'Block C', floors: 22, units: 132, sold: 56 },
      { name: 'Block D', floors: 11, units: 64, sold: 30 },
    ],
    reraNo: 'PR/GJ/GANDHINAGAR/GUDA/RAA06234/120223',
    launchDate: '2023-03-01',
  },
  {
    id: 'p5',
    name: 'Vatika Riverfront',
    city: 'Ahmedabad',
    area: 'Sabarmati Riverfront',
    type: 'Integrated Township',
    config: '2, 3 & 4 BHK',
    color: '#11A8A0',
    color2: '#0D8A82',
    possession: 'Dec 2029',
    totalUnits: 640,
    soldUnits: 112,
    description: '2, 3 & 4BHK · possession Dec 2029. 112 bookings. Integrated township along scenic Sabarmati Riverfront.',
    kpis: {
      revenue: '₹96.4 Cr',
      leads: 1680,
      visits: 540,
      bookings: 112,
      sold: 112,
      total: 640,
      cpl: '₹1,350',
      convRate: '6.7%',
    },
    revSeries: [52, 60, 48, 68, 74, 80, 72, 86, 92, 98, 88, 104],
    leadSeries: [110, 130, 100, 148, 156, 138, 168, 152, 176, 188, 162, 202],
    visitSeries: [36, 42, 32, 48, 52, 44, 58, 50, 62, 68, 56, 68],
    prevRevSeries: [42, 50, 40, 56, 62, 68, 60, 72, 78, 84, 74, 88],
    funnel: [
      { label: 'New Leads', count: 1680, pct: 100, color: '#3B7DD8' },
      { label: 'Contacted', count: 1008, pct: 60, color: '#7C5CE0' },
      { label: 'Site Visit', count: 540, pct: 32, color: '#F26722' },
      { label: 'Negotiation', count: 196, pct: 12, color: '#E8A013' },
      { label: 'Booked', count: 112, pct: 7, color: '#119C6A' },
    ],
    channels: [
      { name: 'Housing.com', leads: 480, cpl: '₹1,200', conv: '7.5%', color: '#F26722' },
      { name: 'Meta Ads', leads: 360, cpl: '₹1,050', conv: '8.1%', color: '#3B7DD8' },
      { name: '99acres', leads: 320, cpl: '₹1,400', conv: '6.6%', color: '#7C5CE0' },
      { name: 'Google Ads', leads: 240, cpl: '₹1,800', conv: '5.4%', color: '#119C6A' },
      { name: 'Referral', leads: 180, cpl: '₹600', conv: '12.8%', color: '#E8A013' },
      { name: 'Walk-in', leads: 100, cpl: '₹0', conv: '18.0%', color: '#11A8A0' },
    ],
    configMix: [
      { type: '2 BHK', count: 240, area: '1,100–1,250 sqft', price: '₹62–76 L' },
      { type: '3 BHK', count: 280, area: '1,560–1,800 sqft', price: '₹94–116 L' },
      { type: '4 BHK', count: 120, area: '2,400–2,800 sqft', price: '₹1.48–1.74 Cr' },
    ],
    towers: [
      { name: 'Phase 1A', floors: 20, units: 160, sold: 38 },
      { name: 'Phase 1B', floors: 20, units: 160, sold: 32 },
      { name: 'Phase 2A', floors: 24, units: 192, sold: 26 },
      { name: 'Phase 2B', floors: 22, units: 128, sold: 16 },
    ],
    reraNo: 'PR/GJ/AHMEDABAD/AUDA/RAA11203/150124',
    launchDate: '2024-02-01',
  },
];

const LOCALITIES = [
  'SG Highway', 'Prahlad Nagar', 'Bodakdev', 'Thaltej', 'Satellite',
  'Vastrapur', 'Navrangpura', 'Kudasan', 'Sargasan', 'Sector 5',
  'Sector 9', 'Sector 21', 'Motera', 'Chandkheda', 'Gota',
  'Shilaj', 'South Bopal', 'Makarba', 'Ambli', 'Anandnagar',
];

const CITIES = ['Ahmedabad', 'Gandhinagar'];

const PROPERTY_TYPES = ['2 BHK', '3 BHK', '1 BHK', '4 BHK', 'Villa', 'Plot', '2 BHK + Study', '3 BHK + Utility'];

const SOURCES = ['Housing.com', '99acres', 'MagicBricks', 'Meta Ads', 'Google Ads', 'Referral', 'Walk-in', 'NRI Desk'];

const STATUSES: Lead['status'][] = ['Fresh', 'Follow-up', 'Closed', 'Not Interested', 'Site Visit'];

const BUDGETS = ['≤ 40 Lac', '≤ 50 Lac', '≤ 60 Lac', '≤ 65 Lac', '≤ 75 Lac', '≤ 85 Lac', '≤ 1 Cr', '1–1.5 Cr', '1.5–2 Cr', '2 Cr+'];

const AREAS = ['580–650 sqft', '850–950 sqft', '950–1,050 sqft', '1,050–1,200 sqft', '1,200–1,400 sqft', '1,400–1,600 sqft', '1,600–1,800 sqft', '2,000–2,400 sqft', '2,800–3,200 sqft', '3,500–4,000 sqft'];

const NAMES = [
  'Amit Shah', 'Priya Patel', 'Rahul Mehta', 'Sunita Joshi', 'Deepak Agarwal',
  'Kavita Desai', 'Nitin Sharma', 'Pooja Gupta', 'Ravi Nair', 'Anita Singh',
  'Vijay Kumar', 'Meera Pillai', 'Sanjay Reddy', 'Neha Bansal', 'Arun Verma',
  'Divya Kapoor', 'Manoj Tiwari', 'Rekha Rao', 'Suresh Patil', 'Lakshmi Nair',
  'Kiran Shah', 'Harsh Patel', 'Swati Mehta', 'Rajesh Jain', 'Alka Trivedi',
  'Dinesh Chauhan', 'Priti Solanki', 'Manish Bhatt', 'Heena Pandya', 'Vikas Yadav',
  'Sarla Modi', 'Bhavesh Thakkar', 'Komal Dave', 'Ashok Parikh', 'Nisha Choksi',
  'Girish Patel', 'Falgun Desai', 'Hetal Shah', 'Chirag Vora', 'Minal Joshi',
  'Tushar Kapadia', 'Payal Trivedi', 'Nilesh Mehta', 'Archana Shah', 'Yogesh Pandya',
  'Simran Kaur', 'Akash Malhotra', 'Trupti Dave', 'Jignesh Patel', 'Ruchita Parmar',
];

function seededRand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return Math.abs(s) / 0x7fffffff;
  };
}

function pick<T>(arr: T[], r: () => number): T {
  return arr[Math.floor(r() * arr.length)];
}

function pickN<T>(arr: T[], n: number, r: () => number): T[] {
  const shuffled = [...arr].sort(() => r() - 0.5);
  return shuffled.slice(0, n);
}

function genPhone(r: () => number): string {
  const prefixes = ['98', '99', '97', '96', '95', '93', '90', '88', '87', '86'];
  const prefix = pick(prefixes, r);
  const rest = Math.floor(r() * 90000000 + 10000000);
  return `${prefix}${rest}`.slice(0, 10);
}

function genDate(daysAgo: number, r: () => number): string {
  const d = new Date();
  d.setDate(d.getDate() - Math.floor(r() * daysAgo));
  return d.toISOString().split('T')[0];
}

export const marketplaceLeads: Lead[] = Array.from({ length: 160 }, (_, i) => {
  const r = seededRand(i * 7 + 42);
  const numLocalities = Math.floor(r() * 3) + 1;
  return {
    id: `AL${String(i + 1001).padStart(4, '0')}`,
    type: r() > 0.3 ? 'Buy' : 'Rent',
    propertyType: pick(PROPERTY_TYPES, r),
    localities: pickN(LOCALITIES, numLocalities, r),
    budget: pick(BUDGETS, r),
    area: pick(AREAS, r),
    contactName: pick(NAMES, r),
    contactNo: genPhone(r),
    inquiryDate: genDate(60, r),
    status: 'Fresh',
    source: pick(SOURCES, r),
    city: pick(CITIES, r),
    bhk: pick(['1', '2', '3', '4'], r),
  };
});

export const inquiries: Inquiry[] = Array.from({ length: 160 }, (_, i) => {
  const r = seededRand(i * 13 + 99);
  const numLocalities = Math.floor(r() * 2) + 1;
  const status = pick(STATUSES, r);
  return {
    id: `IQ${String(i + 2001).padStart(4, '0')}`,
    type: r() > 0.25 ? 'Buy' : 'Rent',
    propertyType: pick(PROPERTY_TYPES, r),
    localities: pickN(LOCALITIES, numLocalities, r),
    budget: pick(BUDGETS, r),
    area: pick(AREAS, r),
    contactName: pick(NAMES, r),
    contactNo: genPhone(r),
    inquiryDate: genDate(90, r),
    status,
    source: pick(SOURCES, r),
    city: pick(CITIES, r),
    bhk: pick(['1', '2', '3', '4'], r),
    projectInterest: pick(projects, r).name,
    followUpDate: status === 'Follow-up' ? genDate(7, r) : undefined,
    note: status === 'Follow-up' ? 'Customer interested, needs financing guidance' : undefined,
    assignedTo: 'Rajan Mehta',
    lastActivity: genDate(14, r),
    activityTimeline: [
      {
        date: genDate(30, r),
        type: 'Inquiry Created',
        note: 'Lead captured via ' + pick(SOURCES, r),
        by: 'System',
      },
      {
        date: genDate(20, r),
        type: 'Called',
        note: 'Initial call made. Customer interested in 3 BHK.',
        by: 'Rajan Mehta',
      },
      {
        date: genDate(10, r),
        type: 'Site Visit',
        note: 'Site visit scheduled and completed.',
        by: 'Rajan Mehta',
      },
    ],
  };
});

export const teamMembers: TeamMember[] = [
  {
    id: 'tm1', name: 'Rajan Mehta', initials: 'RM', role: 'Admin',
    email: 'rajan.mehta@shilpgroup.com', phone: '9876543210',
    department: 'Management', status: 'active', lastActive: 'Online now',
    joinedDate: '2022-01-15',
    permissions: { dashboard: true, analytics: true, sales: true, inquiries: true, leads: true, projects: true, marketing: true },
  },
  {
    id: 'tm2', name: 'Priya Sharma', initials: 'PS', role: 'Sales Manager',
    email: 'priya.sharma@shilpgroup.com', phone: '9876543211',
    department: 'Sales', status: 'active', lastActive: '2 hours ago',
    joinedDate: '2022-06-01',
    permissions: { dashboard: true, analytics: false, sales: true, inquiries: true, leads: true, projects: false, marketing: false },
  },
  {
    id: 'tm3', name: 'Akash Patel', initials: 'AP', role: 'CRM Executive',
    email: 'akash.patel@shilpgroup.com', phone: '9876543212',
    department: 'Sales', status: 'active', lastActive: '30 min ago',
    joinedDate: '2023-02-20',
    permissions: { dashboard: true, analytics: false, sales: false, inquiries: true, leads: true, projects: false, marketing: false },
  },
  {
    id: 'tm4', name: 'Neha Joshi', initials: 'NJ', role: 'Marketing Executive',
    email: 'neha.joshi@shilpgroup.com', phone: '9876543213',
    department: 'Marketing', status: 'active', lastActive: '1 day ago',
    joinedDate: '2023-05-10',
    permissions: { dashboard: true, analytics: true, sales: false, inquiries: false, leads: false, projects: false, marketing: true },
  },
  {
    id: 'tm5', name: 'Deepak Vora', initials: 'DV', role: 'Sales Executive',
    email: 'deepak.vora@shilpgroup.com', phone: '9876543214',
    department: 'Sales', status: 'active', lastActive: '45 min ago',
    joinedDate: '2023-08-15',
    permissions: { dashboard: true, analytics: false, sales: true, inquiries: true, leads: true, projects: false, marketing: false },
  },
  {
    id: 'tm6', name: 'Kavita Desai', initials: 'KD', role: 'Site Visit Coordinator',
    email: 'kavita.desai@shilpgroup.com', phone: '9876543215',
    department: 'Operations', status: 'active', lastActive: '3 hours ago',
    joinedDate: '2022-11-01',
    permissions: { dashboard: true, analytics: false, sales: true, inquiries: true, leads: false, projects: true, marketing: false },
  },
  {
    id: 'tm7', name: 'Suresh Parmar', initials: 'SP', role: 'CRM Executive',
    email: 'suresh.parmar@shilpgroup.com', phone: '9876543216',
    department: 'Sales', status: 'inactive', lastActive: '5 days ago',
    joinedDate: '2022-09-20',
    permissions: { dashboard: true, analytics: false, sales: false, inquiries: true, leads: true, projects: false, marketing: false },
  },
  {
    id: 'tm8', name: 'Mital Chauhan', initials: 'MC', role: 'Sales Executive',
    email: 'mital.chauhan@shilpgroup.com', phone: '9876543217',
    department: 'Sales', status: 'pending', lastActive: 'Invited',
    joinedDate: '2024-01-08',
    permissions: { dashboard: true, analytics: false, sales: true, inquiries: true, leads: true, projects: false, marketing: false },
  },
  {
    id: 'tm9', name: 'Hetal Shah', initials: 'HS', role: 'Analytics Lead',
    email: 'hetal.shah@shilpgroup.com', phone: '9876543218',
    department: 'Analytics', status: 'active', lastActive: 'Online now',
    joinedDate: '2023-01-10',
    permissions: { dashboard: true, analytics: true, sales: false, inquiries: false, leads: false, projects: true, marketing: true },
  },
  {
    id: 'tm10', name: 'Bhavesh Trivedi', initials: 'BT', role: 'Project Manager',
    email: 'bhavesh.trivedi@shilpgroup.com', phone: '9876543219',
    department: 'Projects', status: 'active', lastActive: '6 hours ago',
    joinedDate: '2022-04-05',
    permissions: { dashboard: true, analytics: true, sales: false, inquiries: false, leads: false, projects: true, marketing: false },
  },
  {
    id: 'tm11', name: 'Falgun Modi', initials: 'FM', role: 'Sales Manager',
    email: 'falgun.modi@shilpgroup.com', phone: '9876543220',
    department: 'Sales', status: 'active', lastActive: '1 hour ago',
    joinedDate: '2022-07-18',
    permissions: { dashboard: true, analytics: true, sales: true, inquiries: true, leads: true, projects: false, marketing: false },
  },
  {
    id: 'tm12', name: 'Shilpa Rao', initials: 'SR', role: 'Customer Success',
    email: 'shilpa.rao@shilpgroup.com', phone: '9876543221',
    department: 'Operations', status: 'pending', lastActive: 'Invited',
    joinedDate: '2024-01-20',
    permissions: { dashboard: true, analytics: false, sales: false, inquiries: true, leads: false, projects: false, marketing: false },
  },
];

export const tenders: Tender[] = [
  {
    id: 't1', tenderId: 'IFSCA/2024-25/CONST/001',
    authority: 'IFSCA – GIFT City Authority',
    title: 'Construction of Multi-Level Car Parking and Utility Building at GIFT City, Gandhinagar',
    location: 'GIFT City, Gandhinagar', city: 'Gandhinagar',
    price: '₹48.6 Cr', emd: '₹97.2 L',
    deadline: '2024-07-18', daysLeft: 5, category: 'Construction',
    corrigendum: 'Amendment 2',
  },
  {
    id: 't2', tenderId: 'AMC/INFRA/2024/082',
    authority: 'AMC – Ahmedabad Municipal Corporation',
    title: 'Redevelopment of Residential Society Buildings under PMAY Scheme in East Ahmedabad',
    location: 'Odhav, Ahmedabad', city: 'Ahmedabad',
    price: '₹22.3 Cr', emd: '₹44.6 L',
    deadline: '2024-07-28', daysLeft: 15, category: 'Residential',
  },
  {
    id: 't3', tenderId: 'GUDA/PLOT/2024/0144',
    authority: 'GUDA – Gandhinagar Urban Dev. Authority',
    title: 'Allotment of Residential Plots in Sector 12 and Sector 18 – Phase II, Gandhinagar',
    location: 'Sector 12 & 18, Gandhinagar', city: 'Gandhinagar',
    price: '₹8.4 Cr', emd: '₹16.8 L',
    deadline: '2024-08-05', daysLeft: 23, category: 'Plots',
  },
  {
    id: 't4', tenderId: 'AUDA/HOUSING/2024/059',
    authority: 'AUDA – Ahmedabad Urban Dev. Authority',
    title: 'Development of Affordable Housing Units under EWS/LIG Category – Naroda Zone',
    location: 'Naroda, Ahmedabad', city: 'Ahmedabad',
    price: '₹31.8 Cr', emd: '₹63.6 L',
    deadline: '2024-08-12', daysLeft: 30, category: 'Affordable Housing',
    corrigendum: 'Amendment 1',
  },
  {
    id: 't5', tenderId: 'GIFT/COMM/2024/027',
    authority: 'GIFT City Development Ltd.',
    title: 'Construction of Commercial Office Tower Block B4 at GIFT Techno Campus, Gandhinagar',
    location: 'GIFT Techno Campus, Gandhinagar', city: 'Gandhinagar',
    price: '₹112.4 Cr', emd: '₹2.25 Cr',
    deadline: '2024-08-20', daysLeft: 38, category: 'Commercial',
  },
  {
    id: 't6', tenderId: 'AMC/ROAD/2024/211',
    authority: 'AMC – Roads & Buildings',
    title: 'Widening and Reconstruction of SP Ring Road Stretch from Bopal Junction to Shela',
    location: 'Bopal – Shela, Ahmedabad', city: 'Ahmedabad',
    price: '₹67.2 Cr', emd: '₹1.34 Cr',
    deadline: '2024-08-25', daysLeft: 43, category: 'Infrastructure',
  },
  {
    id: 't7', tenderId: 'GUDA/COMM/2024/033',
    authority: 'GUDA – Gandhinagar Urban Dev. Authority',
    title: 'Establishment of Commercial Complex with Convention Centre at Sector 29, Gandhinagar',
    location: 'Sector 29, Gandhinagar', city: 'Gandhinagar',
    price: '₹55.0 Cr', emd: '₹1.10 Cr',
    deadline: '2024-09-02', daysLeft: 51, category: 'Commercial',
  },
  {
    id: 't8', tenderId: 'AUDA/PARK/2024/014',
    authority: 'AUDA – Ahmedabad Urban Dev. Authority',
    title: 'Construction of Riverfront Park and Promenade at Sabarmati Riverfront Phase 3',
    location: 'Sabarmati Riverfront, Ahmedabad', city: 'Ahmedabad',
    price: '₹18.9 Cr', emd: '₹37.8 L',
    deadline: '2024-09-10', daysLeft: 59, category: 'Urban Development',
  },
  {
    id: 't9', tenderId: 'IFSCA/2024-25/IT/009',
    authority: 'IFSCA – GIFT City Authority',
    title: 'Smart City Infrastructure – Data Centre and IT Hub Construction at GIFT Phase 2',
    location: 'GIFT Phase 2, Gandhinagar', city: 'Gandhinagar',
    price: '₹84.5 Cr', emd: '₹1.69 Cr',
    deadline: '2024-09-18', daysLeft: 67, category: 'IT Infrastructure',
    corrigendum: 'Amendment 3',
  },
  {
    id: 't10', tenderId: 'AMC/MARKET/2024/078',
    authority: 'AMC – Market Committee',
    title: 'Redevelopment of Manek Chowk Market Area with Modern Retail and Food Court Complex',
    location: 'Manek Chowk, Ahmedabad', city: 'Ahmedabad',
    price: '₹29.7 Cr', emd: '₹59.4 L',
    deadline: '2024-09-25', daysLeft: 74, category: 'Retail',
  },
  {
    id: 't11', tenderId: 'GUDA/HOSP/2024/006',
    authority: 'GUDA – Gandhinagar Urban Dev. Authority',
    title: 'Construction of 200-Bed Multi-Specialty Hospital in Sector 16, Gandhinagar',
    location: 'Sector 16, Gandhinagar', city: 'Gandhinagar',
    price: '₹145.8 Cr', emd: '₹2.92 Cr',
    deadline: '2024-10-01', daysLeft: 80, category: 'Healthcare',
  },
  {
    id: 't12', tenderId: 'AUDA/EDU/2024/022',
    authority: 'AUDA – Ahmedabad Urban Dev. Authority',
    title: 'Development of International School Campus at New Makarba Growth Corridor',
    location: 'Makarba, Ahmedabad', city: 'Ahmedabad',
    price: '₹38.2 Cr', emd: '₹76.4 L',
    deadline: '2024-10-08', daysLeft: 87, category: 'Education',
  },
  {
    id: 't13', tenderId: 'GIFT/HOS/2024/011',
    authority: 'GIFT City Development Ltd.',
    title: 'Construction of 5-Star Business Hotel with Serviced Apartments at GIFT City Central',
    location: 'GIFT City Central, Gandhinagar', city: 'Gandhinagar',
    price: '₹210.0 Cr', emd: '₹4.20 Cr',
    deadline: '2024-10-15', daysLeft: 94, category: 'Hospitality',
    corrigendum: 'Amendment 1',
  },
  {
    id: 't14', tenderId: 'AMC/TRANSIT/2024/034',
    authority: 'AMC – Transit & Metro Cell',
    title: 'Construction of Multi-Modal Transport Hub at Sarkhej-Gandhinagar Highway Junction',
    location: 'SG Highway, Ahmedabad', city: 'Ahmedabad',
    price: '₹92.3 Cr', emd: '₹1.85 Cr',
    deadline: '2024-10-22', daysLeft: 101, category: 'Transport',
  },
];

export const notifications: Notification[] = [
  {
    id: 'n1',
    title: 'New Lead – Shilp Skyline',
    body: 'Rahul Mehta enquired about 3 BHK on Housing.com',
    time: '5 min ago',
    read: false,
  },
  {
    id: 'n2',
    title: 'Site Visit Scheduled',
    body: 'Priya Patel confirmed visit for Aurum Greens tomorrow at 11 AM',
    time: '32 min ago',
    read: false,
  },
  {
    id: 'n3',
    title: 'Booking Confirmed',
    body: 'Booking #B-0184 confirmed for Marina Heights by Amit Shah',
    time: '2 hrs ago',
    read: false,
  },
  {
    id: 'n4',
    title: 'Lead Pipeline Alert',
    body: '12 leads in Negotiation stage not contacted in 7+ days',
    time: '6 hrs ago',
    read: true,
  },
  {
    id: 'n5',
    title: 'Tender Deadline Alert',
    body: 'IFSCA/2024-25/CONST/001 closes in 5 days – review and bid',
    time: '1 day ago',
    read: true,
  },
];

export const billingHistory: BillingRecord[] = [
  { id: 'b1', date: '2024-06-01', plan: 'Platinum Plan – Annual', amount: '₹1,19,988', status: 'Paid', invoiceNo: 'INV-2024-0056' },
  { id: 'b2', date: '2024-05-01', plan: 'Platinum Plan – Annual', amount: '₹1,19,988', status: 'Paid', invoiceNo: 'INV-2024-0043' },
  { id: 'b3', date: '2024-04-01', plan: 'Platinum Plan – Annual', amount: '₹1,19,988', status: 'Paid', invoiceNo: 'INV-2024-0031' },
  { id: 'b4', date: '2024-03-01', plan: 'Platinum Plan – Annual', amount: '₹1,19,988', status: 'Paid', invoiceNo: 'INV-2024-0019' },
  { id: 'b5', date: '2024-02-01', plan: 'Platinum Plan – Annual', amount: '₹1,19,988', status: 'Paid', invoiceNo: 'INV-2024-0008' },
];

export function aggregate(projectList: Project[]) {
  return {
    totalRevenue: '₹3,238 Cr',
    totalLeads: projectList.reduce((s, p) => s + p.kpis.leads, 0),
    totalBookings: projectList.reduce((s, p) => s + p.kpis.bookings, 0),
    totalProjects: projectList.length,
    totalUnits: projectList.reduce((s, p) => s + p.totalUnits, 0),
    soldUnits: projectList.reduce((s, p) => s + p.soldUnits, 0),
  };
}
