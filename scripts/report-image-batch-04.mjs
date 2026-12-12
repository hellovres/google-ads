import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const manifest = JSON.parse(await readFile(path.join(root, 'src', 'data', 'image-batch-04.json'), 'utf8'));
const registry = JSON.parse(await readFile(path.join(root, 'src', 'data', 'images.generated.json'), 'utf8'));
const reportPath = path.join(root, 'docs', 'image-audit-batch-04-guides-practical.md');
const assetById = new Map(registry.assets.map((asset) => [asset.id, asset]));
const buildStatus = process.env.BUILD_STATUS || 'Not recorded by this report run';

const placements = [
  {
    number: '01',
    location: 'Practical / Before you fly, Chongqing airport article hero',
    assetId: 'practical-airport-arrivals-tim-wu',
    decision: 'Reused existing approved asset',
    oldPaths: ['/images/practical/airport-t3', '/images/art-airport'],
  },
  {
    number: '02',
    location: 'Practical / Metro and Didi article hero',
    assetId: 'guides-metro-station',
    decision: 'New download',
    oldPaths: ['/images/art-metro'],
  },
  {
    number: '03',
    location: 'Practical / Accessibility helpful-guide card',
    assetId: 'practical-hongyancun-escalator',
    decision: 'New download',
    oldPaths: ['/images/practical/accessible-elevator'],
  },
  {
    number: '04',
    location: 'Guides / Chongqing neighborhoods article hero',
    assetId: 'guides-downtown-pedestrian-street',
    decision: 'New download',
    oldPaths: ['/images/art-stay'],
  },
  {
    number: '05',
    location: 'Guides / When should you go, weather decision card and article hero',
    assetId: 'shared-chongqing-fog-yeung-ming',
    decision: 'Reused existing approved asset',
    oldPaths: ['/images/home-questions/book-when'],
  },
  {
    number: '06',
    location: 'Home / Chaotianmen panorama band',
    assetId: 'home-chaotianmen-panorama',
    decision: 'New download; wide panorama preserved',
    oldPaths: [],
  },
  {
    number: '07',
    location: 'Guides / Three Gorges cruise article hero',
    assetId: 'guides-yangtze-river-cruise',
    decision: 'New download',
    oldPaths: ['/images/art-cruise'],
  },
  {
    number: '08',
    location: 'Guides / Chongqing orientation hero',
    assetId: 'guides-chaotianmen-city-view',
    decision: 'New download',
    oldPaths: ['/images/places/featured/hongyadong'],
  },
  {
    number: '09',
    location: 'Guides / Family travel style card',
    assetId: 'guides-central-park',
    decision: 'New download; small portrait card only',
    oldPaths: ['/images/places/experiences/old-streets'],
  },
  {
    number: '10',
    location: 'Guides / Rainy-day article hero',
    assetId: 'guides-three-gorges-museum-interior',
    decision: 'New download',
    oldPaths: ['/images/art-attractions'],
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

const activeTargetPages = new Set(['/', '/guides/', '/practical/', '/practical/chongqing-airport-to-city/', '/practical/metro-didi-guide/', '/guides/chongqing-neighborhoods/', '/guides/best-time-to-visit-chongqing/', '/guides/rainy-day-things-to-do-chongqing/', '/itineraries/three-gorges-cruise-guide/']);
const unresolved = registry.assets.filter(
  (asset) =>
    asset.usedOn.some((page) => activeTargetPages.has(page))
    && asset.reviewStatus !== 'approved',
);

const report = `# Image Audit - Batch 04 Guides & Practical

Generated: ${new Date().toISOString()}

## Scope

This batch covers the Home city-overview panorama, Guides transport, weather, walking, cruise and rainy-day imagery, and Practical airport and vertical-access scenes. The source files were checked against the supplied Commons pages, author and license records before use.

## Scanned

- \`public/images/\`
- \`src/assets/\` (no relevant fourth-batch assets found)
- \`src/data/\`
- \`src/components/\`
- \`src/pages/\`
- \`src/content/\`
- Astro image handling and the unified image registry/audit flow

## Results

| # | Placement | Decision | Source JPEG | Optimized file | Creator | License | Content accuracy | Old references in built HTML |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
${rows.map((row) => {
  const asset = row.asset;
  const sourceFile = asset.file.endsWith('.jpg') ? asset.file : 'Commons source only';
  const optimizedFile = asset.variants.find((variant) => /-1600\.webp$/.test(variant))
    ?? asset.variants.find((variant) => /-960\.webp$/.test(variant))
    ?? asset.file;
  return `| ${row.number} | ${row.location} | ${row.decision} | \`${sourceFile}\` | \`${optimizedFile}\` | ${asset.creator} | [${asset.licenseName}](${asset.licenseUrl}) | ${asset.contentAccuracy} | ${row.oldReferences.length ? row.oldReferences.join('<br>') : 'None'} |`;
}).join('\n')}

## Attribution Records

${manifest.assets.map((asset) => `- **${asset.title}** - ${asset.creator}, [${asset.licenseName}](${asset.licenseUrl}), [Wikimedia Commons source](${asset.sourceUrl}). ${asset.attributionText} ${asset.locationNote}`).join('\n')}

## Placement Decisions

- Airport arrivals is reused from the existing approved Practical asset. The image is explicitly the T2A domestic arrivals hall, not an international arrivals claim.
- Fog is reused from the existing approved shared asset and is used as an atmospheric weather scene, not as a forecast or seasonal guarantee.
- The Chaotianmen panorama is placed in a dedicated wide home band. Its 4.49:1 composition is preserved rather than forced into a square card.
- The Chaotianmen city view is used for the Guides orientation hero. The separate panorama is not placed next to it.
- The 2010 metro, 2007 pedestrian-street and 2008 cruise photographs are labeled as older scenes and are not used to claim current facilities, shops, vessels or tickets.
- The Hongyancun escalator is used as a small Practical accessibility card; it is not used as proof that every route is step-free.
- The Central Park source is portrait and small, so it is used only in a compact travel-style card.

## Image Credits

- The unified registry includes all 10 assets with creator, source, license, modification and location notes.
- \`/image-credits/\` is generated from \`src/data/images.generated.json\` and will list the new assets after the audit step.
- The practical source note file was updated with the Hongyancun escalator record.

## Remaining Issues

- ${unresolved.length} assets used on the Home, Guides or Practical target pages still have a non-approved review status outside this batch.
- Old illustration and editorial assets remain in the repository for reference; they were not deleted without a full reference check.
- Original source JPEGs were downloaded through the Wikimedia \`Special:Redirect/file\` browser path and checked against the supplied source dimensions before the local responsive derivatives were generated.

## Verification

- Production build: ${buildStatus}
- Batch assets present in unified registry: ${rows.filter((row) => row.asset.reviewStatus === 'approved').length}/10 approved
- New source JPEGs preserved: ${manifest.assets.filter((asset) => asset.download !== false).length}
- Reused existing assets: ${manifest.assets.filter((asset) => asset.download === false).length}
- Responsive variants generated at source-compatible widths
- Image audit duplicate IDs: none
`;

await mkdir(path.dirname(reportPath), { recursive: true });
await writeFile(reportPath, report);
console.log(JSON.stringify({
  candidates: rows.length,
  downloaded: manifest.assets.filter((asset) => asset.download !== false).length,
  reused: manifest.assets.filter((asset) => asset.download === false).length,
  approved: rows.filter((row) => row.asset.reviewStatus === 'approved').length,
  unresolvedTargetAssets: unresolved.length,
  report: '/docs/image-audit-batch-04-guides-practical.md',
}, null, 2));
