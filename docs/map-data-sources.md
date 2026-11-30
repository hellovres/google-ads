# Map Data Sources

Last reviewed: 2026-11-27

This document records the source, licence and transformation history for map data distributed with Chongqing Field Guide.

## 1. Chongqing Administrative Boundary

Published file:

- public/data/chongqing-boundary.geojson

Previous state:

- The repository contained one Chongqing boundary feature.
- Its properties used AMap-style administrative codes and metadata.
- The commit that introduced the file did not record an upstream URL, licence or extraction method.
- The unresolved provenance was treated as a release blocker.

Replacement source:

- Source dataset: OpenStreetMap relation 913069.
- Canonical relation page: https://www.openstreetmap.org/relation/913069
- Geometry service: https://polygons.openstreetmap.fr/
- Extraction URL: https://polygons.openstreetmap.fr/get_geojson.py?id=913069&params=0
- Retrieval date: 2026-11-27.
- Retrieved geometry: MultiPolygon.
- Coordinates: longitude around 105.2868 to 110.1944, latitude around 28.1617 to 32.2042.
- Ring count at retrieval: 7.
- Coordinate reference system: EPSG:4326, WGS 84.

Transformation:

- The source service returned a bare GeoJSON geometry.
- The geometry was placed inside a standard GeoJSON FeatureCollection.
- Non-geometric provenance properties were added.
- No coordinate values were simplified or otherwise altered.

Published properties include:

- source
- source_url
- source_service
- source_query
- osm_rel_id
- license
- attribution
- retrieved_at
- coordinate_reference_system
- transformation

## 2. Licence and Attribution

OpenStreetMap data is available under the Open Database License 1.0.

This permits commercial and non-commercial use when the attribution and database notice requirements are met. Publicly distributed adaptations of a derived database may need to remain available under compatible sharing terms.

The site must display:

~~~text
© OpenStreetMap contributors
~~~

The OpenStreetMap attribution should link to:

https://www.openstreetmap.org/copyright

The site also displays attribution for OpenFreeMap and OpenMapTiles as supplied by the selected map style and tile source.

## 3. Boundary Accuracy and China Map Review

OpenStreetMap is an international collaborative map dataset. Its depiction of administrative boundaries may differ from the official Chinese published map standard.

The boundary in this project is used to indicate the approximate extent of Chongqing inside an English-language travel guide. It is not a legal survey, a navigation dataset for border areas or an official administrative map.

Before distributing a map product specifically in mainland China, review:

- China map review requirements.
- Requirements for an approved map review number.
- Administrative-boundary presentation requirements.
- Government or licensed survey-data requirements where applicable.

This review is separate from copyright compliance.

## 4. Update Procedure

When refreshing the boundary:

1. Confirm relation 913069 still identifies Chongqing.
2. Re-download the GeoJSON geometry using the documented URL.
3. Record the retrieval date and relation identifier.
4. Confirm that the geometry is a Polygon or MultiPolygon.
5. Wrap the geometry in a FeatureCollection.
6. Preserve source, licence and transformation properties.
7. Run JSON and build validation before deployment.
8. Update this document if the source, relation ID or extraction service changes.

## 5. Maintainer Note

Do not replace this file with a screenshot-derived boundary, a copied commercial map tile or an exported AMap/Baidu boundary unless the project has a documented licence that permits that distribution.
