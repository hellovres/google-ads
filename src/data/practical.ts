export interface PracticalPrepCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  imageBase: string;
  image: string;
  alt: string;
  articleId: string;
}

export interface PracticalScenarioLink {
  label: string;
  articleId?: string;
  href?: string;
}

export interface PracticalScenario {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  imageBase: string;
  image: string;
  alt: string;
  layout: 'wide' | 'split' | 'split-reverse';
  links: PracticalScenarioLink[];
}

export interface PracticalQuickHelp {
  question: string;
  detail: string;
  articleId: string;
  cta: string;
}

export interface PracticalHelpfulGuide {
  label: string;
  title: string;
  description: string;
  href: string;
  imageBase: string;
  image: string;
  alt: string;
}

export const practicalPrepCards: PracticalPrepCard[] = [
  {
    id: 'entry',
    eyebrow: 'Entry & visa',
    title: 'Know the rules before you book',
    description:
      'Check your eligibility, onward ticket, arrival port and the documents you will need at immigration.',
    imageBase: '/images/practical/airport-arrivals',
    image: '/images/practical/airport-arrivals-960.jpg',
    alt: 'Domestic arrivals hall at Chongqing Jiangbei International Airport',
    articleId: '240-hour-visa-free-transit',
  },
  {
    id: 'connect',
    eyebrow: 'Internet & payments',
    title: 'Arrive connected and ready to pay',
    description:
      'Set up mobile data, Alipay or WeChat Pay and the essential travel apps before your first QR code.',
    imageBase: '/images/practical/alipay-scanner',
    image: '/images/practical/alipay-scanner-960.jpg',
    alt: 'Alipay QR scanner at a railway station ticket gate in China',
    articleId: 'china-travel-foreigner-hub',
  },
];

export const practicalScenarios: PracticalScenario[] = [
  {
    id: 'before-arrive',
    number: '01',
    category: 'Before you arrive',
    title: 'Get ready before you fly.',
    description:
      'Entry rules, mobile internet and essential apps. Prepare the pieces that are harder to fix after landing.',
    imageBase: '/images/practical/city-roads',
    image: '/images/practical/city-roads-960.jpg',
    alt: 'Aerial view of Chongqing roads, bridges, monorail tracks and the river',
    layout: 'wide',
    links: [
      { label: 'Visa-free entry', articleId: '240-hour-visa-free-transit' },
      { label: 'eSIM & internet', articleId: 'esim-connectivity' },
      { label: 'Travel starter kit', articleId: 'china-travel-foreigner-hub' },
    ],
  },
  {
    id: 'getting-around',
    number: '02',
    category: 'Getting around',
    title: 'Move through the hills.',
    description:
      'Find the right airport transfer, metro exit and map before you set off with luggage.',
    imageBase: '/images/first-visit/guide-transport',
    image: '/images/first-visit/guide-transport-960.jpg',
    alt: 'Liziba monorail passing through an apartment building in Chongqing',
    layout: 'split',
    links: [
      { label: 'Airport transfer', articleId: 'chongqing-airport-to-city' },
      { label: 'Metro, taxi & Didi', articleId: 'metro-didi-guide' },
      { label: 'Maps in China', articleId: 'maps-in-china' },
    ],
  },
  {
    id: 'paying-booking',
    number: '03',
    category: 'Paying & booking',
    title: 'Pay and book with confidence.',
    description:
      'Understand mobile wallets, attraction reservations and the passport details hotels need at check-in.',
    imageBase: '/images/practical/payment-checkout',
    image: '/images/practical/payment-checkout-960.jpg',
    alt: 'A shopper scanning a mobile payment QR code at a retail checkout',
    layout: 'split-reverse',
    links: [
      { label: 'Alipay & WeChat Pay', articleId: 'alipay-wechat-pay-foreigners' },
      { label: 'Attraction tickets', articleId: 'ticket-booking-wechat-mini-programs' },
      { label: 'Hotels & passports', articleId: 'hotels-foreign-passport' },
    ],
  },
  {
    id: 'communication',
    number: '04',
    category: 'Communication',
    title: 'Ask, explain and get help.',
    description:
      'Keep useful Mandarin close, plan accessible routes and know where to turn when a booking or journey goes wrong.',
    imageBase: '/images/practical/chongqing-west-sign',
    image: '/images/practical/chongqing-west-sign-960.jpg',
    alt: 'Bilingual metro and railway wayfinding signs at Chongqing West',
    layout: 'wide',
    links: [
      { label: 'Travel phrases', articleId: 'sichuanese-phrases' },
      { label: 'Emergency help', href: '/guides/essential-travel-tips-safety/' },
      { label: 'Accessibility', href: '/guides/accessible-chongqing/' },
    ],
  },
];

export const practicalQuickHelp: PracticalQuickHelp[] = [
  {
    question: 'How do I pay in Chongqing?',
    detail: 'Set up a wallet, link a card and learn the QR fallback.',
    articleId: 'alipay-wechat-pay-foreigners',
    cta: 'Open payment help',
  },
  {
    question: 'How do I get to my hotel?',
    detail: 'Compare metro, airport express, taxi and Didi.',
    articleId: 'chongqing-airport-to-city',
    cta: 'Plan the transfer',
  },
  {
    question: 'How do I book attraction tickets?',
    detail: 'Use official mini programs and handle passport entry.',
    articleId: 'ticket-booking-wechat-mini-programs',
    cta: 'Book with less friction',
  },
  {
    question: 'What if I cannot communicate?',
    detail: 'Keep the five phrases that solve most first encounters.',
    articleId: 'sichuanese-phrases',
    cta: 'Open the phrasebook',
  },
];

export const practicalHelpfulGuides: PracticalHelpfulGuide[] = [
  {
    label: 'Safety',
    title: 'Emergency numbers, hospitals and lost documents',
    description: 'Keep the practical recovery steps available when something goes wrong.',
    href: '/guides/essential-travel-tips-safety/',
    imageBase: '/images/practical/emergency-department',
    image: '/images/practical/emergency-department-960.jpg',
    alt: 'Emergency department entrance at a hospital in China',
  },
  {
    label: 'Accessibility',
    title: 'Plan around stairs, hills and metro exits',
    description: 'Choose routes and transport that leave more energy for the city.',
    href: '/guides/accessible-chongqing/',
    imageBase: '/images/practical/chongqing-hongyancun-station-escalator',
    image: '/images/practical/chongqing-hongyancun-station-escalator-960.jpg',
    alt: 'Escalator at Hongyancun station in Chongqing',
  },
  {
    label: 'Budget',
    title: 'Understand what a Chongqing trip costs',
    description: 'Compare daily spending for hotels, food, taxis and attractions.',
    href: '/guides/chongqing-travel-budget/',
    imageBase: '/images/practical/travel-budget',
    image: '/images/practical/travel-budget-960.jpg',
    alt: 'Wallet, cash and a model airplane arranged for travel budgeting',
  },
];
