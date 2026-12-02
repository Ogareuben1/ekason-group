export type ResortCategoryType = 'suites' | 'party' | 'events' | 'dining';

export interface Product {
  id: string;
  title: string;
  description: string;
  category: 'real-estate' | 'resort' | 'philanthropy';
  listingType?: 'sale' | 'rent' | ResortCategoryType;
  price: number;
  discountPrice?: number;
  location?: string;
  images: string[];
  videoUrl?: string;
  rating?: number;
  createdAt: string;
  // Specific properties for Foundation & Philanthropy items
  impactGoal?: string;
  currentImpact?: string;
}

export interface BreakingNews {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  date?: string;
  isActive: boolean;
  isBreaking?: boolean;
  linkUrl?: string;
  image?: string; // Added optional image property
}

// Legacy interfaces mapped for page compatibility
export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  type: string;
  image: string;
}

export interface ResortRoom {
  id: string;
  name: string;
  category: string;
  pricePerNight: string;
  rating: number;
  image: string;
}

// --- LEGACY MAP ARRAYS FOR HOMEPAGE & CATEGORY SECTIONS ---

export const PROPERTIES: Property[] = [
  {
    id: 're-1',
    title: '5 Bedroom Luxury Detached Duplex',
    location: 'Ikoyi, Lagos',
    price: '₦320,000,000',
    type: 'For Sale',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 're-2',
    title: 'Modern Waterfront 3 Bedroom Apartment',
    location: 'Victoria Island, Lagos',
    price: '₦15,000,000/yr',
    type: 'For Rent',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 're-3',
    title: '4 Bedroom Smart Terrace Townhouse',
    location: 'Lekki Phase 1, Lagos',
    price: '₦185,000,000',
    type: 'For Sale',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 're-4',
    title: 'Ultra-Luxury Penthouse with Rooftop Pool',
    location: 'Eko Atlantic City, Lagos',
    price: '₦650,000,000',
    type: 'For Sale',
    image: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 're-5',
    title: 'Executive 2 Bedroom Furnished Serviced Suite',
    location: 'Maitama, Abuja',
    price: '₦8,500,000/yr',
    type: 'For Rent',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 're-6',
    title: 'Prime Commercial Office Space (500 sqm)',
    location: 'Ikeja GRA, Lagos',
    price: '₦22,000,000/yr',
    type: 'For Rent',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  },
];

export const RESORT_ROOMS: ResortRoom[] = [
  {
    id: 'res-1',
    name: 'Presidential Oceanfront VIP Suite',
    category: 'Luxury Suite',
    pricePerNight: '₦450,000',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'res-2',
    name: 'Royal Lagoon View Executive Chalet',
    category: 'Chalet',
    pricePerNight: '₦280,000',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'res-3',
    name: 'Garden Poolside Deluxe Villa',
    category: 'Deluxe Villa',
    pricePerNight: '₦195,000',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'res-4',
    name: 'Ekason Signature Honeymoon Sanctuary',
    category: 'Premium Suite',
    pricePerNight: '₦350,000',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
  },
];

// --- MASTER ALL-PRODUCTS CATALOG DATA ---

export const INITIAL_PRODUCTS: Product[] = [
  // --- REAL ESTATE ---
  {
    id: 're-1',
    title: '5 Bedroom Luxury Detached Duplex',
    description: 'Fully automated smart mansion with private swimming pool, cinema room, fitted Italian kitchen, and private elevator.',
    category: 'real-estate',
    listingType: 'sale',
    price: 350000000,
    discountPrice: 320000000,
    location: 'Ikoyi, Lagos',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    ],
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '2026-01-10',
  },
  {
    id: 're-2',
    title: 'Modern Waterfront 3 Bedroom Apartment',
    description: 'Fully furnished luxury waterfront apartment with unbroken ocean views, round-the-clock power, and concierge services.',
    category: 'real-estate',
    listingType: 'rent',
    price: 15000000,
    location: 'Victoria Island, Lagos',
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'],
    createdAt: '2026-02-01',
  },
  {
    id: 're-3',
    title: '4 Bedroom Smart Terrace Townhouse',
    description: 'Contemporary architectural design featuring solar power integration, rooftop lounge, and 24/7 military security.',
    category: 'real-estate',
    listingType: 'sale',
    price: 185000000,
    discountPrice: 175000000,
    location: 'Lekki Phase 1, Lagos',
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'],
    createdAt: '2026-02-15',
  },
  {
    id: 're-4',
    title: 'Ultra-Luxury Penthouse with Rooftop Pool',
    description: 'Skyline view penthouse with private infinity pool, direct helicopter pad access, and automated climate control.',
    category: 'real-estate',
    listingType: 'sale',
    price: 650000000,
    location: 'Eko Atlantic City, Lagos',
    images: ['https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=800&q=80'],
    createdAt: '2026-03-01',
  },

  // --- RESORT & LOUNGE ---
  {
    id: 'res-1',
    title: 'Presidential Oceanfront VIP Suite',
    description: 'Ekason Signature flagship suite featuring private infinity jacuzzi, personal butler service, and VIP lounge access.',
    category: 'resort',
    listingType: 'suites',
    price: 450000,
    rating: 4.9,
    location: 'Ekason Signature Resort, Lekki Phase 1',
    images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'],
    createdAt: '2026-01-15',
  },
  {
    id: 'res-2',
    title: 'Royal Lagoon View Executive Chalet',
    description: 'Serene chalet offering breathtaking sunset views over the lagoon, plush king bedding, and complimentary spa package.',
    category: 'resort',
    listingType: 'suites',
    price: 280000,
    rating: 4.8,
    location: 'Ekason Signature Resort, Lekki Phase 1',
    images: ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80'],
    createdAt: '2026-02-10',
  },
  {
    id: 'res-3',
    title: 'Garden Poolside Deluxe Villa',
    description: 'Lush tropical surrounds with direct access to the resort main pool, outdoor rainfall shower, and breakfast included.',
    category: 'resort',
    listingType: 'suites',
    price: 195000,
    rating: 4.7,
    location: 'Ekason Signature Resort, Lekki Phase 1',
    images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'],
    createdAt: '2026-02-22',
  },

  // --- PHILANTHROPY & FOUNDATION INITIATIVES ---
  {
    id: 'fnd-1',
    title: 'Clean Water Initiative - Rural Boreholes',
    description: 'Constructing solar-powered clean water borehole systems across remote rural African villages, providing clean water to over 100,000 residents.',
    category: 'philanthropy',
    price: 0,
    impactGoal: '50+ Boreholes Built',
    currentImpact: '100,000+ Households Reached',
    location: 'Rural Communities Outreach',
    images: ['https://images.unsplash.com/photo-1578357078586-491adf1aa5ba?auto=format&fit=crop&w=800&q=80'],
    createdAt: '2026-01-05',
  },
  {
    id: 'fnd-2',
    title: 'Youth Education & STEM Scholarships',
    description: 'Providing full higher education scholarships, renovated classroom facilities, and learning kits for underprivileged African students.',
    category: 'philanthropy',
    price: 0,
    impactGoal: '500 Scholars Funded',
    currentImpact: '200+ Scholarships Awarded',
    location: 'Educational Support Programme',
    images: ['https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80'],
    createdAt: '2026-01-20',
  },
  {
    id: 'fnd-3',
    title: 'Women & Youth Micro-Grant Empowerment',
    description: 'Distributing seed funding, trade starter kits, and vocational training workshops for local women and young entrepreneurs.',
    category: 'philanthropy',
    price: 0,
    impactGoal: '₦100M Micro-Grants',
    currentImpact: '₦50M+ Disbursed to Date',
    location: 'Economic Grant Outreach',
    images: ['https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=800&q=80'],
    createdAt: '2026-02-12',
  },
  {
    id: 'fnd-4',
    title: 'Rural Healthcare & Medical Outreach',
    description: 'Free primary healthcare diagnostic clinics, essential medical supplies, and maternal support packages in remote communities.',
    category: 'philanthropy',
    price: 0,
    impactGoal: '25,000 Medical Checkups',
    currentImpact: '12,000+ Patients Treated',
    location: 'Community Health Drive',
    images: ['https://images.unsplash.com/photo-1526976668912-1a811878dd37?auto=format&fit=crop&w=800&q=80'],
    createdAt: '2026-02-28',
  },
];

// --- BREAKING NEWS TICKER DATA ---

export const INITIAL_BREAKING_NEWS: BreakingNews[] = [
  {
    id: 'bn-1',
    title: 'Grand Launching: Ekason Royal Palms Estate Promo Starts Today!',
    description: 'Get up to 15% discount on all pre-launch land plots this month.',
    startDate: '2026-09-01',
    endDate: '2026-09-30',
    date: 'Sept 2026',
    isActive: true,
    isBreaking: true,
    linkUrl: '#real-estate',
  },
  {
    id: 'bn-2',
    title: 'Foundation Alert: 10 New Clean Water Boreholes Commissioned in Rural Communities!',
    description: 'Ekason Foundation successfully provides potable water access to 20,000 additional villagers.',
    startDate: '2026-09-05',
    endDate: '2026-10-05',
    date: 'Sept 2026',
    isActive: true,
    isBreaking: true,
    linkUrl: '/foundation',
  },
  {
    id: 'bn-3',
    title: 'Resort Special: Weekend VIP Package with Complimentary Spa Access!',
    description: 'Book a 2-night stay at the Presidential Oceanfront Suite and receive complimentary couples therapy.',
    startDate: '2026-09-01',
    endDate: '2026-09-15',
    date: 'Sept 2026',
    isActive: true,
    isBreaking: false,
    linkUrl: '#resort',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
  },
];

export const BREAKING_NEWS = INITIAL_BREAKING_NEWS;

export const FOOTER_CONTACT = {
  phone: '(+234) 0806 401 7698, 0807 882 5193',
  email: 'info@ekasonhomes.com',
  address: 'Suite 25, Jinifa Plaza, Samuel Ademulegun Street, Central Business District, Abuja, Nigeria.',
  socials: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    tiktok: 'https://tiktok.com',
  },
};