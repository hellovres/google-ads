export interface GuideImage {
  src: string;
  srcset: string;
  alt: string;
}

export interface GuideLinkItem {
  articleId?: string;
  href?: string;
  label: string;
  description?: string;
}

export const guidesQuickQuestions = [
  {
    question: 'Is Chongqing worth visiting?',
    articleId: 'is-chongqing-worth-visiting',
  },
  {
    question: 'How many days do I need?',
    articleId: 'how-many-days-in-chongqing',
  },
  {
    question: 'Where should I stay?',
    articleId: 'where-to-stay-chongqing',
  },
  {
    question: 'How should I plan my route?',
    href: '/itineraries/chongqing-3-day-itinerary/',
  },
];

export const travelJourneyStages = [
  {
    number: '01',
    label: 'Before you decide',
    title: 'Is Chongqing right for your trip?',
    description: 'Start with trip length, season and the kind of city experience you want.',
    href: '#decide',
  },
  {
    number: '02',
    label: 'Before you book',
    title: 'Choose your base and budget.',
    description: 'Pick a useful neighborhood and keep the first and last nights simple.',
    href: '#stay-arrive',
  },
  {
    number: '03',
    label: 'Before you fly',
    title: 'Get ready for China.',
    description: 'Prepare entry, payments, mobile internet, maps and essential bookings.',
    href: '#prepare',
  },
  {
    number: '04',
    label: 'When you arrive',
    title: 'Make the first day easy.',
    description: 'Plan the airport transfer, hotel check-in, transit setup and first meal.',
    href: '#stay-arrive',
  },
  {
    number: '05',
    label: 'While you explore',
    title: 'Choose how you will see the city.',
    description: 'Match neighborhoods, food, weather and daily pace to your travel style.',
    href: '#travel-style',
  },
  {
    number: '06',
    label: 'Before you leave',
    title: 'Finish the trip smoothly.',
    description: 'Confirm the station or airport transfer and leave time for the final packing.',
    href: '#prepare',
  },
];

export const decisionCards = [
  {
    articleId: 'is-chongqing-worth-visiting',
    tag: 'Big decision',
    question: 'Is Chongqing worth visiting?',
    answer: 'Understand what makes the city different and whether its terrain fits your trip.',
    image: {
      src: '/images/places/routes/classic-city-walk-960.webp',
      srcset: '/images/places/routes/classic-city-walk-480.webp 480w, /images/places/routes/classic-city-walk-960.webp 960w, /images/places/routes/classic-city-walk-full.webp 1440w',
      alt: 'Classic central Chongqing city views above the river',
    },
  },
  {
    articleId: 'how-many-days-in-chongqing',
    tag: 'Trip length',
    question: 'How many days do you need?',
    answer: 'Choose one, two, three or five days based on the city and the day trips you want.',
    image: {
      src: '/images/places/routes/vertical-city-960.webp',
      srcset: '/images/places/routes/vertical-city-480.webp 480w, /images/places/routes/vertical-city-960.webp 960w, /images/places/routes/vertical-city-full.webp 1440w',
      alt: 'Liziba monorail passing through a residential building in Chongqing',
    },
  },
  {
    articleId: 'best-time-to-visit-chongqing',
    tag: 'Season & weather',
    question: 'When should you go?',
    answer: 'Compare heat, rain, fog, crowds and the walking conditions in each season.',
    image: {
      src: '/images/shared/chongqing-fog-yeung-ming-960.webp',
      srcset: '/images/shared/chongqing-fog-yeung-ming-480.webp 480w, /images/shared/chongqing-fog-yeung-ming-960.webp 960w, /images/shared/chongqing-fog-yeung-ming-1600.webp 1600w',
      alt: 'The Chongqing skyline layered in fog and mist',
    },
  },
  {
    articleId: 'chongqing-vs-chengdu',
    tag: 'City choice',
    question: 'Chongqing or Chengdu?',
    answer: 'Choose the city that matches your pace, food interests and tolerance for hills.',
    image: {
      src: '/images/places/routes/old-chongqing-960.webp',
      srcset: '/images/places/routes/old-chongqing-480.webp 480w, /images/places/routes/old-chongqing-960.webp 960w, /images/places/routes/old-chongqing-full.webp 1440w',
      alt: 'Traditional old-street architecture in Chongqing',
    },
  },
];

export const understandTopics: GuideLinkItem[] = [
  {
    articleId: 'chongqing-8d-geography',
    label: 'The 8D city',
    description: 'Why straight-line distance, floor levels and map pins behave differently here.',
  },
  {
    articleId: 'chongqing-neighborhoods',
    label: 'Choose your neighborhood',
    description: 'Compare the center, riverside areas and districts before choosing a base.',
  },
  {
    articleId: 'metro-didi-guide',
    label: 'Find your way',
    description: 'Use metro exits, lifts, Didi and the right street entrance for the route.',
  },
];

export const understandCases: GuideLinkItem[] = [
  {
    articleId: 'kuixinglou-22-story-drop',
    label: 'Kuixinglou case study',
    description: 'One walkway, two street levels and a 22-floor drop.',
  },
  {
    articleId: 'shibati-mountain-trails',
    label: 'Shibati case study',
    description: 'How stairs, slopes and old lanes change the walking plan.',
  },
];

export const stayCards = [
  {
    tag: 'Choose your base',
    title: 'Where should you stay?',
    description: 'Choose Jiefangbei for a first trip, or a riverside area when the view matters more.',
    articleId: 'where-to-stay-chongqing',
    cta: 'Compare neighborhoods',
    image: {
      src: '/images/articles/stay/jiefangbei-960.webp',
      srcset: '/images/articles/stay/jiefangbei-480.webp 480w, /images/articles/stay/jiefangbei-960.webp 960w',
      alt: 'Jiefangbei plaza and the central Chongqing skyline',
    },
  },
  {
    tag: 'Arrival day',
    title: 'Your first 24 hours',
    description: 'Get from the airport, check in, activate transport and find the first easy meal.',
    articleId: 'first-24-hours-in-chongqing',
    cta: 'Plan your arrival',
    image: {
      src: '/images/first-visit/guide-transport-960.webp',
      srcset: '/images/first-visit/guide-transport-480.webp 480w, /images/first-visit/guide-transport-960.webp 960w, /images/first-visit/guide-transport-1600.webp 1600w',
      alt: 'A metro train passing through a residential building at Liziba',
    },
  },
];

export const staySecondaryLinks: GuideLinkItem[] = [
  {
    articleId: 'chongqing-travel-budget',
    label: 'Set a realistic budget',
  },
  {
    articleId: 'chongqing-airport-to-city',
    label: 'Plan the airport transfer',
  },
  {
    articleId: 'metro-didi-guide',
    label: 'Use the metro and Didi',
  },
  {
    articleId: 'alipay-wechat-pay-foreigners',
    label: 'Set up mobile payments',
  },
];

export const foodCards = [
  {
    articleId: 'chongqing-hotpot-ordering',
    tag: 'Hotpot',
    title: 'Order without panic.',
    description: 'Choose the broth, build the dip and start with a manageable first order.',
    image: {
      src: '/images/articles/food/hotpot-960.webp',
      srcset: '/images/articles/food/hotpot-480.webp 480w, /images/articles/food/hotpot-960.webp 960w',
      alt: 'A bubbling divided Chongqing hotpot',
    },
  },
  {
    articleId: 'best-xiaomian',
    tag: 'Xiaomian',
    title: 'Find a great local bowl.',
    description: 'Understand the noodles, the toppings and the first-minute signs of a good shop.',
    image: {
      src: '/images/articles/food/xiaomian-960.webp',
      srcset: '/images/articles/food/xiaomian-480.webp 480w, /images/articles/food/xiaomian-960.webp 960w',
      alt: 'A bowl of Chongqing xiaomian with pork and peas',
    },
  },
  {
    articleId: 'breakfast-night-markets',
    tag: 'Breakfast & night',
    title: 'Eat at the two best hours.',
    description: 'Plan breakfast and an evening snack route instead of treating food as one meal.',
    image: {
      src: '/images/articles/food/suanlafen-960.webp',
      srcset: '/images/articles/food/suanlafen-480.webp 480w, /images/articles/food/suanlafen-960.webp 960w',
      alt: 'A bowl of hot and sour sweet potato noodles',
    },
  },
  {
    articleId: 'vegetarian-chongqing',
    tag: 'Beyond hotpot',
    title: 'Find milder and meat-free choices.',
    description: 'Order vegetarian food, avoid hidden stock and build a meal that suits your spice level.',
    image: {
      src: '/images/articles/food/bingfen-960.webp',
      srcset: '/images/articles/food/bingfen-480.webp 480w, /images/articles/food/bingfen-960.webp 960w',
      alt: 'A bowl of brown-sugar bingfen dessert',
    },
  },
];

export const travelStyleCards = [
  {
    articleId: 'chongqing-solo-travel',
    tag: 'Solo travel',
    title: 'Move confidently on your own.',
    description: 'Choose a useful hotel base, plan evening returns and make eating alone easy.',
    image: {
      src: '/images/home-questions/explore-960.webp',
      srcset: '/images/home-questions/explore-480.webp 480w, /images/home-questions/explore-960.webp 960w',
      alt: 'Illuminated hillside buildings at night in Chongqing',
    },
  },
  {
    articleId: 'chongqing-with-kids',
    tag: 'Family travel',
    title: 'Keep routes shorter and simpler.',
    description: 'Use lifts, rest breaks and meals that work before the children are tired.',
    image: {
      src: '/images/experiences/family/chongqing-garden-expo-park-960.webp',
      srcset: '/images/experiences/family/chongqing-garden-expo-park-480.webp 480w, /images/experiences/family/chongqing-garden-expo-park-960.webp 960w, /images/experiences/family/chongqing-garden-expo-park-1600.webp 1600w',
      alt: 'Entrance gate of Chongqing Garden Expo Park',
    },
  },
  {
    articleId: 'rainy-day-things-to-do-chongqing',
    tag: 'Rainy days',
    title: 'Keep a flexible plan for wet weather.',
    description: 'Swap exposed viewpoints for museums, malls, food stops and shorter transfers.',
    image: {
      src: '/images/shared/chongqing-fog-yeung-ming-960.webp',
      srcset: '/images/shared/chongqing-fog-yeung-ming-480.webp 480w, /images/shared/chongqing-fog-yeung-ming-960.webp 960w, /images/shared/chongqing-fog-yeung-ming-1600.webp 1600w',
      alt: 'A misty Chongqing skyline in wet weather',
    },
  },
  {
    articleId: 'accessible-chongqing',
    tag: 'Accessible travel',
    title: 'Plan around stairs and slopes.',
    description: 'Compare lifts, entrances and lower-effort routes before committing to a full day.',
    image: {
      src: '/images/practical/accessible-elevator-960.webp',
      srcset: '/images/practical/accessible-elevator-480.webp 480w, /images/practical/accessible-elevator-960.webp 960w, /images/practical/accessible-elevator-1600.webp 1600w',
      alt: 'A barrier-free elevator entrance at a subway station in China',
    },
  },
];

export const preparationItems = [
  {
    icon: 'passport',
    label: 'Visa and entry',
    description: 'Check eligibility, documents and the current entry rule.',
    articleId: '240-hour-visa-free-transit',
  },
  {
    icon: 'signal',
    label: 'Mobile internet and eSIM',
    description: 'Set up data before arrival and save an offline backup.',
    articleId: 'esim-connectivity',
  },
  {
    icon: 'wallet',
    label: 'Alipay and WeChat Pay',
    description: 'Verify a card, test a small payment and keep a cash fallback.',
    articleId: 'alipay-wechat-pay-foreigners',
  },
  {
    icon: 'ticket',
    label: 'Tickets and reservations',
    description: 'Check passport booking rules for museums, transport and major sights.',
    articleId: 'ticket-booking-wechat-mini-programs',
  },
  {
    icon: 'train',
    label: 'Airport and departures',
    description: 'Plan the final city-to-station or airport transfer with buffer.',
    articleId: 'leaving-chongqing',
  },
];

export const routeCards = [
  {
    articleId: 'chongqing-1-day-itinerary',
    days: '1 Day',
    fit: 'Short stay',
    title: 'The highlights',
    description: 'A compact central-city route for a layover or a single free day.',
    notes: ['Liziba', 'Jiefangbei', 'Cableway', 'Hongyadong'],
    image: {
      src: '/images/places/routes/vertical-city-960.webp',
      srcset: '/images/places/routes/vertical-city-480.webp 480w, /images/places/routes/vertical-city-960.webp 960w, /images/places/routes/vertical-city-full.webp 1440w',
      alt: 'A train passing through the Liziba building in Chongqing',
    },
  },
  {
    articleId: 'chongqing-2-day-itinerary',
    days: '2 Days',
    fit: 'Weekend trip',
    title: 'The classic Chongqing',
    description: 'City landmarks, night views and a slower day across the Yangtze.',
    notes: ['City icons', 'River crossing', 'Night view', 'Local food'],
    image: {
      src: '/images/places/routes/across-yangtze-960.webp',
      srcset: '/images/places/routes/across-yangtze-480.webp 480w, /images/places/routes/across-yangtze-960.webp 960w, /images/places/routes/across-yangtze-full.webp 1440w',
      alt: 'A Yangtze River cableway cabin crossing the river in Chongqing',
    },
  },
  {
    articleId: 'chongqing-3-day-itinerary',
    days: '3 Days',
    fit: 'First visit',
    title: 'Explore more',
    description: 'Add old streets, viewpoints, museums and a flexible third-day direction.',
    notes: ['Neighborhoods', 'Museums', 'Old streets', 'Flexible day'],
    image: {
      src: '/images/places/routes/classic-city-walk-960.webp',
      srcset: '/images/places/routes/classic-city-walk-480.webp 480w, /images/places/routes/classic-city-walk-960.webp 960w, /images/places/routes/classic-city-walk-full.webp 1440w',
      alt: 'A classic walking view across central Chongqing',
    },
  },
  {
    articleId: 'chongqing-5-day-itinerary',
    days: '5 Days',
    fit: 'Extended trip',
    title: 'City and beyond',
    description: 'Slow down in the city and add one regional nature or heritage day trip.',
    notes: ['Daily buffer', 'Day trip', 'Food time', 'Slower pace'],
    image: {
      src: '/images/places/beyond/wulong-960.webp',
      srcset: '/images/places/beyond/wulong-480.webp 480w, /images/places/beyond/wulong-960.webp 960w, /images/places/beyond/wulong-full.webp 1440w',
      alt: 'A dramatic limestone arch in the Wulong landscape',
    },
  },
];

export const travelTools = [
  {
    icon: 'checklist',
    label: 'Travel checklist',
    title: 'Check what to prepare.',
    description: 'Run through the 15-minute first-visit setup before departure.',
    href: '/first-visit/#checklist',
  },
  {
    icon: 'route',
    label: 'Route planner',
    title: 'Compare route options.',
    description: 'Switch between the classic and rainy-day city order.',
    href: '/first-visit/#routes',
  },
  {
    icon: 'map',
    label: 'Explore the map',
    title: 'Find landmarks and areas.',
    description: 'Use the interactive map to connect the main places.',
    href: '/places/',
  },
  {
    icon: 'phrase',
    label: 'Mandarin phrasebook',
    title: 'Keep useful phrases close.',
    description: 'Copy the Chinese you need for transport, food and help.',
    href: '/practical/sichuanese-phrases/',
  },
];
