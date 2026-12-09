import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parse } from 'parse5';

const root = process.cwd();
const distDir = join(root, 'dist');
const docsDir = join(root, 'docs');
const siteOrigin = 'https://chongqingfieldguide.com';

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

function pagePath(file) {
  const path = relative(distDir, file).split(sep).join('/');
  if (path === 'index.html') return '/';
  if (path.endsWith('/index.html')) return `/${path.slice(0, -'index.html'.length)}`;
  return `/${path}`;
}

function textContent(node) {
  if (node.nodeName === '#text') return node.value ?? '';
  return (node.childNodes ?? []).map(textContent).join(' ');
}

function attribute(node, name) {
  return node.attrs?.find((attr) => attr.name === name)?.value;
}

function collectAnchors(node, output = []) {
  if (node.tagName === 'a' && attribute(node, 'href')) {
    output.push({
      href: attribute(node, 'href').trim(),
      text:
        textContent(node).replace(/\s+/g, ' ').trim() ||
        attribute(node, 'aria-label') ||
        attribute(node, 'title') ||
        '(no visible text)',
    });
  }
  for (const child of node.childNodes ?? []) collectAnchors(child, output);
  return output;
}

function classify(href, sourcePath) {
  if (href.startsWith('mailto:')) return { type: 'email', target: href };
  if (href.startsWith('tel:')) return { type: 'phone', target: href };

  if (href.startsWith('http://') || href.startsWith('https://')) {
    const url = new URL(href);
    if (url.origin === siteOrigin) {
      return { type: 'internal', target: `${url.pathname}${url.search}${url.hash}` };
    }
    return { type: 'external', target: href };
  }

  if (href.startsWith('#')) return { type: 'anchor', target: href };
  if (href.startsWith('/')) return { type: 'internal', target: href };

  const url = new URL(href, `${siteOrigin}${sourcePath}`);
  if (url.origin === siteOrigin) {
    return { type: 'internal', target: `${url.pathname}${url.search}${url.hash}` };
  }
  return { type: 'external', target: href };
}

function csvEscape(value) {
  return `"${String(value).replaceAll('"', '""')}"`;
}

function markdownTable(rows) {
  const header = '| Link | Type | Occurrences | Source pages |\n| --- | --- | ---: | --- |';
  const body = rows
    .map(
      (row) =>
        `| ${row.target.replaceAll('|', '\\|')} | ${row.type} | ${row.count} | ${row.pages
          .map((page) => `\`${page}\``)
          .join('<br>')} |`,
    )
    .join('\n');
  return `${header}\n${body}`;
}

const htmlFiles = walk(distDir).filter((file) => file.endsWith('.html'));
const occurrences = [];

for (const file of htmlFiles) {
  const sourcePath = pagePath(file);
  const html = readFileSync(file, 'utf8');
  const document = parse(html);
  for (const link of collectAnchors(document)) {
    if (!link.href || link.href.startsWith('javascript:')) continue;
    const classified = classify(link.href, sourcePath);
    occurrences.push({
      sourcePath,
      href: link.href,
      type: classified.type,
      target: classified.target,
      text: link.text,
    });
  }
}

const grouped = new Map();
for (const occurrence of occurrences) {
  const key = `${occurrence.type}\u0000${occurrence.target}`;
  if (!grouped.has(key)) {
    grouped.set(key, {
      type: occurrence.type,
      target: occurrence.target,
      count: 0,
      pages: new Set(),
    });
  }
  const row = grouped.get(key);
  row.count += 1;
  row.pages.add(occurrence.sourcePath);
}

const groups = [...grouped.values()]
  .map((row) => ({ ...row, pages: [...row.pages].sort() }))
  .sort((a, b) => a.type.localeCompare(b.type) || a.target.localeCompare(b.target));

const typeOrder = ['internal', 'external', 'email', 'phone', 'anchor'];
const counts = Object.fromEntries(
  typeOrder.map((type) => [type, groups.filter((group) => group.type === type).length]),
);

mkdirSync(docsDir, { recursive: true });

const csvRows = [
  ['source_page', 'href', 'type', 'target', 'link_text'],
  ...occurrences
    .sort(
      (a, b) =>
        a.sourcePath.localeCompare(b.sourcePath) ||
        a.type.localeCompare(b.type) ||
        a.target.localeCompare(b.target),
    )
    .map((row) => [row.sourcePath, row.href, row.type, row.target, row.text]),
];
writeFileSync(
  join(docsDir, 'project-link-inventory.csv'),
  `\uFEFF${csvRows.map((row) => row.map(csvEscape).join(',')).join('\r\n')}\r\n`,
);

const sections = typeOrder
  .filter((type) => counts[type] > 0)
  .map((type) => {
    const rows = groups.filter((group) => group.type === type);
    return `## ${type[0].toUpperCase()}${type.slice(1)} links\n\n${markdownTable(rows)}`;
  })
  .join('\n\n');

const markdown = `# Project link inventory

Generated from ${htmlFiles.length} rendered HTML pages.

- ${
  occurrences.length
} clickable link occurrences
- ${groups.length} unique link targets
- ${counts.internal ?? 0} unique internal targets
- ${counts.external ?? 0} unique external targets
- ${counts.email ?? 0} email links
- ${counts.anchor ?? 0} in-page anchors

For every occurrence, including display text and source page, see
\`docs/project-link-inventory.csv\`.

${sections}
`;

writeFileSync(join(docsDir, 'project-link-inventory.md'), markdown);

console.log(
  `[links] ${occurrences.length} occurrences, ${groups.length} unique targets ` +
    `(${counts.internal ?? 0} internal, ${counts.external ?? 0} external, ` +
    `${counts.email ?? 0} email, ${counts.anchor ?? 0} anchors).`,
);
