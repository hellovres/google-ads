export type ItineraryStop = {
  time: string;
  title: string;
  note: string;
  transport?: string;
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
            title: 'Liziba monorail view',
            note: 'Watch two or three trains, then walk downhill for the wider angle.',
            transport: 'Metro Line 2',
          },
          {
            time: '10:30',
            title: 'Jiefangbei and noodle breakfast',
            note: 'Use the pedestrian core for orientation, coffee and a short food stop.',
            transport: 'Metro + walking',
          },
          {
            time: '13:30',
            title: 'Yangtze River Cableway',
            note: 'Cross one way, then walk a short section of Nanbin Road.',
            transport: 'Taxi + cableway',
          },
          {
            time: '19:30',
            title: 'Hongyadong and Qiansimen Bridge',
            note: 'Arrive before blue hour and leave before the narrow lanes peak.',
            transport: 'Walking',
          },
        ],
        route: ['Liziba', 'Jiefangbei', 'Cableway', 'Nanbin Road', 'Hongyadong'],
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
