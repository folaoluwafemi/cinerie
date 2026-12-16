// Copies the landing page's posters and backdrops from TMDB to an R2 bucket.
//   node scripts/upload-landing-assets.mjs <bucket> [--dry-run]
// Needs `wrangler login`. TMDB's terms allow cached copies for 6 months at most, so re-run before then.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [bucket, flag] = process.argv.slice(2);
if (!bucket || (flag && flag !== '--dry-run')) {
  console.error('Usage: node scripts/upload-landing-assets.mjs <bucket> [--dry-run]');
  process.exit(1);
}

const source = readFileSync(new URL('../landing/posters.js', import.meta.url), 'utf8');
const { TMDB, P, BACKDROPS } = new Function(`${source}; return { TMDB, P, BACKDROPS };`)();

// Every size main.js asks for.
const paths = [
  ...Object.values(P).flatMap(([, id]) => ['w185', 'w342', 'w500'].map((size) => `${size}/${id}.jpg`)),
  ...Object.values(BACKDROPS).map((id) => `w1280/${id}.jpg`),
];

if (flag === '--dry-run') {
  console.log(paths.map((p) => `${bucket}/posters/${p}`).join('\n'));
  console.log(`${paths.length} files`);
  process.exit(0);
}

const dir = mkdtempSync(join(tmpdir(), 'cinerie-assets-'));
const file = join(dir, 'image.jpg');
try {
  for (const [i, path] of paths.entries()) {
    const res = await fetch(TMDB + path);
    if (!res.ok) throw new Error(`${res.status} fetching ${path}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    execFileSync('wrangler', [
      'r2', 'object', 'put', `${bucket}/posters/${path}`,
      '--file', file,
      '--content-type', 'image/jpeg',
      '--cache-control', 'public, max-age=2592000',
      '--remote',
    ], { stdio: ['ignore', 'ignore', 'inherit'] });
    console.log(`${i + 1}/${paths.length} ${path}`);
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
