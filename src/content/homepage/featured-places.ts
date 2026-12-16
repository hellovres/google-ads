import type { HomepageImage } from './media';

export interface HomepagePlace {
  id: string;
  name: string;
  area: string;
  note: string;
  href: string;
  image: HomepageImage;
}

export const homepageFeaturedPlaces: HomepagePlace[] = [
  {
    id: 'hongyadong',
    name: 'Hongyadong',
    area: 'Jiefangbei waterfront',
    note: 'The illuminated stilt-house nightscape.',
    href: '/attractions/hongyadong-night-crowds/',
    image: {
      src: '/images/attractions/hongyadong-youyiy33-1600.webp',
      srcSet:
        '/images/attractions/hongyadong-youyiy33-480.webp 480w, /images/attractions/hongyadong-youyiy33-960.webp 960w, /images/attractions/hongyadong-youyiy33-1600.webp 1600w',
      alt: 'Hongyadong stilt buildings lit in gold along a Chongqing street at night.',
      width: 1600,
      height: 900,
      position: 'center 56%',
      credit: {
        label: 'Photo by Youyiy33, CC BY-SA 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:Hongyadong_in_Chongqing.jpg',
      },
    },
  },
  {
    id: 'liziba',
    name: 'Liziba Monorail',
    area: 'Yuzhong District',
    note: 'Line 2 passes straight through a residential tower.',
    href: '/attractions/liziba-monorail-viewpoints/',
    image: {
      src: '/images/places/liziba-monorail-chen-hualin-960.webp',
      srcSet:
        '/images/places/liziba-monorail-chen-hualin-480.webp 480w, /images/places/liziba-monorail-chen-hualin-960.webp 960w',
      alt: 'A monorail entering a residential building at Liziba in Chongqing.',
      width: 3053,
      height: 2038,
      credit: {
        label: 'Photo by Chen Hualin, CC BY-SA 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:A_train_of_Chongqing_Rail_Transit_Line_2_coming_through_a_residential_building_at_Liziba.jpg',
      },
    },
  },
  {
    id: 'cableway',
    name: 'Yangtze River Cableway',
    area: 'Yuzhong to Nanan',
    note: 'A short aerial crossing with the city beneath you.',
    href: '/attractions/yangtze-river-cableway-queue/',
    image: {
      src: '/images/places/dongshuimen-bridge-huguang-howeyyuan-960.webp',
      srcSet:
        '/images/places/dongshuimen-bridge-huguang-howeyyuan-480.webp 480w, /images/places/dongshuimen-bridge-huguang-howeyyuan-960.webp 960w',
      alt: 'The red Dongshuimen Bridge and old rooftops in central Chongqing.',
      width: 8400,
      height: 6300,
      credit: {
        label: 'Photo by HoweyYuan, CC BY-SA 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:Dongshuimen_Yangtze_River_Bridge_with_Huguang_Huiguan.jpg',
      },
    },
  },
  {
    id: 'ciqikou',
    name: 'Ciqikou Old Town',
    area: 'Shapingba District',
    note: 'Teahouses, snack stalls and narrow side lanes.',
    href: '/attractions/ciqikou-vs-longmenhao/',
    image: {
      src: '/images/places/ciqikou-willi-weasel-960.webp',
      srcSet:
        '/images/places/ciqikou-willi-weasel-480.webp 480w, /images/places/ciqikou-willi-weasel-960.webp 960w',
      alt: 'A timber-framed old street in Ciqikou Ancient Town, Chongqing.',
      width: 4624,
      height: 3472,
      credit: {
        label: 'Photo by Willi Weasel, CC BY-SA 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:Street_in_the_Old_Town_of_Ciqikou.jpg',
      },
    },
  },
];
