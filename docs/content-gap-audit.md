# Content Gap Audit

Status: Complete for P0-1; implementation updated 2026-12-06  
Created: 2026-12-06  

## Implementation Update (2026-12-06)

The original audit below describes the 43-article baseline. Since then, the Phase 0 and Phase 1 content build has moved the site to **52 articles**:

| Status | Articles |
|---|---:|
| `verified` | 3 |
| `updated` | 42 |
| `needs-review` | 7 |
| **Total** | **52** |

Completed since the baseline:

- Homepage restructure, verification schema, verification badges, Field Guide sections, sources and fact-check rendering.
- Central map records with transport, duration, difficulty, nearby places and routes.
- Upgraded attraction and day-trip guides for Hongyadong, Wulong, Liziba, Ciqikou, Kuixinglou, the cableway, Shibati, Eling/viewpoints, Dazu, Fuling 816 and the Three Gorges Museum.
- New Jiefangbei, Three Gorges Museum and 15 Best Things to Do guides.
- New practical hubs for foreign travelers, maps, foreign-passport hotels, airport transfers, metro/Didi and ticket booking.
- New food entry point plus vegetarian and food-allergy guides.
- Full internal-link crawl and 390px/1440px overflow sweep passed across all 67 generated pages.

The remaining `needs-review` items are tracked in `docs/content-review-queue.md`. They are deliberate caution states, not missing pages.


Primary audience: Content, product and engineering contributors  
Scope: 43 published articles in `src/content/articles`, 17 map places, and the 20 priority topics in the homepage optimization brief.

## 1. Executive Summary

The site is broad but shallow. It has 43 published articles and 23,739 body words, an average of 552 words per article. Twenty-two articles are under 500 words, 17 are between 500 and 799, four are between 800 and 1,199, and none is above 1,200. The current article template can render Quick Facts, phrases, photo spots and FAQ, but most articles do not yet carry the evidence, transport detail or next-step structure required by the new Field Guide standard.

Against the 20 priority topics in the optimization brief:

- 0 topics meet the new Field Guide standard end to end.
- 13 topics are partially covered by one or more existing articles.
- 7 topics are missing as standalone content.

Phase 0 + Phase 1 together need **9 new articles** and **12 upgrades**, while **31 existing articles can stay in place** with linking and QA only. The 12 upgrades include the two Phase 0 samples, Hongyadong and Wulong. After those samples, Phase 1 itself adds **9 new articles and 10 upgrades**.

Three findings change the execution order:

1. The three regional day-trip articles already exist, but `wulong`, `dazu` and `fuling816` have no `href` in `src/data/chongqing-places.json`. The map still shows "Guide in preparation". This is a data-link gap, not a writing gap.
2. Jiefangbei currently links to `/guides/where-to-stay-chongqing/`. It needs its own attraction guide before the map can present all eight central places as complete.
3. The original Phase 1 list missed three P0 attraction topics: Chongqing Mountain City Trail, Best Viewpoints in Chongqing, and Three Gorges Museum. The first two can be absorbed by expanding the existing Shibati and Eling articles. Three Gorges Museum needs a new article. To stay inside the accepted 10-11 week window, `Chongqing Food for Beginners` moves to Phase 2 and the separate homepage/map QA step is folded into final QA.

The corrected schedule is:

| Stage | Days | Calendar at one person |
|---|---:|---:|
| Phase 0 | 6.5 | 1-1.5 weeks |
| Phase 1 | 47 | 9.5 weeks |
| Phase 0 + Phase 1 | 53.5 | about 10.7 weeks |

This remains inside the accepted 10-11 week range.

## 2. Current Inventory

| Category | Articles | Total words | Average | Main issue |
|---|---:|---:|---:|---|
| First-time guides | 16 | 10,905 | 681 | Strong decision coverage, but many pages stop before transport, entrance and next-step detail |
| Itineraries | 8 | 3,674 | 459 | Routes exist, but day trips and practical timing are thin |
| Attractions | 7 | 3,372 | 481 | Good angles, not yet full Field Guides |
| Practical | 7 | 3,318 | 474 | High-value topics, but no foreigner hub and no consistent source dates |
| Food | 5 | 2,470 | 494 | Good foundations, no list-style entry point and no dietary coverage |
| **Total** | **43** | **23,739** | **552** | **Broad coverage, shallow depth** |

## 3. Twenty Priority Topics

| # | Priority | Topic | Existing coverage | Status | Decision | Phase |
|---:|---|---|---|---|---|---|
| 1 | P0 | 15 Best Things to Do in Chongqing | `first-time-chongqing-guide.md` has a three-day skeleton, but no citywide list | Missing | New hub article | P1 |
| 2 | P0 | Chongqing Mountain City Trail Guide | `shibati-mountain-trails.md` covers Shibati stairs; `chongqing-8d-geography.md` explains terrain | Partial | Expand Shibati into a Mountain City Trail guide | P1 |
| 3 | P0 | Three Gorges Museum Guide | No dedicated article | Missing | New article | P1 |
| 4 | P0 | Best Viewpoints in Chongqing | `eling-park-nanbin-road.md`, `kuixinglou-22-story-drop.md`, `liziba-monorail-viewpoints.md`, `hongyadong-night-crowds.md` | Partial | Expand Eling into a citywide viewpoints guide | P1 |
| 5 | P0 | Wulong Karst: Complete Travel Guide | `wulong-day-trip.md`, 402 words | Partial | Upgrade | P0 sample |
| 6 | P0 | Dazu Rock Carvings: Visitor Guide | `dazu-rock-carvings-day-trip.md`, 412 words | Partial | Upgrade | P1 |
| 7 | P0 | Traveling in China as a Foreigner | Payments, eSIM, metro, phrases and safety are scattered across practical and guide articles | Partial | New hub that links, not repeats | P1 |
| 8 | P0 | How to Use Maps in China | `essential-travel-tips-safety.md` has a short maps section; `chongqing-8d-geography.md` covers terrain | Partial | New article | P1 |
| 9 | P0 | How to Book Hotels in China with a Foreign Passport | `where-to-stay-chongqing.md` covers areas, not the booking process | Partial | New article | P1 |
| 10 | P0 | Emergency Numbers and Safety in Chongqing | `essential-travel-tips-safety.md` has an Emergencies section | Partial | Upgrade and link from Practical; keep URL | P1 |
| 11 | P1 | 15 Foods to Try in Chongqing | Five food articles, no list-style entry point | Partial | New article | P1 |
| 12 | P1 | Vegetarian Food in Chongqing | No dedicated article | Missing | New article | P1 |
| 13 | P1 | Chongqing Food for Beginners | `chongqing-hotpot-ordering.md`, `hotpot-spice-levels.md`, `best-xiaomian.md` | Partial | New article | P2 |
| 14 | P1 | Chongqing's History and Culture | No dedicated article | Missing | New cluster of six culture articles | P2 |
| 15 | P1 | Chaotianmen and Raffles City Guide | No dedicated article | Missing | New article | P2 |
| 16 | P1 | Chongqing's Best Riverside Walks | `eling-park-nanbin-road.md` covers Nanbin Road as a half-day route | Partial | Expand or merge | P2 |
| 17 | P1 | Fuling 816 Site Travel Guide | `fuling-816-day-trip.md`, 310 words | Partial | Upgrade | P1 |
| 18 | P1 | Chongqing for Older Travelers | `accessible-chongqing.md` covers accessibility, not older travellers as a segment | Partial | New article | P2 |
| 19 | P2 | Chongqing Festivals and Annual Events | No dedicated article | Missing | New article | P2 |
| 20 | P2 | Chongqing Photography Guide | Several articles have photo spots, but there is no citywide guide | Partial | New article | P2 |

## 4. Article-by-Article Map

Decision key: **Keep** means the article stays and receives links or QA only; **Upgrade** means the existing URL is expanded to the Field Guide standard; **New** means a new URL.

| # | File | Cat. | Words | Role today | Decision | Phase |
|---:|---|---|---:|---|---|---|
| 1 | `240-hour-visa-free-transit.md` | Practical | 565 | 240-hour transit only | Upgrade into China Entry Requirements hub; keep old URL via 301 | P1 |
| 2 | `accessible-chongqing.md` | Guides | 460 | Accessibility planning | Keep; link to Older Travelers | P2 |
| 3 | `alipay-wechat-pay-foreigners.md` | Practical | 518 | Payment setup | Keep; link from foreigner hub | P1 |
| 4 | `best-time-to-visit-chongqing.md` | Guides | 763 | Season and month advice | Keep; link from Quick Start | P1 |
| 5 | `best-xiaomian.md` | Food | 483 | Xiaomian selection | Keep; link from 15 Foods | P1 |
| 6 | `breakfast-night-markets.md` | Food | 397 | Breakfast and night food | Keep; link from 15 Foods | P1 |
| 7 | `chongqing-1-day-itinerary.md` | Itineraries | 429 | One-day route | Keep; link from duration planner | P1 |
| 8 | `chongqing-2-day-itinerary.md` | Itineraries | 571 | Two-day route | Keep; link from duration planner | P1 |
| 9 | `chongqing-3-day-itinerary.md` | Itineraries | 708 | Three-day route | Keep; link from duration planner | P1 |
| 10 | `chongqing-5-day-itinerary.md` | Itineraries | 421 | Five-day route | Keep; link from duration planner | P1 |
| 11 | `chongqing-8d-geography.md` | Guides | 771 | Terrain and navigation | Keep; link to Mountain City Trail | P1 |
| 12 | `chongqing-airport-to-city.md` | Practical | 392 | Arrival transfer | Keep; link from foreigner hub | P1 |
| 13 | `chongqing-hotpot-ordering.md` | Food | 650 | Hotpot ordering | Keep; link from 15 Foods | P1 |
| 14 | `chongqing-neighborhoods.md` | Guides | 490 | Area comparison | Keep; link to where to stay | P1 |
| 15 | `chongqing-solo-travel.md` | Guides | 517 | Solo travel | Keep | P1 |
| 16 | `chongqing-travel-budget.md` | Guides | 794 | Budget ranges | Keep; feeds Phase 3 calculator | P3 |
| 17 | `chongqing-vs-chengdu.md` | Guides | 656 | City comparison | Keep | P1 |
| 18 | `chongqing-with-kids.md` | Guides | 519 | Family travel | Keep | P1 |
| 19 | `ciqikou-vs-longmenhao.md` | Attractions | 437 | Old-street comparison | Upgrade into a Ciqikou Field Guide with the comparison retained | P1 |
| 20 | `dazu-rock-carvings-day-trip.md` | Itineraries | 412 | Dazu day trip | Upgrade to complete visitor guide | P1 |
| 21 | `eling-park-nanbin-road.md` | Attractions | 429 | Eling and Nanbin half day | Upgrade into Best Viewpoints in Chongqing | P1 |
| 22 | `esim-connectivity.md` | Practical | 456 | eSIM and data | Keep; link from foreigner hub | P1 |

| 23 | `essential-travel-tips-safety.md` | Guides | 828 | Setup and safety | Upgrade into Emergency Numbers and Safety; keep URL | P1 |
| 24 | `first-24-hours-in-chongqing.md` | Guides | 883 | Arrival plan | Keep; link to first-day checklist | P1 |
| 25 | `first-time-chongqing-guide.md` | Guides | 1085 | First-visit hub | Keep; link to 15 Best and Quick Start | P1 |
| 26 | `fuling-816-day-trip.md` | Itineraries | 310 | Fuling 816 day trip | Upgrade to complete visitor guide | P1 |
| 27 | `hongyadong-night-crowds.md` | Attractions | 640 | Hongyadong night view | Upgrade as the Phase 0 sample | P0 |
| 28 | `hotpot-spice-levels.md` | Food | 472 | Spice levels | Keep; link from 15 Foods | P1 |
| 29 | `how-many-days-in-chongqing.md` | Guides | 732 | Trip length | Keep; link from Quick Start | P1 |
| 30 | `is-chongqing-worth-visiting.md` | Guides | 616 | Destination decision | Keep; link from Quick Start | P1 |
| 31 | `kuixinglou-22-story-drop.md` | Attractions | 408 | Vertical-city viewpoint | Upgrade to Field Guide | P1 |
| 32 | `leaving-chongqing.md` | Guides | 541 | Departure planning | Keep | P1 |
| 33 | `liziba-monorail-viewpoints.md` | Attractions | 598 | Liziba viewpoints | Upgrade to Field Guide | P1 |
| 34 | `metro-didi-guide.md` | Practical | 452 | Metro and Didi | Keep; link from foreigner hub | P1 |
| 35 | `rainy-day-things-to-do-chongqing.md` | Guides | 449 | Rain plan | Keep; feeds Phase 3 rain planner | P3 |
| 36 | `shibati-mountain-trails.md` | Attractions | 401 | Shibati stairs | Upgrade into Mountain City Trail guide | P1 |
| 37 | `sichuanese-phrases.md` | Practical | 519 | Language | Keep; link from foreigner hub | P1 |
| 38 | `street-food-map.md` | Food | 468 | Street food | Keep; link from 15 Foods | P1 |
| 39 | `three-gorges-cruise-guide.md` | Itineraries | 421 | Cruise planning | Keep; link from Day Trips | P2 |
| 40 | `ticket-booking-wechat-mini-programs.md` | Practical | 416 | Ticket booking | Keep; link from foreigner hub | P1 |
| 41 | `where-to-stay-chongqing.md` | Guides | 801 | Hotel areas | Keep; link to hotel passport guide; stop using it as the Jiefangbei map target | P1 |
| 42 | `wulong-day-trip.md` | Itineraries | 402 | Wulong day trip | Upgrade as the Phase 0 sample | P0 |
| 43 | `yangtze-river-cableway-queue.md` | Attractions | 459 | Cableway queue | Upgrade to Field Guide | P1 |

## 5. Corrected Phase 1 Work Package

The Phase 0 samples are counted separately because they create the template and the writing benchmark.

### Phase 0 samples

| Work | Type | Existing base | Target | Days |
|---|---|---|---|---:|
| Hongyadong | Upgrade | `hongyadong-night-crowds.md` | Full Field Guide and template reference | 1.5 |
| Wulong | Upgrade | `wulong-day-trip.md` | Full day-trip guide and template reference | 1.5 |

### Phase 1 content

| Work | Type | Existing base | Target | Days |
|---|---|---|---|---:|
| 15 Best Things to Do | New | None | Citywide entry hub linking the eight central guides | 2 |
| Liziba + Ciqikou | Upgrade | `liziba-monorail-viewpoints.md`, `ciqikou-vs-longmenhao.md` | Two Field Guides | 2 |
| Kuixinglou + Cableway | Upgrade | `kuixinglou-22-story-drop.md`, `yangtze-river-cableway-queue.md` | Two Field Guides | 2 |
| Shibati + Mountain City Trail | Upgrade | `shibati-mountain-trails.md` | One expanded trail guide | 2 |
| Eling + Best Viewpoints | Upgrade | `eling-park-nanbin-road.md` | One citywide viewpoints guide | 2 |
| Jiefangbei | New | None | Independent attraction guide | 2 |
| Three Gorges Museum | New | None | Museum and city-history guide | 2 |
| Dazu | Upgrade | `dazu-rock-carvings-day-trip.md` | Complete visitor guide | 1.5 |
| Fuling 816 | Upgrade | `fuling-816-day-trip.md` | Complete visitor guide | 1.5 |
| Traveling in China as a Foreigner | New | Scattered practical content | Hub that links existing deep guides | 1.5 |
| How to Use Maps in China | New | Short section in safety guide | Standalone practical guide | 1.5 |
| How to Book Hotels with a Foreign Passport | New | Area advice only | Standalone booking guide | 1.5 |
| Emergency Numbers and Safety | Upgrade | `essential-travel-tips-safety.md` | Standalone safety guide | 1.5 |
| China Entry Requirements | Upgrade | `240-hour-visa-free-transit.md` | Policy hub with official links | 1.5 |
| 15 Foods to Try | New | Five food articles | List-style food entry point | 2 |
| Vegetarian + Food Allergies | New | None | Two dietary guides | 2 |
| **Total** |  |  |  | **28.5** |

### Phase 1 totals

| Workstream | Days |
|---|---:|
| Content | 28.5 |
| Homepage and map | 12 |
| Internal links and final QA | 6.5 |
| **Phase 1 total** | **47** |
| Phase 0 | 6.5 |
| **Phase 0 + Phase 1** | **53.5** |

## 6. What Not to Write

- Do not create a second Hongyadong, Liziba, Kuixinglou, cableway, Shibati, Eling, Ciqikou, Wulong, Dazu or Fuling article. Expand the existing URL.
- Do not turn the foreigner hub into a long duplicate of the payment, eSIM, metro, phrase and safety articles. The hub explains the order and links to the detail.
- Do not write a separate "China visa" article that repeats the 240-hour page. Convert that page into the entry-requirements hub and keep a 301 from the old URL if the slug changes.
- Do not write "Best Viewpoints" as another list of the same four places. The Eling expansion must add criteria, timing, crowd and access notes, and link to the existing place guides.
- Do not write "Mountain City Trail" as a duplicate of Shibati. The Shibati expansion must define the route, the stair sections, the exit points and the realistic walking time.
- Do not move `Chongqing Food for Beginners` back into Phase 1 without removing another 1.5-day item. Phase 1 is already at 53.5 days including Phase 0.

## 7. Immediate Data Fixes

These are folded into Phase 1 map work, not separate articles:

1. Add `href` values for `wulong`, `dazu` and `fuling816` in `src/data/chongqing-places.json` and clear their "Guide in preparation" state.
2. Create the Jiefangbei attraction guide, then point the `jiefangbei` place record at it instead of `/guides/where-to-stay-chongqing/`.
3. Add the eight central places to the new map fields: travel time, transport, best time, visit duration, difficulty, nearby places and recommended route.

## 8. Acceptance Checklist

- [x] All 43 published articles are listed and classified.
- [x] All 20 priority topics have a status and a decision.
- [x] Phase 1 has an explicit new-versus-upgrade count.
- [x] The three missing P0 topics have a place in Phase 1.
- [x] The schedule stays inside the accepted 10-11 week window.
- [x] Phase 0-3 schema fields are implemented in `src/content.config.ts` (P0-3).
- [x] Verification status and source rendering are implemented in `ArticleLayout.astro` (P0-3).


