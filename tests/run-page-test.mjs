import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

export function runPageTest({ fileName, testBlock, query, windowSize = '', budget = 6000 }) {
  const source = readFileSync(join(root, 'prototype/index.html'), 'utf8');
  const dir = mkdtempSync(join(tmpdir(), `one-look-${fileName}-`));
  const file = join(dir, fileName + '.html');
  writeFileSync(file, source.replace('</body>', testBlock + '</body>'));

  let dom = '';
  let stderr = '';
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const profile = mkdtempSync(join(tmpdir(), `chrome-${fileName}-${attempt}-`));
    const args = [
      '--headless=new',
      '--user-data-dir=' + profile,
      '--disable-gpu',
      '--allow-file-access-from-files'
    ];
    if (windowSize) args.push('--window-size=' + windowSize);
    args.push(
      '--virtual-time-budget=' + budget,
      '--dump-dom',
      pathToFileURL(file).href + '?' + query
    );
    const result = spawnSync(chrome, args, { encoding: 'utf8' });
    dom = result.stdout || '';
    stderr = result.stderr || '';
    if (/<title>TESTS \d+\/\d+<\/title>/.test(dom)) break;
  }

  const title = dom.match(/<title>(TESTS \d+\/\d+)<\/title>/);
  const output = dom.match(/<pre id="testout"[^>]*>([\s\S]*?)<\/pre>/);
  if (!title || !output) {
    console.error(`${fileName}: test did not produce a result.`);
    if (stderr) console.error(stderr.trim());
    process.exit(1);
  }

  console.log(output[1]);
  console.log(title[1]);
  const [, passed, total] = title[1].match(/TESTS (\d+)\/(\d+)/);
  if (passed !== total) process.exit(1);
}
