import { createHash } from 'node:crypto';
import { readdir, readFile, stat, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const publicRoot = path.join(root, 'public');
const distRoot = path.join(root, 'dist');
const registryPath = path.join(root, 'src', 'data', 'images.generated.json');
const reportPath = path.join(root, 'docs', 'image-audit-report.md');
const foodCreditsPath = path.join(root, 'src', 'data', 'food-image-credits.json');
const imageBatch01Path = path.join(root, 'src', 'data', 'image-batch-01.json');
const imageBatch02Path = path.join(root, 'src', 'data', 'image-batch-02.json');
const imageBatch03Path = path.join(root, 'src', 'data', 'image-batch-03.json');
const imageBatch04Path = path.join(root, 'src', 'data', 'image-batch-04.json');
const imageBatch05Path = path.join(root, 'src', 'data', 'image-batch-05.json');
const imageBatch06Path = path.join(root, 'src', 'data', 'image-batch-06.json');
const imageBatch07Path = path.join(root, 'src', 'data', 'image-batch-07.json');
const strict = process.argv.includes('--strict');
const imageExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.svg', '.gif']);
const imagePattern = /(?:https?:\/\/[^"'\s,<>)]+)?\/images\/[^"'\s,<>)]+\.(?:avif|gif|jpe?g|png|svg|webp)(?:\?[^"'\s,<>)]*)?/gi;
const siteOrigin = new URL(process.env.PUBLIC_SITE_URL || 'https://chongqingfieldguide.com').origin;
const mediaBaseUrl =
  process.env.PUBLIC_MEDIA_BASE_URL === undefined
    ? 'https://assets.chongqingfieldguide.com'
    : process.env.PUBLIC_MEDIA_BASE_URL.trim();
const mediaOrigin = mediaBaseUrl ? new URL(mediaBaseUrl).origin : '';
const isManagedImageUrl = (parsed) =>
  parsed.pathname.startsWith('/images/')
  && (parsed.origin === siteOrigin || (mediaOrigin && parsed.origin === mediaOrigin));

const toWebPath = (file) => `/${path.relative(publicRoot, file).split(path.sep).join('/')}`;

const prettify = (value) =>
  value
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const stripSizeSuffix = (base) =>
  base.replace(/-(?:full|thumb|\d{2,4}(?:x\d{2,4})?)$/i, '');

const groupKey = (url) => {
  const parsed = new URL(url, 'https://chongqingfieldguide.com');
  const extension = path.posix.extname(parsed.pathname);
  const directory = path.posix.dirname(parsed.pathname);
  const base = path.posix.basename(parsed.pathname, extension);
  return path.posix.join(directory, stripSizeSuffix(base));
};

const idFor = (key) =>
  key
    .replace(/^\/+/, '')
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();

async function walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }

  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else files.push(full);
  }
  return files;
}

const parseMarkdownTable = (markdown) => {
  const rows = markdown
    .split(/\r?\n/)
    .filter((line) => line.trim().startsWith('|'))
    .map((line) => line.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim()));
  if (rows.length < 3) return [];
  const headers = rows[0].map((header) => header.toLowerCase());
  return rows
    .slice(2)
    .filter((cells) => cells.some(Boolean))
    .map((cells) => Object.fromEntries(headers.map((header, index) => [header, cells[index] ?? ''])));
};

const firstValue = (row, names) =>
  names.map((name) => row[name]).find((value) => value !== undefined) ?? '';

const cellText = (value) =>
  value
    .replace(/^\`|\`$/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim();

const sourceUrlFromCell = (value) => value.match(/https?:\/\/\S+/)?.[0]?.replace(/[)>]$/, '') ?? '';

const localGroupFromCell = (value, directory) => {
  let local = cellText(value);
  if (!local || local.toLowerCase().includes('hero photo')) return '';
  local = local
    .replace(/\*+$/g, '')
    .replace(/-+$/g, '')
    .replace(/\.(?:avif|gif|jpe?g|png|svg|webp)$/i, '');
  local = stripSizeSuffix(local);
  if (!local) return '';
  if (local.startsWith('/images/')) return local;
  if (local.startsWith('images/')) return `/${local}`;
  return path.posix.join('/images', directory.replace(/\\/g, '/'), local);
};

const normalizeLicense = (license) => {
  if (/public domain|^pd\b/i.test(license)) return 'Public domain';
  if (/^cc0/i.test(license)) return 'CC0';
  return license.replace(/\s+/g, ' ').trim();
};

const licenseCapabilities = (license) => {
  const normalized = normalizeLicense(license);
  const recognized = /^(CC BY(?:-SA)?|CC0|Public domain)/i.test(normalized);
  return {
    recognized,
    commercialUseVerified: recognized && !/-NC/i.test(normalized),
    modificationAllowed: recognized && !/-ND/i.test(normalized),
    attributionRequired: recognized && !/^(CC0|Public domain)/i.test(normalized),
    shareAlike: recognized && /^CC BY-SA/i.test(normalized),
  };
};

const sourceTypeFor = (sourceUrl) => {
  if (sourceUrl.includes('commons.wikimedia.org')) return 'wikimedia';
  if (!sourceUrl) return 'unknown';
  return 'external';
};

await mkdir(path.dirname(registryPath), { recursive: true });
await mkdir(path.dirname(reportPath), { recursive: true });

const inventoryFiles = (await walk(publicRoot))
  .filter((file) => imageExtensions.has(path.extname(file).toLowerCase()));
const variantsByGroup = new Map();
const exactPathGroups = new Map();

for (const file of inventoryFiles) {
  const webPath = toWebPath(file);
  const key = groupKey(webPath);
  const fileStat = await stat(file);
  exactPathGroups.set(webPath, key);
  if (!variantsByGroup.has(key)) variantsByGroup.set(key, []);
  variantsByGroup.get(key).push({ file: webPath, bytes: fileStat.size });
}

const usedOnByGroup = new Map();
const altByGroup = new Map();
const referencedPaths = new Set();
const externalReferences = new Map();
const distFiles = await walk(distRoot);
const htmlFiles = distFiles.filter((file) => file.endsWith('.html'));

if (!htmlFiles.length) {
  throw new Error('No built HTML found. Run `npm run build` before auditing images.');
}

for (const file of htmlFiles) {
  const relative = path.relative(distRoot, file).split(path.sep).join('/');
  const route = relative === 'index.html'
    ? '/'
    : relative.endsWith('/index.html')
      ? `/${relative.slice(0, -'index.html'.length)}`
      : `/${relative}`;
  const html = await readFile(file, 'utf8');

  for (const match of html.matchAll(imagePattern)) {
    const raw = match[0];
    const parsed = new URL(raw, siteOrigin);
    if (!isManagedImageUrl(parsed)) {
      externalReferences.set(parsed.href, new Set([...(externalReferences.get(parsed.href) ?? []), route]));
      continue;
    }
    const key = groupKey(parsed.pathname);
    referencedPaths.add(parsed.pathname);
    if (!usedOnByGroup.has(key)) usedOnByGroup.set(key, new Set());
    usedOnByGroup.get(key).add(route);
  }

  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = match[0];
    const src = tag.match(/\bsrc=["']([^"']+)["']/i)?.[1];
    const alt = tag.match(/\balt=["']([^"']*)["']/i)?.[1];
    if (!src || !alt) continue;
    const parsed = new URL(src.replace(/&amp;/g, '&'), siteOrigin);
    if (isManagedImageUrl(parsed)) altByGroup.set(groupKey(parsed.pathname), alt);
    if (
      /^https?:/i.test(src)
      && !isManagedImageUrl(parsed)
      && imageExtensions.has(path.extname(parsed.pathname).toLowerCase())
    ) {
      if (!externalReferences.has(parsed.href)) externalReferences.set(parsed.href, new Set());
      externalReferences.get(parsed.href).add(route);
    }
  }

  for (const match of html.matchAll(/<source\b[^>]*>/gi)) {
    const tag = match[0];
    const srcset = tag.match(/\bsrcset=["']([^"']+)["']/i)?.[1] ?? '';
    for (const candidate of srcset.split(',').map((value) => value.trim().split(/\s+/)[0])) {
      if (!/^https?:/i.test(candidate)) continue;
      const parsed = new URL(candidate);
      if (!imageExtensions.has(path.extname(parsed.pathname).toLowerCase())) continue;
      if (isManagedImageUrl(parsed)) continue;
      if (!externalReferences.has(parsed.href)) externalReferences.set(parsed.href, new Set());
      externalReferences.get(parsed.href).add(route);
    }
  }

  for (const match of html.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = match[0];
    if (!/\bproperty=["']og:image["']/i.test(tag)) continue;
    const content = tag.match(/\bcontent=["']([^"']+)["']/i)?.[1];
    if (!content || !/^https?:/i.test(content)) continue;
    const parsed = new URL(content);
    if (!imageExtensions.has(path.extname(parsed.pathname).toLowerCase())) continue;
    if (isManagedImageUrl(parsed)) continue;
    if (!externalReferences.has(parsed.href)) externalReferences.set(parsed.href, new Set());
    externalReferences.get(parsed.href).add(route);
  }
}

for (const file of distFiles.filter((entry) => entry.endsWith('.css'))) {
  const css = await readFile(file, 'utf8');
  for (const match of css.matchAll(imagePattern)) {
    const parsed = new URL(match[0], siteOrigin);
    if (!isManagedImageUrl(parsed)) continue;
    const key = groupKey(parsed.pathname);
    if (!usedOnByGroup.has(key)) usedOnByGroup.set(key, new Set());
    usedOnByGroup.get(key).add(`CSS:${path.basename(file)}`);
  }
}

const overrides = new Map();
const setOverride = (key, metadata) => {
  const existing = overrides.get(key) ?? {};
  overrides.set(key, { ...existing, ...metadata });
};

const foodCredits = JSON.parse(await readFile(foodCreditsPath, 'utf8'));
for (const credit of foodCredits) {
  const capabilities = licenseCapabilities(credit.licenseName);
  const isComposite = credit.id === 'food-table';
  setOverride(credit.fileBase, {
    title: credit.title,
    alt: credit.alt,
    sourceType: isComposite ? 'composite' : sourceTypeFor(credit.sourceUrl),
    sourceUrl: credit.sourceUrl,
    creator: credit.creator,
    creatorStatus: credit.creatorStatus ?? '',
    copyrightOwner: credit.creator,
    licenseName: normalizeLicense(credit.licenseName),
    licenseUrl: credit.licenseUrl,
    ...capabilities,
    attributionRequired: credit.attributionRequired,
    attributionText: credit.attributionText ?? '',
    originalTitle: credit.originalTitle ?? '',
    modificationNote: credit.modificationNote ?? '',
    verifiedAt: credit.verifiedAt ?? '',
    usageLabel: credit.usageLabel ?? '',
    websiteUsage: credit.websiteUsage ?? '',
    components: credit.components ?? [],
    acquiredAt: credit.verifiedAt ?? '',
    proofPath: credit.proofPath ?? credit.sourceUrl ?? '',
    reviewStatus: isComposite ? 'pending' : credit.reviewStatus,
    auditNotes: isComposite
      ? 'Composite derivative requires an explicit compatible license and complete component-level attribution before production approval.'
      : `Recorded in food-image-credits.json${credit.attributionText ? `; ${credit.attributionText}` : ''}.`,
    contentAccuracy: credit.contentAccuracy
      ?? (/Paris|Beijing|Chiang Rai|Haikou|Hong Kong|Shantou|Leshan/i.test(credit.title)
        ? 'outside-chongqing'
        : /Chongqing/i.test(credit.title)
          ? 'location-named'
          : 'unverified'),
  });
}

const applyBatchOverrides = async (batchPath) => {
  const imageBatch = JSON.parse(await readFile(batchPath, 'utf8'));
  for (const asset of imageBatch.assets) {
    const capabilities = licenseCapabilities(asset.licenseName);
    setOverride(asset.fileBase, {
      id: asset.id,
      title: asset.title,
      alt: asset.alt,
      sourceType: 'wikimedia',
      sourceUrl: asset.sourceUrl,
      creator: asset.creator,
      creatorStatus: asset.creatorStatus ?? '',
      creatorUrl: asset.creatorUrl ?? '',
      copyrightOwner: asset.creator,
      originalFilename: asset.originalFilename ?? '',
      evidencePath: asset.evidencePath ?? '',
      sourceFileSizeBytes: asset.sourceFileSizeBytes ?? null,
      sourceWidth: asset.sourceWidth ?? null,
      sourceHeight: asset.sourceHeight ?? null,
      captureDate: asset.captureDate ?? '',
      licenseName: normalizeLicense(asset.licenseName),
      licenseUrl: asset.licenseUrl,
      ...capabilities,
      attributionRequired: capabilities.recognized && !/^CC0/i.test(asset.licenseName),
      attributionText: asset.attributionText,
      originalTitle: asset.originalTitle ?? asset.commonsTitle ?? asset.originalFilename ?? '',
      modificationNote: asset.modificationNote ?? '',
      verifiedAt: asset.verifiedAt ?? asset.acquiredAt ?? imageBatch.acquiredAt ?? '',
      usageLabel: asset.usageLabel ?? '',
      websiteUsage: asset.websiteUsage ?? '',
      components: asset.components ?? [],
      acquiredAt: asset.acquiredAt ?? imageBatch.acquiredAt ?? '',
      proofPath: asset.sourceUrl,
      reviewStatus: asset.reviewStatus ?? 'approved',
      auditNotes: [
        `Reviewed in image replacement batch ${imageBatch.batch}; ${asset.modificationNote}`,
        asset.locationNote,
      ].filter(Boolean).join(' '),
      contentAccuracy: asset.contentAccuracy ?? 'location-named',
    });
  }
};

const creditDirectories = [
  ['public/images/practical/CREDITS.md', 'practical'],
  ['public/images/places/CREDITS.md', 'places'],
  ['public/images/attractions/CREDITS.md', 'attractions'],
  ['public/images/articles/stay/CREDITS.md', 'articles/stay'],
  ['public/images/articles/itinerary/CREDITS.md', 'articles/itinerary'],
  ['public/images/articles/food/CREDITS.md', 'articles/food'],
];

for (const [relativeFile, directory] of creditDirectories) {
  const markdown = await readFile(path.join(root, relativeFile), 'utf8');
  for (const row of parseMarkdownTable(markdown)) {
    const localCell = firstValue(row, ['local asset', 'file', 'local asset group']);
    const key = localGroupFromCell(localCell, directory);
    if (!key) continue;

    const creator = cellText(firstValue(row, ['creator', 'author'])) || 'Not documented';
    const license = normalizeLicense(cellText(firstValue(row, ['license']))) || 'Not documented';
    const source = sourceUrlFromCell(firstValue(row, ['source', 'source supplied in the brief', 'page']));
    const capabilities = licenseCapabilities(license);
    const approved = Boolean(
      source
      && creator !== 'Not documented'
      && capabilities.recognized
      && capabilities.commercialUseVerified
      && capabilities.modificationAllowed,
    );

    setOverride(key, {
      title: prettify(path.posix.basename(key)),
      sourceType: source ? sourceTypeFor(source) : 'unknown',
      sourceUrl: source,
      creator,
      copyrightOwner: creator === 'Not documented' ? '' : creator,
      licenseName: license,
      licenseUrl: /^CC BY-SA 4\.0$/i.test(license)
        ? 'https://creativecommons.org/licenses/by-sa/4.0/'
        : /^CC BY-SA 3\.0$/i.test(license)
          ? 'https://creativecommons.org/licenses/by-sa/3.0/'
          : /^CC BY 4\.0$/i.test(license)
            ? 'https://creativecommons.org/licenses/by/4.0/'
            : /^CC BY 3\.0$/i.test(license)
              ? 'https://creativecommons.org/licenses/by/3.0/'
              : /^CC BY 2\.0$/i.test(license)
                ? 'https://creativecommons.org/licenses/by/2.0/'
                : '',
      ...capabilities,
      attributionRequired: capabilities.recognized && !/^(CC0|Public domain)/i.test(license),
      reviewStatus: approved ? 'approved' : 'pending',
      auditNotes: `Parsed from ${relativeFile}.`,
      contentAccuracy: 'unverified',
    });
  }
}

for (const batchPath of [
  imageBatch01Path,
  imageBatch02Path,
  imageBatch03Path,
  imageBatch04Path,
  imageBatch05Path,
  imageBatch06Path,
  imageBatch07Path,
]) {
  await applyBatchOverrides(batchPath);
}

setOverride('/images/practical/city-roads', {
  title: 'Chongqing city roads',
  sourceType: 'unknown',
  creator: 'User-provided asset',
  licenseName: 'Not documented',
  reviewStatus: 'pending',
  auditNotes: 'Supplied in project chat on 2026-12-09; original source and license have not been verified.',
  contentAccuracy: 'unverified',
});
setOverride('/images/practical/payment-checkout', {
  title: 'Payment checkout scene',
  sourceType: 'unknown',
  creator: 'User-provided asset',
  licenseName: 'Not documented',
  reviewStatus: 'pending',
  auditNotes: 'Supplied in project chat on 2026-12-09; original source and license have not been verified.',
  contentAccuracy: 'unverified',
});
setOverride('/images/practical/practical-hero-skyline', {
  title: 'Practical page Chongqing skyline hero',
  sourceType: 'unknown',
  creator: 'User-provided asset',
  licenseName: 'Not documented',
  reviewStatus: 'rejected',
  auditNotes: 'Highest priority: explicitly marked as user-provided with source and license to be confirmed. Remove or replace until provenance is supplied.',
  contentAccuracy: 'unverified',
});

const firstVisitOverrides = [
  ['/images/first-visit/guide-understand', 'Junyi Lou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Raffles_City_Chongqing_from_Yangtze_River.jpg'],
  ['/images/first-visit/guide-transport', 'David290', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%E6%9D%8E%E5%AD%90%E5%9D%9D%E7%AB%99%E8%BD%BB%E8%BD%A8%E7%A9%BF%E6%A5%BC_0023.png'],
  ['/images/first-visit/guide-food', 'N509FZ', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:3x3_hot_pot_in_Chongqing_(20180217161707).jpg'],
  ['/images/first-visit/guide-itinerary', 'rheins', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:%E9%87%8D%E5%BA%86%E9%95%BF%E6%B1%9F%E7%B4%A2%E9%81%93_-_Chongqing_Yangtze_River_Cableway_-_2015.04_-_panoramio.jpg'],
];
for (const [key, creator, licenseName, sourceUrl] of firstVisitOverrides) {
  setOverride(key, {
    title: prettify(path.posix.basename(key)),
    sourceType: 'wikimedia',
    sourceUrl,
    creator,
    copyrightOwner: creator,
    licenseName,
    licenseUrl: licenseName.includes('3.0')
      ? 'https://creativecommons.org/licenses/by/3.0/'
      : 'https://creativecommons.org/licenses/by-sa/4.0/',
    commercialUseVerified: true,
    modificationAllowed: true,
    attributionRequired: true,
    reviewStatus: 'approved',
    auditNotes: 'Source URL and license recorded in first-visit page data.',
    contentAccuracy: 'location-named',
  });
}

const firstVisitPending = [
  ['/images/first-visit/weather-fog', 'yeung ming', 'CC BY 2.0'],
  ['/images/first-visit/stay-jiefangbei', 'HoweyYuan', 'CC BY-SA 4.0'],
  ['/images/first-visit/night-hongyadong', 'Yumeto', 'CC BY-SA 4.0'],
  ['/images/first-visit/cover-hongyadong', 'Lianguanlun', 'CC BY 4.0'],
];
for (const [key, creator, licenseName] of firstVisitPending) {
  setOverride(key, {
    title: prettify(path.posix.basename(key)),
    sourceType: 'wikimedia',
    creator,
    copyrightOwner: creator,
    licenseName,
    commercialUseVerified: true,
    modificationAllowed: true,
    attributionRequired: true,
    reviewStatus: 'pending',
    auditNotes: 'Author and license are summarized in firstVisitImageCredits, but the exact source URL is absent from structured data.',
    contentAccuracy: 'location-named',
  });
}

for (const key of [...variantsByGroup.keys()]) {
  if (key.startsWith('/images/attractions/editorial/')) {
    setOverride(key, {
      title: prettify(path.posix.basename(key)),
      sourceType: 'external',
      creator: 'Not documented',
      licenseName: 'Not documented',
      reviewStatus: 'pending',
      auditNotes: 'public/images/attractions/editorial/CREDITS.md names a source publication but does not provide an individual license or author record.',
      contentAccuracy: 'unverified',
    });
  }
  if (key.startsWith('/images/location-maps/') || key.startsWith('/images/chongqing-map-preview')) {
    setOverride(key, {
      title: prettify(path.posix.basename(key)),
      sourceType: 'original',
      creator: 'Chongqing Field Guide',
      copyrightOwner: 'Chongqing Field Guide',
      licenseName: 'Project-generated artwork',
      commercialUseVerified: true,
      modificationAllowed: true,
      attributionRequired: false,
      reviewStatus: 'approved',
      auditNotes: 'Map artwork is generated by local project scripts from project data.',
      contentAccuracy: 'project-artwork',
    });
  }
}

setOverride('/favicon.svg', {
  title: 'Chongqing Field Guide favicon',
  sourceType: 'original',
  creator: 'Chongqing Field Guide',
  copyrightOwner: 'Chongqing Field Guide',
  licenseName: 'Project original',
  commercialUseVerified: true,
  modificationAllowed: true,
  attributionRequired: false,
  reviewStatus: 'approved',
  auditNotes: 'Project-owned site icon.',
  contentAccuracy: 'project-artwork',
});

const categoryFor = (key) => {
  if (key.startsWith('/images/food/')) return 'Food & Culture';
  if (key.startsWith('/images/articles/food/')) return 'Food & Culture';
  if (key.startsWith('/images/first-visit/')) return 'First-time Guides';
  if (key.startsWith('/images/practical/')) return 'Practical Travel';
  if (key.startsWith('/images/culture/')) return 'Culture & Heritage';
  if (key.startsWith('/images/attractions/') || key.startsWith('/images/places/')) return 'Attractions & Places';
  if (key.startsWith('/images/articles/') || key.startsWith('/images/guides/')) return 'Guides & Articles';
  return 'Home, Maps & Shared';
};

const assets = [];
const idCounts = new Map();

for (const [key, variants] of variantsByGroup) {
  const sortedVariants = [...variants].sort((a, b) => b.bytes - a.bytes);
  const representative = sortedVariants[0];
  const metadata = await sharp(path.join(publicRoot, representative.file)).metadata();
  const override = overrides.get(key) ?? {};
  const id = override.id ?? idFor(key);
  idCounts.set(id, (idCounts.get(id) ?? 0) + 1);
  const usedOn = [...(usedOnByGroup.get(key) ?? [])].sort();
  const title = override.title ?? prettify(path.posix.basename(key));
  const reviewStatus = override.reviewStatus ?? 'unknown';

  assets.push({
    id,
    category: categoryFor(key),
    file: representative.file,
    variants: sortedVariants.map((variant) => variant.file).sort(),
    format: metadata.format ?? path.extname(representative.file).slice(1),
    width: metadata.width ?? null,
    height: metadata.height ?? null,
    bytes: sortedVariants.reduce((total, variant) => total + variant.bytes, 0),
    title,
    alt: override.alt ?? altByGroup.get(key) ?? '',
    sourceType: override.sourceType ?? 'unknown',
    sourceUrl: override.sourceUrl ?? '',
    creator: override.creator ?? 'Not documented',
    creatorStatus: override.creatorStatus ?? '',
    creatorUrl: override.creatorUrl ?? '',
    copyrightOwner: override.copyrightOwner ?? '',
    originalFilename: override.originalFilename ?? '',
    evidencePath: override.evidencePath ?? '',
    sourceFileSizeBytes: override.sourceFileSizeBytes ?? null,
    sourceWidth: override.sourceWidth ?? null,
    sourceHeight: override.sourceHeight ?? null,
    captureDate: override.captureDate ?? '',
    licenseName: override.licenseName ?? 'Not documented',
    licenseUrl: override.licenseUrl ?? '',
    commercialUseVerified: override.commercialUseVerified ?? false,
    modificationAllowed: override.modificationAllowed ?? false,
    attributionRequired: override.attributionRequired ?? false,
    shareAlike: override.shareAlike ?? false,
    attributionText: override.attributionText ?? '',
    originalTitle: override.originalTitle ?? '',
    modificationNote: override.modificationNote ?? '',
    verifiedAt: override.verifiedAt ?? '',
    usageLabel: override.usageLabel ?? '',
    websiteUsage: override.websiteUsage ?? '',
    components: override.components ?? [],
    acquiredAt: override.acquiredAt ?? '',
    proofPath: override.proofPath ?? '',
    reviewStatus,
    usedOn,
    contentAccuracy: override.contentAccuracy ?? 'unreviewed',
    auditNotes: override.auditNotes ?? 'No individual source, author or license record was found.',
  });
}

for (const [url, pages] of externalReferences) {
  const id = `external-${createHash('sha1').update(url).digest('hex').slice(0, 12)}`;
  assets.push({
    id,
    category: 'Home, Maps & Shared',
    file: url,
    variants: [url],
    format: path.extname(new URL(url).pathname).slice(1),
    width: null,
    height: null,
    bytes: 0,
    title: prettify(path.posix.basename(new URL(url).pathname)),
    alt: '',
    sourceType: 'external',
    sourceUrl: url,
    creator: 'Not documented',
    creatorStatus: '',
    creatorUrl: '',
    copyrightOwner: '',
    originalFilename: '',
    evidencePath: '',
    sourceFileSizeBytes: null,
    sourceWidth: null,
    sourceHeight: null,
    captureDate: '',
    licenseName: 'Not documented',
    licenseUrl: '',
    commercialUseVerified: false,
    modificationAllowed: false,
    attributionRequired: false,
    shareAlike: false,
    attributionText: '',
    originalTitle: '',
    modificationNote: '',
    verifiedAt: '',
    usageLabel: '',
    websiteUsage: '',
    components: [],
    acquiredAt: '',
    proofPath: '',
    reviewStatus: 'pending',
    usedOn: [...pages].sort(),
    contentAccuracy: 'unverified',
    auditNotes: 'Remote image reference found in built HTML; no license record found.',
  });
}

const duplicateIds = [...idCounts.entries()].filter(([, count]) => count > 1).map(([id]) => id);
const missingReferences = [...referencedPaths]
  .filter((webPath) => !exactPathGroups.has(webPath))
  .sort();
const missingProductionApprovals = assets
  .filter(
    (asset) =>
      asset.usedOn.some((page) => page !== '/image-credits/')
      && asset.reviewStatus !== 'approved',
  )
  .sort((a, b) => b.usedOn.length - a.usedOn.length);
const duplicateUsage = assets.filter(
  (asset) => asset.usedOn.filter((page) => page !== '/image-credits/').length > 1,
);
const statusCounts = Object.fromEntries(
  ['approved', 'pending', 'unknown', 'rejected'].map((status) => [
    status,
    assets.filter((asset) => asset.reviewStatus === status).length,
  ]),
);
const riskCounts = {
  outsideChongqing: assets.filter((asset) => asset.contentAccuracy === 'outside-chongqing').length,
  missingSource: assets.filter((asset) => !asset.sourceUrl).length,
  missingCreator: assets.filter((asset) => !asset.creator || asset.creator === 'Not documented').length,
  missingLicense: assets.filter((asset) => !asset.licenseName || asset.licenseName === 'Not documented').length,
};

const summary = {
  generatedAt: new Date().toISOString(),
  localImageFiles: inventoryFiles.length,
  logicalAssets: assets.length,
  externalAssets: assets.filter((asset) => asset.sourceType === 'external' || asset.file.startsWith('http')).length,
  remoteImageReferences: assets.filter((asset) => asset.file.startsWith('http')).length,
  referencedAssets: assets.filter(
    (asset) => asset.usedOn.some((page) => page !== '/image-credits/'),
  ).length,
  duplicateUsageAssets: duplicateUsage.length,
  statusCounts,
  riskCounts,
};

const registry = { summary, assets };
await writeFile(registryPath, `${JSON.stringify(registry, null, 2)}\n`);

const productionPages = (asset) =>
  asset.usedOn.filter((page) => page !== '/image-credits/');

const tableRows = (items) =>
  items.length
    ? items.map((asset) =>
      `| \`${asset.id}\` | ${asset.title.replace(/\|/g, '\\|')} | ${asset.reviewStatus.toUpperCase()} | ${asset.creator} | ${asset.licenseName} | ${productionPages(asset).length ? productionPages(asset).join('<br>') : 'Not referenced'} |`,
    ).join('\n')
    : '| - | - | - | - | - | - |';

const highRisk = assets
  .filter((asset) =>
    productionPages(asset).length
    && (
      asset.reviewStatus === 'rejected'
      || asset.reviewStatus === 'unknown'
      || asset.sourceType === 'external'
      || /CGTN|Xinhua|People|iChongqing|Trip\.com|Sina|User-provided/i.test(asset.auditNotes)
    ),
  )
  .sort((a, b) => b.usedOn.length - a.usedOn.length)
  .slice(0, 80);
const outsideChongqing = assets.filter((asset) => asset.contentAccuracy === 'outside-chongqing');

const report = `# Chongqing Field Guide Image Audit

Generated: ${summary.generatedAt}

This is an evidence-based inventory and risk classification. It does not assert infringement where provenance or licensing is incomplete. Responsive derivatives are grouped as one logical asset, while every source file remains listed in the generated registry.

## Summary

| Metric | Count |
| --- | ---: |
| Local image files | ${summary.localImageFiles} |
| Logical image assets | ${summary.logicalAssets} |
| Assets referenced on built pages | ${summary.referencedAssets} |
| Assets with an external source type | ${summary.externalAssets} |
| Remote image references | ${summary.remoteImageReferences} |
| Assets used on multiple pages | ${summary.duplicateUsageAssets} |
| Approved | ${statusCounts.approved} |
| Pending | ${statusCounts.pending} |
| Unknown | ${statusCounts.unknown} |
| Rejected | ${statusCounts.rejected} |
| Assets without source URL | ${riskCounts.missingSource} |
| Assets without creator | ${riskCounts.missingCreator} |
| Assets without license | ${riskCounts.missingLicense} |
| Assets identified as outside Chongqing | ${riskCounts.outsideChongqing} |

## High-Priority Risks

- Practical Hero is \`REJECTED\` pending provenance and a commercial-use license.
- CGTN, Xinhua, People's Daily, iChongqing, Trip.com and other editorial-media assets are \`PENDING\` where no explicit reuse license is recorded.
- Places and editorial attraction asset folders frequently list only a publication name, without creator, license or permission proof.
- The Food hero composite is \`PENDING\` until all component licenses and the derivative's ShareAlike treatment are documented explicitly.
- Several Food photographs are correctly licensed but show dishes outside Chongqing. These are tracked separately as content-accuracy risks and should be labeled illustrative or replaced with local photography.

## Licensed Images With Location Mismatches

These assets may be legally usable, but their imagery does not represent a Chongqing location. They should be labeled illustrative or replaced before being presented as local photography.

| ID | Asset | Creator | License | Used on |
| --- | --- | --- | --- | --- |
${tableRows(outsideChongqing)}

## High-Risk Assets Currently Referenced

| ID | Asset | Status | Creator | License | Used on |
| --- | --- | --- | --- | --- | --- |
${tableRows(highRisk)}

## Validation Findings

- Duplicate asset IDs: ${duplicateIds.length ? duplicateIds.join(', ') : 'None'}.
- Referenced local files missing from the inventory: ${missingReferences.length ? missingReferences.join(', ') : 'None'}.
- Production pages with non-approved assets: ${missingProductionApprovals.length}.

## Immediate Remediation Order

1. Replace or obtain documented permission for \`practical-hero-skyline\`.
2. Replace or obtain written reuse permission for CGTN and other editorial-media photographs.
3. Add complete per-asset creator, license, source and proof records for Places, Attractions and editorial pages.
4. Replace the Food hero composite with an implementation whose component licenses and modification statement are unambiguous.
5. Replace or label non-Chongqing Food photographs as illustrative images.
6. Run \`npm run check:images\` after remediation. The strict check must pass before production approval.

## Files

- Registry: \`src/data/images.generated.json\`
- Audit script: \`scripts/audit-images.mjs\`
- Source credit notes: \`public/images/**/CREDITS.md\`
- Food credit records: \`src/data/food-image-credits.json\`
`;

await writeFile(reportPath, report);

console.log(JSON.stringify({
  summary,
  validation: {
    duplicateIds,
    missingReferences,
    missingProductionApprovals: missingProductionApprovals.length,
  },
}, null, 2));

if (strict && missingProductionApprovals.length) {
  console.error(`[images] Strict audit failed: ${missingProductionApprovals.length} referenced asset(s) are not approved.`);
  process.exitCode = 1;
}
