# Map and Content Implementation Plan

Status: Proposed  
Created: 2026-11-27  
Primary audience: Product, content and engineering contributors  
Scope: Chongqing Field Guide homepage map, place data, article location modules and the 12-week content rollout

## 1. Purpose

Turn the current map-first homepage into a coherent discovery system that moves visitors from a place on the map to a practical English-language guide, then gives them the information and Mandarin they need at the destination.

The map is the discovery layer. The guide is the decision and execution layer. External navigation opens the user's preferred map application for turn-by-turn routing.

The plan deliberately stops short of building a full itinerary planner, account system, cloud collections, live navigation or booking platform.

## 2. Current State

The repository is no longer an empty prototype.

- The Astro site has 23 published guides.
- Seven itinerary-related drafts are present but hidden from category navigation and search indexing.
- The homepage map contains 17 places.
- Eight of those places currently link to a guide.
- The homepage uses MapLibre GL JS, the OpenFreeMap Liberty style and OpenStreetMap-derived data.
- The map loads dynamically after browser idle time through requestIdleCallback.
- The article template has Quick Facts, phrases, photo spots, FAQ and related content.
- The article schema has no canonical place ID, route place list or location-map fields.
- The article layout has no location or map module.
- The About page promises maps throughout the site while the current interactive map exists only on the homepage.
- Map attribution is currently disabled in MapLibre and the custom attribution is hidden on mobile.
- The provenance and license of public/data/chongqing-boundary.geojson are not documented.

## 3. Product Positioning

Position the site as a Chongqing travel decision and on-the-ground execution guide.

The product should help visitors answer:

- Where is this place?
- Which entrance or station should I use?
- When should I go?
- How crowded will it be?
- How much time and money does it take?
- What should I do nearby?
- What can I say on site?
- How do I open the location in a navigation app?

The product should not compete directly with Wanderlog as a general planning tool, nor with Trip.com as a booking marketplace.

## 4. Success Criteria

At the end of the plan:

- Every place visible on the map links to a useful guide or has an explicit preparation status.
- The homepage presents both an interactive discovery surface and a crawlable place directory.
- Article pages expose location, entrance, transport and external navigation information.
- Itinerary pages show ordered stops and route modes.
- The map bundle does not determine the Largest Contentful Paint element.
- Mobile users can scroll normally and choose to open the interactive map.
- Required map attribution is visible at every viewport width.
- The data source and license for the Chongqing boundary are documented.
- Thirty strong indexed pages are available after review and expansion.

## 5. Experience Principles

### 5.1 Map first, content equally visible

Keep the map as the visual centrepiece of the homepage. Add a visible title, product statement and direct guide entry points so the first viewport communicates the site's purpose.

### 5.2 Every map point has a job

A point should open a guide, a route containing that place, or an explicit "Guide coming soon" state. Decorative points without a next action should be removed.

### 5.3 Static content before interaction

Location names, links and decision information must exist in server-rendered HTML. The map can enhance discovery, but it must not contain unique information unavailable elsewhere on the page.

### 5.4 Compact by default

Use a compact homepage map with a clear expand action. Articles should use a static location diagram or compact map preview first. Start MapLibre only when the user requests a larger interactive view.

### 5.5 Solve one on-site problem per page

Content should answer a specific question. Generic lists can support discovery but should not displace high-intent pages about entrances, stations, queues, taxis, routes and phrases.

### 5.6 Reuse canonical place data

Coordinates, Chinese names, areas, notes and navigation links should live in one place. Articles should reference place IDs and avoid duplicating coordinates.

## 6. Information Architecture

| Layer | Pages | Purpose |
|---|---|---|
| Discover | Homepage map and place directory | Browse places, categories and nearby guides |
| Decide | First-time guide, 1/3/5-day itineraries, where to stay and seasonal guides | Choose a trip shape and priorities |
| Operate | Place guides | Entrance, timing, queue, cost, transport, photo spots and phrases |
| Connect | Arrival and transport guides | Airport, railway stations, metro exits, taxi points and payments |

The primary journey is:

1. Visitor lands on the homepage or a long-tail guide.
2. The guide answers a specific destination question.
3. The visitor uses the place directory or map to find nearby content.
4. The visitor opens external navigation for the final route.

## 7. Homepage Requirements

### 7.1 Visible introduction

Add a visible homepage introduction without covering the entire map.

Required content:

- Brand or category label.
- Visible semantic H1.
- One sentence explaining what the guide helps with.
- Primary action: "Explore city centre".
- Secondary action: "Browse all guides".
- A keyboard-accessible link to the place directory.

Example H1:

> Read the mountain city before you climb it.

Example supporting sentence:

> Routes, queue timing, costs, photo spots and Mandarin for each stop.

### 7.2 Map dimensions

Target desktop height:

~~~css
clamp(440px, 64svh, 620px)
~~~

Target mobile height:

~~~css
clamp(400px, 58svh, 540px)
~~~

Acceptance:

- A 390 by 844 viewport can scroll into the directory.
- There is no horizontal overflow.
- Map gestures do not permanently lock page scrolling.
- The directory follows immediately after the map section.

### 7.3 Map interaction

Keep the existing province and city-core view controls.

Add:

- An explicit full-screen map action on compact layouts.
- Escape and close-control support in full-screen mode.
- Restoration of the previous page scroll position when the map closes.
- A visible external navigation action inside the place popup.
- A clear difference between site guide links and departure from the site.

### 7.4 Place directory

Generate the directory from the same data used by the map.

Each row or card should include:

- English name.
- Chinese name.
- Area.
- A short decision note.
- Guide or route link.
- Preparation state when no guide exists.

Add category filters for:

- City icons.
- Day trips.
- Food.
- Arrival and transit.
- Itineraries.

The directory must render without JavaScript.

## 8. Map Data Model

Extend the current Place type while retaining existing records.

~~~ts
type Place = {
  id: string;
  name: string;
  zh: string;
  area: string;
  kind: 'city' | 'region' | 'food' | 'transit';
  coordinates: [number, number];
  href?: string;
  routeHref?: string;
  note: string;
  directions?: {
    google?: string;
    amap?: string;
  };
  verifiedAt?: string;
};
~~~

Canonical location data remains in src/data/chongqing-places.ts during the first implementation phase.

Article frontmatter adds optional fields:

~~~yaml
primaryPlaceId: hongyadong
placeIds:
  - hongyadong
  - jiefangbei
  - yangtze-river-cableway
routePlaceIds:
  - jiefangbei
  - shibati
  - hongyadong
verifiedAt: 2026-11-27
sourceNotes:
  - Official attraction timetable
  - Local transport operator
~~~

Field semantics:

- primaryPlaceId identifies the main location and controls the article location module.
- placeIds connects nearby places, related guides and route suggestions.
- routePlaceIds controls ordered itinerary stops.
- verifiedAt records when dynamic facts were checked.
- sourceNotes preserves provenance for prices, hours and booking rules.

All fields are optional so existing content continues to build.

## 9. Shared Components

### 9.1 Keep CityMap for the homepage

Do not extract a generic mapping framework before the second use case is implemented.

Initial changes to CityMap:

- Add visible introduction.
- Reduce height.
- Fix attribution.
- Add full-screen control.
- Generate semantic place links.
- Add event tracking.
- Preserve current clustering and popup logic.

### 9.2 Add PlaceDirectory

Create a server-rendered component driven by the same place collection.

The directory is the accessible and no-JavaScript alternative to the map.

### 9.3 Add ArticleLocation

Display it after Quick Facts when primaryPlaceId is available.

Content order:

1. Place and Chinese name.
2. Why the place matters.
3. Address or nearest known point.
4. Metro, entrance or pickup instructions.
5. Static location preview.
6. Google Maps and Amap links.
7. Two nearby guides.

The component should omit map actions when coordinates or navigation data are unavailable.

### 9.4 Add ItineraryRouteMap

Use it for itinerary articles.

Required:

- Numbered stops.
- Ordered path.
- Walk, metro and taxi segments.
- Vertical or elevation warnings.
- Alternative routing note.
- A text version of the complete route.

Prefer SVG or a pre-rendered static map for the initial release. Interactive MapLibre can be opened separately.

## 10. Technical Delivery Plan

### Phase P0 Detailed Plan: Compliance and Homepage | 详细规划：合规与首页

Time: 3 to 4 working days

Objective: make the existing homepage map legally presentable, understandable and usable before adding more map features.

#### Work breakdown

| ID | Workstream | Implementation detail | Primary touchpoints | Output | Acceptance |
|---|---|---|---|---|---|
| P0-01 | Map attribution | Restore MapLibre source-driven attribution or add a custom attribution that includes OpenFreeMap, OpenMapTiles and OpenStreetMap links | src/components/CityMap.astro | Complete attribution in the map UI | All three sources are visible, readable and linked |
| P0-02 | Mobile attribution | Remove the mobile rule that hides the attribution text | src/components/CityMap.astro | Attribution remains visible at every breakpoint | Verified at 390px, 768px and desktop widths |
| P0-03 | Boundary provenance | Trace public/data/chongqing-boundary.geojson through repository history and record source, licence, transformations and restrictions | public/data/chongqing-boundary.geojson and a new docs/map-data-sources.md | Provenance record or replacement boundary file | The team can identify the source and applicable sharing requirements |
| P0-04 | Boundary replacement decision | Replace the boundary if provenance cannot be established. Prefer an OSM-derived relation with documented ODbL handling or authorized official data | public/data/chongqing-boundary.geojson and docs/map-data-sources.md | Reviewed boundary dataset | No unclear-source boundary is shipped on the public site |
| P0-05 | Third-party notices | Record MapLibre, OpenFreeMap, OpenMapTiles, OpenStreetMap and boundary-data notices | New THIRD_PARTY_NOTICES.md | Repository-level licence notice | Map dependencies and data attribution have a durable project record |
| P0-06 | Homepage introduction | Replace the screen-reader-only H1 with a visible H1, one-sentence value statement and an unobtrusive visual treatment | src/components/CityMap.astro and related page styles | Visible homepage introduction | The H1 and statement appear in initial HTML without JavaScript |
| P0-07 | Primary action | Add "Explore city centre". It should focus the city map and keep the visitor in the discovery flow | src/components/CityMap.astro | Working primary action | Clicking it changes the map view without losing page context |
| P0-08 | Secondary action | Add "Browse all guides". It should jump to the server-rendered place directory | src/components/CityMap.astro and the new PlaceDirectory component | Working directory anchor link | Keyboard and pointer activation both reach the directory |
| P0-09 | Map height | Reduce the desktop map to approximately clamp(440px, 64svh, 620px) and mobile to approximately clamp(400px, 58svh, 540px) | src/components/CityMap.astro | More compact map section | A 390 by 844 viewport can reach the directory with normal scrolling |
| P0-10 | Expanded map | Add "Expand map" on compact layouts and a full-screen state with an explicit close action | src/components/CityMap.astro | Mobile-friendly expanded map | Escape and the close control both exit, and the previous scroll position is restored |
| P0-11 | Gesture control | Ensure the compact map does not lock page scrolling and that map gestures are intentional | src/components/CityMap.astro | Predictable touch and wheel behaviour | Users can scroll past the map without getting trapped |
| P0-12 | Static fallback | Add a lightweight static Chongqing preview or structured placeholder before MapLibre finishes loading | src/components/CityMap.astro and public assets | Useful initial visual state | The homepage remains understandable when tiles or JavaScript fail |
| P0-13 | Place directory | Render a complete semantic list from the same place collection used by the map | New PlaceDirectory component and src/data/chongqing-places.ts | Crawlable and accessible place list | Every visible point has a text entry, action or preparation state |
| P0-14 | Point target audit | Confirm that all 17 place records target a valid guide or route, or show "Guide coming soon" | src/data/chongqing-places.ts | Reviewed place-to-guide map | No point promises a destination that does not exist |
| P0-15 | Navigation links | Add a distinct "Directions" action in map popups for Google Maps and Amap where data exists | src/data/chongqing-places.ts and src/components/CityMap.astro | External navigation entry | External navigation is visually distinct from on-site guide links |
| P0-16 | Accessibility | Label the map region, keep semantic controls, test keyboard focus, popup access, zoom and close behaviour, and support reduced motion | src/components/CityMap.astro | Accessible discovery surface | Keyboard-only and screen-reader smoke tests pass |
| P0-17 | Map failure state | Preserve the directory and a clear map-error message when MapLibre, workers or tiles fail | src/components/CityMap.astro | Graceful failure state | Blocking OpenFreeMap requests leaves navigation and guide access intact |
| P0-18 | Initial performance | Use a static preview and defer the MapLibre runtime and tile requests on compact or constrained connections | src/components/CityMap.astro and map loading utilities | Intent-based map loading | MapLibre is not the LCP element on mobile |
| P0-19 | Analytics | Add anonymous events for preview visibility, expansion, readiness, failure, place opening, guide clicks and directions clicks | src/components/CityMap.astro and existing analytics utility | Baseline measurement | Events distinguish map discovery from actual guide navigation |
| P0-20 | Verification | Run build, responsive, no-JavaScript, blocked-tile, keyboard and Lighthouse checks, and capture desktop and mobile review screenshots | Test notes or PR checklist | P0 release evidence | All P0 acceptance criteria are evidenced |

#### Suggested sequence

| Day | Work |
|---|---|
| Day 1 | Complete attribution, boundary provenance and third-party notices |
| Day 2 | Add visible H1, statement and both actions, then adjust map height |
| Day 3 | Add expanded-map behaviour, static fallback and server-rendered place directory |
| Day 4 | Validate every point target, add analytics, test accessibility and performance, and record release evidence |

#### P0 entry and exit criteria

Entry criteria:

- The current site builds successfully.
- The homepage remains the approved discovery surface.
- The map provider remains MapLibre and OpenFreeMap for this phase.

Exit criteria:

- The P0 release satisfies every acceptance column above.
- No mobile viewport hides required attribution.
- No published boundary data has undocumented provenance.
- The homepage communicates the product without requiring map JavaScript.
- Every map point has a useful next action or preparation state.
- The full place directory survives a blocked tile-provider request.
- Analytics can answer whether map interaction leads to guide navigation.

### Phase P1: Map-to-guide closure

Time: 1 to 2 weeks

Tasks:

1. Add canonical place IDs to relevant articles.
2. Implement ArticleLocation and ItineraryRouteMap.
3. Add navigation links to place records.
4. Build the full server-rendered PlaceDirectory.
5. Replace same-category-only related links with place and route-aware recommendations.
6. Connect all 17 map points to a valid target or preparation state.
7. Add map and guide analytics events.
8. Add build-time reference checks for place IDs and article routes.

Acceptance:

- Every map popup has a useful next action.
- The homepage HTML source contains all place links.
- Every itinerary article has an accessible ordered stop list.
- Missing or invalid place IDs fail validation during build.

### Phase P2: Performance and intent loading

Time: 3 to 5 working days

Tasks:

1. Show a lightweight static map preview before MapLibre initializes.
2. On mobile and Save-Data connections, initialize the interactive map after explicit expansion.
3. Delay map tiles until the map is visible or requested.
4. Prevent MapLibre from loading on unrelated article pages.
5. Add preconnect hints only where the map is likely to load.
6. Disable unnecessary pitch and rotation interactions.
7. Verify layout stability during initialization.

Acceptance:

- MapLibre is not the LCP resource.
- Cold mobile load remains usable when tile requests are blocked.
- CLS remains below 0.1.
- No unrelated article downloads the map runtime.

### Phase P3: Layer expansion

Time: after the first 30 content pages are established

Potential layers:

- City icons.
- Day trips.
- Food stops.
- Arrival and transit.
- One-day routes.

Acceleration:

- Add a layer only after at least three validated points and corresponding pages exist.
- Keep a layer-specific empty state.
- Do not use decorative or unverified points to fill a layer.

## 11. Loading and Performance Budget

Current map implementation references:

- MapLibre script module.
- MapLibre worker module.
- MapLibre CSS.
- OpenFreeMap style and TileJSON.
- Vector tiles and glyphs.
- Local boundary GeoJSON.

Targets:

| Metric | Target |
|---|---|
| Largest Contentful Paint | 2.5 seconds or less |
| Cumulative Layout Shift | Less than 0.1 |
| Interaction to Next Paint | 200ms or less |
| Map initialization | User-visible preview before delayed map work |
| No-JS content | Complete place directory and guide links |
| Failed tiles | Static preview and directory remain usable |

Loading policy:

- Desktop homepage may initialize the map after idle, visibility and connection checks.
- Mobile homepage uses a static preview until the visitor expands the map.
- Article location modules use static previews.
- Interactive article maps initialize only after an explicit action.
- Non-map pages do not import MapLibre.

## 12. Accessibility Requirements

- Use a visible semantic H1.
- Keep the map region labelled.
- Provide the place directory as a text alternative.
- Make every map action available with a standard HTML link where possible.
- Support keyboard focus on controls and popups.
- Support Escape for expanded-map dismissal.
- Maintain visible focus styles.
- Provide alternative descriptions for route SVGs.
- Do not rely on colour alone for city, day-trip or transport categories.
- Verify reduced-motion behaviour.
- Test at 200% browser zoom.

## 13. Copyright and Map Compliance

### 13.1 Attribution

The complete attribution must remain visible:

> OpenFreeMap, OpenMapTiles and OpenStreetMap

Provide links to the appropriate project and licence pages.

Do not hide attribution under mobile breakpoints, toggles or off-screen containers.

### 13.2 Boundary data

Before further map investment:

1. Record where chongqing-boundary.geojson came from.
2. Record its licence and any transformation performed.
3. Replace it when provenance cannot be established.
4. Consider whether a derived database triggers ODbL sharing obligations.
5. Check China-specific map-review requirements if the site is publicly offered in mainland China.

No Amap, Baidu or other provider tiles should be copied, screenshotted or exported without the applicable licence.

### 13.3 Third-party notices

Maintain a repository notice covering:

- MapLibre GL JS.
- OpenFreeMap data or service attribution.
- OpenMapTiles.
- OpenStreetMap contributors.
- Any replacement boundary-data source.

## 14. Analytics and Measurement

Record anonymous events:

| Event | Purpose |
|---|---|
| map_preview_visible | Determine whether the static preview enters the viewport |
| map_expand | Measure mobile interactive-map intent |
| map_ready | Measure successful initialisation |
| map_failed | Identify tile, worker or client failures |
| map_view_change | Compare province and city-core interest |
| map_place_open | Measure point engagement |
| map_guide_click | Measure map-to-guide conversion |
| map_directions_click | Measure external navigation intent |
| article_location_view | Measure article location-module visibility |
| article_directions_click | Compare location-card conversion |

Include non-sensitive context:

- Place ID.
- Source page path.
- Destination type.
- Map view.
- Device layout category.

Do not collect precise location, freeform search text or clipboard content.

Target metrics after establishing a baseline:

- At least 15 percent of map place opens lead to a guide or route.
- Homepage map-to-guide clicks exceed the static-directory baseline.
- External navigation clicks are tracked separately from on-site guide clicks.
- CLS remains below 0.1.
- LCP remains at or below 2.5 seconds for the mobile 75th percentile where field data is available.

## 15. Content Model and Internal Linking

Current related content defaults to three articles from the same category. Replace this with links weighted by:

1. Shared place IDs.
2. Nearby geography.
3. Route participation.
4. Arrival or transport relevance.
5. Same category as a fallback.

Each article should link to three to five pages across categories where relevant.

Examples:

- Hongyadong links to Jiefangbei, Qiansimen Bridge, the night-view guide and a one-day route.
- Liziba links to Eling Park, the Erchang area and the metro exit guide.
- Wulong links to the 5-day itinerary, rail arrival guidance and packing or timing advice.
- Airport guide links to Jiefangbei, taxi pickup information and payment setup.

Avoid generating near-duplicate pages for the same query.

## 16. Content Rollout

### 16.1 First release batch

Run the seven hidden itinerary drafts through editorial, fact, source and structured-data review before publication:

- One-day itinerary.
- Three-day itinerary.
- Five-day itinerary.
- Wulong day trip.
- Dazu Rock Carvings day trip.
- Fuling 816 day trip.
- Three Gorges cruise guide.

The simultaneous release should only occur when each page is accurate and internally complete. A smaller, reliable release is preferable to publishing unfinished pages.

### 16.2 Content slate

| Priority | Target page | Current state | Main intent |
|---|---|---|---|
| P0 | One Day in Chongqing | Existing draft | Chongqing one day itinerary |
| P0 | Three-Day Chongqing Itinerary | Existing draft | Chongqing 3 day itinerary |
| P0 | Five-Day Chongqing Itinerary | Existing draft | Chongqing 5 day itinerary |
| P0 | Wulong Day Trip | Existing draft | Wulong from Chongqing |
| P0 | Dazu Rock Carvings Day Trip | Existing draft | Dazu from Chongqing |
| P0 | Fuling 816 Day Trip | Existing draft | Fuling 816 from Chongqing |
| P0 | Three Gorges Cruise | Existing draft | Cruise from Chongqing |
| P0 | Airport to Jiefangbei | Existing guide, expand | Chongqing airport to Jiefangbei |
| P0 | North Railway Station to City | New | Chongqing North Station to Jiefangbei |
| P0 | West Railway Station to City | New | Chongqing West Station to Jiefangbei |
| P0 | Hongyadong entrances | Existing guide, expand | Hongyadong best entrance |
| P0 | Liziba after the photo | New | Liziba what to do nearby |
| P0 | Yangtze cableway direction | Existing guide, expand | Cableway north or south station |
| P0 | Metro exits for visitors | New | Chongqing metro exit |
| P0 | Didi pickup points | New | How to call Didi in Chongqing |
| P1 | Shibati to Jiefangbei walk | Existing guide, expand | Shibati walking route |
| P1 | Kuixinglou access | Existing guide, expand | Kuixinglou viewpoint entrance |
| P1 | Eling to Nanbin Road walk | Existing guide, expand | Eling Park to Nanbin Road |
| P1 | Ciqikou crowd timing | Existing guide, expand | Ciqikou best time to visit |
| P1 | Jinfo Mountain day trip | New | Jinfo Mountain from Chongqing |
| P1 | Simian Mountain day trip | New | Simian Mountain Chongqing |
| P1 | Diaoyu Fortress day trip | New | Diaoyu Fortress from Chongqing |
| P1 | Baidi City route | New | Chongqing to Baidi City |
| P1 | Gongtan Ancient Town | New | Gongtan ancient town transport |
| P1 | Wushan Small Gorges | New | Wushan from Chongqing |
| P1 | Chongqing Zoo | New | Chongqing Zoo tickets and pandas |
| P2 | Rainy-day Chongqing | New | Things to do in Chongqing when it rains |
| P2 | Layover itinerary | New | Chongqing layover things to do |
| P2 | Chengdu transfer | New | Chongqing to Chengdu high-speed rail |
| P2 | Guanyinqiao food walk | New | Guanyinqiao food guide |

### 16.3 Weekly cadence

| Weeks | Content work |
|---|---|
| 1 | Review and release the seven drafts |
| 2 to 4 | Complete airport and station arrival cluster plus Hongyadong, Liziba and cableway access |
| 5 to 8 | Complete metro, taxi, day-trip and walking-route pages |
| 9 to 12 | Complete remaining rain, layover, transfer and food pages, then consolidate overlaps |

A realistic production rate is two new or materially expanded pages per week after the initial draft-review batch.

### 16.4 Article acceptance criteria

- The title contains the place and a specific question.
- The first paragraph answers the main question.
- Quick Facts include opening status, duration, best time, cost or transport when applicable.
- A static map or entrance diagram accompanies the page.
- The main route and at least one alternative are documented.
- At least five phrases match the actual on-site scenario.
- Every coordinate is represented by readable text.
- The article has three to five cross-category internal links.
- Dynamic facts show a verification date.
- Article, Breadcrumb and applicable FAQ structured data validate.
- A crawlable H2 explains the core decision even when JavaScript is disabled.

## 17. SEO Plan

The homepage and all core place pages must include useful text in the initial HTML.

Priorities:

- Crawlable place directory.
- Descriptive place and route headings.
- Cross-category internal links.
- Search Console coverage monitoring.
- FAQ use only where the answers are visibly present.
- No indexable content that exists exclusively in map popups.
- One canonical page per search intent.
- Regular refresh of hours, prices, routes and seasonal information.

The first search focus should be problem-driven queries:

- Place entrances and exits.
- Travel between attractions.
- Airport and railway station transfers.
- Metro exits.
- Taxi pickup points.
- Queue timing and rainy alternatives.
- Food ordering and practical Mandarin.

Broad queries such as "Chongqing travel guide" and "things to do in Chongqing" remain useful, but the site should not depend on them for initial growth.

## 18. Delivery Backlog

### P0

- Restore map attribution.
- Document the boundary source.
- Add visible homepage positioning.
- Reduce map height.
- Add a complete server-rendered directory.
- Add mobile full-screen map.
- Verify guide targets for all 17 places.
- Review and release the seven itinerary drafts after quality approval.
- Add no-JavaScript and map-failure acceptance tests.

### P1

- Add primaryPlaceId, placeIds and routePlaceIds to content.
- Add ArticleLocation.
- Add ItineraryRouteMap.
- Make related content place-aware.
- Add the arrival and access content cluster.
- Add map analytics events.
- Add performance monitoring and cold mobile testing.

### P2

- Introduce static preview plus intent loading.
- Add city, day-trip, food and transit layers.
- Add the remaining content slate.
- Refine page titles and descriptions from Search Console data.
- Evaluate map-to-guide conversion after a minimum four-week observation period.

## 19. Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Boundary provenance remains unknown | Licence and publication risk | Document or replace before adding more boundary-dependent features |
| Map dominates the first viewport | Content discoverability and LCP decline | Compact map, visible title and immediate directory |
| Mobile gestures trap page scrolling | Frustrating navigation | Cooperative gestures, compact map and explicit full-screen mode |
| MapLibre and worker payload increase load cost | Slower mobile experience | Static preview and intent loading |
| Many map points remain unlinked | Misleading discovery experience | Preparation states and build-time reference checks |
| External map opens wrong marker or entrance | User loses trust | Test directions by place and add entrance-specific notes |
| Generic articles duplicate competitors | Weak search differentiation | Prioritize specific operational questions |
| Dynamic fare and scheduling data becomes stale | Accuracy failure | Verification dates and source notes |
| OpenFreeMap public service availability changes | Temporary map failure | Static fallback and a documented replacement-provider plan |

## 20. Definition of Done

The first implementation release is complete when:

- The homepage has a visible H1, value statement and two direct guide actions.
- The map remains visible and usable beneath that introduction.
- The map is compact by default on mobile and can be expanded.
- Required attribution is visible and linked at all widths.
- The boundary source and licence are documented or the file has been replaced.
- The full place directory is server-rendered.
- All 17 map points have a valid link or explicit preparation state.
- Relevant articles show a location module and directions.
- Itinerary drafts have ordered, readable route data before publication.
- The homepage and article pages remain useful with JavaScript disabled.
- The site builds successfully.
- Performance and accessibility checks meet the targets in this document.
- Analytics events can distinguish map discovery, guide navigation and external directions.

## 21. Decisions Recorded by This Plan

- Retain MapLibre with OpenFreeMap and OpenStreetMap attribution for the initial interactive-map implementation.
- Use a map-first homepage with visible editorial context.
- Use server-rendered directories and articles as the durable content layer.
- Use static location and route diagrams in articles before adding interactive map instances.
- Use canonical place IDs rather than duplicating coordinates in article frontmatter.
- Publish the existing itinerary drafts only after quality review.
- Prioritize specific travel execution pages over generic attraction lists.
- Defer login, cloud collections, a general-purpose planner and booking integration.
