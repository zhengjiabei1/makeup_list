import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const source = readFileSync(join(root, 'prototype/index.html'), 'utf8');
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const testBlock = `
<pre id="testout" style="position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#fff;color:#000;font:10px monospace;padding:8px;margin:0;white-space:pre-wrap"></pre>
<script>
setTimeout(async () => {
  const out = [];
  const ok = (name, condition, extra) => out.push((condition ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const welcome = document.querySelector('#welcome');

  // 1. First-run welcome opens.
  ok('welcome opens', !welcome.hidden && welcome.classList.contains('show'), welcome.className);

  // 2. The CTA turns the page and closes the welcome.
  document.querySelector('#welcomeCta').click();
  ok('page turn starts', document.querySelector('#welcomePage').classList.contains('turning'));
  await wait(1100);
  ok('welcome closes after page turn', welcome.hidden, welcome.className);
  ok('closed sheets stay inert after welcome', document.querySelector('#logSheet').inert === true, String(document.querySelector('#logSheet').inert));

  // 3. The replay option is gone; the cover top-right is Exit.
  document.querySelector('[data-target="me"]').click();
  await wait(120);
  ok('welcome replay option removed', !document.querySelector('#welcomeBtn'));
  await window.showWelcome(true);
  await wait(300);
  const exitBtn = document.querySelector('#welcomeExit');
  ok('cover top-right is Exit', !!exitBtn && exitBtn.textContent === '退出' && !document.querySelector('#welcomeSkip'));
  hideWelcome(true);
  await wait(60);
  ok('welcome closes cleanly after replay', welcome.hidden);

  // 4. Profile sheet: selectable avatar, editable name and signature.
  document.querySelector('#profileAvatarBtn').click();
  await wait(120);
  ok('profile sheet opens', document.querySelector('#profileSheet').classList.contains('open'));
  ok('profile fields prefilled', document.querySelector('#profileNameInput').value === '小页' && document.querySelector('#profileBioInput').value === 'one look, one page.');
  document.querySelector('#profileNameInput').value = '小页测试';
  document.querySelector('#profileBioInput').value = 'one look, one page.';
  document.querySelector('[data-avatar="avatar-camera"]').click();
  await wait(30);
  ok('avatar is selectable', document.querySelector('[data-avatar="avatar-camera"]').classList.contains('active'));
  ok('avatar upload is available', !!document.querySelector('#avatarUpload') && !!document.querySelector('#avatarInput'));
  document.querySelector('#saveProfile').click();
  await wait(150);
  ok('profile saved', document.querySelector('#profileName').textContent === '小页测试' && document.querySelector('#profileSub').textContent === 'one look, one page.' && document.querySelector('#profileAvatar').getAttribute('src').includes('avatar-camera'));

  // 5. Hero cat reacts.
  document.querySelector('[data-target="today"]').click();
  await wait(120);
  document.querySelector('#heroCat').click();
  ok('hero cat reacts', document.querySelector('#heroCat').classList.contains('wiggle') && document.querySelectorAll('#heroCat .hero-cat-float').length === 1);

  // 6. Ripple appears on press.
  const add = document.querySelector('#newProduct');
  add.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: 100, clientY: 100, pointerId: 1 }));
  ok('press ripple appears', document.querySelectorAll('#newProduct .ripple').length === 1);

  // 7. Drag the sheet grab down to close.
  document.querySelector('#heroLog').click();
  await wait(380);
  ok('open sheet makes the background inert', document.querySelector('.screens').inert === true && document.querySelector('#logSheet').inert === false, String(document.querySelector('.screens').inert));
  const grab = document.querySelector('#logSheet .sheet-grab');
  grab.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientY: 300, pointerId: 2 }));
  grab.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientY: 430, pointerId: 2 }));
  grab.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, clientY: 430, pointerId: 2 }));
  await wait(100);
  ok('drag closes sheet', !document.querySelector('#logSheet').classList.contains('open'));
  ok('closing sheet restores the background', document.querySelector('.screens').inert === false, String(document.querySelector('.screens').inert));

  // 8. Tab glide and stats entrance.
  document.querySelector('[data-target="stats"]').click();
  await wait(900);
  const glide = document.querySelector('#tabGlide');
  ok('tab glide moves', !!glide.style.transform && glide.style.width !== '', glide.style.transform + ' / ' + glide.style.width);
  const bar = document.querySelector('#bars .bar');
  ok('stats bars animate to final height', !!bar && parseFloat(bar.style.height) > 0, bar?.style.height);
  ok('stats content reveals', document.querySelector('.stat-hero').classList.contains('is-in'));

  document.getElementById('testout').textContent = out.join('\\n');
  const passed = out.filter(item => item.startsWith('PASS')).length;
  document.title = 'TESTS ' + passed + '/' + out.length;
}, 700);
<\/script>`;

const dir = mkdtempSync(join(tmpdir(), 'one-look-motion-'));
const file = join(dir, 'prototype-motion.html');
writeFileSync(file, source.replace('</body>', testBlock + '</body>'));

const result = spawnSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=12000',
  '--dump-dom',
  pathToFileURL(file).href + '?lang=zh&mode=light&welcome=1&motion=1'
], { encoding: 'utf8' });

const dom = result.stdout || '';
const title = dom.match(/<title>(TESTS \d+\/\d+)<\/title>/);
const output = dom.match(/<pre id="testout"[^>]*>([\s\S]*?)<\/pre>/);

if (!title || !output) {
  console.error('Motion test did not produce a result. Is Chrome installed?');
  if (result.stderr) console.error(result.stderr.trim());
  process.exit(1);
}

console.log(output[1]);
console.log(title[1]);

const [, passed, total] = title[1].match(/TESTS (\d+)\/(\d+)/);
if (passed !== total) process.exit(1);
