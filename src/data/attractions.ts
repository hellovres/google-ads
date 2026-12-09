export interface FeaturedAttraction {
  articleId: string;
  name: string;
  category: string;
  description: string;
  location: string;
  duration: string;
}

export interface ExperienceGroup {
  id: string;
  number: string;
  title: string;
  description: string;
  articleIds: string[];
  links: Array<{
    articleId: string;
    label: string;
  }>;
}

export interface AttractionRoute {
  days: string;
  title: string;
  description: string;
  href: string;
  imageBase: string;
  image: string;
  alt: string;
  stops: string[];
}

export interface LocationGroup {
  id: string;
  title: string;
  description: string;
  places: Array<{
    label: string;
    note: string;
    articleId?: string;
    href?: string;
  }>;
}

export const featuredAttractions: FeaturedAttraction[] = [
  {
    articleId: 'hongyadong-night-crowds',
    name: 'Hongyadong',
    category: 'Night Views',
    description:
      'Chongqing at its most cinematic: stacked timber façades, river reflections and a skyline that changes after dark.',
    location: 'Jiefangbei waterfront',
    duration: '1.5–2.5 hours',
  },
  {
    articleId: 'liziba-monorail-viewpoints',
    name: 'Liziba Monorail',
    category: 'City Landmark',
    description:
      'Watch Line 2 disappear through a residential tower, then walk downhill for the wider view of the city.',
    location: 'Yuzhong District',
    duration: '45–75 minutes',
  },
  {
    articleId: 'yangtze-river-cableway-queue',
    name: 'Yangtze River Cableway',
    category: 'City Experience',
    description:
      'Cross above the Yangtze for the clearest short journey through Chongqing’s river, towers and hills.',
    location: 'Yuzhong / Nan’an',
    duration: 'Allow for queues',
  },
  {
    articleId: 'shibati-mountain-trails',
    name: 'Shibati',
    category: 'Old Streets',
    description:
      'Stone steps and traditional lanes reveal how the mountain city stacks streets, homes and viewpoints.',
    location: 'Yuzhong District',
    duration: '2.5–3.5 hours',
  },
  {
    articleId: 'ciqikou-vs-longmenhao',
    name: 'Ciqikou Old Town',
    category: 'Culture',
    description:
      'Tiled roofs, snack stalls and side lanes beside the Jialing River make this the classic old-town stop.',
    location: 'Shapingba District',
    duration: 'Half day',
  },
  {
    articleId: 'eling-park-nanbin-road',
    name: 'Nanshan & Eling Viewpoints',
    category: 'Panoramic Views',
    description:
      'Choose a forested ridge, a mountain panorama or the river bank for the broadest view of central Chongqing.',
    location: 'Nan’an / Yuzhong',
    duration: '2–3 hours per cluster',
  },
];

export const experienceGroups: ExperienceGroup[] = [
  {
    id: 'night-views',
    number: '01',
    title: 'Night Views',
    description:
      'See the city when the river turns dark, the bridges light up and Hongyadong becomes one continuous wall of gold.',
    articleIds: ['hongyadong-night-crowds', 'eling-park-nanbin-road'],
    links: [
      { articleId: 'hongyadong-night-crowds', label: 'Hongyadong after dark' },
      { articleId: 'eling-park-nanbin-road', label: 'Nanshan panoramas' },
    ],
  },
  {
    id: 'old-streets',
    number: '02',
    title: 'Old Streets',
    description:
      'Follow stairs, courtyards and riverside lanes that explain the old city before the high-rises took over.',
    articleIds: ['shibati-mountain-trails', 'ciqikou-vs-longmenhao'],
    links: [
      { articleId: 'shibati-mountain-trails', label: 'Walk Shibati’s stairs' },
      { articleId: 'ciqikou-vs-longmenhao', label: 'Compare Ciqikou and Longmenhao' },
    ],
  },
  {
    id: 'city-experiences',
    number: '03',
    title: 'City Experiences',
    description:
      'Ride the transport that made Chongqing famous and turn everyday movement into the main sight.',
    articleIds: ['liziba-monorail-viewpoints', 'yangtze-river-cableway-queue'],
    links: [
      { articleId: 'liziba-monorail-viewpoints', label: 'See Liziba’s monorail' },
      { articleId: 'yangtze-river-cableway-queue', label: 'Ride the Yangtze cableway' },
    ],
  },
  {
    id: 'culture-nature',
    number: '04',
    title: 'Culture & Nature',
    description:
      'Slow the pace with museum collections, wooded ridges and riverfront walks that balance the dense city.',
    articleIds: ['three-gorges-museum-guide', 'eling-park-nanbin-road'],
    links: [
      { articleId: 'three-gorges-museum-guide', label: 'Visit the Three Gorges Museum' },
      { articleId: 'eling-park-nanbin-road', label: 'Plan an Eling or riverside walk' },
    ],
  },
];

export const attractionRoutes: AttractionRoute[] = [
  {
    days: '1 Day',
    title: 'City highlights',
    description:
      'Liziba, Jiefangbei, the Yangtze crossing and Hongyadong in one realistic central-city loop.',
    href: '/itineraries/chongqing-1-day-itinerary/',
    imageBase: '/images/articles/itinerary/liziba',
    image: '/images/articles/itinerary/liziba-960.jpg',
    alt: 'The Liziba monorail passing through a residential building',
    stops: ['Liziba', 'Jiefangbei', 'Cableway', 'Hongyadong'],
  },
  {
    days: '2 Days',
    title: 'Landmarks & experiences',
    description:
      'Pair the vertical city and night skyline with a slower day across the Yangtze and through Nan’an.',
    href: '/itineraries/chongqing-2-day-itinerary/',
    imageBase: '/images/articles/itinerary/cableway',
    image: '/images/articles/itinerary/cableway-960.jpg',
    alt: 'A Yangtze River Cableway cabin crossing the river in Chongqing',
    stops: ['Liziba', 'Hongyadong', 'Cableway', 'Nanbin Road'],
  },
  {
    days: '3 Days',
    title: 'A deeper city visit',
    description:
      'Add old streets, viewpoints and one flexible day for Ciqikou, a museum or a regional trip.',
    href: '/itineraries/chongqing-3-day-itinerary/',
    imageBase: '/images/articles/itinerary/qiansimen',
    image: '/images/articles/itinerary/qiansimen-960.jpg',
    alt: 'Qiansimen Bridge and Chongqing’s skyline reflected across the river at night',
    stops: ['Arrival', 'Old streets', 'City views', 'Flexible add-on'],
  },
];

export const attractionLocationGroups: LocationGroup[] = [
  {
    id: 'central',
    title: 'Central Chongqing',
    description:
      'Walkable districts and short metro hops around Jiefangbei, the rivers and the city’s landmark transport.',
    places: [
      {
        label: 'Hongyadong',
        note: 'Evening · 1.5–2.5 hours',
        articleId: 'hongyadong-night-crowds',
      },
      {
        label: 'Shibati',
        note: 'Stairs · half day',
        articleId: 'shibati-mountain-trails',
      },
      {
        label: 'Yangtze River Cableway',
        note: 'River crossing · check service',
        articleId: 'yangtze-river-cableway-queue',
      },
      {
        label: 'Liziba Monorail',
        note: 'Short stop · under 1 hour',
        articleId: 'liziba-monorail-viewpoints',
      },
      {
        label: 'Ciqikou',
        note: 'Old town · half day',
        articleId: 'ciqikou-vs-longmenhao',
      },
    ],
  },
  {
    id: 'beyond',
    title: 'Beyond the City Centre',
    description:
      'These are separate trips, not quick add-ons. Check rail times and reserve the main attraction before setting out.',
    places: [
      {
        label: 'Wulong Karst',
        note: 'Full-day trip',
        href: '/itineraries/wulong-day-trip/',
      },
      {
        label: 'Dazu Rock Carvings',
        note: 'Full-day trip',
        href: '/itineraries/dazu-rock-carvings-day-trip/',
      },
      {
        label: 'Fuling 816 Project',
        note: 'Full-day trip',
        href: '/itineraries/fuling-816-day-trip/',
      },
    ],
  },
];
