export type HomeQuestion = {
  label: string;
  question: string;
  description: string;
  cta: string;
  href: string;
  imageBase: string;
  imageAlt: string;
  sourceLabel: string;
  sourceUrl: string;
  credit?: string;
};

export const homeQuestions: HomeQuestion[] = [
  {
    label: '01 · Plan',
    question: 'Is Chongqing right for me?',
    description: 'Best time to visit, trip length, weather and travel budget.',
    cta: 'Explore trip planning',
    href: '/guides/#decide',
    imageBase: '/images/home-questions/plan',
    imageAlt: 'Chongqing skyline and Hongyadong illuminated at night',
    sourceLabel: 'Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chongqing_Skyline_At_Night.png',
    credit: 'Plan image: Maple Doctor, CC BY-SA 4.0',
  },
  {
    label: '02 · Stay',
    question: 'Where should I stay?',
    description: 'Best neighborhoods, hotel locations and transport access.',
    cta: 'Find your base',
    href: '/guides/where-to-stay-chongqing/',
    imageBase: '/images/home-questions/stay',
    imageAlt: 'Jiefangbei plaza and fountain in central Chongqing',
    sourceLabel: 'Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jiefangbei_CBD_31323-Chongqing_(45436205655).jpg',
    credit: 'Stay image: xiquinhosilva, CC BY 2.0',
  },
  {
    label: '03 · Arrive',
    question: 'How do I get into the city?',
    description: 'Airport transfers, metro, taxis and ride-hailing.',
    cta: 'Plan your arrival',
    href: '/practical/chongqing-airport-to-city/',
    imageBase: '/images/home-questions/arrive',
    imageAlt: 'Modern airport terminal interior in China',
    sourceLabel: 'Pixabay',
    sourceUrl: 'https://pixabay.com/photos/china-5094728/',
  },
  {
    label: '04 · Navigate',
    question: 'How do I get around?',
    description: 'Metro QR codes, map apps, exits and Chongqing’s 8D terrain.',
    cta: 'Learn to navigate',
    href: '/guides/chongqing-8d-geography/',
    imageBase: '/images/home-questions/navigate',
    imageAlt: 'Glass escalators inside a modern metro station',
    sourceLabel: 'Pixabay',
    sourceUrl: 'https://pixabay.com/photos/station-8562496/',
  },
  {
    label: '05 · Eat',
    question: 'What should I eat?',
    description: 'Local dishes, hotpot, spice levels and ordering tips.',
    cta: 'Explore local food',
    href: '/food/',
    imageBase: '/images/home-questions/eat',
    imageAlt: 'A bubbling Chinese hotpot on a table',
    sourceLabel: 'Pixabay',
    sourceUrl: 'https://pixabay.com/photos/chengdu-3874136/',
  },
  {
    label: '06 · Explore',
    question: 'What should I see and do?',
    description: 'Top attractions, hidden spots, photo locations and itineraries.',
    cta: 'Explore the city',
    href: '/itineraries/chongqing-3-day-itinerary/',
    imageBase: '/images/home-questions/explore',
    imageAlt: 'Illuminated hillside buildings at night in Chongqing',
    sourceLabel: 'Pixabay',
    sourceUrl: 'https://pixabay.com/photos/chongqing-7094943/',
  },
  {
    label: '07 · Adapt',
    question: 'What if things don’t go to plan?',
    description: 'Rainy days, family travel, accessibility and safety.',
    cta: 'Find practical solutions',
    href: '/guides/#travel-style',
    imageBase: '/images/shared/chongqing-fog-yeung-ming',
    imageAlt: 'Chongqing skyline in fog and mist',
    sourceLabel: 'Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chongqing_in_fog_20140822.jpg',
    credit: 'Fog image: yeung ming, CC BY 2.0',
  },
  {
    label: '08 · Connect',
    question: 'How do I manage without Chinese?',
    description: 'Useful phrases, translation, payments and essential apps.',
    cta: 'Travel with confidence',
    href: '/practical/alipay-wechat-pay-foreigners/',
    imageBase: '/images/home-questions/connect',
    imageAlt: 'A smartphone showing a QR payment screen',
    sourceLabel: 'Pixabay',
    sourceUrl: 'https://pixabay.com/photos/alipay-5417256/',
  },
];
