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
const districtSourcePath = path.join(root, 'public/data/chongqing-districts-source.geojson');
const districtOutputPath = path.join(root, 'public/data/chongqing-districts.geojson');
const previewOutputPath = path.join(root, 'public/images/chongqing-map-preview.svg');
const widePreviewOutputPath = path.join(root, 'public/images/chongqing-map-preview-wide.svg');
const mobilePreviewOutputPath = path.join(root, 'public/images/chongqing-map-preview-mobile.svg');
const locationMapDirectory = path.join(root, 'public/images/location-maps');
const tolerance = Number(process.env.MAP_SIMPLIFY_TOLERANCE ?? 0.0035);
const districtTolerance = Number(process.env.DISTRICT_SIMPLIFY_TOLERANCE ?? 0.0025);

type Position = [number, number];
type PolygonGeometry = Polygon | MultiPolygon;
type BoundaryFeature = Feature<PolygonGeometry>;
type DistrictProperties = {
  relationId: number;
  name: string;
  nameZh: string;
  nameEn: string;
  adminLevel?: string;
  labelPoint: Position | null;
  sourceUrl: string;
  sourceService: string;
  sourceTimestamp: string;
  license: string;
  simplified?: boolean;
  simplificationToleranceDegrees?: number;
  coordinateReferenceSystem?: 'WGS84';
};
type DistrictFeature = Feature<PolygonGeometry, DistrictProperties>;
type SvgRect = { x: number; y: number; width: number; height: number };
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

function geometryPath(geometry: PolygonGeometry, project: (value: Position) => Position) {
  return polygonRings(geometry)
    .map(
      (ring) =>
        ring
          .map((coordinate, index) => {
            const [x, y] = project(coordinate);
            return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
          })
          .join(' ') + ' Z',
    )
    .join(' ');
}

function featureCenter(feature: Feature<PolygonGeometry, { labelPoint?: Position | null }>) {
  if (feature.properties?.labelPoint) {
    return feature.properties.labelPoint as Position;
  }
  const [minLongitude, minLatitude, maxLongitude, maxLatitude] = bbox(feature);
  return [
    (minLongitude + maxLongitude) / 2,
    (minLatitude + maxLatitude) / 2,
  ] as Position;
}

function shortDistrictName(name: string) {
  const compactNames: Record<string, string> = {
    彭水苗族土家族自治县: '彭水',
    石柱土家族自治县: '石柱',
    秀山土家族苗族自治县: '秀山',
    酉阳土家族苗族自治县: '酉阳',
  };
  return compactNames[name] ?? name.replace(/[区县]$/u, '');
}

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function intersects(a: SvgRect, b: SvgRect) {
  return !(
    a.x + a.width < b.x ||
    b.x + b.width < a.x ||
    a.y + a.height < b.y ||
    b.y + b.height < a.y
  );
}

function labelOffsets(maxRadius: number) {
  const offsets: Position[] = [[0, 0]];
  for (let radius = 12; radius <= maxRadius; radius += 12) {
    for (let index = 0; index < 12; index += 1) {
      const angle = (index / 12) * Math.PI * 2;
      offsets.push([
        Math.round(Math.cos(angle) * radius * 10) / 10,
        Math.round(Math.sin(angle) * radius * 10) / 10,
      ]);
    }
  }
  return offsets;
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

type PreviewVariant = 'standard' | 'wide' | 'mobile';
const coreDistrictIds = new Set([
  4738525,
  2693314,
  2693315,
  4738519,
  14481498,
  4738522,
  2693395,
  2693405,
  2693394,
]);

function buildDistrictLabels(
  districts: DistrictFeature[],
  project: (value: Position) => Position,
  width: number,
  height: number,
  fontSize: number,
  maxOffset: number,
  markerObstacles: SvgRect[],
  variant: PreviewVariant,
) {
  const placedRects = [...markerObstacles];
  const offsets = labelOffsets(maxOffset);
  const sortedDistricts = [...districts].sort((left, right) => {
    const [leftWest, leftSouth, leftEast, leftNorth] = bbox(left);
    const [rightWest, rightSouth, rightEast, rightNorth] = bbox(right);
    const leftArea = (leftEast - leftWest) * (leftNorth - leftSouth);
    const rightArea = (rightEast - rightWest) * (rightNorth - rightSouth);
    return rightArea - leftArea;
  });
  const regularDistricts = sortedDistricts.filter(
    (feature) => !coreDistrictIds.has(feature.properties.relationId),
  );
  const coreDistricts = sortedDistricts.filter((feature) =>
    coreDistrictIds.has(feature.properties.relationId),
  );

  const directLabels = regularDistricts
    .map((feature) => {
      const label = shortDistrictName(feature.properties.nameZh);
      const [anchorX, anchorY] = project(featureCenter(feature));
      const labelWidth = label.length * fontSize + 8;
      const labelHeight = fontSize + 7;
      let labelX = anchorX;
      let labelY = anchorY;

      for (const [offsetX, offsetY] of offsets) {
        const candidate = {
          x: anchorX + offsetX - labelWidth / 2,
          y: anchorY + offsetY - labelHeight / 2,
          width: labelWidth,
          height: labelHeight,
        };
        const insideCanvas =
          candidate.x >= 8 &&
          candidate.y >= 8 &&
          candidate.x + candidate.width <= width - 8 &&
          candidate.y + candidate.height <= height - 8;
        if (insideCanvas && !placedRects.some((rect) => intersects(candidate, rect))) {
          labelX = anchorX + offsetX;
          labelY = anchorY + offsetY;
          placedRects.push(candidate);
          break;
        }
      }

      const offsetDistance = Math.hypot(labelX - anchorX, labelY - anchorY);
      const leader =
        offsetDistance > 6
          ? `<line x1="${anchorX.toFixed(2)}" y1="${anchorY.toFixed(2)}" x2="${labelX.toFixed(2)}" y2="${labelY.toFixed(2)}" />`
          : '';
      const accessibleName = `${feature.properties.nameZh} ${feature.properties.nameEn}`;

      return `<g class="district-label" aria-label="${escapeXml(accessibleName)}">${leader}<title>${escapeXml(accessibleName)}</title><text x="${labelX.toFixed(2)}" y="${labelY.toFixed(2)}">${escapeXml(label)}</text></g>`;
    })
    .join('');

  const badgeRadius = variant === 'mobile' ? 12 : 9;
  const badgeFontSize = variant === 'mobile' ? 13 : 10;
  const coreBadges = coreDistricts
    .map((feature, index) => {
      const [anchorX, anchorY] = project(featureCenter(feature));
      let labelX = anchorX;
      let labelY = anchorY;
      for (const [offsetX, offsetY] of offsets) {
        const candidate = {
          x: anchorX + offsetX - badgeRadius,
          y: anchorY + offsetY - badgeRadius,
          width: badgeRadius * 2,
          height: badgeRadius * 2,
        };
        if (!placedRects.some((rect) => intersects(candidate, rect))) {
          labelX = anchorX + offsetX;
          labelY = anchorY + offsetY;
          placedRects.push(candidate);
          break;
        }
      }
      return `<g class="district-core-badge" aria-label="${escapeXml(`${index + 1} ${feature.properties.nameZh} ${feature.properties.nameEn}`)}"><title>${escapeXml(`${feature.properties.nameZh} ${feature.properties.nameEn}`)}</title><circle cx="${labelX.toFixed(1)}" cy="${labelY.toFixed(1)}" r="${badgeRadius}" /><text x="${labelX.toFixed(1)}" y="${labelY.toFixed(1)}">${index + 1}</text></g>`;
    })
    .join('');

  const legend = variant === 'mobile'
    ? {
        x: 54,
        y: height - 236,
        width: width - 108,
        columns: 3,
        rowHeight: 34,
        fontSize: 21,
      }
    : {
        x: 92,
        y: 154,
        width: 255,
        columns: 1,
        rowHeight: 25,
        fontSize: 17,
      };
  const rows = Math.ceil(coreDistricts.length / legend.columns);
  const legendHeight = 54 + rows * legend.rowHeight;
  const legendEntries = coreDistricts
    .map((feature, index) => {
      const column = index % legend.columns;
      const row = Math.floor(index / legend.columns);
      const entryX = legend.x + 20 + column * ((legend.width - 24) / legend.columns);
      const entryY = legend.y + 48 + row * legend.rowHeight;
      return `<text x="${entryX.toFixed(1)}" y="${entryY.toFixed(1)}"><tspan class="legend-index">${index + 1}</tspan><tspan dx="7">${escapeXml(shortDistrictName(feature.properties.nameZh))}</tspan></text>`;
    })
    .join('');
  const coreLegend = `<g class="core-district-legend"><title>Central Chongqing districts</title><rect x="${legend.x}" y="${legend.y}" width="${legend.width}" height="${legendHeight}" rx="10" /><text class="legend-title" x="${legend.x + 20}" y="${legend.y + 27}">Central districts</text>${legendEntries}</g>`;

  return `${directLabels}${coreBadges}${coreLegend}`;
}

function buildStaticPreview(
  boundary: BoundaryFeature,
  districts: DistrictFeature[],
  width: number,
  height: number,
  variant: PreviewVariant,
) {
  const padding = Math.min(width, height) * (variant === 'mobile' ? 0.055 : 0.07);
  const { project, boundaryPath } = createMapProjection(boundary, width, height, padding);
  const fontSize = variant === 'mobile' ? 27 : variant === 'wide' ? 18 : 17;
  const maxLabelOffset = variant === 'mobile' ? 90 : variant === 'wide' ? 150 : 110;
  const districtPalette = ['#d8c9aa', '#d2c2a2', '#ded0b4', '#cfc09f', '#e1d3b8', '#d6c6a6'];
  const districtPaths = districts
    .map((feature) => {
      const fill = districtPalette[feature.properties.relationId % districtPalette.length];
      const accessibleName = `${feature.properties.nameZh} ${feature.properties.nameEn}`;
      return `<g data-district-id="${feature.properties.relationId}"><title>${escapeXml(accessibleName)}</title><path d="${geometryPath(feature.geometry, project)}" fill="${fill}" fill-opacity=".72" fill-rule="evenodd" stroke="#4b6157" stroke-opacity=".58" stroke-width="${variant === 'mobile' ? 1.15 : 1}" stroke-linejoin="round" /></g>`;
    })
    .join('');
  const markerObstacles: SvgRect[] = [];
  const markers = places
    .map((place) => {
      const [x, y] = project(place.coordinates as Position);
      const color = place.kind === 'city' ? '#cf4d2f' : '#276354';
      const isAreaCenter = place.locationPrecision === 'area-center';
      const radius = isAreaCenter ? 11 : place.kind === 'city' ? 8 : 7;
      markerObstacles.push({
        x: x - radius - 4,
        y: y - radius - 4,
        width: radius * 2 + 8,
        height: radius * 2 + 8,
      });
      return isAreaCenter
        ? `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${radius}" fill="#fffaf0" fill-opacity=".8" stroke="${color}" stroke-width="3" stroke-dasharray="3 2"><title>${escapeXml(`${place.name} ${place.zh}`)}</title></circle>`
        : `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${radius}" fill="${color}" stroke="#fffaf0" stroke-width="3"><title>${escapeXml(`${place.name} ${place.zh}`)}</title></circle>`;
    })
    .join('');
  const labels = buildDistrictLabels(
    districts,
    project,
    width,
    height,
    fontSize,
    maxLabelOffset,
    markerObstacles,
    variant,
  );

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"><style>.district-label line{stroke:#4b6157;stroke-opacity:.46;stroke-width:1}.district-label text{fill:#263b32;font-family:"DM Sans","Segoe UI",sans-serif;font-size:${fontSize}px;font-weight:700;paint-order:stroke;stroke:#fbf7ee;stroke-width:${Math.max(3, fontSize * 0.22)}px;stroke-linejoin:round;text-anchor:middle;dominant-baseline:middle}.district-core-badge circle{fill:#fbf7ee;stroke:#4b6157;stroke-width:1.5}.district-core-badge text{fill:#263b32;font-family:"DM Sans","Segoe UI",sans-serif;font-size:${variant === 'mobile' ? 13 : 10}px;font-weight:700;text-anchor:middle;dominant-baseline:middle}.core-district-legend rect{fill:#fbf7ee;fill-opacity:.92;stroke:#4b6157;stroke-opacity:.38}.core-district-legend text{fill:#263b32;font-family:"DM Sans","Segoe UI",sans-serif;font-size:${variant === 'mobile' ? 21 : 17}px;font-weight:700}.core-district-legend .legend-title{font-size:${variant === 'mobile' ? 19 : 14}px;letter-spacing:.04em;text-transform:uppercase}.core-district-legend .legend-index{fill:#cf4d2f}</style>${mapBackground(width, height)}<g>${districtPaths}</g><path d="${boundaryPath}" fill="none" stroke="#17352d" stroke-opacity=".94" stroke-width="${variant === 'mobile' ? 3.3 : 3}" stroke-linejoin="round" filter="url(#shadow)" /><g>${labels}</g><g>${markers}</g></svg>\n`;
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
const districtSource = JSON.parse(await readFile(districtSourcePath, 'utf8')) as FeatureCollection<
  PolygonGeometry,
  DistrictProperties
>;
const boundaryFeature = source.features[0];
if (!boundaryFeature) throw new Error('Chongqing boundary is missing.');
if (districtSource.features.length !== 38) {
  throw new Error(`Expected 38 district features, received ${districtSource.features.length}.`);
}

const seenDistrictIds = new Set<number>();
const seenDistrictNames = new Set<string>();
for (const district of districtSource.features) {
  const { relationId, nameZh, nameEn } = district.properties;
  if (!Number.isFinite(relationId) || seenDistrictIds.has(relationId)) {
    throw new Error(`District relation ID is missing or duplicated: ${relationId}`);
  }
  if (!nameZh || !nameEn || seenDistrictNames.has(nameZh)) {
    throw new Error(`District name is missing or duplicated: ${nameZh}`);
  }
  seenDistrictIds.add(relationId);
  seenDistrictNames.add(nameZh);

  if (
    district.properties.labelPoint &&
    !booleanPointInPolygon(
      { type: 'Point', coordinates: district.properties.labelPoint },
      district,
    )
  ) {
    district.properties.labelPoint = null;
  }

  if (
    !booleanPointInPolygon(
      { type: 'Point', coordinates: featureCenter(district) },
      boundaryFeature,
    )
  ) {
    throw new Error(`District center falls outside Chongqing: ${nameZh}`);
  }
}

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

const liteDistricts: FeatureCollection<PolygonGeometry, DistrictProperties> = {
  type: 'FeatureCollection',
  features: districtSource.features.map((feature) => ({
    ...feature,
    properties: {
      ...feature.properties,
      simplified: true,
      simplificationToleranceDegrees: districtTolerance,
      coordinateReferenceSystem: 'WGS84',
    } as DistrictProperties,
    geometry: simplifyGeometry(feature.geometry, districtTolerance * districtTolerance),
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
const districtSerialized = `${JSON.stringify(liteDistricts)}\n`;
const maskSerialized = `${JSON.stringify(maskFeature)}\n`;
const preview = buildStaticPreview(liteBoundary.features[0], liteDistricts.features, 1800, 760, 'standard');
const widePreview = buildStaticPreview(liteBoundary.features[0], liteDistricts.features, 2400, 760, 'wide');
const mobilePreview = buildStaticPreview(liteBoundary.features[0], liteDistricts.features, 900, 1100, 'mobile');
for (const [variant, svg] of [
  ['standard', preview],
  ['wide', widePreview],
  ['mobile', mobilePreview],
] as const) {
  const districtPathCount = (svg.match(/data-district-id=/g) ?? []).length;
  const directLabelCount = (svg.match(/class="district-label"/g) ?? []).length;
  const coreLegendCount = (svg.match(/class="legend-index"/g) ?? []).length;
  if (districtPathCount !== 38 || directLabelCount + coreLegendCount !== 38) {
    throw new Error(
      `${variant} preview is missing district geometry or labels: ${districtPathCount} paths, ${directLabelCount + coreLegendCount} labels.`,
    );
  }
  for (const district of liteDistricts.features) {
    const shortName = escapeXml(shortDistrictName(district.properties.nameZh));
    if (!svg.includes(shortName)) {
      throw new Error(`${variant} preview is missing district name: ${district.properties.nameZh}`);
    }
  }
}
await mkdir(locationMapDirectory, { recursive: true });
const locationMaps = places.map((place) => ({
  path: path.join(locationMapDirectory, `${place.id}.svg`),
  svg: buildLocationPreview(liteBoundary.features[0], place.id),
}));
await Promise.all([
  writeFile(boundaryOutputPath, liteSerialized, 'utf8'),
  writeFile(districtOutputPath, districtSerialized, 'utf8'),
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
  `District audit: ${liteDistricts.features.length}/38 boundaries with unique names, labels and WGS84 geometry.`,
);
console.log(
  `Built boundary ${(Buffer.byteLength(liteSerialized) / 1024).toFixed(1)} KB, districts ${(Buffer.byteLength(districtSerialized) / 1024).toFixed(1)} KB, mask ${(Buffer.byteLength(maskSerialized) / 1024).toFixed(1)} KB, responsive previews 3, location maps ${locationMaps.length}.`,
);
