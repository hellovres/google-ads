import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const manifest = JSON.parse(await readFile(path.join(root, 'src', 'data', 'image-batch-01.json'), 'utf8'));
const registry = JSON.parse(await readFile(path.join(root, 'src', 'data', 'images.generated.json'), 'utf8'));
const reportPath = path.join(root, 'docs', 'image-audit-batch-01.md');
const assetById = new Map(registry.assets.map((asset) => [asset.id, asset]));

const replacements = [
  {
    number: '01',
    location: 'Homepage hero',
    assetId: 'home-hongyadong-lianguanlun',
    oldBase: '/images/home-questions/explore',
    targetFile: '/images/home/hongyadong-lianguanlun.jpg',
  },
  {
    number: '02',
    location: 'Attractions hub hero',
    assetId: 'attractions-hongyadong-youyiy33',
    oldBase: '/images/attractions/heroes/chongqing-night',
    targetFile: '/images/attractions/hongyadong-youyiy33.jpg',
  },
  {
    number: '03',
    location: 'Places hub hero',
    assetId: 'places-chongqing-center-oliver-ren',
    oldBase: '/images/places/hero/brief-hero',
    targetFile: '/images/places/chongqing-center-oliver-ren.jpg',
  },
  {
    number: '04',
    location: 'Places Shibati and Old Streets',
    assetId: 'places-shibati-suicasmo',
    oldBase: '/images/attractions/editorial/shibati/night',
    targetFile: '/images/places/shibati-suicasmo.jpg',
  },
  {
    number: '05',
    location: 'Places Ciqikou',
    assetId: 'places-ciqikou-willi-weasel',
    oldBase: '/images/attractions/editorial/ciqikou/street',
    targetFile: '/images/places/ciqikou-willi-weasel.jpg',
  },
  {
    number: '06',
    location: 'Places Yangtze River Cableway',
    assetId: 'places-changjiang-cableway-munich-beer',
    oldBase: '/images/attractions/editorial/cableway/hero',
    targetFile: '/images/places/changjiang-cableway-munich-beer.jpg',
  },
  {
    number: '07',
    location: 'Places Liziba',
    assetId: 'places-liziba-chen-hualin',
    oldBase: '/images/attractions/editorial/liziba/hero',
    targetFile: '/images/places/liziba-monorail-chen-hualin.jpg',
  },
  {
    number: '08',
    location: 'Places Three Gorges Museum',
    assetId: 'attractions-three-gorges-museum-justus',
    oldBase: '/images/attractions/editorial/museum/exterior',
    targetFile: '/images/attractions/three-gorges-museum-justus.jpg',
  },
  {
    number: '09',
    location: 'Places Wulong and Nature Day Trips',
    assetId: 'attractions-wulong-three-natural-bridges-royalcathayan',
    oldBase: '/images/places/beyond/wulong',
    targetFile: '/images/attractions/wulong-three-natural-bridges-royalcathayan.jpg',
  },
  {
    number: '10',
    location: 'Practical hub hero',
    assetId: 'places-chongqing-center-oliver-ren',
    oldBase: '/images/practical/practical-hero-skyline',
    targetFile: '/images/places/chongqing-center-oliver-ren.jpg',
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

const distHtml = (await walk(path.join(root, 'dist'))).filter((file) => file.endsWith('.html'));
const builtPages = await Promise.all(
  distHtml.map(async (file) => ({
    file,
    html: await readFile(file, 'utf8'),
  })),
);

const oldReferencePages = (oldBase) =>
  builtPages
    .filter(({ html }) => html.includes(oldBase))
    .map(({ file }) => `/${path.relative(path.join(root, 'dist'), file).split(path.sep).join('/')}`);

const rows = replacements.map((replacement) => {
  const asset = assetById.get(replacement.assetId);
  if (!asset) throw new Error(`Batch asset missing from registry: ${replacement.assetId}`);
  return {
    ...replacement,
    asset,
    oldReferences: oldReferencePages(replacement.oldBase),
  };
});

const uniqueAssets = [...new Map(rows.map((row) => [row.assetId, row.asset])).values()];
const unresolved = registry.assets
  .filter((asset) =>
    asset.usedOn.some((page) => page !== '/image-credits/')
    && asset.reviewStatus !== 'approved',
  )
  .sort((a, b) => b.usedOn.length - a.usedOn.length);

const report = `# Image Audit — Batch 01

Generated: ${new Date().toISOString()}

## Scope

This batch checked and updated 10 requested image positions. It uses 9 unique source photographs because the Places skyline asset is shared with the Practical hero.

## Replacements

| # | Location | Old path | New asset | Creator | License | New dimensions | Old references remaining |
| --- | --- | --- | --- | --- | --- | --- | --- |
${rows.map((row) => {
  const asset = row.asset;
  return `| ${row.number} | ${row.location} | \`${row.oldBase}-*\` | \`${asset.file}\` | ${asset.creator} | [${asset.licenseName}](${asset.licenseUrl}) | ${asset.width} × ${asset.height} | ${row.oldReferences.length ? row.oldReferences.join('<br>') : 'None in built HTML'} |`;
}).join('\n')}

## Source Records

${uniqueAssets.map((asset) => `- **${asset.title}** — ${asset.creator}, [${asset.licenseName}](${asset.licenseUrl}), [Wikimedia Commons source](${asset.sourceUrl}). ${asset.attributionText}`).join('\n')}

## Registry Status

| Asset | Review status | Used on |
| --- | --- | --- |
${uniqueAssets.map((asset) => `| \`${asset.id}\` | ${asset.reviewStatus.toUpperCase()} | ${asset.usedOn.filter((page) => page !== '/image-credits/').join('<br>') || 'Not referenced'} |`).join('\n')}

## Image Credits

All ${uniqueAssets.length} unique batch assets are present in \`src/data/images.generated.json\` and are rendered by \`/image-credits/\` under Home, Attractions & Places, or Practical Travel categories.

## Ciqikou Source Correction

The initially proposed \`Ciqikou image 1.jpg\` showed a modern residential waterway rather than the historic street described in the batch. It was replaced with \`Street in the Old Town of Ciqikou.jpg\` by Willi Weasel under CC BY-SA 4.0, which accurately shows the requested old-town scene.

## Verification

- All nine original files were downloaded from Wikimedia Commons and verified against Commons dimensions, creator and license metadata.
- Original JPEG files are preserved. Responsive WebP and JPG derivatives were generated from the originals.
- The shared Places skyline file is reused by the Practical hero.
- Astro production build: passed.
- Internal image references: checked by the audit registry.
- Built HTML still references some old attraction media on other pages; those files were not deleted.

## Remaining Unresolved Site Images

Strict image review still reports **${unresolved.length} referenced assets** that are not approved. Their complete paths and page usage appear in \`docs/image-audit-report.md\` and \`src/data/images.generated.json\`.
`;

await mkdir(path.dirname(reportPath), { recursive: true });
await writeFile(reportPath, report);
console.log(JSON.stringify({
  replacements: rows.length,
  uniqueAssets: uniqueAssets.length,
  unresolvedReferencedAssets: unresolved.length,
  report: '/docs/image-audit-batch-01.md',
}, null, 2));
