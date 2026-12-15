export interface HomepagePlanningLink {
  index: string;
  label: string;
  title: string;
  description: string;
  href: string;
}

export const homepagePlanningLinks: HomepagePlanningLink[] = [
  {
    index: '01',
    label: 'When to visit',
    title: 'Choose your season.',
    description: 'Compare heat, rain, fog and the months when walking feels easiest.',
    href: '/guides/best-time-to-visit-chongqing/',
  },
  {
    index: '02',
    label: 'Where to stay',
    title: 'Pick the right base.',
    description: 'Jiefangbei for a first visit, or the river when the view matters most.',
    href: '/guides/where-to-stay-chongqing/',
  },
  {
    index: '03',
    label: 'Getting around',
    title: 'Move through the layers.',
    description: 'Metro exits, cableway queues, short walks and the lifts that save time.',
    href: '/practical/metro-didi-guide/',
  },
  {
    index: '04',
    label: 'What to eat',
    title: 'Order with confidence.',
    description: 'Start with hotpot and xiaomian, then add the milder side of the city.',
    href: '/food/15-foods-to-try-chongqing/',
  },
];
