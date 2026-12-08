export type AttractionPhoto = {
  src: string;
  srcset: string;
  alt: string;
  credit: string;
  creditUrl?: string;
  position?: string;
};

export type AttractionExperience = {
  label: string;
  title: string;
  body: string;
  image: AttractionPhoto;
};

export type AttractionBestMoment = {
  time: string;
  title: string;
  body: string;
  fit: string;
  tradeoff: string;
};

export type AttractionPlanItem = {
  summary: string;
  details: string[];
};

export type AttractionPageContent = {
  heroPosition?: string;
  experienceIntro: string;
  experience: AttractionExperience[];
  bestIntro: string;
  bestMoments: AttractionBestMoment[];
  plan: {
    tickets: AttractionPlanItem;
    hours: AttractionPlanItem;
    visitorHelp: AttractionPlanItem;
    accessibility: AttractionPlanItem;
  };
};

const story = (
  name: string,
  alt: string,
  credit: string,
  creditUrl?: string,
  position?: string,
): AttractionPhoto => ({
  src: `/images/attractions/stories/${name}-960.webp`,
  srcset: `/images/attractions/stories/${name}-480.webp 480w, /images/attractions/stories/${name}-960.webp 960w`,
  alt,
  credit,
  creditUrl,
  position,
});

const cablewayPhoto = (
  name: 'p11' | 'p40' | 'p60',
  alt: string,
): AttractionPhoto => ({
  src: `/images/articles/cableway/${name}-960.webp`,
  srcset: `/images/articles/cableway/${name}-480.webp 480w, /images/articles/cableway/${name}-960.webp 960w`,
  alt,
  credit: 'Yangtze River Cableway guide archive',
});

export const attractionPages: Record<string, AttractionPageContent> = {
  '15-best-things-to-do-chongqing': {
    heroPosition: 'center 56%',
    experienceIntro:
      'Chongqing works best when the trip has contrast: one illuminated landmark, one piece of impossible transport and one view that explains the whole city.',
    experience: [
      {
        label: 'Signature night view',
        title: 'See the city stack itself above the river',
        body:
          'Start near Hongyadong before sunset. Stay for the moment the lights come on and the hillside buildings merge into one vertical skyline.',
        image: {
          src: '/images/first-visit/night-hongyadong-960.webp',
          srcset:
            '/images/first-visit/night-hongyadong-480.webp 480w, /images/first-visit/night-hongyadong-960.webp 960w, /images/first-visit/night-hongyadong-1600.webp 1600w',
          alt: "Hongyadong's illuminated stilt buildings and shopfronts after dark",
          credit: 'Chongqing Field Guide archive',
        },
      },
      {
        label: 'City transport',
        title: 'Watch a monorail enter a residential tower',
        body:
          'At Liziba, Line 2 passes through the building rather than around it. The stop is short, visual and best paired with the station ride itself.',
        image: story(
          'liziba-train',
          'A Chongqing Monorail Line 2 train approaching the Liziba apartment building',
          'Unseen China',
          'https://www.unseenchina.com/en/attraction/liziba',
        ),
      },
      {
        label: 'River crossing',
        title: 'Turn a cableway ride into the main event',
        body:
          'The Yangtze River Cableway compresses the city into a three-minute crossing: towers, river traffic, bridges and steep banks on both sides.',
        image: cablewayPhoto(
          'p11',
          'A Yangtze River Cableway cabin crossing above the river and Chongqing rooftops',
        ),
      },
    ],
    bestIntro:
      'Choose the version of Chongqing that matches your available time. The city rewards one strong route more than a checklist of disconnected stops.',
    bestMoments: [
      {
        time: '15:00 to blue hour',
        title: 'The signature first afternoon',
        body:
          'Begin at Jiefangbei, reach Hongyadong before sunset and finish on the riverside as the lights take over.',
        fit: 'First visits, photography and short city stays',
        tradeoff: 'High crowd density after dark, especially on weekends',
      },
      {
        time: 'One full day',
        title: 'Read the vertical city',
        body:
          'Combine Liziba, Eling Park and one river crossing, then return to the peninsula for the evening.',
        fit: 'Travellers who want geography, viewpoints and transport',
        tradeoff: 'Stairs, metro transfers and a long walking day',
      },
      {
        time: 'One extra day',
        title: 'Leave the centre by rail',
        body:
          'Use Wulong, Dazu or Fuling as a full-day contrast to the dense central peninsula.',
        fit: 'Travellers staying three or more nights',
        tradeoff: 'Fixed train times and less flexibility for weather',
      },
    ],
    plan: {
      tickets: {
        summary: 'Most public streets are free; the cableway, museums and day trips vary.',
        details: [
          'Hongyadong, Liziba, Shibati and Jiefangbei can be visited without an admission ticket.',
          'Check the official channel for the cableway, museums, cruises and rail day trips.',
          'Do not treat this index as a live ticket inventory. Open the specific guide before booking.',
        ],
      },
      hours: {
        summary: 'Plan around light, opening days and the final metro rather than a single city-wide schedule.',
        details: [
          'Major outdoor views are strongest from late afternoon through blue hour.',
          'Museums and ticketed transport can close much earlier than the streets around them.',
          'Check each linked guide on the day of travel for closures and last entry.',
        ],
      },
      visitorHelp: {
        summary: 'Keep English and Chinese names, and carry your passport for timed bookings.',
        details: [
          'Save the Chinese place name and the correct district before leaving the hotel.',
          'Use the named metro exit rather than relying on straight-line distance.',
          'A passport may be required for trains, museums, cruises or timed tickets.',
        ],
      },
      accessibility: {
        summary: 'The shortlist ranges from easy station platforms to steep stair districts.',
        details: [
          'Expect slopes, stairs, crowded waterfronts and long underground transfers.',
          'Choose one high-effort stop per half-day and keep a low-effort backup.',
          'Use taxis between steep sites when mobility or heat makes the metro unreliable.',
        ],
      },
    },
  },

  'ciqikou-vs-longmenhao': {
    heroPosition: 'center 54%',
    experienceIntro:
      'These are not interchangeable old streets. Ciqikou is large and commercial; Longmenhao is smaller, steeper and more architectural.',
    experience: [
      {
        label: 'Ciqikou',
        title: 'Tiled roofs, crowded lanes and the Jialing River',
        body:
          'The aerial view explains Ciqikou immediately: dense old roofs, green riverbanks and lanes designed for trade rather than quick sightseeing.',
        image: story(
          'ciqikou-aerial',
          'Aerial view of Ciqikou Ancient Town and its tiled roofs beside the Jialing River',
          'Xinhua',
          'https://english.news.cn/20241010/e7713b62b61243f88e94c8b92e9804ca/c.html',
        ),
      },
      {
        label: 'Street level',
        title: 'Enter through the old-town gate',
        body:
          'The main gate leads directly into the busiest shopping lanes. Arrive early, then climb away from the commercial spine for quieter side streets.',
        image: story(
          'ciqikou-gate',
          'The gate and crowded entrance lanes at Ciqikou Ancient Town',
          'iChongqing',
          'https://www.ichongqing.info/attraction/ciqikou-ancient-town/',
        ),
      },
      {
        label: 'Longmenhao',
        title: 'See the old street from below the bridge',
        body:
          'Longmenhao sits against a hillside beneath the Dongshuimen Bridge. Its appeal comes from layered stairs, terraces and river-framed architecture.',
        image: story(
          'longmenhao-bridge',
          'Historic buildings at Longmenhao Old Street below the Dongshuimen Bridge',
          'iChongqing',
          'https://www.ichongqing.info/attraction/longmenhao-old-street-3/',
        ),
      },
    ],
    bestIntro:
      'Pick Ciqikou for scale and food, Longmenhao for architecture and hillside atmosphere, or use both to compare two very different versions of old Chongqing.',
    bestMoments: [
      {
        time: '08:30 to 10:30',
        title: 'Ciqikou before the tour groups',
        body:
          'The gates, main lanes and riverside edge are calmer early. Use midday for food and side streets rather than a late arrival.',
        fit: 'First-time visitors and shoppers',
        tradeoff: 'Some shops open late; weekend mornings still become busy',
      },
      {
        time: 'Mid-afternoon',
        title: 'Longmenhao toward sunset',
        body:
          'Climb slowly, explore the terraces and stay as the bridge lights begin to appear.',
        fit: 'Photographers and travellers who prefer smaller streets',
        tradeoff: 'Continuous steps and a less convenient final climb',
      },
      {
        time: 'Half day',
        title: 'Compare both in one route',
        body:
          'Start at Ciqikou, transfer across the river and finish at Longmenhao and Nanbin Road.',
        fit: 'Travellers with four to five hours',
        tradeoff: 'A rushed visit misses the quieter side lanes at both places',
      },
    ],
    plan: {
      tickets: {
        summary: 'The public streets are free; shops, performances and museums are separate.',
        details: [
          'No admission ticket is normally needed to walk the main Ciqikou or Longmenhao streets.',
          'Temple spaces, performances, museums and food experiences can charge separately.',
          'Carry a small payment method for shops that do not accept foreign cards directly.',
        ],
      },
      hours: {
        summary: 'Street access is broad, but individual businesses keep different hours.',
        details: [
          'Reach Ciqikou before 10:30 for the easiest walking.',
          'Use Longmenhao from mid-afternoon toward sunset.',
          'Confirm any temple, museum or performance you are specifically planning to see.',
        ],
      },
      visitorHelp: {
        summary: 'Use the Chinese names and keep your passport with any booked activity.',
        details: [
          'Search for 磁器口古镇 and 龙门浩老街·下浩里 rather than English-only labels.',
          'A passport is not normally needed for the public streets.',
          'Keep the hotel address in Chinese when returning after dark.',
        ],
      },
      accessibility: {
        summary: 'Ciqikou has stairs in its side lanes; Longmenhao is a continuous hillside climb.',
        details: [
          'The main Ciqikou lane is comparatively easy, but the quieter lanes are uneven.',
          'Longmenhao involves repeated steps and slopes.',
          'Avoid smooth shoes after rain and shorten the route in heat.',
        ],
      },
    },
  },

  'eling-park-nanbin-road': {
    heroPosition: 'center 54%',
    experienceIntro:
      'Chongqing changes character with elevation. Choose a park ridge, a mountain panorama or the river bank, then let the route move from daylight into the city lights.',
    experience: [
      {
        label: 'Forest ridge',
        title: 'Walk above the city at Eling Park',
        body:
          'The Eling Skywalk threads through dense greenery above buildings and roads, making the city feel both close and unexpectedly quiet.',
        image: story(
          'eling-skywalk',
          "The elevated Eling Skywalk crossing a wooded hillside in Chongqing",
          'iChongqing',
          'https://www.ichongqing.info/2025/11/17/chongqings-next-must-see-attraction-eling-skywalk-opens-to-the-public/',
        ),
      },
      {
        label: 'Classic panorama',
        title: 'Watch the skyline ignite from Nanshan',
        body:
          'Nanshan One Tree looks back across the rivers and the peninsula. The view depends on weather, so keep it for a clearer evening.',
        image: story(
          'nanshan-sunset',
          'Sunset and the central Chongqing skyline seen from Nanshan',
          'iChongqing',
          'https://www.ichongqing.info/2022/08/17/visual-chongqing-sunset-at-nanshan-mountain/',
        ),
      },
      {
        label: 'River level',
        title: 'Finish along the south-bank waterfront',
        body:
          'Nanbin Road gives the peninsula a clean profile. Walk one section rather than trying to cover the entire riverfront.',
        image: story(
          'nanbin-road',
          'The central Chongqing skyline glowing across the Yangtze River from Nanbin Road',
          'iChongqing',
          'https://www.ichongqing.info/2019/06/13/fall-in-love-with-chongqing-at-first-sight/',
          'center 56%',
        ),
      },
    ],
    bestIntro:
      'The best viewpoint is the one that matches the weather. Eling is more intimate, Nanshan is broader and the river bank gives the cleanest skyline.',
    bestMoments: [
      {
        time: 'Late afternoon',
        title: 'Eling in clear weather',
        body:
          'Enter through the correct skywalk gate, allow time for the one-way route and stay for the softening light.',
        fit: 'Walkers and travellers who want fewer crowds',
        tradeoff: 'Kansheng Tower stairs and an earlier closing time',
      },
      {
        time: 'Blue hour',
        title: 'Nanshan for the full panorama',
        body:
          'Arrive before sunset, watch the river turn blue and stay until the towers define the skyline.',
        fit: 'Photographers and first-time visitors',
        tradeoff: 'Taxi dependence, haze and a large evening crowd',
      },
      {
        time: 'After dark',
        title: 'A short Nanbin Road walk',
        body:
          'Choose one well-lit river section and keep dinner nearby instead of treating the road as one compact sight.',
        fit: 'Easy evenings and low-effort itineraries',
        tradeoff: 'Long distances between worthwhile sections',
      },
    ],
    plan: {
      tickets: {
        summary: 'Eling Park is free; the skywalk may require a timed reservation.',
        details: [
          'Confirm the current Eling Skywalk reservation and Monday closure rules before setting out.',
          'Nanshan One Tree and other observation decks can charge separate admission.',
          'Riverfront walks and public promenades are generally free.',
        ],
      },
      hours: {
        summary: 'Daylight, weather and last entry matter more than the time on any single ticket.',
        details: [
          'Start Eling in the late afternoon and leave enough time for Kansheng Tower.',
          'Reach Nanshan before sunset rather than after full darkness.',
          'Avoid hazy evenings if the panorama is the main reason for the trip.',
        ],
      },
      visitorHelp: {
        summary: 'Use Chinese place names and confirm the exact gate or observation deck.',
        details: [
          'Search for 鹅岭公园, 南山一棵树观景台 and 南滨路.',
          'The Eling Skywalk does not start at the same gate as the main park.',
          'Carry your passport if a reservation flow asks for visitor identity details.',
        ],
      },
      accessibility: {
        summary: 'The riverfront is easier; Eling and Nanshan both involve slopes or stairs.',
        details: [
          'Kansheng Tower has stairs and no elevator.',
          'Nanshan is easiest by taxi, not a direct metro connection.',
          'Choose one cluster per evening and keep a flat riverside backup.',
        ],
      },
    },
  },

  'hongyadong-night-crowds': {
    heroPosition: 'center 58%',
    experienceIntro:
      'Hongyadong is best understood as a piece of topography, not a single building. The lights, river and stacked street levels matter more than the shops inside.',
    experience: [
      {
        label: 'The façade',
        title: 'See the stacked silhouette from below',
        body:
          'The classic view compresses timber façades, warm windows and roof lines into one vertical wall above the Jialing River.',
        image: story(
          'hongyadong-night',
          "Hongyadong's illuminated stilt buildings stacked above the Jialing River",
          'CGTN',
          'https://news.cgtn.com/news/2024-02-12/Live-Captivating-night-view-of-Hongya-Cave-in-Chongqing-Ep-5-1r88Xn8TEIg/p.html',
        ),
      },
      {
        label: 'Across the river',
        title: 'Step back for the skyline view',
        body:
          'From the south bank, the waterfront and towers read as one composition. The wider angle is often clearer than the crowded plaza below.',
        image: story(
          'hongyadong-river',
          'The illuminated Hongyadong waterfront and central Chongqing skyline across the river',
          'CGTN',
          'https://news.cgtn.com/news/2024-07-20/Jialing-River-night-view-in-Chongqing-1voi9OcNH0s/p.html',
        ),
      },
      {
        label: 'Inside the complex',
        title: 'Walk one level, then leave',
        body:
          'Inside, the site becomes a busy commercial complex. Choose one short route for atmosphere rather than trying to cover every level.',
        image: story(
          'hongyadong-night',
          "Hongyadong's illuminated stilt buildings stacked above the Jialing River",
          'CGTN',
          'https://news.cgtn.com/news/2024-02-12/Live-Captivating-night-view-of-Hongya-Cave-in-Chongqing-Ep-5-1r88Xn8TEIg/p.html',
        ),
      },
    ],
    bestIntro:
      'Arrive before the lights peak, choose your viewpoint first and treat the interior as a short add-on rather than the main destination.',
    bestMoments: [
      {
        time: '30 to 40 minutes before sunset',
        title: 'Blue hour from the waterfront',
        body:
          'The sky still holds detail while the buildings begin to glow. Move away from the lowest plaza for the strongest angle.',
        fit: 'First visits and photography',
        tradeoff: 'The paths fill quickly after the lights come on',
      },
      {
        time: 'After 20:00',
        title: 'The full night skyline',
        body:
          'Use the south bank for a wider skyline or Qiansimen Bridge for an elevated view.',
        fit: 'Travellers who prefer the complete city composition',
        tradeoff: 'Very high crowds near the complex and road traffic',
      },
      {
        time: 'A wet evening',
        title: 'Shorten the route and use taxis',
        body:
          'Rain intensifies reflections but makes steps and waterfront paving slippery. Choose one indoor stop and one covered viewpoint.',
        fit: 'Travellers with a flexible evening',
        tradeoff: 'Umbrellas, wet stairs and slower road movement',
      },
    ],
    plan: {
      tickets: {
        summary: 'The public waterfront and complex are generally free to enter.',
        details: [
          'Shops, restaurants, river cruises and ticketed activities charge separately.',
          'No admission booking is normally required for the outdoor Hongyadong view.',
          'Confirm the boarding pier and ticket rules before booking a river cruise.',
        ],
      },
      hours: {
        summary: 'The lights are the main schedule; individual shops close independently.',
        details: [
          'Arrive before sunset rather than after full darkness.',
          'The busiest window is commonly 19:00 to 21:00 on weekends and holidays.',
          'Do not rely on one closing time for the whole commercial complex.',
        ],
      },
      visitorHelp: {
        summary: 'Use the Chinese name and plan separate pins for the view and your next stop.',
        details: [
          'Search for 洪崖洞 and add 千厮门大桥 or 南滨路 for the wider views.',
          'A passport is not normally needed for the public waterfront.',
          'Keep a taxi pickup point away from the densest part of the complex.',
        ],
      },
      accessibility: {
        summary: 'Expect slopes, stairs, dense crowds and several disconnected street levels.',
        details: [
          'The lowest riverside route is not the same level as Jiabin Road.',
          'Allow extra time with children, older travellers or a stroller.',
          'Avoid smooth shoes in rain and keep luggage small.',
        ],
      },
    },
  },

  'kuixinglou-22-story-drop': {
    heroPosition: 'center 50%',
    experienceIntro:
      'Kuixinglou is a short, strange piece of urban navigation. Its impact comes from crossing a normal walkway and realizing that the street below is 22 floors away.',
    experience: [
      {
        label: 'The walkway',
        title: 'Cross the ordinary bridge with an impossible drop',
        body:
          'The link looks like a standard pedestrian connection until you reach the edge and see the tower floors beneath it.',
        image: story(
          'kuixinglou-walkway',
          'The pedestrian bridge and courtyard at Kuixinglou in central Chongqing',
          'Unseen China',
          'https://www.unseenchina.com/en/attraction/kuixing-building',
        ),
      },
      {
        label: 'The entrance',
        title: 'Look for the gate, not the hospital',
        body:
          'The way in reads like part of the hospital complex. The traditional gate and stairs on the right matter more than a generic map pin.',
        image: story(
          'kuixinglou-entrance',
          'The entrance gate to Kuixinglou beside the hospital complex in Chongqing',
          'Unseen China',
          'https://www.unseenchina.com/en/attraction/kuixing-building',
        ),
      },
      {
        label: 'The continuation',
        title: 'Take the elevator down toward Hongyadong',
        body:
          'The experience continues through the building. Descend by elevator, step out at street level and walk toward the river.',
        image: story(
          'hongyadong-night',
          "Hongyadong's illuminated buildings after continuing downhill from Kuixinglou",
          'CGTN',
          'https://news.cgtn.com/news/2024-02-12/Live-Captivating-night-view-of-Hongya-Cave-in-Chongqing-Ep-5-1r88Xn8TEIg/p.html',
        ),
      },
    ],
    bestIntro:
      'Go in daylight, keep the visit short and respect that the square remains part of a working hospital complex.',
    bestMoments: [
      {
        time: '15:00 to 17:30',
        title: 'Daylight for the vertical drop',
        body:
          'Late-afternoon light reveals the street below and gives the walkway enough shadow to read its height.',
        fit: 'First visits and quick photo stops',
        tradeoff: 'The walkway is exposed and can move slightly',
      },
      {
        time: '30 minutes total',
        title: 'A compact city-mechanics stop',
        body:
          'Enter, cross the walkway, take one photograph and descend by elevator.',
        fit: 'Travellers connecting Hongyadong and Jiefangbei',
        tradeoff: 'Little to do beyond the spatial experience',
      },
      {
        time: 'Evening route',
        title: 'Finish at the river lights',
        body:
          'Pair Kuixinglou with Hongyadong after descending through the building.',
        fit: 'A short half-day in central Chongqing',
        tradeoff: 'Darkness hides the drop, so visit Kuixinglou first',
      },
    ],
    plan: {
      tickets: {
        summary: 'The square and pedestrian link are free public spaces.',
        details: [
          'No ticket office or timed admission is involved.',
          'Shops and food nearby are separate businesses.',
          'Do not confuse the office-building entrance with a paid observation deck.',
        ],
      },
      hours: {
        summary: 'Visit in daylight; the route is short and has no fixed attraction schedule.',
        details: [
          'Late afternoon is easier for photography than full darkness.',
          'Hospital access and barriers can change without notice.',
          'Keep the visit to about 30 to 45 minutes.',
        ],
      },
      visitorHelp: {
        summary: 'Search for 魁星楼 or 大唐广场 and follow the stairs on the right.',
        details: [
          'Do not navigate to the hospital outpatient entrance.',
          'The site is inside a working medical complex, so keep noise low.',
          'Show the Chinese name to a taxi driver instead of relying on an English label.',
        ],
      },
      accessibility: {
        summary: 'Short but steep: stairs, an exposed walkway and elevator navigation.',
        details: [
          'The walkway is an ordinary pedestrian route, not a glass viewing bridge.',
          'Do not block residents, patients or medical staff for photographs.',
          'After dark, the height and street below are difficult to see.',
        ],
      },
    },
  },

  'liziba-monorail-viewpoints': {
    heroPosition: 'center 52%',
    experienceIntro:
      'Liziba is a five-minute phenomenon surrounded by a full transit stop. The best visit combines the roadside view, the station itself and one short ride on Line 2.',
    experience: [
      {
        label: 'The building',
        title: 'Watch the train pass through the tower',
        body:
          'Line 2 enters the residential building on the upper floors. The street-level platform gives the clearest sense of scale.',
        image: story(
          'liziba-train',
          'A Chongqing Monorail Line 2 train approaching the Liziba apartment building',
          'Unseen China',
          'https://www.unseenchina.com/en/attraction/liziba',
        ),
      },
      {
        label: 'Street platform',
        title: 'Use the marked viewing area',
        body:
          'The platform is free, busy and beside a working road. Stay behind the barriers and let the crowd thin between trains.',
        image: story(
          'liziba-platform',
          'Visitors at the street-level Liziba monorail viewing area in Chongqing',
          'Unseen China',
          'https://www.unseenchina.com/en/attraction/liziba',
        ),
      },
      {
        label: 'The ride',
        title: 'Board the train instead of only photographing it',
        body:
          'Inside the station, the route becomes a hillside railway with river views. Ride one stop and return if time allows.',
        image: story(
          'liziba-river',
          'A river and city view from the Chongqing Monorail Line 2 near Liziba',
          'Unseen China',
          'https://www.unseenchina.com/en/attraction/liziba',
        ),
      },
    ],
    bestIntro:
      'The train comes frequently, so avoid overplanning. Pick a calmer light window and use the ride as transport rather than a separate attraction.',
    bestMoments: [
      {
        time: '08:00 to 10:00',
        title: 'Morning trains and softer light',
        body:
          'The platform is easier before the afternoon tour flow, while Line 2 remains busy with commuters.',
        fit: 'Quick photo stops and early city routes',
        tradeoff: 'Rush-hour station crowds',
      },
      {
        time: 'Late afternoon',
        title: 'Golden light along the viaduct',
        body:
          'The building and rails pick up warmer light, but this is also the busiest leisure window.',
        fit: 'Photographers staying nearby',
        tradeoff: 'Small viewing area and more waiting for an open view',
      },
      {
        time: '45 to 75 minutes',
        title: 'Platform plus one train ride',
        body:
          'Watch one arrival, enter the station and continue along Line 2 toward Eling.',
        fit: 'First visits and families',
        tradeoff: 'The train itself passes in seconds, not minutes',
      },
    ],
    plan: {
      tickets: {
        summary: 'The street platform is free; a metro ticket is needed to enter or ride.',
        details: [
          'No admission ticket is required for the roadside viewpoint.',
          'Use the metro payment method that already works for you.',
          'Do not pay unofficial guides for access to the public platform.',
        ],
      },
      hours: {
        summary: 'The street platform is outdoors; station hours follow the metro network.',
        details: [
          'Trains pass frequently through the day.',
          'Morning and late afternoon are more comfortable than midday heat.',
          'Follow current barriers and staff directions around the platform.',
        ],
      },
      visitorHelp: {
        summary: 'Search for 李子坝观景平台 and use the station name 李子坝 for transit.',
        details: [
          'Some exits open at different building levels, so follow station signs.',
          'The Chinese station name is more reliable than an English map pin.',
          'Keep your metro card or QR code ready for the return trip.',
        ],
      },
      accessibility: {
        summary: 'Generally easy, with lifts or stairs in the station and a short uphill approach.',
        details: [
          'The viewing platform is small and can become crowded.',
          'Do not stand in the road for photographs.',
          'The station has several levels; allow time to find the correct exit.',
        ],
      },
    },
  },

  'shibati-mountain-trails': {
    heroPosition: 'center 62%',
    experienceIntro:
      'Shibati and the Mountain City Trail tell different versions of the same hillside. One is rebuilt and theatrical; the other follows older lanes, walls and stair routes.',
    experience: [
      {
        label: 'Shibati',
        title: 'See the old-street quarter after dark',
        body:
          'Shibati is at its most photogenic when the timber façades and stepped lanes are lit, but the route remains a working commercial district.',
        image: story(
          'shibati-night',
          "Shibati's stepped lanes and traditional buildings illuminated at night",
          "People's Daily",
          'http://pic.people.com.cn/n1/2024/0206/c1016-40174304.html',
        ),
      },
      {
        label: 'Daytime street',
        title: 'Walk downhill through the historical quarter',
        body:
          'Daylight makes the reconstruction easier to read and the stairs easier to see. Enter from the upper side for the simpler direction.',
        image: story(
          'shibati-street',
          'The Shibati street sign and stepped pedestrian lanes in Chongqing',
          'Chongqing Daily',
          'https://app.cqrb.cn/yingxiang/tuji/2025-10-12/2442410_pc.html',
        ),
      },
      {
        label: 'Mountain City Trail',
        title: 'Continue into rougher lanes and old walls',
        body:
          'The Mountain City Trail feels less polished than Shibati. Side stairs, courtyard entrances and wall sections carry more of the historic environment.',
        image: story(
          'mountain-city-trail',
          'A narrow stone lane and old buildings along the Mountain City Trail in Chongqing',
          'Sina News',
          'https://k.sina.com.cn/article_5228072440_1379e0df800100zlj7.html',
        ),
      },
    ],
    bestIntro:
      'Choose the direction before you start. Starting high and walking down is easier on the knees and keeps the city views in front of you.',
    bestMoments: [
      {
        time: '08:30 to 11:00',
        title: 'Downhill through both quarters',
        body:
          'Start near Qixinggang and descend through the Mountain City Trail into central Chongqing.',
        fit: 'Travellers who want fewer stairs against gravity',
        tradeoff: 'Some shops and museums are still closed',
      },
      {
        time: 'After 16:00',
        title: 'Late light and illuminated lanes',
        body:
          'Begin with the trail while visibility is good, then end at Shibati as the lights come on.',
        fit: 'Photographers and evening walkers',
        tradeoff: 'More crowds and less recovery time before dark',
      },
      {
        time: 'Wet weather',
        title: 'Shorten the route',
        body:
          "Choose Shibati's easier main route and skip exposed side stairs when the stone is wet.",
        fit: 'Flexible city days',
        tradeoff: 'The Mountain City Trail loses much of its appeal in heavy rain',
      },
    ],
    plan: {
      tickets: {
        summary: 'The public stair routes are free; shops, museums and teahouses charge separately.',
        details: [
          'No ticket is normally needed to walk Shibati or the Mountain City Trail.',
          'Some small museums and experiences have separate hours and admission.',
          'Carry a small payment method for tea, snacks and shop entries.',
        ],
      },
      hours: {
        summary: 'Outdoor routes stay accessible, but businesses and small venues do not.',
        details: [
          'Start early or after 16:00 to avoid the strongest heat.',
          'Avoid polished stone steps in rain.',
          'Do not assume every shop, museum or teahouse is open on weekdays.',
        ],
      },
      visitorHelp: {
        summary: 'Use separate Chinese pins for Shibati and the Mountain City Trail entrance.',
        details: [
          'Search for 十八梯 A区入口 for the main Shibati entrance.',
          'Search for 山城巷 for the upper Mountain City Trail route.',
          'Do not navigate to a generic 山城步道 pin that places you at the bottom.',
        ],
      },
      accessibility: {
        summary: 'Moderate to strenuous, with hundreds of uneven steps and few shortcuts.',
        details: [
          'The Shibati escalators help but do not remove the stairs.',
          'The Mountain City Trail includes exposed and uneven sections.',
          'Wear shoes with grip and carry water in warm weather.',
        ],
      },
    },
  },

  'three-gorges-museum-guide': {
    heroPosition: 'center 54%',
    experienceIntro:
      'This museum gives Chongqing historical depth before or after the viewpoints. The strongest visit is selective: a few galleries, the building and the civic square around it.',
    experience: [
      {
        label: 'The building',
        title: 'Start outside at the museum gate',
        body:
          'The monumental entrance and blue-glass roof sit beside the Great Hall of the People. Read the building before entering the galleries.',
        image: story(
          'museum-gate',
          "The entrance sign and curved façade of the Chongqing China Three Gorges Museum",
          'iChongqing',
          'https://www.ichongqing.info/attraction/chongqing-china-three-gorges-museum/',
        ),
      },
      {
        label: 'The galleries',
        title: 'Move through the city layer by layer',
        body:
          "The permanent exhibitions connect the Three Gorges, early Ba-Yu culture, wartime Chongqing and the city's rapid modern transformation.",
        image: story(
          'museum-hall',
          'A spacious interior hall inside the Chongqing China Three Gorges Museum',
          'iChongqing',
          'https://www.ichongqing.info/attraction/chongqing-china-three-gorges-museum/',
        ),
      },
      {
        label: 'The collection',
        title: 'Slow down for one object',
        body:
          'A focused stop often works better than trying to see every exhibition. Choose one period or collection and give it time.',
        image: story(
          'museum-collection',
          'A historic artifact displayed in the Chongqing China Three Gorges Museum',
          'iChongqing',
          'https://www.ichongqing.info/attraction/chongqing-china-three-gorges-museum/',
        ),
      },
    ],
    bestIntro:
      'Use the museum as context for the rest of the city. A focused two-hour visit connects better to the streets and viewpoints outside than a rushed full building sweep.',
    bestMoments: [
      {
        time: '09:00 to 10:30',
        title: 'Weekday opening window',
        body:
          'Arrive after the first security queue and before school groups and tour buses build.',
        fit: 'First-time visitors and rainy days',
        tradeoff: 'An early start and the risk of Monday closure',
      },
      {
        time: '2 to 3 hours',
        title: 'A selective highlights visit',
        body:
          "Choose three or four galleries, then walk through People's Square and the Great Hall exterior.",
        fit: 'Travellers pairing the museum with central Chongqing',
        tradeoff: 'Not enough time for every temporary exhibition',
      },
      {
        time: 'Rainy afternoon',
        title: 'Use the museum as the weather plan',
        body:
          'Build the day around the museum rather than arriving as an afterthought when every other visitor has the same idea.',
        fit: 'Flexible itineraries',
        tradeoff: 'More school groups, families and crowded galleries',
      },
    ],
    plan: {
      tickets: {
        summary: 'The permanent basic exhibitions are free; branch museums differ.',
        details: [
          'No paid ticket is normally required for the permanent basic exhibitions.',
          'Temporary exhibitions and branch museums can have separate rules.',
          'Carry the passport or ID used for your trip for security checks.',
        ],
      },
      hours: {
        summary: 'Open 09:00 to 17:00; no entry after 16:00; closed Mondays except holidays.',
        details: [
          'Arrive before 16:00 or you will miss admission.',
          'Check whether your visit date is a statutory holiday Monday.',
          'Allow extra time for ID checks, security and bag storage.',
        ],
      },
      visitorHelp: {
        summary: 'Use the Chinese museum name and carry your passport for security.',
        details: [
          'Search for 重庆中国三峡博物馆 or 重庆市渝中区人民路236号.',
          'Ask to be dropped at the museum entrance, not the shopping area around the Great Hall.',
          'Current reservation rules can change; confirm the official notice before travel.',
        ],
      },
      accessibility: {
        summary: 'Mostly indoors and relatively easy, with security and crowded gallery slowdowns.',
        details: [
          'Large bags can slow entry; use the available storage service.',
          'The museum involves standing and walking for two to three hours.',
          'Choose a highlights route if stairs, crowds or gallery fatigue are a concern.',
        ],
      },
    },
  },

  'yangtze-river-cableway-queue': {
    heroPosition: 'center 46%',
    experienceIntro:
      'The cableway is short by design. Its value comes from the crossing itself: a working transport line suspended above the river with the city unrolling beneath the cabin.',
    experience: [
      {
        label: 'The crossing',
        title: 'Watch the skyline open around the cabin',
        body:
          'The ride is brief, so stay near the window and look forward rather than trying to photograph every direction at once.',
        image: cablewayPhoto(
          'p11',
          'A Yangtze River Cableway cabin crossing above the river with Chongqing behind it',
        ),
      },
      {
        label: 'Inside the cabin',
        title: 'See the river through moving steel and glass',
        body:
          'Each cabin carries a crowd, and the best view changes as the line moves. Keep bags close and let the crossing happen.',
        image: cablewayPhoto(
          'p60',
          'The view through the Yangtze River Cableway cabin toward the river and skyline',
        ),
      },
      {
        label: 'After dark',
        title: 'Ride when the riverbanks are lit',
        body:
          'Evening turns the crossing into a moving viewpoint over illuminated roads, bridges and towers.',
        image: cablewayPhoto(
          'p40',
          'The Yangtze River Cableway cabin illuminated above the night-time Chongqing riverfront',
        ),
      },
    ],
    bestIntro:
      'Daytime is better for city detail, golden hour is best for photography and the night crossing is the most dramatic if you accept a darker view.',
    bestMoments: [
      {
        time: 'Daytime',
        title: 'Understand the working river',
        body:
          'Use the crossing as transport and watch the banks, bridges and buildings change with the light.',
        fit: 'First-time visitors and families',
        tradeoff: 'Less dramatic than the illuminated evening view',
      },
      {
        time: 'Golden hour',
        title: 'The strongest photographic window',
        body:
          'Arrive before the sun drops and allow queue time so you do not miss the light.',
        fit: 'Photographers',
        tradeoff: 'Demand and queues can rise sharply',
      },
      {
        time: 'After dark',
        title: 'A night crossing above the river',
        body:
          'The city lights become the subject. Keep expectations realistic about reflections and movement inside the cabin.',
        fit: 'Evening routes and short city stays',
        tradeoff: 'High demand, reflections and less visible landscape detail',
      },
    ],
    plan: {
      tickets: {
        summary: 'Use the official booking channel and expect timed entry when demand is high.',
        details: [
          'Confirm the current ticket type, price and one-way or return rules on the official channel.',
          'Book a timed slot when available instead of arriving without a plan on holidays.',
          'Do not buy from unofficial sellers or assume every travel platform has live inventory.',
        ],
      },
      hours: {
        summary: 'Operating times, maintenance and last boarding change by season.',
        details: [
          'Check the official notice for the same-day operating window.',
          'Allow 60 to 90 minutes for the queue and crossing during busy periods.',
          'Keep a metro or riverside alternative if service is suspended.',
        ],
      },
      visitorHelp: {
        summary: 'Search for 长江索道 and keep passport details ready for booking.',
        details: [
          'North station is near Xiaoshizi Metro Exit 5; the south station is near Shangxinjie Exit 2.',
          'Enter names and passport numbers exactly as shown in the passport.',
          'Screenshot the booking and know which station your slot starts from.',
        ],
      },
      accessibility: {
        summary: 'Expect queues, a shared moving cabin and possible stairs or lifts.',
        details: [
          'The crossing is short but boarding and disembarking can feel rushed.',
          'Keep bags close and use the staffed lane if you need more time.',
          'Check current lift and step access at the station on the day.',
        ],
      },
    },
  },

  'jiefangbei-guide': {
    heroPosition: 'center 52%',
    experienceIntro:
      'Jiefangbei is more useful as an orientation point than as a single monument. The tower, pedestrian streets, food lanes and steep approaches work together as one city-centre visit.',
    experience: [
      {
        label: 'The monument',
        title: 'Start at the centre of modern Chongqing',
        body:
          'The clock tower is modest at street level, but it anchors a dense pedestrian district and gives first-time visitors a reliable meeting point.',
        image: story(
          'jiefangbei-square',
          'The Jiefangbei monument and pedestrian square surrounded by Chongqing towers',
          'iChongqing',
          'https://www.ichongqing.info/attraction/jiefangbei-pedestrian-street/',
        ),
      },
      {
        label: 'Street detail',
        title: 'Look up before the towers compress the view',
        body:
          'The monument is surrounded by glass offices, shopping centres and hotel towers. Step back across the square to read its scale.',
        image: story(
          'jiefangbei-monument',
          'A close view of the Jiefangbei clock tower and surrounding commercial buildings',
          'iChongqing',
          'https://www.ichongqing.info/attraction/jiefangbei-pedestrian-street/',
        ),
      },
      {
        label: 'After dark',
        title: 'Use the lights to orient the walking route',
        body:
          'At night the district becomes brighter and busier. Use the tower as a fixed point before descending toward Hongyadong.',
        image: story(
          'jiefangbei-night',
          'The illuminated Jiefangbei district and clock tower at night',
          'iChongqing',
          'https://www.ichongqing.info/attraction/jiefangbei-pedestrian-street/',
        ),
      },
    ],
    bestIntro:
      'Use the morning for orientation and the evening for lights. The district is compact, but slopes and crowds make the edges slower than the map suggests.',
    bestMoments: [
      {
        time: '08:00 to 10:00',
        title: 'Orientation before the crowds',
        body:
          'See the monument, check the metro exits and walk the main streets before the shopping traffic peaks.',
        fit: 'First mornings and hotel-area orientation',
        tradeoff: 'Some shops and food stalls are still quiet or closed',
      },
      {
        time: 'Lunch to afternoon',
        title: 'Food street and city walk',
        body:
          'Use Bayi Food Street for a snack stop, then continue toward Hongyadong, Kuixinglou or Shibati.',
        fit: 'Travellers who want one compact city-centre day',
        tradeoff: 'More heat, crowds and standing during meal times',
      },
      {
        time: 'After 19:00',
        title: 'Lights and the downhill route',
        body:
          'Return for the illuminated streets and walk downhill toward the Jialing River.',
        fit: 'Evening photography and night routes',
        tradeoff: 'The busiest pavements and slowest taxi pickup points',
      },
    ],
    plan: {
      tickets: {
        summary: 'The monument and public pedestrian streets are free.',
        details: [
          'Food, shopping and paid attractions nearby are separate.',
          'No booking is needed to walk through the district.',
          'Keep small payments ready for food stalls that may not handle foreign cards.',
        ],
      },
      hours: {
        summary: 'The district operates all day, but shops, lights and crowds peak in the evening.',
        details: [
          'Morning is best for orientation and an uncrowded monument view.',
          'After 19:00 the lights and shopping crowd build quickly.',
          'Individual shops and food stalls keep different hours.',
        ],
      },
      visitorHelp: {
        summary: 'Search for 解放碑 or 人民解放纪念碑 and use the named metro exits.',
        details: [
          'Linjiangmen Exit 1 is the shortest approach to the monument.',
          'A passport is not normally needed for the public streets.',
          'Keep the Chinese hotel address ready for taxis after dark.',
        ],
      },
      accessibility: {
        summary: 'Mostly easy pedestrian streets, with steps and slopes at the district edges.',
        details: [
          'Routes toward Hongyadong and Kuixinglou drop or climb through multiple levels.',
          'Use the metro lifts where available.',
          'Allow extra time for crowded pavements at night.',
        ],
      },
    },
  },

  'dazu-rock-carvings-day-trip': {
    heroPosition: 'center 48%',
    experienceIntro:
      'Dazu is a full-day archaeological visit, not a quick photo stop. The strongest route gives Baodingshan time, then treats Beishan as a separate, quieter chapter.',
    experience: [
      {
        label: 'Baodingshan',
        title: 'Read the carvings as one continuous scene',
        body:
          'At Baodingshan, figures, landscape and narrative are carved into a single horseshoe-shaped setting. Move slowly and look beyond the largest central figures.',
        image: story(
          'dazu-baodingshan',
          'Detailed Buddhist rock carvings at Baodingshan in Dazu',
          'iChongqing',
          'https://www.ichongqing.info/attraction/dazu-rock-carvings/',
        ),
      },
      {
        label: 'Scale',
        title: 'Notice the reclining Buddha within the cliff',
        body:
          'The reclining figure is part of the rock face rather than a freestanding monument. Step back to understand how the carving follows the cliff.',
        image: story(
          'dazu-reclining',
          'The reclining Buddha carving at the Dazu Rock Carvings',
          'iChongqing',
          'https://www.ichongqing.info/attraction/dazu-rock-carvings/',
        ),
      },
      {
        label: 'Craft',
        title: 'Zoom in on hands, faces and carved texture',
        body:
          'The smaller details carry much of the site’s character. Look for preserved pigment, layered robes and dense figure groups.',
        image: story(
          'dazu-goddess',
          'A thousand-armed carved figure at the Dazu Rock Carvings',
          'iChongqing',
          'https://www.ichongqing.info/attraction/dazu-rock-carvings/',
        ),
      },
    ],
    bestIntro:
      'Take the earliest practical train and keep the site order simple. Dazu rewards patience more than squeezing both major sites into a rushed afternoon.',
    bestMoments: [
      {
        time: 'Weekday morning',
        title: 'Baodingshan first',
        body:
          'Arrive at opening time, use the shuttle from Dazu South and give the main site four hours or more.',
        fit: 'First visits and photography',
        tradeoff: 'An early train and a tightly timed return',
      },
      {
        time: 'Afternoon',
        title: 'Add Beishan only if time allows',
        body:
          'Beishan is quieter and more intimate. Treat it as a second site, not a quick substitute for Baodingshan.',
        fit: 'Travellers staying overnight or starting very early',
        tradeoff: 'More transfers and a later return to Chongqing',
      },
      {
        time: 'Rainy or hot day',
        title: 'Use the covered niches selectively',
        body:
          'The rock shelters help with light rain, but exposed paths and stairs still require care.',
        fit: 'Flexible itineraries',
        tradeoff: 'Slippery stone and reduced visibility on some paths',
      },
    ],
    plan: {
      tickets: {
        summary: 'Baodingshan, Beishan and the combined ticket are sold separately.',
        details: [
          'The 2026 peak reference prices are ¥115 for Baodingshan, ¥70 for Beishan and ¥140 combined.',
          'Buy through the official scenic-area channel and confirm the current season.',
          'Keep the passport or ID used for the booking available at entry.',
        ],
      },
      hours: {
        summary: 'Both sites have separate last-entry rules; build the day around an early train.',
        details: [
          'Check the official opening and last-entry time for your date.',
          'Do not plan Beishan after the final shuttle or without a confirmed return.',
          'Allow 20 to 30 minutes between Dazu South and the visitor centre.',
        ],
      },
      visitorHelp: {
        summary: 'Book the train and scenic-area entry in advance, and keep both QR codes offline.',
        details: [
          'Use the Chinese names 大足石刻, 宝顶山 and 北山.',
          'Passport details may be required for rail and ticket bookings.',
          'Keep the Dazu South return time visible during the day.',
        ],
      },
      accessibility: {
        summary: 'Moderate, with uneven stone paths, stairs and exposed sections.',
        details: [
          'Baodingshan is not fully step-free.',
          'Wear shoes with grip and carry water outside the main visitor areas.',
          'Reduce the route if stairs, heat or crowds are a concern.',
        ],
      },
    },
  },

  'fuling-816-day-trip': {
    heroPosition: 'center 52%',
    experienceIntro:
      'The 816 project is experienced at the scale of infrastructure: tunnels, chambers, industrial markings and cold concrete. The guided route turns that scale into the visit.',
    experience: [
      {
        label: 'Underground',
        title: 'Move through a city built inside the mountain',
        body:
          'The tour follows long tunnel systems and enormous chambers carved for a secret nuclear project that was never completed as planned.',
        image: story(
          'fuling-tunnel',
          'A lit tunnel inside the Fuling 816 underground nuclear project',
          'iChongqing',
          'https://www.ichongqing.info/2021/08/11/the-816-project-exploring-the-largest-known-artificial-cavern-in-the-world-centennial-milestones%e2%91%a6/',
        ),
      },
      {
        label: 'Landscape',
        title: 'See where the mountain hides the project',
        body:
          'The entrance gives little away. The surrounding wooded cliffs and river country explain why the location was chosen.',
        image: story(
          'fuling-mountains',
          'Forested cliffs and river scenery in the Fuling and Wuling Mountain region',
          'iChongqing',
          'https://www.ichongqing.info/2020/10/22/fuling-allowing-viewers-fully-feel-the-charm-through-its-scenic-views/',
        ),
      },
    ],
    bestIntro:
      'Arrive on an early train and keep the day focused on 816. The three-hour guided route is the anchor; extra Fuling stops only work with a longer stay.',
    bestMoments: [
      {
        time: 'Morning tour',
        title: 'Inside before the day warms up',
        body:
          'The tunnels remain cool, but the walk is long. An earlier slot leaves more buffer for the shuttle and return train.',
        fit: 'First visits and engineering-history travellers',
        tradeoff: 'A fixed departure and little flexibility if the train is delayed',
      },
      {
        time: 'Three hours',
        title: 'Stay with the guided route',
        body:
          'Follow the group through the major chambers and listen for the contrast between the original plan and what was built.',
        fit: 'Travellers interested in industrial scale',
        tradeoff: 'Dim light, stairs, concrete floors and claustrophobic sections',
      },
      {
        time: 'Extra day',
        title: 'Pair with Wuling Mountain or Baiheliang',
        body:
          'Use a second day rather than forcing another major Fuling sight into the 816 timetable.',
        fit: 'Overnight or slow-travel itineraries',
        tradeoff: 'More transfers and limited late transport',
      },
    ],
    plan: {
      tickets: {
        summary: 'The reference ticket is ¥155 including shuttle and elevator, with timed entry.',
        details: [
          'Confirm the current ticket and timed-entry slot through the official channel.',
          'The direct shuttle from Fuling North is tied to scenic-area ticketing.',
          'Keep the passport or ID used for the booking available.',
        ],
      },
      hours: {
        summary: 'The site is usually closed Mondays and may keep shorter winter hours.',
        details: [
          'Avoid planning the trip around the final entry of the day.',
          'Check the departure time of the Fuling North shuttle before leaving Chongqing.',
          'Allow six to eight hours door to door from central Chongqing.',
        ],
      },
      visitorHelp: {
        summary: 'Use the name 816工程 or 白涛 816 and keep the return train visible.',
        details: [
          'Book a return train before starting the guided route.',
          'A taxi from Fuling North gives more timing control but costs more.',
          'The route is not ideal for claustrophobia or limited mobility.',
        ],
      },
      accessibility: {
        summary: 'Moderate, with long concrete walks, stairs, dim tunnels and cool damp air.',
        details: [
          'Wear shoes with grip and carry a light layer.',
          'Expect limited options to leave the guided route early.',
          'Check lift and stair access with the operator before booking.',
        ],
      },
    },
  },

  'wulong-day-trip': {
    heroPosition: 'center 54%',
    experienceIntro:
      'Wulong is about moving through scale: limestone arches, gorge walls, cave systems and highland viewpoints. The scenery is the route, not a single viewpoint.',
    experience: [
      {
        label: 'Natural bridges',
        title: 'Walk beneath the limestone arches',
        body:
          'Tiansheng Sanqiao is the classic Wulong experience. The path descends into a gorge, crosses beneath huge natural arches and climbs back out.',
        image: story(
          'wulong-bridges',
          'A massive limestone natural bridge and forested gorge in Wulong Karst',
          'iChongqing',
          'https://www.ichongqing.info/attraction/wulong-karst-national-geology-park/',
        ),
      },
      {
        label: 'Gorge floor',
        title: 'Look for the small buildings under the cliffs',
        body:
          'A cluster of buildings beneath the rock walls adds scale to the landscape and marks the walking route through the site.',
        image: story(
          'wulong-inn',
          'Traditional buildings in the forested gorge below the Wulong limestone cliffs',
          'iChongqing',
          'https://www.ichongqing.info/attraction/wulong-karst-national-geology-park/',
        ),
      },
      {
        label: 'The route',
        title: 'Keep the river and cliffs in view',
        body:
          'The strongest sections combine rock walls, water, forest and boardwalk. Stop between shuttle groups rather than photographing while walking.',
        image: story(
          'wulong-gorge',
          'A river and forested cliff path in Wulong Karst National Geology Park',
          'iChongqing',
          'https://www.ichongqing.info/attraction/wulong-karst-national-geology-park/',
        ),
      },
    ],
    bestIntro:
      'Choose one major scenic area for a day trip. Tiansheng Sanqiao is the clearest introduction; Xiannüshan and Furong Cave work better with more time or an overnight stay.',
    bestMoments: [
      {
        time: 'April to May',
        title: 'Spring walking weather',
        body:
          'Milder temperatures and lush vegetation make the gorge stairs and exposed paths more comfortable.',
        fit: 'Hiking and photography',
        tradeoff: 'Rain can make stone and boardwalks slippery',
      },
      {
        time: 'September to October',
        title: 'Clear autumn visibility',
        body:
          'Use a weekday with good forecast visibility and start at opening time.',
        fit: 'Full-day rail trips',
        tradeoff: 'The return timetable still limits how long you can stay',
      },
      {
        time: 'Overnight',
        title: 'Add a second scenic area',
        body:
          'Stay near the park if you want Tiansheng Sanqiao plus Xiannüshan or Furong Cave without racing the last train.',
        fit: 'Slow travel and landscape-focused trips',
        tradeoff: 'More hotel and transfer planning',
      },
    ],
    plan: {
      tickets: {
        summary: 'Ticket prices vary by site and season; Tiansheng Sanqiao is the reference day-trip anchor.',
        details: [
          'Reference 2026 prices are ¥70 peak or ¥40 off-peak for Tiansheng Sanqiao.',
          'Xiannüshan and Furong Cave use separate tickets and transfers.',
          'Buy through the official 武隆喀斯特旅游景区 channel or a major OTA and keep the QR code offline.',
        ],
      },
      hours: {
        summary: 'Use an early train and confirm the internal shuttle timetable before leaving Wulong station.',
        details: [
          'A day trip takes roughly 12 to 14 hours door to door.',
          'The station is outside the scenic area; allow 30 to 45 minutes onward.',
          'Do not assume one shuttle ticket covers every karst site.',
        ],
      },
      visitorHelp: {
        summary: 'Book the rail legs and scenic-area entry in advance and keep both return details.',
        details: [
          'Use 武隆, 天生三桥 and the official scenic-area name in map apps.',
          'Passport details are commonly required for rail and ticket bookings.',
          'Keep a screenshot of the reservation and the last shuttle time.',
        ],
      },
      accessibility: {
        summary: 'Moderate, with stairs, uneven stone, exposed paths and variable weather.',
        details: [
          'Tiansheng Sanqiao includes a sustained descent and climb.',
          'Xiannüshan is higher and cooler; lifts or cableways can change in bad weather.',
          'Choose one anchor site if stairs or long transfers are difficult.',
        ],
      },
    },
  },
};

export function getAttractionPageContent(articleId: string): AttractionPageContent | undefined {
  return attractionPages[articleId];
}
