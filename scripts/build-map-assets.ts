import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import bbox from '@turf/bbox';
import booleanPointInPolygon from '@turf/boolean-point-in-polygon';
import mask from '@turf/mask';
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from 'geojson';

const root = process.cwd();
const placesInputPath = path.join(root, 'src/data/chongqing-places.json');
const boundaryInputPath = path.join(root, 'public/data/chongqing-boundary.geojson');
const boundaryOutputPath = path.join(root, 'public/data/chongqing-boundary-lite.geojson');
const maskOutputPath = path.join(root, 'public/data/chongqing-mask.geojson');
const previewOutputPath = path.join(root, 'public/images/chongqing-map-preview.svg');
const widePreviewOutputPath = path.join(root, 'public/images/chongqing-map-preview-wide.svg');
const mobilePreviewOutputPath = path.join(root, 'public/images/chongqing-map-preview-mobile.svg');
const locationMapDirectory = path.join(root, 'public/images/location-maps');
const tolerance = Number(process.env.MAP_SIMPLIFY_TOLERANCE ?? 0.0035);

type Position = [number, number];
type PolygonGeometry = Polygon | MultiPolygon;
type BoundaryFeature = Feature<PolygonGeometry>;
type LocationPrecision =
  | 'entrance'
  | 'station'
  | 'monument'
  | 'site'
  | 'visitor-center'
  | 'summit'
  | 'area-center';
type PlaceData = {
  id: string;
  name: string;
  zh: string;
  area: string;
  coordinates: Position;
  kind: 'city' | 'region';
  href?: string;
  coordinateSource: string;
  coordinateReferenceSystem: 'WGS84';
  sourceUrl: string;
  verifiedAt: string;
  locationPrecision: LocationPrecision;
  accuracyMeters: number;
  precisionNote: string;
  referenceCoordinates: Position;
  maxReferenceDistanceMeters: number;
};

function distanceMeters(start: Position, end: Position) {
  const earthRadius = 6_371_008.8;
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const latitudeDelta = toRadians(end[1] - start[1]);
  const longitudeDelta = toRadians(end[0] - start[0]);
  const startLatitude = toRadians(start[1]);
  const endLatitude = toRadians(end[1]);
  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(startLatitude) * Math.cos(endLatitude) * Math.sin(longitudeDelta / 2) ** 2;
  return 2 * earthRadius * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

function squaredSegmentDistance(pointValue: Position, start: Position, end: Position) {
  let x = start[0];
  let y = start[1];
  let dx = end[0] - x;
  let dy = end[1] - y;

  if (dx !== 0 || dy !== 0) {
    const t =
      ((pointValue[0] - x) * dx + (pointValue[1] - y) * dy) / (dx * dx + dy * dy);
    if (t > 1) {
      x = end[0];
      y = end[1];
    } else if (t > 0) {
      x += dx * t;
      y += dy * t;
    }
  }

  dx = pointValue[0] - x;
  dy = pointValue[1] - y;
  return dx * dx + dy * dy;
}

function simplifyLine(points: Position[], squaredTolerance: number) {
  if (points.length <= 2) return points;

  const simplified = [points[0]];
  const stack: Array<[number, number]> = [[0, points.length - 1]];

  while (stack.length > 0) {
    const [first, last] = stack.pop()!;
    let maxDistance = squaredTolerance;
    let index = -1;

    for (let i = first + 1; i < last; i += 1) {
      const distance = squaredSegmentDistance(points[i], points[first], points[last]);
      if (distance > maxDistance) {
        index = i;
        maxDistance = distance;
      }
    }

    if (index !== -1) {
      stack.push([index, last], [first, index]);
    } else {
      simplified.push(points[last]);
    }
  }

  return simplified;
}

function simplifyRing(ring: Position[], squaredTolerance: number) {
  if (ring.length <= 4) return ring;

  const isClosed =
    ring[0][0] === ring[ring.length - 1][0] && ring[0][1] === ring[ring.length - 1][1];
  const source = isClosed ? ring.slice(0, -1) : ring.slice();
  const simplified = simplifyLine(source, squaredTolerance).map(
    ([longitude, latitude]) =>
      [Number(longitude.toFixed(5)), Number(latitude.toFixed(5))] as Position,
  );

  if (simplified.length < 3) return ring;
  if (isClosed) simplified.push(simplified[0]);
  return simplified;
}

function simplifyPolygon(polygon: Position[][], squaredTolerance: number) {
  return polygon
    .map((ring) => simplifyRing(ring, squaredTolerance))
    .filter((ring) => ring.length >= 4);
}

function simplifyGeometry(geometry: PolygonGeometry, squaredTolerance: number): PolygonGeometry {
  if (geometry.type === 'Polygon') {
    return {
      type: 'Polygon',
      coordinates: simplifyPolygon(geometry.coordinates as Position[][], squaredTolerance),
    };
  }

  return {
    type: 'MultiPolygon',
    coordinates: geometry.coordinates
      .map((polygon) => simplifyPolygon(polygon as Position[][], squaredTolerance))
      .filter((polygon) => polygon.length > 0),
  };
}

function webMercator([longitude, latitude]: Position): Position {
  const clampedLatitude = Math.max(-85, Math.min(85, latitude));
  return [
    (longitude * Math.PI) / 180,
    Math.log(Math.tan(Math.PI / 4 + (clampedLatitude * Math.PI) / 360)),
  ];
}

function polygonRings(geometry: PolygonGeometry): Position[][] {
  return geometry.type === 'Polygon'
    ? (geometry.coordinates as Position[][])
    : (geometry.coordinates as Position[][][]).flat();
}

function createMapProjection(
  boundary: BoundaryFeature,
  width: number,
  height: number,
  padding: number,
) {
  const projectedRings = polygonRings(boundary.geometry).map((ring) =>
    ring.map((coordinate) => webMercator(coordinate as Position)),
  );
  const allPoints = projectedRings.flat();
  const minX = Math.min(...allPoints.map(([x]) => x));
  const maxX = Math.max(...allPoints.map(([x]) => x));
  const minY = Math.min(...allPoints.map(([, y]) => y));
  const maxY = Math.max(...allPoints.map(([, y]) => y));
  const scale = Math.min(
    (width - padding * 2) / (maxX - minX),
    (height - padding * 2) / (maxY - minY),
  );
  const contentWidth = (maxX - minX) * scale;
  const contentHeight = (maxY - minY) * scale;
  const offsetX = (width - contentWidth) / 2;
  const offsetY = (height - contentHeight) / 2;

  const project = (coordinate: Position) => {
    const [x, y] = webMercator(coordinate);
    return [
      offsetX + (x - minX) * scale,
      offsetY + (maxY - y) * scale,
    ] as Position;
  };

  const boundaryPath = projectedRings
    .map((ring) =>
      ring
        .map(([x, y], index) => {
          const px = offsetX + (x - minX) * scale;
          const py = offsetY + (maxY - y) * scale;
          return `${index === 0 ? 'M' : 'L'}${px.toFixed(2)} ${py.toFixed(2)}`;
        })
        .join(' ') + ' Z',
    )
    .join(' ');

  return { width, height, project, boundaryPath };
}

function mapBackground(width: number, height: number) {
  return `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#edf1e9"/><stop offset=".55" stop-color="#dfe5df"/><stop offset="1" stop-color="#d4ddd6"/></linearGradient><pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M44 0H0V44" fill="none" stroke="#17352d" stroke-opacity=".06" stroke-width="1"/></pattern><pattern id="dots" width="88" height="88" patternUnits="userSpaceOnUse"><circle cx="22" cy="22" r="1.4" fill="#17352d" fill-opacity=".08"/><circle cx="66" cy="66" r="1.4" fill="#276354" fill-opacity=".08"/></pattern><filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#15231d" flood-opacity=".14"/></filter></defs><rect width="${width}" height="${height}" fill="url(#bg)"/><rect width="${width}" height="${height}" fill="url(#grid)"/><rect width="${width}" height="${height}" fill="url(#dots)"/>`;
}

function buildStaticPreview(
  boundary: BoundaryFeature,
  width: number,
  height: number,
  padding = Math.min(width, height) * 0.07,
) {
  const { project, boundaryPath } = createMapProjection(boundary, width, height, padding);
  const markers = places
    .map((place) => {
      const [x, y] = project(place.coordinates as Position);
      const color = place.kind === 'city' ? '#cf4d2f' : '#276354';
      const isAreaCenter = place.locationPrecision === 'area-center';
      const radius = isAreaCenter ? 11 : place.kind === 'city' ? 8 : 7;
      return isAreaCenter
        ? `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${radius}" fill="#fffaf0" fill-opacity=".8" stroke="${color}" stroke-width="3" stroke-dasharray="3 2" />`
        : `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${radius}" fill="${color}" stroke="#fffaf0" stroke-width="3" />`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${mapBackground(width, height)}<path d="${boundaryPath}" fill="#d6c6a6" fill-opacity=".70" fill-rule="evenodd" stroke="#17352d" stroke-opacity=".9" stroke-width="3" stroke-linejoin="round" filter="url(#shadow)" /><g>${markers}</g></svg>\n`;
}

function buildLocationPreview(boundary: BoundaryFeature, focusPlaceId: string) {
  const width = 960;
  const height = 480;
  const { project, boundaryPath } = createMapProjection(boundary, width, height, 38);
  const focusPlace = places.find((place) => place.id === focusPlaceId);
  if (!focusPlace) throw new Error(`Unknown location map place: ${focusPlaceId}`);

  const contextMarkers = places
    .filter((place) => place.id !== focusPlace.id)
    .map((place) => {
      const [x, y] = project(place.coordinates as Position);
      return `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="3.4" fill="#17352d" fill-opacity=".34" />`;
    })
    .join('');
  const [focusX, focusY] = project(focusPlace.coordinates as Position);
  const isAreaCenter = focusPlace.locationPrecision === 'area-center';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${mapBackground(width, height)}<path d="${boundaryPath}" fill="#d6c6a6" fill-opacity=".54" fill-rule="evenodd" stroke="#17352d" stroke-opacity=".72" stroke-width="2.5" stroke-linejoin="round" filter="url(#shadow)" /><g>${contextMarkers}</g><circle cx="${focusX.toFixed(2)}" cy="${focusY.toFixed(2)}" r="24" fill="#cf4d2f" fill-opacity=".14" /><circle cx="${focusX.toFixed(2)}" cy="${focusY.toFixed(2)}" r="10" fill="${isAreaCenter ? '#fffaf0' : '#cf4d2f'}" stroke="${isAreaCenter ? '#cf4d2f' : '#fffaf0'}" stroke-width="4" /></svg>\n`;
}

const places = JSON.parse(await readFile(placesInputPath, 'utf8')) as PlaceData[];
const source = JSON.parse(await readFile(boundaryInputPath, 'utf8')) as FeatureCollection<
  PolygonGeometry
>;
const boundaryFeature = source.features[0];
if (!boundaryFeature) throw new Error('Chongqing boundary is missing.');

const seenIds = new Set<string>();
const acceptedPrecisions = new Set<LocationPrecision>([
  'entrance',
  'station',
  'monument',
  'site',
  'visitor-center',
  'summit',
  'area-center',
]);
for (const place of places) {
  const [longitude, latitude] = place.coordinates;
  if (seenIds.has(place.id)) throw new Error(`Duplicate place id: ${place.id}`);
  seenIds.add(place.id);

  if (!place.coordinateSource || !place.sourceUrl || !place.verifiedAt) {
    throw new Error(`Coordinate provenance is incomplete: ${place.id}`);
  }
  if (place.coordinateReferenceSystem !== 'WGS84') {
    throw new Error(`Place must use WGS84 coordinates: ${place.id}`);
  }
  if (!acceptedPrecisions.has(place.locationPrecision)) {
    throw new Error(`Unknown location precision: ${place.id}`);
  }
  if (
    !Array.isArray(place.referenceCoordinates) ||
    !Number.isFinite(place.maxReferenceDistanceMeters)
  ) {
    throw new Error(`Reference coordinate audit is incomplete: ${place.id}`);
  }
  if (distanceMeters(place.coordinates, place.referenceCoordinates) > place.maxReferenceDistanceMeters) {
    throw new Error(
      `Place drifted from its verification reference: ${place.id} (${distanceMeters(
        place.coordinates,
        place.referenceCoordinates,
      ).toFixed(0)} m)`,
    );
  }

  if (longitude < 105 || longitude > 111 || latitude < 28 || latitude > 33) {
    throw new Error(`Coordinate out of Chongqing bounds: ${place.id} (${longitude}, ${latitude})`);
  }

  if (!booleanPointInPolygon({ type: 'Point', coordinates: place.coordinates }, boundaryFeature)) {
    throw new Error(`Place is outside the Chongqing boundary: ${place.id}`);
  }

  for (const other of places) {
    if (other.id === place.id) continue;
    if (distanceMeters(place.coordinates, other.coordinates) < 5) {
      throw new Error(`Coordinates are effectively duplicated: ${place.id} and ${other.id}`);
    }
  }
}

const liteBoundary: FeatureCollection<PolygonGeometry> = {
  type: 'FeatureCollection',
  features: source.features.map((feature) => ({
    type: 'Feature',
    properties: {
      name: feature.properties?.name,
      name_zh: feature.properties?.name_zh,
      boundary_type: feature.properties?.boundary_type,
      source: feature.properties?.source,
      source_url: feature.properties?.source_url,
      source_service: feature.properties?.source_service,
      osm_rel_id: feature.properties?.osm_rel_id,
      license: feature.properties?.license,
      coordinate_reference_system: feature.properties?.coordinate_reference_system,
      simplified: true,
      simplification_tolerance_degrees: tolerance,
    },
    geometry: simplifyGeometry(feature.geometry, tolerance * tolerance),
  })),
};

const maskFeature = mask(liteBoundary);
maskFeature.properties = {
  ...maskFeature.properties,
  purpose: 'Dim areas outside the Chongqing boundary and suppress nearby place labels.',
  source: 'Derived from OpenStreetMap relation 913069',
  license: 'ODbL-1.0',
};

const liteSerialized = `${JSON.stringify(liteBoundary)}\n`;
const maskSerialized = `${JSON.stringify(maskFeature)}\n`;
const preview = buildStaticPreview(liteBoundary.features[0], 1800, 760);
const widePreview = buildStaticPreview(liteBoundary.features[0], 2400, 760);
const mobilePreview = buildStaticPreview(liteBoundary.features[0], 900, 1100);
await mkdir(locationMapDirectory, { recursive: true });
const locationMaps = places.map((place) => ({
  path: path.join(locationMapDirectory, `${place.id}.svg`),
  svg: buildLocationPreview(liteBoundary.features[0], place.id),
}));
await Promise.all([
  writeFile(boundaryOutputPath, liteSerialized, 'utf8'),
  writeFile(maskOutputPath, maskSerialized, 'utf8'),
  writeFile(previewOutputPath, preview, 'utf8'),
  writeFile(widePreviewOutputPath, widePreview, 'utf8'),
  writeFile(mobilePreviewOutputPath, mobilePreview, 'utf8'),
  ...locationMaps.map((asset) => writeFile(asset.path, asset.svg, 'utf8')),
]);

const [boundarySize] = bbox(boundaryFeature);
console.log(
  `Validated ${places.length} places inside Chongqing (${boundarySize.toFixed(3)}..).`,
);
console.log(
  `Coordinate audit: ${places.length}/${places.length} inside boundary, ${places.length}/${places.length} provenance records, 0 duplicate points, 0 reference-threshold failures.`,
);
console.log(
  `Built boundary ${(Buffer.byteLength(liteSerialized) / 1024).toFixed(1)} KB, mask ${(Buffer.byteLength(maskSerialized) / 1024).toFixed(1)} KB, responsive previews 3, location maps ${locationMaps.length}.`,
);
