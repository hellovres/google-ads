import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { load } from 'js-yaml';

const root = process.cwd();
const articlesDir = join(root, 'src', 'content', 'articles');
const today = new Date();
today.setHours(0, 0, 0, 0);
const strict = process.argv.includes('--strict');
const warnings = [];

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

  if (!['verified', 'updated', 'needs-review'].includes(data.verificationStatus)) {
    warn(file, 'verificationStatus must be verified, updated or needs-review');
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

  if (data.reviewDue && data.verificationStatus !== 'needs-review') {
    const due = new Date(data.reviewDue);
    if (!Number.isNaN(due.valueOf()) && due < today) {
      warn(file, `reviewDue ${data.reviewDue.toISOString().slice(0, 10)} has passed`);
    }
  }
}

if (warnings.length > 0) {
  console.warn(`[content] ${warnings.length} verification warning(s):`);
  for (const message of warnings) console.warn(`[content]   - ${message}`);
  if (strict) process.exitCode = 1;
} else {
  console.log('[content] Verification checks passed.');
}