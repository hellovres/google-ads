# Third-Party Notices

Last reviewed: 2026-11-27

Chongqing Field Guide includes software, map services and geographic data maintained by third parties. This file records the principal dependencies used by the homepage map.

## MapLibre GL JS

- Project: https://maplibre.org/
- Package: maplibre-gl
- Copyright: MapLibre contributors
- Licence: BSD 3-Clause
- Usage: Client-side vector map rendering.

The package's licence text is distributed with the npm package and remains applicable to the compiled application.

## OpenFreeMap

- Project: https://openfreemap.org/
- Usage: Public vector tile service and Liberty map style.
- Software licence: MIT.
- Tile and style use: Subject to OpenFreeMap's published terms and attribution requirements.
- Commercial use: OpenFreeMap currently states that commercial use is allowed.
- Service availability: The public instance does not provide an SLA.

## OpenMapTiles

- Project: https://www.openmaptiles.org/
- Usage: Vector tile schema and style foundations used by OpenFreeMap.
- Attribution: OpenMapTiles, as required by the map style and provider.

## OpenStreetMap

- Project: https://www.openstreetmap.org/
- Data copyright: OpenStreetMap contributors.
- Licence: Open Database License 1.0.
- Copyright and attribution guidance: https://www.openstreetmap.org/copyright
- Usage: Map data, place geometry, Chongqing boundary and county-level boundary source.

Displayed attribution:

~~~text
© OpenStreetMap contributors
~~~

Public adaptations of a derived OpenStreetMap database may be subject to ODbL sharing requirements.

## Chongqing Boundary

- Source dataset: OpenStreetMap relation 913069.
- Geometry export service: polygons.openstreetmap.fr.
- Published files:
  - public/data/chongqing-boundary.geojson
  - public/data/chongqing-districts-source.geojson
  - public/data/chongqing-districts.geojson
- County-level geometry: 38 formal county-level administrative relations linked from relation 913069, plus documented Jiangbei/Yubei boundary fallbacks.
- Licence: ODbL 1.0.
- Detailed provenance: docs/map-data-sources.md.

## Natural Earth

- Project: https://www.naturalearthdata.com/
- Usage: The Liberty style may reference Natural Earth shaded-relief imagery.
- Status: Public-domain source data.
- Site behaviour: The current implementation hides the Natural Earth layer after style load.

## Maintenance

Review this file whenever the map library, tile provider, map style, boundary source or navigation provider changes.
