export type SeasonDecision = {
  id: string;
  name: string;
  months: string;
  image: string;
  alt: string;
  temperature: string;
  conditions: string;
  crowds: string;
  bestFor: string;
  clothing: string;
  activities: string;
  note: string;
  href: string;
};

export const seasons: SeasonDecision[] = [
  {
    id: 'spring',
    name: 'Spring',
    months: 'Mar–May',
    image: '/images/home-questions/book-when-960.jpg',
    alt: 'A Chongqing monorail passing through spring blossoms above the river',
    temperature: '15–25°C',
    conditions: 'Green hills, rain and haze',
    crowds: 'Moderate',
    bestFor: 'Walking and blossoms',
    clothing: 'Light layers and a compact rain shell',
    activities: 'City walks, park viewpoints and blossom viewing',
    note: 'The easiest balance of temperature and greenery, with a rain layer always worth carrying.',
    href: '#spring-march-to-may',
  },
  {
    id: 'summer',
    name: 'Summer',
    months: 'Jun–Aug',
    image: '/images/home-questions/explore-960.jpg',
    alt: 'Hongyadong glowing above the river during a warm night in Chongqing',
    temperature: '28–38°C',
    conditions: 'Hot, humid and stormy',
    crowds: 'High in holiday windows',
    bestFor: 'Early mornings and late nights',
    clothing: 'Breathable clothes, sun protection and a spare shirt',
    activities: 'Early sightseeing, indoor breaks and night views',
    note: 'Plan indoor breaks at midday and avoid stair-heavy routes during the hottest hours.',
    href: '#summer-june-to-august',
  },
  {
    id: 'autumn',
    name: 'Autumn',
    months: 'Sep–Nov',
    image: '/images/home-questions/book-stay-960.jpg',
    alt: 'A wide, clear view of the Chongqing skyline and river',
    temperature: '15–27°C',
    conditions: 'Clearer air and comfortable walking',
    crowds: 'Heavy around National Day',
    bestFor: 'First trips and photography',
    clothing: 'Light layers and comfortable walking shoes',
    activities: 'Photography, long walks and day trips',
    note: 'The strongest overall season for a first visit, especially late September through November.',
    href: '#autumn-september-to-november',
  },
  {
    id: 'winter',
    name: 'Winter',
    months: 'Dec–Feb',
    image: '/images/shared/chongqing-fog-yeung-ming-960.jpg',
    alt: 'Chongqing skyline fading into winter fog',
    temperature: '5–14°C',
    conditions: 'Cool, grey and sometimes foggy',
    crowds: 'Lower outside Spring Festival',
    bestFor: 'Food trips and quiet hotels',
    clothing: 'Warm layers and rain-resistant shoes',
    activities: 'Hotpot, museums and quieter city routes',
    note: 'Fewer crowds and excellent hotpot weather, but keep skyline plans flexible when fog sets in.',
    href: '#winter-december-to-february',
  },
];

export type StayArea = {
  id: string;
  name: string;
  zh: string;
  position: { x: number; y: number };
  image: string;
  alt: string;
  credit: string;
  creditUrl: string;
  verdict: string;
  bestFor: string;
  character: string;
  transitRating: string;
  whoFor: string;
  skipIf: string;
  bookingTip: string;
  strengths: string;
  tradeoff: string;
  transport: string;
  href: string;
};

export const stayAreas: StayArea[] = [
  {
    id: 'jiefangbei',
    name: 'Jiefangbei',
    zh: '解放碑',
    position: { x: 55, y: 54 },
    image: '/images/articles/stay/jiefangbei-960.jpg',
    alt: 'Pedestrians walking through the Jiefangbei pedestrian district beneath Chongqing towers',
    credit: 'HoweyYuan / Wikimedia Commons, CC BY-SA 4.0',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Jiefangbei_CBD_20240721.jpg',
    verdict: 'The easiest first base',
    bestFor: 'First trips and short stays',
    character: 'International chains, business hotels and serviced apartments above the pedestrian core',
    transitRating: 'Best overall',
    whoFor: 'First-time visitors, short trips and anyone who wants dinner, metro and the river within a short walk',
    skipIf: 'You need quiet nights or a guaranteed river view; the busiest blocks stay loud late',
    bookingTip: 'Confirm the room is set back from the main road.',
    strengths: 'Central hotels, Hongyadong, the cableway and multiple metro lines',
    tradeoff: 'Higher prices, traffic and noise around the busiest streets',
    transport: 'Lines 1 and 2 are close, with easy access to the central sights',
    href: '#jiefangbei',
  },
  {
    id: 'nanan',
    name: 'Nan’an / Nanbin',
    zh: '南岸 / 南滨路',
    position: { x: 43, y: 73 },
    image: '/images/articles/stay/nanbin-960.jpg',
    alt: 'High-rise hotels and the riverside road along Nanbin Road in Nan’an',
    credit: '重庆轨交18 / Wikimedia Commons, CC BY-SA 4.0',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:%E5%8D%97%E6%BB%A8%E8%B7%AF.jpg',
    verdict: 'Choose the view over convenience',
    bestFor: 'Views and slower trips',
    character: 'River-view rooms, boutique stays and quieter residential streets along the south bank',
    transitRating: 'Taxi-first',
    whoFor: 'Couples, photographers and slower trips where the skyline view is part of the stay',
    skipIf: 'You want to step out of the hotel into the main sights or rely on the metro for every trip',
    bookingTip: 'Confirm the view direction and plan on taxis after dark.',
    strengths: 'River-view hotels, skyline panoramas and a quieter evening atmosphere',
    tradeoff: 'More cross-river trips and fewer useful metro options by the waterfront',
    transport: 'Didi and taxis are often the practical choice for hillside hotels and late dinners',
    href: '#nanan',
  },
  {
    id: 'guanyinqiao',
    name: 'Guanyinqiao',
    zh: '观音桥',
    position: { x: 36, y: 34 },
    image: '/images/articles/stay/guanyinqiao-960.jpg',
    alt: 'The Paradise Walk mall entrance in Guanyinqiao at night',
    credit: 'ZFGTO / Wikimedia Commons, CC BY-SA 3.0',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:%E8%A7%82%E9%9F%B3%E6%A1%A5%E6%AD%A5%E8%A1%8C%E8%A1%97.jpg',
    verdict: 'Best value and airport access',
    bestFor: 'Value, food and airport access',
    character: 'Modern malls, mid-range chains and a dense late-night food scene',
    transitRating: 'Best for the airport',
    whoFor: 'Value-focused travellers, night owls and one-night layovers',
    skipIf: 'This is your only Chongqing trip and you want the classic peninsula atmosphere',
    bookingTip: 'Check the walk to Line 3 before booking.',
    strengths: 'Malls, restaurants, hotels at several price points and direct airport rail access',
    tradeoff: 'Less atmospheric for a first visit and farther from the classic riverfront sights',
    transport: 'Line 3 is direct to the airport and useful for cross-city movements',
    href: '#guanyinqiao',
  },
  {
    id: 'shapingba',
    name: 'Shapingba',
    zh: '沙坪坝',
    position: { x: 24, y: 25 },
    image: '/images/articles/stay/shapingba-960.jpg',
    alt: 'The north facade of Shapingba Railway Station in Chongqing',
    credit: 'N509FZ / Wikimedia Commons, CC BY-SA 4.0',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:North_fa%C3%A7ade_of_Shapingba_Railway_Station_(20180217105430).jpg',
    verdict: 'Put rail departures first',
    bestFor: 'Rail departures and day trips',
    character: 'University-area hotels, budget rooms and fast rail links to the west',
    transitRating: 'Rail-first',
    whoFor: 'Early train departures, day trips to Dazu or Wulong and repeat visitors',
    skipIf: 'Your itinerary is built around Hongyadong, the cableway and Jiefangbei',
    bookingTip: 'Confirm which station entrance is closest to the hotel.',
    strengths: 'Rail connections, student food and lower hotel prices',
    tradeoff: 'A longer trip to the central peninsula and fewer first-night sights nearby',
    transport: 'Line 1 and regional rail make departures straightforward',
    href: '#shapingba',
  },
];

export type TransportMode = {
  id: string;
  name: string;
  bestFor: string;
  cost: string;
  payment: string;
  strengths: string[];
  watchouts: string[];
  verdict: string;
};

export const transportModes: TransportMode[] = [
  {
    id: 'metro',
    name: 'Metro',
    bestFor: 'Predictable cross-city trips',
    cost: 'About CNY 2–10 by distance',
    payment: 'Transit QR or single ticket',
    strengths: ['Avoids road traffic', 'Useful for the airport and major sights', 'Easy to combine with short walks'],
    watchouts: ['Check the exit letter before surfacing', 'Rush hour is difficult with luggage', 'Large interchanges take extra time'],
    verdict: 'Use the metro by day when the destination is close to a station.',
  },
  {
    id: 'didi',
    name: 'Didi',
    bestFor: 'Hills, rain and late nights',
    cost: 'Usually CNY 15–60 in the central city',
    payment: 'In-app card or Alipay payment',
    strengths: ['Door-to-door for steep routes', 'Useful after metro hours', 'Easy to compare fares before booking'],
    watchouts: ['Pin a street-level gate, not the mall centre', 'Traffic can be slow around bridges', 'Pickup zones at stations can be confusing'],
    verdict: 'Use Didi for the final vertical stretch, not every short central trip.',
  },
  {
    id: 'taxi',
    name: 'Taxi',
    bestFor: 'App failures and official ranks',
    cost: 'Metered; keep small changes available',
    payment: 'Mobile payment or cash backup',
    strengths: ['Available at airports and major stations', 'No app required', 'Useful when the driver knows the named gate'],
    watchouts: ['Show the Chinese destination', 'Use official ranks', 'Avoid fixed-price offers from unofficial drivers'],
    verdict: 'Use official ranks and insist on the meter when Didi is not working.',
  },
  {
    id: 'cableway',
    name: 'Cableway',
    bestFor: 'One river-view experience',
    cost: 'Separate scenic ticket',
    payment: 'Official ticket channel',
    strengths: ['Unusual river crossing', 'Good link to Longmenhao and Nanbin Road', 'Strong view in good weather'],
    watchouts: ['Queues can consume an hour', 'Low value as daily transport', 'Check last crossing time'],
    verdict: 'Treat it as an experience, not the fastest way to cross the river.',
  },
  {
    id: 'walking',
    name: 'Walking',
    bestFor: 'Short trips inside one district',
    cost: 'Free',
    payment: 'Not applicable',
    strengths: ['Best way to read the vertical city', 'Useful between nearby food stops', 'No queue or transfer'],
    watchouts: ['Straight-line distance hides stairs', 'Heat and rain change difficulty', 'Use lifts and escalators when available'],
    verdict: 'Walk within a district, then switch to metro or Didi for the vertical connection.',
  },
];

export type FoodDish = {
  name: string;
  zh: string;
  imageBase: string;
  alt: string;
  spice: 0 | 1 | 2 | 3;
  spiceLabel: string;
  category: string;
  note: string;
};

export const foodDishes: FoodDish[] = [
  {
    name: 'Chongqing hotpot',
    zh: '重庆火锅',
    imageBase: '/images/articles/food/hotpot',
    alt: 'A bubbling red Chongqing hotpot',
    spice: 3,
    spiceLabel: 'Very spicy',
    category: 'Defining meal',
    note: 'Ask for a split pot and start with tripe, beef and vegetables.',
  },
  {
    name: 'Xiaomian',
    zh: '重庆小面',
    imageBase: '/images/articles/food/xiaomian',
    alt: 'A bowl of Chongqing xiaomian noodles with pork and peas',
    spice: 2,
    spiceLabel: 'Medium',
    category: 'Breakfast',
    note: 'The everyday Chongqing bowl: fast, cheap and easy to order mild.',
  },
  {
    name: 'Mao xue wang',
    zh: '毛血旺',
    imageBase: '/images/articles/food/maoxuewang',
    alt: 'A bowl of Mao Xue Wang in a red chili broth',
    spice: 3,
    spiceLabel: 'Very spicy',
    category: 'Adventurous',
    note: 'A rich, spicy stew with blood curd, offal and vegetables.',
  },
  {
    name: 'Suanlafen',
    zh: '酸辣粉',
    imageBase: '/images/articles/food/suanlafen',
    alt: 'A bowl of hot and sour sweet potato noodles',
    spice: 2,
    spiceLabel: 'Medium',
    category: 'Street food',
    note: 'Slippery sweet-potato noodles with vinegar, chili and peanuts.',
  },
  {
    name: 'Laziji',
    zh: '辣子鸡',
    imageBase: '/images/articles/food/laziji',
    alt: 'Chongqing spicy chicken with dried chilies',
    spice: 3,
    spiceLabel: 'Very spicy',
    category: 'Shared dish',
    note: 'Crisp chicken buried in dried chilies; order it with rice or a mild dish.',
  },
  {
    name: 'Brown-sugar bingfen',
    zh: '红糖冰粉',
    imageBase: '/images/articles/food/bingfen',
    alt: 'A bowl of brown sugar bingfen dessert',
    spice: 0,
    spiceLabel: 'Not spicy',
    category: 'Cool down',
    note: 'A cold jelly dessert that is useful after a hotpot or a long walk.',
  },
];

export const mildFoodIdeas = [
  {
    name: 'Chaoshou',
    note: 'Wontons can be served in clear broth instead of chili oil.',
  },
  {
    name: 'Douhua',
    note: 'Soft tofu with a savoury dip; ask for the sauce on the side.',
  },
  {
    name: 'Shao bai',
    note: 'Steamed pork belly with preserved vegetables, usually mild.',
  },
  {
    name: 'Lianggao',
    note: 'A cool rice-jelly dessert with brown sugar syrup.',
  },
];
