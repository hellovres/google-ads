import placeData from './chongqing-places.json';

export type PlaceKind = 'city' | 'region';

export type Place = {
  id: string;
  name: string;
  zh: string;
  area: string;
  kind: PlaceKind;
  coordinates: number[];
  href?: string;
  linkLabel?: string;
  note: string;
};

export const places: Place[] = placeData as Place[];

export const placeCollection = {
  type: 'FeatureCollection' as const,
  features: places.map((place) => ({
    type: 'Feature' as const,
    properties: place,
    geometry: {
      type: 'Point' as const,
      coordinates: place.coordinates,
    },
  })),
};

export const featuredPlaces = places.filter((place) => place.href && place.linkLabel).slice(0, 8);

export const placeCategories = [
  { label: 'First-time guides', href: '/guides/' },
  { label: 'Attraction guides', href: '/attractions/' },
  { label: 'Food guides', href: '/food/' },
  { label: 'Practical guides', href: '/practical/' },
];
