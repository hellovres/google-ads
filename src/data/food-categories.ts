export interface FoodCategory {
  id: string;
  title: string;
  chineseName: string;
  description: string;
  examples: string[];
  image: string;
  imageAlt: string;
  href: string;
  tone: 'spice' | 'noodle' | 'rice' | 'green' | 'street' | 'sweet';
  layout: 'wide' | 'medium' | 'compact';
}

export const foodCategories: FoodCategory[] = [
  {
    id: 'hot-spicy',
    title: 'Hot & Spicy',
    chineseName: '麻辣特色',
    description: 'Chili-forward dishes with the tingling edge of Sichuan pepper.',
    examples: ['Hotpot', 'Laziji chicken', 'Mao xue wang'],
    image: '/images/food/hotpot/chongqing-concentric-hotpot-960.webp',
    imageAlt: 'Traditional Chongqing hotpot with a mild central broth surrounded by spicy broth',
    href: '/food/mala-flavors/',
    tone: 'spice',
    layout: 'wide',
  },
  {
    id: 'noodles-soup',
    title: 'Noodles & Soup',
    chineseName: '面食汤品',
    description: 'Fast breakfast bowls, wontons and broth that fits any hour.',
    examples: ['Xiaomian', 'Chaoshou', 'Beef noodles'],
    image: '/images/food/category/category-noodles-960.webp',
    imageAlt: 'Noodles and wontons served together in soup',
    href: '/food/chongqing-xiaomian-culture/',
    tone: 'noodle',
    layout: 'medium',
  },
  {
    id: 'rice-comfort',
    title: 'Rice & Comfort Food',
    chineseName: '日常主食',
    description: 'Familiar rice plates, steamed eggs and food that gives the palate a rest.',
    examples: ['Fried rice', 'Steamed eggs', 'Rice plates'],
    image: '/images/food/category/category-rice-960.webp',
    imageAlt: 'A plate of Chinese fried rice',
    href: '/food/mild-food-in-chongqing/#mild-table',
    tone: 'rice',
    layout: 'compact',
  },
  {
    id: 'vegetables-tofu',
    title: 'Vegetables & Tofu',
    chineseName: '豆制品蔬菜',
    description: 'Silken tofu, crisp greens and vegetable dishes that need a quick ingredient check.',
    examples: ['Douhua', 'Tofu stew', 'Leafy greens'],
    image: '/images/food/category/category-vegetables-960.webp',
    imageAlt: 'A mixed Chinese vegetable dish',
    href: '/food/vegetarian-chongqing/',
    tone: 'green',
    layout: 'wide',
  },
  {
    id: 'street-food',
    title: 'Street Food & Grills',
    chineseName: '街头美食',
    description: 'Skewers, small snacks and quick bites made for grazing after dark.',
    examples: ['Mala skewers', 'Grilled snacks', 'Night markets'],
    image: '/images/food/category/category-street-food-960.webp',
    imageAlt: 'Mala-seasoned skewers stacked at a street food stall',
    href: '/food/street-food-map/',
    tone: 'street',
    layout: 'medium',
  },
  {
    id: 'desserts-drinks',
    title: 'Desserts & Drinks',
    chineseName: '甜品饮品',
    description: 'Cooling jelly, rice cakes and sweet bowls to round out a spicy meal.',
    examples: ['Bingfen', 'Tangyuan', 'Ciba'],
    image: '/images/food/category/category-desserts-960.webp',
    imageAlt: 'Glutinous rice balls served as a sweet dessert',
    href: '/food/chongqing-desserts/',
    tone: 'sweet',
    layout: 'compact',
  },
];
