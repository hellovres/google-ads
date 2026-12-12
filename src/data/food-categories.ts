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
    image: '/images/food/hotpot/chongqing-traditional-hotpot-960.webp',
    imageAlt: 'A traditional Chongqing-style hotpot',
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
    image: '/images/food/noodles/chongqing-wanza-noodles-960.webp',
    imageAlt: 'A bowl of Chongqing wanza noodles topped with peas and minced pork sauce',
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
    image: '/images/food/need/vegetarian-choice-960.webp',
    imageAlt: 'Spinach and tofu stir-fried together',
    href: '/food/vegetarian-chongqing/',
    tone: 'green',
    layout: 'wide',
  },
  {
    id: 'street-food',
    title: 'Street Food & Snacks',
    chineseName: '街头美食',
    description: 'Savoury snacks, sweet fried dough and compact bites made for grazing.',
    examples: ['Chen Mahua', 'Bayi Food Street', 'Street snacks'],
    image: '/images/food/snacks/ciqikou-chen-mahua-960.webp',
    imageAlt: 'A Chen Mahua snack shop in Ciqikou, Chongqing',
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
    image: '/images/food/culture/dessert-culture-960.webp',
    imageAlt: 'A bowl of brown-sugar bingfen, a regional Sichuan dessert',
    href: '/food/chongqing-desserts/',
    tone: 'sweet',
    layout: 'compact',
  },
];
