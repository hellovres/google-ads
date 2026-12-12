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
        `Browse all ${places.length} mapped landmarks, heritage districts and day trips across Chongqing.`,
      categoryName: 'Places',
      url: '/places/',
      keywords: ['Chongqing places', ...places.flatMap((place) => [place.name, place.zh, place.area])],
    },
    {
      title: 'Chongqing Culture & Heritage',
      description:
        'Historic architecture, traditional homes, wartime memory and contemporary street culture across Chongqing.',
      categoryName: 'Culture & Heritage',
      url: '/culture/',
      keywords: [
        'Chongqing culture',
        'Chongqing heritage',
        'Chongqing architecture',
        'Baixiang Ju',
        'Huguang Guild Hall',
        'Baigongguan',
        'Zhazidong',
        'Huangjueping',
        "People's Great Hall",
      ],
    },
    {
      title: 'Four Guides Before Your First Ride',
      description:
        'Four first-visit decisions for Chongqing terrain, transport, food and pacing, plus a checklist, route planner and useful Chinese phrases.',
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
