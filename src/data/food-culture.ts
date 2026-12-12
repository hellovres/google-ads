export interface FoodCulture {
  id: string;
  title: string;
  chineseName: string;
  description: string;
  image: string;
  imageAlt: string;
  guideUrl: string;
}

export const foodCulture: FoodCulture[] = [
  {
    id: 'mala',
    title: 'The Art of Mala',
    chineseName: '麻辣',
    description:
      'Mala is two sensations working together. Chili brings heat while Sichuan pepper adds a tingling numbness. The balance changes from dish to dish, so a restaurant’s mild setting still deserves a taste before you commit.',
    image: '/images/food/culture/mala-culture-960.webp',
    imageAlt: 'A plate of spicy Sichuan-style chicken with dried chilies',
    guideUrl: '/food/mala-flavors/',
  },
  {
    id: 'hotpot',
    title: 'Hotpot Is More Than a Meal',
    chineseName: '火锅',
    description:
      'A Chongqing hotpot is a shared evening built around broth, ingredients and conversation. Choose a split pot, add vegetables and tofu alongside meat, and let the table decide how quickly the meal unfolds.',
    image: '/images/food/culture/hotpot-family-960.webp',
    imageAlt: 'A shared Chongqing hotpot meal',
    guideUrl: '/food/chongqing-hotpot-culture/',
  },
  {
    id: 'xiaomian',
    title: 'The Everyday Noodle Culture',
    chineseName: '小面',
    description:
      'Xiaomian is what many Chongqing mornings look and sound like: short menus, fast cooks and bowls eaten without ceremony. The sauce, noodles and toppings are simple, which makes the first good shop easy to remember.',
    image: '/images/food/hero/xiaomian-eggs-960.webp',
    imageAlt: 'A bowl of Chongqing xiaomian served with a fried egg',
    guideUrl: '/food/chongqing-xiaomian-culture/',
  },
  {
    id: 'night-market',
    title: 'Street Food After Dark',
    chineseName: '夜市',
    description:
      'After dark, the city shifts toward grills, snack stalls and small plates shared while walking. Follow turnover and queues, keep portions small, and treat the night market as a place to sample rather than finish a full meal.',
    image: '/images/food/street-food/chongqing-street-food-stand-960.webp',
    imageAlt: 'A street food stand on a pavement in Chongqing in the evening',
    guideUrl: '/food/chongqing-street-food/',
  },
  {
    id: 'balance',
    title: 'A Balance of Flavors',
    chineseName: '清淡滋味',
    description:
      'Chongqing cooking also leaves room for steam, broth and clean textures. Douhua, clear-broth wontons, steamed eggs and plain vegetables provide a gentler counterpoint to chili oil and roasted spice.',
    image: '/images/food/culture/douhua-culture-960.webp',
    imageAlt: 'Silken tofu flower served with a savory topping',
    guideUrl: '/food/mild-food-in-chongqing/',
  },
  {
    id: 'sweets',
    title: 'Sweet Endings',
    chineseName: '甜品',
    description:
      'Cold jelly, rice cakes and sweet soups are common finishes around Sichuan and Chongqing. Bingfen cools a hot meal, tangyuan brings soft rice dough and sesame filling, and ciba adds a crisp, chewy finish.',
    image: '/images/food/culture/dessert-culture-960.webp',
    imageAlt: 'A bowl of brown-sugar bingfen, a regional Sichuan dessert',
    guideUrl: '/food/chongqing-desserts/',
  },
];
