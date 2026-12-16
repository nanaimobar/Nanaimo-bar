export type ServiceId =
  | 'rock-gravel'
  | 'fence-installation'
  | 'lawn-pruning'
  | 'garden-beds'
  | 'seasonal-cleaning';

export type ProjectCategory =
  | 'Rock & Gravel'
  | 'Fencing'
  | 'Garden Beds'
  | 'Lawn & Cleanup';

export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export type PropertySize = 'Compact Lot (< 5,000 sq ft)' | 'Standard Lot (5,000–10,000 sq ft)' | 'Large / Acreage (10,000+ sq ft)';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  shortLabel: string;
  category: ProjectCategory;
  summary: string;
  deliverables: string[];
  typicalTimeline: string;
  featured?: boolean;
}

export interface GalleryProject {
  id: string;
  title: string;
  neighborhood: string;
  category: ProjectCategory;
  season: string;
  imageUrl: string;
  summary: string;
  materials: string[];
  serviceId: ServiceId;
  featured?: boolean;
  isUserAdded?: boolean;
}

export interface BookingRecord {
  id: string;
  referenceCode: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  neighborhood: string;
  propertySize: PropertySize;
  services: ServiceId[];
  preferredDate: string;
  timeWindow: string;
  notes: string;
  status: BookingStatus;
  createdAt: string;
}

export const LOGO_PATH = '/assets/aistudio/image_9afb28fb_2_4ae90829.jpg';
export const HERO_IMAGE_PATH = '/src/assets/images/hero_nanaimo_yard_1797453912721.jpg';

export const NANAIMO_NEIGHBORHOODS = [
  'Departure Bay',
  'Hammond Bay',
  'Lantzville',
  'Stephenson Point',
  'North Nanaimo',
  'Old City Quarter',
  'Chase River',
  'Cedar',
  'Nanoose Bay',
  'Parksville',
] as const;

export const TIME_WINDOWS = [
  { id: 'morning', label: 'Morning', hours: '8:00 AM – 11:00 AM' },
  { id: 'midday', label: 'Midday', hours: '11:30 AM – 2:30 PM' },
  { id: 'afternoon', label: 'Afternoon', hours: '3:00 PM – 5:30 PM' },
] as const;

export const PROPERTY_SIZES: PropertySize[] = [
  'Compact Lot (< 5,000 sq ft)',
  'Standard Lot (5,000–10,000 sq ft)',
  'Large / Acreage (10,000+ sq ft)',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'rock-gravel',
    index: '01.',
    title: 'Rock Paths, Gravel Beds & Pathways',
    shortLabel: 'Rock & Gravel Pathways',
    category: 'Rock & Gravel',
    summary:
      'Engineered multi-layer pathways, dry riverbeds, and low-maintenance decorative gravel zones built on compacted road base and commercial geo-textile fabric so stones stay level and weed-free.',
    deliverables: [
      'Excavation & compacted ¾" crush sub-base',
      'Woven commercial landscape fabric',
      'Natural slate pavers, basalt crush, or washed river rock',
      'Heavy-gauge steel or cedar border containment',
    ],
    typicalTimeline: '2–4 days on site',
    featured: true,
  },
  {
    id: 'fence-installation',
    index: '02.',
    title: 'Cedar & Custom Fence Installation',
    shortLabel: 'Fence Installation',
    category: 'Fencing',
    summary:
      'Western red cedar privacy fences, horizontal slat screens, and perimeter post-and-rail enclosures set deep in concrete footings built for coastal Vancouver Island winds.',
    deliverables: [
      '4x4 or 6x6 pressure-treated posts set 32" in concrete',
      'Kiln-dried western red cedar pickets & horizontal slats',
      'Custom cedar gates with stainless hardware',
    ],
    typicalTimeline: '2–5 days on site',
  },
  {
    id: 'lawn-pruning',
    index: '03.',
    title: 'Lawn Care, Pruning & Trimming',
    shortLabel: 'Lawn Care & Pruning',
    category: 'Lawn & Cleanup',
    summary:
      'Consistent weekly or bi-weekly mowing, crisp turf edging, cedar hedge shaping, ornamental shrub pruning, and canopy thinning to keep trees healthy and light reaching your beds.',
    deliverables: [
      'Precision striping & vertical perimeter edging',
      'Hedge shearing & dormant/summer shrub pruning',
      'Aeration, dethatching & coastal seed overseeding',
    ],
    typicalTimeline: 'Single visit or recurring',
  },
  {
    id: 'garden-beds',
    index: '04.',
    title: 'Sculpted Garden Beds & Mulching',
    shortLabel: 'Garden Beds',
    category: 'Garden Beds',
    summary:
      'Curved or architectural planting beds enriched with local compost, coastal perennials, native sword ferns, Japanese maples, and 3-inch dark bark mulch top-dressing.',
    deliverables: [
      'Root-cleared soil prep & organic compost blending',
      'Coastal Pacific Northwest plant & shrub sourcing',
      'Screened dark fir bark mulch or composted soil finish',
    ],
    typicalTimeline: '1–3 days on site',
  },
  {
    id: 'seasonal-cleaning',
    index: '05.',
    title: 'Spring & Fall Seasonal Cleaning',
    shortLabel: 'Seasonal Cleaning',
    category: 'Lawn & Cleanup',
    summary:
      'Thorough seasonal property resets clearing winter fir needles, storm branches, wet autumn leaves, moss buildup, and overgrown borders with full green-waste haul-away.',
    deliverables: [
      'Full leaf, fir needle & windfall debris clearing',
      'Deep bed weeding & perennial cutbacks',
      'Hardscape sweeping & green-bin / dump haul-away',
    ],
    typicalTimeline: 'Half-day to 1.5 days',
  },
];

export const INITIAL_PROJECTS: GalleryProject[] = [
  {
    id: 'proj-hammond-bay-path',
    title: 'Hammond Bay Slate & River-Rock Walkway',
    neighborhood: 'Hammond Bay',
    category: 'Rock & Gravel',
    season: 'Summer 2026',
    imageUrl: '/src/assets/images/project_rock_pathway_1797453913161.jpg',
    summary:
      'Replaced a muddy lawn shortcut with a curving natural slate stepping-stone walkway embedded in smooth river pebbles, locked cleanly behind 4-inch black steel landscape edging.',
    materials: ['Natural Coastal Slate Pavers', '3/8"–1" Pea & River Pebble', '4" Steel Edging', 'Woven Geo-Textile'],
    serviceId: 'rock-gravel',
  },
  {
    id: 'proj-chase-river-lawn',
    title: 'Chase River Turf & Hedge Restoration',
    neighborhood: 'Chase River',
    category: 'Lawn & Cleanup',
    season: 'Spring 2026',
    imageUrl: '/src/assets/images/project_lawn_pruning_1797453915121.jpg',
    summary:
      'Complete spring reset including power-dethatching, core aeration, overseeding, 14-foot cedar privacy hedge precision trimming, bed edge cutting, and full flagstone patio sweep.',
    materials: ['Coastal Perennial Ryegrass Seed', 'Screen-Sifted Topdress Blend', 'Organic Turf Fertilizer'],
    serviceId: 'lawn-pruning',
  },
];

export const CRAFT_LAYERS = [
  {
    layerNumber: 'Layer 01',
    barAnalogy: 'Crumb & Crush Base',
    title: 'Excavation, Grading & Structural Footings',
    colorHex: '#432818',
    description:
      'Every durable yard starts below the surface. We grade slopes for coastal rain runoff, lay heavy woven geo-textile fabric, compact ¾-inch road crush, and sink fence posts 32 inches in concrete.',
  },
  {
    layerNumber: 'Layer 02',
    barAnalogy: 'Custard Core & Soil',
    title: 'Organic Soil Amendments & Precision Framing',
    colorHex: '#F5CE3E',
    description:
      'Between structural base and finish stone sits the working middle layer: nutrient-rich Island compost blends, level cedar rails, and crisp steel or natural stone borders that lock lines in place.',
  },
  {
    layerNumber: 'Layer 03',
    barAnalogy: 'Ganache & Evergreen Canopy',
    title: 'Washed Stone, Striped Turf & Pruned Foliage',
    colorHex: '#1A3E24',
    description:
      'The finished top coat: smooth washed river rock, dark fir bark mulch, striped ryegrass lawns, and hand-pruned evergreens shaped to frame your home naturally through every season.',
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      'Our side yard used to turn into a muddy trench every November. Nanaimo Bar Landscaping excavated the clay, installed drain rock with steel edging, and laid a slate and river-stone path that still looks spotless after two winter storms.',
    author: 'Claire & Graham Henderson',
    location: 'Departure Bay, Nanaimo',
    projectType: 'Rock Pathway & Yard Drainage',
  },
  {
    quote:
      'They replaced 95 feet of sagging fence with horizontal cedar, pruned back our overgrown laurel hedge, and mulched the entire front bed in four days flat. Clean site every evening before they left.',
    author: 'Devon Kowalski',
    location: 'Lantzville, BC',
    projectType: 'Cedar Fence & Seasonal Cleanup',
  },
] as const;

export function getUpcomingDates(count = 12): { iso: string; dayName: string; dateLabel: string; monthLabel: string }[] {
  const results: { iso: string; dayName: string; dateLabel: string; monthLabel: string }[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1); // start tomorrow

  const dayFmt = new Intl.DateTimeFormat('en-CA', { weekday: 'short' });
  const numFmt = new Intl.DateTimeFormat('en-CA', { day: 'numeric' });
  const monthFmt = new Intl.DateTimeFormat('en-CA', { month: 'short' });

  while (results.length < count) {
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek !== 0) {
      // Mon–Sat available
      const yyyy = cursor.getFullYear();
      const mm = String(cursor.getMonth() + 1).padStart(2, '0');
      const dd = String(cursor.getDate()).padStart(2, '0');
      results.push({
        iso: `${yyyy}-${mm}-${dd}`,
        dayName: dayFmt.format(cursor),
        dateLabel: numFmt.format(cursor),
        monthLabel: monthFmt.format(cursor),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return results;
}

export function getSeedBookings(): BookingRecord[] {
  const dates = getUpcomingDates(6);
  return [
    {
      id: 'seed-1',
      referenceCode: 'NBL-2026-104',
      customerName: 'Miriam Patel',
      email: 'miriam.patel@example.ca',
      phone: '250-555-0148',
      address: '2418 Departure Bay Rd',
      neighborhood: 'Departure Bay',
      propertySize: 'Standard Lot (5,000–10,000 sq ft)',
      services: ['rock-gravel', 'garden-beds'],
      preferredDate: dates[0]?.iso ?? '2026-12-18',
      timeWindow: 'Morning (8:00 AM – 11:00 AM)',
      notes: 'Looking to replace front lawn strip with river rock gravel bed and 3 native ferns.',
      status: 'Confirmed',
      createdAt: '2026-12-14T16:20:00Z',
    },
    {
      id: 'seed-2',
      referenceCode: 'NBL-2026-109',
      customerName: 'Trevor McAllister',
      email: 'trevor.m@example.ca',
      phone: '250-555-0192',
      address: '7105 Dickinson Rd',
      neighborhood: 'Lantzville',
      propertySize: 'Large / Acreage (10,000+ sq ft)',
      services: ['fence-installation', 'seasonal-cleaning'],
      preferredDate: dates[1]?.iso ?? '2026-12-19',
      timeWindow: 'Midday (11:30 AM – 2:30 PM)',
      notes: '60ft cedar privacy fence along south lot line plus winter fir needle cleanup.',
      status: 'Pending',
      createdAt: '2026-12-15T11:05:00Z',
    },
    {
      id: 'seed-3',
      referenceCode: 'NBL-2026-112',
      customerName: 'Hannah Sato',
      email: 'hannah.sato@example.ca',
      phone: '250-555-0167',
      address: '3890 Uplands Dr',
      neighborhood: 'North Nanaimo',
      propertySize: 'Compact Lot (< 5,000 sq ft)',
      services: ['lawn-pruning'],
      preferredDate: dates[3]?.iso ?? '2026-12-22',
      timeWindow: 'Afternoon (3:00 PM – 5:30 PM)',
      notes: 'Bi-weekly mowing quote and cedar hedge shaping around backyard patio.',
      status: 'Confirmed',
      createdAt: '2026-12-16T09:15:00Z',
    },
  ];
}
