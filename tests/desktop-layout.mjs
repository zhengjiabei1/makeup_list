import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const source = readFileSync(join(root, 'prototype/index.html'), 'utf8');
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const testBlock = `
<pre id="testout" style="position:fixed;left:0;top:0;z-index:99999;background:#fff;color:#000;font:11px monospace;padding:8px;max-width:390px;white-space:pre-wrap"></pre>
<script>
setTimeout(async () => {
  const out = [];
  const ok = (name, condition, extra) => out.push((condition ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const rect = el => el.getBoundingClientRect();
  const phone = document.querySelector('.phone');
  const tabbar = document.querySelector('.tabbar');
  const calendar = document.querySelector('.calendar-card');
  const recent = document.querySelector('.recent-card');
  const hero = document.querySelector('.screen[data-screen="today"] .hero');
  const sheet = document.querySelector('#logSheet');
  const p = rect(phone), t = rect(tabbar);
  ok('wide desktop surface', p.width > 900, 'width=' + Math.round(p.width));
  ok('today stacks hero, calendar and recent in three rows', Math.abs(rect(hero).left - rect(calendar).left) < 4 && Math.abs(rect(calendar).left - rect(recent).left) < 4 && rect(hero).bottom <= rect(calendar).top + 1 && rect(calendar).bottom <= rect(recent).top + 1, 'hero=' + Math.round(rect(hero).top) + ' calendar=' + Math.round(rect(calendar).top) + ' recent=' + Math.round(rect(recent).top));
  ok('closed sheets are invisible', getComputedStyle(sheet).opacity === '0' && getComputedStyle(sheet).pointerEvents === 'none', getComputedStyle(sheet).opacity + ' / ' + getComputedStyle(sheet).pointerEvents);
  ok('tabbar is centered', Math.abs((t.left + t.width / 2) - (p.left + p.width / 2)) < 2, Math.round(t.left + t.width / 2) + ' vs ' + Math.round(p.left + p.width / 2));
  ok('desktop today has no overview card', !document.getElementById('desktopOverview'));
  ok('desktop recent shows three rows', document.querySelectorAll('#recentList .recent-item').length === 3, String(document.querySelectorAll('#recentList .recent-item').length));

  document.querySelector('[data-target="products"]').click();
  await wait(140);
  const columns = getComputedStyle(document.getElementById('productList')).gridTemplateColumns.split(' ').filter(Boolean);
  ok('product list uses two columns', columns.length === 2, columns.join(' | '));
  ok('no horizontal overflow', document.documentElement.scrollWidth <= window.innerWidth + 1, document.documentElement.scrollWidth + ' / ' + window.innerWidth);

  document.getElementById('testout').textContent = out.join('\\n');
  const passed = out.filter(item => item.startsWith('PASS')).length;
  document.title = 'TESTS ' + passed + '/' + out.length;
}, 800);
<\/script>`;

const dir = mkdtempSync(join(tmpdir(), 'one-look-desktop-'));
const file = join(dir, 'desktop-layout.html');
writeFileSync(file, source.replace('</body>', testBlock + '</body>'));

const profile = mkdtempSync(join(tmpdir(), 'chrome-desktop-'));
const result = spawnSync(chrome, [
  '--headless=new',
  '--user-data-dir=' + profile,
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=1440,1000',
  '--virtual-time-budget=5000',
  '--dump-dom',
  pathToFileURL(file).href + '?lang=zh&mode=light&tab=today&welcome=0&motion=0'
], { encoding: 'utf8' });

const dom = result.stdout || '';
const title = dom.match(/<title>(TESTS \d+\/\d+)<\/title>/);
const output = dom.match(/<pre id="testout"[^>]*>([\s\S]*?)<\/pre>/);

if (!title || !output) {
  console.error('Desktop test did not produce a result. Is Chrome installed?');
  if (result.stderr) console.error(result.stderr.trim());
  process.exit(1);
}

console.log(output[1]);
console.log(title[1]);

const [, passed, total] = title[1].match(/TESTS (\d+)\/(\d+)/);
if (passed !== total) process.exit(1);
