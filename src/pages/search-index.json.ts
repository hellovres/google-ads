import type { APIRoute } from 'astro';
import { getAllArticles, articlePath } from '../lib/articles';
import { getCategoryFor } from '../lib/articles';
import { places } from '../data/chongqing-places';

export const GET: APIRoute = async () => {
  const articles = await getAllArticles();
  const body = [
    {
      title: 'Places Across Chongqing',
      description:
        'Browse all 17 mapped landmarks, heritage districts and day trips across Chongqing.',
      categoryName: 'Places',
      url: '/places/',
      keywords: ['Chongqing places', ...places.flatMap((place) => [place.name, place.zh, place.area])],
    },
    {
      title: 'Four Guides Before Your First Ride',
      description:
        'An English-first visual field guide to Chongqing terrain, transport, food, itinerary pacing, weather and useful Chinese phrases.',
      categoryName: 'First-time Chongqing',
      url: '/first-visit/',
      keywords: [
        'Chongqing first visit',
        'Chongqing field guide',
        'Chongqing transport',
        'Chongqing food',
        'Chongqing itinerary',
      ],
    },
    ...articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      categoryName: getCategoryFor(article).name,
      url: articlePath(article),
      keywords: article.data.keywords,
    })),
  ];

  return new Response(JSON.stringify(body), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
