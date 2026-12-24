// Copies public/ to dist/, then fills in the site address and the offline file list.
// Vercel runs this on every deploy. Locally: node build.mjs
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;           // Vercel sets this for you
const site = process.env.SITE_URL || (host ? `https://${host}` : 'http://localhost:3000');
writeFileSync('dist/index.html', readFileSync('dist/index.html', 'utf8').replaceAll('__SITE__', site));

const files = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter(f => f.isFile() && !['sw.js', 'og.png'].includes(f.name))
  .map(f => `${f.parentPath}/${f.name}`.replaceAll('\\', '/').replace(/^dist\//, '')).sort();
const hash = createHash('sha256'); files.forEach(f => hash.update(readFileSync(`dist/${f}`)));
const list = ['./', ...files.filter(f => f !== 'index.html')];
writeFileSync('dist/sw.js', readFileSync('dist/sw.js', 'utf8').replace('__VERSION__', hash.digest('hex').slice(0, 10)).replace('__FILES__', JSON.stringify(list)));
console.log(`Built ${files.length} files for ${site}`);
