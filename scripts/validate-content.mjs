import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { load } from 'js-yaml';

const root = process.cwd();
const articlesDir = join(root, 'src', 'content', 'articles');
const today = new Date();
today.setHours(0, 0, 0, 0);
const todayKey = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, '0'),
  String(today.getDate()).padStart(2, '0'),
].join('-');
const strict = process.argv.includes('--strict');
const warnings = [];
const notices = [];
const reviewSoon = new Date(today);
reviewSoon.setDate(reviewSoon.getDate() + 30);
let articleCount = 0;
let verifiedCount = 0;
let sourceBackedCount = 0;
let reviewQueueCount = 0;

function warn(file, message) {
  warnings.push(`${relative(root, file)}: ${message}`);
}

for (const name of readdirSync(articlesDir).filter((entry) => entry.endsWith('.md'))) {
  const file = join(articlesDir, name);
  const text = readFileSync(file, 'utf8');
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);

  if (!match) {
    warn(file, 'missing YAML frontmatter');
    continue;
  }

  let data;
  try {
    data = load(match[1]);
  } catch (error) {
    warn(file, `invalid YAML frontmatter: ${error.message}`);
    continue;
  }

  articleCount += 1;

  if (!['verified', 'updated', 'needs-review'].includes(data.verificationStatus)) {
    warn(file, 'verificationStatus must be verified, updated or needs-review');
  }

  if (data.verificationStatus === 'verified') verifiedCount += 1;
  if (data.verificationStatus === 'needs-review') reviewQueueCount += 1;

  if (Array.isArray(data.sources) && data.sources.length > 0) {
    sourceBackedCount += 1;
    for (const source of data.sources) {
      const checkedAt = source?.checkedAt ? new Date(source.checkedAt) : null;
      if (!checkedAt || Number.isNaN(checkedAt.valueOf())) {
        warn(file, `source "${source?.label || 'untitled'}" has an invalid checkedAt date`);
      } else if (
        [
          checkedAt.getFullYear(),
          String(checkedAt.getMonth() + 1).padStart(2, '0'),
          String(checkedAt.getDate()).padStart(2, '0'),
        ].join('-') > todayKey
      ) {
        warn(file, `source "${source.label}" has a future checkedAt date`);
      }
    }
  }

  if (data.verificationStatus === 'verified') {
    if (!data.lastVerified) {
      warn(file, 'verified article is missing lastVerified');
    }
    if (!Array.isArray(data.sources) || data.sources.length === 0) {
      warn(file, 'verified article has no sources');
    }
  }

  if (data.category === 'attractions') {
    if (!Array.isArray(data.gettingThere) || data.gettingThere.length === 0) {
      warn(file, 'attraction is missing gettingThere guidance');
    }
    if (!data.visitDuration) {
      warn(file, 'attraction is missing visitDuration');
    }
  }

  if (data.reviewDue) {
    const due = new Date(data.reviewDue);
    if (!Number.isNaN(due.valueOf()) && due < today) {
      warn(file, `reviewDue ${data.reviewDue.toISOString().slice(0, 10)} has passed`);
    } else if (!Number.isNaN(due.valueOf()) && due <= reviewSoon) {
      notices.push(
        `${relative(root, file)}: reviewDue ${due.toISOString().slice(0, 10)} is within 30 days`,
      );
    }
  }
}

console.log(
  `[content] Coverage: ${verifiedCount}/${articleCount} verified, ` +
    `${sourceBackedCount} source-backed, ${reviewQueueCount} awaiting review.`,
);

if (notices.length > 0) {
  console.log(`[content] ${notices.length} upcoming review(s):`);
  for (const message of notices) console.log(`[content]   - ${message}`);
}

if (warnings.length > 0) {
  console.warn(`[content] ${warnings.length} verification warning(s):`);
  for (const message of warnings) console.warn(`[content]   - ${message}`);
  if (strict) process.exitCode = 1;
} else {
  console.log('[content] Verification checks passed.');
}
