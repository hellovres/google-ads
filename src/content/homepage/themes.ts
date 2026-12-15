import { homepageVideo, type HomepageImage, type HomepageVideo } from './media';

export interface HomepageTheme {
  id: 'cyberpunk' | 'nightscape' | 'motion';
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: HomepageImage;
  video?: HomepageVideo;
  link: {
    label: string;
    href: string;
  };
  chapter: string;
}

export const homepageThemes: HomepageTheme[] = [
  {
    id: 'cyberpunk',
    index: '01',
    title: 'A Cyberpunk City',
    subtitle: 'Where the city defies imagination.',
    description:
      'Towers rise from ridges, roads stack through buildings and whole districts reveal themselves on different levels. Chongqing feels less like a grid than a city built in three dimensions.',
    image: {
      src: '/images/attractions/raffles-city-chongqing-suicasmo-1600.webp',
      srcSet:
        '/images/attractions/raffles-city-chongqing-suicasmo-480.webp 480w, /images/attractions/raffles-city-chongqing-suicasmo-960.webp 960w, /images/attractions/raffles-city-chongqing-suicasmo-1600.webp 1600w',
      alt: 'Raffles City Chongqing towers illuminated above the river at night.',
      width: 5184,
      height: 3456,
      position: 'center 50%',
      credit: {
        label: 'Photo by Suicasmo, CC0 1.0',
        href: 'https://commons.wikimedia.org/wiki/File:Raffles_City_Chongqing_20260507-1.jpg',
      },
    },
    video: homepageVideo(
      import.meta.env.PUBLIC_HOMEPAGE_CYBERPUNK_VIDEO_MP4,
      import.meta.env.PUBLIC_HOMEPAGE_CYBERPUNK_VIDEO_WEBM,
    ),
    link: {
      label: 'Explore the vertical city',
      href: '/guides/chongqing-8d-geography/',
    },
    chapter: 'Vertical city',
  },
  {
    id: 'nightscape',
    index: '02',
    title: 'A City of Lights',
    subtitle: 'When night transforms the city.',
    description:
      'After dark, bridges, riverfronts and stacked facades turn the two rivers into one continuous reflection. The skyline is not a single viewpoint here; it changes with every crossing.',
    image: {
      src: '/images/places/qiansimen-bridge-bill-thompson-1600.webp',
      srcSet:
        '/images/places/qiansimen-bridge-bill-thompson-480.webp 480w, /images/places/qiansimen-bridge-bill-thompson-960.webp 960w, /images/places/qiansimen-bridge-bill-thompson-1600.webp 1600w',
      alt: 'Qiansimen Bridge and central Chongqing illuminated above the river at night.',
      width: 3264,
      height: 2448,
      position: 'center 58%',
      credit: {
        label: 'Photo by Bill Thompson, CC BY-SA 2.0',
        href: 'https://commons.wikimedia.org/wiki/File:Qiansimen_Bridge_(18084953558).jpg',
      },
    },
    video: homepageVideo(
      import.meta.env.PUBLIC_HOMEPAGE_NIGHTSCAPE_VIDEO_MP4,
      import.meta.env.PUBLIC_HOMEPAGE_NIGHTSCAPE_VIDEO_WEBM,
    ),
    link: {
      label: 'Find the best night views',
      href: '/attractions/hongyadong-night-crowds/',
    },
    chapter: 'River after dark',
  },
  {
    id: 'motion',
    index: '03',
    title: 'A City in Motion',
    subtitle: 'Here, even getting around is an adventure.',
    description:
      'A monorail disappears into an apartment tower. A cable car crosses the Yangtze. Roads loop above rooftops. In Chongqing, the route is part of the sight.',
    image: {
      src: '/images/places/liziba-monorail-chen-hualin-1600.webp',
      srcSet:
        '/images/places/liziba-monorail-chen-hualin-480.webp 480w, /images/places/liziba-monorail-chen-hualin-960.webp 960w, /images/places/liziba-monorail-chen-hualin-1600.webp 1600w',
      alt: 'A Chongqing monorail passing through a residential building at Liziba.',
      width: 3053,
      height: 2038,
      position: 'center 48%',
      credit: {
        label: 'Photo by Chen Hualin, CC BY-SA 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:A_train_of_Chongqing_Rail_Transit_Line_2_coming_through_a_residential_building_at_Liziba.jpg',
      },
    },
    video: homepageVideo(
      import.meta.env.PUBLIC_HOMEPAGE_MOTION_VIDEO_MP4,
      import.meta.env.PUBLIC_HOMEPAGE_MOTION_VIDEO_WEBM,
    ),
    link: {
      label: 'Discover how to get around',
      href: '/practical/metro-didi-guide/',
    },
    chapter: 'Transit as spectacle',
  },
];
