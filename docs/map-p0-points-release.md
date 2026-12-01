# Map P0 Point and Label Correction

Date: 2026-12-01

## Delivered

- `src/data/chongqing-places.json` is the single data source, with `chongqing-places.ts` providing the typed application adapter.
- The build validates every point against the full Chongqing boundary with Turf.
- Static preview generation now uses the same boundary and place coordinates as the interactive map.
- Map bounds and maximum panning bounds are derived from the Chongqing boundary.
- A generated mask dims areas outside Chongqing before points and the boundary outline are drawn.
- POI, airport, transit and house-number label layers are hidden from the base map.
- All 17 current place points pass coordinate-range and point-in-polygon validation.

## Generated Assets

| Asset | Purpose | Size |
| --- | --- | ---: |
| `public/data/chongqing-boundary-lite.geojson` | Runtime boundary | 35.5 KB |
| `public/data/chongqing-mask.geojson` | Outside-boundary mask | 34.6 KB |
| `public/images/chongqing-map-preview.svg` | Static preview from shared source data | 27.9 KB |

## Verification

- `npm run build`: success, 35 static pages generated.
- Build validation: 17/17 places inside Chongqing.
- Desktop interactive map: ready state, 17 markers, no console errors.
- Mobile 390 px viewport: no horizontal overflow, expanded map ready, 17 markers.
- External POI and nearby place labels are suppressed or heavily dimmed outside the boundary.
