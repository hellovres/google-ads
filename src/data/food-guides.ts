export interface FoodGuide {
  title: string;
  description: string;
  href: string;
  group: string;
}

export const foodGuides: FoodGuide[] = [
  {
    title: '15 Foods to Try in Chongqing',
    description: 'The broad first-visit list, from hotpot and xiaomian to tofu and cold desserts.',
    href: '/food/15-foods-to-try-chongqing/',
    group: 'Start with the essentials',
  },
  {
    title: 'Chongqing Xiaomian',
    description: 'How to spot a good noodle shop and order a bowl that matches your heat tolerance.',
    href: '/food/best-xiaomian/',
    group: 'Start with the essentials',
  },
  {
    title: 'Food Allergies in Chongqing',
    description: 'How to explain an allergy, ask about cross-contact and prepare for a language gap.',
    href: '/food/food-allergies-chongqing/',
    group: 'Eat safely',
  },
  {
    title: 'Vegetarian Food in Chongqing',
    description: 'Meat stock, lard, shared broth and the questions that matter before ordering.',
    href: '/food/vegetarian-chongqing/',
    group: 'Eat safely',
  },
  {
    title: 'Breakfast and Night Markets',
    description: 'Use the city’s two best food hours without turning either one into a rush.',
    href: '/food/breakfast-night-markets/',
    group: 'Plan the meal',
  },
  {
    title: 'Street Food Map',
    description: 'Where to graze after dark and how to choose a busy, high-turnover stall.',
    href: '/food/street-food-map/',
    group: 'Find the place',
  },
  {
    title: 'Understand Hotpot Spice Levels',
    description: 'What mild, medium and hot may mean when the kitchen is mixing its own broth.',
    href: '/food/hotpot-spice-levels/',
    group: 'Order with confidence',
  },
  {
    title: 'How to Order Hotpot',
    description: 'Build a balanced first order and know what belongs on the table before the pot boils.',
    href: '/food/chongqing-hotpot-ordering/',
    group: 'Order with confidence',
  },
];
