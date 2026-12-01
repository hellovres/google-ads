# Map P0 Performance and Authorization Isolation

Date: 2026-12-01

## Delivered

- The initial page renders the static map preview without loading MapLibre.
- The interactive map loads only after the user selects a map action or place.
- The map loading state no longer overlays the static preview on first view.
- Interactive map initialization falls back after eight seconds without blocking content.
- Map marker photos are replaced with lightweight CSS markers.
- The runtime boundary uses a generated simplified GeoJSON file of about 35 KB.
- Nonessential basemap POI and transit label layers are hidden after map load.
- OpenFreeMap, OpenMapTiles and OpenStreetMap attribution remains available behind the compact `Map info` control.
- The initial page no longer preconnects to the external map tile host.

## Verification

- `npm run build`: success, 35 static pages generated.
- Initial desktop and mobile views: no `maplibre-gl` runtime chunk request.
- Initial desktop and mobile views: no boundary or OpenFreeMap request.
- Click-to-load: MapLibre, style, sprites and the simplified boundary load on demand.
- Simulated map-provider failure: static preview, status message and place directory remain available.
- 390 px mobile viewport: no horizontal overflow.

## Resource Changes

| Asset | Before | After |
| --- | ---: | ---: |
| Boundary GeoJSON | 366 KB | 35.5 KB |
| Initial CityMap script | 13.4 KB | 13.4 KB |
| MapLibre runtime on initial view | Loaded automatically | Not requested until interaction |
| Map marker photo requests | 17 eager images | None |
