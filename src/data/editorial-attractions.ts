export type EditorialTemplate = 'landmark' | 'walking' | 'culture' | 'overview';

export type EditorialImage = {
  src: string;
  srcset: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
};

export type EditorialFeature = {
  number: string;
  label: string;
  title: string;
  body: string;
  image: EditorialImage;
  note?: string;
};

export type EditorialTimelineItem = {
  label: string;
  title: string;
  body: string;
};

export type EditorialPracticalItem = {
  title: string;
  summary: string;
  details: string[];
};

export type EditorialNearbyRoute = {
  label: string;
  title: string;
  description: string;
  stops: Array<{ label: string; href: string }>;
};

export type EditorialFit = {
  label: string;
  title: string;
  body: string;
  tone: 'recommended' | 'consider' | 'limited';
};

export type EditorialPlan = {
  label: string;
  title: string;
  duration: string;
  body: string;
  steps: string[];
};

export type EditorialComparisonItem = {
  label: string;
  title: string;
  body: string;
  points: string[];
};

export type EditorialExperienceCard = {
  label: string;
  title: string;
  body: string;
  duration: string;
  href: string;
  image: EditorialImage;
};

export type EditorialExperienceGroup = {
  number: string;
  title: string;
  description: string;
  cards: EditorialExperienceCard[];
};

export type AttractionEditorialPage = {
  id: string;
  template: EditorialTemplate;
  kicker: string;
  title: string;
  deck: string;
  heroImage: EditorialImage;
  heroFacts: string[];
  story: {
    kicker: string;
    title: string;
    paragraphs: string[];
    images: EditorialImage[];
  };
  featureSection: {
    kicker: string;
    title: string;
    intro: string;
    items: EditorialFeature[];
  };
  timeline?: {
    kicker: string;
    title: string;
    intro: string;
    items: EditorialTimelineItem[];
  };
  photoTips?: {
    title: string;
    intro: string;
    tips: string[];
  };
  comparison?: {
    kicker: string;
    title: string;
    intro: string;
    items: EditorialComparisonItem[];
  };
  plans?: {
    kicker: string;
    title: string;
    intro: string;
    items: EditorialPlan[];
  };
  practical: EditorialPracticalItem[];
  nearby: {
    title: string;
    intro: string;
    routes: EditorialNearbyRoute[];
  };
  suitability: {
    title: string;
    intro: string;
    items: EditorialFit[];
  };
  overviewGroups?: EditorialExperienceGroup[];
};

const image = (
  group: string,
  name: string,
  width: number,
  height: number,
  alt: string,
  position = 'center',
): EditorialImage => {
  const srcBase = `/images/attractions/editorial/${group}/${name}`;
  const srcset = [
    `${srcBase}-480.webp 480w`,
    width > 960 ? `${srcBase}-960.webp 960w` : '',
    `${srcBase}-full.webp ${width}w`,
  ]
    .filter(Boolean)
    .join(', ');

  return {
    src: `${srcBase}-full.webp`,
    srcset,
    alt,
    width,
    height,
    position,
  };
};

const publicImage = (
  srcBase: string,
  width: number,
  height: number,
  alt: string,
  position = 'center',
): EditorialImage => ({
  src: `${srcBase}-960.webp`,
  srcset: [
    `${srcBase}-480.webp 480w`,
    `${srcBase}-960.webp 960w`,
    width > 960 ? `${srcBase}-full.webp ${width}w` : '',
  ]
    .filter(Boolean)
    .join(', '),
  alt,
  width,
  height,
  position,
});

const lizibaImages = {
  hero: image(
    'liziba',
    'hero',
    1288,
    860,
    'A Chongqing Monorail Line 2 train passing through the Liziba residential building',
    'center 48%',
  ),
  platform: image(
    'liziba',
    'platform',
    768,
    511,
    'Visitors watching the Liziba monorail from the street-level viewing platform',
  ),
  passing: image(
    'liziba',
    'passing',
    600,
    400,
    'The Liziba train emerging from the apartment building beside the station sign',
  ),
  angle: image(
    'liziba',
    'angle',
    800,
    450,
    'A low side angle showing the Liziba monorail running into the building',
  ),
  building: image(
    'liziba',
    'building',
    750,
    1000,
    'The Liziba residential tower and elevated track seen from below',
  ),
  street: image(
    'liziba',
    'street',
    496,
    659,
    'The viaduct, street and hillside around Liziba station',
  ),
};

const cablewayImages = {
  hero: image(
    'cableway',
    'hero',
    1147,
    860,
    'A red Yangtze River Cableway cabin crossing the river at golden hour',
    'center 56%',
  ),
  cabinView: image(
    'cableway',
    'cabin-view',
    1080,
    608,
    'The Yangtze River and Chongqing skyline seen through a cableway cabin window',
  ),
  queue: image(
    'cableway',
    'queue',
    640,
    426,
    'Visitors waiting on the platform before boarding the Yangtze River Cableway',
  ),
  north: image(
    'cableway',
    'north-station',
    1528,
    860,
    'The Yangtze River Cableway north station near Xiaoshizi in central Chongqing',
  ),
  south: image(
    'cableway',
    'south-station',
    1200,
    675,
    'The south station platform and cable machinery above the Yangtze River',
  ),
};

const shibatiImages = {
  lane: image(
    'shibati',
    'lane',
    650,
    475,
    'A leafy stone lane and traditional building in Shibati',
  ),
  night: image(
    'shibati',
    'night',
    1528,
    860,
    'Shibati traditional buildings illuminated above the Chongqing skyline at night',
    'center 54%',
  ),
  lanterns: image(
    'shibati',
    'lanterns',
    640,
    640,
    'Colorful lanterns hanging above a traditional lane in Shibati',
  ),
  stairs: image(
    'shibati',
    'stairs',
    1024,
    1366,
    'A long stone staircase climbing between traditional buildings in Shibati',
    'center 46%',
  ),
};

const ciqikouImages = {
  street: image(
    'ciqikou',
    'street',
    1290,
    860,
    'A traditional commercial street lined with shops in Ciqikou Ancient Town',
    'center 52%',
  ),
  tea: image(
    'ciqikou',
    'tea',
    500,
    333,
    'A shaded tea courtyard with wooden tables in Ciqikou',
  ),
  food: image(
    'ciqikou',
    'food',
    1024,
    683,
    'Visitors buying local snacks from a shopfront in Ciqikou',
  ),
};

const viewpointImages = {
  elingAerial: image(
    'viewpoints',
    'eling-aerial',
    1000,
    668,
    'Aerial view of the rivers, bridges and dense skyline around Eling Park',
  ),
  nanshanNight: image(
    'viewpoints',
    'nanshan-night',
    750,
    428,
    'The illuminated central Chongqing skyline seen from Nanshan at night',
  ),
  nanbin: publicImage(
    '/images/experiences/nightlife/chongqing-cbd-night-river-view',
    1600,
    1063,
    'Night view of Chongqing central business district across the Yangtze River',
  ),
  eling: image(
    'viewpoints',
    'eling',
    1024,
    768,
    'A daytime view over the Yangtze River from the wooded ridge at Eling Park',
  ),
  nanshanDusk: image(
    'viewpoints',
    'nanshan-dusk',
    864,
    576,
    'The central Chongqing skyline at dusk seen from Nanshan One Tree',
  ),
  nanbinDusk: publicImage(
    '/images/experiences/nightlife/chongqing-nanbin-road-night',
    1600,
    1200,
    'The illuminated Jiefangbei business district seen across the Yangtze River from Nanbin Road',
  ),
  confluence: image(
    'viewpoints',
    'confluence',
    640,
    399,
    'Aerial view of the Yangtze and Jialing river confluence in Chongqing',
  ),
};

const kuixinglouImages = {
  bridge: image(
    'kuixinglou',
    'bridge',
    640,
    480,
    'The elevated pedestrian walkway at Kuixinglou above a city street',
  ),
  square: image(
    'kuixinglou',
    'square',
    1024,
    673,
    'The Kuixinglou square framed by traditional roofs and modern towers',
  ),
  drop: image(
    'kuixinglou',
    'drop',
    600,
    450,
    'The road and buildings far below the Kuixinglou walkway',
  ),
  bridgeSquare: image(
    'kuixinglou',
    'bridge-square',
    1292,
    860,
    'Kuixinglou walkway connecting the traditional square with the office building',
    'center 48%',
  ),
};

const museumImages = {
  exterior: image(
    'museum',
    'exterior',
    800,
    450,
    'The entrance of the Chongqing China Three Gorges Museum',
    'center 54%',
  ),
  threeGorges: image(
    'museum',
    'three-gorges',
    1290,
    860,
    'A Three Gorges river scene and traditional boat display inside the museum',
  ),
  baYu: image(
    'museum',
    'ba-yu',
    1290,
    860,
    'Ancient artifacts displayed in the Ba-Yu history galleries',
  ),
  modern: image(
    'museum',
    'modern',
    920,
    690,
    'Exhibition panels in the Chongqing city history gallery',
  ),
  wartime: image(
    'museum',
    'wartime',
    1303,
    860,
    'Photographs and documents in the museum’s modern history exhibition',
  ),
};

const overviewImages = {
  hero: image(
    'overview',
    'city-collage',
    1024,
    1024,
    'A collage of Chongqing landmarks, river views and the Liziba monorail',
    'center 48%',
  ),
  oldStreet: image(
    'overview',
    'old-street',
    640,
    853,
    'A stone stairway and traditional shops on the Mountain City Trail',
  ),
};

export const editorialAttractions: Record<string, AttractionEditorialPage> = {
  'liziba-monorail-viewpoints': {
    id: 'liziba-monorail-viewpoints',
    template: 'landmark',
    kicker: 'City landmark',
    title: 'Watch a Train Pass Through a Building',
    deck:
      "One of Chongqing's most surprising urban scenes: Line 2 disappears into a residential tower, then reappears against the river and hillside.",
    heroImage: lizibaImages.hero,
    heroFacts: ['Metro Line 2', '30–75 minutes', 'Best in morning light', 'Free street platform'],
    story: {
      kicker: 'How it works',
      title: 'The train, the tower and the hillside are one system',
      paragraphs: [
        'Liziba station was planned together with the residential building around it. The metro occupies the lower levels, apartments rise above and the track passes through a dedicated opening in the tower.',
        'The result looks impossible from the street, but it is a practical response to Chongqing’s steep terrain. Watch one train pass before moving to the railing, then ride Line 2 to understand how the station fits the hillside.',
      ],
      images: [lizibaImages.angle, lizibaImages.building],
    },
    featureSection: {
      kicker: 'The best viewing spots',
      title: 'Three angles, three different stories',
      intro:
        'Start at the free street-level platform. Each additional angle explains a different part of the scene without turning a five-second train pass into a half-day.',
      items: [
        {
          number: '01',
          label: 'Platform view',
          title: 'The classic train-through-building frame',
          body:
            'Stand on the marked viewing platform on Liziba Zhengjie. Keep the tower edge and street in the frame so the image reads as a train entering a building.',
          image: lizibaImages.platform,
          note: 'Best for first visits and phone photography.',
        },
        {
          number: '02',
          label: 'Side view',
          title: 'See how the track enters the structure',
          body:
            'Move along the public pavement for a lower side angle. This view separates the elevated guideway from the windows and service floors behind it.',
          image: lizibaImages.passing,
          note: 'Best for video and a short sequence of frames.',
        },
        {
          number: '03',
          label: 'Street view',
          title: 'Read the station against the hillside',
          body:
            'Step back toward the street and mural wall. The wider frame reveals the viaduct, station sign, apartments and slope together.',
          image: lizibaImages.street,
          note: 'Best for showing why the line had to be elevated.',
        },
      ],
    },
    timeline: {
      kicker: 'Wait for the train',
      title: 'A simple four-step viewing rhythm',
      intro:
        'Trains arrive frequently, but there is no real-time countdown on this page. Watch the station display and follow the crowd and staff barriers.',
      items: [
        { label: '01', title: 'Choose one angle', body: 'Start at the main platform and keep the road clear.' },
        { label: '02', title: 'Check the station flow', body: 'Use the visible train display or wait for the next arrival.' },
        { label: '03', title: 'Watch one pass', body: 'Let the first train go if the railing is crowded; another follows soon.' },
        { label: '04', title: 'Move on or ride', body: 'Enter the station for a one-stop journey along Line 2.' },
      ],
    },
    photoTips: {
      title: 'Make the movement readable',
      intro: 'Keep the building visible, protect the public pavement and avoid standing in the road.',
      tips: [
        'Use the phone’s main camera; avoid heavy digital zoom.',
        'Leave space on both sides of the train so the building remains visible.',
        'Shoot video from a fixed position rather than walking into the roadway.',
        'Morning light is softer and the platform is usually easier to use.',
      ],
    },
    practical: [
      {
        title: 'Getting there',
        summary: 'Take Metro Line 2 to Liziba and follow signs toward Liziba Zhengjie.',
        details: [
          'The street-level platform is outside the paid area.',
          'The station is built into a hillside and has several exit levels.',
          'Follow current barriers and staff instructions around the viewing area.',
        ],
      },
      {
        title: 'Tickets & access',
        summary: 'The viewing platform is free; a metro fare is needed only to ride.',
        details: [
          'No admission ticket is required for the public street view.',
          'The apartments remain private.',
          'Hold children close and keep phones secure over the railing.',
        ],
      },
      {
        title: 'Timing & crowds',
        summary: 'Morning and late afternoon are easiest; sunset is the busiest window.',
        details: [
          'Plan 45–75 minutes including the walk and one train ride.',
          'Sunset and weekends draw the largest groups.',
          'A quick photo stop can take about 30 minutes.',
        ],
      },
      {
        title: 'Accessibility',
        summary: 'Generally easy, with station lifts or stairs and a compact, crowded platform.',
        details: [
          'Use lifts where available inside the station.',
          'The final street approach includes a short uphill walk.',
          'Do not wait in the roadway or bus lane.',
        ],
      },
    ],
    nearby: {
      title: 'Turn Liziba into a city-route stop',
      intro: 'The stop works best as thirty minutes of visual surprise, not a standalone half-day.',
      routes: [
        {
          label: 'Route A',
          title: 'Train, park and creative district',
          description: 'A short Line 2 sequence that adds a quieter city view and an industrial neighborhood.',
          stops: [
            { label: 'Liziba Monorail', href: '/attractions/liziba-monorail-viewpoints/' },
            { label: 'Eling Park', href: '/attractions/eling-park-nanbin-road/' },
            { label: 'Eling Second Factory', href: '/places/' },
          ],
        },
        {
          label: 'Route B',
          title: 'Continue toward the river',
          description: 'Use the metro as transport and finish with a central-city evening route.',
          stops: [
            { label: 'Liziba', href: '/attractions/liziba-monorail-viewpoints/' },
            { label: 'Yangtze cableway', href: '/attractions/yangtze-river-cableway-queue/' },
            { label: 'Hongyadong', href: '/attractions/hongyadong-night-crowds/' },
          ],
        },
      ],
    },
    suitability: {
      title: 'Is this place right for you?',
      intro: 'Liziba is a short visual stop rather than a full attraction.',
      items: [
        {
          label: 'Excellent fit',
          title: 'First-time visitors and photographers',
          body: 'The scene is immediately understandable and requires very little time.',
          tone: 'recommended',
        },
        {
          label: 'Good fit',
          title: 'Families and public-transport fans',
          body: 'The train is easy to watch, but keep children away from the road and railing gaps.',
          tone: 'recommended',
        },
        {
          label: 'Plan carefully',
          title: 'Limited mobility',
          body: 'Lifts help inside the station, but the surrounding streets remain hilly and crowded.',
          tone: 'consider',
        },
      ],
    },
  },

  'yangtze-river-cableway-queue': {
    id: 'yangtze-river-cableway-queue',
    template: 'landmark',
    kicker: 'River experience',
    title: 'Cross the Yangtze Above the City',
    deck:
      'A short cableway ride, a wide river view and a completely different perspective on Chongqing.',
    heroImage: cablewayImages.hero,
    heroFacts: ['River crossing', 'City views', 'Queue planning', '3-minute cabin ride'],
    story: {
      kicker: 'A ride above the river',
      title: 'The crossing is short. The perspective stays with you.',
      paragraphs: [
        'The cableway opened in 1987 as a commuting link between Yuzhong and Nan’an. It still works as public transport: two stations, a pair of cables and shared cabins above the Yangtze.',
        'From inside the cabin, roads, bridges, river traffic and hillside districts stack into one view. Choose the crossing for the moving perspective, then treat tickets and queueing as the practical layer around it.',
      ],
      images: [cablewayImages.cabinView, cablewayImages.queue],
    },
    featureSection: {
      kicker: 'What you will see',
      title: 'Match the station to the next part of your day',
      intro:
        'North and south stations lead to different views and routes. The crossing itself is brief, so the direction matters almost as much as the ride.',
      items: [
        {
          number: '01',
          label: 'Inside the cabin',
          title: 'Watch the city open around the river',
          body:
            'Look across the water toward the skyline and bridges. The cabin is shared, so choose one window and hold your position.',
          image: cablewayImages.cabinView,
          note: 'Daytime shows geography; golden hour is strongest for photography.',
        },
        {
          number: '02',
          label: 'Queue & boarding',
          title: 'The wait is part of the visit',
          body:
            'Use 60–90 minutes as a planning allowance. Security, ticket checks, queue numbers and boarding batches can take longer than the crossing.',
          image: cablewayImages.queue,
          note: 'Check the service notice before leaving your hotel.',
        },
        {
          number: '03',
          label: 'North station',
          title: 'Start near Jiefangbei and central Yuzhong',
          body:
            'Metro Lines 1 and 6 reach Xiaoshizi. Exit 5 is the practical approach for the north station and central-city hotels.',
          image: cablewayImages.north,
          note: 'Best for a central-city start and evening skyline finish.',
        },
        {
          number: '04',
          label: 'South station',
          title: 'Connect directly to Longmenhao and Nanbin Road',
          body:
            'Use Metro Line 6 to Shangxinjie Exit 2. From the south side, continue uphill to Longmenhao or down toward the riverfront.',
          image: cablewayImages.south,
          note: 'Best for a one-way crossing without doubling back.',
        },
      ],
    },
    timeline: {
      kicker: 'The ride',
      title: 'What happens between the two banks',
      intro: 'The cabin ride is only a few minutes. The useful sequence is the process around it.',
      items: [
        { label: '01', title: 'Confirm service', body: 'Check the current operating notice before buying a ticket.' },
        { label: '02', title: 'Enter security', body: 'Have bags open and passport details available if booked online.' },
        { label: '03', title: 'Wait for your batch', body: 'Follow queue-number and boarding instructions from staff.' },
        { label: '04', title: 'Cross and continue', body: 'Leave by the station that best fits the next route.' },
      ],
    },
    photoTips: {
      title: 'Photograph the crossing, not just the cabin',
      intro: 'The strongest images include the river, a bridge and the opposite bank.',
      tips: [
        'Golden hour gives the warmest skyline and river reflections.',
        'Clean the window before shooting through glass.',
        'Use video for the first half of the crossing, then lower the phone.',
        'Keep bags and elbows away from other passengers.',
      ],
    },
    practical: [
      {
        title: 'Tickets & booking',
        summary: 'Use the official same-day channel and confirm prices before paying.',
        details: [
          'Reference fares are ¥30 one-way and ¥50 return; confirm them with the operator.',
          'The official WeChat channel publishes same-day ticket windows.',
          'A return ticket does not skip the return queue.',
        ],
      },
      {
        title: 'Service & hours',
        summary: 'Operating hours and maintenance closures can change on short notice.',
        details: [
          'Check the official service notice before traveling.',
          'Winter and holiday hours can differ.',
          'Do not plan a flight or train immediately after the ride.',
        ],
      },
      {
        title: 'Stations & access',
        summary: 'North: Xiaoshizi Exit 5. South: Shangxinjie Exit 2.',
        details: [
          'Allow time for security and lifts or stairs.',
          'Foreign visitors should carry passports.',
          'Ask staff for help if the mobile booking flow does not accept your details.',
        ],
      },
      {
        title: 'Accessibility',
        summary: 'The crossing is short, but queues and a moving shared cabin can be difficult.',
        details: [
          'Ask staff before joining the queue if you need step-free help.',
          'Keep children close during boarding.',
          'The cabin may feel crowded and exposed.',
        ],
      },
    ],
    nearby: {
      title: 'The south bank is the natural continuation',
      intro: 'Cross north to south and use the station exits to build a riverfront route.',
      routes: [
        {
          label: 'Route A',
          title: 'Cross to old streets and the river',
          description: 'A one-way route that keeps the central-city start and finishes on the south bank.',
          stops: [
            { label: 'Jiefangbei', href: '/guides/jiefangbei-guide/' },
            { label: 'Yangtze cableway', href: '/attractions/yangtze-river-cableway-queue/' },
            { label: 'Longmenhao', href: '/attractions/ciqikou-vs-longmenhao/' },
            { label: 'Nanbin Road', href: '/attractions/eling-park-nanbin-road/' },
          ],
        },
        {
          label: 'Route B',
          title: 'A night view across the river',
          description: 'Ride after the lights come on and continue along the south-bank promenade.',
          stops: [
            { label: 'Yangtze cableway', href: '/attractions/yangtze-river-cableway-queue/' },
            { label: 'Nanbin Road', href: '/attractions/eling-park-nanbin-road/' },
            { label: 'Hongyadong', href: '/attractions/hongyadong-night-crowds/' },
          ],
        },
      ],
    },
    suitability: {
      title: 'Is the cableway right for you?',
      intro: 'The experience is a crossing, not an observation deck or long sightseeing ride.',
      items: [
        {
          label: 'Excellent fit',
          title: 'First visits and river-view lovers',
          body: 'The short crossing delivers one of the clearest moving views of the city.',
          tone: 'recommended',
        },
        {
          label: 'Good fit',
          title: 'Travellers continuing to the south bank',
          body: 'It works best as transport into Longmenhao, Nanbin Road or the riverside.',
          tone: 'recommended',
        },
        {
          label: 'Consider carefully',
          title: 'Fear of heights or limited time',
          body: 'Queues can dominate the visit, and the shared cabin moves above the river.',
          tone: 'consider',
        },
      ],
    },
  },

  'shibati-mountain-trails': {
    id: 'shibati-mountain-trails',
    template: 'walking',
    kicker: 'Mountain city walk',
    title: 'Walk Old Chongqing from the Ridge to the River',
    deck:
      'Shibati and the Mountain City Trail reveal two different versions of the same hillside: reconstructed heritage streets and older lanes built around walls, cliffs and water views.',
    heroImage: shibatiImages.night,
    heroFacts: ['Stone stairs', 'Half-day route', 'Free public lanes', 'Slippery after rain'],
    story: {
      kicker: 'Two places, one hillside',
      title: 'Shibati is the stage. The Mountain City Trail is the living lane.',
      paragraphs: [
        'Shibati is a carefully rebuilt heritage district with shops, food and architectural set pieces. The Mountain City Trail feels older and less uniform, with side steps, walls, courtyards and a stronger neighborhood rhythm.',
        'Walk them together to see how Chongqing turns height into daily infrastructure. The route works best downhill, even when you stop for photos and tea along the way.',
      ],
      images: [shibatiImages.lane, shibatiImages.stairs],
    },
    featureSection: {
      kicker: 'Walk through the lanes',
      title: 'Look beyond the main visitor strip',
      intro:
        'The details are found in side steps, roof lines, trees and small courtyard businesses.',
      items: [
        {
          number: '01',
          label: 'Historic stair',
          title: 'Follow a traditional alley uphill',
          body:
            'Narrow stone steps sit between timber façades, planted slopes and old residential buildings.',
          image: shibatiImages.stairs,
          note: 'Wear shoes with grip; polished stone becomes slick in rain.',
        },
        {
          number: '02',
          label: 'Lantern lane',
          title: 'Let the roof and lanterns frame the route',
          body:
            'The denser commercial sections are most atmospheric when the warm lighting comes on.',
          image: shibatiImages.lanterns,
          note: 'Stay to one side and avoid blocking shop entrances.',
        },
        {
          number: '03',
          label: 'Old-city greenery',
          title: 'Look for the quiet edges',
          body:
            'Plants, retaining walls and small openings between buildings show how the neighborhood fits the slope.',
          image: shibatiImages.lane,
          note: 'The quieter lanes may include residents’ homes and private entrances.',
        },
      ],
    },
    comparison: {
      kicker: 'Shibati vs Mountain City Trail',
      title: 'Choose by the kind of old Chongqing you want',
      intro:
        'They are close enough to visit together, but they do not feel interchangeable.',
      items: [
        {
          label: 'Shibati',
          title: 'Commercial heritage district',
          body: 'A polished, staged introduction with snack shops, cultural displays and traditional building details.',
          points: ['Easier main route', 'Food and shopping', 'More evening lighting', 'More reconstruction'],
        },
        {
          label: 'Mountain City Trail',
          title: 'Older neighborhood walking route',
          body: 'A looser sequence of lanes, walls, cliffs, stairways and river glimpses.',
          points: ['More uneven terrain', 'Quieter side lanes', 'Older urban fabric', 'Fewer shortcuts'],
        },
      ],
    },
    timeline: {
      kicker: 'The downhill route',
      title: 'Start high, finish near Jiaochangkou',
      intro:
        'This direction keeps gravity on your side and leaves the evening lights for the end.',
      items: [
        { label: '01', title: 'Qixinggang', body: 'Use Exit 1 and walk toward the upper Mountain City Trail entrance.' },
        { label: '02', title: 'Mountain City Trail', body: 'Follow the old lanes, walls and steps toward the lower city.' },
        { label: '03', title: 'Shibati', body: 'Enter the heritage district from the higher side and descend through its main lanes.' },
        { label: '04', title: 'Jiaochangkou', body: 'Finish near the metro and continue to Jiefangbei or Hongyadong.' },
      ],
    },
    photoTips: {
      title: 'Photograph the climb as well as the view',
      intro: 'The best images show layers, stair direction and the way the city changes level.',
      tips: [
        'Use a longer vertical crop for stairways and old façades.',
        'Shoot toward the light without standing in the middle of the steps.',
        'After rain, protect the camera and watch polished stone surfaces.',
        'Late afternoon gives both visible architecture and early lantern light.',
      ],
    },
    practical: [
      {
        title: 'Getting there',
        summary: 'Qixinggang Exit 1 works for the downhill route; Jiaochangkou serves Shibati.',
        details: [
          'Search for 山城巷 for the Mountain City Trail and 十八梯 A区入口 for Shibati.',
          'Avoid the generic Mountain City Trail pin that can place you at the bottom.',
          'A taxi can shorten the upper approach if stairs are already tiring.',
        ],
      },
      {
        title: 'Walking difficulty',
        summary: 'Expect hundreds of steps, uneven surfaces and steep side lanes.',
        details: [
          'The full combined route takes roughly 2.5–3.5 hours.',
          'Shibati has some escalator help; the old trail does not have a step-free route.',
          'Carry water in summer and wear shoes with grip.',
        ],
      },
      {
        title: 'Rain & heat',
        summary: 'The route is exposed and becomes slippery during rain.',
        details: [
          'Shorten the walk in heavy rain or thunderstorms.',
          'Start early or after 16:00 in hot weather.',
          'Small shops and teahouses can provide a useful break.',
        ],
      },
      {
        title: 'Accessibility',
        summary: 'Not suitable for wheelchairs or strollers on the full old-trail route.',
        details: [
          'Choose the easier Shibati main route if mobility is limited.',
          'Use taxis between upper and lower entrances where possible.',
          'The route includes narrow passages and irregular stone steps.',
        ],
      },
    ],
    nearby: {
      title: 'Continue through the vertical city',
      intro: 'The route ends close to several central landmarks, but not all connections are an easy walk.',
      routes: [
        {
          label: 'Route A',
          title: 'Stairs into the night skyline',
          description: 'Finish downhill and continue toward the river lights.',
          stops: [
            { label: 'Shibati', href: '/attractions/shibati-mountain-trails/' },
            { label: 'Kuixinglou', href: '/attractions/kuixinglou-22-story-drop/' },
            { label: 'Hongyadong', href: '/attractions/hongyadong-night-crowds/' },
          ],
        },
        {
          label: 'Route B',
          title: 'Central city orientation',
          description: 'Use Jiaochangkou as the transition to food and shopping.',
          stops: [
            { label: 'Shibati', href: '/attractions/shibati-mountain-trails/' },
            { label: 'Jiefangbei', href: '/guides/jiefangbei-guide/' },
            { label: 'Yangtze cableway', href: '/attractions/yangtze-river-cableway-queue/' },
          ],
        },
      ],
    },
    suitability: {
      title: 'Is this walk right for you?',
      intro: 'This is a real hillside walk, not a flat heritage promenade.',
      items: [
        {
          label: 'Excellent fit',
          title: 'Walkers and urban photographers',
          body: 'The changing levels, stairs and old lanes are the point of the experience.',
          tone: 'recommended',
        },
        {
          label: 'Good fit',
          title: 'Travellers seeking old Chongqing',
          body: 'Choose the downhill route and allow time to compare both areas.',
          tone: 'recommended',
        },
        {
          label: 'Limited fit',
          title: 'Limited mobility or heavy rain',
          body: 'Use a short Shibati-only visit rather than attempting the complete trail.',
          tone: 'limited',
        },
      ],
    },
  },

  'ciqikou-vs-longmenhao': {
    id: 'ciqikou-vs-longmenhao',
    template: 'walking',
    kicker: 'Old-street comparison',
    title: 'Ciqikou or Longmenhao: Which Old Street Should You Visit?',
    deck:
      'Ciqikou is the larger, busier old town. Longmenhao is a smaller hillside neighborhood. Choose by atmosphere, walking style and the kind of afternoon you want.',
    heroImage: ciqikouImages.street,
    heroFacts: ['Old streets', 'Tea and snacks', 'Half-day visit', 'Ciqikou before 10:00'],
    story: {
      kicker: 'What makes Ciqikou special',
      title: 'A commercial old town with quieter side lanes',
      paragraphs: [
        'Ciqikou’s draw is the density of traditional roofs, tea houses, snack shops and old lanes beside the Jialing River. The main commercial street is busy and polished; the side lanes reveal more of the district’s scale.',
        'Compare it with Longmenhao before committing the afternoon. Ciqikou is easier to enter and has more shops; Longmenhao feels more like a hillside neighborhood built around steps, walls and river views.',
      ],
      images: [ciqikouImages.tea, ciqikouImages.food],
    },
    featureSection: {
      kicker: 'What you can experience',
      title: 'Move beyond one line of snack stalls',
      intro:
        'Ciqikou works best when you combine the main street with tea, courtyards and one quieter turn away from the crowd.',
      items: [
        {
          number: '01',
          label: 'Main street',
          title: 'See the old-town architecture at street level',
          body:
            'Timber shopfronts, tiled roofs and narrow commercial lanes define the classic visitor route.',
          image: ciqikouImages.street,
          note: 'Arrive before 10:00 for a calmer first walk.',
        },
        {
          number: '02',
          label: 'Tea courtyard',
          title: 'Slow down away from the busiest lane',
          body:
            'Shaded courtyards and tea tables create a quieter view of daily old-town life.',
          image: ciqikouImages.tea,
          note: 'Ask before photographing staff or other guests.',
        },
        {
          number: '03',
          label: 'Local snacks',
          title: 'Treat food as a sample, not the whole visit',
          body:
            'Pick a few small items rather than turning the afternoon into a shopping and eating checklist.',
          image: ciqikouImages.food,
          note: 'Prices and spice levels vary; confirm before ordering.',
        },
      ],
    },
    comparison: {
      kicker: 'Compare the two',
      title: 'Ciqikou versus Longmenhao',
      intro:
        'The right choice depends on whether you want the complete old-town visitor experience or a slower architectural walk.',
      items: [
        {
          label: 'Ciqikou',
          title: 'Traditional commercial old town',
          body: 'Best for first-time visitors who want shops, snacks, tea and a broad introduction.',
          points: ['Larger and busier', 'Easy Metro Line 1 access', 'More food and shopping', 'Best before 10:00'],
        },
        {
          label: 'Longmenhao',
          title: 'Hillside historic neighborhood',
          body: 'Best for photography, architecture and a quieter walk through slopes and river-facing lanes.',
          points: ['Smaller and hillier', 'More steps and slopes', 'Better later in the day', 'Stronger river context'],
        },
      ],
    },
    timeline: {
      kicker: 'Half-day route',
      title: 'A practical way to compare both',
      intro:
        'Start in Ciqikou, transfer across the river and finish at Longmenhao and Nanbin Road.',
      items: [
        { label: '01', title: 'Ciqikou gate', body: 'Arrive early and walk the main street before the tour groups.' },
        { label: '02', title: 'Side lanes', body: 'Leave the commercial spine for tea, courtyards and quieter residential edges.' },
        { label: '03', title: 'Cross the river', body: 'Use the metro or a taxi toward Longmenhao.' },
        { label: '04', title: 'Longmenhao', body: 'Climb slowly, then finish along Nanbin Road toward sunset.' },
      ],
    },
    practical: [
      {
        title: 'Getting there',
        summary: 'Metro Line 1 reaches Ciqikou; Line 6 serves Shangxinjie for Longmenhao.',
        details: [
          'Use 磁器口古镇 and 龙门浩老街 in map apps.',
          'A taxi between the two areas takes roughly 25–40 minutes.',
          'The last approach to Longmenhao is uphill.',
        ],
      },
      {
        title: 'Best time',
        summary: 'Ciqikou is calmer before 10:30; Longmenhao works better later in the day.',
        details: [
          'Weekend midday is the busiest Ciqikou window.',
          'Sunset is the strongest time for Longmenhao and Nanbin Road.',
          'Allow 2–3 hours for Ciqikou and 1–2 hours for Longmenhao.',
        ],
      },
      {
        title: 'Tickets & access',
        summary: 'The public streets are free; shops and individual venues charge separately.',
        details: [
          'No ticket is normally needed for either old-street area.',
          'Temples, performances and museums may have separate rules.',
          'Carry a payment method that works for small vendors.',
        ],
      },
      {
        title: 'Accessibility',
        summary: 'Ciqikou’s main lane is easier; Longmenhao is a continuous hillside walk.',
        details: [
          'Side lanes in Ciqikou include steps and uneven surfaces.',
          'Longmenhao has repeated slopes and stairs.',
          'Avoid smooth shoes after rain.',
        ],
      },
    ],
    nearby: {
      title: 'Build an old-street afternoon',
      intro: 'These connections are realistic by metro or taxi; none should be treated as a flat continuous walk.',
      routes: [
        {
          label: 'Route A',
          title: 'Two old streets',
          description: 'Compare the large commercial district with the hillside neighborhood.',
          stops: [
            { label: 'Ciqikou', href: '/attractions/ciqikou-vs-longmenhao/' },
            { label: 'Longmenhao', href: '/attractions/ciqikou-vs-longmenhao/' },
            { label: 'Nanbin Road', href: '/attractions/eling-park-nanbin-road/' },
          ],
        },
        {
          label: 'Route B',
          title: 'Old streets and the cableway',
          description: 'Use the cableway to connect the south bank with central Yuzhong.',
          stops: [
            { label: 'Ciqikou', href: '/attractions/ciqikou-vs-longmenhao/' },
            { label: 'Longmenhao', href: '/attractions/ciqikou-vs-longmenhao/' },
            { label: 'Yangtze cableway', href: '/attractions/yangtze-river-cableway-queue/' },
          ],
        },
      ],
    },
    suitability: {
      title: 'Which old street fits you?',
      intro: 'The answer changes with your tolerance for crowds, stairs and browsing.',
      items: [
        {
          label: 'Choose Ciqikou',
          title: 'First visit, food and easy access',
          body: 'Pick Ciqikou for a broad introduction with shops and snack culture.',
          tone: 'recommended',
        },
        {
          label: 'Choose Longmenhao',
          title: 'Architecture, photography and slower walking',
          body: 'Pick Longmenhao for hillside lanes, river context and fewer large tour groups.',
          tone: 'recommended',
        },
        {
          label: 'Consider carefully',
          title: 'Limited time or mobility',
          body: 'Choose one area instead of forcing both into the same afternoon.',
          tone: 'consider',
        },
      ],
    },
  },

  'eling-park-nanbin-road': {
    id: 'eling-park-nanbin-road',
    template: 'culture',
    kicker: 'City views',
    title: 'Where to See Chongqing from Above',
    deck:
      'Discover the best views of Chongqing, from quiet hilltop parks to dramatic riverside skylines and the point where the two rivers meet.',
    heroImage: viewpointImages.nanbinDusk,
    heroFacts: ['Eling Park', 'Nanshan', 'Nanbin Road', 'Best near sunset'],
    story: {
      kicker: 'Choose your view',
      title: 'The best viewpoint depends on the weather and the hour',
      paragraphs: [
        'Eling Park gives a closer, greener view from inside the city. Nanshan One Tree pulls the entire peninsula into one broad night panorama. Nanbin Road brings you back to the river for bridges, reflections and an easy waterfront walk.',
        'Do not treat these places as one continuous walk. Eling and Nanshan require a taxi or metro transfer, and weather can erase the panorama entirely.',
      ],
      images: [viewpointImages.elingAerial, viewpointImages.nanshanNight],
    },
    featureSection: {
      kicker: 'The main viewpoints',
      title: 'Pick by what you want to see',
      intro:
        'Each place offers a different relationship with the rivers, bridges and skyline.',
      items: [
        {
          number: '01',
          label: 'Hilltop city views',
          title: 'Eling Park',
          body:
            'A wooded ridge inside the city, with the skywalk, tower and river views close enough to combine with a half-day walk.',
          image: viewpointImages.eling,
          note: 'Best for late afternoon and a quieter park atmosphere.',
        },
        {
          number: '02',
          label: 'Iconic night views',
          title: 'Nanshan One Tree',
          body:
            'The classic wide panorama of the central peninsula, strongest after sunset when the towers and bridges illuminate.',
          image: viewpointImages.nanshanNight,
          note: 'Best on a clear day; plan the taxi return before arriving.',
        },
        {
          number: '03',
          label: 'Riverside views',
          title: 'Nanbin Road',
          body:
            'A long south-bank waterfront with changing angles across the Yangtze and toward the illuminated city.',
          image: viewpointImages.nanbin,
          note: 'Pick one section; the road is much longer than it looks.',
        },
        {
          number: '04',
          label: 'River confluence',
          title: 'The two rivers in one frame',
          body:
            'The aerial view shows how the Yangtze and Jialing divide the peninsula and shape Chongqing’s street pattern.',
          image: viewpointImages.confluence,
          note: 'Best from a high riverside vantage point or observation deck.',
        },
      ],
    },
    plans: {
      kicker: 'Viewpoint plans',
      title: 'Match the route to the weather',
      intro:
        'Leave room to change plans. Haze, rain and low cloud can make a distant observation deck a poor use of time.',
      items: [
        {
          label: 'Short',
          title: 'Eling in the afternoon',
          duration: '1–1.5 hours',
          body: 'A compact city-view stop with park paths, the skywalk and nearby central districts.',
          steps: ['Arrive before the tower closes', 'Walk one ridge route', 'Continue to Liziba or central Chongqing'],
        },
        {
          label: 'Classic',
          title: 'Nanshan at blue hour',
          duration: '2–3 hours',
          body: 'A dedicated evening trip focused on the broad skyline rather than multiple nearby stops.',
          steps: ['Leave central Chongqing by taxi', 'Arrive before sunset', 'Stay through the first full lighting'],
        },
        {
          label: 'Combined',
          title: 'Afternoon to riverfront night',
          duration: 'Half day',
          body: 'Start at Eling, transfer by taxi or metro, then finish along one Nanbin Road section.',
          steps: ['Eling in daylight', 'Transfer toward the south bank', 'Walk one riverfront segment after dark'],
        },
      ],
    },
    timeline: {
      kicker: 'A view from afternoon to night',
      title: 'Build the route around light, not distance',
      intro:
        'The locations look close on a map but include river crossings, slopes and traffic.',
      items: [
        { label: 'Afternoon', title: 'Start at Eling', body: 'Use daylight to see the city structure and the wooded ridge.' },
        { label: 'Late afternoon', title: 'Check visibility', body: 'Choose Nanshan only if the air is clear enough for a distant panorama.' },
        { label: 'Blue hour', title: 'Stay for the lights', body: 'The strongest night view arrives before the sky becomes completely black.' },
        { label: 'Evening', title: 'Finish by the river', body: 'Use one short Nanbin Road section for the widest skyline.' },
      ],
    },
    photoTips: {
      title: 'Bring the right expectations',
      intro: 'A clear forecast matters more than a longer lens.',
      tips: [
        'Blue hour balances sky detail and building lights.',
        'Use a small tripod only where railings and crowds allow.',
        'Brace the phone against a railing for long night exposures.',
        'Check the haze before paying for a distant observation deck.',
      ],
    },
    practical: [
      {
        title: 'Tickets & booking',
        summary: 'Eling Park is free; Nanshan and some decks charge separately.',
        details: [
          'Check current Eling Skywalk reservation rules before setting out.',
          'Nanshan One Tree and observation decks have separate tickets.',
          'Riverfront promenades are generally free.',
        ],
      },
      {
        title: 'Getting around',
        summary: 'Do not treat the viewpoints as one easy walk.',
        details: [
          'Eling is reached by Metro Line 1 or a short taxi.',
          'Nanshan requires a taxi or bus.',
          'Pick one Nanbin Road section rather than trying to cover the full road.',
        ],
      },
      {
        title: 'Weather & timing',
        summary: 'Late afternoon and blue hour are strongest; haze can erase the view.',
        details: [
          'Check visibility before committing to Nanshan.',
          'Eling can close earlier than the surrounding streets.',
          'Keep a riverside or museum backup in wet weather.',
        ],
      },
      {
        title: 'Accessibility',
        summary: 'Riverside paths are easier; hilltop parks and towers include stairs and slopes.',
        details: [
          'Kansheng Tower has stairs.',
          'Nanshan is not directly served by metro.',
          'Choose one viewpoint and one flat river section if mobility is limited.',
        ],
      },
    ],
    nearby: {
      title: 'Continue the city-view itinerary',
      intro: 'These combinations work by taxi or metro; only the riverfront segments are easy on foot.',
      routes: [
        {
          label: 'Route A',
          title: 'Ridge to river',
          description: 'A view sequence that moves from a hilltop park to the south-bank waterfront.',
          stops: [
            { label: 'Eling Park', href: '/attractions/eling-park-nanbin-road/' },
            { label: 'Liziba', href: '/attractions/liziba-monorail-viewpoints/' },
            { label: 'Nanbin Road', href: '/attractions/eling-park-nanbin-road/' },
          ],
        },
        {
          label: 'Route B',
          title: 'Culture and city view',
          description: 'Pair the Three Gorges Museum with a later ridge or river view.',
          stops: [
            { label: 'Three Gorges Museum', href: '/attractions/three-gorges-museum-guide/' },
            { label: 'Eling Park', href: '/attractions/eling-park-nanbin-road/' },
            { label: 'Hongyadong', href: '/attractions/hongyadong-night-crowds/' },
          ],
        },
      ],
    },
    suitability: {
      title: 'Which viewpoint is right for you?',
      intro: 'Choose by time, weather and the kind of view you want.',
      items: [
        {
          label: 'Choose Eling',
          title: 'Park walking and a shorter stop',
          body: 'Best for daylight, trees and a city view close to central Chongqing.',
          tone: 'recommended',
        },
        {
          label: 'Choose Nanshan',
          title: 'The complete night panorama',
          body: 'Best for a clear evening and travellers willing to use taxis.',
          tone: 'recommended',
        },
        {
          label: 'Choose the river',
          title: 'A flexible, low-effort evening',
          body: 'Best when you want bridges, reflections and an easy walk.',
          tone: 'recommended',
        },
      ],
    },
  },

  'kuixinglou-22-story-drop': {
    id: 'kuixinglou-22-story-drop',
    template: 'landmark',
    kicker: 'Vertical city',
    title: 'One Walkway. Two Completely Different Ground Levels.',
    deck:
      'A normal pedestrian link becomes extraordinary when the road below is more than twenty floors away. Kuixinglou is one of the clearest expressions of Chongqing’s stacked city.',
    heroImage: kuixinglouImages.bridgeSquare,
    heroFacts: ['Free public walkway', '30–45 minutes', 'Best in daylight', 'Working hospital complex'],
    story: {
      kicker: 'The 22-story drop',
      title: 'The bridge does not look dramatic until you reach the edge',
      paragraphs: [
        'The walkway connects a traditional square with the opposite office building at what feels like ordinary ground level. Only when you look over the edge does the street far below reveal the height change.',
        'This is not a glass viewing bridge or a theme-park platform. It is a public pedestrian connection attached to a working city complex, including hospital facilities.',
      ],
      images: [kuixinglouImages.bridge, kuixinglouImages.square],
    },
    featureSection: {
      kicker: 'Three photo angles',
      title: 'Read the bridge, the square and the drop separately',
      intro:
        'One image cannot explain everything. Use the three views to show how the walkway works.',
      items: [
        {
          number: '01',
          label: 'The bridge',
          title: 'Show the walkway crossing the gap',
          body:
            'A side view makes the link between the buildings readable and leaves the lower street in the frame.',
          image: kuixinglouImages.bridge,
          note: 'Keep the walking route clear for residents and patients.',
        },
        {
          number: '02',
          label: 'The square',
          title: 'Frame traditional roofs against the towers',
          body:
            'The square combines the heritage-style gate and roofline with modern Chongqing high-rises behind it.',
          image: kuixinglouImages.square,
          note: 'This is the clearest entrance and orientation image.',
        },
        {
          number: '03',
          label: 'The drop',
          title: 'Look down toward the working road',
          body:
            'The traffic and buildings below show why the name “22-story drop” sticks.',
          image: kuixinglouImages.drop,
          note: 'Use railings and barriers; do not lean over for a photo.',
        },
      ],
    },
    timeline: {
      kicker: 'Find the entrance',
      title: 'Look for the gate, not the hospital department',
      intro:
        'The site is embedded in a normal urban complex, so the route matters more than the map pin.',
      items: [
        { label: '01', title: 'Metro to Linjiangmen', body: 'Use Exit 2 and walk about 300 metres toward the hospital complex.' },
        { label: '02', title: 'Find the gate', body: 'Look for the traditional-style 魁星楼 entrance.' },
        { label: '03', title: 'Take the right stairs', body: 'Climb to the square rather than entering the outpatient department.' },
        { label: '04', title: 'Cross and descend', body: 'Walk the bridge, then use the elevator to continue toward Hongyadong.' },
      ],
    },
    photoTips: {
      title: 'Make the height understandable',
      intro: 'Keep one foreground layer and one distant street layer in the same image.',
      tips: [
        'Include the bridge edge, the building façade and the road below.',
        'Use daylight; the drop disappears into shadow after dark.',
        'Avoid staging long portraits that block the public route.',
        'Do not use drones around the hospital or residential buildings.',
      ],
    },
    practical: [
      {
        title: 'Getting there',
        summary: 'Metro Line 2 to Linjiangmen Exit 2, then follow the hospital complex signs.',
        details: [
          'Search for 魁星楼 or 大唐广场.',
          'Do not set the destination to the hospital outpatient entrance.',
          'The public square is reached by stairs on the right side of the gate.',
        ],
      },
      {
        title: 'Opening & cost',
        summary: 'The bridge and square are free public spaces.',
        details: [
          'No ticket or reservation is normally required.',
          'Hospital access rules and temporary barriers can change.',
          'The route takes about 30–45 minutes.',
        ],
      },
      {
        title: 'Etiquette',
        summary: 'This is a working medical and residential area.',
        details: [
          'Keep voices low near hospital areas.',
          'Do not block patients, staff, residents or emergency routes.',
          'Ask before photographing people at work.',
        ],
      },
      {
        title: 'Accessibility',
        summary: 'Short but vertical, with stairs, an exposed bridge and elevator navigation.',
        details: [
          'The walkway can sway slightly underfoot.',
          'The drop is difficult to understand after dark.',
          'Use the elevator route if stairs are difficult, but expect level changes.',
        ],
      },
    ],
    nearby: {
      title: 'Continue the vertical-city walk',
      intro: 'Descend from the complex and use central Chongqing’s changing levels to connect the next stops.',
      routes: [
        {
          label: 'Route A',
          title: 'Bridge to waterfront lights',
          description: 'A short evening route that continues downhill toward the river.',
          stops: [
            { label: 'Kuixinglou', href: '/attractions/kuixinglou-22-story-drop/' },
            { label: 'Hongyadong', href: '/attractions/hongyadong-night-crowds/' },
            { label: 'Jiefangbei', href: '/guides/jiefangbei-guide/' },
          ],
        },
        {
          label: 'Route B',
          title: 'Compare two vertical spaces',
          description: 'Use a taxi or metro to compare Kuixinglou with the older lanes of Shibati.',
          stops: [
            { label: 'Kuixinglou', href: '/attractions/kuixinglou-22-story-drop/' },
            { label: 'Shibati', href: '/attractions/shibati-mountain-trails/' },
            { label: 'Yangtze cableway', href: '/attractions/yangtze-river-cableway-queue/' },
          ],
        },
      ],
    },
    suitability: {
      title: 'Is Kuixinglou right for you?',
      intro: 'The visit is brief and visually unusual, but it is not a conventional attraction.',
      items: [
        {
          label: 'Excellent fit',
          title: 'Urban-space and photography fans',
          body: 'The bridge rewards travellers interested in how Chongqing stacks streets and buildings.',
          tone: 'recommended',
        },
        {
          label: 'Good fit',
          title: 'Short central-city stops',
          body: 'It fits easily between Jiefangbei, Hongyadong and the riverside.',
          tone: 'recommended',
        },
        {
          label: 'Limited fit',
          title: 'Fear of heights or limited stairs',
          body: 'The route is short but the exposed walkway and level changes are central to the visit.',
          tone: 'limited',
        },
      ],
    },
  },

  'three-gorges-museum-guide': {
    id: 'three-gorges-museum-guide',
    template: 'culture',
    kicker: 'Museum guide',
    title: 'Why Spend Two Hours Inside Chongqing’s History?',
    deck:
      'The Three Gorges Museum connects the river, Ba-Yu culture, wartime Chongqing and the modern city. A focused visit gives the rest of your trip much deeper context.',
    heroImage: museumImages.exterior,
    heroFacts: ['Free permanent galleries', '2–3 hours', 'Closed Mondays', 'Bring passport or ID'],
    story: {
      kicker: 'Why visit',
      title: 'The landscape outside makes more sense after the galleries',
      paragraphs: [
        'Chongqing’s rivers, mountain sites and dramatic modern growth are easier to read with historical context. The museum moves from the Three Gorges and early Ba-Yu cultures into the wartime capital, city development and regional traditions.',
        'You do not need to see every exhibition. Choose three or four themes, leave time for the building and People’s Square, and treat the museum as a selective cultural stop.',
      ],
      images: [museumImages.threeGorges, museumImages.baYu],
    },
    featureSection: {
      kicker: 'What will you discover?',
      title: 'Four themes that explain the city',
      intro:
        'Use the themes to choose a highlight route instead of walking every gallery.',
      items: [
        {
          number: '01',
          label: 'The Three Gorges',
          title: 'River geography, boats and the old landscape',
          body:
            'Displays connect the physical gorge, river communities and the transformation of the Yangtze.',
          image: museumImages.threeGorges,
          note: 'Start here for the clearest link to Chongqing’s geography.',
        },
        {
          number: '02',
          label: 'Ba-Yu history',
          title: 'The region before the modern city',
          body:
            'Weapons, pottery and excavated objects introduce the cultures that shaped the Chongqing region.',
          image: museumImages.baYu,
          note: 'Choose a few objects rather than reading every label.',
        },
        {
          number: '03',
          label: 'Modern Chongqing',
          title: 'How the mountain city became a metropolis',
          body:
            'City-history displays show roads, industry, population and the growth of the dense peninsula.',
          image: museumImages.modern,
          note: 'Useful before or after walking the modern waterfront.',
        },
        {
          number: '04',
          label: 'Wartime history',
          title: 'The city’s role in twentieth-century China',
          body:
            'Photographs and documents explain why Chongqing carries a different historical weight from many other Chinese cities.',
          image: museumImages.wartime,
          note: 'Allow time for reading; this section is denser than the river displays.',
        },
      ],
    },
    plans: {
      kicker: 'Choose a visit length',
      title: 'Build a short or deeper museum route',
      intro:
        'The museum is free, but time and attention are limited. Choose the plan before entering.',
      items: [
        {
          label: '90 minutes',
          title: 'Highlights only',
          duration: '1.5 hours',
          body: 'See one river gallery, one archaeology gallery and the modern-city section.',
          steps: ['Three Gorges', 'Ba-Yu highlights', 'Modern Chongqing', 'People’s Square exterior'],
        },
        {
          label: '2–3 hours',
          title: 'The balanced visit',
          duration: '2–3 hours',
          body: 'Add the wartime history and one seasonal or temporary exhibition.',
          steps: ['River displays', 'Archaeology', 'Modern city', 'Wartime history'],
        },
        {
          label: 'Rainy day',
          title: 'Use the museum as the anchor',
          duration: 'Half day',
          body: 'Arrive early, keep lunch flexible and skip the temptation to rush other wet-weather sights.',
          steps: ['Arrive at opening', 'Take a mid-visit break', 'Leave before the late-afternoon crowd'],
        },
      ],
    },
    photoTips: {
      title: 'Photograph the collections carefully',
      intro: 'Follow gallery rules and keep labels and people out of the frame when asked.',
      tips: [
        'Check whether flash and tripods are allowed in each gallery.',
        'Use the building exterior for a clean architectural photo.',
        'Photograph a few objects rather than every display case.',
        'Do not block walkways while composing a shot.',
      ],
    },
    practical: [
      {
        title: 'Admission & ID',
        summary: 'Permanent basic exhibitions are free; carry the passport or ID used for your trip.',
        details: [
          'Security and identity checks still apply.',
          'Temporary exhibitions and branch museums may differ.',
          'Large bags can slow entry; use storage where available.',
        ],
      },
      {
        title: 'Opening hours',
        summary: 'Open 09:00–17:00, with no entry after 16:00; closed Mondays except holidays.',
        details: [
          'Arrive before the final admission time.',
          'Check whether your visit falls on a statutory holiday Monday.',
          'Allow time for security and bag checks.',
        ],
      },
      {
        title: 'Getting there',
        summary: 'The museum sits beside the Great Hall of the People on Renmin Road.',
        details: [
          'Use Metro Line 2 to Zengjiayan or Line 3 to Niujiaotuo and continue toward People’s Square.',
          'Search for 重庆中国三峡博物馆.',
          'Ask a taxi to drop at the museum entrance rather than the shopping area.',
        ],
      },
      {
        title: 'Accessibility',
        summary: 'Mostly indoors, with security checks and long standing or walking sections.',
        details: [
          'Choose the 90-minute route if gallery fatigue is a concern.',
          'Expect school groups and rainy-day crowds.',
          'Take breaks between floors and exhibitions.',
        ],
      },
    ],
    nearby: {
      title: 'Pair history with the city outside',
      intro: 'People’s Square is immediate; the other combinations need a short metro or taxi ride.',
      routes: [
        {
          label: 'Route A',
          title: 'Museum and civic architecture',
          description: 'Stay close for the easiest and most coherent half-day.',
          stops: [
            { label: 'Three Gorges Museum', href: '/attractions/three-gorges-museum-guide/' },
            { label: 'Great Hall of the People', href: '/places/' },
            { label: 'People’s Square', href: '/places/' },
          ],
        },
        {
          label: 'Route B',
          title: 'History into city views',
          description: 'Use the museum as context before returning to Chongqing’s ridges and river.',
          stops: [
            { label: 'Three Gorges Museum', href: '/attractions/three-gorges-museum-guide/' },
            { label: 'Eling Park', href: '/attractions/eling-park-nanbin-road/' },
            { label: 'Liziba', href: '/attractions/liziba-monorail-viewpoints/' },
          ],
        },
      ],
    },
    suitability: {
      title: 'Is the museum right for you?',
      intro: 'The strongest fit depends on curiosity about history and tolerance for gallery time.',
      items: [
        {
          label: 'Excellent fit',
          title: 'History and museum travellers',
          body: 'The collections provide context that enriches the rest of the Chongqing visit.',
          tone: 'recommended',
        },
        {
          label: 'Good fit',
          title: 'Rainy days and slower itineraries',
          body: 'A selective visit works well when outdoor views are unavailable.',
          tone: 'recommended',
        },
        {
          label: 'Plan carefully',
          title: 'Very short trips or young children',
          body: 'Use the 90-minute route and choose only one or two themes.',
          tone: 'consider',
        },
      ],
    },
  },

  '15-best-things-to-do-chongqing': {
    id: '15-best-things-to-do-chongqing',
    template: 'overview',
    kicker: 'First-visit experiences',
    title: '15 Experiences That Make Chongqing Different',
    deck:
      'Use these fifteen visual experiences to choose the right guides. Detailed transport, tickets, routes and timing stay inside each individual attraction page.',
    heroImage: overviewImages.hero,
    heroFacts: ['15 experiences', 'Four trip themes', 'Tap through to full guides', 'Start with three anchors'],
    story: {
      kicker: 'How to use this list',
      title: 'Choose experiences, then open the practical guide',
      paragraphs: [
        'Do not try to collect every item. Choose one iconic city experience, one old-neighborhood walk and one river or cultural view for a strong first visit.',
        'Each card below gives only the visual hook, the time commitment and the route into the full guide.',
      ],
      images: [],
    },
    featureSection: {
      kicker: '',
      title: '',
      intro: '',
      items: [],
    },
    practical: [],
    nearby: {
      title: '',
      intro: '',
      routes: [],
    },
    suitability: {
      title: '',
      intro: '',
      items: [],
    },
    overviewGroups: [
      {
        number: '01',
        title: 'Iconic Chongqing',
        description: 'The images visitors recognize before they arrive.',
        cards: [
          {
            label: 'Night landmark',
            title: 'See Hongyadong at blue hour',
            body: 'Stacked rooftops, river reflections and the full night skyline.',
            duration: '1.5–2.5 hours',
            href: '/attractions/hongyadong-night-crowds/',
            image: overviewImages.hero,
          },
          {
            label: 'City transport',
            title: 'Watch a train pass through a building',
            body: 'The Liziba monorail turns everyday infrastructure into a spectacle.',
            duration: '30–75 minutes',
            href: '/attractions/liziba-monorail-viewpoints/',
            image: lizibaImages.hero,
          },
          {
            label: 'River crossing',
            title: 'Cross the Yangtze above the city',
            body: 'A short shared-cabin ride with bridges, towers and river traffic below.',
            duration: '60–90 minutes with queue',
            href: '/attractions/yangtze-river-cableway-queue/',
            image: cablewayImages.hero,
          },
        ],
      },
      {
        number: '02',
        title: 'Old Chongqing',
        description: 'Stairs, tea courtyards and old commercial streets.',
        cards: [
          {
            label: 'Stair walk',
            title: 'Climb through Shibati after dark',
            body: 'Lanterns, stepped lanes and traditional façades on a Chongqing hillside.',
            duration: '1–3.5 hours',
            href: '/attractions/shibati-mountain-trails/',
            image: shibatiImages.night,
          },
          {
            label: 'Tea and lanes',
            title: 'Settle into a Ciqikou tea courtyard',
            body: 'Old-town roofs, snacks and quieter side streets beside the Jialing River.',
            duration: 'Half day',
            href: '/attractions/ciqikou-vs-longmenhao/',
            image: ciqikouImages.tea,
          },
          {
            label: 'Mountain path',
            title: 'Walk the older Mountain City Trail',
            body: 'Stone steps, walls and neighborhood lanes show old Chongqing at walking pace.',
            duration: '2.5–3.5 hours',
            href: '/attractions/shibati-mountain-trails/',
            image: overviewImages.oldStreet,
          },
        ],
      },
      {
        number: '03',
        title: 'City Views',
        description: 'Choose a quiet ridge, a broad night panorama or the riverfront.',
        cards: [
          {
            label: 'Hilltop park',
            title: 'Look over the city from Eling',
            body: 'A wooded ridge and compact panorama close to central Chongqing.',
            duration: '1–1.5 hours',
            href: '/attractions/eling-park-nanbin-road/',
            image: viewpointImages.eling,
          },
          {
            label: 'Night panorama',
            title: 'See the skyline from Nanshan',
            body: 'The classic view across both rivers after the city lights come on.',
            duration: '2–3 hours',
            href: '/attractions/eling-park-nanbin-road/',
            image: viewpointImages.nanshanNight,
          },
          {
            label: 'Riverfront',
            title: 'Walk one section of Nanbin Road',
            body: 'Bridges, river traffic and the opposite skyline on an easy promenade.',
            duration: '1–2 hours',
            href: '/attractions/eling-park-nanbin-road/',
            image: viewpointImages.nanbinDusk,
          },
          {
            label: 'Two rivers',
            title: 'Find the river confluence',
            body: 'Read the geography that divides Chongqing’s peninsula in one view.',
            duration: '30–60 minutes',
            href: '/attractions/eling-park-nanbin-road/',
            image: viewpointImages.confluence,
          },
        ],
      },
      {
        number: '04',
        title: 'Culture & Vertical City',
        description: 'Understand the history behind the scenery.',
        cards: [
          {
            label: 'River history',
            title: 'Start with the Three Gorges Museum',
            body: 'A focused introduction to the river, archaeology and city development.',
            duration: '2–3 hours',
            href: '/attractions/three-gorges-museum-guide/',
            image: museumImages.threeGorges,
          },
          {
            label: 'Archaeology',
            title: 'Trace the Ba-Yu region through its artifacts',
            body: 'Weapons, pottery and excavated objects bring early regional history into focus.',
            duration: '30–45 minutes',
            href: '/attractions/three-gorges-museum-guide/',
            image: museumImages.baYu,
          },
          {
            label: 'Modern city',
            title: 'Learn how Chongqing became the vertical city',
            body: 'City-history displays connect population, infrastructure and the mountain terrain.',
            duration: '30–60 minutes',
            href: '/attractions/three-gorges-museum-guide/',
            image: museumImages.modern,
          },
          {
            label: 'Wartime capital',
            title: 'See the city’s twentieth-century history',
            body: 'Photographs and documents add depth to the modern skyline outside.',
            duration: '30–45 minutes',
            href: '/attractions/three-gorges-museum-guide/',
            image: museumImages.wartime,
          },
          {
            label: 'Vertical space',
            title: 'Stand on the Kuixinglou walkway',
            body: 'A normal bridge connects two ground levels more than twenty floors apart.',
            duration: '30–45 minutes',
            href: '/attractions/kuixinglou-22-story-drop/',
            image: kuixinglouImages.bridgeSquare,
          },
        ],
      },
    ],
  },
};

export function getEditorialAttraction(articleId: string): AttractionEditorialPage | undefined {
  return editorialAttractions[articleId];
}
