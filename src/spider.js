function webSpider() {
  if (window.__wcSpider) { window.__wcSpider.stop(); return; }
  const NEON = ['#3de0ff', '#ff4fa3', '#4dff9a', '#3d6bff'];
  const D = document, Wn = window, MONO = 'ui-monospace,Menlo,Consolas,monospace';
  const KEY = 'wcSpiderTable:' + location.host;
  const cv = D.createElement('canvas');
  cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483646';
  const ctx = cv.getContext('2d');
  const host = D.createElement('div');
  host.style.cssText = 'position:fixed;top:12px;right:12px;z-index:2147483647';
  const sh = host.attachShadow({ mode: 'open' });
  sh.innerHTML = '<style>' +
    '.b{--bg:#0b0b0ef2;--fg:#e8e8ec;--mu:#9aa0b8;--bd:#3a3a44;--bt:#1b1b22;--bh:#262630;--ln:#26262e;--th:#101016;--ac:#3de0ff;--aci:#06121a;--ok:#4dff9a;--in:#15151b;--sh:#0008}' +
    '.b.light{--bg:#fffffff7;--fg:#1d1d24;--mu:#5d6270;--bd:#cdd1da;--bt:#f3f4f7;--bh:#e7e9ee;--ln:#e3e5ea;--th:#eaf6fb;--ac:#0a7fb0;--aci:#fff;--ok:#0b8a4b;--in:#fff;--sh:#0003}' +
    '.b{font:12px/1.45 ' + MONO + ';background:var(--bg);color:var(--fg);border:1px solid var(--ac);border-radius:10px;padding:8px 10px;display:grid;gap:7px;width:400px;min-width:300px;max-width:96vw;max-height:80vh;overflow:auto;box-shadow:0 6px 30px var(--sh);box-sizing:border-box}' +
    '.b.big{width:640px;max-height:90vh;font-size:13px}.b.big #pv{max-height:none}.b.big td,.b.big th{max-width:220px;font-size:12px}' +
    '.r{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.sp{flex:1}button,select{font:inherit;background:var(--bt);color:var(--fg);border:1px solid var(--bd);border-radius:6px;padding:4px 8px;cursor:pointer}button:hover{background:var(--bh)}' +
    'button[aria-pressed=true]{background:var(--ac);color:var(--aci);border-color:var(--ac)}button.p{border-color:var(--ok);color:var(--ok)}.s{color:var(--mu)}' +
    'input{font:inherit;width:46px;background:var(--in);color:var(--fg);border:1px solid var(--bd);border-radius:5px;padding:2px 5px}label{display:inline-flex;gap:4px;align-items:center}' +
    '#tp{display:none;gap:7px;border-top:1px solid var(--ln);padding-top:7px}#tp.on{display:grid}#lg{font-size:11px;line-height:1.55;height:96px;overflow:auto;background:var(--th);border:1px solid var(--ln);border-radius:6px;padding:4px 7px}#lg div{white-space:pre-wrap;word-break:break-all}#lg i{font-style:normal;color:var(--mu);margin-right:6px}#lg .ok{color:var(--ok)}.lgh{color:var(--mu);font-size:11px;margin-bottom:-4px}.b.big #lg{height:200px}#nt{display:none;background:var(--th);border:1px solid var(--ac);border-radius:6px;padding:5px 8px;color:var(--fg)}#nt.on{display:block}' +
    'table{border-collapse:collapse;font-size:11px;width:100%}td,th{border:1px solid var(--ln);padding:2px 4px;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}th{color:var(--ac);background:var(--th);position:sticky;top:0}' +
    '#pv{overflow:auto;max-height:240px}.pg{display:none;border-top:1px solid var(--ln)}.pg.on{display:block}.kv{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:7px 2px;border-bottom:1px solid var(--ln)}.kv .s{font-size:11px}.kv input[type=number]{width:56px}#fxl.off{opacity:.4;pointer-events:none}.fxt{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;padding:8px 2px;border-bottom:1px solid var(--ln)}.fxt label,#fxl label{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.fxt select{padding:2px 4px}#fxl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px 10px;padding:10px 2px}#xv input[type=checkbox]{width:auto;margin:0}input[type=color]{width:44px;height:26px;padding:1px 2px;cursor:pointer}' +
    '.st{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.st div{background:var(--th);border:1px solid var(--ln);border-radius:8px;padding:7px 6px;text-align:center}.st b{display:block;font-size:24px;line-height:1.15;color:var(--ac);font-variant-numeric:tabular-nums}.st span{font-size:11px;color:var(--mu)}.pvh{color:var(--mu);font-size:11px;margin-bottom:-4px}.w{position:relative}#rz{position:absolute;left:-7px;bottom:-7px;width:22px;height:22px;border-radius:50%;background:#3de0ff;color:#06121a;display:grid;place-items:center;font:700 13px/1 sans-serif;cursor:nesw-resize;box-shadow:0 2px 8px #0006;user-select:none;touch-action:none;z-index:2}#rz:hover{transform:scale(1.15)}' +
    '@keyframes wcp{0%,100%{box-shadow:0 0 0 0 #ffd60a00;background:var(--th)}50%{box-shadow:0 0 0 4px #ffd60a;background:#ffd60a40}}#nt.pulse{animation:wcp .7s ease-in-out 2}#nt.pulse.first{animation-iteration-count:5}' +
    '.tabs button{font-size:13px;padding:5px 8px;font-weight:600}#fp{display:none;gap:7px;border-top:1px solid var(--ln);padding-top:7px}#fp.on{display:grid}</style>' +
    '<div class="w"><div class="b" id="bx"><div class="r tabs"><button id="t" aria-pressed="true">采集</button><button id="fun" aria-pressed="false">娱乐</button><button id="c">清除</button><button id="set" aria-pressed="false">设置</button><button id="fxt" aria-pressed="false">特效</button><span class="sp"></span><button id="th" title="切换深色/浅色">◐</button><button id="bg" title="放大/缩小面板">⤢</button><button id="x" title="关闭 (Esc)">✕</button></div>' +
    '<div id="fp"><div class="r"><button id="a" aria-pressed="false">自由爬行</button><button id="f" aria-pressed="false">跟随鼠标</button></div><div class="s" id="s">crawler 已就位</div><div class="s">娱乐模式只是动画：蜘蛛会给页面元素加上特效，不采集数据。点「清除」可还原页面。</div></div>' +
    '<div id="sv" class="pg"><div class="kv"><div><div>翻页方式</div><div class="s">自动判断一般就行，不对再手动选</div></div><select id="pm"><option value="auto">自动判断</option><option value="next">点下一页</option><option value="scroll">滚动加载</option><option value="none">只采当前页</option></select></div><div class="kv"><div><div>最多</div><div class="s">采到这么多页（或滚动次数）就停</div></div><span><input id="mp" type="number" min="1" value="50"> <span id="mpu">页</span></span></div><div class="kv"><div><div>间隔</div><div class="s">每次翻页前等一下，网站慢就调大</div></div><span><input id="gp" type="number" min="0" step="0.5" value="0.5"> 秒</span></div><div class="kv"><div><div>速度</div><div class="s">极速：读完整页立刻翻页；快速 / 观赏：逐行爬</div></div><select id="spd"><option value="turbo">极速</option><option value="fast">快速</option><option value="slow">观赏</option></select></div><div class="kv"><div><div>存链接</div><div class="s">有链接的列，额外保存一列完整网址</div></div><input type="checkbox" id="lk" checked style="width:auto"></div><div class="kv"><div><div>存图片地址</div><div class="s">每行里的图片（如商品图、封面）导出一列完整地址</div></div><input type="checkbox" id="im" checked style="width:auto"></div></div>' +
    '<div id="xv" class="pg"><div class="fxt"><label title="关掉后蜘蛛隐藏，只采数据，速度最快"><input type="checkbox" id="fxa" checked><b>全部特效</b></label><label title="表格很密时调小">大小<select id="szs"><option value="s">小</option><option value="m" selected>中</option><option value="l">大</option></select></label><label title="新：仿真剪影，腿由粗到细；旧：线条加红色关节">样式<select id="sty"><option value="new">新</option><option value="old">旧</option></select></label><label title="自动：浅色网页用深色，深色网页用浅蓝色">颜色<select id="spm"><option value="auto">自动</option><option value="custom">自定义</option></select><input type="color" id="spc" value="#26323f"></label><label title="结网和吐丝的颜色">蛛网<input type="color" id="wbc" value="#000000"></label></div><div id="fxl"><label title="极速模式读完一页时，表格内容飞进蜘蛛"><input type="checkbox" data-fx="eat" checked>吞噬</label><label title="翻页时抬起一条前腿去点按钮"><input type="checkbox" data-fx="tap" checked>抬腿点击</label><label title="脚碰过的行拉一根丝到蜘蛛身上"><input type="checkbox" data-fx="silk" checked>吐丝</label><label title="采完在表格上织网并显示总数"><input type="checkbox" data-fx="web" checked>结网</label><label title="导出/复制时内容飞进按钮"><input type="checkbox" data-fx="spit" checked>吐出</label><label title="出错或遇到验证页时缩成一团变红"><input type="checkbox" data-fx="err" checked>出错</label><label title="翻页时显示 PAGE N"><input type="checkbox" data-fx="page" checked>翻页字</label><label title="脚碰到的行立即标上浅蓝色"><input type="checkbox" data-fx="row" checked>行高亮</label><label title="走过的虚线"><input type="checkbox" data-fx="trail" checked>轨迹</label><label title="蜘蛛旁边的状态小字"><input type="checkbox" data-fx="tag" checked>标签</label><label title="身体下的影子和走路起伏"><input type="checkbox" data-fx="shadow" checked>影子</label><label title="腹部按采集进度填色"><input type="checkbox" data-fx="belly" checked>腹部进度</label><label title="停下时梳理前腿、转身、抬脚"><input type="checkbox" data-fx="idle" checked>小动作</label><label title="下一页按钮很远时吐丝荡过去"><input type="checkbox" data-fx="swing" checked>荡丝</label><label title="空闲时看向鼠标，可拖动蜘蛛"><input type="checkbox" data-fx="mouse" checked>鼠标互动</label><label title="深色网页上眼睛发光"><input type="checkbox" data-fx="glow" checked>眼睛发光</label></div></div>' +
    '<div id="tp"><div id="nt"></div>' +
    '<div class="r"><button id="go" class="p">开始</button><button id="ps">暂停</button><button id="nx" title="换一个表格">换表</button><button id="csv">导出CSV</button><button id="cp">复制</button></div><div class="r"><button id="te" title="手动指定表格和下一页按钮">教一次</button><button id="tf" title="删除这个页面的教学设置">忘记教学</button><span class="s" id="tk"></span></div>' +
    '<div class="st"><div><b id="kp">0</b><span id="kpl">当前页</span></div><div><b id="kr">0</b><span>已采集（行）</span></div><div><b id="kc">0</b><span>列</span></div></div><div class="pvh">最新 5 条</div><div id="pv"></div><div class="lgh"><span>日志</span></div><div id="lg" role="log" aria-live="polite"></div></div></div><div id="rz" title="拖动调整面板大小">⤡</div></div>';
  const hl = D.createElement('div'), hlLab = D.createElement('div');
  hl.style.cssText = 'position:fixed;display:none;pointer-events:none;z-index:2147483645;border:3px solid;border-radius:6px;box-shadow:0 0 0 9999px rgba(15,23,42,.32);transition:left .08s,top .08s,width .08s,height .08s';
  hlLab.style.cssText = 'position:absolute;left:-3px;bottom:100%;margin-bottom:4px;color:#fff;font:600 12px/1.6 ui-monospace,Menlo,Consolas,monospace;padding:2px 9px;border-radius:4px;white-space:nowrap';
  hl.append(hlLab);
  // second marker for the detected "next page" button
  const nb = D.createElement('div'), nbLab = D.createElement('div');
  nb.style.cssText = 'position:fixed;display:none;pointer-events:none;z-index:2147483645;border:3px dashed #ff9f0a;border-radius:6px;background:rgba(255,159,10,.12)';
  nbLab.style.cssText = 'position:absolute;right:-3px;bottom:100%;margin-bottom:4px;color:#fff;background:#ff9f0a;font:600 12px/1.6 ui-monospace,Menlo,Consolas,monospace;padding:2px 9px;border-radius:4px;white-space:nowrap';
  nb.append(nbLab);
  D.documentElement.append(cv, hl, nb, host);
  let nbEl = null, nbTimer = 0;
  function nextSpot(el, text, ms) {
    clearTimeout(nbTimer); nbEl = el;
    if (!el) { nb.style.display = 'none'; return; }
    nbLab.textContent = text; nb.style.display = 'block'; placeNext();
    if (ms) nbTimer = setTimeout(() => nextSpot(null), ms);
  }
  function placeNext() {
    if (!nbEl) return;
    if (!nbEl.isConnected) return nextSpot(null);
    const r = nbEl.getBoundingClientRect();
    Object.assign(nb.style, { left: r.left - 4 + 'px', top: r.top - 4 + 'px', width: r.width + 8 + 'px', height: r.height + 8 + 'px' });
    const right = r.right < 220; nbLab.style.right = right ? 'auto' : '-3px'; nbLab.style.left = right ? '-3px' : 'auto';
  }
  let hlEl = null, hlTimer = 0;
  function spot(el, color, text, ms) {
    clearTimeout(hlTimer); hlEl = el;
    if (!el) { hl.style.display = 'none'; return; }
    hl.style.borderColor = color; hlLab.style.background = color; hlLab.textContent = text;
    hl.style.display = 'block'; placeSpot();
    if (ms) hlTimer = setTimeout(() => spot(null), ms);
  }
  function placeSpot() {
    if (!hlEl) return;
    if (!hlEl.isConnected) return spot(null);
    const r = hlEl.getBoundingClientRect();
    Object.assign(hl.style, { left: r.left - 5 + 'px', top: r.top - 5 + 'px', width: r.width + 10 + 'px', height: r.height + 10 + 'px' });
    hlLab.style.transform = '';
    if (r.height > 90) {
      // Tall element: put the label in the middle of the part you can actually see.
      const vl = Math.max(r.left, 0), pr = $('bx').getBoundingClientRect(); let vr = Math.min(r.right, innerWidth); if (pr.left > vl + 240 && pr.left < vr && pr.bottom > 0) vr = pr.left - 8; const vt = Math.max(r.top, 0), vb = Math.min(r.bottom, innerHeight);
      Object.assign(hlLab.style, { left: (vl + vr) / 2 - r.left + 5 + 'px', top: Math.max(vt + 20, (vt + vb) / 2) - r.top + 5 + 'px', right: 'auto', bottom: 'auto', transform: 'translate(-50%,-50%)', fontSize: '15px', padding: '6px 16px', boxShadow: '0 4px 18px rgba(0,0,0,.35)' });
      return;
    }
    Object.assign(hlLab.style, { fontSize: '12px', padding: '2px 9px', boxShadow: '' });
    const inside = r.top < 34, right = r.left + 200 > innerWidth;
    hlLab.style.bottom = inside ? 'auto' : '100%'; hlLab.style.top = inside ? '4px' : 'auto';
    hlLab.style.left = right ? 'auto' : (inside ? '4px' : '-3px'); hlLab.style.right = right ? (inside ? '4px' : '-3px') : 'auto';
  }
  const $ = id => sh.getElementById(id);
  const fxOn = () => { const a = $('fxa'); return !a || a.checked; };
  const FX = k => { if (!fxOn()) return false; const b = sh.querySelector(`[data-fx="${k}"]`); return !b || b.checked; };

  let W = 0, H = 0, dpr = 1;
  const size = () => { W = innerWidth; H = innerHeight; dpr = devicePixelRatio || 1; cv.width = W * dpr; cv.height = H * dpr; };
  size();

  let sAcc = 0, mode = 'auto', mouse = null, links = [], lastScan = 0, target = null, steps = 0, grabbed = 0, alive = true;
  const touched = [];
  const S = { x: scrollX + W * 0.5, y: scrollY - 40, vx: 0, vy: 0, h: Math.PI / 2 };
  let drop = 1;
  const dropX = S.x, trail = [];
  let SC = 1, L1 = 56, L2 = 64, REST = 96, SPC = '#26323f', WBC = '#000000', BODY = '#15212d', JOINT = '#ff4d6d', autoAt = 0, STY = 'new', DARK = false, bob = 0, idleT = 0, idleNext = 2, groom = null, turnTo = null, drag = null;
  const setSize = v => { SC = { s: .6, m: 1, l: 1.4 }[v] || 1; L1 = 56 * SC; L2 = 64 * SC; REST = 96 * SC; };
  const LEGS = [-.5, -1.05, -1.95, -2.6, .5, 1.05, 1.95, 2.6].map((a, i) => ({ a, g: ((i % 4) + (i < 4 ? 0 : 1)) % 2, c: NEON[i % 4], fx: 0, fy: 0, from: null, to: null, t: 1, tag: null }));
  const rot = (x, y, h) => [x * Math.cos(h) - y * Math.sin(h), x * Math.sin(h) + y * Math.cos(h)];
  const ideal = l => { const rs = curl ? REST * .45 : REST, [ox, oy] = rot(Math.cos(l.a) * rs, Math.sin(l.a) * rs, S.h); return [S.x + ox + S.vx * .2, S.y + oy + S.vy * .2]; };
  const hip = l => { const [ox, oy] = STY === 'new' ? rot((4 + Math.cos(l.a) * 5) * SC, Math.sin(l.a) * 6 * SC, S.h) : rot(Math.cos(l.a) * 11 * SC, Math.sin(l.a) * 4 * SC, S.h); return [S.x + ox, S.y + oy]; };
  const plant = () => { for (const l of LEGS) { [l.fx, l.fy] = ideal(l); l.t = 1; l.tag = null; } };
  let curl = 0;
  plant();
  const mine = n => n && (n === host || n === cv || host.contains(n));
  const vis = el => { if (!el || !el.isConnected) return false; const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; const s = getComputedStyle(el); return s.visibility !== 'hidden' && s.display !== 'none' && s.opacity !== '0'; };
  const txt = el => (el.textContent || '').replace(/\s+/g, ' ').trim();

  /* ---------------- table harvesting ---------------- */
  const FIXED = '.el-table__fixed,.el-table__fixed-right,.el-table__fixed-left,.ant-table-fixed-left,.ant-table-fixed-right,.ivu-table-fixed,.ivu-table-fixed-right,.vxe-table--fixed-left-wrapper,.vxe-table--fixed-right-wrapper,.layui-table-fixed';
  const ROOTS = '.el-table,.ant-table,.ivu-table,.vxe-table,.n-data-table,.arco-table,.layui-table-view,.t-table,.semi-table';
  const TEACHKEY = 'wcSpiderTeach:' + location.host + location.pathname + (location.hash.split('?')[0] || '');
  let teaching = null;
  const TB = { pre: {}, knownLbl: new Set(), colMap: null, pathIdx: new Map(), pathName: [], pathTag: [], pathPos: [], hdr: {}, teach: null, frame: null, frameMode: false, frameNext: null, doc: null, base: null, nextUrl: null, tables: [], idx: 0, table: null, cols: null, keep: null, rows: [], keys: new Map(), page: 1, phase: 'idle', way: [], next: null, t: 0, cells: [], running: false };
  function bodyRows(t) {
    if (t.tagName === 'TABLE') {
      const out = [];
      const td = !!t.querySelector('td');
      for (const b of t.tBodies) for (const r of b.rows) { const c = rowCells(r); if (c.length && !(c.length === 1 && c[0].colSpan > 1) && !(td && isHeadRow(r)) && (t.ownerDocument !== D || r.getBoundingClientRect().height > 2)) out.push(r); }
      return out;
    }
    if (TB.teach && TB.teach.kind === 'repeat') { const a = [...t.children].filter(c => sigOf(c) === TB.teach.row); return TB.teach.sub ? a.flatMap(c => [...c.children].filter(x => sigOf(x) === TB.teach.sub)) : a; }
    return [...t.querySelectorAll('[role=row]')].filter(r => r.querySelector('[role=gridcell],[role=cell]'));
  }
  const isHash = c => (c.match(/\d/g) || []).length >= 3 || (c.length >= 12 && /\d/.test(c) && !/[-_]/.test(c)) || /^(css|sc|jsx|emotion)-/.test(c);
  const goodCls = c => !/^(is-|active|current|hover|focus|selected|odd|even)/.test(c) && !isHash(c);
  const sigOf = e => e.tagName + '.' + [...e.classList].filter(goodCls).sort().join('.');
  // A row made only of <th> cells is a header row, even when the page has no <thead>.
  const isHeadRow = r => r.tagName === 'TR' && r.cells.length > 1 && [...r.cells].every(c => c.tagName === 'TH');
  const SRSEL = '.screen-reader-text,.sr-only,.visually-hidden,.visuallyhidden,.hidden,[hidden],.row-actions,.toggle-row,.cdk-visually-hidden';
  // Is this element something a person actually sees? (hidden data, screen-reader text, off-screen hover actions are not)
  function unseen(e, live) {
    if (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|TEXTAREA)$/.test(e.tagName) || e.matches(SRSEL)) return true;
    if (!live) return /display\s*:\s*none/i.test(e.getAttribute('style') || '');
    const st = getComputedStyle(e);
    if (st.display === 'none' || st.visibility === 'hidden') return true;
    if (st.position === 'absolute' || st.position === 'relative' || st.position === 'fixed') {
      const b = e.getBoundingClientRect();
      if (b.right < -50 || (b.width <= 1 && b.height <= 1)) return true;
    }
    return false;
  }
  // Text as shown on screen: like textContent but without the unseen parts above.
  function seenTxt(el) {
    if (!el.firstElementChild) return txt(el);
    const live = el.ownerDocument === D; let out = '';
    const rec = n => {
      for (const c of n.childNodes) {
        if (c.nodeType === 3) out += c.data;
        else if (c.nodeType === 1 && !unseen(c, live)) { const b = /^(DIV|P|LI|UL|OL|BR|TD|TH|TR|H[1-6]|SECTION|ARTICLE|HEADER|FOOTER|DL|DT|DD|TABLE|BLOCKQUOTE|PRE|HR|FIGURE|FIGCAPTION)$/.test(c.tagName); if (b) out += ' '; rec(c); if (b) out += ' '; }
      }
    };
    rec(el);
    return out.replace(/\s+/g, ' ').trim();
  }
  const rowCells = r => {
    if (r.tagName === 'TR') return [...r.cells];
    const c = r.querySelectorAll('[role=gridcell],[role=cell]');
    if (c.length) return [...c];
    const out = [], live = r.ownerDocument === D;
    const walk = el => {
      for (const ch of el.children) {
        if (out.length >= 40) return;
        if (/^(SCRIPT|STYLE|SVG|NOSCRIPT|TEMPLATE|META|LINK|I|TEXTAREA)$/i.test(ch.tagName) || ch.matches(SRSEL)) continue;
        if (live) { const st = getComputedStyle(ch); if (st.display === 'none' || st.visibility === 'hidden') continue; if (st.display === 'contents') { walk(ch); continue; } }
        const own = [...ch.childNodes].some(n => n.nodeType === 3 && n.data.trim());
        if (own && txt(ch)) out.push(ch); else walk(ch);
      }
    };
    walk(r);
    return out;
  };
  function findTables() {
    const c = [];
    for (const t of D.querySelectorAll('table,[role=grid],[role=table]')) {
      if (mine(t) || t.closest(FIXED) || (t.tagName !== 'TABLE' && t.querySelector('table'))) continue;
      if (!vis(t)) continue;
      const rs = bodyRows(t);
      if (!rs.length) continue;
      const n = rs.length * Math.max(1, rowCells(rs[0]).length);
      if (n < 4) continue;
      c.push({ t, n });
    }
    return c.sort((a, b) => b.n - a.n).map(o => o.t);
  }
  function headers(t) {
    if (TB.teach && TB.teach.kind === 'repeat') return [];
    const root = t.closest(ROOTS) || t;
    let ths = [];
    if (t.tagName === 'TABLE' && !(t.tHead && t.tHead.rows.length) && t.querySelector('td')) { const hr = [...t.rows].filter(isHeadRow); if (hr.length) ths = [...hr[hr.length - 1].cells]; }
    if (!ths.length && t.tagName === 'TABLE' && t.tHead && t.tHead.rows.length) ths = [...t.tHead.rows[t.tHead.rows.length - 1].cells];
    if (!ths.length) {
      for (const th of root.querySelectorAll('thead')) { if (th.closest(FIXED) || !th.rows.length) continue; ths = [...th.rows[th.rows.length - 1].cells]; break; }
    }
    if (!ths.length) ths = [...root.querySelectorAll('[role=columnheader]')];
    const out = [];
    for (const h of ths) { if (/gutter/.test(h.className)) continue; const n = h.colSpan || 1; for (let i = 0; i < n; i++) out.push(txt(h)); }
    return out;
  }
  function pickTable() {
    if (TB.teach) { const t = D.querySelector(TB.teach.table); if (t) { TB.tables = [t]; return TB.table = t; } }
    TB.tables = findTables();
    if (!TB.tables.length) {
      const r = findRepeat();
      if (!r) return null;
      TB.teach = { kind: 'repeat', table: cssPath(r.p), row: r.k, sub: r.sub || '', auto: true };
      teachLabel();
      const t = D.querySelector(TB.teach.table);
      TB.tables = t ? [t] : [];
      return TB.table = t;
    }
    if (TB.table && TB.table.isConnected && TB.tables.includes(TB.table)) return TB.table;
    return TB.table = TB.tables[TB.idx % TB.tables.length];
  }
  const NAVCLS = /^(nav|navbar|navigation|menu|menubar|sidebar|breadcrumbs?|pagination|pager)([-_].*)?$|[-_](nav|navbar|menu|menubar|sidebar)$/i;
  const inChrome = p => !!p.closest('nav,header,footer,aside,[role=navigation],[role=menu],[role=menubar],[role=banner],[role=contentinfo]') || [...p.classList].some(c => NAVCLS.test(c));
  function findRepeat() {
    let best = null;
    for (const p of D.body.querySelectorAll('*')) {
      if (p.children.length < 3 || mine(p) || inChrome(p)) continue;
      const g = {};
      for (const c of p.children) { const k = sigOf(c); (g[k] = g[k] || []).push(c); }
      for (const k in g) {
        const a = g[k];
        if (a.length < 3 || /^(SCRIPT|STYLE|BR|OPTION|TR|TD|TH|BUTTON|INPUT|LABEL)\./.test(k)) continue;
        const tls = a.map(c => (c.innerText || '').trim().length), lfs = a.map(c => [...c.querySelectorAll('*')].filter(e => !e.children.length && txt(e)).length);
        if (Math.max(...lfs) > 3 * Math.min(...lfs) + 3 || Math.max(...tls) > 4 * Math.min(...tls) + 30) continue;
        const tl = tls.reduce((x, y) => x + y, 0) / a.length;
        // floated children can collapse a wrapper to 0 height: it is still visible if its contents are
        if (!a.slice(0, 5).some(c => vis(c) || [...c.children].some(vis))) continue;
        if (tl < 8) {
          // picture wall: items with no text but each holding one big picture
          if (!$('im') || !$('im').checked) continue;
          const big = a.filter(c => [...c.querySelectorAll('img')].some(i => { const b = i.getBoundingClientRect(); return b.width >= 80 && b.height >= 60; })).length;
          if (big < a.length * .8) continue;
          const sc = a.length * 60 * (a[0].querySelector('a[href]') ? 1.3 : 1);
          if (!best || sc > best.sc) best = { p, k, sc };
          continue;
        }
        const leaves = lfs.reduce((x, y) => x + y, 0) / a.length;
        let sc = a.length * Math.min(tl, 200) * (1 + leaves / 4);
        if (p.matches('[role=list],ul,ol,tbody') || a[0].matches('[role=listitem],li,article')) sc *= 2;
        sc *= a.length >= 10 ? 1.5 : a.length <= 4 ? .6 : 1;
        if (p.closest('aside,[class*=sidebar],[class*=side-bar],[class*=col_right],[class*=col-right],[class*=right_side],[class*=rightbar]')) sc *= .3;
        // items that are only wrappers around several small same-shaped entries (a grid of links): use the entries as rows
        let sub = '';
        const kids = a.map(c => [...c.children]);
        if (kids.every(k => k.length >= 1) && kids.filter(k => k.length >= 2).length >= a.length * .8) {
          const s0 = sigOf(kids[0][0]);
          const fl = kids.flat();
          if (fl.length >= a.length * 3 && kids.every(k => k.every(x => sigOf(x) === s0)) && fl.every(x => x.querySelectorAll('*').length <= 4 && txt(x).length <= 30 && (x.tagName === 'LI' || x.querySelector('a[href]') || x.matches('a[href]')))) sub = s0;
        }
        if (!best || sc > best.sc) best = { p, k, sc, sub };
      }
    }
    return best;
  }
  function activePage() {
    const a = D.querySelector('.el-pager .is-active,.el-pager .active,.ant-pagination-item-active,.ivu-page-item-active,.n-pagination-item--active,.arco-pagination-item-active,.pagination .active,[aria-current=page]');
    return a ? txt(a) : '';
  }
  function signature() { const t = pickTable(); if (!t) return ''; const rs = bodyRows(t); return rs.length + '|' + (rs[0] ? txt(rs[0]) : '') + '|' + (rs.length ? txt(rs[rs.length - 1]) : '') + '|' + activePage(); }
  function busy() { return [...D.querySelectorAll('.el-loading-mask,.ant-spin-spinning,.ivu-spin-fix,.n-spin--spinning,.vxe-loading.is--visible')].some(vis); }
  const isDis = el => el.disabled || el.getAttribute('aria-disabled') === 'true' || /(^|\s|-)disabled/.test(el.className) || !!el.closest('.disabled,[aria-disabled=true],.is-disabled');
  // Structural evidence only: a full hash/UUID in a record link is stable when timestamps change.
  // Ambiguous links, repeated identifiers and ordinary tables keep the legacy rules.
  function recordKey(value) {
    const s = String(value || '').replace(/\s+/g, '');
    const isKey = v => /^(?:[a-f0-9]{32,64}|[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})$/i.test(v);
    if (isKey(s)) return s.toLowerCase();
    if (!/^(?:https?:\/\/|\/|\.{1,2}\/)/i.test(s)) return null;
    try {
      const u = new URL(s, TB.base || location.href);
      if (!/^https?:$/.test(u.protocol)) return null;
      const keys = u.pathname.split('/').filter(isKey);
      return keys.length === 1 ? keys[0].toLowerCase() : null;
    } catch (e) { return null; }
  }
  function recordIds(t) {
    if (!t || t.tagName !== 'TABLE' || TB.teach?.kind === 'repeat') return null;
    const rs = bodyRows(t);
    if (!rs.length) return null;
    const ids = rs.map(r => {
      const links = [...new Set([...r.querySelectorAll('a')].map(a => recordKey(seenTxt(a)) || (a.getAttribute('href') && !/^(?:#|javascript:)/i.test(a.getAttribute('href')) ? recordKey(a.href) : null)).filter(Boolean))];
      return links.length === 1 ? links[0] : null;
    });
    return ids.every(Boolean) && new Set(ids).size === ids.length ? ids : null;
  }
  function recordSeen() {
    const ids = new Set();
    for (const row of TB.rows) for (const v of row) {
      const key = recordKey(v); if (key) ids.add(key);
    }
    return ids;
  }
  function recordPage(t) {
    for (let box = t?.parentElement, i = 0; box && i < 6; box = box.parentElement, i++) {
      const active = box.querySelectorAll('.el-pager .is-active,.el-pager .active,.ant-pagination-item-active,.ivu-page-item-active,.n-pagination-item--active,.arco-pagination-item-active,.pagination .active,[aria-current=page]');
      if (active.length === 1 && /^\d+$/.test(txt(active[0]))) return txt(active[0]);
      if (active.length > 1) return '';
    }
    return '';
  }
  function findNext(root) {
    const live = !root; root = root || D;
    if (TB.teach) {
      if (TB.teach.next === '' && !TB.teach.auto) return null;
      if (TB.teach.next) {
      let e = root.querySelector(TB.teach.next);
      // the pager may shift (more numbers, "...54" etc.), so the remembered position can point at another button: check its text
      if (e && TB.teach.nextText && txt(e) !== TB.teach.nextText) e = null;
      // a page-number button ("3", "...54") is never the taught next button unless it was taught as one
      if (e && /^[.…]*\s*\d+$/.test(txt(e)) && !/^[.…]*\s*\d+$/.test(TB.teach.nextText || '')) e = null;
      if (!e && TB.teach.nextText) e = [...root.querySelectorAll(TB.teach.nextTag)].find(x => txt(x) === TB.teach.nextText && !mine(x));
      if (e && live && !vis(e)) return null;
      if (e) return e;
      }
    }
    const t = TB.table, tr = live && t && t.isConnected ? t.getBoundingClientRect() : { left: 0, bottom: 0, width: W };
    const sel = '.el-pagination .btn-next,.ant-pagination-next,.ivu-page-next,.arco-pagination-item-next,.n-pagination-item--button:last-child,.t-pagination__btn-next,.layui-laypage-next,.semi-page-next,a[rel=next],li.next>a,.pagination .next,[aria-label="Next page"],[aria-label="下一页"],[title="下一页"],[title="Next Page"],[title="Next page"]';
    let c = [...root.querySelectorAll(sel)];
    if (!c.length) c = [...root.querySelectorAll('a,button,li,span')].filter(e => e.children.length <= 1 && /^(下一页|下页|后一页|next|next page|next ›|›|»|>|→|▶|►|▸|❯|〉|>>|加载更多|查看更多|显示更多|更多|load more|show more|more)$/i.test(txt(e)));
    c = c.filter(e => !mine(e) && (!live || vis(e)));
    if (!c.length) return null;
    c = c.map(inner);
    if (!live) return c[0];
    const score = e => { const r = e.getBoundingClientRect(); return Math.abs(r.top - tr.bottom) + Math.abs(r.left - (tr.left + tr.width / 2)) * .2 + (r.top < tr.bottom - 5 ? 2000 : 0); };
    c.sort((a, b) => score(a) - score(b));
    return c[0];
  }
  // Page number written in a URL: ?page=3, ?page_num=3, ?p=3, /index-3.htm, /page/3 ...
  function urlPage(u) {
    const m = u.match(/[?&](?:page|page_num|pagenum|pageno|pageindex|pn|p|pg|currentpage)=(\d+)/i) || u.match(/(?:[-_/]page[-_/]?|[-_/])(\d+)(?:\.s?html?|\/)?(?:[?#]|$)/i);
    return m ? +m[1] : null;
  }
  // Some sites' "next" points back at page 1 (or the current page). Then use the numbered link for the following page.
  function fixNext(u, n, base) {
    if (!u) return u;
    const nx = urlPage(u), cur = urlPage(base) || 1;
    if (nx == null || nx > cur) return u;
    const root = n.ownerDocument || D, want = String(cur + 1);
    for (let box = n.parentElement, i = 0; box && i < 4; box = box.parentElement, i++) {
      const a = [...box.querySelectorAll('a[href]')].find(e => txt(e) === want);
      if (a) { const v = linkOf(a, base); if (v && urlPage(v) === cur + 1) return v; }
    }
    for (const e of root.querySelectorAll('a[href]')) { if (txt(e) !== want) continue; const v = linkOf(e, base); if (v && urlPage(v) === cur + 1) return v; }
    return u;
  }
  function linkOf(n, base) {
    const a = n.closest('a[href]') || n.querySelector('a[href]');
    if (!a) return null;
    const h = a.getAttribute('href');
    if (!h || h[0] === '#' || /^javascript:/i.test(h)) return null;
    try { const u = new URL(h, base); return u.origin === location.origin && u.href.split('#')[0] !== base.split('#')[0] ? u.href : null; } catch (e) { return null; }
  }
  function docTable(doc) {
    if (TB.teach) { const t = doc.querySelector(TB.teach.table); if (t) return t; }
    const same = t => { const h = headers(t); return TB.cols && TB.cols.every(c => /^列\d+$/.test(c) || h.includes(c)); };
    const c = [...doc.querySelectorAll('table')].filter(t => !t.closest(FIXED) && bodyRows(t).length).sort((a, b) => (same(b) - same(a)) || bodyRows(b).length - bodyRows(a).length);
    return c[0] || null;
  }
  // Signs that this is already the last page, so the spider doesn't need to press "next" again.
  const TOTRE = /(?:共|总共|合计|总计|total(?:\s+of)?)\s*[:：]?\s*([\d,]+)(?![\d,])(?!\s*(?:页|pages?\b))/i;
  function outsideText(box, skip) {
    const w = (box.ownerDocument || D).createTreeWalker(box, NodeFilter.SHOW_TEXT); let out = '', t;
    while ((t = w.nextNode()) && out.length < 3000) if (!skip || !skip.contains(t)) out += t.data + ' ';
    return out;
  }
  function lastHint(n) {
    const t = TB.table;
    for (let box = n.parentElement, i = 0; box && i < 4; box = box.parentElement, i++) {
      const nums = [...box.querySelectorAll('a,button,li,span,div')].filter(e => /^\d{1,5}$/.test(txt(e)) && ![...e.children].some(c => txt(c) === txt(e)));
      if (nums.length < 2) continue;
      const act = nums.find(e => (e.getAttribute('aria-current') || 'false') !== 'false' || /(^|[\s_-])(active|current|selected|on)([\s_-]|$)/i.test(((e.className && e.className.baseVal == null ? e.className : '') + ' ' + ((e.parentElement && typeof e.parentElement.className === 'string') ? e.parentElement.className : ''))));
      if (!act) continue;
      const max = Math.max(...nums.map(e => +txt(e))), cur = +txt(act);
      // only trust the highlighted number when it matches the page we are actually on
      if (TB.page === 1) TB.pg0 = cur;
      if (TB.pg0 == null || cur !== TB.pg0 + TB.page - 1) break;
      if (cur >= max) return `已经是最后一页（第 ${cur} 页），不用再翻`;
      break;
    }
    const boxes = [];
    for (let b = n.parentElement, i = 0; b && i < 4; b = b.parentElement, i++) boxes.push([b, null]);
    if (t && t.isConnected) for (let b = t.parentElement, i = 0; b && i < 3; b = b.parentElement, i++) boxes.push([b, t]);
    for (const [b, skip] of boxes) {
      const m = TOTRE.exec(outsideText(b, skip));
      if (m) { const tot = +m[1].replace(/,/g, ''); if (tot > 0 && TB.rows.length >= tot) return `页面显示共 ${tot} 条，已全部采到`; if (tot > 0) break; }
    }
    return '';
  }
  function decideNext() {
    const pm = $('pm').value;
    if (pm === 'none') { finish('只采当前页，已完成'); return false; }
    if (pm === 'scroll') return 'scroll';
    if (TB.page >= (+$('mp').value || 1)) { finish(`已到页数上限 ${TB.page} 页`); return false; }
    const liveN = findNext(), n = TB.doc ? findNext(TB.doc) : liveN;
    if (!n && pm === 'auto' && !TB.doc && TB.page === 1) { TB.probe = true; TB.round = 0; return 'scroll'; }
    if (!n) { finish(pm === 'next' ? '没找到"下一页"按钮，可以试试「滚动加载」或「教一次」' : `没有下一页了，共 ${TB.page} 页`, pm === 'next'); return false; }
    if (isDis(n)) { finish(`没有下一页了，共 ${TB.page} 页`); return false; }
    const lh = lastHint(n);
    if (lh) { finish(lh); return false; }
    if (LOADMORE.test(txt(n)) && !TB.doc && TB.teach?.kind !== 'table') { $('pm').value = 'scroll'; unitLabel(); note('发现「加载更多」：改用滚动方式采集（需要时会自动点它），这样虚拟列表也不会漏'); TB.lm = inner(n); TB.round = 0; return 'scroll'; }
    const a = n.closest('a');
    const reloady = (n.type === 'submit' && n.form) || (a && /^javascript:.*(__doPostBack|submit)/i.test(a.getAttribute('href') || '')) || /__doPostBack|\.submit\(|location\.(reload|href)/.test((n.getAttribute('onclick') || '') + (a ? a.getAttribute('onclick') || '' : ''));
    if (reloady) TB.frameMode = true;
    TB.nextUrl = TB.frameMode ? null : fixNext(linkOf(n, TB.base || location.href), n, TB.base || location.href);
    TB.frameNext = n;
    TB.next = TB.doc ? liveN : n;
    return true;
  }
  function pressBg() {
    TB.phase = 'loading';
    const url = TB.nextUrl;
    info(`后台读取第 ${TB.page + 1} 页…`);
    fetch(url, { credentials: 'include' }).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }).then(html => {
      if (!alive) return;
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const nt = docTable(doc);
      if (!nt) return finish(`第 ${TB.page + 1} 页里没找到表格`, 1);
      swapIn(nt, doc);
      TB.doc = doc; TB.base = url; TB.page++;
      if (TB.running) harvest(); else TB.phase = 'idle';
    }).catch(e => finish('后台读取失败：' + e.message + '，可改用整页翻页后再点书签续采', 1));
  }
  function urlOf(c, r) {
    const okA = e => !/\/cdn-cgi\/l\/email-protection/.test(e.getAttribute('href') || '') && !e.closest(SRSEL);
    let a = c.matches('a[href]') && okA(c) ? c : [...c.querySelectorAll('a[href]')].find(okA);
    if (!a) { const p = c.closest('a[href]'); if (p && r.contains(p) && okA(p)) a = p; }
    if (!a) return '';
    const h = a.getAttribute('href');
    if (!h || (h[0] === '#' && h[1] !== '/' && h[1] !== '!') || /^(javascript|mailto|tel):/i.test(h)) return '';
    try { return new URL(h, TB.base || location.href).href; } catch (e) { return ''; }
  }
  const rowData = r => { const cs = rowCells(r), t = cs.map(c => full(c, r)), u = cs.map(c => urlOf(c, r)); for (const im of rowImgs(r)) { t.push(im.u); u.push(''); } return { t, u }; };
  // Image address of an <img> (or a background-image), skipping lazy-load placeholders and tiny icons.
  const IMGATTR = ['data-src', 'data-original', 'data-lazy-src', 'data-url', 'data-lazy', 'lazy-src'];
  function imgUrl(el) {
    let u = '';
    if (el.tagName === 'IMG') {
      for (const a of IMGATTR) { const v = el.getAttribute(a); if (v && !/^data:/.test(v)) { u = v; break; } }
      if (!u) u = el.currentSrc || el.getAttribute('src') || '';
      if (!u || /^data:/.test(u)) { const ss = el.getAttribute('srcset') || el.getAttribute('data-srcset') || ''; const last = ss.split(',').pop().trim().split(/\s+/)[0]; if (last) u = last; }
    } else {
      const m = (el.style.backgroundImage || '').match(/url\(["']?([^"')]+)["']?\)/); if (m) u = m[1];
    }
    if (!u || /^data:/.test(u)) return '';
    try { return new URL(u, TB.base || location.href).href; } catch (e) { return ''; }
  }
  function rowImgs(r) {
    if (!$('im').checked) return [];
    const live = r.ownerDocument === D, out = [];
    for (const el of r.querySelectorAll('img,[style*="background-image"]')) {
      if (live) { const b = el.getBoundingClientRect(); if (b.width && b.height && (b.width < 40 || b.height < 40)) continue; }
      else { const w = +el.getAttribute('width') || 99, h = +el.getAttribute('height') || 99; if (w < 40 || h < 40) continue; }
      const u = imgUrl(el); if (u && !out.some(o => o.u === u)) out.push({ el, u });
    }
    return out;
  }
  function gridRows(rows) {
    const out = [], carry = [];
    for (const r of rows) {
      const t = [], u = [];
      let col = 0;
      const fill = () => { while (carry[col] && carry[col].n > 0) { t[col] = carry[col].t; u[col] = carry[col].u; carry[col].n--; col++; } };
      for (const c of rowCells(r)) {
        fill();
        const sv = seenTxt(c), im = !sv && rowImgs(c)[0], tv = im ? im.u : sv, uv = urlOf(c, r), cs = Math.max(1, c.colSpan || 1), rs = Math.max(1, c.rowSpan || 1);
        for (let k = 0; k < cs; k++) { t[col + k] = k ? '' : tv; u[col + k] = k ? '' : uv; if (rs > 1) carry[col + k] = { n: rs - 1, t: k ? '' : tv, u: k ? '' : uv }; }
        col += cs;
      }
      for (; col < carry.length; col++) if (carry[col] && carry[col].n > 0) { t[col] = carry[col].t; u[col] = carry[col].u; carry[col].n--; }
      out.push({ t, u });
    }
    return out;
  }
  const GENERIC = /^(text|item|cell|col|span|div|info|content|inner|wrap|wrapper|box|row|line|txt|desc)$/i;
  function relPath(leaf, row) {
    const parts = [];
    for (let e = leaf; e && e !== row; e = e.parentElement) {
      const cls = [...e.classList].find(goodCls);
      let p = e.tagName.toLowerCase() + (cls ? '.' + cls : '');
      const same = [...e.parentElement.children].filter(x => x.tagName === e.tagName && [...x.classList].find(goodCls) === cls);
      if (same.length > 1) p += ':' + same.indexOf(e);
      parts.unshift(p);
    }
    return parts.join('>');
  }
  function leafName(leaf, row) {
    for (let e = leaf; e && e !== row; e = e.parentElement) { const c = [...e.classList].find(c => /^[a-z][\w-]{1,24}$/i.test(c) && goodCls(c) && !GENERIC.test(c) && !/^(is-|el-|ant-|van-|ivu-|t-|n-|arco-)/.test(c)); if (c) return c; }
    return '';
  }
  // "Alice in Wonderland (Alice's ..." -> full text from title="" when the shown text is cut off
  function full(el, r) {
    const s = seenTxt(el);
    if (!/(\.\.\.|…)$/.test(s)) return s;
    const head = s.replace(/\s*(\.\.\.|…)$/, '');
    for (let e = el; e && e !== r.parentElement; e = e.parentElement) {
      const t = (e.getAttribute('title') || '').trim();
      if (t.length > head.length && t.startsWith(head.slice(0, 12))) return t;
    }
    const d = el.querySelector('[title]'), t = d && (d.getAttribute('title') || '').trim();
    return t && t.length > head.length && t.startsWith(head.slice(0, 12)) ? t : s;
  }
  function repeatData(r) {
    const t = [], u = [], seen = {}, ordList = [];
    let ord = 0;
    for (const leaf of rowCells(r)) {
      const lm0 = !leaf.closest('a,h1,h2,h3,h4,h5,h6') && txt(leaf).match(LBL), lm = lm0 && useLbl(lm0[1]) ? lm0 : null;
      let p = lm ? 'label:' + lm[1] : relPath(leaf, r);
      seen[p] = (seen[p] || 0) + 1;
      if (seen[p] > 1) p += '#' + seen[p];
      let i = TB.pathIdx.get(p);
      if (i == null) { i = TB.pathIdx.size; TB.pathIdx.set(p, i); TB.pathName[i] = lm ? lm[1] : leafName(leaf, r); TB.pathTag[i] = leaf.tagName; TB.pathPos[i] = [0, 0]; }
      (TB.pathPos[i] = TB.pathPos[i] || [0, 0])[0] += ord++; TB.pathPos[i][1]++; if (!ordList.includes(i)) ordList.push(i);
      t[i] = (t[i] ? t[i] + ' ' : '') + full(leaf, r);
      u[i] = u[i] || urlOf(leaf, r);
    }
    for (const im of rowImgs(r)) {
      let p = 'img:' + relPath(im.el, r);
      seen[p] = (seen[p] || 0) + 1; if (seen[p] > 1) p += '#' + seen[p];
      let i = TB.pathIdx.get(p);
      if (i == null) { i = TB.pathIdx.size; TB.pathIdx.set(p, i); TB.pathName[i] = '图片'; TB.pathTag[i] = 'IMG'; TB.pathPos[i] = [0, 0]; }
      (TB.pathPos[i] = TB.pathPos[i] || [0, 0])[0] += ord++; TB.pathPos[i][1]++; if (!ordList.includes(i)) ordList.push(i);
      t[i] = im.u; u[i] = u[i] || urlOf(im.el, r);
    }
    ordList.forEach((a, x) => { for (const b of ordList.slice(x + 1)) TB.pre[a + '>' + b] = (TB.pre[a + '>' + b] || 0) + 1; });
    return { t, u, o: ordList };
  }
  let useLbl = () => false;
  function extract(rows) {
    if (TB.teach && TB.teach.kind === 'repeat') {
      const cnt = {};
      for (const r of rows) { const seenL = new Set(); for (const leaf of rowCells(r)) { const m = txt(leaf).match(LBL); if (m) seenL.add(m[1]); } for (const l of seenL) cnt[l] = (cnt[l] || 0) + 1; }
      const need = Math.max(2, Math.ceil(rows.length * .2));
      useLbl = l => { if (TB.knownLbl.has(l)) return true; if (l.length <= 6 && !/[\s,，。.!！?？#@]/.test(l) && (cnt[l] || 0) >= need) { TB.knownLbl.add(l); return true; } return false; };
      return rows.map(repeatData);
    }
    if (rows[0] && rows[0].tagName === 'TR') return gridRows(rows);
    return rows.map(rowData);
  }
  const LBL = /^([^：:\d\s][^：:\d]{0,7})[：:](?!\/\/)\s*/;
  function nameCol(i, vals, hs) {
    if (hs[i]) return { name: hs[i], strip: '' };
    const vs = vals.map(v => v.t[i]).filter(Boolean), cnt = {};
    for (const v of vs) { const m = v.match(LBL); if (m) cnt[m[1]] = (cnt[m[1]] || 0) + 1; }
    const top = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0];
    if (top && top[1] >= Math.max(1, vs.length * .6)) return { name: top[0], strip: top[0] };
    if (TB.pathName[i]) return { name: TB.pathName[i], strip: '' };
    return { name: guessName(i, vs), strip: '' };
  }
  function guessName(i, vs) {
    const tag = TB.pathTag[i] || '', all = re => vs.length && vs.every(v => re.test(v)), distinct = new Set(vs).size;
    if (all(/^[A-Z]{1,8}[-_]?\d[\w-]*$/i)) return '编号';
    if (all(/^\d{4}[-/.年]\d{1,2}[-/.月]\d{1,2}/)) return '时间';
    if (all(/^[¥$€￥]?\s?-?[\d,]+(\.\d+)?\s?(元|万|USDT)?$/)) return '数值';
    if (tag === 'A' || /^H[1-6]$/.test(tag)) return '标题';
    if (tag === 'BUTTON') return '操作';
    if (tag === 'P') return '描述';
    if (distinct <= 6 && vs.length >= 4 && (distinct <= 3 || distinct <= vs.length / 2)) return TB.colMap && TB.colMap.some(c => c.name === '状态') ? '标签' : '状态';
    return '列' + (i + 1);
  }
  function uniqName(n) { let x = n, k = 2; while (TB.colMap.some(c => c.name === x)) x = n + '_' + k++; return x; }
  function addCol(i, k, vals, hs) {
    if (k === 't') { const o = nameCol(i, vals, hs); TB.colMap.push({ i, k, name: uniqName(o.name), strip: o.strip, g: !hs[i] && !o.strip && !TB.pathName[i] }); }
    else { const base = TB.colMap.find(c => c.i === i && c.k === 't'); TB.colMap.push({ i, k, name: uniqName((base ? base.name : '列' + (i + 1)) + '_链接') }); }
  }
  function resetCols() { TB.cols = null; TB.colMap = null; TB.pathIdx = new Map(); TB.pathName = []; TB.pathTag = []; TB.pathPos = []; TB.knownLbl = new Set(); TB.pre = {}; TB.hdr = {}; }
  function syncCols() { TB.cols = TB.colMap.map(c => c.name); TB.hdr = {}; for (const c of TB.colMap) if (c.k === 't') TB.hdr[c.i] = c.name; }
  function initCols(vals, hs) {
    TB.colMap = [];
    const wantUrl = $('lk').checked, n = Math.max(hs.length, ...vals.map(v => v.t.length), 0);
    const order = [...Array(n).keys()];
    if (TB.teach && TB.teach.kind === 'repeat') {
      const pre = {};
      for (const v of vals) if (v.o) v.o.forEach((a, x) => { for (const b of v.o.slice(x + 1)) pre[a + '>' + b] = (pre[a + '>' + b] || 0) + 1; });
      const av = i => TB.pathPos[i] && TB.pathPos[i][1] ? TB.pathPos[i][0] / TB.pathPos[i][1] : i;
      const before = (a, b) => (pre[a + '>' + b] || 0) - (pre[b + '>' + a] || 0);
      const out = [];
      for (const i of order.sort((a, b) => av(a) - av(b))) { let k = out.length; while (k > 0 && before(i, out[k - 1]) > 0) k--; out.splice(k, 0, i); }
      order.splice(0, order.length, ...out);
    }
    for (const i of order) {
      const any = vals.some(v => v.t[i]);
      if (!hs[i] && !any) continue;
      addCol(i, 't', vals, hs);
      if (wantUrl && vals.some(v => v.u[i]) && !TB.colMap.some(c => c.k === 'u' && vals.every(v => (v.u[c.i] || '') === (v.u[i] || '')))) addCol(i, 'u', vals, hs);
    }
    syncCols();
  }
  function growCols(vals) {
    let grew = false;
    const wantUrl = TB.colMap.some(c => c.k === 'u') || $('lk').checked;
    for (const v of vals) {
      v.t.forEach((x, i) => { if (x && !TB.colMap.some(c => c.i === i && c.k === 't')) { addCol(i, 't', vals, []); grew = true; } });
      if (wantUrl) v.u.forEach((x, i) => { if (x && !TB.colMap.some(c => c.i === i && c.k === 'u') && !TB.colMap.some(c => c.k === 'u' && (v.u[c.i] || '') === x)) { addCol(i, 'u', vals, []); grew = true; } });
    }
    if (grew) syncCols();
  }
  const keyCounts = rows => { const m = new Map(); for (const r of rows) { const k = rowKey(r); m.set(k, (m.get(k) || 0) + 1); } return m; };
  const rowKey = row => { let n = row.length; while (n && !row[n - 1]) n--; return row.slice(0, n).join('\u0001'); };
  function tidyCols() {
    if (!(TB.teach && TB.teach.kind === 'repeat') || !TB.colMap || !TB.rows.length) return;
    const old = TB.colMap, ts = old.map((c, j) => [c, j]).filter(([c]) => c.k === 't');
    const av = i => TB.pathPos[i] && TB.pathPos[i][1] ? TB.pathPos[i][0] / TB.pathPos[i][1] : i;
    const before = (a, b) => (TB.pre[a + '>' + b] || 0) - (TB.pre[b + '>' + a] || 0);
    const ord = [];
    for (const e of ts.sort((x, y) => av(x[0].i) - av(y[0].i))) { let k = ord.length; while (k > 0 && before(e[0].i, ord[k - 1][0].i) > 0) k--; ord.splice(k, 0, e); }
    const perm = [];
    for (const [c, j] of ord) { perm.push(j); const uj = old.findIndex(x => x.k === 'u' && x.i === c.i); if (uj >= 0) perm.push(uj); }
    old.forEach((c, j) => { if (!perm.includes(j)) perm.push(j); });
    const nm = perm.map(j => ({ ...old[j] }));
    TB.colMap = [];
    for (let x = 0; x < nm.length; x++) {
      const c = nm[x];
      if (c.k === 't' && c.g) { const vs = TB.rows.map(r => r[perm[x]]).filter(Boolean); c.name = guessName(c.i, vs.slice(-500)); }
      if (c.k === 'u') { const base = TB.colMap.find(y => y.k === 't' && y.i === c.i); if (base) c.name = base.name + '_链接'; }
      c.name = uniqName(c.name);
      TB.colMap.push(c);
    }
    const same = perm.every((j, x) => j === x) && TB.colMap.every((c, x) => c.name === old[x].name);
    if (same) return;
    TB.rows = TB.rows.map(r => perm.map(j => r[j] == null ? '' : r[j]));
    TB.keys = keyCounts(TB.rows);
    syncCols();
  }
  function addVals(vals) {
    growCols(vals);
    // Exact duplicates only, counted as a multiset: identical rows on the same page are kept (they are separate
    // records); a row is skipped only if this batch has no more copies of it than already collected.
    const batch = [], cnt = new Map();
    for (const v of vals) {
      const row = TB.colMap.map(c => { let x = c.k === 't' ? v.t[c.i] : v.u[c.i]; x = x == null ? '' : x; if (c.strip && x.startsWith(c.strip)) x = x.replace(LBL, ''); return x; });
      if (!row.some(x => x)) continue;
      batch.push(row);
    }
    let added = 0;
    for (const row of batch) {
      const k = rowKey(row), n = (cnt.get(k) || 0) + 1;
      cnt.set(k, n);
      if (n <= (TB.keys.get(k) || 0)) continue;
      TB.keys.set(k, n); TB.rows.push(row); added++;
    }
    return added;
  }
  const rowsOf = vals => vals.map(v => TB.colMap.map(c => { let x = c.k === 't' ? v.t[c.i] : v.u[c.i]; x = x == null ? '' : x; if (c.strip && x.startsWith(c.strip)) x = x.replace(LBL, ''); return x; })).filter(r => r.some(x => x));
  // A whole page that is (almost) the same as data already collected: the site re-showed a page, e.g. the last one.
  function pageRepeat(vals) {
    const rs = rowsOf(vals);
    if (!rs.length || !TB.rows.length) return false;
    const old = new Set(TB.rows.slice(-2000).map(rowKey));
    const hit = rs.filter(r => old.has(rowKey(r)) || nearDup(r)).length;
    return hit >= Math.ceil(rs.length * .8);
  }
  // Same record re-read with a few changed cells (relative times, view counts, tracking params).
  function nearDup(row) {
    for (const r of TB.rows.slice(-400)) {
      let same = 0, tot = 0;
      for (let j = 0; j < Math.max(row.length, r.length); j++) { const a = row[j] || '', b = r[j] || ''; if (!a && !b) continue; tot++; if (a === b) same++; }
      if (tot && same / tot >= .85) return true;
    }
    return false;
  }
  function readMore() {
    const t = pickTable();
    if (!t || !TB.cols) return 0;
    const rows = bodyRows(t);
    if (fxOn()) {
      // the legs touch these rows (see hit); keep only rows near the screen to stay fast
      const near = rows.filter(r => { const b = r.getBoundingClientRect(); return b.bottom > -H * .5 && b.top < H * 1.5; });
      TB.cells = near.map(r => rowCells(r).map((c, i) => ({ c, r, col: (TB.hdr || [])[i] || '' }))).flat();
    } else for (const r of rows) markRow(r);
    return addVals(extract(rows));
  }
  // <div><button>Load More</button></div>: the wrapper has the same text, but only the inner button reacts to a click
  // click anything: elements without click() (e.g. SVG) get a synthetic click event
  function tap(el) {
    if (typeof el.click === 'function') return el.click();
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: Wn }));
  }
  function inner(e) {
    while (e && !/^(A|BUTTON|INPUT)$/.test(e.tagName)) {
      // only step into ordinary page elements (an <svg> icon has no click())
      const k = [...e.children].find(c => typeof c.click === 'function' && !/^(SVG|I|IMG|USE|PATH)$/i.test(c.tagName) && (txt(c) && txt(c) === txt(e) || /^(A|BUTTON)$/.test(c.tagName)));
      if (!k) break; e = k;
    }
    return e;
  }
  const LOADMORE = /^(加载更多|查看更多|显示更多|更多|load more|show more|more)$/i;
  const findLoadMore = () => {
    if (TB.lm && TB.lm.isConnected && vis(TB.lm) && !isDis(TB.lm)) return TB.lm;
    const c = [...D.querySelectorAll('button,a,span,div,li')].filter(e => e.children.length <= 1 && LOADMORE.test(txt(e)) && !mine(e) && vis(e) && !isDis(e)).map(inner);
    // the one closest below the list
    const tb = TB.table && TB.table.isConnected ? TB.table.getBoundingClientRect().bottom : 0;
    c.sort((a, b) => Math.abs(a.getBoundingClientRect().top - tb) - Math.abs(b.getBoundingClientRect().top - tb));
    return c[0];
  };
  function scroller() {
    for (let e = TB.table; e && e !== D.body && e !== D.documentElement; e = e.parentElement) {
      const st = getComputedStyle(e);
      if (/(auto|scroll|overlay)/.test(st.overflowY) && e.scrollHeight > e.clientHeight + 5) return e;
    }
    return D.scrollingElement || D.documentElement;
  }
  const noMore = () => { const sc = scroller(), root = sc === D.scrollingElement || sc === D.documentElement ? D.body : sc; return /(没有更多|已经到底|到底了|已加载全部|没有更多数据|no more|end of (the )?(list|results)|you.ve reached the end)/i.test((root.innerText || '').slice(-3000)); };
  function say(m) {
    const lg = $('lg'), d = D.createElement('div'), t = new Date(), z = n => String(n).padStart(2, '0');
    const i = D.createElement('i'); i.textContent = `${z(t.getHours())}:${z(t.getMinutes())}:${z(t.getSeconds())}`;
    d.append(i, String(m)); if (/^✓/.test(m)) d.className = 'ok';
    const atEnd = lg.scrollTop + lg.clientHeight >= lg.scrollHeight - 8;
    lg.append(d); while (lg.children.length > 300) lg.firstChild.remove();
    if (atEnd) lg.scrollTop = lg.scrollHeight;
  }
  function pulse() {
    const n = $('nt'); n.classList.remove('pulse', 'first'); void n.offsetWidth;
    let first = false; try { first = !localStorage.getItem('wcSpiderSeenTip'); localStorage.setItem('wcSpiderSeenTip', '1'); } catch (e) {}
    n.classList.add('pulse'); if (first) n.classList.add('first');
    $('bx').scrollTop = 0;
  }
  function note(m) { const n = $('nt'); n.textContent = m; n.classList.toggle('on', !!m); }
  // Scroll smoothly so the spider can walk down with the page.
  function glide(sc, win, dist) {
    return new Promise(res => {
      const y0 = win ? scrollY : sc.scrollTop, sp = $('spd').value, v = sp === 'turbo' ? 2.6 : sp === 'fast' ? 1.3 : .6, cap = sp === 'turbo' ? 1100 : sp === 'fast' ? 2200 : Math.max(1800, dist / 1.4), dur = Math.max(220, Math.min(dist / v, cap)), t0 = performance.now(); let lr = t0;
      const f = now => {
        if (!alive) return res();
        const u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, y = y0 + dist * e;
        if (win) scrollTo({ top: y, behavior: 'instant' }); else sc.scrollTop = y;
        if (now - lr > 350) { lr = now; readMore(); }
        if (u < 1) requestAnimationFrame(f); else res();
      };
      requestAnimationFrame(f);
    });
  }
  async function scrollStep() {
    TB.phase = 'loading';
    TB.round = (TB.round || 0) + 1;
    if (TB.round > (+$('mp').value || 1)) return finish(`已到滚动次数上限 ${TB.round - 1} 次`);
    const sc = scroller(), win = sc === D.scrollingElement || sc === D.documentElement;
    const before = TB.rows.length, h0 = sc.scrollHeight, wasBottom = (win ? scrollY + innerHeight : sc.scrollTop + sc.clientHeight) >= sc.scrollHeight - 4;
    const vh = win ? innerHeight : sc.clientHeight, vbot = win ? innerHeight : sc.getBoundingClientRect().bottom;
    const rs = TB.table && TB.table.isConnected ? bodyRows(TB.table) : [], lastRow = rs[rs.length - 1];
    const gap = lastRow ? lastRow.getBoundingClientRect().bottom - vbot : 0;
    const jump = gap > 60;
    const step = jump ? gap + 20 : Math.max(200, vh * .85);
    const p0 = win ? scrollY : sc.scrollTop;
    if (fxOn()) await glide(sc, win, step); else if (win) scrollBy({ top: step, behavior: 'instant' }); else sc.scrollTop += step;
    if (!alive) return;
    // Didn't move, or the last row is still below the screen (list sits in a scroll box we didn't find): let the browser scroll every box needed.
    if (lastRow && lastRow.isConnected && ((win ? scrollY : sc.scrollTop) === p0 || lastRow.getBoundingClientRect().bottom > innerHeight + 60)) lastRow.scrollIntoView({ block: 'end', behavior: 'instant' });
    if (jump) say(`跳到已加载的最后一条（下方还有 ${Math.round(gap)}px 已加载内容）`);
    const t0 = performance.now(); let grewAt = 0, clicked = false;
    while (performance.now() - t0 < (jump ? 900 : wasBottom ? 2000 : 3500)) {
      await new Promise(r => setTimeout(r, 150));
      if (!alive) return;
      readMore();
      if ((TB.rows.length > before || sc.scrollHeight > h0) && !grewAt) grewAt = performance.now();
      if (!grewAt && !clicked && performance.now() - t0 > (jump ? 500 : 900)) { const lm = findLoadMore(); if (lm) { clicked = true; tap(lm); } }
      if (grewAt && performance.now() - grewAt > 300 && !busy()) break;
    }
    readMore();
    const added = TB.rows.length - before, bottom = (win ? scrollY + innerHeight : sc.scrollTop + sc.clientHeight) >= sc.scrollHeight - 4;
    TB.idle = added || sc.scrollHeight > h0 ? 0 : (TB.idle || 0) + (bottom ? 1 : 0);
    if (TB.probe) {
      if (!added && sc.scrollHeight <= h0) {
        if (!bottom && TB.round < 8) { TB.phase = 'scroll'; TB.t = 0; return; }
        TB.probe = false;
        return finish('没有下一页，滚到底也没有新内容，采集结束');
      }
      TB.probe = false;
      $('pm').value = 'scroll'; unitLabel();
      note('没找到"下一页"，但往下滚出现了新内容：已自动切换为「滚动加载」');
    }
    save(); preview();
    info(`滚动第 ${TB.round} 次，新增 ${added} 行`);
    if (noMore() && !added) return finish(`页面提示没有更多了，共滚动 ${TB.round} 次`);
    if (TB.idle >= 2) return finish(`滚到底了，共滚动 ${TB.round} 次`);
    if (!TB.running) { TB.phase = 'idle'; return; }
    TB.phase = 'scroll'; TB.t = Math.max(0, +$('gp').value || 0);
  }
  function harvest() {
    silks.length = 0; eatShow();
    const t = pickTable();
    if (!t) return finish('没找到表格', 1);
    const rows = bodyRows(t);
    const vals = extract(rows);
    if (!TB.cols) initCols(vals, headers(t));
    const txids = recordIds(t), seen = txids ? recordSeen() : null;
    // Clicked "next" but got the same rows: the click may not have landed (live pages re-draw the pager). Try again before calling it the last page.
    if (!txids && TB.page > 1 && rows.length && TB.phase !== 'scroll' && !TB.nextUrl && !TB.frameMode && (TB.retry || 0) < 2 && pageRepeat(vals)) {
      const f = findNext();
      if (f && !isDis(f)) { TB.retry = (TB.retry || 0) + 1; TB.page--; TB.next = f; info(`第 ${TB.page + 1} 页的数据和已采的相同，可能没翻成功，再点一次下一页（第 ${TB.retry} 次重试）`); TB.phase = 'wait'; TB.t = .3; return; }
    }
    if (!txids && TB.page > 1 && rows.length && TB.phase !== 'scroll' && pageRepeat(vals)) { info(`第 ${TB.page} 页：${rows.length} 行，与已采数据基本相同`); return finish('翻到的页面和已采过的数据基本相同，判断已经是最后一页'); }
    if (txids && txids.every(id => seen.has(id)) && TB.page > 1) return finish('记录标识全部重复，尚未确认采集完整；请检查网页分页后继续', 1);
    const added = addVals(txids ? vals.filter((v, i) => { const id = txids[i]; if (seen.has(id)) return false; seen.add(id); return true; }) : vals);
    if (added) TB.retry = 0;
    TB.way = rows.map(el => ({ el, done: false }));
    TB.cells = rows.map(r => rowCells(r).map((c, i) => ({ c, r, col: (TB.hdr || [])[i] || '' }))).flat();
    TB.phase = $('spd').value === 'turbo' || !fxOn() ? 'turbo' : 'scan';
    save();
    info(`第 ${TB.page} 页：${rows.length} 行，新增 ${added} 行`);
    preview();
  }
  function stats() {
    const sc = $('pm').value === 'scroll';
    $('kpl').textContent = sc ? '滚动次数' : '当前页';
    $('kp').textContent = sc ? (TB.round || 0) : (TB.rows.length || TB.running ? TB.page : 0);
    $('kr').textContent = TB.rows.length; $('kc').textContent = TB.cols ? TB.cols.length : 0;
  }
  function info(m) { stats(); say(`${m} · 共 ${TB.rows.length} 行 × ${TB.cols ? TB.cols.length : 0} 列`); }
  function preview() {
    stats();
    if (!TB.cols) { $('pv').innerHTML = ''; return; }
    tidyCols();
    const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const last = TB.rows.slice(-5);
    $('pv').innerHTML = '<table><tr>' + TB.cols.map(c => `<th title="${e(c)}">${e(c)}</th>`).join('') + '</tr>' + last.map(r => '<tr>' + TB.cols.map((_, j) => { const v = r[j] == null ? '' : r[j]; return `<td title="${e(v)}">${e(v)}</td>`; }).join('') + '</tr>').join('') + '</table>';
  }
  function save(nav) { try { sessionStorage.setItem(KEY, JSON.stringify({ lbls: [...TB.knownLbl], colMap: TB.colMap, paths: [...TB.pathIdx], names: TB.pathName, tags: TB.pathTag, rows: TB.rows, page: TB.page, nav: !!nav, fm: TB.frameMode, path: location.pathname, tsig: listSig(), pos: TB.pathPos })); } catch (e) {} }
  // which list/table the data came from
  const listSig = () => TB.teach && TB.teach.kind === 'repeat' ? TB.teach.table + '|' + TB.teach.row + '|' + (TB.teach.sub || '') : (TB.table && TB.table.isConnected ? cssPath(TB.table) : '');
  const pagerOf = el => el && el.closest('.el-pagination,.ant-pagination,.ivu-page,.arco-pagination,.n-pagination,.layui-laypage,.pagination,.pager,.paging,nav,form');
  function swapIn(nt, doc) {
    const imp = D.importNode(nt, true);
    TB.table.replaceWith(imp);
    TB.table = imp;
    try {
      const lp = pagerOf(findNext()), dp = pagerOf(findNext(doc));
      if (lp && dp && lp.tagName === dp.tagName && !lp.contains(imp) && !dp.contains(nt)) lp.replaceWith(D.importNode(dp, true));
    } catch (e) {}
    TB.fx = { t: 1, page: TB.page + 1 };
    const o = imp.style.outline; imp.style.outline = '2px solid #3de0ff';
    setTimeout(() => { imp.style.outline = o; }, 700);
  }
  const fdoc = () => { try { const d = TB.frame.contentDocument; return d && d.readyState === 'complete' && d.location.href !== 'about:blank' ? d : null; } catch (e) { return null; } };
  const sigDoc = d => { const t = docTable(d); if (!t) return ''; const r = bodyRows(t); return r.length + '|' + (r[0] ? txt(r[0]) : '') + '|' + (r.length ? txt(r[r.length - 1]) : ''); };
  const until = (fn, ms) => new Promise((res, rej) => { const t0 = performance.now(); const iv = setInterval(() => { if (!alive) { clearInterval(iv); return rej(new Error('stopped')); } let ok = false; try { ok = fn(); } catch (e) {} if (ok) { clearInterval(iv); res(); } else if (performance.now() - t0 > ms) { clearInterval(iv); rej(new Error('timeout')); } }, 200); });
  async function pressFrame() {
    TB.phase = 'loading';
    try {
      if (!TB.frame) {
        info('打开隐藏窗口…');
        const f = D.createElement('iframe');
        f.style.cssText = 'position:fixed;left:-10000px;top:0;width:1280px;height:900px;opacity:0;pointer-events:none;border:0';
        f.src = location.href;
        D.body.appendChild(f); TB.frame = f;
        await until(() => fdoc() && docTable(fdoc()), 15000);
      }
      const d0 = fdoc();
      if (!d0) throw new Error('blocked');
      const n = findNext(d0);
      if (!n || isDis(n)) return finish(`没有下一页了，共 ${TB.page} 页`);
      const sig = sigDoc(d0);
      info(`隐藏窗口翻到第 ${TB.page + 1} 页…`);
      tap(n);
      await until(() => { const d = fdoc(); return d && (d !== d0 || sigDoc(d) !== sig) && docTable(d) && !busyIn(d); }, 20000);
      await new Promise(r => setTimeout(r, 250));
      const d = fdoc(), nt = docTable(d);
      if (!nt) return finish(`第 ${TB.page + 1} 页里没找到表格`, 1);
      swapIn(nt, d);
      TB.doc = d; TB.page++;
      if (TB.running) harvest(); else TB.phase = 'idle';
    } catch (e) {
      if (e.message === 'stopped') return;
      finish(e.message === 'blocked' || !fdoc() ? '这个网站禁止被嵌入隐藏窗口，只能每翻一页点一次书签' : '隐藏窗口翻页超时，停在第 ' + TB.page + ' 页', 1);
    }
  }
  const busyIn = d => [...d.querySelectorAll('.el-loading-mask,.ant-spin-spinning,.ivu-spin-fix,.n-spin--spinning')].some(e => e.style.display !== 'none');
  // Own implementation: some sites overwrite window.CSS, so CSS.escape cannot be relied on.
  function cssEsc(v) {
    const s = String(v), n = s.length; let out = '';
    for (let i = 0; i < n; i++) {
      const ch = s.charAt(i), c = s.charCodeAt(i);
      if (c === 0) { out += '\uFFFD'; continue; }
      if ((c >= 1 && c <= 31) || c === 127 || (i === 0 && c >= 48 && c <= 57) || (i === 1 && c >= 48 && c <= 57 && s.charCodeAt(0) === 45)) { out += '\\' + c.toString(16) + ' '; continue; }
      if (i === 0 && n === 1 && c === 45) { out += '\\' + ch; continue; }
      if (c >= 128 || c === 45 || c === 95 || (c >= 48 && c <= 57) || (c >= 65 && c <= 90) || (c >= 97 && c <= 122)) { out += ch; continue; }
      out += '\\' + ch;
    }
    return out;
  }
  function cssPath(el) {
    const doc = el.ownerDocument, ok = id => id && !/\d{3,}|[:\s]/.test(id);
    const parts = [];
    let e = el;
    while (e && e.nodeType === 1 && e !== doc.body && e !== doc.documentElement) {
      let p = e.tagName.toLowerCase();
      if (ok(e.id) && doc.querySelectorAll('#' + cssEsc(e.id)).length === 1) { parts.unshift('#' + cssEsc(e.id)); break; }
      const cls = [...e.classList].filter(c => goodCls(c) && !/^(disabled|ng-|router-link)|__[a-z0-9]{5,}$/i.test(c)).slice(0, 3);
      if (cls.length) p += '.' + cls.map(c => cssEsc(c)).join('.');
      const same = e.parentElement ? [...e.parentElement.children].filter(x => x.tagName === e.tagName) : [];
      if (same.length > 1) p += `:nth-of-type(${same.indexOf(e) + 1})`;
      parts.unshift(p);
      e = e.parentElement;
    }
    return parts.join(' > ');
  }
  function tableFromClick(el) {
    let t = el.closest('table');
    if (t && t.closest(FIXED)) {
      const root = t.closest(ROOTS);
      t = root && [...root.querySelectorAll('table')].find(x => !x.closest(FIXED) && x.tBodies.length && x.tBodies[0].rows.length) || t;
    }
    if (t && !t.tBodies.length) { const root = t.closest(ROOTS); t = root && [...root.querySelectorAll('table')].find(x => !x.closest(FIXED) && x.tBodies.length && x.tBodies[0].rows.length) || null; }
    if (t) return { kind: 'table', el: t };
    const g = el.closest('[role=grid],[role=table]');
    if (g) return { kind: 'table', el: g };
    for (let a = el; a && a.parentElement && a !== D.body; a = a.parentElement) {
      const sig = sigOf(a), sib = [...a.parentElement.children].filter(c => sigOf(c) === sig);
      if (sib.length >= 3 && a.textContent.trim()) return { kind: 'repeat', el: a.parentElement, row: sig };
    }
    return null;
  }
  const clickable = el => el.closest('a,button,[role=button],li,input[type=submit],input[type=button]') || el;
  function hoverOn(el, text) {
    if (!el) return spot(null);
    spot(el, teaching && teaching.step === 2 ? '#e8336d' : '#0a84ff', text || (teaching && teaching.step === 2 ? '下一页按钮' : ''));
  }
  const countOf = r => r.kind === 'repeat' ? [...r.el.children].filter(c => sigOf(c) === r.row).length : bodyRows(r.el).length;
  function teachStart() {
    if (TB.running || teaching) return;
    if (mode !== 'table') setMode('table');
    teaching = { step: 1 };
    note('教学 1/2：点一下表格（或列表）里的任意一格。Esc 取消'); pulse();
    addEventListener('mouseover', tOver, true); addEventListener('pointerdown', tBlock, true); addEventListener('mousedown', tBlock, true); addEventListener('mouseup', tBlock, true); addEventListener('click', tClick, true);
  }
  function teachEnd(msg) {
    hoverOn(null); teaching = null;
    removeEventListener('mouseover', tOver, true); removeEventListener('pointerdown', tBlock, true); removeEventListener('mousedown', tBlock, true); removeEventListener('mouseup', tBlock, true); removeEventListener('click', tClick, true);
    note(''); if (msg) say(msg);
    teachLabel();
  }
  const evMine = e => e.composedPath().includes(host);
  function tBlock(e) { if (teaching && !evMine(e)) { e.preventDefault(); e.stopImmediatePropagation(); } }
  function tOver(e) {
    if (!teaching || evMine(e)) return;
    if (teaching.step === 1) { const r = tableFromClick(e.target); hoverOn(r ? r.el : null, r ? (r.kind === 'repeat' ? `列表 · ${countOf(r)} 项 · 点击选中` : `表格 · ${countOf(r)} 行 · 点击选中`) : ''); }
    else hoverOn(clickable(e.target));
  }
  function tClick(e) {
    if (!teaching || evMine(e)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (teaching.step === 1) {
      const r = tableFromClick(e.target);
      if (!r) { note('这里没认出表格或重复的列表，换个地方点'); return; }
      teaching.kind = r.kind; teaching.table = cssPath(r.el); teaching.row = r.row || null;
      const n = r.kind === 'repeat' ? [...r.el.children].filter(c => sigOf(c) === r.row).length : bodyRows(r.el).length;
      teaching.step = 2; hoverOn(null);
      const nt = $('nt'); nt.textContent = `教学 2/2：认出 ${n} 行。现在点"下一页"按钮（翻页不会真的发生）。没有下一页就点 → `; nt.classList.add('on');
      const b = D.createElement('button'); b.textContent = '没有下一页'; b.onclick = () => finishTeach(null); nt.append(b); pulse();
      return;
    }
    finishTeach(clickable(e.target));
  }
  function finishTeach(nb) {
    const t = { kind: teaching.kind, table: teaching.table, row: teaching.row, next: nb ? cssPath(nb) : '', nextText: nb ? txt(nb) : '', nextTag: nb ? nb.tagName.toLowerCase() : '' };
    try { localStorage.setItem(TEACHKEY, JSON.stringify(t)); } catch (e) {}
    TB.teach = t; TB.table = null; resetCols();
    const tb = pickTable();
    teachEnd(tb ? `学会了！以后在这个页面会自动用这张${t.kind === 'repeat' ? '列表' : '表格'}${nb ? '和这个翻页按钮' : '（不翻页）'}。点「开始」` : '保存了，但现在没找到它，刷新后再试');
    if (tb) flash(tb);
  }
  function teachLabel() { $('tk').textContent = TB.teach ? (TB.teach.auto ? '● 没有表格，已按重复列表识别' : '● 已用教学设置') : ''; }
  function challenge() {
    try {
      const t = (D.title + ' ' + (D.body ? D.body.innerText.slice(0, 2000) : ''));
      return /just a moment|checking your browser|verify you are (a )?human|attention required|请稍候|安全验证|人机验证|滑动验证|captcha/i.test(t) || !!D.querySelector('iframe[src*="challenge"],iframe[src*="captcha"],iframe[src*="turnstile"],#challenge-form,.cf-challenge');
    } catch (e) { return false; }
  }
  function finish(m, bad) {
    setTimeout(eatShow, 1200);
    if (bad && challenge()) m = '遇到了验证页面（人机验证 / 安全检查），请先手动完成验证，再点「开始」继续 · ' + m;
    tidyCols(); preview(); TB.running = false; TB.phase = 'done'; target = null; save(); info((bad ? '⚠ ' : '✓ ') + m);
    if (bad) { if (FX('err')) TB.err = { t: 0 }; }
    else if (FX('web') && TB.rows.length) { silks.length = 0; webFx = { t: 0, n: TB.rows.length, c: TB.cols ? TB.cols.length : 0, p: $('pm').value === 'scroll' ? 0 : TB.page }; }
  }
  function markRow(el, touch) {
    // only a foot touching a row changes it (visual only; data is read separately)
    if (!touch) return;
    if (!el.isConnected || el.dataset.wcRow) return;
    touched.push([el, el.getAttribute('style')]);
    el.dataset.wcRow = '1'; el.dataset.wc = '1';
    if (FX('silk')) { silks.push(el); if (silks.length > 80) silks.shift(); }
    if (!FX('row')) return;
    el.style.boxShadow = 'inset 3px 0 0 #3de0ff'; el.style.background = 'rgba(61,224,255,.10)'; el.style.transition = 'none';
  }
  function afterScan() {
    const d = decideNext();
    if (!d) return;
    if (d === 'scroll') { TB.phase = 'scroll'; TB.t = 0; return; }
    if (TB.next && TB.next.isConnected && fxOn()) TB.phase = 'toNext'; else { TB.phase = 'wait'; TB.t = Math.max(0, +$('gp').value || 0); }
  }
  function press() {
    if (TB.nextUrl) return pressBg();
    if (TB.frameMode) return pressFrame();
    const txids = recordIds(TB.table);
    if (txids) return pressRecords(txids);
    // Wait for the rows themselves to change (not just the page number), then for them to settle.
    const rowsSig = () => { const t = TB.table && TB.table.isConnected ? TB.table : pickTable(); if (!t) return ''; const rs = bodyRows(t); return rs.length ? rs.length + '|' + txt(rs[0]) + '|' + txt(rs[rs.length - 1]) : ''; };
    const sig = rowsSig(), t0 = performance.now();
    TB.phase = 'loading';
    save(true);
    // pages that refresh themselves may have re-drawn the pager since the button was found: use the current one
    if (!TB.next || !TB.next.isConnected) { const f = findNext(); if (f) TB.next = f; }
    const n = TB.next;
    n.style.outline = '2px solid #ff4fa3';
    tap(n);
    let last = null, stable = 0;
    const iv = setInterval(() => {
      if (!alive) return clearInterval(iv);
      const now = performance.now(), cur = rowsSig();
      if (cur && cur !== sig && !busy() && now - t0 > 300) {
        stable = cur === last ? stable + 1 : 0; last = cur;
        if (stable >= 2) {
          clearInterval(iv); n.style.outline = '';
          TB.page++; if (alive && TB.running) harvest(); else TB.phase = 'idle';
        }
      } else { last = null; stable = 0; }
      if (now - t0 > 15000 && TB.phase === 'loading') { clearInterval(iv); n.style.outline = ''; finish(`翻页后 15 秒内表格数据没有变化，停在第 ${TB.page} 页`, 1); }
    }, 200);
  }
  function pressRecords(ids) {
    const before = [...ids].sort().join('|'), page = recordPage(TB.table), started = performance.now(), n = TB.next;
    TB.phase = 'loading'; save(true);
    n.style.outline = '2px solid #ff4fa3'; tap(n);
    let last = '', stableSince = 0;
    const iv = setInterval(() => {
      if (!alive || !TB.running || TB.phase !== 'loading') { clearInterval(iv); n.style.outline = ''; return; }
      const now = performance.now(), current = recordIds(pickTable()), pg = recordPage(TB.table);
      const sig = current ? [...current].sort().join('|') : '';
      const advanced = !page || !pg || +pg === +page + 1;
      if (sig && sig !== before && advanced && !busy()) {
        if (sig !== last) { last = sig; stableSince = now; }
        if (now - stableSince >= 300) { clearInterval(iv); n.style.outline = ''; TB.page++; harvest(); return; }
      } else { last = ''; stableSince = 0; }
      if (now - started > 15000) { clearInterval(iv); n.style.outline = ''; finish('翻页后 15 秒内未确认新的记录标识，尚未确认采集完整；请检查网页后继续', 1); }
    }, 100);
  }
  const TAPR = 78, TAPDUR = .5, TAPDOWN = .4;
  const btnXY = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2 + scrollX, y: r.top + r.height / 2 + scrollY }; };
  function tapTick(dt) {
    const tp = TB.tap;
    if (!tp) return;
    if (!(TB.phase === 'wait' || TB.phase === 'loading') || !TB.next || !TB.next.isConnected) {
      if (tp.leg) { tp.leg.fx = tp.bx; tp.leg.fy = tp.by; tp.leg.t = 1; }
      TB.tap = null; return;
    }
    const b = btnXY(TB.next); tp.bx = b.x; tp.by = b.y;
    let df = Math.atan2(b.y - S.y, b.x - S.x) - S.h; df = Math.atan2(Math.sin(df), Math.cos(df)); S.h += df * Math.min(1, dt * 6);
    if (!tp.leg && !tp.off) {
      // the front leg closest to the button does the clicking
      let best = null, bd = 1e9;
      for (const l of LEGS) { if (Math.abs(l.a) > 1.2) continue; const [ix, iy] = ideal(l), dd = Math.hypot(ix - b.x, iy - b.y); if (dd < bd) { bd = dd; best = l; } }
      tp.leg = best; tp.sx = best.fx; tp.sy = best.fy; best.t = 1; best.tag = null;
    }
    const was = tp.t; tp.t += dt;
    if (was < TAPDOWN && tp.t >= TAPDOWN) tp.ring = 1;
    if (tp.ring > 0) tp.ring = Math.max(0, tp.ring - dt * 2.2);
  }
  const parts = [], silks = []; let gulp = 0, webFx = null, spitUntil = 0;
  function spit(btn) {
    if (!FX('spit') || !TB.rows.length) return;
    const r = btn.getBoundingClientRect(), to = { x: r.left + r.width / 2 + scrollX, y: r.top + r.height / 2 + scrollY };
    const pool = TB.rows.slice(-60).flat().filter(Boolean);
    for (let i = 0; i < Math.min(90, pool.length); i++) {
      const t = String(pool[Math.random() * pool.length | 0]);
      parts.push({ out: 1, sx: S.x, sy: S.y, to, s: t.length > 12 ? t.slice(0, 11) + '…' : t, d: i * .008 + Math.random() * .15, t: 0, c: NEON[i % 4], w: (Math.random() - .5) * 140 });
    }
    // draw above the panel while the labels fly in, then go back under it
    D.documentElement.append(cv); spitUntil = performance.now() + 1500;
    try { btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)', boxShadow: '0 0 0 4px #3de0ff' }, { transform: 'scale(1)' }], { duration: 450, delay: 650 }); } catch (e) {}
    gulp = .4;
  }
  function devour() {
    // every visible cell's text flies into the spider
    let n = 0;
    for (const { c } of TB.cells) {
      if (n >= 260) break;
      if (!c || !c.isConnected) continue;
      const r = c.getBoundingClientRect();
      if (r.width < 2 || r.bottom < -80 || r.top > H + 80) continue;
      const t = txt(c); if (!t) continue;
      parts.push({ el: c, x: r.left + r.width / 2 + scrollX, y: r.top + r.height / 2 + scrollY, s: t.length > 12 ? t.slice(0, 11) + '…' : t, d: Math.random() * .3 + (n % 50) * .006, t: 0, c: NEON[n % 4], w: (Math.random() - .5) * 60 });
      n++;
    }
  }
  // Eaten cells: hide the page's own text while it "flies" to the spider; shown again before the next page / on finish
  const eaten = [];
  let eatCss = null;
  function eatHide(el) {
    if (!el.isConnected || el.hasAttribute('data-wc-eaten')) return;
    if (!eatCss) { eatCss = D.createElement('style'); eatCss.textContent = '[data-wc-eaten],[data-wc-eaten] *{color:transparent!important;text-shadow:none!important;-webkit-text-fill-color:transparent!important}[data-wc-eaten] img,[data-wc-eaten] svg{opacity:0!important}'; (D.head || D.documentElement).append(eatCss); }
    el.setAttribute('data-wc-eaten', ''); eaten.push(el);
  }
  function eatShow() { for (const el of eaten) el.removeAttribute('data-wc-eaten'); eaten.length = 0; }
  function partsTick(dt) {
    gulp = Math.max(0, gulp - dt * 1.5);
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.t += dt; if (p.el && !p.hid && p.t >= p.d) { p.hid = 1; eatHide(p.el); } if (p.t - p.d >= .7) { parts.splice(i, 1); if (!p.out) gulp = Math.min(.45, gulp + .025); } }
    if (spitUntil && performance.now() > spitUntil) { spitUntil = 0; host.before(cv); }
    if (webFx) webFx.t += dt;
    if (TB.err) TB.err.t += dt;
  }
  function silkDraw() {
    if (!silks.length) return;
    ctx.save(); ctx.lineWidth = 1; ctx.strokeStyle = WBC; ctx.globalAlpha = .6;
    for (const el of silks) {
      if (!el.isConnected) continue;
      const r = el.getBoundingClientRect(); if (r.bottom < -50 || r.top > H + 50) continue;
      const ax = Math.max(r.left + 10, 4) + scrollX, ay = r.top + r.height / 2 + scrollY, mx = (ax + S.x) / 2, my = (ay + S.y) / 2 + 18;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(mx, my, S.x, S.y); ctx.stroke();
      ctx.fillStyle = WBC; ctx.beginPath(); ctx.arc(ax, ay, 2, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  function webBox() {
    let l = 60, t = 60, rr = W - 60, b = H - 60;
    if (TB.table && TB.table.isConnected) { const r = TB.table.getBoundingClientRect(); l = Math.max(r.left, 10); t = Math.max(r.top, 10); rr = Math.min(r.right, W - 10); b = Math.min(r.bottom, H - 10); }
    const pr = $('bx').getBoundingClientRect(); if (pr.left > l + 260 && pr.left < rr && pr.bottom > t) rr = pr.left - 10;
    if (rr - l < 160 || b - t < 120) { l = W / 2 - 220; rr = W / 2 + 220; t = H / 2 - 150; b = H / 2 + 150; }
    return { l: l + scrollX, t: t + scrollY, r: rr + scrollX, b: b + scrollY };
  }
  function webDraw() {
    if (!webFx) return;
    const bx = webBox(), cx = (bx.l + bx.r) / 2, cy = (bx.t + bx.b) / 2, T = webFx.t, N = 16;
    const a = T > 2.2 ? .6 : 1;
    const spokes = [];
    for (let i = 0; i < N; i++) {
      const ang = i / N * Math.PI * 2 + .1, dx = Math.cos(ang), dy = Math.sin(ang);
      const s = Math.min(dx ? ((dx > 0 ? bx.r : bx.l) - cx) / dx : 1e9, dy ? ((dy > 0 ? bx.b : bx.t) - cy) / dy : 1e9);
      spokes.push([dx * s, dy * s]);
    }
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = WBC; ctx.lineWidth = 1.3;
    const sp = Math.min(1, T / .6);
    for (let i = 0; i < N; i++) { const k = Math.min(1, Math.max(0, sp * N - i * .5) / (N * .5)) || (sp >= 1 ? 1 : 0); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + spokes[i][0] * k, cy + spokes[i][1] * k); ctx.stroke(); }
    // spiral rings, built outward in
    const R = 9, ring = Math.max(0, Math.min(1, (T - .5) / 1.1)) * R * N;
    ctx.beginPath(); let started = false;
    for (let j = 0; j < ring; j++) {
      const lv = Math.floor(j / N), i = j % N, f = 1 - (lv + i / N) / (R + 1.5);
      const x = cx + spokes[i][0] * f, y = cy + spokes[i][1] * f;
      if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
    }
    ctx.stroke();
    if (T > 1.4) {
      const k = Math.min(1, (T - 1.4) / .3), lb = `共 ${webFx.n} 行`, sub = `${webFx.c} 列` + (webFx.p ? ` · ${webFx.p} 页` : '');
      ctx.globalAlpha = k; ctx.font = `700 ${Math.round(26 + 8 * k)}px ${MONO}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const tw = ctx.measureText(lb).width + 36;
      ctx.fillStyle = '#0b0b0ef0'; ctx.fillRect(cx - tw / 2, cy - 34, tw, 68); ctx.strokeStyle = NEON[0]; ctx.lineWidth = 2; ctx.strokeRect(cx - tw / 2, cy - 34, tw, 68);
      ctx.fillStyle = NEON[0]; ctx.fillText(lb, cx, cy - 7);
      ctx.font = `600 12px ${MONO}`; ctx.fillStyle = '#c8cce0'; ctx.fillText(sub, cx, cy + 17);
    }
    ctx.restore();
  }
  function partsDraw() {
    if (!parts.length) return;
    ctx.font = '600 11px ' + MONO; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const p of parts) {
      const u = Math.min(1, Math.max(0, (p.t - p.d) / .7));
      let x, y, k;
      if (p.out) {
        if (p.t < p.d) continue;
        const e = 1 - (1 - u) * (1 - u) * (1 - u), side = Math.sin(Math.PI * u) * p.w, dx = p.to.x - p.sx, dy = p.to.y - p.sy, dl = Math.hypot(dx, dy) || 1;
        x = p.sx + dx * e - dy / dl * side; y = p.sy + dy * e + dx / dl * side; k = .3 + .9 * Math.sin(Math.PI * Math.min(1, u * 1.1));
      } else {
        const e = u * u * u, side = Math.sin(Math.PI * u) * p.w, dx = S.x - p.x, dy = S.y - p.y, dl = Math.hypot(dx, dy) || 1;
        x = p.x + dx * e - dy / dl * side; y = p.y + dy * e + dx / dl * side; k = 1 - .75 * e;
      }
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha = .35 + .65 * (1 - u * u);
      const tw = ctx.measureText(p.s).width + 8;
      ctx.fillStyle = '#0b0b0ee6'; ctx.fillRect(-tw / 2, -8, tw, 16); ctx.strokeStyle = p.c; ctx.lineWidth = 1; ctx.strokeRect(-tw / 2, -8, tw, 16);
      ctx.fillStyle = p.c; ctx.fillText(p.s, 0, 0); ctx.restore();
    }
  }
  let lastAutoScroll = 0;
  function liveXY(el, fx) {
    const r = el.getBoundingClientRect();
    if (r.bottom < 40 || r.top > H - 40) {
      // off screen (e.g. above, after the site jumped to the top, or rows reused on a new page): bring it back into view
      const now = performance.now();
      if ((el.__wcTries || 0) < 3) { if (now - lastAutoScroll > 400) { lastAutoScroll = now; el.__wcTries = (el.__wcTries || 0) + 1; el.scrollIntoView({ block: 'center', behavior: 'instant' }); } return null; }
      // can't be scrolled into view: just walk to the nearest edge and carry on
      return { x: Math.min(Math.max(r.left + r.width * fx, 40), W - 40) + scrollX, y: Math.min(Math.max(r.top + r.height / 2, 40), H - 40) + scrollY };
    }
    el.__wcTries = 0;
    return { x: Math.min(Math.max(r.left + r.width * fx, 40), W - 40) + scrollX, y: r.top + r.height / 2 + scrollY };
  }
  const scrolling = () => TB.running && (TB.phase === 'scroll' || TB.phase === 'loading') && ($('pm').value === 'scroll' || TB.probe);
  let lastSY = 0;
  function tableTick(dt) {
    target = null;
    if (!TB.running) return;
    if (TB.phase === 'turbo') {
      const scr = $('pm').value === 'scroll' && fxOn();
      if (FX('eat') && !scr) devour();
      if (!scr) for (const w of TB.way) markRow(w.el);
      TB.way = [];
      const d = decideNext();
      if (!d) return;
      if (d === 'scroll') { TB.phase = 'scroll'; TB.t = 0; } else if (TB.next && TB.next.isConnected && fxOn()) TB.phase = 'toNext'; else { TB.phase = 'wait'; TB.t = Math.max(0, +$('gp').value || 0); }
    }
    if (scrolling()) {
      const tr = TB.table && TB.table.isConnected ? TB.table.getBoundingClientRect() : null;
      const vt = tr ? Math.max(tr.top, 0) : 0, vb = tr ? Math.min(tr.bottom, H) : H;
      target = { x: (tr ? Math.min(Math.max(tr.left + Math.min(tr.width * .3, 360), 40), W - 40) : W / 2) + scrollX, y: scrollY + (vb - vt > 80 ? (vt + vb) / 2 : H * .5) };
      if (TB.phase !== 'scroll') return;
      TB.t -= dt;
      if (TB.t <= 0) scrollStep();
      return;
    }
    if (TB.phase === 'wait' && TB.tap && TB.next && TB.next.isConnected) { const b = btnXY(TB.next); target = { x: b.x + TB.tap.ox, y: b.y + TB.tap.oy }; }
    if (TB.phase === 'scan') {
      while (TB.way.length && !TB.way[0].el.isConnected) TB.way.shift();
      const w = TB.way[0];
      if (!w) return afterScan();
      const fx = Math.min(.35, 420 / Math.max(1, w.el.getBoundingClientRect().width));
      const p = liveXY(w.el, fx);
      if (!p) return;
      target = p;
      if (Math.hypot(p.x - S.x, p.y - S.y) < 18) { markRow(w.el); TB.way.shift(); }
    } else if (TB.phase === 'toNext') {
      if (!TB.next || !TB.next.isConnected) { TB.phase = 'wait'; TB.t = 0; return; }
      const p = liveXY(TB.next, .5);
      if (!p) return;
      if (TB.swing) {
        // swinging on a thread: an arc under an anchor point above
        const w = TB.swing; w.t = Math.min(1, w.t + dt / .9); const u = w.t * w.t * (3 - 2 * w.t), q = 1 - u;
        const ex = p.x + w.ox, ey = p.y + w.oy;
        const px = S.x, py = S.y;
        S.x = q * q * w.sx + 2 * q * u * w.cx + u * u * ex; S.y = q * q * w.sy + 2 * q * u * w.cy + u * u * ey;
        if (Math.hypot(S.x - px, S.y - py) > .5) S.h = Math.atan2(S.y - py, S.x - px);
        target = null; if (w.t >= 1) { TB.swing = null; TB.swung = 1; }
        return;
      }
      if (FX('swing') && !TB.swung && Math.hypot(p.x - S.x, p.y - S.y) > 450) {
        let ux = S.x - p.x, uy = S.y - p.y; const dl = Math.hypot(ux, uy); ux /= dl; uy /= dl;
        const ox = ux * TAPR * SC, oy = uy * TAPR * SC, ax = (S.x + p.x) / 2, ay = Math.max(scrollY + 10, Math.min(S.y, p.y) - 160);
        TB.swing = { t: 0, sx: S.x, sy: S.y, ox, oy, ax, ay, cx: ax, cy: Math.max(S.y, p.y + oy) + 120 };
        return;
      }
      // Stop a leg's length away from the button instead of standing on it.
      let dx = S.x - p.x, dy = S.y - p.y; const d = Math.hypot(dx, dy) || 1;
      if (d < 30) { dx = 0; dy = -1; } else { dx /= d; dy /= d; }
      target = { x: p.x + dx * TAPR * SC, y: p.y + dy * TAPR * SC };
      if (Math.hypot(target.x - S.x, target.y - S.y) < 16 || d < TAPR * SC + 4) {
        TB.tap = { ox: S.x - p.x, oy: S.y - p.y, t: 0, leg: null, ring: 0, off: !FX('tap') }; TB.swung = 0;
        TB.phase = 'wait'; TB.t = Math.max(TAPDOWN, +$('gp').value || 0);
      }
    } else if (TB.phase === 'wait') {
      TB.t -= dt; if (TB.t <= 0) press();
    }
  }
  function csv() {
    const q = v => /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
    return '﻿' + [TB.cols, ...TB.rows].map(r => TB.cols.map((_, j) => q(String(r[j] == null ? '' : r[j]))).join(',')).join('\r\n');
  }

  /* ---------------- crawling (free modes) ---------------- */
  function scan() {
    lastScan = performance.now();
    const top = scrollY - 250, bot = scrollY + H + 700;
    links = [];
    for (const el of D.querySelectorAll('a[href],button,code,cite,kbd,time')) {
      if (mine(el)) continue;
      const r = el.getClientRects()[0];
      if (!r || r.width < 3 || r.height < 3) continue;
      const y = r.top + scrollY + r.height / 2;
      if (y < top || y > bot) continue;
      const st = getComputedStyle(el);
      if (st.visibility === 'hidden' || st.opacity === '0') continue;
      links.push({ x: r.left + scrollX + Math.min(r.width / 2, 40), y, el, w: r.width });
    }
  }
  scan();
  function caret(vx, vy) {
    if (D.caretRangeFromPoint) { const r = D.caretRangeFromPoint(vx, vy); return r && [r.startContainer, r.startOffset]; }
    if (D.caretPositionFromPoint) { const p = D.caretPositionFromPoint(vx, vy); return p && [p.offsetNode, p.offset]; }
    return null;
  }
  const WC = /[\p{L}\p{N}_\-']/u, CJK = /[぀-ヿ㐀-鿿가-힯]/;
  function wordAt(x, y) {
    const vx = x - scrollX, vy = y - scrollY;
    if (vx < 0 || vy < 0 || vx > W || vy > H) return null;
    const c = caret(vx, vy);
    if (!c || !c[0] || c[0].nodeType !== 3 || mine(c[0].parentNode)) return null;
    const n = c[0], t = n.data; let i = Math.min(c[1], t.length - 1);
    if (i < 0 || !WC.test(t[i])) return null;
    let s = i, e = i + 1;
    if (CJK.test(t[i])) { e = Math.min(t.length, i + 2); if (!CJK.test(t[e - 1])) e = i + 1; }
    else { while (s > 0 && WC.test(t[s - 1]) && !CJK.test(t[s - 1])) s--; while (e < t.length && WC.test(t[e]) && !CJK.test(t[e])) e++; }
    if (n.parentNode && n.parentNode.closest && n.parentNode.closest('script,style,textarea,input')) return null;
    const rg = D.createRange(); rg.setStart(n, s); rg.setEnd(n, e);
    const r = rg.getBoundingClientRect();
    const cx = r.left + r.width / 2 + scrollX, cy = r.top + r.height / 2 + scrollY;
    if (!r.width || Math.hypot(cx - x, cy - y) > 40) return null;
    return { x: cx, y: cy, word: { n, s, e, text: t.slice(s, e) } };
  }
  function pick(x, y) {
    if (mode === 'table' && TB.cells.length) {
      let best = null, bd = 80;
      for (const o of TB.cells) {
        if (!o.c.isConnected) continue;
        const r = o.c.getBoundingClientRect();
        const cx = Math.min(Math.max(x - scrollX, r.left + 6), r.right - 6), cy = r.top + r.height / 2;
        if (r.width < 4) continue;
        const d = Math.hypot(cx + scrollX - x, cy + scrollY - y);
        if (d < bd) { bd = d; best = { x: cx + scrollX, y: cy + scrollY, cell: o }; }
      }
      if (best) return best;
      return { x, y };
    }
    let best = null, bs = 1e9;
    for (const a of links) { const d = Math.hypot(a.x - x, a.y - y); if (d < 70 && d - 30 < bs) { bs = d - 30; best = a; } }
    if (best) return best;
    return wordAt(x, y) || { x, y };
  }
  const STYLES = [
    { outline: '1.5px solid #3de0ff', outlineOffset: '1px' },
    { outline: '1.5px solid #ff4fa3', outlineOffset: '1px' },
    { background: '#ff4fa3', color: '#140610' },
    { background: '#3d6bff', color: '#ffffff' },
    { fontFamily: MONO, color: '#4dff9a', background: '#0f2a1b', outline: '1px solid #4dff9a' },
    { display: 'inline-block', transform: 'scale(1.5) rotate(-2deg)', color: '#3de0ff', fontFamily: MONO, textShadow: '0 0 8px #3de0ff', position: 'relative', zIndex: '1' }
  ];
  function style(el, fx) {
    if (el.dataset.wc) return;
    let f = fx != null ? fx : Math.random() * 6 | 0;
    const rs = el.getClientRects();
    if (f === 5 && (rs.length > 1 || !rs[0] || rs[0].width > 260)) f = Math.random() * 5 | 0;
    touched.push([el, el.getAttribute('style')]);
    el.dataset.wc = '1';
    Object.assign(el.style, STYLES[f]);
    grabbed++;
    setTimeout(scan, 200);
  }
  function hit(t, l) {
    steps++;
    let s = '';
    if (t.cell) { if (t.cell.r) markRow(t.cell.r, 1); s = txt(t.cell.c); l.tag = (t.cell.col || 'CELL').slice(0, 8); if (!t.cell.c.dataset.wc) { touched.push([t.cell.c, t.cell.c.getAttribute('style')]); t.cell.c.dataset.wc = '1'; t.cell.c.style.outline = '1px solid ' + l.c; t.cell.c.style.outlineOffset = '-2px'; } }
    else if (t.el) { style(t.el); s = txt(t.el); l.tag = /isbn/i.test(s) ? 'ISBN' : /^[\d\s\-–.:/]+$/.test(s) && /\d/.test(s) ? 'NUM' : t.el.tagName === 'A' ? 'LINK' : t.el.tagName; }
    else if (t.word) {
      const w = t.word; s = w.text; l.tag = /\d/.test(s) ? 'NUM' : Math.random() < .2 ? 'TEXT' : null;
      if (Math.random() < .4 && w.n.isConnected && w.n.data.slice(w.s, w.e) === w.text) {
        try { const rg = D.createRange(); rg.setStart(w.n, w.s); rg.setEnd(w.n, w.e); const sp = D.createElement('span'); rg.surroundContents(sp); style(sp); } catch (e) {}
      }
    } else l.tag = null;
    $('s').textContent = `steps ${steps} · grabbed ${grabbed}` + (s ? ` · ${s.slice(0, 18)}` : '');
  }
  function chooseTarget() {
    const lo = S.y - 160, hi = scrollY + H + 300;
    let pool = links.filter(a => a.y > lo && a.y < hi && Math.hypot(a.x - S.x, a.y - S.y) > 120);
    const down = pool.filter(a => a.y > S.y - 40);
    if (down.length) pool = down;
    if (pool.length) { const a = pool[Math.random() * pool.length | 0]; target = { x: a.x, y: a.y }; return; }
    const docH = D.documentElement.scrollHeight;
    const ty = S.y + 220 > docH - 40 ? Math.max(scrollY + 80, S.y - 400) : S.y + 220;
    target = { x: scrollX + W * (0.15 + Math.random() * 0.7), y: ty };
  }

  function pageDark(x, y) {
    for (let e = D.elementFromPoint(Math.min(Math.max(x, 0), W - 1), Math.min(Math.max(y, 0), H - 1)); e; e = e.parentElement) {
      if (mine(e)) continue;
      const m = getComputedStyle(e).backgroundColor.match(/[\d.]+/g);
      if (m && (m[3] == null || +m[3] > .5)) return (.299 * m[0] + .587 * m[1] + .114 * m[2]) / 255 < .45;
    }
    return false;
  }
  function autoColor() {
    if ($('spm').value !== 'auto') { SPC = $('spc').value; BODY = '#15212d'; DARK = pageDark(S.x - scrollX, S.y - scrollY); return; }
    const dark = DARK = pageDark(S.x - scrollX, S.y - scrollY);
    SPC = dark ? '#a9d8ff' : '#26323f'; BODY = dark ? '#10233a' : '#e9f1f8';
  }
  // When the list scrolls inside its own box the page doesn't move, so watch one row
  // and drag the planted feet along with it: the legs then step and the spider walks down.
  function followContent() {
    const a = TB.anc;
    if (a && a.isConnected) {
      const r = a.getBoundingClientRect(), y = r.top + scrollY, d = y - TB.ancY;
      TB.ancY = y;
      if (Math.abs(d) > .5 && Math.abs(d) < 4000) for (const l of LEGS) { l.fy += d; if (l.t < 1) { l.from.y += d; l.to.y += d; } }
      if (r.bottom > -H * .5 && r.top < H * 1.5) return;
    }
    TB.anc = null;
    if (!TB.table || !TB.table.isConnected) return;
    for (const row of bodyRows(TB.table)) { const r = row.getBoundingClientRect(); if (r.height > 2 && r.top > 0 && r.bottom < H) { TB.anc = row; TB.ancY = r.top + scrollY; break; } }
  }
  // Little things a resting spider does: clean its front legs, turn a bit, lift a foot; look at the pointer.
  function idleTick(dt) {
    if (drag || TB.swing) return;
    if (FX('mouse') && mouse && !TB.running) {
      const mx = mouse.x + scrollX, my = mouse.y + scrollY, d = Math.hypot(mx - S.x, my - S.y);
      if (d < 260 && d > 30) { let df = Math.atan2(my - S.y, mx - S.x) - S.h; df = Math.atan2(Math.sin(df), Math.cos(df)); S.h += df * Math.min(1, dt * 2.5); return; }
    }
    if (!FX('idle')) return;
    if (turnTo != null) { let df = turnTo - S.h; df = Math.atan2(Math.sin(df), Math.cos(df)); S.h += df * Math.min(1, dt * 3); if (Math.abs(df) < .02) turnTo = null; }
    if (groom) { groom.t += dt; if (groom.t > 1.4) { for (const l of groom.legs) { l.t = 1; } groom = null; } }
    idleT += dt;
    if (idleT < idleNext || groom) return;
    idleT = 0; idleNext = 2.5 + Math.random() * 3;
    const r = Math.random();
    if (r < .4) groom = { t: 0, legs: [LEGS[0], LEGS[4]] };
    else if (r < .7) turnTo = S.h + (Math.random() - .5) * 1.4;
    else { const l = LEGS[Math.random() * 8 | 0]; if (l.t >= 1) { l.from = { x: l.fx, y: l.fy }; l.to = { x: l.fx, y: l.fy }; l.t = 0; } }
  }
  function step(dt) {
    if (performance.now() - autoAt > 800) { autoAt = performance.now(); try { autoColor(); } catch (e) {} }
    partsTick(dt); curl = TB.err && FX('err') ? 1 : 0;
    if (mode === 'table' && scrolling() && drop <= 0) S.y += scrollY - lastSY;
    if (mode === 'table' && scrolling() && drop <= 0) followContent(); else TB.anc = null;
    lastSY = scrollY;
    if (performance.now() - lastScan > 500) scan();
    if (drop > 0) { drop -= dt * .9; S.y += (scrollY + H * .3 - S.y) * Math.min(1, dt * 4); S.h = Math.PI / 2; plant(); return; }
    let tx, ty, sp = 120;
    if (mode === 'table') {
      tableTick(dt); tapTick(dt);
      if (!target && webFx) { const b = webBox(), cx = (b.l + b.r) / 2, cy = (b.t + b.b) / 2, off = REST + 60; target = { x: cx, y: cy - off > scrollY + 30 ? cy - off : Math.min(cy + off, scrollY + H - 30) }; }
      if (!target) { idleTick(dt); return move(dt, 0, 0, 0); }
      idleT = 0;
      tx = target.x; ty = target.y; sp = $('spd').value === 'slow' ? 230 : 520;
      if (TB.phase === 'toNext' && $('spd').value === 'turbo') sp *= 3; // turbo: hurry to the next button
    } else if (mode === 'follow') { if (!mouse) return move(dt, 0, 0, 0); tx = mouse.x + scrollX; ty = mouse.y + scrollY; sp = 170; }
    else { if (!target) chooseTarget(); tx = target.x; ty = target.y; }
    const dx = tx - S.x, dy = ty - S.y, d = Math.hypot(dx, dy);
    if (d < 10) { if (mode === 'auto') target = null; if (mode === 'table' && !TB.running) idleTick(dt); return move(dt, 0, 0, 0); }
    const v = sp * Math.min(1, d / 70);
    move(dt, dx / d * v, dy / d * v, 1);
    if (mode === 'auto') {
      const rel = S.y - scrollY;
      if (rel > H * .62) sAcc += (rel - H * .62) * dt * 3;
      else if (rel < H * .22 && scrollY > 0) sAcc += (rel - H * .22) * dt * 3;
      if (Math.abs(sAcc) >= 1) { const n = Math.trunc(sAcc); sAcc -= n; scrollBy({ top: n, behavior: 'instant' }); }
    }
  }
  function move(dt, tvx, tvy, on) {
    const k = Math.min(1, dt * (on ? 5 : 6));
    S.vx += (tvx - S.vx) * k; S.vy += (tvy - S.vy) * k;
    S.x += S.vx * dt; S.y += S.vy * dt;
    S.x = Math.min(Math.max(S.x, scrollX + 20), scrollX + W - 20);
    S.y = Math.min(Math.max(S.y, scrollY - 60), scrollY + H + 60);
    if (Math.hypot(S.vx, S.vy) > 6) { let df = Math.atan2(S.vy, S.vx) - S.h; df = Math.atan2(Math.sin(df), Math.cos(df)); S.h += df * Math.min(1, dt * 7); }
    const tl = trail[trail.length - 1];
    if (!tl || Math.hypot(tl[0] - S.x, tl[1] - S.y) > 6) { trail.push([S.x, S.y]); if (trail.length > 300) trail.shift(); }
    const bz = [0, 0];
    const tl0 = TB.tap && TB.tap.leg;
    for (const l of LEGS) if (l.t < 1 && l !== tl0) bz[l.g] = 1;
    const st = (mode === 'table' && $('spd').value !== 'slow' ? .08 : .12) / (1 + Math.hypot(S.vx, S.vy) / 900);
    bob += Math.hypot(S.vx, S.vy) * dt * .05;
    for (const l of LEGS) {
      if (l === tl0 || (groom && groom.legs.includes(l))) continue;
      if (l.t < 1) { l.t = Math.min(1, l.t + dt / st); if (l.t >= 1) { l.fx = l.to.x; l.fy = l.to.y; hit(l.to, l); } continue; }
      const [ix, iy] = ideal(l), dd = Math.hypot(l.fx - ix, l.fy - iy), [hx, hy] = hip(l), reach = Math.hypot(l.fx - hx, l.fy - hy);
      if (reach > (L1 + L2) * 1.25) { const p = pick(ix, iy); l.fx = p.x; l.fy = p.y; l.t = 1; hit(p, l); continue; }
      // re-step only if the body has moved since this foot was placed (otherwise a foot snapped to a nearby element keeps re-stepping in place)
      const moved = l.ix == null || Math.hypot(ix - l.ix, iy - l.iy) > 10 * SC;
      if (moved && ((dd > 38 * SC && !bz[1 - l.g]) || reach > L1 + L2 - 2)) { l.from = { x: l.fx, y: l.fy }; l.to = pick(ix, iy); l.ix = ix; l.iy = iy; l.t = 0; l.tag = null; bz[l.g] = 1; }
    }
  }

  function leg(l) {
    const [hx, hy] = hip(l); let fx = l.fx, fy = l.fy, lift = 0;
    const tp = TB.tap && TB.tap.leg === l ? TB.tap : null;
    if (groom && groom.legs.includes(l)) {
      // bring the foot to the mouth and rub it, then put it back
      const u = Math.sin(Math.min(1, groom.t / 1.4) * Math.PI), side = l.a < 0 ? -1 : 1, [mx, my] = rot(22 * SC, side * 4 * SC, S.h);
      fx = l.fx + (S.x + mx - l.fx) * u + Math.sin(groom.t * 30) * 2 * u; fy = l.fy + (S.y + my - l.fy) * u; lift = u * 1.5;
    } else if (tp) {
      // raise the leg high, swing it over the button, then press down
      const u = Math.min(1, tp.t / TAPDOWN), e = u * u * (3 - 2 * u);
      fx = tp.sx + (tp.bx - tp.sx) * e; fy = tp.sy + (tp.by - tp.sy) * e - Math.sin(Math.PI * e) * 26;
      lift = tp.t < TAPDOWN ? Math.min(1, u * 3) * 2.2 : 0;
    } else if (l.t < 1) { const e = l.t * l.t * (3 - 2 * l.t); fx = l.from.x + (l.to.x - l.from.x) * e; fy = l.from.y + (l.to.y - l.from.y) * e; lift = Math.sin(Math.PI * l.t); }
    const dx = fx - hx, dy = fy - hy, d = Math.hypot(dx, dy) || 1, dc = Math.min(Math.max(d, Math.abs(L1 - L2) + 1), L1 + L2 - .01);
    const base = Math.atan2(dy, dx), a = Math.acos((L1 * L1 + dc * dc - L2 * L2) / (2 * L1 * dc));
    const k1 = [hx + Math.cos(base + a) * L1, hy + Math.sin(base + a) * L1], k2 = [hx + Math.cos(base - a) * L1, hy + Math.sin(base - a) * L1];
    const kn = Math.hypot(k1[0] - S.x, k1[1] - S.y) > Math.hypot(k2[0] - S.x, k2[1] - S.y) ? k1 : k2; kn[1] -= lift * 10;
    const ex = hx + Math.cos(base) * dc, ey = hy + Math.sin(base) * dc;
    if (STY === 'new') {
      // thick at the root, thin at the tip: femur, tibia, then a short tip
      const k = Math.max(.7, SC), mx = kn[0] + (ex - kn[0]) * .62, my = kn[1] + (ey - kn[1]) * .62;
      ctx.strokeStyle = tp ? l.c : SPC; ctx.lineCap = 'round';
      for (const [a, b, c, d, w] of [[hx, hy, kn[0], kn[1], 3.4], [kn[0], kn[1], mx, my, 2.4], [mx, my, ex, ey, 1.4]]) { ctx.lineWidth = (tp ? w + 1.2 : w) * k; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
      ctx.lineCap = 'butt';
    } else {
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(kn[0], kn[1]); ctx.lineTo(ex, ey);
    ctx.strokeStyle = tp ? l.c : SPC; ctx.lineWidth = (tp ? 3.6 : 1.7) * Math.max(.7, SC); ctx.stroke();
    }
    if (tp && tp.ring > 0) { const k = 1 - tp.ring; ctx.strokeStyle = l.c; ctx.globalAlpha = tp.ring; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(tp.bx, tp.by, 6 + k * 26, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
    const jr = 2.6 * Math.max(.7, SC);
    if (STY !== 'new') {
    ctx.fillStyle = JOINT; ctx.beginPath(); ctx.arc(kn[0], kn[1], jr, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(ex, ey, lift ? jr * .7 : jr, 0, 7); ctx.fill();
    }
    if (l.tag) {
      const ang = Math.atan2(kn[1] - hy, kn[0] - hx), mx = (hx + kn[0]) / 2, my = (hy + kn[1]) / 2;
      ctx.save(); ctx.translate(mx, my); ctx.rotate(Math.abs(ang) > Math.PI / 2 ? ang + Math.PI : ang);
      ctx.font = '600 9px ' + MONO; const tw = ctx.measureText(l.tag).width + 8;
      ctx.fillStyle = l.c; ctx.fillRect(-tw / 2, -7, tw, 12); ctx.fillStyle = '#06121a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(l.tag, 0, -1); ctx.restore();
    }
  }
  // how far the crawl is, for the belly: pages (or scroll rounds) out of the limit
  function progress() {
    if (!FX('belly') || mode !== 'table' || !TB.rows.length) return 0;
    if (TB.phase === 'done') return 1;
    const mx = +$('mp').value || 1, n = $('pm').value === 'scroll' ? (TB.round || 0) : TB.page;
    return Math.max(.05, Math.min(1, n / mx));
  }
  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, -scrollX * dpr, -scrollY * dpr);
    ctx.clearRect(scrollX, scrollY, W, H);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (mode === 'table' && !fxOn()) return;
    webDraw();
    if (trail.length > 1 && FX('trail')) { ctx.strokeStyle = '#9aa0b8'; ctx.globalAlpha = .45; ctx.lineWidth = 1; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(...trail[0]); for (const p of trail) ctx.lineTo(...p); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
    if (TB.swing) { ctx.strokeStyle = WBC; ctx.globalAlpha = .7; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(TB.swing.ax, TB.swing.ay); ctx.lineTo(S.x, S.y); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = WBC; ctx.beginPath(); ctx.arc(TB.swing.ax, TB.swing.ay, 2.5, 0, 7); ctx.fill(); }
    if (drop > 0) { ctx.strokeStyle = '#9aa0b8'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(dropX, scrollY); ctx.lineTo(S.x, S.y); ctx.stroke(); }
    if (TB.fx && TB.fx.t > 0 && !FX('page')) TB.fx.t = 0;
    if (TB.fx && TB.fx.t > 0 && TB.table && TB.table.isConnected) {
      const r = TB.table.getBoundingClientRect(), a = TB.fx.t, g = (1 - a) * 24;
      ctx.save(); ctx.globalAlpha = a;
      ctx.font = `700 ${Math.round(28 + (1 - a) * 18)}px ${MONO}`; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      const lb = `PAGE ${TB.fx.page}`, tw = ctx.measureText(lb).width;
      ctx.fillStyle = '#000c'; ctx.fillRect(r.left + scrollX, r.top + scrollY - 48, tw + 20, 44);
      ctx.fillStyle = NEON[0]; ctx.fillText(lb, r.left + scrollX + 10, r.top + scrollY - 10);
      ctx.strokeStyle = NEON[1]; ctx.lineWidth = 2; ctx.strokeRect(r.left + scrollX - g, r.top + scrollY - g, r.width + 2 * g, r.height + 2 * g);
      ctx.restore();
      TB.fx.t -= 1 / 50;
    }
    silkDraw();
    const er = TB.err && FX('err') ? TB.err : null, shake = er ? Math.sin(er.t * 40) * 1.6 : 0;
    if (FX('shadow')) { ctx.save(); ctx.translate(S.x + 5 * SC, S.y + 8 * SC); ctx.rotate(S.h); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.beginPath(); ctx.ellipse(-8 * SC, 0, 30 * SC, 13 * SC, 0, 0, 7); ctx.fill(); ctx.restore(); }
    for (const l of LEGS) leg(l);
    partsDraw();
    ctx.save(); ctx.translate(S.x + shake, S.y); ctx.rotate(S.h); ctx.scale(SC * (1 + gulp), SC * (1 + gulp)); if (er) ctx.scale(.85, .85); if (FX('shadow')) { const b = 1 + Math.sin(bob) * .035; ctx.scale(b, b); }
    if (STY === 'new') {
      // silhouette seen from above: head+chest in front (+x), bigger abdomen behind, red hourglass, two eyes
      ctx.scale(1.25, 1.25);
      ctx.fillStyle = er ? `rgba(255,${40 + 40 * Math.sin(er.t * 6)},70,1)` : SPC;
      ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(10, 7); ctx.lineTo(1, 8.5); ctx.lineTo(-5, 5); ctx.lineTo(-5, -5); ctx.lineTo(1, -8.5); ctx.lineTo(10, -7); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-3, 0); ctx.bezierCurveTo(-4, 16, -26, 17, -38, 0); ctx.bezierCurveTo(-26, -17, -4, -16, -3, 0); ctx.fill();
      const pg = progress();
      if (pg > 0 && !er) { ctx.save(); ctx.clip(); ctx.fillStyle = NEON[0]; ctx.globalAlpha = .55; ctx.fillRect(-38, -17, 35 * pg, 34); ctx.restore(); }
      ctx.fillStyle = er ? '#fff' : '#ff2d4f';
      ctx.beginPath(); ctx.moveTo(-12, -4.5); ctx.lineTo(-12, 4.5); ctx.lineTo(-19, 0); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(-27, 4.5); ctx.lineTo(-27, -4.5); ctx.closePath(); ctx.fill();
      if (DARK && FX('glow')) { ctx.shadowColor = '#ff3b5c'; ctx.shadowBlur = 8; ctx.fillStyle = '#ff6b80'; } else ctx.fillStyle = BODY;
      ctx.beginPath(); ctx.arc(11, -2.6, 1.3, 0, 7); ctx.arc(11, 2.6, 1.3, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    } else {
    ctx.fillStyle = er ? `rgba(255,${40 + 40 * Math.sin(er.t * 6)},70,1)` : BODY; ctx.fillRect(-19, -4.5, 36, 9);
    ctx.strokeStyle = er ? '#ff9aa8' : SPC; ctx.lineWidth = 1.5; ctx.strokeRect(-19, -4.5, 36, 9);
    ctx.fillStyle = er ? '#fff' : SPC; ctx.globalAlpha = .55; ctx.fillRect(-14, -1, 22, 2); ctx.globalAlpha = 1;
    { const pg = progress(); if (pg > 0 && !er) { ctx.fillStyle = NEON[0]; ctx.globalAlpha = .6; ctx.fillRect(-19, -4.5, 36 * pg, 9); ctx.globalAlpha = 1; } }
    if (DARK && FX('glow')) { ctx.shadowColor = '#3de0ff'; ctx.shadowBlur = 8; }
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(14, 0, 2.2, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    }
    ctx.restore();
    ctx.font = '10px ' + MONO; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    if (er) {
      ctx.font = '700 12px ' + MONO; const m = '⚠ 需要你处理一下', tw = ctx.measureText(m).width + 12;
      ctx.globalAlpha = .75 + .25 * Math.sin(er.t * 6); ctx.fillStyle = '#ff3b5c'; ctx.fillRect(S.x - tw / 2, S.y - 50, tw, 20);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(m, S.x, S.y - 36); ctx.globalAlpha = 1; ctx.textAlign = 'left';
      ctx.font = '10px ' + MONO;
    }
    if (!FX('tag')) return;
    const lbl = mode === 'table' ? `crawler · p${TB.page} · ${TB.rows.length} rows · ${TB.phase}` : `crawler @ ${Math.round(S.x)},${Math.round(S.y)}`;
    ctx.fillStyle = '#000b'; ctx.fillRect(S.x + 16, S.y - 27, ctx.measureText(lbl).width + 6, 14);
    ctx.fillStyle = NEON[0]; ctx.fillText(lbl, S.x + 19, S.y - 16);
  }

  let last = performance.now(), raf;
  function loop(now) { if (!alive) return; const dt = Math.min(.05, (now - last) / 1000); last = now; step(dt); draw(); placeSpot(); placeNext(); raf = requestAnimationFrame(loop); }
  raf = requestAnimationFrame(loop);

  function setView(v) {
    for (const [id, pid] of [['set', 'sv'], ['fxt', 'xv']]) { $(id).setAttribute('aria-pressed', v === id); $(pid).classList.toggle('on', v === id); }
    if (v) { $('tp').classList.remove('on'); $('fp').classList.remove('on'); $('t').setAttribute('aria-pressed', false); $('fun').setAttribute('aria-pressed', false); }
  }
  function setMode(m) {
    setView(null);
    mode = m; target = null;
    for (const [id, v] of [['a', 'auto'], ['f', 'follow'], ['t', 'table']]) $(id).setAttribute('aria-pressed', m === v);
    $('fun').setAttribute('aria-pressed', m !== 'table');
    $('tp').classList.toggle('on', m === 'table'); $('fp').classList.toggle('on', m !== 'table');
    if (m !== 'table') TB.running = false;
    if (m === 'table' && !TB.cols) { const t = pickTable(); say(t ? (TB.teach && TB.teach.auto ? `页面上没有表格，已识别出一个重复列表（${bodyRows(t).length} 项），点「开始」。不对就点「教一次」` : TB.teach ? `按教学设置选中（${bodyRows(t).length} 行），点「开始」` : `找到 ${TB.tables.length} 张表格，已选最大的一张（${bodyRows(t).length} 行），点「开始」。选错了就点「教一次」`) : '没找到表格，点「教一次」手动指定'); if (t) flash(t); }
  }
  function flash(t) {
    const n = bodyRows(t).length, ms = 5000;
    spot(t, '#0a84ff', (TB.teach && TB.teach.kind === 'repeat' ? `已选中列表 · ${n} 项` : `已选中表格 · ${n} 行`), ms);
    // also show where "next page" will be clicked, so a wrong guess is easy to spot before starting
    const pm = $('pm').value;
    if (pm === 'none') return nextSpot(null);
    if (pm === 'scroll') { nextSpot(null); return say('翻页方式：滚动加载（设置里选的）'); }
    let nx = null; try { nx = findNext(); } catch (e) {}
    if (nx) { nextSpot(nx, `下一页 · 将点这里「${(txt(nx) || nx.getAttribute('aria-label') || '按钮').slice(0, 12)}」`, ms); say(`翻页方式：点橙色框里的「${(txt(nx) || nx.getAttribute('aria-label') || '下一页').slice(0, 12)}」翻页。不对就点「教一次」`); }
    else { nextSpot(null); say(pm === 'next' ? '没找到下一页按钮，可以点「教一次」教它' : '没找到下一页按钮，开始后会先试试往下滚动加载；不对就点「教一次」或在设置里选翻页方式'); }
  }
  const onMove = e => { mouse = { x: e.clientX, y: e.clientY }; if (drag) { S.x = e.clientX + scrollX + drag.dx; S.y = e.clientY + scrollY + drag.dy; S.vx = S.vy = 0; } };
  const onDown = e => {
    if (!FX('mouse') || TB.running || teaching || e.button !== 0 || e.composedPath().includes(host)) return;
    const x = e.clientX + scrollX, y = e.clientY + scrollY;
    if (Math.hypot(x - S.x, y - S.y) > 26 * SC) return;
    drag = { dx: S.x - x, dy: S.y - y }; target = null; e.preventDefault(); e.stopPropagation();
  };
  let dragged = false;
  const onUp = () => { if (drag) { drag = null; dragged = true; plant(); setTimeout(() => { dragged = false; }, 300); } };
  const onClick = e => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } };
  const onKey = e => { if (e.key !== 'Escape') return; if (teaching) teachEnd('已取消教学'); else stop(); };
  const onResize = () => { size(); scan(); };
  function restoreStyles() { for (const [el, s] of touched) { if (s == null) el.removeAttribute('style'); else el.setAttribute('style', s); delete el.dataset.wc; delete el.dataset.wcRow; } touched.length = 0; grabbed = 0; }
  function clear() {
    eatShow(); TB.pg0 = null; TB.lm = null; TB.err = null; webFx = null; silks.length = 0; parts.length = 0;
    restoreStyles(); trail.length = 0; scan();
    if (mode === 'table') { TB.running = false; resetCols(); TB.rows = []; TB.keys = new Map(); TB.page = 1; TB.phase = 'idle'; TB.way = []; TB.cells = []; TB.doc = TB.base = TB.nextUrl = null; TB.frameMode = false; TB.round = 0; TB.idle = 0; TB.probe = false; note(''); if (TB.frame) { TB.frame.remove(); TB.frame = null; } try { sessionStorage.removeItem(KEY); } catch (e) {} $('lg').textContent = ''; say('已清空采集数据'); preview(); }
  }
  function stop() { if (teaching) teachEnd(); alive = false; eatShow(); if (eatCss) eatCss.remove(); if (TB.frame) TB.frame.remove(); cancelAnimationFrame(raf); cv.remove(); hl.remove(); nb.remove(); host.remove(); removeEventListener('pointermove', onMove); removeEventListener('pointerdown', onDown, true); removeEventListener('pointerup', onUp, true); removeEventListener('click', onClick, true); removeEventListener('keydown', onKey); removeEventListener('resize', onResize); delete Wn.__wcSpider; }
  $('a').onclick = () => setMode('auto');
  $('f').onclick = () => setMode('follow');
  $('t').onclick = () => setMode('table');
  $('fun').onclick = () => setMode(mode === 'table' ? 'auto' : mode);
  $('set').onclick = () => setView('set');
  $('fxt').onclick = () => setView('fxt');
  $('c').onclick = clear;
  $('x').onclick = stop;
  $('go').onclick = () => { if (TB.running) return;
    if (TB.rsig != null) {
      // restored data came from a different list than the one found now: start fresh instead of mixing
      pickTable(); const cur = listSig();
      if (TB.rsig && cur && cur !== TB.rsig) { TB.rows = []; TB.keys = new Map(); resetCols(); TB.page = 1; TB.phase = 'idle'; TB.way = []; say('上次存的数据来自另一个列表，已丢弃，重新开始'); }
      TB.rsig = null;
    } if (TB.page <= 1) TB.pg0 = null; TB.err = null; webFx = null; silks.length = 0; if (TB.phase === 'done') { TB.round = 0; TB.idle = 0; } TB.running = true; note(''); if (TB.phase === 'idle' && TB.round) { TB.phase = 'scroll'; TB.t = 0; return; } if (TB.phase === 'idle' || TB.phase === 'done' || !TB.way.length) { TB.phase = 'idle'; harvest(); } };
  $('te').onclick = () => teachStart();
  $('tf').onclick = () => { try { localStorage.removeItem(TEACHKEY); } catch (e) {} TB.teach = null; TB.table = null; resetCols(); teachLabel(); say('已忘记教学设置，改回自动识别'); };
  function unitLabel() { $('mpu').textContent = $('pm').value === 'scroll' ? '次' : '页'; }
  $('pm').onchange = () => { unitLabel(); note(''); stats(); };
  function fxState() { const o = { all: $('fxa').checked }; for (const b of sh.querySelectorAll('[data-fx]')) o[b.dataset.fx] = b.checked; return o; }
  $('xv').oninput = e => { if (e.target.id === 'spc') $('spm').value = 'custom'; autoColor(); WBC = $('wbc').value; };
  $('xv').onchange = () => { setSize($('szs').value); STY = $('sty').value; autoColor(); WBC = $('wbc').value; $('fxl').classList.toggle('off', !$('fxa').checked); ui(true); if (!FX('silk')) silks.length = 0; };
  $('spd').onchange = () => ui(true);
  const UIKEY = 'wcSpiderUI';
  // Move the panel: press on an empty spot of the top bar (not on a button) and drag
  {
    let pd = null;
    const bar = $('bx').querySelector('.tabs');
    bar.style.cursor = 'move';
    bar.addEventListener('pointerdown', e => {
      if (e.button !== 0 || e.target.closest('button,select,input,label')) return;
      const r = host.getBoundingClientRect();
      pd = { dx: e.clientX - r.left, dy: e.clientY - r.top }; bar.setPointerCapture(e.pointerId); e.preventDefault();
    });
    bar.addEventListener('pointermove', e => {
      if (!pd) return;
      const r = host.getBoundingClientRect();
      const x = Math.min(Math.max(e.clientX - pd.dx, 0), innerWidth - Math.min(r.width, 80)), y = Math.min(Math.max(e.clientY - pd.dy, 0), innerHeight - 40);
      Object.assign(host.style, { left: x + 'px', top: y + 'px', right: 'auto' });
    });
    const end = () => { if (!pd) return; pd = null; try { const u = JSON.parse(localStorage.getItem(UIKEY) || '{}'); u.pos = [parseFloat(host.style.left), parseFloat(host.style.top)]; localStorage.setItem(UIKEY, JSON.stringify(u)); } catch (e) {} };
    bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
    bar.addEventListener('dblclick', e => { if (e.target.closest('button')) return; Object.assign(host.style, { left: '', top: '12px', right: '12px' }); try { const u = JSON.parse(localStorage.getItem(UIKEY) || '{}'); delete u.pos; localStorage.setItem(UIKEY, JSON.stringify(u)); } catch (e) {} });
    try { const u = JSON.parse(localStorage.getItem(UIKEY) || '{}'); if (u.pos && u.pos[0] >= 0 && u.pos[0] < innerWidth - 60 && u.pos[1] >= 0 && u.pos[1] < innerHeight - 30) Object.assign(host.style, { left: u.pos[0] + 'px', top: u.pos[1] + 'px', right: 'auto' }); } catch (e) {}
  }
  function ui(save) {
    const bx = $('bx');
    if (save) { try { { const u = JSON.parse(localStorage.getItem(UIKEY) || '{}'); u.light = bx.classList.contains('light'); u.big = bx.classList.contains('big'); u.spd = $('spd').value; u.fx = fxState(); u.sz = $('szs').value; u.sty = $('sty').value; u.spc = $('spc').value; u.spm = $('spm').value; u.wbc = $('wbc').value; localStorage.setItem(UIKEY, JSON.stringify(u)); } } catch (e) {} return; }
    try { const u = JSON.parse(localStorage.getItem(UIKEY) || '{}'); bx.classList.toggle('light', !!u.light); bx.classList.toggle('big', !!u.big); if (u.spd && /^(turbo|fast|slow)$/.test(u.spd)) $('spd').value = u.spd; if (u.fx) { $('fxa').checked = u.fx.all !== false; for (const b of sh.querySelectorAll('[data-fx]')) b.checked = u.fx[b.dataset.fx] !== false; } $('fxl').classList.toggle('off', !$('fxa').checked); if (/^[sml]$/.test(u.sz || '')) $('szs').value = u.sz; setSize($('szs').value); if (u.sty === 'old' || u.sty === 'new') $('sty').value = u.sty; STY = $('sty').value; if (/^#[0-9a-f]{6}$/i.test(u.spc || '')) { $('spc').value = u.spc; } if (u.spm === 'auto' || u.spm === 'custom') $('spm').value = u.spm; if (/^#[0-9a-f]{6}$/i.test(u.wbc || '')) $('wbc').value = u.wbc; WBC = $('wbc').value; } catch (e) {}
  }
  ui();
  (() => {
    const bx = $('bx'), rz = $('rz');
    try { const u = JSON.parse(localStorage.getItem(UIKEY) || '{}'); if (u.w) { bx.style.width = u.w + 'px'; bx.style.height = u.h + 'px'; bx.style.maxHeight = 'none'; } } catch (e) {}
    let st = null;
    rz.addEventListener('pointerdown', e => { e.preventDefault(); rz.setPointerCapture(e.pointerId); const r = bx.getBoundingClientRect(); st = { x: e.clientX, y: e.clientY, w: r.width, h: r.height, l: host.style.right === 'auto' ? parseFloat(host.style.left) : null }; });
    rz.addEventListener('pointermove', e => {
      if (!st) return;
      const w = Math.min(Math.max(st.w + st.x - e.clientX, 300), innerWidth - 24), h = Math.min(Math.max(st.h + e.clientY - st.y, 160), innerHeight - 24);
      bx.style.width = w + 'px'; bx.style.height = h + 'px'; bx.style.maxHeight = 'none';
      if (st.l != null) host.style.left = Math.max(0, st.l + st.w - w) + 'px';
    });
    const end = () => { if (!st) return; st = null; try { const u = JSON.parse(localStorage.getItem(UIKEY) || '{}'); const r = bx.getBoundingClientRect(); u.w = Math.round(r.width); u.h = Math.round(r.height); localStorage.setItem(UIKEY, JSON.stringify(u)); } catch (e) {} };
    rz.addEventListener('pointerup', end); rz.addEventListener('pointercancel', end);
  })();
  $('th').onclick = () => { $('bx').classList.toggle('light'); ui(true); };
  $('bg').onclick = () => { const bx = $('bx'); bx.style.width = bx.style.height = bx.style.maxHeight = ''; try { const u = JSON.parse(localStorage.getItem(UIKEY) || '{}'); delete u.w; delete u.h; localStorage.setItem(UIKEY, JSON.stringify(u)); } catch (e) {} bx.classList.toggle('big'); ui(true); preview(); };
  $('ps').onclick = () => { TB.running = false; eatShow(); info('已暂停'); };
  $('nx').onclick = () => { if (TB.running) return; TB.idx++; TB.table = null; resetCols(); const t = pickTable(); if (t) { flash(t); say(`已换到第 ${TB.idx % TB.tables.length + 1}/${TB.tables.length} 张表格（${bodyRows(t).length} 行）`); } };
  $('csv').onclick = () => {
    if (!TB.rows.length) return info('还没有数据');
    const a = D.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv()], { type: 'text/csv;charset=utf-8' }));
    a.download = `table-${location.hostname}-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '')}.csv`;
    D.body.appendChild(a); a.click(); a.remove();
    spit($('csv'));
    info('已导出 CSV');
  };
  $('cp').onclick = async () => {
    if (!TB.rows.length) return info('还没有数据');
    const tsv = [TB.cols, ...TB.rows].map(r => TB.cols.map((_, j) => String(r[j] == null ? '' : r[j]).replace(/[\t\n]/g, ' ')).join('\t')).join('\n');
    try { await navigator.clipboard.writeText(tsv); spit($('cp')); info('已复制，可直接粘贴到 Excel'); } catch (e) { info('复制被浏览器拦截，请用导出CSV'); }
  };
  addEventListener('pointermove', onMove, { passive: true });
  addEventListener('pointerdown', onDown, true); addEventListener('pointerup', onUp, true); addEventListener('click', onClick, true);
  addEventListener('keydown', onKey);
  addEventListener('resize', onResize);

  try { TB.teach = JSON.parse(localStorage.getItem(TEACHKEY) || 'null'); } catch (e) {}
  teachLabel();
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (s && s.rows && s.rows.length && (!s.path || s.path === location.pathname || s.nav)) {
      if (!s.colMap) throw 0; TB.colMap = s.colMap; syncCols(); TB.pathIdx = new Map(s.paths || []); TB.pathName = s.names || []; TB.pathTag = s.tags || []; TB.knownLbl = new Set(s.lbls || []); TB.rows = s.rows; TB.page = s.page; TB.keys = keyCounts(s.rows); TB.pathPos = s.pos || []; TB.rsig = s.tsig || '';
      setMode('table'); preview();
      TB.frameMode = !!s.fm;
      if (s.nav) { TB.frameMode = true; TB.page++; info(`接着上次采集（第 ${TB.page} 页）`); setTimeout(() => { if (alive) { TB.running = true; harvest(); } }, 1500); s.nav = false; sessionStorage.setItem(KEY, JSON.stringify(s)); }
      else info('找到上次的采集数据，点「开始」继续，「清除」丢弃');
    }
  } catch (e) {}
  if (mode !== 'table') setMode('table');
  Wn.__wcSpider = { stop, clear, teachStart, TB, csv, setMode, start: () => $('go').click(), panel: sh };
  // Nothing here, but the page shows another page inside a frame (admin layouts like RuoYi): run the tool inside that frame instead
  if (!TB.table && !TB.teach) setTimeout(() => {
    if (!alive || TB.table) return;
    const fr = [...D.querySelectorAll('iframe')].map(f => { const r = f.getBoundingClientRect(); let d = null; try { d = f.contentDocument; } catch (e) {} return { f, d, a: r.width * r.height, ok: r.width > 200 && r.height > 120 && getComputedStyle(f).visibility !== 'hidden' }; })
      .filter(x => x.ok && x.d && x.d.body && x.d.querySelector('table tr td, [role=row], li, article')).sort((a, b) => b.a - a.a)[0];
    if (!fr) { const any = [...D.querySelectorAll('iframe')].find(f => { const r = f.getBoundingClientRect(); return r.width > 200 && r.height > 120; }); if (any) say('表格可能在网页里嵌着的另一个页面（iframe）里，但这个页面不允许从外面读取。可以在新标签页单独打开它再用书签：' + (any.src || '')); return; }
    const w = fr.f.contentWindow;
    try {
      if (w.__wcSpider) { w.__wcSpider.stop(); stop(); return; } // clicked again: close the one in the frame
      const sc = fr.d.createElement('script'); sc.textContent = '(' + webSpider.toString() + ')()'; (fr.d.head || fr.d.documentElement).append(sc); sc.remove();
    } catch (e) {}
    if (w.__wcSpider) { stop(); return; }
    say('表格在网页里嵌着的另一个页面（iframe）里，没能在里面启动。可以在新标签页单独打开它再用书签：' + (fr.f.src || ''));
  }, 300);
}
