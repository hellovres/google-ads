import { homepageVideo, type HomepageImage, type HomepageVideo } from './media';

export interface HomepageHero {
  eyebrow: string;
  city: string;
  headline: string;
  emphasis: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  image: HomepageImage;
  video?: HomepageVideo;
  coordinates: string;
}

export const homepageHero: HomepageHero = {
  eyebrow: 'Chongqing Field Guide',
  city: 'Chongqing',
  headline: 'A City Like',
  emphasis: 'No Other.',
  description:
    'Futuristic skylines, unforgettable nights and extraordinary journeys through the mountain city.',
  primaryCta: {
    label: 'Explore Chongqing',
    href: '/first-visit/',
  },
  secondaryCta: {
    label: 'See the three faces of the city',
    href: '#themes',
  },
  image: {
    src: '/images/shared/chongqing-yuzhong-night-jonipoon-1600.webp',
    srcSet:
      '/images/shared/chongqing-yuzhong-night-jonipoon-480.webp 480w, /images/shared/chongqing-yuzhong-night-jonipoon-960.webp 960w, /images/shared/chongqing-yuzhong-night-jonipoon-1600.webp 1600w',
    alt: 'The illuminated Yuzhong peninsula and riverfront towers at night in Chongqing.',
    width: 2000,
    height: 1333,
    position: 'center 54%',
    credit: {
      label: 'Photo by Jonipoon, CC BY 3.0',
      href: 'https://commons.wikimedia.org/wiki/File:Chongqing_Night_Yuzhong.jpg',
    },
  },
  video: homepageVideo(
    import.meta.env.PUBLIC_HOMEPAGE_HERO_VIDEO_MP4,
    import.meta.env.PUBLIC_HOMEPAGE_HERO_VIDEO_WEBM,
  ),
  coordinates: '29.5630 N / 106.5516 E',
};
