# Map P0 Release Checklist

Date: 2026-11-27  
Scope: Compliance and homepage implementation from the Map and Content Implementation Plan  
Status: Implemented and locally verified

## Delivered

| Item | Status | Evidence |
|---|---|---|
| Complete map attribution | Done | OpenFreeMap, OpenMapTiles and OpenStreetMap links are visible in the map legend |
| Mobile attribution | Done | Attribution remains visible at 390px and includes links |
| Boundary provenance | Done | Boundary replaced with OSM relation 913069 and documented in docs/map-data-sources.md |
| Boundary replacement | Done | public/data/chongqing-boundary.geojson contains a sourced ODbL MultiPolygon |
| Third-party notices | Done | THIRD_PARTY_NOTICES.md covers the map stack and data sources |
| Visible homepage introduction | Done | Semantic H1, product statement and guide count are rendered without JavaScript |
| Primary action | Done | Explore the city core links to the map and moves the loaded map to the city-core view |
| Secondary action | Done | Browse all guides links to the server-rendered place directory |
| Compact map height | Done | Desktop and mobile use reduced clamp-based heights |
| Expanded map | Done | Mobile expansion uses a fixed viewport state with a visible close action |
| Gesture control | Done | Cooperative gestures are enabled, and the page can scroll past the compact map |
| Static preview | Done | public/images/chongqing-map-preview.svg shows the boundary and all 17 points |
| Place directory | Done | PlaceDirectory.astro renders all 17 places in HTML |
| Place target audit | Done | Eight place records resolve to existing guides, and nine display Guide in preparation |
| External navigation | Done | Google Maps links are present in the place directory and map popups |
| Accessibility | Done | Map region, static text alternative, visible H1, keyboard controls, reduced motion and Escape dismissal are implemented |
| Failure state | Done | Invalid map-style test displayed the static preview, error message and Browse places link |
| Initial performance | Done | Compact layouts use the static preview and defer MapLibre until the interactive map is requested |
| Analytics | Done | Anonymous map and place events are wired to GA4 when available |
| Verification | Done | Build, responsive, no-JavaScript markup, failure and interaction checks are recorded below |

## Verification Record

### Build

- Command: npm run build
- Result: success
- Static pages generated: 35

### Boundary data

- Format: GeoJSON FeatureCollection
- Geometry: MultiPolygon
- OSM relation: 913069
- Licence: ODbL 1.0
- Coordinate reference system: EPSG:4326
- Coordinate points: 15,129
- Rings: 7
- File size: approximately 375 KB

### Point data

- Places: 17
- Valid existing guide targets: 8
- Guide-in-preparation states: 9
- Missing linked targets: 0
- Coordinates outside the Chongqing audit bounds: 0

### Responsive checks

Viewport tested: 390 by 844 CSS pixels.

- Document scroll width: 375
- Document client width: 375
- Horizontal overflow: none
- Visible H1: yes
- Interactive-map trigger enabled on compact layout: yes
- Attribution visible: yes
- Directory follows the map in normal document flow: yes

Full-screen map:

- Opened from the compact map action
- Entered a 100dvh fixed state
- Close action became visible
- Escape removed the expanded state
- Body scrolling returned to visible
- Previous scroll position was restored
- Focus returned to the map action

### Server-rendered fallback

The response HTML contains:

- The visible homepage H1
- The static map preview
- All 17 directory items
- Eight unique guide destinations
- Nine Guide in preparation states
- Attribution links for all three map sources
- The Browse all guides anchor

### Failure-mode check

The map style URL was temporarily pointed at an unavailable local address.

Result:

- The static preview remained visible
- The error message and Browse places link appeared
- The page directory remained rendered
- The expand action was disabled
- The formal OpenFreeMap style URL was restored immediately after the test

### Browser console

Normal map flow produced no application error or warning logs during the inspected state.

## Outstanding Follow-Up

These items remain outside the compliance-and-homepage P0 release:

- Amap directions require verified GCJ-02 coordinates and a deliberate source process.
- Main mainland China map-review requirements need a formal jurisdiction-specific review before a mainland product launch.
- The seven existing itinerary drafts require editorial and fact review before publication.
- Field LCP and INP data require deployed analytics or a separate Lighthouse run.
- Interactive article location modules and route diagrams belong to the P1 map-to-guide closure phase.
