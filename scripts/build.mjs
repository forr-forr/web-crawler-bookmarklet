// Build: minify src/spider.js, archive the current version, generate the install page and bookmarklet text.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, copyFileSync } from 'node:fs';
import { minify } from 'terser';

const root = new URL('..', import.meta.url).pathname;
const read = p => readFileSync(root + p, 'utf8');
const pkg = JSON.parse(read('package.json'));
const log = JSON.parse(read('site/changelog.json'));
const cur = log[0];

mkdirSync(root + 'dist', { recursive: true });
mkdirSync(root + 'versions', { recursive: true });

const { code } = await minify(read('src/spider.js'), { compress: true, mangle: true, ecma: 2020 });
const min = code.trim();
if (!min.startsWith('function webSpider(')) throw new Error('src/spider.js must define function webSpider()');
writeFileSync(root + 'dist/spider.min.js', min + '\n');
writeFileSync(root + `versions/${cur.v}.min.js`, min);
const bookmarklet = 'javascript:' + encodeURIComponent('(' + min + ')()');
writeFileSync(root + 'dist/bookmarklet.txt', bookmarklet);

const versions = readdirSync(root + 'versions').filter(f => /^v\d+\.min\.js$/.test(f)).map(f => f.slice(0, -7)).sort((a, b) => a.slice(1) - b.slice(1));
const blocks = versions.map(v => {
  const c = read(`versions/${v}.min.js`).trim();
  if (/<\/script|<script|<!--/i.test(c)) throw new Error(`${v} contains markup that would break the page`);
  return `<script type="text/plain" id="code-${v}">${c}</script>`;
}).join('\n');

const repo = (pkg.repository && (pkg.repository.url || pkg.repository)) || '#';
const page = read('site/install.tpl.html')
  .replaceAll('{{CUR}}', cur.v)
  .replaceAll('{{CURDATE}}', cur.date)
  .replaceAll('{{REPO}}', String(repo).replace(/^git\+/, '').replace(/\.git$/, ''))
  .replace('{{LOG}}', JSON.stringify(log.map(e => [e.v, e.date, e.items])).replace(/</g, '\\u003c'))
  .replace('{{CODES}}', blocks);
writeFileSync(root + 'dist/index.html', page);

const md = ['# 更新记录', '', ...log.flatMap(e => [`## ${e.v}（${e.date}）`, '', ...e.items.map(i => `- ${i}`), ''])].join('\n');
writeFileSync(root + 'CHANGELOG.md', md);

console.log(`built ${cur.v}: dist/index.html (${versions.length} installable versions), dist/bookmarklet.txt (${bookmarklet.length} chars)`);
