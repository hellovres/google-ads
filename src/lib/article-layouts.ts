export const articleLayoutIds = [
  'auto',
  'standard',
  'seasonal',
  'stay',
  'transport',
  'food',
  'itinerary',
  'place',
  'portrait',
  'practical',
] as const;

export type ArticleLayoutId = (typeof articleLayoutIds)[number];
export type ResolvedArticleLayout = Exclude<ArticleLayoutId, 'auto'>;

export type ArticleLayoutMeta = {
  label: string;
  heroAspect: '21 / 10' | '16 / 9' | '4 / 3' | '16 / 10';
  quickFactsPlacement: 'body' | 'band';
};

export const articleLayoutMeta: Record<ResolvedArticleLayout, ArticleLayoutMeta> = {
  standard: {
    label: 'Field guide',
    heroAspect: '21 / 10',
    quickFactsPlacement: 'body',
  },
  seasonal: {
    label: 'Season planner',
    heroAspect: '4 / 3',
    quickFactsPlacement: 'band',
  },
  stay: {
    label: 'Stay comparison',
    heroAspect: '4 / 3',
    quickFactsPlacement: 'band',
  },
  transport: {
    label: 'Transit toolkit',
    heroAspect: '16 / 9',
    quickFactsPlacement: 'band',
  },
  food: {
    label: 'Food field guide',
    heroAspect: '16 / 10',
    quickFactsPlacement: 'band',
  },
  itinerary: {
    label: 'Route plan',
    heroAspect: '16 / 9',
    quickFactsPlacement: 'band',
  },
  place: {
    label: 'Place brief',
    heroAspect: '21 / 10',
    quickFactsPlacement: 'band',
  },
  portrait: {
    label: 'Place brief',
    heroAspect: '4 / 5',
    quickFactsPlacement: 'band',
  },
  practical: {
    label: 'Practical brief',
    heroAspect: '16 / 9',
    quickFactsPlacement: 'band',
  },
};

const categoryDefaults: Record<string, ResolvedArticleLayout> = {
  guides: 'standard',
  itineraries: 'itinerary',
  attractions: 'place',
  food: 'food',
  practical: 'practical',
};

const articleOverrides: Record<string, ResolvedArticleLayout> = {
  'best-time-to-visit-chongqing': 'seasonal',
  'where-to-stay-chongqing': 'stay',
  'chongqing-neighborhoods': 'stay',
  'hotels-foreign-passport': 'stay',
  'metro-didi-guide': 'transport',
  'chongqing-airport-to-city': 'transport',
  'jiefangbei-guide': 'portrait',
  'fuling-816-day-trip': 'place',
  'dazu-rock-carvings-day-trip': 'place',
  'wulong-day-trip': 'place',
  'three-gorges-cruise-guide': 'place',
};

export function resolveArticleLayout({
  id,
  category,
  layout,
}: {
  id: string;
  category: string;
  layout?: ArticleLayoutId | null;
}): ResolvedArticleLayout {
  if (layout && layout !== 'auto') return layout;
  return articleOverrides[id] ?? categoryDefaults[category] ?? 'standard';
}
