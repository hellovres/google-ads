import placeData from './chongqing-places.json';

export type PlaceKind = 'city' | 'region';
export type LocationPrecision =
  | 'entrance'
  | 'station'
  | 'monument'
  | 'site'
  | 'visitor-center'
  | 'summit'
  | 'area-center';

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
  travelTime?: string;
  transport?: string;
  bestTime?: string;
  visitDuration?: string;
  difficulty?: string;
  nearby?: string;
  route?: string;
  coordinateSource: string;
  coordinateReferenceSystem: 'WGS84';
  sourceUrl: string;
  verifiedAt: string;
  locationPrecision: LocationPrecision;
  accuracyMeters: number;
  precisionNote: string;
  referenceCoordinates: number[];
  maxReferenceDistanceMeters: number;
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

const precisionLabels: Record<LocationPrecision, string> = {
  entrance: 'Verified entrance',
  station: 'Verified station',
  monument: 'Monument',
  site: 'Site reference',
  'visitor-center': 'Visitor center',
  summit: 'Summit reference',
  'area-center': 'Area center',
};

export function getPrecisionLabel(place: Pick<Place, 'locationPrecision' | 'accuracyMeters'>) {
  const label = precisionLabels[place.locationPrecision];
  if (place.locationPrecision === 'area-center') {
    return `${label} · approx. ${place.accuracyMeters >= 1000
      ? `${(place.accuracyMeters / 1000).toFixed(1)} km`
      : `${place.accuracyMeters} m`}`;
  }
  return `${label} · within ${place.accuracyMeters} m`;
}

export const placeCategories = [
  { label: 'First-time guides', href: '/guides/' },
  { label: 'Attraction guides', href: '/attractions/' },
  { label: 'Food guides', href: '/food/' },
  { label: 'Practical guides', href: '/practical/' },
];
