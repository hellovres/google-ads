export type FirstVisitPhrase = {
  english: string;
  chinese: string;
};

export type FirstVisitLink = {
  label: string;
  href: string;
};

export type FirstVisitGuide = {
  id: string;
  kicker: string;
  title: string;
  lead: string;
  imageBase: string;
  imageAlt: string;
  credit: string;
  creditUrl: string;
  reverse?: boolean;
  tips: string[];
  phrases: FirstVisitPhrase[];
  actionLabel: string;
  actionText: string;
  deepDives: FirstVisitLink[];
};

export type FirstVisitFieldNote = {
  label: string;
  title: string;
  imageBase: string;
  imageAlt: string;
  imageCredit: string;
  bullets: string[];
  linkLabel: string;
  href: string;
};

export type FirstVisitChecklistItem = {
  id: string;
  title: string;
  detail: string;
  localText?: string;
};

export type FirstVisitRouteNode = {
  label: string;
  level: string;
  chinese: string;
  accent?: boolean;
};

export type FirstVisitRoute = {
  id: 'classic' | 'rain';
  label: string;
  title: string;
  note: string;
  panelNote: string;
  nodes: FirstVisitRouteNode[];
  href: string;
  hrefLabel: string;
};

export const firstVisitUpdated = new Date('2026-12-03');

export const firstVisitGuides: FirstVisitGuide[] = [
  {
    id: 'understand',
    kicker: 'Guide 01 / Understand Chongqing',
    title: 'Chongqing is not a flat map',
    lead: 'Distance, floor level, exits, and walking effort have to be read together.',
    imageBase: '/images/first-visit/guide-understand',
    imageAlt: 'Chongqing skyline along the river',
    credit: 'Junyi Lou',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Raffles_City_Chongqing_from_Yangtze_River.jpg',
    tips: [
      'A 500 m straight-line distance can take 20 minutes. Check the climb and stairs first.',
      'The ground floor on your map may not be the building’s street-level floor. Confirm the exit and level.',
      'One building can have several entrances. Check which level connects to your destination.',
      'Wear shoes with grip. The city is built into slopes and stairways.',
      'Choose a legal pickup point before calling a ride. Not every roadside spot allows a stop.',
      'Keep your phone charged. Navigation, payment, and photos all depend on it.',
    ],
    phrases: [
      { english: 'Where is this entrance?', chinese: '这个入口在哪里？' },
      { english: 'Please pick me up here.', chinese: '请到这里接我。' },
    ],
    actionLabel: 'Before you leave',
    actionText: 'Pin the exact exit, not just the building name.',
    deepDives: [
      { label: 'Read the full first-time guide', href: '/guides/first-time-chongqing-guide/' },
      { label: 'Understand the hills and districts', href: '/guides/chongqing-neighborhoods/' },
    ],
  },
  {
    id: 'transport',
    kicker: 'Guide 02 / Master Transportation',
    title: 'Metro first. Solve the last mile second.',
    lead: 'A straight line on the map is not the travel time. The connection matters more than the distance.',
    imageBase: '/images/first-visit/guide-transport',
    imageAlt: 'A metro train passing through a residential building at Liziba Station',
    credit: 'David290',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:%E6%9D%8E%E5%AD%90%E5%9D%9D%E7%AB%99%E8%BD%BB%E8%BD%A8%E7%A9%BF%E6%A5%BC_0023.png',
    reverse: true,
    tips: [
      'Use rail for cross-district trips and avoid road traffic.',
      'Check the transfer station and exit before you leave. Do not rely on the attraction name alone.',
      'For night plans, confirm the last train before deciding how long to stay.',
      'Use a licensed ride-hailing platform and choose a legal pickup point.',
      'Do not walk a long distance without checking the climb.',
      'Prepare your transit QR code or card before you reach the gate.',
    ],
    phrases: [
      { english: 'Exit 1', chinese: '1号出口' },
      { english: 'Please meet me at the legal pickup point.', chinese: '请到正规上车点接我。' },
    ],
    actionLabel: 'Before you go',
    actionText: 'Confirm the route back from dinner and the night view before you leave.',
    deepDives: [
      { label: 'Read the metro and Didi guide', href: '/practical/metro-didi-guide/' },
      { label: 'Plan airport transport', href: '/practical/chongqing-airport-to-city/' },
    ],
  },
  {
    id: 'food',
    kicker: 'Guide 03 / Eat Like a Local',
    title: 'Choose your spice level before you chase “authentic.”',
    lead: 'Comfort matters more than proving you can handle heat.',
    imageBase: '/images/first-visit/guide-food',
    imageAlt: 'A divided Chongqing hotpot on a table',
    credit: 'N509FZ',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:3x3_hot_pot_in_Chongqing_(20180217161707).jpg',
    tips: [
      'For your first hotpot, choose mild or a divided pot.',
      'Chongqing hotpot is not only spicy. It also has a strong numbing pepper flavor.',
      'Small noodles, hot and sour noodles, and wontons are easier first steps.',
      'Choose a clean restaurant and ignore street touts.',
      'Check menu prices and portion units before ordering.',
      'Tell staff about allergies or dietary restrictions before ordering.',
    ],
    phrases: [
      { english: 'Mild spice, please.', chinese: '微辣，谢谢。' },
      { english: 'No Sichuan peppercorn.', chinese: '不要花椒。' },
      { english: 'No cilantro.', chinese: '不要香菜。' },
    ],
    actionLabel: 'Before you sit down',
    actionText: 'Save your spice and allergy request before you reach the table.',
    deepDives: [
      { label: 'Understand hotpot spice levels', href: '/food/hotpot-spice-levels/' },
      { label: 'Order hotpot with confidence', href: '/food/chongqing-hotpot-ordering/' },
    ],
  },
  {
    id: 'itinerary',
    kicker: 'Guide 04 / Plan Your Experience',
    title: 'Leave room between the stops.',
    lead: 'A good day in Chongqing needs buffer, not a longer checklist.',
    imageBase: '/images/first-visit/guide-itinerary',
    imageAlt: 'The Yangtze River Cableway crossing the river in Chongqing',
    credit: 'rheins',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:%E9%87%8D%E5%BA%86%E9%95%BF%E6%B1%9F%E7%B4%A2%E9%81%93_-_Chongqing_Yangtze_River_Cableway_-_2015.04_-_panoramio.jpg',
    reverse: true,
    tips: [
      'Plan 3 to 4 main stops a day, not a full schedule.',
      'Check reservations for museums and popular attractions.',
      'Night lights are not the same as opening hours or transport.',
      'Check queues and operating notices before heading to the Yangtze River Cableway.',
      'Plan your return before you decide how long to stay at night.',
      'Adjust the day when weather, traffic, or queues change.',
    ],
    phrases: [
      { english: 'How long is the queue?', chinese: '现在要排多久？' },
      { english: 'Is this open today?', chinese: '今天开放吗？' },
    ],
    actionLabel: 'For each day',
    actionText: 'Lock two must-do stops. Keep the rest optional.',
    deepDives: [
      { label: 'Use the three-day itinerary', href: '/itineraries/chongqing-3-day-itinerary/' },
      { label: 'Plan your first 24 hours', href: '/guides/first-24-hours-in-chongqing/' },
    ],
  },
];

export const firstVisitFieldNotes: FirstVisitFieldNote[] = [
  {
    label: 'Weather & packing',
    title: 'Weather and footwear matter more than the photo plan.',
    imageBase: '/images/first-visit/weather-fog',
    imageAlt: 'Chongqing skyline in fog',
    imageCredit: 'yeung ming',
    bullets: [
      'Check rain, heat, and visibility before leaving.',
      'Carry water, rain protection, sunscreen, and a power bank.',
      'Wear shoes with grip. Wet stone steps are common.',
    ],
    linkLabel: 'Read the weather and packing guide',
    href: '/guides/best-time-to-visit-chongqing/',
  },
  {
    label: 'Stay & spend',
    title: 'Stay on a useful line. Ask the price first.',
    imageBase: '/images/first-visit/stay-jiefangbei',
    imageAlt: 'Jiefangbei commercial district in Chongqing',
    imageCredit: 'HoweyYuan',
    bullets: [
      'Choose a hotel near a useful metro station and exit.',
      'Confirm cancellation terms before booking a holiday stay.',
      'Ask for the price before buying a service or joining a tour.',
    ],
    linkLabel: 'Compare where to stay',
    href: '/guides/where-to-stay-chongqing/',
  },
  {
    label: 'Safety & night travel',
    title: 'After the night view, confirm the way back.',
    imageBase: '/images/first-visit/night-hongyadong',
    imageAlt: 'Hongyadong illuminated at night',
    imageCredit: 'Yumeto',
    bullets: [
      'Avoid poorly lit stairs and isolated paths after dark.',
      'Keep your phone and bag secure in crowded areas.',
      'Save your hotel address in Chinese and check the route back.',
    ],
    linkLabel: 'Read the Hongyadong crowd guide',
    href: '/attractions/hongyadong-night-crowds/',
  },
];

export const firstVisitChecklist: FirstVisitChecklistItem[] = [
  {
    id: 'documents',
    title: 'Documents and booking confirmation',
    detail: 'Keep the confirmation available offline.',
  },
  {
    id: 'hotel-address',
    title: 'Hotel address and nearest exit',
    detail: 'Save the Chinese address and the metro exit.',
    localText: '酒店地址和最近出口',
  },
  {
    id: 'weather',
    title: 'Weather and rain',
    detail: 'Check visibility before planning a high viewpoint.',
  },
  {
    id: 'shoes',
    title: 'Comfortable shoes with grip',
    detail: 'Stone steps get slippery in the rain.',
  },
  {
    id: 'water-rain',
    title: 'Water and rain protection',
    detail: 'Carry both if the forecast is uncertain.',
  },
  {
    id: 'power',
    title: 'Power bank and charging cable',
    detail: 'Navigation and payment both depend on your phone.',
  },
  {
    id: 'transit',
    title: 'Transit code and payment method',
    detail: 'Set up the app before you reach the gate.',
    localText: '乘车码和支付方式',
  },
  {
    id: 'return-route',
    title: 'Emergency contact and return route',
    detail: 'Save a screenshot in case the signal drops.',
  },
];

export const firstVisitRoutes: FirstVisitRoute[] = [
  {
    id: 'classic',
    label: 'Classic first visit',
    title: 'Classic first visit',
    note: 'Afternoon into night. Adjust with live directions.',
    panelNote: 'Put queued stops earlier. Keep the night view last and leave time for the return.',
    href: '/itineraries/chongqing-1-day-itinerary/',
    hrefLabel: 'Open the one-day itinerary',
    nodes: [
      { label: 'Liziba', level: 'Hillside', chinese: '李子坝' },
      { label: 'Eling Second Factory', level: 'Upper level', chinese: '鹅岭二厂' },
      { label: 'Jiefangbei', level: 'Mid-level', chinese: '解放碑' },
      { label: 'Hongyadong', level: 'Riverside', chinese: '洪崖洞', accent: true },
    ],
  },
  {
    id: 'rain',
    label: 'Rainy-day option',
    title: 'Rainy-day option',
    note: 'Fewer stairs. More metro and indoor space.',
    panelNote: 'Replace exposed stairs with metro and indoor stops. Keep the day easier to change.',
    href: '/guides/rainy-day-things-to-do-chongqing/',
    hrefLabel: 'Open the rainy-day guide',
    nodes: [
      { label: 'Museum or gallery', level: 'Indoor first', chinese: '展馆' },
      { label: 'Jiefangbei', level: 'Metro access', chinese: '解放碑' },
      { label: 'Restaurant', level: 'Riverside', chinese: '餐馆' },
      { label: 'Hotel', level: 'Your base', chinese: '酒店', accent: true },
    ],
  },
];

export const firstVisitImageCredits = [
  'Hongyadong cover and night view: Lianguanlun and Yumeto, Wikimedia Commons, CC BY 4.0 and CC BY-SA 4.0.',
  'Chongqing skyline: Junyi Lou, Wikimedia Commons, CC BY-SA 4.0.',
  'Liziba Station: David290, Wikimedia Commons, CC BY-SA 4.0.',
  'Chongqing hotpot: N509FZ, Wikimedia Commons, CC BY-SA 4.0.',
  'Yangtze River Cableway: rheins, Wikimedia Commons, CC BY 3.0.',
  'Foggy skyline: yeung ming, Wikimedia Commons, CC BY 2.0.',
  'Jiefangbei and Shancheng Alley: HoweyYuan, Wikimedia Commons, CC BY-SA 4.0.',
];
