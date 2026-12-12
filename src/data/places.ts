import { placeCollection, places, type Place } from './chongqing-places';
import imageBatch01 from './image-batch-01.json';
import imageBatch05 from './image-batch-05.json';

export type PlaceExperienceCategoryId =
  | 'city-icons'
  | 'old-streets'
  | 'river-night'
  | 'culture-history'
  | 'nature-day-trips';

export type PlacesImage = {
  src: string;
  srcset: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
  credit?: {
    creator: string;
    sourceUrl: string;
    licenseName: string;
    licenseUrl: string;
    modificationNote: string;
  };
};

export type EnhancedPlace = Place & {
  slug: string;
  chineseName: string;
  image: PlacesImage;
  experienceCategories: PlaceExperienceCategoryId[];
  recommendedDuration: string;
  travelFit: string[];
  travelDecision: string;
  featured: boolean;
  mustVisit: boolean;
  region: 'central' | 'beyond';
  mapsUrl: string;
};

export type ExperienceCategory = {
  id: PlaceExperienceCategoryId;
  number: string;
  title: string;
  description: string;
  image: PlacesImage;
};

export type SuggestedPlaceRoute = {
  number: string;
  title: string;
  duration: string;
  transport: string;
  summary: string;
  skip: string;
  image: PlacesImage;
  stops: Array<{ label: string; href?: string }>;
};

const image = (
  srcBase: string,
  width: number,
  height: number,
  alt: string,
  position = 'center',
): PlacesImage => ({
  src: `${srcBase}-full.webp`,
  srcset: [
    `${srcBase}-480.webp 480w`,
    width > 960 ? `${srcBase}-960.webp 960w` : '',
    `${srcBase}-full.webp ${width}w`,
  ]
    .filter(Boolean)
    .join(', '),
  alt,
  width,
  height,
  position,
});

const batchById = new Map(
  [...imageBatch01.assets, ...imageBatch05.assets].map((asset) => [asset.id, asset]),
);

export const getBatchImage = (
  assetId: string,
  width: number,
  height: number,
  alt: string,
  position = 'center',
): PlacesImage => {
  const asset = batchById.get(assetId);
  if (!asset) throw new Error(`Missing image batch asset: ${assetId}`);
  return {
    ...image(asset.fileBase, width, height, alt, position),
    credit: {
      creator: asset.creator,
      sourceUrl: asset.sourceUrl,
      licenseName: asset.licenseName,
      licenseUrl: asset.licenseUrl,
      modificationNote: asset.modificationNote,
    },
  };
};

const mapsUrl = (place: Place) => {
  const [longitude, latitude] = place.coordinates;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${place.name} ${latitude},${longitude}`,
  )}`;
};

const placeImages: Record<string, PlacesImage> = {
  hongyadong: image(
    '/images/places/places/hongyadong',
    1600,
    800,
    'Hongyadong illuminated above the Jialing River at night',
    'center 52%',
  ),
  liziba: getBatchImage(
    'places-liziba-chen-hualin',
    1288,
    860,
    'A Chongqing Monorail Line 2 train passing through the Liziba residential building',
  ),
  ciqikou: getBatchImage(
    'places-ciqikou-willi-weasel',
    1290,
    860,
    'A traditional commercial street lined with shops in Ciqikou Ancient Town',
  ),
  kuixinglou: image(
    '/images/attractions/editorial/kuixinglou/bridge-square',
    1292,
    860,
    'Kuixinglou walkway connecting the traditional square with the office building',
  ),
  cableway: getBatchImage(
    'places-changjiang-cableway-munich-beer',
    1147,
    860,
    'A Yangtze River Cableway cabin crossing the river at golden hour',
  ),
  shibati: getBatchImage(
    'places-shibati-suicasmo',
    1528,
    860,
    'Shibati traditional buildings illuminated above the Chongqing skyline',
  ),
  eling: image(
    '/images/attractions/editorial/viewpoints/eling',
    1024,
    768,
    'A daytime view over the Yangtze River from the wooded ridge at Eling Park',
  ),
  jiefangbei: {
    src: '/images/attractions/heroes/jiefangbei-960.webp',
    srcset:
      '/images/attractions/heroes/jiefangbei-480.webp 480w, /images/attractions/heroes/jiefangbei-960.webp 960w, /images/attractions/heroes/jiefangbei-1600.webp 1600w',
    alt: 'Jiefangbei monument and pedestrian square surrounded by Chongqing towers',
    width: 1600,
    height: 1067,
  },
  'three-gorges-museum': getBatchImage(
    'attractions-three-gorges-museum-justus',
    1600,
    1071,
    'The entrance of the Chongqing China Three Gorges Museum',
  ),
  wulong: getBatchImage(
    'attractions-wulong-three-natural-bridges-royalcathayan',
    1600,
    1200,
    'A limestone natural bridge and forested gorge in Wulong Karst',
  ),
  dazu: {
    src: '/images/attractions/heroes/dazu-rock-carvings-960.webp',
    srcset:
      '/images/attractions/heroes/dazu-rock-carvings-480.webp 480w, /images/attractions/heroes/dazu-rock-carvings-960.webp 960w',
    alt: 'Buddhist rock carvings at Dazu near Chongqing',
    width: 960,
    height: 480,
  },
  jinfo: image(
    '/images/places/regional/jinfo',
    650,
    474,
    'The illuminated rocky summit of Jinfo Mountain in Chongqing',
  ),
  simian: image(
    '/images/places/regional/simian',
    650,
    475,
    'A waterfall surrounded by forest in Simian Mountain',
  ),
  diaoyu: image(
    '/images/places/regional/diaoyu',
    820,
    437,
    'The historic stone gate at Diaoyu Fortress',
  ),
  baidi: image(
    '/images/places/regional/baidi',
    1200,
    600,
    'The painted gate and traditional architecture of Baidi City',
  ),
  gongtan: image(
    '/images/places/regional/gongtan',
    900,
    600,
    'Stilt houses and covered stairways at Gongtan Ancient Town',
  ),
  fuling816: {
    src: '/images/attractions/heroes/fuling-816-960.webp',
    srcset:
      '/images/attractions/heroes/fuling-816-480.webp 480w, /images/attractions/heroes/fuling-816-960.webp 960w',
    alt: 'A lit tunnel inside the Fuling 816 underground project',
    width: 960,
    height: 700,
  },
  wushan: image(
    '/images/places/regional/wushan',
    800,
    563,
    'The forested river landscape around Wushan Small Gorges',
  ),
};

const placeDetails: Record<
  string,
  {
    categories: PlaceExperienceCategoryId[];
    duration: string;
    fit: string[];
    decision: string;
    featured?: boolean;
    mustVisit?: boolean;
  }
> = {
  hongyadong: {
    categories: ['city-icons', 'river-night'],
    duration: '1.5–2.5 hours',
    fit: ['First visit', 'Night views', 'Photography'],
    decision: 'The city’s signature night view, strongest around blue hour.',
    featured: true,
    mustVisit: true,
  },
  liziba: {
    categories: ['city-icons'],
    duration: '45–75 minutes',
    fit: ['First visit', 'Photography', 'Families'],
    decision: 'A short, memorable urban spectacle built around one train pass.',
    featured: true,
    mustVisit: true,
  },
  ciqikou: {
    categories: ['old-streets', 'culture-history'],
    duration: '2–3 hours',
    fit: ['Old streets', 'Food', 'First visit'],
    decision: 'The easiest full old-town experience, best before the midday crowd.',
  },
  kuixinglou: {
    categories: ['city-icons'],
    duration: '30–45 minutes',
    fit: ['Urban space', 'Photography', 'Short stop'],
    decision: 'The clearest physical explanation of Chongqing’s vertical city.',
  },
  cableway: {
    categories: ['city-icons', 'river-night'],
    duration: '60–90 minutes with queue',
    fit: ['First visit', 'River views', 'Photography'],
    decision: 'A short crossing that works best as transport into the south bank.',
  },
  shibati: {
    categories: ['old-streets'],
    duration: '1–3.5 hours',
    fit: ['Walking', 'Old streets', 'Photography'],
    decision: 'A stair-based old-city experience rather than a flat shopping street.',
    featured: true,
    mustVisit: true,
  },
  eling: {
    categories: ['city-icons', 'river-night'],
    duration: '1–1.5 hours',
    fit: ['City views', 'Walking', 'Photography'],
    decision: 'A greener, quieter skyline stop close to central Chongqing.',
  },
  jiefangbei: {
    categories: ['city-icons'],
    duration: '45–90 minutes',
    fit: ['First visit', 'Food', 'Orientation'],
    decision: 'Use the monument as a central meeting point, not a standalone sight.',
  },
  'three-gorges-museum': {
    categories: ['culture-history'],
    duration: '2–3 hours',
    fit: ['Museums', 'Rainy days', 'History'],
    decision: 'The strongest cultural context stop for understanding the city.',
  },
  wulong: {
    categories: ['nature-day-trips'],
    duration: 'Full day',
    fit: ['Nature', 'Hiking', 'Day trip'],
    decision: 'A major landscape trip that needs an early start and fixed rail planning.',
  },
  dazu: {
    categories: ['culture-history', 'nature-day-trips'],
    duration: 'Full day',
    fit: ['History', 'UNESCO', 'Day trip'],
    decision: 'A full-day Buddhist art visit, not a quick city-centre stop.',
  },
  jinfo: {
    categories: ['nature-day-trips'],
    duration: 'Full day',
    fit: ['Mountains', 'Nature', 'Day trip'],
    decision: 'Plan around weather and transport; winter conditions can change the visit.',
  },
  simian: {
    categories: ['nature-day-trips'],
    duration: 'Full day or overnight',
    fit: ['Forests', 'Waterfalls', 'Slow travel'],
    decision: 'A broad mountain area where trailheads and waterfalls are spread out.',
  },
  diaoyu: {
    categories: ['culture-history', 'nature-day-trips'],
    duration: 'Half day to full day',
    fit: ['History', 'Walking', 'Day trip'],
    decision: 'A hilltop history stop that rewards travellers interested in military sites.',
  },
  baidi: {
    categories: ['culture-history', 'nature-day-trips'],
    duration: 'Full day',
    fit: ['Three Gorges', 'History', 'Day trip'],
    decision: 'Best understood as part of a longer Three Gorges itinerary.',
  },
  gongtan: {
    categories: ['old-streets', 'nature-day-trips'],
    duration: 'Full day or overnight',
    fit: ['Old towns', 'River scenery', 'Slow travel'],
    decision: 'A distant riverside old town that benefits from an overnight stay.',
  },
  fuling816: {
    categories: ['culture-history', 'nature-day-trips'],
    duration: 'Full day',
    fit: ['History', 'Engineering', 'Day trip'],
    decision: 'A guided underground visit with fixed timing and a long day-trip footprint.',
  },
  wushan: {
    categories: ['river-night', 'nature-day-trips'],
    duration: 'Full day or overnight',
    fit: ['Three Gorges', 'Boats', 'Nature'],
    decision: 'A long-distance Three Gorges experience, not a central-city add-on.',
  },
};

export const enhancedPlaces: EnhancedPlace[] = places.map((place) => {
  const details = placeDetails[place.id];
  const placeImage = placeImages[place.id];
  if (!details || !placeImage) throw new Error(`Places metadata is missing for ${place.id}`);

  return {
    ...place,
    slug: place.id,
    chineseName: place.zh,
    image: placeImage,
    experienceCategories: details.categories,
    recommendedDuration: details.duration,
    travelFit: details.fit,
    travelDecision: details.decision,
    featured: Boolean(details.featured),
    mustVisit: Boolean(details.mustVisit),
    region: place.kind === 'city' ? 'central' : 'beyond',
    mapsUrl: mapsUrl(place),
  };
});

export const placesById = new Map(enhancedPlaces.map((place) => [place.id, place]));

export const mapPlacesCollection = {
  ...placeCollection,
  features: placeCollection.features.map((feature) => {
    const place = placesById.get(feature.properties.id);
    return {
      ...feature,
      properties: {
        ...feature.properties,
        image: place?.image.src ?? '',
        imageAlt: place?.image.alt ?? '',
        experienceCategories: place?.experienceCategories ?? [],
        recommendedDuration: place?.recommendedDuration ?? '',
        travelFit: place?.travelFit ?? [],
        travelDecision: place?.travelDecision ?? '',
      },
    };
  }),
};

export const experienceCategories: ExperienceCategory[] = [
  {
    id: 'city-icons',
    number: '01',
    title: 'City Icons',
    description: 'Landmarks and city views that define a first visit.',
    image: image(
      '/images/places/experiences/city-icons',
      660,
      550,
      'Hongyadong and the Chongqing skyline at night',
    ),
  },
  {
    id: 'old-streets',
    number: '02',
    title: 'Old Streets',
    description: 'Historic lanes, stone stairs and local life.',
    image: getBatchImage(
      'places-shibati-suicasmo',
      1000,
      750,
      'A stone lane and traditional shops in old Chongqing',
    ),
  },
  {
    id: 'river-night',
    number: '03',
    title: 'River & Night Views',
    description: 'Riverside scenery, bridges and illuminated skylines.',
    image: getBatchImage(
      'experience-yuzhong-night',
      960,
      420,
      'Night view of the Yuzhong Peninsula from across the Jialing River',
    ),
  },
  {
    id: 'culture-history',
    number: '04',
    title: 'Culture & History',
    description: 'Museums, ancient art and places that explain the city.',
    image: image(
      '/images/attractions/editorial/museum/three-gorges',
      1290,
      860,
      'A Three Gorges river scene inside the Chongqing museum',
    ),
  },
  {
    id: 'nature-day-trips',
    number: '05',
    title: 'Nature & Day Trips',
    description: 'Mountains, gorges and landscapes beyond central Chongqing.',
    image: getBatchImage(
      'experience-nanshan-bonsai',
      1600,
      1067,
      'Bonsai garden at Nanshan Botanical Garden in Chongqing',
    ),
  },
];

export const featuredPlaces = enhancedPlaces.filter((place) => place.featured);

export const suggestedPlaceRoutes: SuggestedPlaceRoute[] = [
  {
    number: '01',
    title: 'The classic city walk',
    duration: 'Half day',
    transport: 'Walk and short taxi',
    summary: 'City landmarks, vertical space and the Hongyadong night view.',
    skip: 'Skip the cableway if the queue is longer than an hour.',
    image: getBatchImage(
      'experience-cbd-night',
      1600,
      1063,
      'Night view of Chongqing central business district across the Yangtze River',
    ),
    stops: [
      { label: 'Jiefangbei', href: '/guides/jiefangbei-guide/' },
      { label: 'Kuixinglou', href: '/attractions/kuixinglou-22-story-drop/' },
      { label: 'Hongyadong', href: '/attractions/hongyadong-night-crowds/' },
    ],
  },
  {
    number: '02',
    title: 'The vertical city',
    duration: 'Half day',
    transport: 'Metro Line 2 and walking',
    summary: 'A train through a building, a ridge panorama and an industrial creative district.',
    skip: 'Skip Eling Second Factory when the weather is poor or time is short.',
    image: image(
      '/images/places/routes/vertical-city',
      1290,
      860,
      'The Liziba monorail passing through a residential building',
    ),
    stops: [
      { label: 'Liziba', href: '/attractions/liziba-monorail-viewpoints/' },
      { label: 'Eling Park', href: '/attractions/eling-park-nanbin-road/' },
      { label: 'Eling Second Factory', href: '/places/' },
    ],
  },
  {
    number: '03',
    title: 'Across the Yangtze',
    duration: 'Half day to full day',
    transport: 'Cableway, metro and walking',
    summary: 'Cross the river, climb through Longmenhao and finish along Nanbin Road.',
    skip: 'Skip the return cableway queue and continue by metro.',
    image: image(
      '/images/places/routes/across-yangtze',
      1290,
      860,
      'A Yangtze River cableway cabin above the river with Chongqing behind it',
    ),
    stops: [
      { label: 'Yangtze River Cableway', href: '/attractions/yangtze-river-cableway-queue/' },
      { label: 'Longmenhao', href: '/attractions/ciqikou-vs-longmenhao/' },
      { label: 'Nanbin Road', href: '/attractions/eling-park-nanbin-road/' },
    ],
  },
  {
    number: '04',
    title: 'Old Chongqing',
    duration: 'Half day',
    transport: 'Metro Line 1 and walking',
    summary: 'Traditional streets, a teahouse stop and a slower old-town afternoon.',
    skip: 'Skip the busiest main lane and use the side streets.',
    image: image(
      '/images/places/routes/old-chongqing',
      900,
      900,
      'A traditional old-street corner with lanterns and timber buildings',
    ),
    stops: [
      { label: 'Ciqikou', href: '/attractions/ciqikou-vs-longmenhao/' },
      { label: 'Old lanes', href: '/attractions/ciqikou-vs-longmenhao/' },
      { label: 'Teahouse', href: '/attractions/ciqikou-vs-longmenhao/' },
    ],
  },
];

export const beyondCentralPlaces = enhancedPlaces.filter((place) => place.region === 'beyond');

export const placesFaq = [
  {
    question: 'Where are the main attractions in Chongqing?',
    answer:
      'Most first-visit landmarks cluster around the central peninsula, including Jiefangbei, Hongyadong, Liziba, Shibati, Kuixinglou and the Yangtze River Cableway.',
  },
  {
    question: 'Which areas should first-time visitors explore?',
    answer:
      'Start with the central peninsula for landmarks and night views, then add one old-street district and one river or city-view experience.',
  },
  {
    question: 'Can you visit Hongyadong and Jiefangbei together?',
    answer:
      'Yes. They are connected on foot, but the route includes slopes and crowds. Allow enough time to reach a separate Hongyadong viewpoint before sunset.',
  },
  {
    question: 'Which places are outside central Chongqing?',
    answer:
      'Wulong, Dazu, Jinfo Mountain, Simian Mountain, Diaoyu Fortress, Baidi City, Gongtan, Fuling 816 and Wushan Small Gorges require separate day trips or longer stays.',
  },
  {
    question: 'How many days do you need to explore Chongqing?',
    answer:
      'Two or three days cover the central highlights and one slower neighborhood route. Add a full day for each regional landscape or heritage trip.',
  },
];
