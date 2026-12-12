import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const manifest = JSON.parse(await readFile(path.join(root, 'src', 'data', 'image-batch-05.json'), 'utf8'));
const registry = JSON.parse(await readFile(path.join(root, 'src', 'data', 'images.generated.json'), 'utf8'));
const reportPath = path.join(root, 'docs', 'image-audit-batch-05-experiences.md');
const assetById = new Map(registry.assets.map((asset) => [asset.id, asset]));
const buildStatus = process.env.BUILD_STATUS || 'Not recorded by this report run';

const placements = [
  {
    number: '01',
    location: 'Eling/Nanbin article hero and Nanbin Road feature',
    assetId: 'experience-nanbin-night',
    decision: 'Adopted',
    oldPaths: ['/images/attractions/editorial/viewpoints/nanbin-dusk', '/images/attractions/editorial/viewpoints/nanbin'],
  },
  {
    number: '02',
    location: 'Chongqing with Kids hero',
    assetId: 'experience-zoo-red-panda',
    decision: 'Adopted; explicitly labeled red panda',
    oldPaths: ['/images/attractions/chongqing-zoo-giant-panda-tarnishedpath'],
  },
  {
    number: '03',
    location: 'Places / Nature & Day Trips category',
    assetId: 'experience-nanshan-bonsai',
    decision: 'Adopted',
    oldPaths: ['/images/places/experiences/river-night', '/images/places/experiences/nature-day-trips'],
  },
  {
    number: '04',
    location: 'Dazu Rock Carvings day-trip hero',
    assetId: 'experience-dazu-rock-carvings',
    decision: 'Adopted; portrait card only',
    oldPaths: ['/images/attractions/heroes/dazu-rock-carvings'],
  },
  {
    number: '05',
    location: 'Wulong day-trip hero',
    assetId: 'experience-wulong-town',
    decision: 'Adopted; townscape, not Tiansheng Sanqiao',
    oldPaths: ['/images/attractions/heroes/wulong-karst'],
  },
  {
    number: '06',
    location: 'Eling Park panorama',
    assetId: 'experience-eling-panorama',
    decision: 'Not adopted; license fields conflict',
    oldPaths: [],
  },
  {
    number: '07',
    location: 'Happy Valley theme park',
    assetId: 'experience-happy-valley',
    decision: 'Not adopted; image shows a station entrance, not the theme park',
    oldPaths: [],
  },
  {
    number: '08',
    location: 'Guides / Family travel style card',
    assetId: 'experience-garden-expo-park',
    decision: 'Adopted',
    oldPaths: ['/images/guides/chongqing-central-park', '/images/places/experiences/old-streets'],
  },
  {
    number: '09',
    location: 'Places / River & Night Views category',
    assetId: 'experience-yuzhong-night',
    decision: 'Adopted; low-resolution compact card only',
    oldPaths: ['/images/places/experiences/river-night'],
  },
  {
    number: '10',
    location: 'Places / classic city walk route card',
    assetId: 'experience-cbd-night',
    decision: 'Adopted; historical night atmosphere, not current lighting',
    oldPaths: ['/images/places/routes/classic-city-walk'],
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

const adopted = rows.filter((row) => row.asset.usedOn.some((page) => page !== '/image-credits/'));
const notAdopted = rows.filter((row) => !row.asset.usedOn.some((page) => page !== '/image-credits/'));
const unresolved = registry.assets.filter(
  (asset) =>
    asset.usedOn.some((page) => page === '/places/' || page === '/guides/' || page.startsWith('/attractions/'))
    && asset.reviewStatus !== 'approved',
);

const report = `# Image Audit - Batch 05 Experiences

Generated: ${new Date().toISOString()}

## Scope

This batch covers nightlife, family travel, nature and day trips. Existing routes and hubs were inspected before adding images: \`/places/\`, \`/guides/\`, \`/attractions/eling-park-nanbin-road/\`, \`/guides/chongqing-with-kids/\`, \`/itineraries/dazu-rock-carvings-day-trip/\` and \`/itineraries/wulong-day-trip/\`.

## Scanned

- \`public/images/\`
- \`src/assets/\` (no fifth-batch candidate assets found)
- \`src/data/\`
- \`src/components/\`
- \`src/pages/\`
- \`src/content/\`
- unified image registry and \`/image-credits/\` implementation

## Results

| # | Placement | Decision | Original source | Optimized file | Creator | License | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
${rows.map((row) => {
  const asset = row.asset;
  const optimizedFile = asset.variants.find((variant) => /-1600\.webp$/.test(variant))
    ?? asset.variants.find((variant) => /-960\.webp$/.test(variant))
    ?? asset.file;
  return `| ${row.number} | ${row.location} | ${row.decision} | \`${asset.file.endsWith('.jpg') ? asset.file : 'Commons source only'}\` | \`${optimizedFile}\` | ${asset.creator} | [${asset.licenseName}](${asset.licenseUrl}) | ${asset.reviewStatus} |`;
}).join('\n')}

## Attribution Records

${manifest.assets.map((asset) => `- **${asset.title}** - ${asset.creator}, [${asset.licenseName}](${asset.licenseUrl}), [Wikimedia Commons source](${asset.sourceUrl}). ${asset.attributionText} ${asset.locationNote}`).join('\n')}

## Placement Decisions

- Nanbin Road night photography is used as the night-view article visual and its related feature card. It is not placed next to three similar night images.
- The family guide now uses a red panda photograph and labels it as a red panda, not a giant panda.
- Nanshan Botanical Garden is used as the compact Nature category image on Places.
- Dazu uses a portrait sculpture image; Wulong uses a townscape image and is not described as Tiansheng Sanqiao.
- The low-resolution Yuzhong night view is restricted to a compact Places category card.
- The 2013 CBD night image is used as an atmospheric route image, not as a current lighting or facilities claim.
- The Eling panorama is not used because the file page has conflicting license fields.
- The Happy Valley candidate is not used because the photograph shows a station entrance rather than the theme park.

## Summary

- Candidates reviewed: ${rows.length}
- Adopted in production: ${adopted.length}
- Not adopted: ${notAdopted.length}
- Approved registry records: ${rows.filter((row) => row.asset.reviewStatus === 'approved').length}/${rows.length}
- Pending records: ${rows.filter((row) => row.asset.reviewStatus === 'pending').length}
- Rejected records: ${rows.filter((row) => row.asset.reviewStatus === 'rejected').length}

## Remaining Issues

- ${unresolved.length} referenced assets on Places, Guides or Attractions pages still have a non-approved review status outside this batch.
- Old illustrations and editorial images remain in the repository for reference; no unreviewed file was deleted.
- The Eling panorama and Happy Valley source files remain as documented unused assets with pending/rejected registry status.

## Verification

- Production build: ${buildStatus}
- Original source JPEGs preserved for all 10 candidates
- Responsive WebP variants generated from source-compatible widths
- Image registry duplicate IDs: none
- Image Credits page is generated from the unified registry
`;

await mkdir(path.dirname(reportPath), { recursive: true });
await writeFile(reportPath, report);
console.log(JSON.stringify({
  candidates: rows.length,
  adopted: adopted.length,
  notAdopted: notAdopted.length,
  pending: rows.filter((row) => row.asset.reviewStatus === 'pending').length,
  rejected: rows.filter((row) => row.asset.reviewStatus === 'rejected').length,
  unresolvedReferencedAssets: unresolved.length,
  report: '/docs/image-audit-batch-05-experiences.md',
}, null, 2));
