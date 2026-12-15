import type { HomepageImage } from './media';

export interface HomepageExperience {
  id: string;
  label: string;
  title: string;
  description: string;
  href: string;
  image: HomepageImage;
  featured?: boolean;
}

export const homepageExperiences: HomepageExperience[] = [
  {
    id: 'night-walk',
    label: 'After dark',
    title: 'Walk toward the lights.',
    description:
      'Start above the river, follow the bridges into blue hour and finish beneath Hongyadong.',
    href: '/attractions/hongyadong-night-crowds/',
    featured: true,
    image: {
      src: '/images/home/hongyadong-lianguanlun-1600.webp',
      srcSet:
        '/images/home/hongyadong-lianguanlun-480.webp 480w, /images/home/hongyadong-lianguanlun-960.webp 960w, /images/home/hongyadong-lianguanlun-1600.webp 1600w',
      alt: 'Hongyadong glowing above the river at night in Chongqing.',
      width: 4128,
      height: 6192,
      position: 'center 54%',
      credit: {
        label: 'Photo by Lianguanlun, CC BY 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:Hongyadong_night_lights_Chongqing.jpg',
      },
    },
  },
  {
    id: 'river-crossing',
    label: 'River crossing',
    title: 'Cross the Yangtze in the air.',
    description: 'Use the cableway as transport, then keep walking into the south bank.',
    href: '/attractions/yangtze-river-cableway-queue/',
    image: {
      src: '/images/places/changjiang-cableway-munich-beer-1600.webp',
      srcSet:
        '/images/places/changjiang-cableway-munich-beer-480.webp 480w, /images/places/changjiang-cableway-munich-beer-960.webp 960w, /images/places/changjiang-cableway-munich-beer-1600.webp 1600w',
      alt: 'A Yangtze River Cableway cabin crossing above the river in Chongqing.',
      width: 1440,
      height: 960,
      position: 'center 54%',
      credit: {
        label: 'Photo by Munich Beer, CC BY 3.0',
        href: 'https://commons.wikimedia.org/wiki/File:Chongqing_Changjiang_Cableway.jpg',
      },
    },
  },
  {
    id: 'old-stairs',
    label: 'Old city',
    title: 'Take the stairs slowly.',
    description: 'Stone lanes and steep steps reveal the older city beneath the high-rises.',
    href: '/attractions/shibati-mountain-trails/',
    image: {
      src: '/images/places/shibati-suicasmo-1600.webp',
      srcSet:
        '/images/places/shibati-suicasmo-480.webp 480w, /images/places/shibati-suicasmo-960.webp 960w, /images/places/shibati-suicasmo-1600.webp 1600w',
      alt: 'Traditional stepped lanes and rooftops in Shibati, Chongqing.',
      width: 5184,
      height: 3456,
      position: 'center 48%',
      credit: {
        label: 'Photo by Suicasmo, CC0 1.0',
        href: 'https://commons.wikimedia.org/wiki/File:Eighteen_Stairs_20260507.jpg',
      },
    },
  },
  {
    id: 'food-after-dark',
    label: 'Food',
    title: 'End the day around hotpot.',
    description: 'Choose the broth, build the dip and make the final meal part of the route.',
    href: '/food/chongqing-hotpot-ordering/',
    image: {
      src: '/images/food/hero/hotpot-base-1600.webp',
      srcSet:
        '/images/food/hero/hotpot-base-480.webp 480w, /images/food/hero/hotpot-base-960.webp 960w, /images/food/hero/hotpot-base-1600.webp 1600w',
      alt: 'A richly spiced Chongqing hotpot base in a metal pot.',
      width: 1600,
      height: 1000,
      position: 'center 48%',
      credit: {
        label: 'Photo by Popolon, CC BY-SA 3.0',
        href: 'https://commons.wikimedia.org/wiki/File:Chongqing.Original_Sichuan_hotpot_base.jpg',
      },
    },
  },
];
