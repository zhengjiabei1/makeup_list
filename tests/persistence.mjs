import { runPageTest } from './run-page-test.mjs';

const testBlock = `
<pre id="testout" style="position:fixed;left:0;top:0;z-index:99999;background:#fff;color:#000;font:11px monospace;padding:8px;max-width:390px;white-space:pre-wrap"></pre>
<script>
(async () => {
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const stage = sessionStorage.getItem('persistence-test') || '0';
  if (stage === '0') {
    sessionStorage.setItem('persistence-test', '1');
    [PRODUCTS_KEY, WEARS_KEY, PROGRESS_KEY].forEach(k => localStorage.removeItem(k));
    await wait(700);
    openProductSheet();
    await wait(80);
    document.getElementById('pBrandInput').value = 'PERSIST-TEST';
    document.getElementById('pTypeInput').value = '粉底液';
    document.getElementById('saveProduct').click();
    await wait(260);
    const added = PRODUCTS.find(p => p.brand === 'PERSIST-TEST');
    openLog([added.id]);
    await wait(80);
    document.getElementById('logNoteInput').value = 'PERSIST-WEAR';
    document.getElementById('saveLog').click();
    await wait(260);
    location.reload();
    return;
  }
  await wait(800);
  const out = JSON.parse(sessionStorage.getItem('persistence-out') || '[]');
  const ok = (name, condition, extra) => out.push((condition ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
  const todayISO = () => { const d = new Date(); const p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); };
  if (stage === '1') {
    const saved = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]');
    const savedWears = JSON.parse(localStorage.getItem(WEARS_KEY) || '[]');
    const product = PRODUCTS.find(p => p.brand === 'PERSIST-TEST');
    ok('added product survives reload', !!product && product.cat === '其他', product ? product.name : 'missing');
    ok('saved products include the new item', saved.some(p => p.brand === 'PERSIST-TEST'), 'saved=' + saved.length);
    ok('product list renders the saved item', document.getElementById('productList').textContent.includes('PERSIST-TEST'));
    ok('added look survives reload', state.wears.some(w => w.note === 'PERSIST-WEAR'), 'wears=' + state.wears.length);
    ok('saved looks include the new note', savedWears.some(w => w.note === 'PERSIST-WEAR'), 'savedWears=' + savedWears.length);
    const savedProgress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
    ok('saved progress keeps first logged look', state.yearCount === 1 && state.monthCount === 1 && state.months[new Date().getMonth()] === 1 && savedProgress.cleared === true, 'year=' + state.yearCount + ' month=' + state.monthCount + ' months=' + state.months.join(','));
    ok('mobile layout has no horizontal overflow', document.documentElement.scrollWidth <= window.innerWidth + 1, document.documentElement.scrollWidth + ' / ' + window.innerWidth);
    ok('reload leaves the page at the origin', window.scrollX === 0 && window.scrollY === 0, window.scrollX + ' / ' + window.scrollY);
    sessionStorage.setItem('persistence-out', JSON.stringify(out));
    document.querySelector('[data-target="me"]').click();
    await wait(140);
    document.getElementById('openDataSheet').click();
    await wait(80);
    document.querySelector('#dataSheet input[name="dataScope"][value="wears"]').checked = true;
    document.getElementById('confirmClearData').click();
    await wait(240);
    sessionStorage.setItem('persistence-test', '2');
    location.reload();
    return;
  }
  const clearedWears = JSON.parse(localStorage.getItem(WEARS_KEY) || 'null');
  const clearedProducts = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]');
  const clearedProgress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
  const clearedProduct = PRODUCTS.find(p => p.brand === 'PERSIST-TEST');
  ok('cleared history survives reload', Array.isArray(clearedWears) && clearedWears.length === 0 && state.wears.length === 0, 'stored=' + (Array.isArray(clearedWears) ? clearedWears.length : 'null') + ' state=' + state.wears.length);
  ok('cleared history resets product usage', !!clearedProduct && clearedProduct.uses === 0 && clearedProduct.total === 0, clearedProduct ? clearedProduct.uses + '/' + clearedProduct.total : 'missing');
  ok('cleared history keeps the product list', clearedProducts.some(p => p.brand === 'PERSIST-TEST'), 'saved=' + clearedProducts.length);
  ok('cleared progress is stored', clearedProgress.cleared === true && clearedProgress.monthCount === 0 && clearedProgress.yearCount === 0 && Array.isArray(clearedProgress.months) && clearedProgress.months.every(v => v === 0) && clearedProgress.todayISO === todayISO(), JSON.stringify(clearedProgress));
  state.statsYear = new Date().getFullYear();
  renderStats();
  ok('cleared stats show zero for this year', document.getElementById('statYear').textContent === '0' && document.getElementById('statPeak').textContent.includes('还没有记录') && [...document.querySelectorAll('#bars .bar')].every(b => b.dataset.h === '3'), document.getElementById('statYear').textContent + ' / ' + document.getElementById('statPeak').textContent);
  state.statsYear = 'all';
  renderStats();
  ok('cleared stats show zero for all time', document.getElementById('statYear').textContent === '0' && document.getElementById('statPeak').textContent.includes('还没有记录') && [...document.querySelectorAll('#bars .bar')].every(b => b.dataset.h === '3'), document.getElementById('statYear').textContent + ' / ' + document.getElementById('statPeak').textContent);
  document.getElementById('testout').textContent = out.join('\\n');
  const passed = out.filter(item => item.startsWith('PASS')).length;
  document.title = 'TESTS ' + passed + '/' + out.length;
})();
<\/script>`;

runPageTest({
  fileName: 'persistence',
  testBlock,
  query: 'lang=zh&mode=light&tab=products&welcome=0&motion=0',
  windowSize: '390,844',
  budget: 12000
});
