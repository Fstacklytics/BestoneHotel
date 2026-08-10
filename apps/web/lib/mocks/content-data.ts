import type {
  CaptionedImageAsset,
  DiningVenueSummary,
  ExperienceSummary,
  GalleryCollectionSummary,
  PropertySummary,
  RoomSuiteSummary,
  StorySummary,
} from '@bestone/types';

const cloudinaryMockBase = 'https://res.cloudinary.com/bestone-demo/image/upload';

export const mockImages = {
  aspenHero: {
    id: 'img-aspen-hero',
    url: `${cloudinaryMockBase}/f_auto,q_auto,w_1600/bestone/aspen/hero-winter-lodge`,
    altText: 'Snow-dusted alpine lodge at twilight with warm interior light',
    caption: 'Bestone Aspen at blue hour',
    category: 'outdoor',
  },
  lamuHero: {
    id: 'img-lamu-hero',
    url: `${cloudinaryMockBase}/f_auto,q_auto,w_1600/bestone/lamu/ocean-courtyard`,
    altText: 'Sunlit coastal courtyard opening toward the Indian Ocean',
    caption: 'A coastal retreat shaped by breeze and shade',
    category: 'outdoor',
  },
  townhouseHero: {
    id: 'img-townhouse-hero',
    url: `${cloudinaryMockBase}/f_auto,q_auto,w_1600/bestone/townhouse/library-suite`,
    altText: 'Private townhouse library suite with bronze lamps and carved wood shelves',
    caption: 'The townhouse library suite',
    category: 'rooms',
  },
  roomTerrace: {
    id: 'img-room-terrace',
    url: `${cloudinaryMockBase}/f_auto,q_auto,w_1200/bestone/rooms/private-terrace`,
    altText: 'Private suite terrace overlooking a quiet mountain valley',
    caption: 'A private terrace for slow mornings',
    category: 'rooms',
  },
  diningFire: {
    id: 'img-dining-fire',
    url: `${cloudinaryMockBase}/f_auto,q_auto,w_1200/bestone/dining/hearth-table`,
    altText: 'Intimate dining table beside an open hearth',
    caption: 'Dinner beside the hearth',
    category: 'dining',
  },
} satisfies Record<string, CaptionedImageAsset>;

export const mockProperties: PropertySummary[] = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    sanityId: 'property-bestone-aspen',
    slug: 'bestone-aspen',
    displayName: 'Bestone Aspen',
    status: 'active',
    tagline: 'An alpine house of silence, firelight, and snow.',
    location: {
      addressLine1: '121 Alpine Ridge Road',
      city: 'Aspen',
      region: 'Colorado',
      countryCode: 'US',
      postalCode: '81611',
      timezone: 'America/Denver',
      coordinates: { latitude: 39.1911, longitude: -106.8175 },
    },
    visualIdentity: {
      primaryColor: '#1F2A2E',
      secondaryColor: '#E6DED2',
      accentColor: '#CD7F32',
      headingFont: 'Cormorant Garamond',
      bodyFont: 'Source Serif 4',
      accentFont: 'Inter',
    },
    bookingMode: 'manualInquiry',
    ibePropertyCode: null,
    pmsPropertyId: null,
    seo: {
      metaTitle: 'Bestone Aspen — Luxury Alpine Hotel',
      metaDescription:
        'A quiet alpine retreat by Bestone Hotel, shaped by snow, firelight, and private mountain rituals.',
      noIndex: false,
    },
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    sanityId: 'property-bestone-lamu',
    slug: 'bestone-lamu',
    displayName: 'Bestone Lamu',
    status: 'comingSoon',
    tagline: 'A coastal sanctuary of coral stone, carved shade, and ocean air.',
    location: {
      addressLine1: 'Shela Beach Road',
      city: 'Lamu',
      countryCode: 'KE',
      timezone: 'Africa/Nairobi',
      coordinates: { latitude: -2.2717, longitude: 40.902 },
    },
    visualIdentity: {
      primaryColor: '#243D3A',
      secondaryColor: '#F2E7D5',
      accentColor: '#CD7F32',
      headingFont: 'EB Garamond',
      bodyFont: 'Source Serif 4',
      accentFont: 'Inter',
    },
    bookingMode: 'manualInquiry',
    ibePropertyCode: null,
    pmsPropertyId: null,
    seo: {
      metaTitle: 'Bestone Lamu — Coming Soon',
      metaDescription: 'A forthcoming coastal sanctuary from Bestone Hotel.',
      noIndex: false,
    },
  },
  {
    id: '33333333-3333-4333-8333-333333333333',
    sanityId: 'property-bestone-townhouse',
    slug: 'bestone-townhouse',
    displayName: 'Bestone Townhouse',
    status: 'seasonalClosure',
    tagline: 'A private city house for art, conversation, and discretion.',
    location: {
      addressLine1: '18 Copper Mews',
      city: 'London',
      countryCode: 'GB',
      postalCode: 'W1K 2AB',
      timezone: 'Europe/London',
      coordinates: { latitude: 51.511, longitude: -0.147 },
    },
    visualIdentity: {
      primaryColor: '#2B2020',
      secondaryColor: '#EFE3D4',
      accentColor: '#CD7F32',
      headingFont: 'Libre Baskerville',
      bodyFont: 'Literata',
      accentFont: 'Inter',
    },
    bookingMode: 'manualInquiry',
    ibePropertyCode: null,
    pmsPropertyId: null,
    seo: {
      metaTitle: 'Bestone Townhouse — Private City House',
      metaDescription: 'A discreet city house within the Bestone Hotel collection.',
      noIndex: false,
    },
  },
];

export const mockRooms: RoomSuiteSummary[] = [
  {
    id: 'room-aspen-summit',
    sanityId: 'room-aspen-summit-suite',
    propertySanityId: 'property-bestone-aspen',
    slug: 'summit-suite',
    name: 'The Summit Suite',
    category: 'suite',
    shortDescription:
      'A high-floor suite with a private terrace, hearth, and uninterrupted alpine views.',
    squareFeet: 920,
    squareMeters: 85,
    maxAdults: 2,
    maxChildren: 1,
    bedConfiguration: 'One king bed',
    viewTypes: ['Mountain', 'Valley'],
    displayRate: {
      amount: 1850,
      currency: 'USD',
      qualifier: 'Starting from, per night',
      disclaimer:
        'Rates are indicative and subject to availability. Please submit an inquiry and our reservations team will confirm current options.',
      showRate: true,
    },
    ibeRoomTypeCode: null,
    ibeRatePlanCode: null,
    ibePackageCodes: null,
    seo: {
      metaTitle: 'The Summit Suite — Bestone Aspen',
      metaDescription:
        'A private alpine suite with terrace, hearth, and mountain views at Bestone Aspen.',
      noIndex: false,
    },
  },
  {
    id: 'room-aspen-courtyard',
    sanityId: 'room-aspen-courtyard-room',
    propertySanityId: 'property-bestone-aspen',
    slug: 'courtyard-room',
    name: 'Courtyard Room',
    category: 'room',
    shortDescription: 'A serene room facing the snow garden, designed for shorter alpine stays.',
    maxAdults: 2,
    maxChildren: 0,
    bedConfiguration: 'One queen bed',
    viewTypes: ['Courtyard'],
    ibeRoomTypeCode: null,
    ibeRatePlanCode: null,
    ibePackageCodes: null,
    seo: {
      metaTitle: 'Courtyard Room — Bestone Aspen',
      metaDescription: 'A quiet courtyard-facing room at Bestone Aspen.',
      noIndex: false,
    },
  },
  {
    id: 'room-lamu-coral-villa',
    sanityId: 'room-lamu-coral-villa',
    propertySanityId: 'property-bestone-lamu',
    slug: 'coral-villa',
    name: 'Coral Villa',
    category: 'villa',
    shortDescription:
      'A forthcoming private villa shaped by carved shade, ocean air, and stillness.',
    squareFeet: 1500,
    maxAdults: 4,
    maxChildren: 2,
    bedConfiguration: 'Two king bedrooms',
    viewTypes: ['Ocean', 'Courtyard'],
    ibeRoomTypeCode: null,
    ibeRatePlanCode: null,
    ibePackageCodes: null,
    seo: {
      metaTitle: 'Coral Villa — Bestone Lamu',
      metaDescription: 'A forthcoming coastal villa at Bestone Lamu.',
      noIndex: false,
    },
  },
];

export const mockStories: StorySummary[] = [
  {
    id: 'story-fire-and-snow',
    slug: 'fire-and-snow',
    title: 'Fire and Snow: The Rituals of an Alpine Evening',
    category: 'destinations',
    excerpt:
      'An editorial meditation on slow arrivals, hearth rituals, and the quiet theatre of winter hospitality.',
    publishedAt: '2026-02-14T09:00:00.000Z',
    readTimeMinutes: 6,
    heroImage: mockImages.aspenHero,
    relatedPropertySlugs: ['bestone-aspen'],
  },
  {
    id: 'story-coral-shade',
    slug: 'coral-shade',
    title: 'Coral Shade and Ocean Air',
    category: 'culture',
    excerpt:
      'A preview of the coastal craft language informing the forthcoming Bestone Lamu retreat.',
    publishedAt: '2026-03-03T09:00:00.000Z',
    readTimeMinutes: 5,
    heroImage: mockImages.lamuHero,
    relatedPropertySlugs: ['bestone-lamu'],
  },
];

export const mockGalleryCollections: GalleryCollectionSummary[] = [
  {
    id: 'gallery-aspen-winter',
    propertySlug: 'bestone-aspen',
    title: 'Winter at Bestone Aspen',
    category: 'outdoor',
    images: [mockImages.aspenHero, mockImages.roomTerrace, mockImages.diningFire],
  },
  {
    id: 'gallery-empty-townhouse',
    propertySlug: 'bestone-townhouse',
    title: 'Townhouse Preview',
    category: 'general',
    images: [],
  },
];

export const mockDiningVenues: DiningVenueSummary[] = [
  {
    id: 'dining-aspen-hearth',
    propertySlug: 'bestone-aspen',
    slug: 'the-hearth-room',
    name: 'The Hearth Room',
    cuisineType: 'Alpine seasonal',
    mealPeriods: ['dinner', 'bar'],
    shortDescription:
      'A candlelit room for mountain produce, open-fire cooking, and cellar-led evenings.',
    heroImage: mockImages.diningFire,
  },
];

export const mockExperiences: ExperienceSummary[] = [
  {
    id: 'experience-aspen-snowfield-breakfast',
    propertySlug: 'bestone-aspen',
    slug: 'snowfield-breakfast',
    name: 'Snowfield Breakfast',
    category: 'culinary',
    shortDescription:
      'A private morning set beyond the treeline with thermos coffee, wool blankets, and a chef-prepared alpine breakfast.',
    duration: '3 hours',
    seasonality: 'December to March',
    heroImage: mockImages.aspenHero,
  },
];
