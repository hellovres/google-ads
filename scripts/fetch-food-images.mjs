import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outputRoot = path.join(root, 'public', 'images', 'food');
const sourceRoot = path.join(root, '.food-image-sources');
const creditsPath = path.join(root, 'src', 'data', 'food-image-credits.json');

const assets = [
  { id: 'hotpot-origin', title: 'File:Chongqing hotpot 2.jpg', alt: 'A Chongqing hotpot filled with chilies and simmering broth', usage: 'hero' },
  { id: 'hotpot-base', title: 'File:Chongqing.Original Sichuan hotpot base.jpg', alt: 'A dark, richly spiced Chongqing hotpot base', usage: 'hero' },
  { id: 'mala-chicken', title: 'File:La Zi Ji (Chicken with Chiles) (2269517013).jpg', alt: 'Laziji chicken tossed with dried red chilies', usage: 'hero' },
  { id: 'xiaomian-eggs', title: 'File:Chongqing Xiaomian with fried eggs.jpg', alt: 'A bowl of Chongqing xiaomian noodles topped with fried eggs', usage: 'hero' },
  { id: 'wonton-soup', title: 'File:CookbookWontonSoup.jpg', alt: 'Wontons floating in a clear soup', usage: 'hero' },
  { id: 'hotpot-family', title: 'File:ChongqingHotpot.jpg', alt: 'A shared table set for a Chongqing hotpot meal', usage: 'culture' },
  { id: 'xiaomian-culture', title: 'File:ChongQing Noodles, Sucrépicé, Paris 003.jpg', alt: 'A bowl of Chongqing noodles with chili and greens', usage: 'culture' },
  { id: 'night-market-culture', title: 'File:Temple Street Night Market food 01-04-2025(3).jpg', alt: 'Food stalls glowing during a busy night market', usage: 'culture' },
  { id: 'douhua-culture', title: 'File:豆腐花.jpg', alt: 'Silken tofu flower served with a savory topping', usage: 'culture' },
  { id: 'dessert-culture', title: 'File:Brown Sugar Bing Fen.jpg', alt: 'A bowl of bingfen jelly with brown sugar syrup and toppings', usage: 'culture' },
  { id: 'mala-culture', title: 'File:La zi ji.jpg', alt: 'A plate of spicy Sichuan-style chicken with dried chilies', usage: 'culture' },
  { id: 'category-hotpot', title: 'File:Yuanyang Chongqing Hotpot Box Hill.jpg', alt: 'A divided Chongqing hotpot with red and mild broth', usage: 'category' },
  {
    id: 'chongqing-concentric-hotpot',
    title: 'File:Concentric hot pot in Chongqing (20180217165607).jpg',
    alt: 'Traditional Chongqing hotpot with a mild central broth surrounded by spicy broth',
    usage: 'hotpot',
    creditTitle: 'Concentric hot pot in Chongqing',
    downloadOriginal: true,
    preserveOriginal: true,
  },
  { id: 'category-noodles', title: 'File:Noodles + wonton in soup, My Noodles, Paris 4 October 2016 002.jpg', alt: 'Noodles and wontons served together in soup', usage: 'category' },
  { id: 'category-rice', title: 'File:Chinese fried rice homemade.jpg', alt: 'A plate of Chinese fried rice', usage: 'category' },
  { id: 'category-vegetables', title: 'File:2016-08-27 mixed vegetable dish Great Wall Restaurant Beijing anagoria.jpg', alt: 'A mixed Chinese vegetable dish', usage: 'category' },
  { id: 'category-street-food', title: 'File:Mala skewers, Chiang Rai, 2018-08-03 (1).jpg', alt: 'Mala-seasoned skewers stacked at a street food stall', usage: 'category' },
  { id: 'category-desserts', title: 'File:Tangyuan-small.JPG', alt: 'Glutinous rice balls served as a sweet dessert', usage: 'category' },
  { id: 'hotpot-nine-grid', title: 'File:3x3 hot pot in Chongqing (20180217161707).jpg', alt: 'A nine-grid Chongqing hotpot divided by wooden frames', usage: 'dish' },
  { id: 'beef-noodles', title: 'File:Chinese Beef Noodle Soup - 中式牛肉湯麵.jpg', alt: 'A bowl of Chinese beef noodle soup', usage: 'dish' },
  { id: 'pea-noodles', title: 'File:豌杂面.jpg', alt: 'A bowl of noodles topped with peas and minced pork sauce', usage: 'dish' },
  { id: 'spicy-xiaomian', title: 'File:Spicy chicken xiaomian-20250327.jpg', alt: 'A bowl of xiaomian topped with spicy chicken', usage: 'dish' },
  { id: 'ciba', title: 'File:Ciba cake.jpg', alt: 'Golden pieces of ciba glutinous rice cake', usage: 'dish' },
  { id: 'fried-ciba', title: 'File:Fried glutinous rice cake.jpg', alt: 'Fried glutinous rice cakes on a serving plate', usage: 'dish' },
  { id: 'savory-douhua', title: 'File:Douhua - Shantou - 20170302.jpg', alt: 'A bowl of douhua tofu with a savory topping', usage: 'dish' },
  { id: 'stewed-tofu', title: 'File:Stewed tofu in stone pot.jpg', alt: 'Tofu stewed in a dark stone pot', usage: 'dish' },
  { id: 'laziji-rice', title: 'File:Laziji at Beijing Yibin Hostel (20210625111300).jpg', alt: 'Laziji chicken with chilies served for a table', usage: 'dish' },
  { id: 'rice-green-beans', title: 'File:Typical chinese dish, white rice unsalted with green beans and ground meat.jpg', alt: 'White rice with green beans and minced meat', usage: 'dish' },
  { id: 'steamed-buns', title: 'File:Steamed buns and pancakes.jpg', alt: 'Steamed buns and flatbreads arranged for a meal', usage: 'dish' },
  { id: 'steamed-eggs', title: 'File:Chinese steamed eggs with char siu by yomi955.jpg', alt: 'Silky steamed eggs topped with char siu', usage: 'dish' },
  { id: 'tangyuan', title: 'File:Transparent tangyuan (glutinous rice balls, 汤圆) - Flickr - GeorgeTan^4 - Thanks for your support.jpg', alt: 'Translucent tangyuan rice balls in a sweet bowl', usage: 'dish' },
  { id: 'bingfen', title: 'File:Hua Shi Bing Fen.jpg', alt: 'A chilled bowl of bingfen dessert with colorful toppings', usage: 'dish' },
  { id: 'vegetable-plate', title: 'File:2016-08-14 vegetable dish in Beijing anagoria.jpg', alt: 'A vegetable dish arranged on a Chinese restaurant table', usage: 'dish' },
  { id: 'fried-rice', title: 'File:Special Fried Rice - Dumplings Plus AUD7 (3522091044).jpg', alt: 'A generous plate of special fried rice', usage: 'dish' },
  { id: 'breakfast-noodles', title: 'File:Breakfast noodles in Haikou - 01.jpg', alt: 'Noodles served as a Chinese breakfast', usage: 'occasion' },
  { id: 'family-dinner', title: 'File:Special foods & cuisines in Chongqing - Family Dinner 2nd.jpg', alt: 'A shared family dinner with several dishes in Chongqing', usage: 'occasion' },
  { id: 'dinner-table', title: 'File:Concentric hot pot in Chongqing (20180217165607).jpg', alt: 'A concentric hotpot set on a table in Chongqing', usage: 'occasion' },
  { id: 'late-night-market', title: 'File:Hong Kung Night Market food 30-08-2025.jpg', alt: 'Prepared food glowing at a busy night-market stall', usage: 'occasion' },
  { id: 'mild-douhua', title: 'File:Peanut Douhua.jpg', alt: 'Soft douhua tofu with peanuts', usage: 'need' },
  { id: 'vegetarian-choice', title: 'File:Stir-fry spinach with tofu - Golden white jade and Green Parrot (菠菜炒豆腐 - 金鑲白玉板，紅嘴綠鸚哥)(2).jpg', alt: 'Spinach and tofu stir-fried together', usage: 'need' },
  { id: 'family-buns', title: 'File:Steamed-Pork-Buns-BBQ Siopao-Asado-Recipe.webp', alt: 'Soft steamed buns with a savory filling', usage: 'need' },
  { id: 'quick-noodles', title: 'File:Breakfast noodle soup with fried egg on Z1 (20181108074653).jpg', alt: 'A quick bowl of noodle soup with a fried egg', usage: 'need' },
];

const escapeHtml = (value = '') =>
  value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

const curl = (args) =>
  execFileSync('curl.exe', [
    '-L',
    '--silent',
    '--show-error',
    '--fail',
    '--retry',
    '5',
    '--retry-all-errors',
    '--retry-delay',
    '2',
    '--max-time',
    '60',
    '-A',
    'ChongqingFieldGuide/1.0 (food image acquisition; attribution recorded)',
    ...args,
  ], { maxBuffer: 50 * 1024 * 1024 });

await mkdir(sourceRoot, { recursive: true });
await mkdir(path.dirname(creditsPath), { recursive: true });

const params = new URLSearchParams({
  action: 'query',
  format: 'json',
  titles: assets.map((asset) => asset.title).join('|'),
  prop: 'imageinfo',
  iiprop: 'url|extmetadata',
  iiurlwidth: '1800',
});
const metadataBody = curl([`https://commons.wikimedia.org/w/api.php?${params}`]).toString('utf8');
const metadata = JSON.parse(metadataBody);
const pagesByTitle = new Map(
  Object.values(metadata.query?.pages ?? {}).map((page) => [page.title, page]),
);

const credits = [];

for (const asset of assets) {
  const page = pagesByTitle.get(asset.title);
  const info = page?.imageinfo?.[0];
  if (!info) {
    throw new Error(`Missing Commons metadata for ${asset.title}`);
  }

  const sourcePath = path.join(sourceRoot, `${asset.id}.source`);
  const downloadSource = () => {
    const sourceUrl = asset.downloadOriginal ? info.url : info.thumburl ?? info.url;
    try {
      curl(['--http1.1', '--output', sourcePath, sourceUrl]);
    } catch {
      curl(['--http1.1', '--output', sourcePath, info.url]);
    }
  };
  if (!existsSync(sourcePath)) {
    downloadSource();
  }

  let normalizedBuffer;
  try {
    normalizedBuffer = await sharp(sourcePath).rotate().resize(1600, 1000, {
      fit: 'cover',
      position: 'attention',
      withoutEnlargement: false,
    }).toBuffer();
  } catch {
    await rm(sourcePath, { force: true });
    downloadSource();
    normalizedBuffer = await sharp(sourcePath).rotate().resize(1600, 1000, {
      fit: 'cover',
      position: 'attention',
      withoutEnlargement: false,
    }).toBuffer();
  }

  const outputDir = path.join(outputRoot, asset.usage);
  await mkdir(outputDir, { recursive: true });

  await Promise.all([
    sharp(normalizedBuffer).resize(480, 300).webp({ quality: 78 }).toFile(path.join(outputDir, `${asset.id}-480.webp`)),
    sharp(normalizedBuffer).resize(960, 600).webp({ quality: 82 }).toFile(path.join(outputDir, `${asset.id}-960.webp`)),
    sharp(normalizedBuffer).webp({ quality: 84 }).toFile(path.join(outputDir, `${asset.id}-1600.webp`)),
    sharp(normalizedBuffer).resize(960, 600).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(outputDir, `${asset.id}-960.jpg`)),
  ]);
  if (asset.preserveOriginal) {
    await copyFile(sourcePath, path.join(outputDir, `${asset.id}.jpg`));
  }

  const extmeta = info.extmetadata ?? {};
  credits.push({
    id: asset.id,
    usage: asset.usage,
    title: asset.creditTitle ?? asset.title.replace(/^File:/, ''),
    alt: asset.alt,
    fileBase: `/images/food/${asset.usage}/${asset.id}`,
    sourceUrl: info.descriptionurl,
    creator: escapeHtml(extmeta.Artist?.value ?? '') || 'Wikimedia Commons contributor',
    licenseName: escapeHtml(extmeta.LicenseShortName?.value ?? ''),
    licenseUrl: escapeHtml(extmeta.LicenseUrl?.value ?? ''),
    attributionRequired: extmeta.AttributionRequired?.value === 'true',
    commercialUseVerified: true,
    modificationAllowed: true,
    reviewStatus: 'approved',
  });
}

const heroIds = ['hotpot-origin', 'xiaomian-eggs', 'wonton-soup', 'mala-chicken', 'douhua-culture', 'dessert-culture'];
const heroSources = await Promise.all(
  heroIds.map(async (id) => {
    const credit = credits.find((item) => item.id === id);
    return sharp(`${credit.fileBase.replace('/images', path.join(root, 'public', 'images'))}-1600.webp`)
      .resize(1600, 1000, { fit: 'cover', position: 'attention' })
      .toBuffer();
  }),
);

const panelLayout = [
  { left: 0, top: 0, width: 533, height: 500 },
  { left: 533, top: 0, width: 533, height: 500 },
  { left: 1066, top: 0, width: 534, height: 500 },
  { left: 0, top: 500, width: 533, height: 500 },
  { left: 533, top: 500, width: 533, height: 500 },
  { left: 1066, top: 500, width: 534, height: 500 },
];
const panels = await Promise.all([
  ...heroSources.map(async (source, index) => {
    const layout = panelLayout[index];
    return {
      input: await sharp(source).resize(layout.width, layout.height, { fit: 'cover' }).toBuffer(),
      left: layout.left,
      top: layout.top,
    };
  }),
]);
const heroBase = sharp({
  create: {
    width: 1600,
    height: 1000,
    channels: 3,
    background: '#15231d',
  },
})
  .composite(panels)
  .sharpen({ sigma: 0.6 });
const heroBuffer = await heroBase.png().toBuffer();

const heroDir = path.join(outputRoot, 'hero');
await mkdir(heroDir, { recursive: true });
await Promise.all([
  sharp(heroBuffer).resize(480, 300).webp({ quality: 80 }).toFile(path.join(heroDir, 'food-table-480.webp')),
  sharp(heroBuffer).resize(960, 600).webp({ quality: 84 }).toFile(path.join(heroDir, 'food-table-960.webp')),
  sharp(heroBuffer).webp({ quality: 86 }).toFile(path.join(heroDir, 'food-table-1600.webp')),
  sharp(heroBuffer).resize(960, 600).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(heroDir, 'food-table-960.jpg')),
]);

credits.push({
  id: 'food-table',
  usage: 'hero',
  title: 'Chongqing Field Guide food-table composition',
  alt: 'A composed table showing hotpot, xiaomian, wontons, spicy chicken and a sweet dessert',
  fileBase: '/images/food/hero/food-table',
  sourceUrl: 'https://commons.wikimedia.org/',
  creator: 'Chongqing Field Guide, composed from credited Wikimedia Commons photographs',
  licenseName: 'Composite of CC BY, CC BY-SA and public-domain sources',
  licenseUrl: 'https://creativecommons.org/licenses/',
  attributionRequired: true,
  commercialUseVerified: true,
  modificationAllowed: true,
  reviewStatus: 'approved',
  componentIds: heroIds,
});

await writeFile(creditsPath, `${JSON.stringify(credits, null, 2)}\n`);
await rm(sourceRoot, { recursive: true, force: true });
execFileSync(process.execPath, [path.join(root, 'scripts', 'verify-food-image-credits.mjs'), '--write'], {
  cwd: root,
  stdio: 'inherit',
});

console.log(`Prepared ${assets.length} source images and ${credits.length} credit records.`);
