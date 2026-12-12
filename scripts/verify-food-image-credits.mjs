import { execFile } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';

const root = process.cwd();
const creditsPath = path.join(root, 'src', 'data', 'food-image-credits.json');
const reportPath = path.join(root, 'docs', 'food-image-credits-verification.md');
const writeChanges = process.argv.includes('--write');
const execFileAsync = promisify(execFile);
const verifiedAt = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date());

const usageLabels = {
  hero: 'Hero images',
  culture: 'Food culture',
  category: 'Food categories',
  dish: 'Dish finder',
  occasion: 'Meal occasions',
  need: 'Traveler needs',
  hotpot: 'Hotpot guide',
};

const modificationNote =
  'Cropped or resized to a 1600 x 1000 editorial frame where required, then converted to responsive WebP and JPG derivatives.';

const cleanHtml = (value = '') =>
  value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

const normalizeTitle = (value = '') =>
  value
    .replaceAll('_', ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

const titleFromUrl = (sourceUrl) => {
  if (!sourceUrl?.startsWith('https://commons.wikimedia.org/wiki/File:')) return '';
  const pathName = decodeURIComponent(new URL(sourceUrl).pathname);
  return pathName.slice('/wiki/'.length).replaceAll('_', ' ');
};

const normalizeLicense = (value = '') =>
  cleanHtml(value)
    .replace(/^CC BY-SA\s+(\d\.\d)$/i, 'CC BY-SA $1')
    .replace(/^CC BY\s+(\d\.\d)$/i, 'CC BY $1')
    .replace(/^CC0$/i, 'CC0')
    .toLowerCase();

const recognizedLicense = (value = '') =>
  /^(CC BY(?:-SA)? \d\.\d|CC0|Public domain)/i.test(cleanHtml(value));

const commercialUseAllowed = (value = '') =>
  recognizedLicense(value) && !/-NC\b/i.test(value);

const modificationAllowed = (value = '') =>
  recognizedLicense(value) && !/-ND\b/i.test(value);

const attributionRequired = (licenseName, apiValue) =>
  apiValue === 'true'
  || (!/^(Public domain|CC0)$/i.test(cleanHtml(licenseName)) && /^CC BY/i.test(cleanHtml(licenseName)));

const attributionFor = (record) => {
  const fileTitle = record.originalTitle.replace(/^File:/, '');
  const licenseEvidence = record.licenseUrl ? ` License: ${record.licenseUrl}.` : '';
  return `${record.creator}. "${fileTitle}" is available under ${record.licenseName}.${licenseEvidence} Source: ${record.sourceUrl}. Modifications: ${record.modificationNote}`;
};

const credits = JSON.parse(await readFile(creditsPath, 'utf8'));
const sourceRecords = credits.filter((record) => record.id !== 'food-table');
const titleByRecordId = new Map();
for (const record of sourceRecords) {
  const title = titleFromUrl(record.sourceUrl);
  if (!title) throw new Error(`Missing direct Commons file URL for ${record.id}`);
  titleByRecordId.set(record.id, title);
}

const titles = [...titleByRecordId.values()];
let metadata;
if (process.platform === 'win32') {
  const encodedTitles = Buffer.from(titles.join('|'), 'utf8').toString('base64');
  const requestScript = `
$titles = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String('${encodedTitles}'))
$body = @{
  action = 'query'
  format = 'json'
  formatversion = '2'
  redirects = '1'
  prop = 'imageinfo'
  iiprop = 'url|extmetadata'
  titles = $titles
}
$response = Invoke-RestMethod -Uri 'https://commons.wikimedia.org/w/api.php' -Method Post -Body $body -TimeoutSec 120
$response | ConvertTo-Json -Depth 50 -Compress
`;
  const { stdout } = await execFileAsync('powershell.exe', [
    '-NoProfile',
    '-NonInteractive',
    '-Command',
    requestScript,
  ], {
    encoding: 'utf8',
    maxBuffer: 50 * 1024 * 1024,
  });
  metadata = JSON.parse(stdout);
} else {
  const titleBatches = [];
  for (let index = 0; index < titles.length; index += 8) {
    titleBatches.push(titles.slice(index, index + 8));
  }

  const metadataPages = [];
  const metadataNormalized = [];
  const metadataRedirects = [];
  for (const batch of titleBatches) {
    const { stdout } = await execFileAsync('curl', [
      '-L',
      '--silent',
      '--show-error',
      '--fail',
      '--retry',
      '3',
      '--retry-all-errors',
      '--retry-delay',
      '2',
      '--max-time',
      '60',
      '-A',
      'ChongqingFieldGuide/1.0 (food image credit verification)',
      '--request',
      'POST',
      '--data-urlencode',
      'action=query',
      '--data-urlencode',
      'format=json',
      '--data-urlencode',
      'formatversion=2',
      '--data-urlencode',
      'redirects=1',
      '--data-urlencode',
      'prop=imageinfo',
      '--data-urlencode',
      'iiprop=url|extmetadata',
      '--data-urlencode',
      `titles=${batch.join('|')}`,
      'https://commons.wikimedia.org/w/api.php',
    ], {
      encoding: 'utf8',
      maxBuffer: 50 * 1024 * 1024,
    });
    const batchMetadata = JSON.parse(stdout);
    metadataPages.push(...(batchMetadata.query?.pages ?? []));
    metadataNormalized.push(...(batchMetadata.query?.normalized ?? []));
    metadataRedirects.push(...(batchMetadata.query?.redirects ?? []));
  }
  metadata = {
    query: {
      pages: metadataPages,
      normalized: metadataNormalized,
      redirects: metadataRedirects,
    },
  };
}

const normalizedTitles = new Map(
  (metadata.query?.normalized ?? []).map((item) => [normalizeTitle(item.from), item.to]),
);
const redirectedTitles = new Map(
  (metadata.query?.redirects ?? []).map((item) => [normalizeTitle(item.from), item.to]),
);
const pagesByTitle = new Map(
  (metadata.query?.pages ?? []).map((page) => [normalizeTitle(page.title), page]),
);

const pageForTitle = (title) => {
  const normalized = normalizeTitle(title);
  const afterNormalization = normalizeTitle(normalizedTitles.get(normalized) ?? title);
  const afterRedirect = normalizeTitle(redirectedTitles.get(afterNormalization) ?? afterNormalization);
  return pagesByTitle.get(afterRedirect) ?? pagesByTitle.get(afterNormalization) ?? pagesByTitle.get(normalized);
};

const apiRecords = new Map();
for (const record of sourceRecords) {
  const expectedTitle = titleByRecordId.get(record.id);
  const page = pageForTitle(expectedTitle);
  const info = page?.imageinfo?.[0];
  if (!page || page.missing || !info) {
    throw new Error(`Commons file page did not resolve for ${record.id}: ${expectedTitle}`);
  }

  const extmeta = info.extmetadata ?? {};
  const apiCreator = cleanHtml(extmeta.Artist?.value ?? '');
  const apiLicenseName = cleanHtml(extmeta.LicenseShortName?.value ?? record.licenseName);
  const apiLicenseUrl = cleanHtml(extmeta.LicenseUrl?.value ?? '');
  const creator = record.id === 'wonton-soup'
    ? 'AlbertCahalan~commonswiki'
    : apiCreator || record.creator;
  const creatorStatus = record.id === 'wonton-soup'
    ? 'Wikimedia Commons author field identifies the uploader as an assumption based on copyright claims; not independently confirmed.'
    : 'Creator recorded in the Wikimedia Commons file metadata.';
  const recordModificationNote = modificationNote;
  const enriched = {
    ...record,
    originalTitle: page.title,
    sourceUrl: info.descriptionurl,
    proofPath: info.descriptionurl,
    creator,
    creatorStatus,
    licenseName: apiLicenseName || record.licenseName,
    licenseUrl: apiLicenseUrl || record.licenseUrl || '',
    attributionRequired: attributionRequired(apiLicenseName || record.licenseName, extmeta.AttributionRequired?.value),
    commercialUseVerified: commercialUseAllowed(apiLicenseName || record.licenseName),
    modificationAllowed: modificationAllowed(apiLicenseName || record.licenseName),
    modificationNote: recordModificationNote,
    verifiedAt,
    verificationNote: `Resolved against the Wikimedia Commons file page and imageinfo extmetadata on ${verifiedAt}.`,
    usageLabel: usageLabels[record.usage] ?? record.usage,
    websiteUsage: `Food guide / ${usageLabels[record.usage] ?? record.usage}`,
    reviewStatus: record.id === 'wonton-soup' ? 'pending' : record.reviewStatus,
    auditNotes: record.id === 'wonton-soup'
      ? 'Source file and public-domain tag were verified on Commons. The author field remains an uploader-based assumption, so creator verification is still pending.'
      : record.auditNotes,
  };
  enriched.attributionText = attributionFor(enriched);
  apiRecords.set(record.id, enriched);
}

const composite = credits.find((record) => record.id === 'food-table');
if (!composite) throw new Error('Composite food-table record is missing.');

const componentIds = composite.componentIds ?? [];
const components = componentIds.map((id) => {
  const component = apiRecords.get(id);
  if (!component) throw new Error(`Composite component missing: ${id}`);
  return {
    id: component.id,
    originalTitle: component.originalTitle,
    sourceUrl: component.sourceUrl,
    proofPath: component.proofPath,
    creator: component.creator,
    licenseName: component.licenseName,
    licenseUrl: component.licenseUrl,
    attributionRequired: component.attributionRequired,
    attributionText: component.attributionText,
    modificationNote: 'Cropped and resized for inclusion in the food-table collage.',
    verifiedAt: component.verifiedAt,
  };
});

const enrichedComposite = {
  ...composite,
  sourceType: 'composite',
  originalTitle: 'Chongqing Field Guide food-table composition',
  sourceUrl: '',
  proofPath: 'docs/food-image-credits-verification.md',
  creator: 'Chongqing Field Guide',
  creatorStatus: 'Project-generated composite derived from six documented Wikimedia Commons files.',
  licenseName: 'Multiple licenses; component-level terms apply',
  licenseUrl: '',
  attributionRequired: true,
  commercialUseVerified: false,
  modificationAllowed: false,
  reviewStatus: 'pending',
  modificationNote:
    'Six source images were cropped and combined into a 1600 x 1000 collage. The composite must satisfy every component license, including ShareAlike obligations where applicable.',
  verifiedAt,
  verificationNote:
    'Component files, creators and licenses were checked individually. Composite-level licensing remains pending explicit review.',
  usageLabel: usageLabels[composite.usage] ?? composite.usage,
  websiteUsage: `Food guide / ${usageLabels[composite.usage] ?? composite.usage}`,
  componentIds,
  components,
  attributionText: [
    'Composite by Chongqing Field Guide.',
    ...components.map((component) =>
      `${component.creator}. "${component.originalTitle.replace(/^File:/, '')}" under ${component.licenseName}. ${component.sourceUrl}`,
    ),
    `Modifications: ${composite.id === 'food-table' ? 'Individual images cropped and combined into a collage.' : modificationNote}`,
  ].join(' '),
  auditNotes:
    'Pending: the collage must not be represented by one blanket license. Each component retains its own source, creator, license and attribution requirement.',
};
apiRecords.set(enrichedComposite.id, enrichedComposite);

const enrichedCredits = credits.map((record) => apiRecords.get(record.id));
const sectionCounts = Object.entries(usageLabels).map(([usage, label]) => ({
  usage,
  label,
  count: enrichedCredits.filter((record) => record.usage === usage).length,
}));
const incompleteRecords = enrichedCredits.filter((record) =>
  record.id !== 'food-table'
  && (
    !record.originalTitle
    || !record.sourceUrl
    || !record.creator
    || !record.licenseName
    || !record.attributionText
    || !record.modificationNote
    || !record.verifiedAt
  ),
);

const report = `# Food Image Credits Verification

Verified: ${verifiedAt}

## Scope

- Local Food credit records: ${enrichedCredits.length}
- Standard Wikimedia records: ${sourceRecords.length}
- Composite records: 1
- Records checked against direct Wikimedia Commons file pages: ${sourceRecords.length}/${sourceRecords.length}
- Records missing required evidence after enrichment: ${incompleteRecords.length}

## Section Counts

| Section | Records |
| --- | ---: |
${sectionCounts.map((section) => `| ${section.label} | ${section.count} |`).join('\n')}

The six-planned Food sections contain **42** records. The additional \`chongqing-concentric-hotpot\` record is retained as a Hotpot guide asset and is also verified.

## Record Verification

| ID | Original file | Creator | License | Direct source | Attribution | Modification | Verified |
| --- | --- | --- | --- | --- | --- | --- | --- |
${enrichedCredits.map((record) =>
  `| \`${record.id}\` | ${record.originalTitle.replace(/\|/g, '\\|')} | ${record.creator.replace(/\|/g, '\\|')} | ${record.licenseName.replace(/\|/g, '\\|')} | ${record.sourceUrl ? `[file page](${record.sourceUrl})` : 'component links recorded'} | ${record.attributionText ? 'yes' : 'no'} | ${record.modificationNote ? 'yes' : 'no'} | ${record.verifiedAt || 'no'} |`,
).join('\n')}

## Composite Review

The \`food-table\` record is intentionally marked **pending**:

- It does not use one blanket license.
- Its ${components.length} component files have individual direct links, creators, licenses and attribution texts.
- ShareAlike obligations apply to the CC BY-SA components.
- The combined derivative needs a consistent downstream license and attribution presentation before approval.

## Author Assumption

\`CookbookWontonSoup.jpg\` remains **pending creator verification**. Wikimedia Commons lists the public-domain tag but describes the author as \`AlbertCahalan~commonswiki assumed (based on copyright claims)\`. This audit verifies the file page and the assumption text; it does not convert that assumption into an independently confirmed author.

## Output

${writeChanges
  ? 'The enriched records were written to `src/data/food-image-credits.json`.'
  : 'Verification report only. Run with `--write` to update the Food credit records.'}
`;

await writeFile(reportPath, report, 'utf8');
if (writeChanges) {
  await writeFile(creditsPath, `${JSON.stringify(enrichedCredits, null, 2)}\n`, 'utf8');
}

console.log(JSON.stringify({
  verifiedAt,
  records: enrichedCredits.length,
  standardRecords: sourceRecords.length,
  composites: 1,
  sectionCounts,
  incompleteRecords: incompleteRecords.map((record) => record.id),
  wroteCredits: writeChanges,
  report: path.relative(root, reportPath).replaceAll(path.sep, '/'),
}, null, 2));
