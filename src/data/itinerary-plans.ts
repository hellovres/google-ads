export type ItineraryStop = {
  time: string;
  title: string;
  note: string;
  transport?: string;
  phase?: string;
  duration?: string;
  walking?: string;
  walkingNote?: string;
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  imageCreditUrl?: string;
  mapPosition?: { x: number; y: number };
};

export type ItineraryDay = {
  label: string;
  title: string;
  pace: string;
  stops: ItineraryStop[];
  route: string[];
};

export type ItineraryPlan = {
  summary: string;
  days: ItineraryDay[];
};

export const itineraryPlans: Record<string, ItineraryPlan> = {
  'chongqing-1-day-itinerary': {
    summary: 'A compact central-city loop for a layover or one free day.',
    days: [
      {
        label: 'One day',
        title: 'Liziba to Hongyadong',
        pace: 'Moderate · one vertical transfer',
        stops: [
          {
            time: '08:00',
            phase: 'Morning',
            title: 'Liziba monorail crossing',
            note: 'Watch two or three trains from the street-level platform, then walk downhill for the wider angle.',
            transport: 'Metro Line 2',
            duration: '45–60 min',
            walking: 'Easy',
            walkingNote: '10–15 min · station stairs or lifts',
            image: '/images/articles/itinerary/liziba-960.jpg',
            imageAlt: 'A monorail passing through the Liziba apartment building in Chongqing',
            imageCredit: 'David290 / Wikimedia Commons, CC BY-SA 4.0',
            imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:%E6%9D%8E%E5%AD%90%E5%9D%9D%E7%AB%99%E8%BD%BB%E8%BD%A8%E7%A9%BF%E6%A5%BC_0023.png',
            mapPosition: { x: 23, y: 55 },
          },
          {
            time: '09:45',
            phase: 'Morning',
            title: 'Breakfast and Jiefangbei',
            note: 'Eat xiaomian near Linjiangmen, walk the square and stepped lanes, then keep lunch light before the river crossing.',
            transport: 'Metro + walking',
            duration: '2–2.5 h',
            walking: 'Moderate',
            walkingNote: '20–30 min · slopes and stairs',
            image: '/images/articles/stay/jiefangbei-960.jpg',
            imageAlt: 'Pedestrians walking through the Jiefangbei pedestrian district beneath Chongqing towers',
            imageCredit: 'HoweyYuan / Wikimedia Commons, CC BY-SA 4.0',
            imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Jiefangbei_CBD_20240721.jpg',
            mapPosition: { x: 54, y: 45 },
          },
          {
            time: '13:30',
            phase: 'Afternoon',
            title: 'Yangtze River Cableway',
            note: 'Cross one way from Yuzhong to Nan’an. Book ahead when possible and treat the queue as part of the stop.',
            transport: 'Taxi + cableway',
            duration: '60–90 min',
            walking: 'Low',
            walkingNote: '5–10 min · station stairs or lifts',
            image: '/images/articles/itinerary/cableway-960.jpg',
            imageAlt: 'A Yangtze River Cableway cabin crossing the river with Chongqing behind it',
            imageCredit: '慕尼黑啤酒 / Wikimedia Commons, CC BY 3.0',
            imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Chongqing_Changjiang_Cableway.jpg',
            mapPosition: { x: 64, y: 61 },
          },
          {
            time: '15:15',
            phase: 'Afternoon',
            title: 'Nanbin Road riverfront',
            note: 'Walk a short section of the promenade or stop for a drink. Do not try to cover the whole road before dinner.',
            transport: 'Walking + taxi',
            duration: '60–75 min',
            walking: 'Easy',
            walkingNote: '10–20 min · mostly flat promenade',
            image: '/images/articles/stay/nanbin-960.jpg',
            imageAlt: 'High-rise hotels and the riverside road along Nanbin Road in Nan’an',
            imageCredit: '重庆轨交18 / Wikimedia Commons, CC BY-SA 4.0',
            imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:%E5%8D%97%E6%BB%A8%E8%B7%AF.jpg',
            mapPosition: { x: 79, y: 74 },
          },
          {
            time: '19:00',
            phase: 'Evening',
            title: 'Hongyadong at blue hour',
            note: 'Eat near Jiefangbei, then arrive before the lights peak. Stay outside the complex if the narrow lanes are packed.',
            transport: 'Metro + walking',
            duration: '60–90 min',
            walking: 'Moderate',
            walkingNote: '15–25 min · stairs and crowds',
            image: '/images/first-visit/night-hongyadong-960.jpg',
            imageAlt: 'Hongyadong stilt buildings illuminated at night in Chongqing',
            imageCredit: 'Yumeto / Wikimedia Commons, CC BY-SA 4.0',
            imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:20250521_Hongyadong_(223429).jpg',
            mapPosition: { x: 56, y: 30 },
          },
          {
            time: '20:15',
            phase: 'Evening',
            title: 'Qiansimen Bridge view',
            note: 'Walk onto the bridge for the classic Hongyadong frame, then return through Jiefangbei at an easy pace.',
            transport: 'Walking',
            duration: '30–45 min',
            walking: 'Moderate',
            walkingNote: '15–20 min · bridge approach and stairs',
            image: '/images/articles/itinerary/qiansimen-960.jpg',
            imageAlt: 'Qiansimen Bridge lit above the Jialing River at night in Chongqing',
            imageCredit: 'HoweyYuan / Wikimedia Commons, CC BY-SA 4.0',
            imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Qiansimen_Bridge.jpg',
            mapPosition: { x: 70, y: 22 },
          },
        ],
        route: ['Liziba', 'Jiefangbei', 'Cableway', 'Nanbin Road', 'Hongyadong', 'Qiansimen Bridge'],
      },
    ],
  },
  'chongqing-2-day-itinerary': {
    summary: 'Two balanced days: the vertical city first, then the river and a slower neighborhood.',
    days: [
      {
        label: 'Day 1',
        title: 'Jialing River and the skyline',
        pace: 'Moderate · stairs and evening crowds',
        stops: [
          {
            time: 'Morning',
            title: 'Liziba viewing platform',
            note: 'Start before the platform fills, then continue downhill for a wider view.',
            transport: 'Metro Line 2',
          },
          {
            time: 'Late morning',
            title: 'Jiefangbei',
            note: 'Use the central district for lunch, errands and an easy city orientation.',
            transport: 'Metro + walking',
          },
          {
            time: 'Afternoon',
            title: 'Kuixinglou or Shibati',
            note: 'Choose one vertical-city experience rather than rushing between both.',
            transport: 'Walking + short taxi',
          },
          {
            time: 'Evening',
            title: 'Hongyadong',
            note: 'Eat near Jiefangbei, then use Qiansimen Bridge for the night view.',
            transport: 'Walking',
          },
        ],
        route: ['Liziba', 'Jiefangbei', 'Kuixinglou / Shibati', 'Hongyadong'],
      },
      {
        label: 'Day 2',
        title: 'Yangtze crossing and Nan’an',
        pace: 'Moderate · one cross-river return',
        stops: [
          {
            time: 'Early morning',
            title: 'Yangtze River Cableway',
            note: 'Cross before the queue builds and walk down toward the river on the far side.',
            transport: 'Taxi + cableway',
          },
          {
            time: 'Late morning',
            title: 'Nanbin Road and Longmenhao',
            note: 'Keep the river walk short, then use Longmenhao for stairs, tea and old lanes.',
            transport: 'Walking + taxi',
          },
          {
            time: 'Afternoon',
            title: 'Eling Park or Ciqikou',
            note: 'Choose by energy and weather; do not combine both before a fixed departure.',
            transport: 'Taxi or metro',
          },
          {
            time: 'Final evening',
            title: 'Jiefangbei river walk',
            note: 'Keep the last meal simple and leave time to pack.',
            transport: 'Walking',
          },
        ],
        route: ['Cableway', 'Nanbin Road', 'Longmenhao', 'Eling / Ciqikou', 'Jiefangbei'],
      },
    ],
  },
  'chongqing-3-day-itinerary': {
    summary: 'Three days grouped by district and elevation, with one flexible final direction.',
    days: [
      {
        label: 'Day 1',
        title: 'Arrival, Jialing River and lights',
        pace: 'Easy to moderate · arrival day',
        stops: [
          {
            time: 'Afternoon',
            title: 'Check in and reset',
            note: 'Leave the bags, eat something simple and avoid a major sight on arrival.',
          },
          {
            time: '15:00',
            title: 'Liziba',
            note: 'Use the platform and one short train ride, then walk downhill.',
            transport: 'Metro Line 2',
          },
          {
            time: '17:00',
            title: 'Eling Park',
            note: 'Slow down on the ridge before dinner and the evening skyline.',
            transport: 'Taxi or metro',
          },
          {
            time: '20:00',
            title: 'Hongyadong',
            note: 'Use Qiansimen Bridge and leave before the narrowest lanes become congested.',
            transport: 'Walking',
          },
        ],
        route: ['Hotel', 'Liziba', 'Eling Park', 'Jiefangbei', 'Hongyadong'],
      },
      {
        label: 'Day 2',
        title: 'Yangtze crossing and old streets',
        pace: 'Moderate to high · stairs',
        stops: [
          {
            time: '08:30',
            title: 'Yangtze River Cableway',
            note: 'Cross early and walk down to the riverfront on the Nan’an side.',
            transport: 'Taxi + cableway',
          },
          {
            time: '11:30',
            title: 'Longmenhao',
            note: 'Walk the stairs, stop for tea and keep the pace slower than Ciqikou.',
            transport: 'Taxi + walking',
          },
          {
            time: '15:00',
            title: 'Shibati or Kuixinglou',
            note: 'Pick one stair neighborhood after crossing back to Yuzhong.',
            transport: 'Metro + walking',
          },
          {
            time: '18:30',
            title: 'Hotpot and river walk',
            note: 'Order a split pot and finish with a short walk near Chaotianmen.',
            transport: 'Walking',
          },
        ],
        route: ['Cableway', 'Nanbin Road', 'Longmenhao', 'Shibati / Kuixinglou', 'Chaotianmen'],
      },
      {
        label: 'Day 3',
        title: 'Choose your direction',
        pace: 'Flexible · one major add-on',
        stops: [
          {
            time: '08:30',
            title: 'Ciqikou and the west',
            note: 'Use the morning lanes, then add Testbed 2 or a museum in the afternoon.',
            transport: 'Metro Line 1',
          },
          {
            time: 'Alternative',
            title: 'Wulong day trip',
            note: 'Replace the city day with an early train and a full day of karst scenery.',
            transport: 'High-speed rail',
          },
          {
            time: 'Slow option',
            title: 'Museum and tea break',
            note: 'Choose the Three Gorges Museum, People’s Square and a river cruise.',
            transport: 'Metro + walking',
          },
        ],
        route: ['Ciqikou / Wulong / Museum', 'Afternoon add-on', 'Final dinner'],
      },
    ],
  },
  'chongqing-5-day-itinerary': {
    summary: 'The classic city route with one day trip and enough slack to eat and walk well.',
    days: [
      {
        label: 'Day 1',
        title: 'Arrive and meet the river',
        pace: 'Easy · arrival recovery',
        stops: [
          { time: 'Afternoon', title: 'Check in', note: 'Keep the first plan close to the hotel.' },
          { time: 'Evening', title: 'Hongyadong', note: 'Take one easy river walk and eat nearby.' },
        ],
        route: ['Hotel', 'Hongyadong', 'River walk'],
      },
      {
        label: 'Day 2',
        title: 'Jialing side',
        pace: 'Moderate · stairs',
        stops: [
          { time: 'Morning', title: 'Liziba and Eling Park', note: 'Pair the monorail with the ridge view.' },
          { time: 'Afternoon', title: 'Shibati or Kuixinglou', note: 'Choose one vertical neighborhood.' },
          { time: 'Evening', title: 'Hotpot', note: 'Use a split pot and keep the order balanced.' },
        ],
        route: ['Liziba', 'Eling Park', 'Shibati / Kuixinglou', 'Hotpot'],
      },
      {
        label: 'Day 3',
        title: 'Yangtze side',
        pace: 'Moderate · one cross-river day',
        stops: [
          { time: 'Morning', title: 'Cableway and Nanbin Road', note: 'Cross early and walk the riverfront.' },
          { time: 'Afternoon', title: 'Longmenhao and tea', note: 'Take the slower old-street route.' },
          { time: 'Late afternoon', title: 'Ciqikou', note: 'Add it only if energy allows.' },
        ],
        route: ['Cableway', 'Nanbin Road', 'Longmenhao', 'Ciqikou'],
      },
      {
        label: 'Day 4',
        title: 'Wulong or Dazu',
        pace: 'Full day · early start',
        stops: [
          { time: 'Early train', title: 'Leave central Chongqing', note: 'Book rail and local transfers in advance.' },
          { time: 'Day trip', title: 'Karst scenery or rock carvings', note: 'Wulong is more demanding; Dazu is easier.' },
          { time: 'Evening', title: 'Return and eat near the hotel', note: 'Keep dinner simple after the long day.' },
        ],
        route: ['Chongqing', 'Wulong / Dazu', 'Chongqing'],
      },
      {
        label: 'Day 5',
        title: 'Slow city and river',
        pace: 'Easy · no fixed route',
        stops: [
          { time: 'Morning', title: 'Museum or neighborhood', note: 'Choose one place that rewards a slower visit.' },
          { time: 'Afternoon', title: 'Long lunch and tea', note: 'Leave one unscheduled afternoon.' },
          { time: 'Evening', title: 'River cruise or promenade', note: 'Finish with one last river view.' },
        ],
        route: ['Museum / Neighborhood', 'Tea break', 'River evening'],
      },
    ],
  },
};
