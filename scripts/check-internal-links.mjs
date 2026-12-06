import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

function targetFor(pathname) {
  const clean = decodeURIComponent(pathname);
  if (clean === '/') return join(dist, 'index.html');
  const withoutSlash = clean.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!withoutSlash) return join(dist, 'index.html');
  if (/\.[a-zA-Z0-9]+$/.test(withoutSlash)) return join(dist, withoutSlash);
  return join(dist, withoutSlash, 'index.html');
}

const files = walk(dist);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const missing = new Map();
const checked = new Set();
let linkCount = 0;

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const attributes = html.matchAll(/(?:href|src)=["']([^"']+)["']/g);
  for (const match of attributes) {
    const raw = match[1].replace(/&amp;/g, '&');
    if (!raw.startsWith('/') || raw.startsWith('//')) continue;
    const pathname = raw.split('#')[0].split('?')[0];
    if (!pathname) continue;
    linkCount += 1;
    const target = targetFor(pathname);
    checked.add(target);
    if (!files.includes(target) && !missing.has(target)) {
      missing.set(target, relative(root, file));
    }
  }
}

const placeData = JSON.parse(readFileSync(join(root, 'src', 'data', 'chongqing-places.json'), 'utf8'));
for (const place of Array.isArray(placeData) ? placeData : placeData.places ?? []) {
  if (!place.href) continue;
  const pathname = place.href.split('#')[0].split('?')[0];
  const target = targetFor(pathname);
  linkCount += 1;
  checked.add(target);
  if (!files.includes(target) && !missing.has(target)) {
    missing.set(target, 'src/data/chongqing-places.json');
  }
}

console.log(`[links] checked ${linkCount} internal references across ${htmlFiles.length} pages; ${checked.size} unique targets`);
if (missing.size) {
  console.error(`[links] ${missing.size} missing target(s):`);
  for (const [target, source] of missing) {
    console.error(`  - ${relative(root, target)} (from ${source})`);
  }
  process.exitCode = 1;
} else {
  console.log('[links] all internal targets exist.');
}
