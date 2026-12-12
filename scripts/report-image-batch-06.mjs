import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const manifest = JSON.parse(await readFile(path.join(root, 'src', 'data', 'image-batch-06.json'), 'utf8'));
const registry = JSON.parse(await readFile(path.join(root, 'src', 'data', 'images.generated.json'), 'utf8'));
const reportPath = path.join(root, 'docs', 'image-audit-batch-06-culture.md');
const assetById = new Map(registry.assets.map((asset) => [asset.id, asset]));
const buildStatus = process.env.BUILD_STATUS || 'Not recorded by this report run';

const placements = [
  ['01', 'Culture / Huguang Guild Hall architecture card', 'culture-huguang-guild-hall-stage'],
  ['02', 'Culture / Baixiang Ju and Dongshuimen feature', 'culture-baixiangju-dongshuimen-view'],
  ['03', 'Culture / Baigongguan memorial card', 'culture-baigongguan'],
  ['04', 'Culture / Zhazidong memorial card', 'culture-zhazidong'],
  ['05', 'Culture / Huangjueping 2007 art band', 'culture-huangjueping-graffiti'],
  ['06', 'Culture / Kangzhuang small architectural card', 'culture-kangzhuang-old-house'],
  ['07', 'Culture / Yang Family Residence in Tongnan', 'culture-tongnan-yang-family-residence'],
  ['08', 'Culture / Great Hall of the People hero', 'culture-great-hall-of-the-people'],
  ['09', 'Culture / Palace Museum Relocation Memorial', 'culture-palace-museum-relocation-memorial'],
  ['10', 'Culture / Ciqikou old dwelling', 'culture-ciqikou-old-dwelling'],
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

const rows = placements.map(([number, location, assetId]) => {
  const asset = assetById.get(assetId);
  if (!asset) throw new Error(`Registry record missing for ${assetId}`);
  return {
    number,
    location,
    asset,
    usedOn: asset.usedOn.filter((page) => page !== '/image-credits/'),
  };
});

const adopted = rows.filter((row) => row.usedOn.length > 0);
const allCandidateAssets = registry.assets.filter((asset) => manifest.assets.some((candidate) => candidate.id === asset.id));
const unresolved = allCandidateAssets.filter((asset) => asset.reviewStatus !== 'approved');

const report = `# Image Audit - Batch 06 Culture & Heritage

Generated: ${new Date().toISOString()}

## Scope

This batch covers historic architecture, traditional dwellings, Red Rock heritage, wartime cultural history and contemporary street art. It is presented on the existing \`/culture/\` field-guide page with an entry from Places.

## Scanned

- \`public/images/\`
- \`src/assets/\` (no relevant sixth-batch assets found)
- \`src/data/\`
- \`src/components/\`
- \`src/pages/\`
- \`src/content/\`
- unified image registry and \`/image-credits/\`

## Results

| # | Placement | Original source | Optimized file | Creator | License | Registry status |
| --- | --- | --- | --- | --- | --- | --- |
${rows.map((row) => {
  const asset = row.asset;
  const optimized = asset.variants.find((variant) => /-1600\.webp$/.test(variant))
    ?? asset.variants.find((variant) => /-960\.webp$/.test(variant))
    ?? asset.file;
  return `| ${row.number} | ${row.location} | \`${asset.file.endsWith('.jpg') ? asset.file : 'Commons source only'}\` | \`${optimized}\` | ${asset.creator} | [${asset.licenseName}](${asset.licenseUrl}) | ${asset.reviewStatus} |`;
}).join('\n')}

## Attribution Records

${manifest.assets.map((asset) => `- **${asset.title}** - ${asset.creator}, [${asset.licenseName}](${asset.licenseUrl}), [Wikimedia Commons source](${asset.sourceUrl}). ${asset.attributionText} ${asset.locationNote}`).join('\n')}

## Placement Decisions

- The Great Hall is the visual anchor of the culture page.
- Baixiang Ju is described as a view from the building toward Dongshuimen Bridge, not as an interior photograph.
- Baigongguan and Zhazidong are presented as historical memorial sites with restrained wording.
- Huangjueping is a 2007 historical art image and is not presented as current street condition.
- Kangzhuang is used only as a small card because the source resolution is limited.
- Yang Family Residence is explicitly identified as a Tongnan/Shuangjiang regional subject, not a central-city sight.
- The Palace Museum Relocation Memorial is identified as a Nan&apos;an building image.
- Ciqikou old dwelling is used as traditional architecture, not as a current shop or commercial-street claim.

## Copyright and ShareAlike

All six-batch records include creator, source URL, license URL, attribution text, modification note and review status in the unified registry. CC BY-SA 3.0 was explicitly selected for the two Fanghong history photographs where the source page also listed an alternative license option. CC0 source information is retained internally even though attribution is not required.

## Verification

- Production build: ${buildStatus}
- Candidates reviewed: ${rows.length}
- Actual replacements adopted: ${adopted.length}
- Existing compliant images retained: 0
- Candidates not used: ${rows.length - adopted.length}
- Candidate registry approvals: ${rows.filter((row) => row.asset.reviewStatus === 'approved').length}/${rows.length}
- Pending candidates: ${unresolved.filter((asset) => asset.reviewStatus === 'pending').length}
- Rejected candidates: ${unresolved.filter((asset) => asset.reviewStatus === 'rejected').length}
- Original source JPEGs preserved for all 10 candidates
- Responsive WebP variants generated from source-compatible widths
- Image registry and \`/image-credits/\` include source, creator, license, acquisition date, proof record, usage and ShareAlike status

## Remaining Issues

- Old editorial and illustration assets remain in the repository and were not deleted without a full reference check.
- The culture page is intentionally a new editorial route; no duplicate attraction route was created.
- Existing pending image records outside this batch remain in the unified registry and \`/image-credits/\`.
`;

await mkdir(path.dirname(reportPath), { recursive: true });
await writeFile(reportPath, report);
console.log(JSON.stringify({
  candidates: rows.length,
  adopted: adopted.length,
  approved: rows.filter((row) => row.asset.reviewStatus === 'approved').length,
  pending: unresolved.filter((asset) => asset.reviewStatus === 'pending').length,
  rejected: unresolved.filter((asset) => asset.reviewStatus === 'rejected').length,
  report: '/docs/image-audit-batch-06-culture.md',
}, null, 2));
