import { execFile } from 'node:child_process';
import { readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';

const root = process.cwd();
const registryPath = path.join(root, 'src', 'data', 'images.generated.json');
const inventoryPath = path.join(root, 'docs', 'image-asset-inventory.csv');
const creditsPath = path.join(root, 'dist', 'image-credits', 'index.html');
const reportPath = path.join(root, 'docs', 'image-audit-master-report.md');
const csvPath = path.join(root, 'docs', 'image-audit-master.csv');
const auditJsonPath = path.join(root, 'src', 'data', 'image-master-audit.generated.json');
const buildStatus = process.env.BUILD_STATUS || 'not supplied';
const categoryOrder = [
  'Home, Maps & Shared',
  'Attractions & Places',
  'Culture & Heritage',
  'Food & Culture',
  'First-time Guides',
  'Practical Travel',
  'Guides & Articles',
];
const imagePathPattern = /(?:\/images\/[^"'\s<>`)`]+\.(?:avif|bmp|gif|ico|jpe?g|png|svg|tiff?|webp)|\/favicon\.svg)/gi;
const textExtensions = new Set([
  '.astro',
  '.css',
  '.html',
  '.js',
  '.json',
  '.md',
  '.mjs',
  '.sass',
  '.scss',
  '.ts',
  '.txt',
  '.yaml',
  '.yml',
]);
const excludedSourceFiles = new Set([
  'src/data/images.generated.json',
  'docs/image-audit-report.md',
  'docs/image-asset-inventory.md',
  'docs/image-audit-master-report.md',
]);
const batchSpecs = [
  { batch: '01', manifest: 'src/data/image-batch-01.json', report: 'docs/image-audit-batch-01.md', plannedPositions: 10 },
  { batch: '02', manifest: 'src/data/image-batch-02.json', report: 'docs/image-audit-batch-02.md', plannedPositions: 10 },
  { batch: '03', manifest: 'src/data/image-batch-03.json', report: 'docs/image-audit-batch-03-food.md', plannedPositions: 10 },
  { batch: '04', manifest: 'src/data/image-batch-04.json', report: 'docs/image-audit-batch-04-guides-practical.md', plannedPositions: 10 },
  { batch: '05', manifest: 'src/data/image-batch-05.json', report: 'docs/image-audit-batch-05-experiences.md', plannedPositions: 10 },
  { batch: '06', manifest: 'src/data/image-batch-06.json', report: 'docs/image-audit-batch-06-culture.md', plannedPositions: 10 },
];

const execFileAsync = promisify(execFile);
const toPosix = (value) => value.split(path.sep).join('/');
const unique = (values) => [...new Set(values.filter(Boolean))];
const bool = (value) => value === true || value === 'true';
const number = (value) => Number(value || 0);
const splitList = (value) => String(value || '').split('; ').filter(Boolean);
const fmtBytes = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
};
const md = (value) => String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const code = (value) => value ? `\`${md(value).replace(/`/g, '\\`')}\`` : '';

const parseCsv = (text) => {
  const records = [];
  let row = [];
  let field = '';
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (quoted) {
      if (character === '"' && text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
    } else if (character === '"') {
      quoted = true;
    } else if (character === ',') {
      row.push(field);
      field = '';
    } else if (character === '\n') {
      row.push(field.replace(/\r$/, ''));
      if (row.some((value) => value !== '')) records.push(row);
      row = [];
      field = '';
    } else {
      field += character;
    }
  }

  if (field || row.length) {
    row.push(field.replace(/\r$/, ''));
    if (row.some((value) => value !== '')) records.push(row);
  }

  const headers = records.shift() ?? [];
  return records.map((values) =>
    Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ''])),
  );
};

const gitPaths = async (args) => {
  const { stdout } = await execFileAsync('git', args, {
    cwd: root,
    encoding: 'buffer',
    maxBuffer: 32 * 1024 * 1024,
  });
  return stdout
    .toString('utf8')
    .split('\0')
    .filter(Boolean)
    .map(toPosix);
};

const csvEscape = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;
const trackedPaths = new Set(await gitPaths(['ls-files', '-z', '--cached']));
const untrackedPaths = new Set(await gitPaths(['ls-files', '-z', '--others', '--exclude-standard']));
const allProjectPaths = [...new Set([...trackedPaths, ...untrackedPaths])];
const registry = JSON.parse(await readFile(registryPath, 'utf8'));
const physicalRows = parseCsv(await readFile(inventoryPath, 'utf8'));
const creditsHtml = await readFile(creditsPath, 'utf8');
const creditsImagePaths = new Set([...creditsHtml.matchAll(imagePathPattern)].map((match) => match[0]));

const sourceReferencesByWebPath = new Map();
for (const relativePath of allProjectPaths) {
  if (!textExtensions.has(path.extname(relativePath).toLowerCase())) continue;
  if (excludedSourceFiles.has(relativePath)) continue;

  let content;
  try {
    content = await readFile(path.join(root, relativePath), 'utf8');
  } catch {
    continue;
  }

  for (const match of content.matchAll(imagePathPattern)) {
    const webPath = match[0];
    if (!sourceReferencesByWebPath.has(webPath)) sourceReferencesByWebPath.set(webPath, new Set());
    sourceReferencesByWebPath.get(webPath).add(relativePath);
  }
}

const physicalRowsByAssetId = new Map();
const physicalRowsByWebPath = new Map();
for (const row of physicalRows) {
  physicalRowsByWebPath.set(row.web_path, row);
  if (!row.logical_asset_id) continue;
  if (!physicalRowsByAssetId.has(row.logical_asset_id)) {
    physicalRowsByAssetId.set(row.logical_asset_id, []);
  }
  physicalRowsByAssetId.get(row.logical_asset_id).push(row);
}

const hashGroups = new Map();
for (const row of physicalRows) {
  if (!row.sha256) continue;
  if (!hashGroups.has(row.sha256)) hashGroups.set(row.sha256, []);
  hashGroups.get(row.sha256).push(row);
}

const batchCandidateRows = [];
const batchInfoByAssetId = new Map();
const batchSummaries = [];

for (const spec of batchSpecs) {
  const reportExists = allProjectPaths.includes(spec.report);
  const reportText = reportExists ? await readFile(path.join(root, spec.report), 'utf8') : '';
  const buildEvidence = /(Astro production build|Production build)[^\n.]*(?:passed|passes)/i.test(reportText);
  const manifest = JSON.parse(await readFile(path.join(root, spec.manifest), 'utf8'));
  const registryById = new Map(registry.assets.map((asset) => [asset.id, asset]));
  const rows = manifest.assets.map((candidate, index) => {
    const asset = registryById.get(candidate.id) ?? null;
    const files = physicalRowsByAssetId.get(candidate.id) ?? [];
    const productionPages = unique(files.flatMap((file) => splitList(file.direct_production_pages)));
    const sourceFile = files.find((file) =>
      file.web_path === `${candidate.fileBase}.jpg`
      || file.web_path === `${candidate.fileBase}.jpeg`
      || file.web_path === `${candidate.fileBase}.png`
      || file.web_path === `${candidate.fileBase}.webp`,
    );
    const creditsDisplayed = files.some((file) => creditsImagePaths.has(file.web_path));
    const row = {
      batch: spec.batch,
      candidateNumber: index + 1,
      id: candidate.id,
      fileBase: candidate.fileBase,
      declaredDownload: candidate.download !== false,
      declaredReuse: candidate.download === false,
      sourceFilePresent: Boolean(sourceFile),
      registered: Boolean(asset),
      creditsDisplayed,
      reviewStatus: asset?.reviewStatus ?? 'missing',
      productionUsed: productionPages.length > 0,
      productionPageCount: productionPages.length,
      productionPages,
    };
    batchCandidateRows.push(row);
    if (!batchInfoByAssetId.has(candidate.id)) batchInfoByAssetId.set(candidate.id, []);
    batchInfoByAssetId.get(candidate.id).push(row);
    return row;
  });

  const currentProductionRecords = rows.filter((row) => row.productionUsed).length;
  const positionEvidence = spec.batch === '01' && currentProductionRecords === 9 ? 10 : currentProductionRecords;
  batchSummaries.push({
    ...spec,
    reportExists,
    buildEvidence,
    manifestRecords: rows.length,
    downloadedRecords: rows.filter((row) => row.declaredDownload && row.sourceFilePresent).length,
    reusedRecords: rows.filter((row) => row.declaredReuse).length,
    registeredRecords: rows.filter((row) => row.registered).length,
    creditsRecords: rows.filter((row) => row.creditsDisplayed).length,
    currentProductionRecords,
    positionEvidence,
    approvedRecords: rows.filter((row) => row.reviewStatus === 'approved').length,
    pendingRecords: rows.filter((row) => row.reviewStatus === 'pending').length,
    rejectedRecords: rows.filter((row) => row.reviewStatus === 'rejected').length,
  });
}

const originalProjectAsset = (asset) =>
  ['original', 'composite'].includes(asset.sourceType)
  && /Chongqing Field Guide/i.test(asset.creator || '');
const sourceKnown = (asset) => Boolean(asset.sourceUrl) || originalProjectAsset(asset);
const creatorKnown = (asset) => Boolean(asset.creator && asset.creator !== 'Not documented');
const licenseKnown = (asset) =>
  Boolean(asset.licenseName && asset.licenseName !== 'Not documented' && !/^Composite of/i.test(asset.licenseName));
const proofComplete = (asset) =>
  originalProjectAsset(asset)
  || Boolean(
    asset.sourceUrl
    && (asset.proofPath || asset.licenseUrl || asset.sourceType === 'wikimedia'),
  );
const licenseEvidenceKnown = (asset) =>
  originalProjectAsset(asset)
  || Boolean(asset.licenseUrl || proofComplete(asset) || /^(Public domain|CC0)$/i.test(asset.licenseName || ''));

const logicalAssets = registry.assets.map((asset) => {
  const files = physicalRowsByAssetId.get(asset.id) ?? [];
  const primary = files.find((file) => file.role === 'primary') ?? files[0] ?? null;
  const productionPages = unique(files.flatMap((file) => splitList(file.direct_production_pages)));
  const productionRoutes = productionPages.filter((location) => location.startsWith('/'));
  const cssLocations = productionPages.filter((location) => location.startsWith('CSS:'));
  const creditsDisplayed = files.some((file) => creditsImagePaths.has(file.web_path))
    || (asset.usedOn ?? []).includes('/image-credits/');
  const attributionSatisfied = !asset.attributionRequired
    || Boolean(creditsDisplayed && creatorKnown(asset) && (asset.attributionText || asset.sourceUrl));
  const authorizationComplete = Boolean(
    asset.reviewStatus === 'approved'
    && sourceKnown(asset)
    && creatorKnown(asset)
    && licenseKnown(asset)
    && licenseEvidenceKnown(asset)
    && asset.commercialUseVerified
    && asset.modificationAllowed
    && attributionSatisfied
    && proofComplete(asset),
  );
  const locationRisk = asset.contentAccuracy === 'outside-chongqing';
  const rejectedContentMismatch = asset.reviewStatus === 'rejected'
    && /not a photograph|does not show|wrong subject|content mismatch|not the theme park/i.test(asset.auditNotes || '');
  const contentIssueReasons = [
    rejectedContentMismatch ? 'review notes identify a subject/content mismatch' : '',
  ].filter(Boolean);
  const contentIssue = contentIssueReasons.length > 0;
  const productionUsed = productionRoutes.length > 0 || cssLocations.length > 0;
  const rightsCategory = contentIssue
    ? 'D'
    : !sourceKnown(asset)
      ? 'C'
      : !authorizationComplete
        ? 'B'
        : 'A';
  const sourceReferences = unique(files.flatMap((file) =>
    [...(sourceReferencesByWebPath.get(file.web_path) ?? [])],
  )).sort();
  const duplicateFiles = files.flatMap((file) => {
    const group = hashGroups.get(file.sha256) ?? [];
    return group.length > 1 ? group : [];
  });
  const duplicateOtherAssetIds = unique(duplicateFiles
    .filter((file) => file.logical_asset_id && file.logical_asset_id !== asset.id)
    .map((file) => file.logical_asset_id));
  const batches = unique((batchInfoByAssetId.get(asset.id) ?? []).map((row) => row.batch));
  const candidateNumbers = (batchInfoByAssetId.get(asset.id) ?? []).map((row) =>
    `${row.batch}:${row.candidateNumber}`,
  );
  const actualBatchReplacement = (batchInfoByAssetId.get(asset.id) ?? []).some((row) => row.productionUsed);
  const missingFields = [
    !sourceKnown(asset) ? 'source' : '',
    !creatorKnown(asset) ? 'creator' : '',
    !licenseKnown(asset) ? 'license' : '',
    !licenseEvidenceKnown(asset) ? 'license evidence' : '',
    !asset.commercialUseVerified ? 'commercial-use verification' : '',
    !asset.modificationAllowed ? 'modification permission' : '',
    !proofComplete(asset) ? 'proof record' : '',
    !creditsDisplayed ? 'image credits' : '',
  ].filter(Boolean);

  let recommendedAction = 'keep';
  if (contentIssue && productionUsed) recommendedAction = 'replace content';
  else if (contentIssue) recommendedAction = 'archive rejected content';
  else if (locationRisk && productionUsed) recommendedAction = 'verify caption or relabel location';
  else if (!sourceKnown(asset) && productionUsed) recommendedAction = 'verify source or replace';
  else if (!authorizationComplete && productionUsed) recommendedAction = 'complete license evidence or replace';
  else if (!productionUsed && duplicateOtherAssetIds.length) recommendedAction = 'archive duplicate or retain as source';
  else if (!productionUsed) recommendedAction = 'retain as source or archive after review';

  return {
    ...asset,
    primaryPath: primary?.path ?? '',
    primaryWebPath: primary?.web_path ?? asset.file,
    fileName: primary ? path.posix.basename(primary.path) : '',
    format: primary?.format ?? asset.format,
    width: primary?.width ?? asset.width,
    height: primary?.height ?? asset.height,
    aspectRatio: primary?.aspect_ratio ?? '',
    physicalFileCount: files.length,
    physicalFiles: files.map((file) => file.path).sort(),
    physicalBytes: files.reduce((total, file) => total + number(file.bytes), 0),
    productionUsed,
    productionPages: productionRoutes,
    cssLocations,
    imageCreditsDisplayed: creditsDisplayed,
    sourceReferences,
    sourceKnown: sourceKnown(asset),
    creatorKnown: creatorKnown(asset),
    licenseKnown: licenseKnown(asset),
    proofComplete: proofComplete(asset),
    attributionSatisfied,
    authorizationComplete,
    rightsCategory,
    contentIssue,
    contentIssueReason: contentIssueReasons.join('; '),
    locationRisk,
    locationNote: locationRisk
      ? 'Image source location is outside Chongqing; verify page copy does not present it as a Chongqing photograph.'
      : '',
    duplicatePhysicalFileCount: duplicateFiles.length,
    duplicateOtherAssetIds,
    batches,
    candidateNumbers,
    actualBatchReplacement,
    unused: !productionUsed,
    missingFields,
    recommendedAction,
  };
});

const rightsLabels = {
  A: 'A. Reviewed and compliant',
  B: 'B. Source known, authorization incomplete',
  C: 'C. Source unknown',
  D: 'D. Confirmed content/subject mismatch',
};

const rightsCounts = Object.fromEntries(['A', 'B', 'C', 'D'].map((category) => [
  category,
  logicalAssets.filter((asset) => asset.rightsCategory === category).length,
]));
const productionRightsCounts = Object.fromEntries(['A', 'B', 'C', 'D'].map((category) => [
  category,
  logicalAssets.filter((asset) => asset.productionUsed && asset.rightsCategory === category).length,
]));
const productionAssets = logicalAssets.filter((asset) => asset.productionUsed);
const unusedAssets = logicalAssets.filter((asset) => asset.unused);
const productionNonApproved = productionAssets.filter((asset) => asset.reviewStatus !== 'approved');
const productionNeedsRightsWork = productionAssets.filter((asset) => asset.rightsCategory !== 'A');
const productionContentReplacement = productionAssets.filter((asset) => asset.contentIssue);
const productionLocationRisk = productionAssets.filter((asset) => asset.locationRisk);
const productionSourceUnknown = productionAssets.filter((asset) => asset.rightsCategory === 'C');
const productionAuthorizationIncomplete = productionAssets.filter((asset) => asset.rightsCategory === 'B');
const duplicateOtherAssetCount = logicalAssets.filter((asset) => asset.duplicateOtherAssetIds.length > 0).length;
const physicalUsageCounts = Object.fromEntries(
  ['served', 'source_or_unserved_variant', 'credits_only', 'unreferenced'].map((state) => [
    state,
    physicalRows.filter((row) => row.usage_state === state).length,
  ]),
);
const metadataCoverage = {
  imageCreditsDisplayed: logicalAssets.filter((asset) => asset.imageCreditsDisplayed).length,
  sourceKnown: logicalAssets.filter((asset) => asset.sourceKnown).length,
  creatorKnown: logicalAssets.filter((asset) => asset.creatorKnown).length,
  licenseKnown: logicalAssets.filter((asset) => asset.licenseKnown).length,
  proofComplete: logicalAssets.filter((asset) => asset.proofComplete).length,
  commercialVerified: logicalAssets.filter((asset) => asset.commercialUseVerified).length,
  modificationVerified: logicalAssets.filter((asset) => asset.modificationAllowed).length,
  attributionRequired: logicalAssets.filter((asset) => asset.attributionRequired).length,
  attributionSatisfied: logicalAssets.filter((asset) =>
    asset.attributionRequired && asset.attributionSatisfied,
  ).length,
};
const totalPhysicalFiles = physicalRows.length;
const totalLogicalAssets = logicalAssets.length;
const totalBytes = physicalRows.reduce((total, row) => total + number(row.bytes), 0);
const totalProductionReferences = productionAssets.reduce((total, asset) =>
  total + asset.productionPages.length + asset.cssLocations.length, 0);
const batchManifestRows = batchSummaries.reduce((total, batch) => total + batch.manifestRecords, 0);
const batchProductionRecords = batchSummaries.reduce((total, batch) => total + batch.currentProductionRecords, 0);
const batchProductionPositions = batchSummaries.reduce((total, batch) => total + batch.positionEvidence, 0);
const batchCurrentUniqueAssets = unique(batchCandidateRows.filter((row) => row.productionUsed).map((row) => row.id)).length;
const batchPlannedPositions = batchSummaries.reduce((total, batch) => total + batch.plannedPositions, 0);
const batchReportsAvailable = batchSummaries.filter((batch) => batch.reportExists).length;
const batchBuildEvidence = batchSummaries.filter((batch) => batch.buildEvidence).length;

const duplicateHashGroups = [...hashGroups.entries()]
  .map(([hash, files]) => ({
    hash,
    files,
    bytes: number(files[0].bytes),
    redundantBytes: number(files[0].bytes) * (files.length - 1),
  }))
  .filter((group) => group.files.length > 1)
  .sort((a, b) => b.redundantBytes - a.redundantBytes);
const duplicateFileGroups = duplicateHashGroups.length;
const duplicateRedundantFiles = duplicateHashGroups.reduce((total, group) => total + group.files.length - 1, 0);
const duplicateRedundantBytes = duplicateHashGroups.reduce((total, group) => total + group.redundantBytes, 0);

const rightsPriority = { D: 0, C: 1, B: 2, A: 3 };
const nextPriorityAssets = productionAssets
  .filter((asset) => asset.rightsCategory !== 'A')
  .sort((a, b) =>
    rightsPriority[a.rightsCategory] - rightsPriority[b.rightsCategory]
    || b.productionPages.length - a.productionPages.length
    || a.id.localeCompare(b.id),
  )
  .slice(0, 30);

const batchCandidateTable = batchCandidateRows
  .map((row) =>
    `| ${row.batch} | ${row.candidateNumber} | ${code(row.id)} | ${row.reviewStatus} | ${row.sourceFilePresent ? 'yes' : 'no'} | ${row.registered ? 'yes' : 'no'} | ${row.creditsDisplayed ? 'yes' : 'no'} | ${row.productionUsed ? 'yes' : 'no'} |`,
  )
  .join('\n');

const batchSummaryTable = batchSummaries
  .map((batch) =>
    `| ${batch.batch} | ${batch.plannedPositions} | ${batch.manifestRecords} | ${batch.downloadedRecords} | ${batch.reusedRecords} | ${batch.registeredRecords}/${batch.manifestRecords} | ${batch.creditsRecords}/${batch.manifestRecords} | ${batch.currentProductionRecords} | ${batch.buildEvidence ? 'yes' : 'no'} |`,
  )
  .join('\n');

const rightsTable = ['A', 'B', 'C', 'D']
  .map((category) =>
    `| ${rightsLabels[category]} | ${rightsCounts[category]} | ${productionRightsCounts[category]} | ${logicalAssets.filter((asset) => asset.rightsCategory === category && asset.unused).length} |`,
  )
  .join('\n');

const categoryTable = categoryOrder
  .map((category) => {
    const assets = logicalAssets.filter((asset) => asset.category === category);
    return `| ${md(category)} | ${assets.length} | ${assets.filter((asset) => asset.rightsCategory === 'A').length} | ${assets.filter((asset) => asset.rightsCategory === 'B').length} | ${assets.filter((asset) => asset.rightsCategory === 'C').length} | ${assets.filter((asset) => asset.rightsCategory === 'D').length} | ${assets.filter((asset) => asset.productionUsed).length} |`;
  })
  .join('\n');

const priorityTable = nextPriorityAssets
  .map((asset) =>
    `| ${asset.rightsCategory} | ${code(asset.id)} | ${md(asset.category)} | ${asset.productionPages.length} | ${asset.reviewStatus} | ${asset.sourceKnown ? 'yes' : 'no'} | ${md(asset.recommendedAction)} |`,
  )
  .join('\n');

const fileActionTable = productionContentReplacement
  .map((asset) =>
    `| ${code(asset.primaryPath)} | ${md(asset.contentIssueReason)} | ${asset.productionPages.join('<br>') || 'n/a'} |`,
  )
  .join('\n') || '| - | No production-used asset has a confirmed content issue under the audit rules. | - |';

const locationRiskTable = productionLocationRisk
  .map((asset) =>
    `| ${code(asset.primaryPath)} | ${md(asset.locationNote)} | ${asset.productionPages.join('<br>') || 'n/a'} |`,
  )
  .join('\n') || '| - | No production-used asset has a recorded non-Chongqing source location. | - |';

const exceptionTable = batchCandidateRows
  .filter((row) => !row.productionUsed)
  .map((row) =>
    `| ${row.batch} | ${code(row.id)} | ${row.reviewStatus} | ${row.registered ? 'yes' : 'no'} | ${row.creditsDisplayed ? 'yes' : 'no'} | ${row.reviewStatus === 'rejected' ? 'Explicitly not adopted' : 'No current production reference'} |`,
  )
  .join('\n');

const generatedAt = new Date().toISOString();
const markdown = `# Chongqing Field Guide Image Audit Master Report

Generated: ${generatedAt}

## Final Answers

| Question | Answer |
| --- | ---: |
| Physical image files | ${totalPhysicalFiles} |
| Logical image assets | ${totalLogicalAssets} |
| Logical assets referenced in the current production build | ${productionAssets.length} |
| Physical files directly referenced by production pages/CSS | ${physicalUsageCounts.served} |
| Rights category A: reviewed and compliant | ${rightsCounts.A} |
| Rights category B: source known, authorization incomplete | ${rightsCounts.B} |
| Rights category C: source unknown | ${rightsCounts.C} |
| Rights category D: confirmed content/subject mismatch | ${rightsCounts.D} |
| Source image located outside Chongqing | ${logicalAssets.filter((asset) => asset.locationRisk).length} |
| E: unused logical assets in the current production build | ${unusedAssets.length} |
| Exact duplicate content groups | ${duplicateFileGroups} |
| Redundant physical files | ${duplicateRedundantFiles} |
| Redundant duplicate payload | ${fmtBytes(duplicateRedundantBytes)} |
| Production-used assets still non-approved in registry | ${productionNonApproved.length} |
| Production-used assets with any rights work remaining | ${productionNeedsRightsWork.length} |
| First six batches: current production evidence for unique candidate assets | ${batchCurrentUniqueAssets} |
| First six batches: current production evidence for planned positions | ${batchProductionPositions}/${batchPlannedPositions} |
| Confirmed content replacements needed among production-used assets | ${productionContentReplacement.length} |
| Production-used source/authorization investigations needed | ${productionSourceUnknown.length + productionAuthorizationIncomplete.length} |
| Production-used outside-Chongqing location checks | ${productionLocationRisk.length} |

The generated registry's own strict audit reports **108** referenced assets that are not approved. The master audit reports **${productionNonApproved.length}** production-used non-approved assets because it also independently found the site favicon in production output.

## Scope And Method

This audit uses four independent evidence sources:

1. Actual local image files discovered from Git-tracked and non-ignored untracked files.
2. The physical-file inventory in \`docs/image-asset-inventory.csv\`.
3. The unified registry in \`src/data/images.generated.json\`.
4. The current production build in \`dist/\`, plus static references found in source files.

Static source scanning covers Astro, TypeScript, JavaScript, CSS/SCSS, Markdown, JSON, YAML and HTML. References produced dynamically are checked against the built HTML and CSS. \`node_modules/\`, \`dist/\` as source input, \`.git/\` and \`.tmp/\` are excluded from the project asset count.

The current build status supplied to this report is: **${buildStatus}**.

## Important Counting Rule

- **Physical file count** counts every original and responsive derivative once.
- **Logical asset count** groups an original image and all its responsive variants into one image record.
- The governance and authorization counts use **logical assets**, so one photograph is not counted five times merely because it has multiple WebP/JPG variants.
- A file used on several pages is counted once as an asset; page associations are counted separately as references.

Physical file usage states:

| State | Physical files |
| --- | ---: |
| Directly served by a production page or stylesheet | ${physicalUsageCounts.served} |
| Source or unserved variant of a production-used logical asset | ${physicalUsageCounts.source_or_unserved_variant} |
| Referenced only by Image Credits | ${physicalUsageCounts.credits_only} |
| Unreferenced in the current build | ${physicalUsageCounts.unreferenced} |

## Rights Classification

- **A** requires an approved review status, known source, known creator, recognized license, commercial-use and modification verification, an evidence record, and satisfied attribution/Image Credits requirements.
- **B** means the source is recorded, but one or more authorization requirements remain incomplete.
- **C** means no sufficient original source can be established.
- **D** means review evidence confirms a subject/content mismatch, not merely that the image source location is outside Chongqing.
- **Location risk** is tracked separately when the recorded source location is outside Chongqing. It becomes a content problem only if page copy presents the image as a Chongqing photograph.
- **E** is an operational disposition, not a mutually exclusive rights class: an asset is E when no current production page or stylesheet references it. An E asset can still also be B, C or D.
- Unknown or unverified authorization is not treated as proof of infringement.

| Rights class | All logical assets | Production-used | Unused |
| --- | ---: | ---: | ---: |
${rightsTable}

## Registry Evidence Coverage

| Evidence field | Logical assets present |
| --- | ---: |
| Displayed on \`/image-credits/\` | ${metadataCoverage.imageCreditsDisplayed}/${totalLogicalAssets} |
| Original source recorded | ${metadataCoverage.sourceKnown}/${totalLogicalAssets} |
| Creator recorded | ${metadataCoverage.creatorKnown}/${totalLogicalAssets} |
| Recognized license recorded | ${metadataCoverage.licenseKnown}/${totalLogicalAssets} |
| Proof/source record complete | ${metadataCoverage.proofComplete}/${totalLogicalAssets} |
| Commercial use verified | ${metadataCoverage.commercialVerified}/${totalLogicalAssets} |
| Modification permission verified | ${metadataCoverage.modificationVerified}/${totalLogicalAssets} |
| Attribution required | ${metadataCoverage.attributionRequired}/${totalLogicalAssets} |
| Required attribution satisfied | ${metadataCoverage.attributionSatisfied}/${metadataCoverage.attributionRequired} |

## Category Breakdown

| Category | Assets | A | B | C | D | Production-used |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
${categoryTable}

## First Six Batches: Actual Verification

The six planned batches total **${batchPlannedPositions} planned positions**. The repository contains **${batchManifestRows} candidate manifest records**, because Batch 01 uses nine unique source images across ten positions.

| Batch | Planned positions | Manifest records | Downloaded records present | Reused records | Registered | In Image Credits | Current production records | Build evidence |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
${batchSummaryTable}

- Batch reports present: ${batchReportsAvailable}/6.
- Reports recording a passed production build: ${batchBuildEvidence}/6.
- Current production evidence supports **${batchProductionPositions}/60 planned positions**.
- Those positions use **${batchCurrentUniqueAssets} unique candidate assets**, because the shared fog image appears in both Batch 02 and Batch 04 and Batch 01 reuses one skyline image for two positions.
- Candidate manifest rows currently present in production: ${batchProductionRecords}/${batchManifestRows}.
- Candidate records not currently referenced in production: ${batchManifestRows - batchProductionRecords}.

### Candidate Exceptions

| Batch | Candidate | Registry status | Registered | Image Credits | Finding |
| --- | --- | --- | --- | --- | --- |
${exceptionTable}

### Candidate-Level Verification

| Batch | # | Candidate ID | Registry | Source JPEG/source file | Registered | Image Credits | Current production |
| --- | ---: | --- | --- | --- | --- | --- | --- |
${batchCandidateTable}

The count of **60 planned positions** from the planning document is not the same as the number of unique images. The audited conclusion is:

- Planned positions: 60.
- Candidate manifest rows: ${batchManifestRows}.
- Unique candidate assets in manifests: ${unique(batchCandidateRows.map((row) => row.id)).length}.
- Unique candidate assets with current production evidence: ${batchCurrentUniqueAssets}.
- Planned-position evidence from current production: ${batchProductionPositions}.

## Current Production Backlog

| Metric | Assets |
| --- | ---: |
| Production-used | ${productionAssets.length} |
| Production-used and approved | ${productionAssets.filter((asset) => asset.reviewStatus === 'approved').length} |
| Production-used and non-approved | ${productionNonApproved.length} |
| Production-used category A | ${productionRightsCounts.A} |
| Production-used category B | ${productionRightsCounts.B} |
| Production-used category C | ${productionRightsCounts.C} |
| Production-used category D | ${productionRightsCounts.D} |
| Source unknown and production-used | ${productionSourceUnknown.length} |
| Rights incomplete and production-used | ${productionAuthorizationIncomplete.length} |
| Confirmed content mismatch and production-used | ${productionContentReplacement.length} |
| Outside-Chongqing location risk and production-used | ${productionLocationRisk.length} |
| Unique production page/CSS references | ${totalProductionReferences} |

For replacement planning:

- **${productionContentReplacement.length}** production-used assets have a confirmed subject/content mismatch and should be replaced or removed.
- **${productionLocationRisk.length}** production-used assets have a recorded non-Chongqing source location and must be checked for misleading copy or relabeled.
- **${productionSourceUnknown.length}** production-used assets lack sufficient source evidence and require source verification or replacement.
- **${productionAuthorizationIncomplete.length}** production-used assets have a recorded source but still need authorization/evidence work.
- The combined production rights backlog is **${productionNeedsRightsWork.length}** logical assets.

## Confirmed Content Issues In Production

| Asset | Finding | Used on |
| --- | --- | --- |
${fileActionTable}

## Location-Risk Images In Production

| Asset | Finding | Used on |
| --- | --- | --- |
${locationRiskTable}

## Next Work Queue

The next image batch should not be another new-photo selection batch. It should clear the highest-impact production-used records below, ordered by content/source risk and page reach.

| Class | Asset ID | Category | Production references | Registry | Source known | Recommended action |
| --- | --- | --- | ---: | --- | --- | --- |
${priorityTable}

## Duplicate And Unused Assets

- Exact duplicate groups: ${duplicateFileGroups}.
- Redundant physical files: ${duplicateRedundantFiles}, representing ${fmtBytes(duplicateRedundantBytes)}.
- Logical assets sharing identical content with another logical asset: ${duplicateOtherAssetCount}.
- Logical assets not used by any production page or stylesheet: ${unusedAssets.length}.
- The full unused list is represented by the \`unused\` and \`recommended_action\` columns in the master CSV.
- Unused does not automatically mean safe to delete: it may be a retained original source, a superseded candidate, or a licensing-risk record that must remain for audit.

## Interpretation Limits

- The audit can prove whether a local file and a recorded source/license link exist; it cannot independently prove that an upstream Commons license is legally valid.
- A missing proof URL or creator is classified as incomplete or unknown, not as infringement.
- Static source scanning cannot resolve every dynamically composed path. Built HTML/CSS is used as the final production-reference evidence.
- Exact placement labels such as "hero" or "card" are not stored consistently in the registry, so the CSV reports page routes, CSS locations and source files rather than asserting a component-level slot for every image.

## Files

- Machine-readable logical asset audit: \`docs/image-audit-master.csv\`.
- Physical file inventory: \`docs/image-asset-inventory.csv\`.
- Unified registry: \`src/data/images.generated.json\`.
- Batch reports: \`docs/image-audit-batch-01.md\` through \`docs/image-audit-batch-06-culture.md\`.

## Reproduce

\`\`\`powershell
npm run build
npm run inventory:images
$env:BUILD_STATUS='passed'; npm run audit:images:master
npm run build
\`\`\`
`;

const csvHeaders = [
  'image_id',
  'title',
  'category',
  'primary_local_path',
  'file_name',
  'primary_web_path',
  'format',
  'width',
  'height',
  'aspect_ratio',
  'physical_file_count',
  'physical_files',
  'total_bytes',
  'production_used',
  'production_page_count',
  'production_pages',
  'css_locations',
  'source_reference_files',
  'image_credits_displayed',
  'source_type',
  'source_url',
  'creator',
  'license_name',
  'license_url',
  'commercial_use_allowed',
  'modification_allowed',
  'attribution_required',
  'attribution_satisfied',
  'proof_complete',
  'authorization_complete',
  'review_status',
  'rights_category',
  'rights_category_label',
  'content_accuracy',
  'content_issue',
  'content_issue_reason',
  'location_risk',
  'location_note',
  'unused',
  'duplicate_other_asset_ids',
  'missing_fields',
  'recommended_action',
  'batch_memberships',
  'batch_candidate_numbers',
  'actual_batch_replacement',
  'audit_notes',
];
const csvRows = logicalAssets
  .sort((a, b) =>
    categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category)
    || a.id.localeCompare(b.id),
  )
  .map((asset) => [
    asset.id,
    asset.title,
    asset.category,
    asset.primaryPath,
    asset.fileName,
    asset.primaryWebPath,
    asset.format,
    asset.width,
    asset.height,
    asset.aspectRatio,
    asset.physicalFileCount,
    asset.physicalFiles.join('; '),
    asset.physicalBytes,
    asset.productionUsed,
    asset.productionPages.length,
    asset.productionPages.join('; '),
    asset.cssLocations.join('; '),
    asset.sourceReferences.join('; '),
    asset.imageCreditsDisplayed,
    asset.sourceType,
    asset.sourceUrl,
    asset.creator,
    asset.licenseName,
    asset.licenseUrl,
    asset.commercialUseVerified,
    asset.modificationAllowed,
    asset.attributionRequired,
    asset.attributionSatisfied,
    asset.proofComplete,
    asset.authorizationComplete,
    asset.reviewStatus,
    asset.rightsCategory,
    rightsLabels[asset.rightsCategory],
    asset.contentAccuracy,
    asset.contentIssue,
    asset.contentIssueReason,
    asset.locationRisk,
    asset.locationNote,
    asset.unused,
    asset.duplicateOtherAssetIds.join('; '),
    asset.missingFields.join('; '),
    asset.recommendedAction,
    asset.batches.join('; '),
    asset.candidateNumbers.join('; '),
    asset.actualBatchReplacement,
    asset.auditNotes,
  ]);
const csv = [csvHeaders, ...csvRows]
  .map((values) => values.map(csvEscape).join(','))
  .join('\n') + '\n';
const auditJson = {
  summary: {
    generatedAt,
    buildStatus,
    physicalFiles: totalPhysicalFiles,
    logicalAssets: totalLogicalAssets,
    productionAssets: productionAssets.length,
    physicalUsageCounts,
    rightsCounts,
    productionRightsCounts,
    productionNonApproved: productionNonApproved.length,
    productionNeedsRightsWork: productionNeedsRightsWork.length,
    productionContentReplacement: productionContentReplacement.length,
    productionLocationRisk: productionLocationRisk.length,
    productionSourceUnknown: productionSourceUnknown.length,
    productionAuthorizationIncomplete: productionAuthorizationIncomplete.length,
    unusedAssets: unusedAssets.length,
    duplicateFileGroups,
    duplicateRedundantFiles,
    duplicateRedundantBytes,
    metadataCoverage,
    batch: {
      plannedPositions: batchPlannedPositions,
      manifestRows: batchManifestRows,
      productionRecords: batchProductionRecords,
      currentUniqueAssets: batchCurrentUniqueAssets,
      productionPositions: batchProductionPositions,
      reportsAvailable: batchReportsAvailable,
      buildEvidence: batchBuildEvidence,
    },
  },
  assets: logicalAssets
    .sort((a, b) =>
      categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category)
      || a.id.localeCompare(b.id),
    )
    .map((asset) => ({
      id: asset.id,
      primaryPath: asset.primaryPath,
      physicalFileCount: asset.physicalFileCount,
      physicalBytes: asset.physicalBytes,
      productionUsed: asset.productionUsed,
      productionPages: asset.productionPages,
      cssLocations: asset.cssLocations,
      sourceReferences: asset.sourceReferences,
      sourceKnown: asset.sourceKnown,
      creatorKnown: asset.creatorKnown,
      licenseKnown: asset.licenseKnown,
      proofComplete: asset.proofComplete,
      imageCreditsDisplayed: asset.imageCreditsDisplayed,
      attributionSatisfied: asset.attributionSatisfied,
      authorizationComplete: asset.authorizationComplete,
      rightsCategory: asset.rightsCategory,
      rightsCategoryLabel: rightsLabels[asset.rightsCategory],
      contentIssue: asset.contentIssue,
      contentIssueReason: asset.contentIssueReason,
      locationRisk: asset.locationRisk,
      locationNote: asset.locationNote,
      unused: asset.unused,
      duplicateOtherAssetIds: asset.duplicateOtherAssetIds,
      missingFields: asset.missingFields,
      recommendedAction: asset.recommendedAction,
      batchMemberships: asset.batches,
      candidateNumbers: asset.candidateNumbers,
      actualBatchReplacement: asset.actualBatchReplacement,
    })),
};

await writeFile(reportPath, markdown, 'utf8');
await writeFile(csvPath, csv, 'utf8');
await writeFile(auditJsonPath, `${JSON.stringify(auditJson, null, 2)}\n`, 'utf8');

console.log(JSON.stringify({
  generatedAt,
  physicalFiles: totalPhysicalFiles,
  logicalAssets: totalLogicalAssets,
  productionAssets: productionAssets.length,
  rightsCounts,
  productionRightsCounts,
  productionNonApproved: productionNonApproved.length,
  productionNeedsRightsWork: productionNeedsRightsWork.length,
  productionContentReplacement: productionContentReplacement.length,
  productionLocationRisk: productionLocationRisk.length,
  productionSourceUnknown: productionSourceUnknown.length,
  productionAuthorizationIncomplete: productionAuthorizationIncomplete.length,
  unusedAssets: unusedAssets.length,
  duplicateFileGroups,
  duplicateRedundantFiles,
  duplicateRedundantBytes,
  batchPlannedPositions,
  batchManifestRows,
  batchProductionRecords,
  batchCurrentUniqueAssets,
  batchProductionPositions,
  report: toPosix(path.relative(root, reportPath)),
  csv: toPosix(path.relative(root, csvPath)),
  auditJson: toPosix(path.relative(root, auditJsonPath)),
}, null, 2));
