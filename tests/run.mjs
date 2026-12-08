// End-to-end tests: serve tests/pages, inject src/spider.js, run table mode, check the collected rows.
// Usage: npm test            (uses Playwright's Chromium; run `npx playwright install chromium` once)
//        CHROME_PATH=/path/to/chrome npm test
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const pages = join(root, 'tests/pages');
const spider = join(root, 'src/spider.js');
const types = { '.html': 'text/html; charset=utf-8', '.htm': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };

const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  try {
    const body = await readFile(join(pages, path));
    res.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] } : {});
let failed = 0;

async function boot(page, url, setup, arg) {
  await page.goto(base + url);
  if (setup) await page.evaluate(setup, arg);
  await page.addScriptTag({ path: spider });
  await page.evaluate('webSpider()');
  await page.waitForTimeout(1200);
}
async function run(page, opts = {}) {
  await page.evaluate(o => {
    const s = window.__wcSpider; s.setMode('table');
    const $ = id => s.panel.getElementById(id);
    if (o.pm) { $('pm').value = o.pm; $('pm').dispatchEvent(new Event('change')); }
    if (o.max) $('mp').value = String(o.max);
    if (o.turbo === false) $('spd').value = 'fast';
    s.start();
  }, opts);
}
const done = page => page.waitForFunction(() => window.__wcSpider && window.__wcSpider.TB.phase === 'done', null, { timeout: 90000 });
const result = page => page.evaluate(() => ({ cols: __wcSpider.TB.cols, rows: __wcSpider.TB.rows }));
const col = (r, name) => r.rows.map(x => x[r.cols.indexOf(name)] ?? '');

async function test(name, fn) {
  if (process.env.TEST_FILTER && !new RegExp(process.env.TEST_FILTER).test(name)) return;
  const page = await browser.newPage({ viewport: { width: 1280, height: 860 } });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  try {
    await fn(page);
    if (errors.length) throw new Error('page errors: ' + errors.join('; '));
    console.log('  ok   ' + name);
  } catch (e) {
    failed++;
    console.log('  FAIL ' + name + '\n       ' + e.message);
  } finally { await page.close(); }
}
const eq = (a, b, what) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${what}: expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`); };

console.log('web-crawler tests');

async function bootTron(p, suffix = '', origin = 'https://tronscan.org', source = spider) {
  await p.route(origin + '/**', async route => route.fulfill({ contentType: 'text/html', body: await readFile(join(pages, 'tron-block.html'), 'utf8') }));
  await p.goto(origin + '/block/123/transactions' + suffix);
  // Old teaching settings: a position-dependent SVG-only next button, no visible text.
  await p.evaluate(() => localStorage.setItem('wcSpiderTeach:' + location.host + location.pathname, JSON.stringify({ kind: 'table', table: 'table', next: 'ul > li:nth-child(6) > button', nextText: '', nextTag: 'button' })));
  await p.addScriptTag({ path: source }); await p.evaluate('webSpider()'); await p.waitForTimeout(300);
  await p.evaluate(() => { const sh = __wcSpider.panel; sh.getElementById('lk').checked = false; sh.getElementById('gp').value = '0'; sh.getElementById('fxa').checked = false; });
}

await test('v47 regression reproduced: outer LI click cannot activate a handler on the inner button', async p => {
  await bootTron(p, '?buttonOnly', 'https://tronscan.org', join(root, 'versions/v47.min.js'));
  await run(p); await done(p);
  eq((await result(p)).rows.length, 20, 'v47 stalls on the first page');
  const log = await p.evaluate(() => __wcSpider.panel.getElementById('lg').textContent);
  if (!log.includes('15 秒内未确认')) throw new Error('expected v47 pagination timeout');
});

await test('v47 regression reproduced: navigation succeeds but disabled record links prevent confirmation', async p => {
  await bootTron(p, '?disabledLinks', 'https://tronscan.org', join(root, 'versions/v47.min.js'));
  await run(p); await done(p);
  eq(await p.locator('.ant-pagination-item-active').textContent(), '2', 'website really reached page 2');
  eq((await result(p)).rows.length, 20, 'v47 never collects page 2');
  const log = await p.evaluate(() => __wcSpider.panel.getElementById('lg').textContent);
  if (!log.includes('15 秒内未确认')) throw new Error('expected v47 record-confirmation timeout');
});

await test('structural record pagination: inner button on an unrelated domain, no site-specific configuration', async p => {
  await bootTron(p, '?buttonOnly&disabledLinks', 'https://records.example.test');
  await run(p); await done(p);
  eq((await result(p)).rows.length, 104, 'all unique records');
  eq(await p.evaluate(() => __wcSpider.TB.page), 6, 'all pages');
});

await test('TRON block adapter: age changes before rows, shifting taught SVG pager, 80% overlap and similar new records', async p => {
  await bootTron(p); await run(p); await done(p);
  const r = await result(p);
  eq(r.rows.length, 104, 'unique transactions across all 6 pages');
  eq(new Set(col(r, 'Txn Hash').map(v => v.replace(/\s/g, ''))).size, 104, 'complete unique hashes with link export off');
  eq(await p.evaluate(() => __wcSpider.TB.page), 6, 'all pages reached');
  await p.reload(); await p.addScriptTag({ path: spider }); await p.evaluate('webSpider()'); await p.waitForTimeout(300);
  await run(p); await done(p);
  eq((await result(p)).rows.length, 104, 'resume does not duplicate transactions');
});

await test('TRON block adapter: changing age without new transaction hashes reports an error, not completion', async p => {
  await bootTron(p, '?stuck'); await run(p); await done(p);
  eq((await result(p)).rows.length, 20, 'old rows not re-collected');
  const log = await p.evaluate(() => __wcSpider.panel.getElementById('lg').textContent);
  if (!log.includes('尚未确认采集完整') || log.includes('判断已经是最后一页')) throw new Error('missing incomplete-pagination warning: ' + log);
});

await test('component-library table with split header, fixed column, SPA pager', async p => {
  await boot(p, '/ruoyi.html'); await run(p); await done(p);
  const r = await result(p);
  eq(r.rows.length, 52, 'rows'); eq(r.cols[0], '日志编号', 'first column');
  eq(col(r, '日志编号').map(Number).sort((a, b) => a - b), Array.from({ length: 52 }, (_, i) => i + 1), 'ids');
});

await test('link pagination read in background, relative links resolved', async p => {
  await boot(p, '/sub/lt1.html'); await run(p); await done(p);
  const r = await result(p);
  eq(r.rows.length, 8, 'rows');
  eq(r.cols, ['ID', '用户', '用户_链接', '城市', '操作', '查看', '查看_链接'], 'columns');
  eq(col(r, '查看_链接')[7], base + '/sub/detail/8', 'resolved link on page 2');
  eq(p.url(), base + '/sub/lt1.html', 'page did not navigate');
});

await test('button pagination that reloads the page (resume, then hidden window)', async p => {
  await p.goto(base + '/reload-test.html'); await p.evaluate(() => sessionStorage.clear());
  await boot(p, '/reload-test.html'); await run(p);
  await p.waitForEvent('load'); await p.waitForTimeout(300);
  await p.addScriptTag({ path: spider }); await p.evaluate('webSpider()');
  await done(p);
  eq((await result(p)).rows.length, 40, 'rows');
});

await test('last page reloads itself with a changing column: no duplicates, stops', async p => {
  await p.goto(base + '/lastpage-reload.html'); await p.evaluate(() => sessionStorage.clear());
  await boot(p, '/lastpage-reload.html'); await run(p);
  for (let k = 0; k < 6; k++) {
    const st = await Promise.race([p.waitForEvent('load', { timeout: 20000 }).then(() => 'load'), done(p).then(() => 'done')]);
    if (st === 'done') break;
    await p.waitForTimeout(300); await p.addScriptTag({ path: spider }); await p.evaluate('webSpider()');
  }
  await done(p);
  const r = await result(p);
  eq(r.rows.length, 40, 'rows'); eq(new Set(col(r, '订单号')).size, 40, 'unique order ids');
});

await test('form-submit pagination via hidden window, no top-level reload', async p => {
  await boot(p, '/form-test.html'); await run(p); await done(p);
  eq((await result(p)).rows.length, 40, 'rows'); eq(p.url(), base + '/form-test.html', 'url');
});

await test('taught card list with unusual next button and decoy table', async p => {
  const key = 'wcSpiderTeach:' + new URL(base).host + '/cards.html';
  await boot(p, '/cards.html', k => localStorage.setItem(k, JSON.stringify({ kind: 'repeat', table: '#list', row: 'DIV.goods-card', next: '#fwd', nextText: '后面的 ▶', nextTag: 'span' })), key);
  await run(p); await done(p);
  const r = await result(p);
  eq(r.rows.length, 24, 'rows'); eq(r.rows[23][0], '商品 24', 'last item');
});

await test('infinite scroll feed detected as list', async p => {
  await boot(p, '/infinite.html'); await run(p); await done(p);
  eq((await result(p)).rows.length, 60, 'rows');
});

await test('virtual-scrolling table read while scrolling', async p => {
  await boot(p, '/virtual.html'); await run(p, { max: 60 }); await done(p);
  const r = await result(p);
  eq(r.rows.length, 200, 'rows'); eq(col(r, '编号')[199], 'DEV-0200', 'last row');
});

await test('load-more button', async p => {
  await boot(p, '/loadmore.html'); await run(p); await done(p);
  eq((await result(p)).rows.length, 40, 'rows');
});

await test('missing fields, label fields, late columns, merged cells', async p => {
  const key = 'wcSpiderTeach:' + new URL(base).host + '/misalign.html';
  await boot(p, '/misalign.html', k => localStorage.setItem(k, JSON.stringify({ kind: 'repeat', table: '#users', row: 'DIV.user', next: '#nx', nextText: '下一页', nextTag: 'button' })), key);
  await run(p); await done(p);
  let r = await result(p);
  eq(col(r, 'name'), ['Alice', '', 'Carol', 'Dave', 'Eve', '', 'Grace', 'Heidi'], 'name column');
  eq(col(r, 'fav'), ['收藏', '收藏', '', '收藏', '收藏', '', '收藏', ''], 'fav column');
  eq(col(r, '所在地')[1], '巴吞鲁日', 'label value');
  eq(col(r, 'vip'), ['', '', '', '', 'VIP', '', 'VIP', ''], 'late column');
  await p.evaluate(k => { localStorage.setItem(k, JSON.stringify({ kind: 'table', table: '#city', next: '' })); __wcSpider.clear(); __wcSpider.stop(); }, key);
  await p.addScriptTag({ path: spider }); await p.evaluate('webSpider()'); await p.waitForTimeout(800);
  await run(p); await done(p);
  r = await result(p);
  eq(r.rows, [['江苏', '南京', '949'], ['江苏', '苏州', '1295'], ['江苏', '无锡', '749'], ['浙江', '杭州', '1252'], ['浙江', '宁波', ''], ['上海', '直辖市', '']], 'merged cells');
});

await test('blog post cards inside a wrapper named like a nav, link pagination', async p => {
  await boot(p, '/blog1.html'); await run(p); await done(p);
  const r = await result(p);
  eq(r.rows.length, 8, 'rows');
  eq(r.rows[5][0], '2026 年 11 月 每日分享', 'title with nested span kept whole');
  if (!r.cols.some(c => c.endsWith('_链接'))) throw new Error('post link column missing: ' + r.cols.join(','));
  eq(p.url(), base + '/blog1.html', 'page did not navigate');
});

await test('site overwrites window.CSS (auto list detection and teaching still work)', async p => {
  await boot(p, '/css-override.html'); await run(p); await done(p);
  eq((await result(p)).rows.length, 8, 'rows');
  await p.evaluate(() => { __wcSpider.clear(); __wcSpider.teachStart(); });
  await p.click('.item:nth-child(3) .t'); await p.waitForTimeout(200);
  const msg = await p.evaluate(() => __wcSpider.panel.getElementById('nt').textContent);
  if (!/教学 2\/2/.test(msg)) throw new Error('teaching step 2 not reached: ' + msg);
});

await test('long feed: jump to last loaded item, then load more', async p => {
  const t0 = Date.now();
  await boot(p, '/longfeed.html'); await run(p); await done(p);
  const r = await result(p);
  eq(r.rows.length, 240, 'rows');
  if (Date.now() - t0 > 30000) throw new Error('too slow: ' + (Date.now() - t0) + 'ms');
});

await test('table without <thead>: header row of <th> is used as column names, not data', async p => {
  await boot(p, '/forms1.html'); await run(p); await done(p);
  const r = await result(p);
  eq(r.rows.length, 32, 'rows'); eq(r.cols, ['Team Name', 'Year', 'Wins', 'Losses', 'OT Losses', 'Win %'], 'columns');
});

await test('async pager: page number changes first, rows arrive ~1s later with a loading row', async p => {
  await boot(p, '/async-pager.html'); await run(p); await done(p);
  const r = await result(p);
  eq(r.rows.length, 116, 'rows'); eq(new Set(col(r, '哈希')).size, 116, 'unique hashes');
});

await test('transfers in one block: similar rows and identical rows are all kept', async p => {
  await boot(p, '/same-block.html'); await run(p); await done(p);
  eq((await result(p)).rows.length, 80, 'rows');
});

await test('book cards: titles with a colon are not labels, cut-off titles use the full title', async page => {
  await boot(page, '/books.html');
  await run(page, { pm: 'none' });
  await done(page);
  const r = await result(page);
  if (r.rows.length !== 12) throw new Error('rows ' + r.rows.length);
  const flat = r.rows.map(x => x.join('|')).join('\n');
  for (const want of ['Zorn: Night Garden, Volume 1 (Zorn: Night Garden #1)', 'Paper Lanterns (The Lantern Saga #2)', 'Owl: The Long Watch', 'Kite: Wind Atlas (Kite #3)'])
    if (!flat.includes(want)) throw new Error('missing title ' + want + ' in ' + JSON.stringify(r.cols));
  if (r.cols.some(c => /^(Zorn|Kite|Owl)$/.test(c))) throw new Error('title prefix became a column: ' + r.cols.join(','));
});

await test('picture wall: image addresses are kept as a column, small icons skipped', async page => {
  await boot(page, '/gallery.html');
  await run(page, { pm: 'none' });
  await done(page);
  const r = await result(page);
  if (r.rows.length !== 8) throw new Error('rows ' + r.rows.length);
  const ci = r.cols.indexOf('图片');
  if (ci < 0) throw new Error('no 图片 column: ' + r.cols.join(','));
  for (let i = 0; i < 8; i++) if (!r.rows.some(x => /\/img\/art\d\.jpg$/.test(x[ci]))) throw new Error('missing picture');
  if (r.rows.flat().some(v => /mini\d/.test(v || ''))) throw new Error('tiny avatar icon was collected');
  if (r.rows.flat().some(v => /^data:/.test(v || ''))) throw new Error('placeholder collected');
});

await test('picture-only waterfall is found automatically, with picture and link columns', async page => {
  await boot(page, '/waterfall.html');
  await run(page, { pm: 'none' });
  await done(page);
  const r = await result(page);
  if (r.rows.length !== 12) throw new Error('rows ' + r.rows.length + ' cols ' + r.cols.join(','));
  const flat = r.rows.flat().join(' ');
  for (let i = 0; i < 12; i++) { if (!flat.includes('/pics/item' + i + '.jpg')) throw new Error('missing picture ' + i); if (!flat.includes('/d/' + (1000 + i))) throw new Error('missing link ' + i); }
});

await test('a highlighted "...54" in the pager does not end the crawl early', async page => {
  await boot(page, '/pg/index-1.htm');
  await run(page);
  await done(page);
  const r = await result(page);
  if (r.rows.length !== 40) throw new Error('rows ' + r.rows.length);
});

await test('next button that is only an SVG icon is clicked (no "click is not a function")', async page => {
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await boot(page, '/svg-next.html');
  await run(page);
  await done(page);
  const r = await result(page);
  if (errs.length) throw new Error(errs.join('; '));
  if (r.rows.length !== 24) throw new Error('rows ' + r.rows.length);
});

await test('antd split-header table with hash records (real block page structure): 23 pages, 449 rows, last page ends normally', async page => {
  await boot(page, '/antd-records.html?delay=300&agefirst');
  await run(page, { max: 30 });
  await done(page);
  const r = await result(page);
  eq(r.rows.length, 449, 'all records');
  const log = await page.evaluate(() => __wcSpider.panel.getElementById('lg').textContent);
  if (!log.includes('没有下一页了，共 23 页')) throw new Error('did not finish normally: ' + log.slice(-200));
});

await test('live-refreshing grid re-renders its pager: clicks the current next button, no false "last page"', async page => {
  await boot(page, '/live-pager.html');
  await run(page, { max: 20 });
  await done(page);
  const r = await result(page);
  eq(r.rows.length, 120, 'all 12 pages');
  eq(new Set(col(r, '代码')).size, 120, 'no page read twice');
});

await test('only current page', async p => {
  await boot(p, '/ruoyi.html'); await run(p, { pm: 'none' }); await done(p);
  eq((await result(p)).rows.length, 10, 'rows');
});

await test('every install-page button runs (built dist/index.html)', async p => {
  const { existsSync } = await import('node:fs');
  const dist = join(root, 'dist/index.html');
  if (!existsSync(dist)) throw new Error('dist/index.html missing: run npm run build first');
  await p.goto(pathToFileURL(dist).href);
  const links = await p.$$eval('a.bm', els => els.map(e => [e.dataset.ver, e.getAttribute('href')]));
  if (!links.length) throw new Error('no install buttons found');
  for (const [ver, href] of links) {
    if (!href.startsWith('javascript:')) throw new Error(`${ver}: href is not a bookmarklet`);
    await p.goto(base + '/ruoyi.html');
    await p.evaluate(decodeURIComponent(href.slice(11)));
    await p.waitForTimeout(600);
    if (!(await p.evaluate(() => !!window.__wcSpider))) throw new Error(`${ver}: panel did not open`);
  }
});

await browser.close(); server.close();
console.log(failed ? `\n${failed} failed` : '\nall passed');
process.exit(failed ? 1 : 0);
