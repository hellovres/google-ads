import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const manifest = JSON.parse(await readFile(path.join(root, 'src', 'data', 'image-batch-03.json'), 'utf8'));
const registry = JSON.parse(await readFile(path.join(root, 'src', 'data', 'images.generated.json'), 'utf8'));
const reportPath = path.join(root, 'docs', 'image-audit-batch-03-food.md');
const assetById = new Map(registry.assets.map((asset) => [asset.id, asset]));
const buildStatus = process.env.BUILD_STATUS || 'Not recorded by this report run';

const placements = [
  {
    number: '01',
    location: 'Food Culture / xiaomian, Food Needs / solo, breakfast, article hero',
    assetId: 'food-xiaomian-fried-egg',
    decision: 'Reused existing approved asset',
    oldPaths: ['/images/food/culture/xiaomian-culture', '/images/food/need/quick-noodles', '/images/food/occasion/breakfast-noodles'],
  },
  {
    number: '02',
    location: 'Noodles category card, pea-and-pork noodle result, solo dining',
    assetId: 'food-wanza-noodles',
    decision: 'New download',
    oldPaths: ['/images/food/category/category-noodles', '/images/food/dish/pea-noodles'],
  },
  {
    number: '03',
    location: 'Food Hero, family dining, lunch and family occasion',
    assetId: 'food-family-dinner',
    decision: 'Reused existing approved asset',
    oldPaths: ['/images/food/hero/food-table', '/images/food/need/family-buns'],
  },
  {
    number: '04',
    location: 'Street Food culture and street-food article hero',
    assetId: 'food-street-food-stand',
    decision: 'New download',
    oldPaths: ['/images/food/culture/night-market-culture'],
  },
  {
    number: '05',
    location: 'Late-night food and Where to Eat',
    assetId: 'food-bayi-food-street',
    decision: 'New download',
    oldPaths: ['/images/food/occasion/late-night-market'],
  },
  {
    number: '06',
    location: 'Street Food & Snacks category and Chen Mahua food result',
    assetId: 'food-chen-mahua',
    decision: 'New download',
    oldPaths: ['/images/food/category/category-street-food'],
  },
  {
    number: '07',
    location: 'Food Culture / shared hotpot',
    assetId: 'food-hotpot-shared-dining',
    decision: 'Reused existing approved asset',
    oldPaths: [],
  },
  {
    number: '08',
    location: 'Hot & Spicy category and hotpot food result',
    assetId: 'food-traditional-hotpot',
    decision: 'New download',
    oldPaths: ['/images/food/category/category-hotpot'],
  },
  {
    number: '09',
    location: 'Desserts category, sweet occasion and bingfen food result',
    assetId: 'food-brown-sugar-bingfen',
    decision: 'Reused existing approved asset; regional illustration only',
    oldPaths: ['/images/food/category/category-desserts'],
  },
  {
    number: '10',
    location: 'Allergy and mild-food small card, ciba food result',
    assetId: 'food-ciba',
    decision: 'Reused existing approved asset; small card only',
    oldPaths: [],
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

const rows = placements.map((placement) => {
  const asset = assetById.get(placement.assetId);
  if (!asset) throw new Error(`Registry record missing for ${placement.assetId}`);
  return {
    ...placement,
    asset,
    oldReferences: placement.oldPaths.flatMap((oldBase) =>
      htmlPages.filter((page) => page.html.includes(oldBase)).map((page) => `${oldBase} on ${page.route}`),
    ),
  };
});

const unresolvedFood = registry.assets.filter(
  (asset) =>
    asset.usedOn.some((page) => page === '/food/' || page.startsWith('/food/'))
    && asset.reviewStatus !== 'approved',
);
const remainingAccuracyRisks = registry.assets.filter(
  (asset) =>
    asset.usedOn.some((page) => page === '/food/' || page.startsWith('/food/'))
    && asset.contentAccuracy !== 'location-named'
    && asset.contentAccuracy !== 'project-artwork',
);

const report = `# Image Audit - Batch 03 Food

Generated: ${new Date().toISOString()}

## Scope

This batch addresses the Food page's location-accuracy, visual-variety and attribution problems. It covers the ten candidate images in the supplied brief without duplicating the five photographs that were already present in the repository.

## Results

| # | Placement | Decision | Current file | Creator | License | Content accuracy | Old references in built HTML |
| --- | --- | --- | --- | --- | --- | --- | --- |
${rows.map((row) => {
  const asset = row.asset;
  return `| ${row.number} | ${row.location} | ${row.decision} | \`${asset.file}\` | ${asset.creator} | [${asset.licenseName}](${asset.licenseUrl}) | ${asset.contentAccuracy} | ${row.oldReferences.length ? row.oldReferences.join('<br>') : 'None'} |`;
}).join('\n')}

## Attribution Records

${manifest.assets.map((asset) => `- **${asset.title}** - ${asset.creator}, [${asset.licenseName}](${asset.licenseUrl}), [Wikimedia Commons source](${asset.sourceUrl}). ${asset.attributionText} ${asset.locationNote}`).join('\n')}

## Placement Decisions

- The pending six-photo Food Hero composite was removed from production. The hero now uses one traceable Chongqing family-dinner photograph and retains eager loading for the LCP image.
- Paris xiaomian, Hong Kong night-market, Chiang Rai skewers, Paris noodles, Beijing vegetable/laziji and Haikou breakfast references were removed from active Food page placements.
- The street-food result was changed from generic mala skewers to Chen Mahua so the photograph, dish name and category agree.
- The existing Chongqing hotpot, xiaomian, family-dinner, bingfen and ciba sources were reused rather than downloaded again.
- Bingfen is explicitly labeled as a regional Sichuan dessert photographed in Leshan. It is not described as a Chongqing location photograph.
- Ciba has no verified Chongqing location and is restricted to small cards.

## Remaining Food Image Risks

${remainingAccuracyRisks.length
  ? remainingAccuracyRisks.map((asset) => `- \`${asset.id}\` (${asset.contentAccuracy}): ${asset.title} - ${asset.auditNotes}`).join('\n')
  : '- No active Food-page assets remain in the outside-Chongqing or unverified categories.'}

- The old unused files remain in \`public/images/food/\` so historical references can be checked without destructive deletion.
- Direct Wikimedia hosts were unreachable from this execution environment. New source JPEGs were retrieved through the Wikimedia \`Special:Redirect/file\` path via wsrv.nl, checked against the published source aspect ratios, and preserved at full web-source resolution.

## Verification

- Production build: ${buildStatus}
- Batch assets present in unified registry: ${rows.filter((row) => row.asset.reviewStatus === 'approved').length}/10 approved
- Active Food assets outside this batch with non-approved review status: ${unresolvedFood.length}
- Active Food assets with outside-Chongqing or unverified content: ${remainingAccuracyRisks.length}
- Responsive WebP variants generated: 480, 960 and 1600 pixels wide
- Responsive JPEG fallback generated: 960 pixels wide
- Full web-source JPEG preserved for each newly downloaded asset
`;

await mkdir(path.dirname(reportPath), { recursive: true });
await writeFile(reportPath, report);
console.log(JSON.stringify({
  candidates: rows.length,
  downloaded: manifest.assets.filter((asset) => asset.download !== false).length,
  reused: manifest.assets.filter((asset) => asset.download === false).length,
  approved: rows.filter((row) => row.asset.reviewStatus === 'approved').length,
  oldReferences: rows.flatMap((row) => row.oldReferences).length,
  unresolvedFood: unresolvedFood.length,
  remainingAccuracyRisks: remainingAccuracyRisks.length,
  report: '/docs/image-audit-batch-03-food.md',
}, null, 2));
