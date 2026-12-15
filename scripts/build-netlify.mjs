import { cpSync, copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

// Landing page + the two self-contained editions.
copyFileSync(join(root, 'index.html'), join(dist, 'index.html'));
cpSync(join(root, 'prototype'), join(dist, 'prototype'), { recursive: true });
cpSync(join(root, 'prototype-green'), join(dist, 'prototype-green'), { recursive: true });

writeFileSync(join(dist, '_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin

/prototype/index.html
  Cache-Control: no-cache
/prototype-green/index.html
  Cache-Control: no-cache
/prototype/version.json
  Cache-Control: no-store, max-age=0
/prototype-green/version.json
  Cache-Control: no-store, max-age=0
/prototype/sw.js
  Cache-Control: no-cache
/prototype-green/sw.js
  Cache-Control: no-cache
`);

console.log('Built', dist);
