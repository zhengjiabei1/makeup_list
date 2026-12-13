import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
let passed = 0;
let total = 0;
const ok = (name, condition, extra) => {
  total += 1;
  if (condition) passed += 1;
  console.log((condition ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
};

for (const app of ['prototype', 'prototype-green']) {
  const html = readFileSync(join(root, app, 'index.html'), 'utf8');
  const meta = html.match(/<meta name="app-version" content="([^"]+)">/);
  const versionFile = JSON.parse(readFileSync(join(root, app, 'version.json'), 'utf8'));
  const sw = readFileSync(join(root, app, 'sw.js'), 'utf8');
  ok(`${app} has a version meta`, !!meta?.[1], meta?.[1] || 'missing');
  ok(`${app} version.json matches the HTML`, meta?.[1] === versionFile.version, `${meta?.[1]} / ${versionFile.version}`);
  ok(`${app} SW bypasses version.json caching`, sw.includes("url.pathname.endsWith('/version.json')") && sw.includes("cache: 'no-store'"));
}

console.log(`TESTS ${passed}/${total}`);
if (passed !== total) process.exit(1);
