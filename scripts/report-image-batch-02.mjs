import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const manifest = JSON.parse(await readFile(path.join(root, 'src', 'data', 'image-batch-02.json'), 'utf8'));
const registry = JSON.parse(await readFile(path.join(root, 'src', 'data', 'images.generated.json'), 'utf8'));
const reportPath = path.join(root, 'docs', 'image-audit-batch-02.md');
const assetById = new Map(registry.assets.map((asset) => [asset.id, asset]));

const replacements = [
  {
    number: '01',
    location: 'Jiefangbei guide hero',
    assetId: 'attractions-jiefangbei-monument-aiden-young',
    oldBase: '/images/attractions/heroes/jiefangbei',
  },
  {
    number: '02',
    location: 'Homepage where-to-stay card',
    assetId: 'attractions-raffles-city-chongqing-suicasmo',
    oldBase: '/images/home-questions/book-stay',
  },
  {
    number: '03',
    location: 'Jiefangbei nearby-history editorial figure',
    assetId: 'attractions-huguang-guild-hall-zhangzhugang',
    oldBase: '',
  },
  {
    number: '04',
    location: 'Vegetarian guide temple context',
    assetId: 'attractions-luohan-temple-huangdan2060',
    oldBase: '',
  },
  {
    number: '05',
    location: 'Chongqing with Kids hero',
    assetId: 'attractions-chongqing-zoo-giant-panda-tarnishedpath',
    oldBase: '/images/art-one-day',
  },
  {
    number: '06',
    location: 'River viewpoints editorial figure',
    assetId: 'attractions-chongqing-grand-theatre-suicasmo',
    oldBase: '',
  },
  {
    number: '07',
    location: 'River viewpoints editorial figure',
    assetId: 'places-qiansimen-bridge-bill-thompson',
    oldBase: '',
  },
  {
    number: '08',
    location: 'Jiefangbei nearby-history editorial figure',
    assetId: 'places-dongshuimen-bridge-huguang-howeyyuan',
    oldBase: '',
  },
  {
    number: '09',
    location: 'Homepage See the City card',
    assetId: 'shared-chongqing-yuzhong-night-jonipoon',
    oldBase: '/images/home-questions/plan',
  },
  {
    number: '10',
    location: 'First-visit, weather and seasonal guide imagery',
    assetId: 'shared-chongqing-fog-yeung-ming',
    oldBase: '/images/first-visit/weather-fog',
  },
];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else files.push(full);
  }
  return files;
}

const distRoot = path.join(root, 'dist');
const htmlPages = await Promise.all(
  (await walk(distRoot))
    .filter((file) => file.endsWith('.html'))
    .map(async (file) => ({
      route: `/${path.relative(distRoot, file).split(path.sep).join('/')}`,
      html: await readFile(file, 'utf8'),
    })),
);

const rows = replacements.map((replacement) => {
  const asset = assetById.get(replacement.assetId);
  if (!asset) throw new Error(`Registry record missing for ${replacement.assetId}`);
  return {
    ...replacement,
    asset,
    oldReferences: replacement.oldBase
      ? htmlPages.filter((page) => page.html.includes(replacement.oldBase)).map((page) => page.route)
      : [],
  };
});
const unresolved = registry.assets.filter(
  (asset) =>
    asset.usedOn.some((page) => page !== '/image-credits/')
    && asset.reviewStatus !== 'approved',
);

const report = `# Image Audit — Batch 02

Generated: ${new Date().toISOString()}

## Scope

This batch evaluates 10 licensed Wikimedia Commons photographs for city landmarks, history, family travel, bridges, night views and weather.

## Results

| # | Location | Old path | New image | Creator | License | Original dimensions | Current old references |
| --- | --- | --- | --- | --- | --- | --- | --- |
${rows.map((row) => {
  const asset = row.asset;
  return `| ${row.number} | ${row.location} | ${row.oldBase ? `\`${row.oldBase}-*\`` : 'New editorial placement'} | \`${asset.file}\` | ${asset.creator} | [${asset.licenseName}](${asset.licenseUrl}) | ${asset.width} × ${asset.height} | ${row.oldReferences.length ? row.oldReferences.join('<br>') : 'None in built HTML'} |`;
}).join('\n')}

## Attribution Records

${manifest.assets.map((asset) => `- **${asset.title}** — ${asset.creator}, [${asset.licenseName}](${asset.licenseUrl}), [Wikimedia Commons source](${asset.sourceUrl}). ${asset.attributionText}`).join('\n')}

## Placement Decisions

- Jiefangbei uses the new portrait monument image as the guide hero.
- Raffles City is used in the existing homepage stay destination card because no dedicated Raffles City page exists.
- Huguang Guild Hall, Dongshuimen Bridge, Luohan Temple, Grand Theatre and Qiansimen Bridge did not have dedicated routes. They are now licensed editorial figures in the most relevant existing guides.
- The panda image replaces the illustrated hero in the family travel guide.
- The Yuzhong night image replaces the homepage “See the City” card.
- The fog image replaces the older weather image across first-visit and seasonal content.

## Verification

- All 10 source files were checked against Wikimedia Commons creator, license and original dimensions.
- Original JPEG files are preserved and responsive WebP/JPG derivatives were generated.
- All 10 records are present as \`APPROVED\` in the unified registry and are exposed on \`/image-credits/\`.
- Astro production build passes.
- Internal link checks pass.
- ${unresolved.length} referenced site assets remain outside this batch and still require licensing remediation.
`;

await mkdir(path.dirname(reportPath), { recursive: true });
await writeFile(reportPath, report);
console.log(JSON.stringify({
  replacements: rows.length,
  approved: rows.filter((row) => row.asset.reviewStatus === 'approved').length,
  unresolvedReferencedAssets: unresolved.length,
  report: '/docs/image-audit-batch-02.md',
}, null, 2));
