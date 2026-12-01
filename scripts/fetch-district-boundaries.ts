import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from 'geojson';

const execFileAsync = promisify(execFile);
const root = process.cwd();
const dataDirectory = path.join(root, 'public/data');
const sourceOutputPath = path.join(dataDirectory, 'chongqing-districts-source.geojson');
const metadataOutputPath = path.join(dataDirectory, 'chongqing-district-sources.json');
const userAgent = 'chongqing-field-guide-map-audit/1.0';
const parentRelationId = 913069;
const manualDistrictRelations = [2693314, 2693405];
const excludedRelations = new Set([19798221]);

type Position = [number, number];
type DistrictGeometry = Polygon | MultiPolygon;
type OsmRelation = {
  type: 'relation';
  id: number;
  timestamp: string;
  members: Array<{ type: string; ref: number; role: string }>;
  tags: Record<string, string>;
};
type OsmNode = {
  type: 'node';
  id: number;
  lat: number;
  lon: number;
};

function delay(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function fetchJson<T>(url: string, attempts = 4) {
  let lastError: unknown;

  if (process.platform === 'win32') {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const escapedUrl = url.replaceAll("'", "''");
        const command = [
          "$ProgressPreference='SilentlyContinue'",
          `$response = Invoke-WebRequest -Uri '${escapedUrl}'`,
          "-Headers @{ 'User-Agent' = 'chongqing-field-guide-map-audit/1.0'; 'Accept' = 'application/json' }",
          '-TimeoutSec 60',
          '-UseBasicParsing',
          '$response.Content',
        ].join('; ');
        const { stdout } = await execFileAsync(
          'pwsh.exe',
          ['-NoProfile', '-NonInteractive', '-Command', command],
          { maxBuffer: 128 * 1024 * 1024, timeout: 90_000 },
        );
        return JSON.parse(stdout) as T;
      } catch (powershellError) {
        lastError = powershellError;
        if (attempt === 0) await delay(900);
      }
    }
  }

  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          Accept: 'application/json',
          'User-Agent': userAgent,
        },
        signal: AbortSignal.timeout(60_000),
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
      return (await response.json()) as T;
    } catch (error) {
      lastError = error;
      if (attempt + 1 < attempts) {
        await delay(900 * 2 ** attempt);
      }
    }
  }

  try {
    const { stdout } = await execFileAsync(
      process.platform === 'win32' ? 'curl.exe' : 'curl',
      [
        '--silent',
        '--show-error',
        '--fail',
        '--location',
        '--max-time',
        '60',
        '--user-agent',
        userAgent,
        '--header',
        'Accept: application/json',
        url,
      ],
      { maxBuffer: 128 * 1024 * 1024 },
    );
    return JSON.parse(stdout) as T;
  } catch (fallbackError) {
    throw new Error(`Request failed: ${url}`, {
      cause: new AggregateError([lastError, fallbackError]),
    });
  }
}

async function mapWithConcurrency<T, TResult>(
  values: T[],
  concurrency: number,
  worker: (value: T) => Promise<TResult>,
) {
  const results = new Array<TResult>(values.length);
  let nextIndex = 0;

  async function run() {
    while (nextIndex < values.length) {
      const index = nextIndex;
      nextIndex += 1;
      results[index] = await worker(values[index]);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, values.length) }, () => run()),
  );
  return results;
}

const parentResponse = await fetchJson<{ elements: OsmRelation[] }>(
  `https://api.openstreetmap.org/api/0.6/relation/${parentRelationId}.json`,
);
const parentRelation = parentResponse.elements.find((element) => element.type === 'relation');
if (!parentRelation) throw new Error('Chongqing parent relation could not be loaded.');

const parentDistrictIds = parentRelation.members
  .filter((member) => member.type === 'relation' && member.role === 'subarea')
  .map((member) => member.ref)
  .filter((relationId) => !excludedRelations.has(relationId));
const districtRelationIds = [...new Set([...parentDistrictIds, ...manualDistrictRelations])];

if (districtRelationIds.length !== 38) {
  throw new Error(`Expected 38 county-level relations, received ${districtRelationIds.length}.`);
}

const relationsResponse = await fetchJson<{ elements: OsmRelation[] }>(
  `https://api.openstreetmap.org/api/0.6/relations.json?relations=${districtRelationIds.join(',')}`,
);
const relationById = new Map(
  relationsResponse.elements
    .filter((element) => element.type === 'relation')
    .map((relation) => [relation.id, relation]),
);

for (const relationId of districtRelationIds) {
  const relation = relationById.get(relationId);
  if (!relation) throw new Error(`District relation ${relationId} is missing.`);
  const isOfficialAdministrativeBoundary =
    relation.tags?.boundary === 'administrative' && relation.tags?.admin_level === '6';
  const isManualHistoricBoundary =
    manualDistrictRelations.includes(relationId) && relation.tags?.boundary === 'historic';
  if (!isOfficialAdministrativeBoundary && !isManualHistoricBoundary) {
    throw new Error(`Relation ${relationId} is not a county-level administrative boundary.`);
  }
}

const labelNodeIds = districtRelationIds
  .map((relationId) => {
    const relation = relationById.get(relationId)!;
    return relation.members.find((member) => member.type === 'node' && member.role === 'label')?.ref
      ?? relation.members.find((member) => member.type === 'node' && member.role === 'admin_centre')?.ref;
  })
  .filter((nodeId): nodeId is number => Number.isFinite(nodeId));

const labelNodeResponse = await fetchJson<{ elements: OsmNode[] }>(
  `https://api.openstreetmap.org/api/0.6/nodes.json?nodes=${labelNodeIds.join(',')}`,
);
const labelNodeById = new Map(
  labelNodeResponse.elements
    .filter((element) => element.type === 'node')
    .map((node) => [node.id, node]),
);

const districtEntries = await mapWithConcurrency(
  districtRelationIds,
  4,
  async (relationId) => {
    const relation = relationById.get(relationId)!;
    const geometryUrl =
      `https://polygons.openstreetmap.fr/get_geojson.py?id=${relationId}&params=0`;
    const geometry = await fetchJson<DistrictGeometry | Feature<DistrictGeometry>>(geometryUrl);
    const districtGeometry =
      'type' in geometry && geometry.type === 'Feature' ? geometry.geometry : geometry;
    if (districtGeometry.type !== 'Polygon' && districtGeometry.type !== 'MultiPolygon') {
      throw new Error(`District ${relationId} does not have polygon geometry.`);
    }

    const labelNodeId =
      relation.members.find((member) => member.type === 'node' && member.role === 'label')?.ref
      ?? relation.members.find((member) => member.type === 'node' && member.role === 'admin_centre')?.ref;
    const labelNode = labelNodeId ? labelNodeById.get(labelNodeId) : undefined;
    const nameZh = relation.tags['name:zh'] ?? relation.tags.name;
    const nameEn = relation.tags['name:en'] ?? relation.tags.name;
    if (!nameZh || !nameEn) {
      throw new Error(`District ${relationId} is missing a display name.`);
    }

    return {
      feature: {
        type: 'Feature' as const,
        properties: {
          relationId,
          name: relation.tags.name,
          nameZh,
          nameEn,
          adminLevel: relation.tags.admin_level,
          labelPoint: labelNode ? [labelNode.lon, labelNode.lat] : null,
          sourceUrl: `https://www.openstreetmap.org/relation/${relationId}`,
          sourceService: geometryUrl,
          sourceTimestamp: relation.timestamp,
          license: 'ODbL-1.0',
        },
        geometry: districtGeometry,
      } satisfies Feature<DistrictGeometry>,
      metadata: {
        relationId,
        nameZh,
        nameEn,
        sourceUrl: `https://www.openstreetmap.org/relation/${relationId}`,
        sourceTimestamp: relation.timestamp,
      },
    };
  },
);

const retrievedAt = new Date().toISOString();
const collection: FeatureCollection<DistrictGeometry> = {
  type: 'FeatureCollection',
  features: districtEntries.map((entry) => entry.feature),
};

await mkdir(dataDirectory, { recursive: true });
await Promise.all([
  writeFile(sourceOutputPath, `${JSON.stringify(collection)}\n`, 'utf8'),
  writeFile(
    metadataOutputPath,
    `${JSON.stringify(
      {
        source: 'OpenStreetMap',
        parentRelationId,
        parentRelationUrl: `https://www.openstreetmap.org/relation/${parentRelationId}`,
        retrievedAt,
        license: 'ODbL-1.0',
        countyLevelRelationCount: districtEntries.length,
        excludedRelations: [...excludedRelations],
        manuallyAddedRelations: manualDistrictRelations,
        districts: districtEntries.map((entry) => entry.metadata),
      },
      null,
      2,
    )}\n`,
    'utf8',
  ),
]);

console.log(`Fetched ${districtEntries.length} district boundaries from OpenStreetMap.`);
console.log(`Saved ${path.relative(root, sourceOutputPath)} and ${path.relative(root, metadataOutputPath)}.`);
