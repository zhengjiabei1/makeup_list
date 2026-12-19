import { runPageTest } from './run-page-test.mjs';
import { DEMO_PRODUCTS, DEMO_WEARS, DEMO_MONTHS, DEMO_STATS_YEARS } from './fixture-data.mjs';

const testBlock = `
<pre id="testout" style="position:fixed;left:0;top:0;z-index:99999;background:#fff;color:#000;font:11px monospace;padding:8px;max-width:390px;white-space:pre-wrap"></pre>
<script>
setTimeout(async () => {
  const out = [];
  const ok = (name, condition, extra) => out.push((condition ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  // 0. Fresh app starts in the cleared-data state.
  ok('fresh app starts empty', PRODUCTS.length === 0 && state.wears.length === 0 && state.yearCount === 0 && state.monthCount === 0 && state.months.every(v => v === 0) && Object.values(STATS_YEARS).every(y => y.count === 0 && y.months.every(v => v === 0)), 'products=' + PRODUCTS.length + ' wears=' + state.wears.length + ' year=' + state.yearCount);
  ok('fresh empty pages render empty states', document.getElementById('recentList').textContent.includes('还没有记录') && document.getElementById('productList').textContent.includes('没有找到产品') && document.getElementById('statYear').textContent === '0' && !!document.querySelector('#rankList .empty-note') && !!document.querySelector('#legend .empty-note'), 'ok');
  PRODUCTS.push(...${JSON.stringify(DEMO_PRODUCTS)});
  state.wears.push(...${JSON.stringify(DEMO_WEARS)});
  state.yearCount = 70;
  state.historyCleared = false;
  state.months = ${JSON.stringify(DEMO_MONTHS)}.slice();
  Object.entries(${JSON.stringify(DEMO_STATS_YEARS)}).forEach(([y, data]) => { STATS_YEARS[y] = { count: data.count, months: data.months.slice() }; });
  renderToday();
  renderCalendar();
  renderRecent();
  renderFilters();
  renderCategoryPanel();
  renderProducts();
  renderStats();


  // 1. All selected products are visible, including two products in the same category.
  openLogForEdit(0);
  await wait(80);
  const chips = document.querySelectorAll('#logSelected .selected-chip').length;
  const visibleSelects = [...document.querySelectorAll('#sheetGroups [data-log-cat]')].filter(select => select.value).length;
  ok('same-category products visible as chips', chips === 3, 'chips=' + chips);
  ok('hidden same-category product is surfaced', chips > visibleSelects, 'chips=' + chips + ' selects=' + visibleSelects);
  closeSheets();
  await wait(30);

  // 2. Editing an older record must not move a newer product last-used date backwards.
  const beforeLast = byId('bm').last;
  openLogForEdit(3);
  await wait(80);
  const baseSelect = [...document.querySelectorAll('#sheetGroups [data-log-cat]')].find(select => select.dataset.logCat === '粉底');
  baseSelect.value = 'bm';
  baseSelect.dispatchEvent(new Event('change', { bubbles: true }));
  await wait(20);
  document.getElementById('saveLog').click();
  await wait(150);
  ok('last-used date only moves forward', byId('bm').last === beforeLast, beforeLast + ' -> ' + byId('bm').last);
  ok('conceal to makeup updates stats counts', state.yearCount === 71 && state.monthCount === 0 && state.months[10] === 19, state.yearCount + ' / ' + state.monthCount + ' / ' + state.months[10]);

  // 2b. Removing the latest use of a product recalculates its last-used date.
  openLogForEdit(1);
  await wait(80);
  const faceSelect = [...document.querySelectorAll('#sheetGroups [data-log-cat]')].find(select => select.dataset.logCat === '粉底');
  faceSelect.value = '';
  faceSelect.dispatchEvent(new Event('change', { bubbles: true }));
  await wait(20);
  document.getElementById('saveLog').click();
  await wait(150);
  ok('removing a product recalculates last used', byId('maogp').last === '11.21' && byId('shu678').last === '11.17', byId('maogp').last + ' / ' + byId('shu678').last);

  // 3. Deleting a product removes its id from wear records and keeps a visible snapshot.
  openDetail('clinique');
  await wait(50);
  document.getElementById('detailDelete').click();
  await wait(50);
  document.getElementById('confirmDeleteProduct').click();
  await wait(150);
  const wear = state.wears[0];
  ok('deleted product id removed from wear', !wear.ids.includes('clinique'), wear.ids.join(','));
  ok('deleted product snapshot kept', (wear.deletedProducts || []).some(item => item.id === 'clinique'));
  renderWear(wear.iso);
  await wait(50);
  const liveRows = document.querySelectorAll('#wearBody .wear-product:not(.is-deleted)').length;
  const deletedRows = document.querySelectorAll('#wearBody .wear-product.is-deleted').length;
  const meta = document.querySelector('#wearBody .wear-card-meta')?.textContent || '';
  ok('wear count matches rendered rows', liveRows === 2 && deletedRows === 1 && meta.includes('3 件产品'), 'live=' + liveRows + ' deleted=' + deletedRows + ' meta=' + meta);
  ok('re-log excludes deleted product', !document.getElementById('wearAgain').dataset.ids.split(',').includes('clinique'), document.getElementById('wearAgain').dataset.ids);

  // 4. All-years stats and product-count category mix.
  document.querySelector('[data-target="stats"]').click();
  await wait(50);
  const yearSelect = document.getElementById('statsYear');
  yearSelect.value = 'all';
  yearSelect.dispatchEvent(new Event('change', { bubbles: true }));
  await wait(40);
  ok('all-years count', document.getElementById('statYear').textContent === '256', document.getElementById('statYear').textContent);
  const legend = document.getElementById('legend').textContent;
  ok('category legend uses product counts and percentages', legend.includes('粉底 6') && legend.includes('%'), legend.replace(/\\s+/g, ' '));
  ok('category insight uses owned products', document.getElementById('insight').textContent.includes('占拥有产品'));
  ok('four sections, no report numbers or rules', document.querySelectorAll('.stats-section-no, .stats-rule').length === 0 && document.querySelectorAll('.stats-section-head').length === 4);

  // 5. All records, the calendar hint, notes, and the optional product fields.
  document.querySelector('[data-target="today"]').click();
  await wait(80);
  document.getElementById('recentAll').click();
  await wait(80);
  ok('all records lists every look', document.querySelectorAll('#historyBody .history-item').length === state.wears.length, 'items=' + document.querySelectorAll('#historyBody .history-item').length + ' wears=' + state.wears.length);
  closeSheets();
  await wait(30);
  ok('calendar hint has no instruction', !(document.getElementById('calendarHint').textContent || '').includes('点有记录'));
  openLogForEdit(0);
  await wait(80);
  document.getElementById('logNoteInput').value = '测试备注';
  document.getElementById('saveLog').click();
  await wait(160);
  ok('record note editable', state.wears[0].note === '测试备注', state.wears[0].note);
  openEditProduct('caitang');
  await wait(80);
  ok('product type and model are prefilled', document.getElementById('pTypeInput').value === '粉底液' && document.getElementById('pModelInput').value === '小圆管持妆', document.getElementById('pTypeInput').value + ' / ' + document.getElementById('pModelInput').value);
  document.getElementById('pModelInput').value = '小圆管持妆 TEST';
  document.getElementById('saveProduct').click();
  await wait(220);
  ok('product fields editable', byId('caitang').model === '小圆管持妆 TEST', byId('caitang').name);
  const statusFont = getComputedStyle(document.getElementById('pStatusInput')).fontFamily;
  const uiFont = getComputedStyle(document.body).fontFamily;
  ok('form select uses the app font', statusFont === uiFont, statusFont);

  const formIds = ['pBrandInput', 'pTypeInput', 'pModelInput', 'pShadeInput', 'pStatusInput', 'pPriceInput', 'pUsesInput', 'pTotalInput'];
  const formStyles = formIds.map(id => getComputedStyle(document.getElementById(id)));
  const families = [...new Set(formStyles.map(cs => cs.fontFamily))];
  const sizes = [...new Set(formStyles.map(cs => cs.fontSize))];
  ok('product form uses one font', families.length === 1 && families[0] === uiFont, families.join(' / '));
  ok('product form uses one size', sizes.length === 1 && sizes[0] === '16px', sizes.join(' / '));
  ok('status select has its chevron', !!document.querySelector('#productSheet .select-chev'));
  const statusDisplay = document.getElementById('pStatusDisplay');
  ok('status display uses the app font', getComputedStyle(statusDisplay).fontFamily === uiFont, getComputedStyle(statusDisplay).fontFamily);
  ok('status display mirrors the select', statusDisplay.textContent === document.getElementById('pStatusInput').options[document.getElementById('pStatusInput').selectedIndex].textContent, statusDisplay.textContent);
  ok('PWA update banner is present', !!document.getElementById('updateBanner') && document.getElementById('updateBanner').hidden && !!document.getElementById('updateNow'));
  ok('product category field removed', !document.getElementById('pCatInput') && !document.getElementById('pCatLabel'));
  ok('optional product hint removed', !document.getElementById('pOptionalHint'));
  ok('note label has no optional copy', !document.getElementById('logNoteLabel').textContent.includes('可选'));
  const placeholderSize = getComputedStyle(document.getElementById('pBrandInput'), '::placeholder').fontSize;
  ok('form placeholders are small', placeholderSize === '13px', placeholderSize);

  openProductSheet();
  await wait(60);
  const emptyDate = document.getElementById('pOpenedInput');
  const datesEmpty = emptyDate.classList.contains('is-empty') && document.getElementById('pExpiresInput').classList.contains('is-empty');
  emptyDate.value = '2026-12-01';
  emptyDate.dispatchEvent(new Event('input', { bubbles: true }));
  ok('date placeholder syncs with value', datesEmpty && !emptyDate.classList.contains('is-empty'), 'empty=' + datesEmpty + ' filled=' + !emptyDate.classList.contains('is-empty'));
  const dateDisplay = document.getElementById('pOpenedInputDisplay');
  ok('date display uses the app font', getComputedStyle(dateDisplay).fontFamily === uiFont, getComputedStyle(dateDisplay).fontFamily);
  ok('date display follows the value', dateDisplay.textContent === '2026.12.01', dateDisplay.textContent);
  closeSheets();

  openProductSheet();
  await wait(60);
  document.getElementById('pBrandInput').value = 'TEST';
  document.getElementById('pTypeInput').value = '粉底液';
  document.getElementById('pUsesInput').value = '999';
  document.getElementById('pTotalInput').value = '999';
  document.getElementById('saveProduct').click();
  await wait(220);
  const added = PRODUCTS.find(p => p.brand === 'TEST');
  ok('new product saves in the default category', !!added && added.cat === '其他', added ? added.cat : 'missing');
  ok('new product updates the stats ranking', document.getElementById('rankList').textContent.includes('TEST') && document.querySelector('#rankList .rank:first-child .rank-num')?.textContent === '999', document.querySelector('#rankList .rank:first-child .rank-num')?.textContent);
  const otherCount = PRODUCTS.filter(p => p.cat === '其他').length;
  ok('new product updates category stats', document.getElementById('legend').textContent.includes('其他 ' + otherCount), document.getElementById('legend').textContent.replace(/\s+/g, ' '));
  const pageRoot = document.scrollingElement;
  ok('saving a product does not scroll the page', (pageRoot.scrollTop || 0) === 0 && (pageRoot.scrollLeft || 0) === 0, (pageRoot.scrollTop || 0) + ' / ' + (pageRoot.scrollLeft || 0));
  ok('saving a product does not widen the page', document.documentElement.scrollWidth <= window.innerWidth + 1, document.documentElement.scrollWidth + ' / ' + window.innerWidth);

  openLog([added.id]);
  await wait(80);
  document.getElementById('saveLog').click();
  await wait(180);
  ok('saving a look updates the stats page', state.yearCount === 72 && state.monthCount === 1 && document.getElementById('statYear').textContent === '257' && document.querySelector('#rankList .rank:first-child .rank-num')?.textContent === '1000', state.yearCount + ' / ' + state.monthCount + ' / ' + document.getElementById('statYear').textContent + ' / ' + document.querySelector('#rankList .rank:first-child .rank-num')?.textContent);
  const testNow = new Date();
  const testPad = n => String(n).padStart(2, '0');
  const expectedTodayISO = testNow.getFullYear() + '-' + testPad(testNow.getMonth() + 1) + '-' + testPad(testNow.getDate());
  const expectedHeroDate = testNow.getFullYear() + '.' + testPad(testNow.getMonth() + 1) + '.' + testPad(testNow.getDate());
  ok('new record uses today', state.wears[0].iso === expectedTodayISO, state.wears[0].iso + ' vs ' + expectedTodayISO);
  ok('hero date uses today', document.getElementById('heroDate').textContent === expectedHeroDate, document.getElementById('heroDate').textContent);
  const emptyBefore = PRODUCTS.filter(p => p.status === 'empty').length;
  openDetail(added.id);
  await wait(60);
  ok('stats empty count comes from products', document.getElementById('statEmptyCount').textContent === String(emptyBefore), document.getElementById('statEmptyCount').textContent + ' vs ' + emptyBefore);
  document.getElementById('detailEmpty').click();
  await wait(140);
  ok('marking a product empty updates the stats page', byId(added.id).status === 'empty' && document.getElementById('statEmptyCount').textContent === String(emptyBefore + 1), document.getElementById('statEmptyCount').textContent + ' vs ' + (emptyBefore + 1));

  // 5b. Data lives under Me: export backup, clear products, then clear records.
  document.querySelector('[data-target="me"]').click();
  await wait(140);
  ok('history sheet no longer has clear controls', !document.getElementById('clearHistory') && !document.getElementById('clearHistorySheet'));
  ok('me has export backup and clear data entries', !!document.getElementById('exportBackupBtn') && !!document.getElementById('openDataSheet'));
  const origCreate = URL.createObjectURL;
  const origRevoke = URL.revokeObjectURL;
  const origAnchorClick = HTMLAnchorElement.prototype.click;
  let backupBlob = null, downloadName = '', anchorClicked = false;
  URL.createObjectURL = blob => { backupBlob = blob; return origCreate.call(URL, blob); };
  URL.revokeObjectURL = () => {};
  HTMLAnchorElement.prototype.click = function () { anchorClicked = true; downloadName = this.download; };
  document.getElementById('exportBackupBtn').click();
  await wait(80);
  let backup = null;
  try { backup = JSON.parse(await backupBlob.text()); } catch (e) {}
  URL.createObjectURL = origCreate;
  URL.revokeObjectURL = origRevoke;
  HTMLAnchorElement.prototype.click = origAnchorClick;
  ok('export backup downloads JSON with all data', anchorClicked && downloadName.startsWith('one-look-one-page-backup-') && downloadName.endsWith('.json') && !!backup && backup.appId === 'one-look-one-page' && backup.data.products.length === PRODUCTS.length && backup.data.wears.length === state.wears.length && backup.data.progress.yearCount === state.yearCount && backup.data.profile.name === state.profile.name, downloadName + ' / ' + (backup ? backup.appId : 'null'));
  ok('export backup shows confirmation toast', document.getElementById('toast').textContent === '备份已导出', document.getElementById('toast').textContent);

  document.getElementById('openDataSheet').click();
  await wait(80);
  const scopes = [...document.querySelectorAll('#dataSheet input[name="dataScope"]')].map(input => input.value).join(',');
  ok('data sheet offers records, products and all scopes', scopes === 'wears,products,all' && document.getElementById('dataSheet').classList.contains('open'), scopes);
  const savedProductsBeforeClear = PRODUCTS.slice();
  const wearsBeforeClear = state.wears.length;
  document.querySelector('#dataSheet input[name="dataScope"][value="products"]').checked = true;
  document.getElementById('confirmClearData').click();
  await wait(180);
  ok('clear products empties the product library but keeps wears', PRODUCTS.length === 0 && state.wears.length === wearsBeforeClear && localStorage.getItem(PRODUCTS_KEY) === '[]', 'products=' + PRODUCTS.length + ' wears=' + state.wears.length);
  ok('clear products keeps product names in past looks', state.wears.some(w => (w.deletedProducts || []).some(d => d.name.includes('TEST'))) && state.wears.every(w => (w.ids || []).length === 0), String(state.wears[0]?.deletedProducts?.length));
  PRODUCTS.push(...savedProductsBeforeClear);
  persistProducts();
  renderFilters();
  renderProducts();
  renderStats();

  document.querySelector('[data-target="me"]').click();
  await wait(140);
  document.getElementById('openDataSheet').click();
  await wait(80);
  ok('clear sheet keeps records selected by default', document.querySelector('#dataSheet input[name="dataScope"][value="wears"]').checked);
  document.getElementById('confirmClearData').click();
  await wait(180);
  ok('clear records empties every record and product count', state.wears.length === 0 && PRODUCTS.every(p => p.uses === 0 && p.total === 0), 'wears=' + state.wears.length);
  ok('clear records resets every year count', state.yearCount === 0 && state.monthCount === 0 && state.months.every(v => v === 0) && Object.values(STATS_YEARS).every(y => y.count === 0), state.yearCount + ' / ' + state.monthCount + ' / ' + state.months.join(','));
  const emptyWears = localStorage.getItem(WEARS_KEY);
  ok('clear records persists empty records', emptyWears === '[]', String(emptyWears));
  ok('clear records keeps product stats in sync', document.getElementById('statEmptyCount').textContent === String(emptyBefore + 1) && document.querySelector('#rankList .rank:first-child .rank-num')?.textContent === '0', document.getElementById('statEmptyCount').textContent + ' / ' + document.querySelector('#rankList .rank:first-child .rank-num')?.textContent);

  // 6. User-controlled names render as text, not HTML.
  const xssName = '<img src=x onerror="window.__xss=1">';
  const xssCat = '"><img src=x onerror="window.__xss2=1">';
  PRODUCTS.push({ id:'xss-test', name:xssName, brand:xssName, type:'粉底液', model:'', shade:'', cat:xssCat, uses:9999, total:9999, last:'', price:1, status:'active', aliases:[] });
  state.customCats.push(xssCat);
  renderFilters();
  renderStats();
  await wait(250);
  ok('user names do not inject HTML in stats or filters', !window.__xss && !window.__xss2 && !document.querySelector('#productFilters img, #rankList img, #legend img, #insight img') && document.getElementById('rankList').textContent.includes(xssName) && document.getElementById('productFilters').textContent.includes(xssCat), String(window.__xss) + ' / ' + String(window.__xss2));
  const productsBackup = PRODUCTS.slice(0, -1);
  state.customCats = state.customCats.filter(cat => cat !== xssCat);
  PRODUCTS.length = 0;
  PRODUCTS.push(...productsBackup);
  state.filter = '全部';
  renderFilters();
  renderProducts();
  renderStats();

  // 7. Deleting every product leaves an empty state instead of NaN / stale chart.
  PRODUCTS.length = 0;
  state.customCats = [];
  renderStats();
  const emptyInsight = document.getElementById('insight').textContent;
  ok('empty products stats avoid NaN and stale charts', !emptyInsight.includes('NaN') && !!document.querySelector('#legend .empty-note') && !String(document.getElementById('donut').style.background).includes('conic-gradient'), emptyInsight.replace(/\s+/g, ' ').trim() + ' / ' + document.getElementById('donut').style.background);

  // 8. Clear all data resets content, profile, categories, reminders and keys.
  PRODUCTS.push({ id:'tmp-all', name:'TMP ALL', brand:'TMP', type:'粉底液', model:'', shade:'', cat:'其他', uses:1, total:1, last:'', price:null, status:'active', aliases:[] });
  state.customCats.push('TMPCAT');
  persistCustomCats();
  state.profile.name = 'TMP';
  persistProfile();
  renderProfile();
  state.reminders = { contacts: false, puffs: false, expiry: false };
  localStorage.setItem(REMINDERS_KEY, JSON.stringify(state.reminders));
  document.querySelector('[data-target="me"]').click();
  await wait(140);
  document.getElementById('openDataSheet').click();
  await wait(80);
  document.querySelector('#dataSheet input[name="dataScope"][value="all"]').checked = true;
  document.getElementById('confirmClearData').click();
  await wait(180);
  ok('clear all data empties records, products and progress', state.wears.length === 0 && PRODUCTS.length === 0 && state.yearCount === 0 && state.monthCount === 0 && state.months.every(v => v === 0) && localStorage.getItem(PRODUCTS_KEY) === '[]' && localStorage.getItem(WEARS_KEY) === '[]', 'products=' + PRODUCTS.length + ' wears=' + state.wears.length);
  ok('clear all data restores profile, categories and reminders', state.customCats.length === 0 && state.profile.name === '小页' && state.reminders.contacts === true && localStorage.getItem(PROFILE_KEY) === null && localStorage.getItem(REMINDERS_KEY) === null && !localStorage.getItem(CUSTOM_CATS_KEY), state.profile.name + ' / ' + state.customCats.length);
  const leftoverKeys = ALL_DATA_KEYS.filter(k => ![PRODUCTS_KEY, WEARS_KEY, PROGRESS_KEY].includes(k) && localStorage.getItem(k) !== null);
  ok('clear all data removes settings and welcome keys', leftoverKeys.length === 0 && document.getElementById('statYear').textContent === '0' && !document.getElementById('insight').textContent.includes('NaN'), leftoverKeys.join(',') + ' / ' + document.getElementById('statYear').textContent);

  document.getElementById('testout').textContent = out.join('\\n');
  const passed = out.filter(item => item.startsWith('PASS')).length;
  document.title = 'TESTS ' + passed + '/' + out.length;
}, 700);
<\/script>`;

runPageTest({
  fileName: 'prototype-regression',
  testBlock,
  query: 'lang=zh&mode=light&tab=today&welcome=0&motion=0',
  budget: 7000
});
