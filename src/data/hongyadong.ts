export interface HongyadongViewpoint {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  why: string;
  bestTime: string;
  crowdLevel: string;
  gettingThere: string;
  photoTip: string;
  mapUrl: string;
  image: string;
  imageSrcSet: string;
  alt: string;
  credit: string;
  creditUrl: string;
}

export interface HongyadongTimingStage {
  label: string;
  title: string;
  description: string;
  crowd: 'Quieter' | 'Best balance' | 'Very busy' | 'Changing';
  tone: 'recommended' | 'busy' | 'calm' | 'neutral';
}

export interface HongyadongRouteVariant {
  id: 'photography' | 'relaxed';
  label: string;
  title: string;
  summary: string;
  steps: Array<{
    time: string;
    title: string;
    description: string;
  }>;
}

export const hongyadongHeroFacts = [
  'Best at Blue Hour',
  '1.5-2.5 Hours',
  'Very Busy at Peak Times',
];

export const hongyadongStoryTags = [
  { label: 'Riverside', value: 'Above the Jialing River' },
  { label: 'Hillside architecture', value: 'Stacked streets and rooftops' },
  { label: 'Night views', value: 'The main reason to plan the stop' },
];

export const hongyadongViewpoints: HongyadongViewpoint[] = [
  {
    id: 'qiansimen',
    number: '01',
    name: 'Qiansimen Bridge',
    category: 'Classic panorama',
    description:
      'Look back across the river for the full Hongyadong silhouette, the bridge structure and the water in one frame.',
    why:
      'This elevated angle separates the glowing rooftops from the waterfront crowd and is the clearest first view for most visitors.',
    bestTime: '30-40 minutes before sunset through blue hour',
    crowdLevel: 'High near sunset; keep moving on the pedestrian path',
    gettingThere: 'Walk from Jiefangbei or Hongyadong and follow signs for the bridge',
    photoTip: 'Use a wide lens for the complete facade and river; brace the phone against the railing.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Qiansimen+Bridge+Chongqing',
    image: '/images/articles/itinerary/qiansimen-960.jpg',
    imageSrcSet:
      '/images/articles/itinerary/qiansimen-480.webp 480w, /images/articles/itinerary/qiansimen-960.webp 960w',
    alt: 'Qiansimen Bridge illuminated above the Jialing River at night',
    credit: 'HoweyYuan / Wikimedia Commons, CC BY-SA 4.0',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Qiansimen_Bridge.jpg',
  },
  {
    id: 'riverside',
    number: '02',
    name: 'Riverside approach',
    category: 'Close architecture',
    description:
      'Move toward the riverside to see the balconies, roofs and stacked levels that make the complex feel carved into the cliff.',
    why:
      'The close view explains the architecture and lets you photograph individual layers rather than one broad skyline.',
    bestTime: 'Before the main post-dinner crowd',
    crowdLevel: 'Very high from about 19:00-21:00',
    gettingThere: 'Walk downhill from Linjiangmen toward the Jialing River',
    photoTip: 'Look slightly upward and leave room for the narrow street and lanterns.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hongyadong+Jialing+River+Chongqing',
    image: '/images/attractions/stories/hongyadong-night-960.webp',
    imageSrcSet: '/images/attractions/stories/hongyadong-night-480.webp 480w, /images/attractions/stories/hongyadong-night-960.webp 960w',
    alt: "Hongyadong's illuminated stilt buildings stacked above the street",
    credit: 'CGTN',
    creditUrl:
      'https://news.cgtn.com/news/2024-02-12/Live-Captivating-night-view-of-Hongya-Cave-in-Chongqing-Ep-5-1r88Xn8TEIg/p.html',
  },
  {
    id: 'south-bank',
    number: '03',
    name: 'South-bank riverfront',
    category: 'Wide city view',
    description:
      'Cross to the other side for the wider composition of Hongyadong, the river, bridges and the central Chongqing skyline.',
    why:
      'This is the best choice if you want fewer crowds and a fuller picture of how the landmark sits inside the city.',
    bestTime: 'Blue hour or after the main lights come on',
    crowdLevel: 'Usually lower than the Hongyadong waterfront',
    gettingThere: 'Use Metro Line 6 to Grand Theatre, then walk toward the river',
    photoTip: 'A short telephoto isolates Hongyadong while keeping the river and skyline in view.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Grand+Theatre+Chongqing+riverfront',
    image: '/images/attractions/heroes/chongqing-night-960.webp',
    imageSrcSet:
      '/images/attractions/heroes/chongqing-night-480.webp 480w, /images/attractions/heroes/chongqing-night-960.webp 960w, /images/attractions/heroes/chongqing-night-1600.webp 1600w',
    alt: "A wide night view of Hongyadong and central Chongqing's riverfront skyline",
    credit: 'CGTN',
    creditUrl:
      'https://news.cgtn.com/news/2024-07-20/Jialing-River-night-view-in-Chongqing-1voi9OcNH0s/p.html',
  },
  {
    id: 'upper-terraces',
    number: '04',
    name: 'Upper terraces',
    category: 'Inside atmosphere',
    description:
      'Some restaurants and open upper levels look back over the river. Availability depends on the business and current access rules.',
    why:
      'Choose this angle if you already plan to eat or shop inside and want a quieter view from above.',
    bestTime: 'With a confirmed table or before the dinner peak',
    crowdLevel: 'Variable; access can be controlled by individual businesses',
    gettingThere: 'Enter through the main complex and confirm terrace access before ordering',
    photoTip: 'Ask before photographing staff or other guests, and do not block restaurant service areas.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hongyadong+Chongqing',
    image: '/images/first-visit/night-hongyadong-960.webp',
    imageSrcSet:
      '/images/first-visit/night-hongyadong-480.webp 480w, /images/first-visit/night-hongyadong-960.webp 960w, /images/first-visit/night-hongyadong-1600.webp 1600w',
    alt: "Close view of Hongyadong's illuminated rooftops and upper terraces",
    credit: 'Yumeto / Wikimedia Commons, CC BY-SA 4.0',
    creditUrl:
      'https://commons.wikimedia.org/wiki/File:20250521_Hongyadong_(223429).jpg',
  },
];

export const hongyadongTimingStages: HongyadongTimingStage[] = [
  {
    label: 'Before sunset',
    title: 'Learn the layout while the buildings are still visible',
    description:
      'Use the daylight to find the bridge path and the riverside approach before the lights take over.',
    crowd: 'Quieter',
    tone: 'calm',
  },
  {
    label: 'Blue hour',
    title: 'The best balance of sky detail and illuminated architecture',
    description:
      'Arrive early enough to hold a viewpoint while the sky turns deep blue and the rooftops begin to glow.',
    crowd: 'Best balance',
    tone: 'recommended',
  },
  {
    label: 'Evening peak',
    title: 'The complete night view, with the biggest crowds',
    description:
      'From about 19:00-21:00, dinner groups, tour groups and photographers overlap on the waterfront and bridge.',
    crowd: 'Very busy',
    tone: 'busy',
  },
  {
    label: 'Late evening',
    title: 'A changing view that depends on transport and access',
    description:
      'Crowds may ease, but confirm metro times, lighting and the walking route before waiting for a late visit.',
    crowd: 'Changing',
    tone: 'neutral',
  },
];

export const hongyadongRouteVariants: HongyadongRouteVariant[] = [
  {
    id: 'photography',
    label: 'Photography route',
    title: 'Bridge, riverside and skyline',
    summary: 'A little more walking, with the strongest light and composition sequence.',
    steps: [
      {
        time: '20-30 min',
        title: 'Start on Qiansimen Bridge',
        description: 'Take the wide facade-and-river frame before the railing fills up.',
      },
      {
        time: '20 min',
        title: 'Walk toward the riverfront',
        description: 'Move closer for layered balconies, lanterns and street-level detail.',
      },
      {
        time: '30-40 min',
        title: 'Explore one short interior route',
        description: 'Choose a single level or viewpoint instead of covering every floor.',
      },
      {
        time: '30-40 min',
        title: 'Finish toward Jiefangbei',
        description: 'Eat away from the peak waterfront crowd or continue to another night view.',
      },
    ],
  },
  {
    id: 'relaxed',
    label: 'Relaxed route',
    title: 'One view, one meal, less walking',
    summary: 'Better for families, limited mobility, rainy weather or a short evening.',
    steps: [
      {
        time: 'Early',
        title: 'Use one fixed viewpoint',
        description: 'Choose Qiansimen Bridge or the south bank and avoid crossing the complex twice.',
      },
      {
        time: '20-30 min',
        title: 'Watch the lights come on',
        description: 'Stay in one place rather than chasing several angles through the crowd.',
      },
      {
        time: '45-60 min',
        title: 'Eat near Jiefangbei',
        description: 'Choose a confirmed restaurant with a straightforward exit and taxi access.',
      },
      {
        time: 'Optional',
        title: 'Short riverside walk',
        description: 'Add only a flat, clearly lit section that matches the group’s energy.',
      },
    ],
  },
];

export const hongyadongPracticalItems = [
  {
    title: 'Admission & tickets',
    summary: 'The exterior and public riverside approach are generally free.',
    details: [
      'No single admission ticket is required for the public outdoor view.',
      'Restaurants, shops, performances and river cruises charge separately.',
      'Do not assume an unofficial paid fast-track is required; check current on-site rules first.',
    ],
  },
  {
    title: 'Opening & lighting hours',
    summary: 'Arrive before sunset; do not rely on one fixed light-up time.',
    details: [
      'The facade normally illuminates around dusk and remains lit into the evening.',
      'Season, weather, events and temporary management can change the timing.',
      'The public exterior and individual businesses do not share one confirmed schedule.',
    ],
  },
  {
    title: 'Getting there',
    summary: 'Metro Line 2 to Linjiangmen is the simplest city approach.',
    details: [
      'Follow signs toward the Jialing River and allow 10-15 minutes downhill from the station.',
      'Show the driver 洪崖洞 or the Chinese address 重庆市渝中区嘉陵江滨江路88号.',
      'Holiday traffic control may require a short walk from a main road.',
    ],
  },
  {
    title: 'Crowds & queues',
    summary: 'Weekend and holiday evenings are busiest from about 19:00-21:00.',
    details: [
      'Arrive before sunset when you want more room to move and photograph.',
      'Keep the bridge path open and avoid setting up equipment across the walkway.',
      'Allow 20-30 minutes to leave the crowd and reach a main road or metro station.',
    ],
  },
  {
    title: 'Accessibility',
    summary: 'Expect slopes, stairs, curb cuts and dense crowds.',
    details: [
      'The area is difficult for wheelchairs and strollers; a baby carrier is usually easier.',
      'Some upper routes may be step-free, but there is no reliable single accessible circuit.',
      'Choose one viewpoint and one restaurant rather than attempting the full complex.',
    ],
  },
  {
    title: 'Rainy-day advice',
    summary: 'Light rain can improve reflections, but heavy rain makes stairs and bridges slippery.',
    details: [
      'Use a light rain jacket instead of an umbrella in crowded areas.',
      'Heavy rain can disrupt river cruises, outdoor platforms and visibility.',
      'A covered restaurant or mall window can be a better backup than waiting under narrow eaves.',
    ],
  },
];

export const hongyadongPhotographyTips = [
  'Use a wide lens for the full facade and river composition.',
  'Blue hour gives the best balance between sky detail and building lights.',
  'Brace the phone or camera against the railing instead of relying on digital zoom.',
  'Do not set up a tripod across a busy bridge walkway.',
];

export const hongyadongInsideOutside = [
  {
    eyebrow: 'Recommended first',
    title: 'See it from outside',
    description:
      'The famous view is the relationship between the illuminated complex, the river and the bridge.',
    points: [
      'The complete postcard silhouette',
      'Better photography and fewer indoor detours',
      'A focused visit of 1.5-2.5 hours',
    ],
    tone: 'primary' as const,
  },
  {
    eyebrow: 'Optional experience',
    title: 'Explore the inside',
    description:
      'Go in for a meal, a specific shop or the experience of moving through the stacked levels.',
    points: [
      'Restaurants, snacks and shops',
      'Narrow passages and vertical circulation',
      'Best with one clear purpose',
    ],
    tone: 'secondary' as const,
  },
];

export const hongyadongNearbyRoutes = [
  {
    label: 'Route A',
    title: 'The classic night walk',
    description:
      'A first-visit sequence built around the skyline, the riverside and one short central-city walk.',
    stops: [
      { label: 'Jiefangbei', href: '/guides/jiefangbei-guide/' },
      { label: 'Hongyadong', href: '/attractions/hongyadong-night-crowds/' },
      { label: 'Qiansimen Bridge', href: '/attractions/hongyadong-night-crowds/#qiansimen' },
    ],
  },
  {
    label: 'Route B',
    title: 'The riverside experience',
    description:
      'A lower-intensity route that keeps the emphasis on river views, bridges and the city waterfront.',
    stops: [
      { label: 'Kuixinglou', href: '/attractions/kuixinglou-22-story-drop/' },
      { label: 'Hongyadong', href: '/attractions/hongyadong-night-crowds/' },
      { label: 'Yangtze cableway', href: '/attractions/yangtze-river-cableway-queue/' },
    ],
  },
];

export const hongyadongMistakes = [
  'Do not photograph only from the plaza directly beneath the buildings.',
  'Do not plan a tight train, show or dinner reservation immediately after the peak crowd.',
  'Do not treat every interior floor as a required sight.',
  'Do not trust unofficial paid fast-track offers without checking the current on-site rules.',
  'Do not stand for a long time across a busy bridge walkway.',
];
