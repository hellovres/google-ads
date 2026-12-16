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
      src: '/images/home/themes/cyberpunk-city-960.webp',
      srcSet:
        '/images/home/themes/cyberpunk-city-480.webp 480w, /images/home/themes/cyberpunk-city-960.webp 960w, /images/home/themes/cyberpunk-city-1440.webp 1440w',
      alt: 'A yellow taxi crosses one of the stacked elevated ramps at the multi-level Huangjuewan Interchange in Chongqing by day.',
      width: 1440,
      height: 810,
      position: 'center',
      credit: {
        label: 'Photo by Maple Doctor, CC BY-SA 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:Huangjuewan_Interchange.png',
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
      src: '/images/home/themes/city-of-lights-960.webp',
      srcSet:
        '/images/home/themes/city-of-lights-480.webp 480w, /images/home/themes/city-of-lights-960.webp 960w, /images/home/themes/city-of-lights-1440.webp 1440w',
      alt: "Hongyadong's illuminated multi-level stilt buildings glowing gold at night in Chongqing.",
      width: 1440,
      height: 810,
      position: 'center',
      credit: {
        label: 'Photo by Lianguanlun, CC BY 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:Hongyadong_night_lights_Chongqing.jpg',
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
      src: '/images/home/themes/city-in-motion-960.webp',
      srcSet:
        '/images/home/themes/city-in-motion-480.webp 480w, /images/home/themes/city-in-motion-960.webp 960w, /images/home/themes/city-in-motion-1440.webp 1440w',
      alt: 'A Chongqing monorail train passing through the residential building at Liziba Station.',
      width: 1440,
      height: 810,
      position: 'center',
      credit: {
        label: 'Photo by A Chinese ID, CC BY-SA 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:Train_going_through_resident_building_in_Liziba_Station,_Aug_14_2016.jpg',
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
