# 网页蜘蛛书签 · web-crawler

一个浏览器书签工具：在网页上采集表格和列表数据，自动翻页、对齐字段，导出 CSV。纯前端，无需安装软件，安装后可离线使用。

A bookmarklet that collects tables and lists from web pages — pagination, infinite scroll, field alignment, CSV export. Pure front-end; works offline once installed.

**安装页：** https://forr-forr.github.io/web-crawler-bookmarklet/

## 功能

| 功能 | 说明 |
|---|---|
| 表格识别 | 普通 `<table>`、Element UI / Ant Design / iView / vxe-table / layui 等组件库表格（含拆分表头、固定列） |
| 列表识别 | 没有表格时，自动识别重复的卡片或列表项；样式名随机变化的页面也能稳定识别 |
| 自动翻页 | 点下一页、链接翻页（后台读取，不刷新）、按钮刷新翻页（隐藏窗口）、加载更多、无限滚动、虚拟滚动 |
| 字段对齐 | 缺字段留空不错位；"部门：xx"类字段按标签归列；合并单元格展开；后出现的字段追加到末列 |
| 教一次 | 自动识别不准时，点一下表格、点一下"下一页"，按页面记住 |
| 链接列 | 有链接的列额外保存完整网址 |
| 导出 | CSV（Excel 直接打开，中文不乱码）或复制后粘贴进表格；自动去重 |

## 安装

1. 打开安装页，按 `Ctrl/⌘ + Shift + B` 显示书签栏。
2. 把 `web-crawler` 按钮拖到书签栏。
3. 打开要采集的网页，点击书签。

离线环境：把 `dist/index.html` 拷到目标电脑，用浏览器打开后同样拖动安装；或把 `dist/bookmarklet.txt` 的内容粘贴为书签网址。

## 使用

点面板上的「表格」→「开始」，采完点「导出CSV」。详细说明见安装页。

## 使用规范

- 仅用于你有权访问的系统和数据，例如你自己或所在公司的后台。
- 遵守目标网站的服务条款与 robots.txt，控制采集频率。
- 不得用于采集、汇编他人的个人信息。

## 开发

```bash
npm install
npm run build      # 生成 dist/index.html、dist/bookmarklet.txt，并存档当前版本到 versions/
npm test           # 先构建，再跑端到端测试（含安装页上每个版本按钮的检查；首次运行前执行 npx playwright install chromium）
```

- 源码：`src/spider.js`（整个工具就是一个 `webSpider()` 函数）
- 安装页模板：`site/install.tpl.html`
- 更新记录：`site/changelog.json`（构建时同步生成 `CHANGELOG.md` 和安装页里的更新记录）
- 测试页：`tests/pages/`，全部为编造的演示数据

### 发布新版本

1. 修改 `src/spider.js`。
2. 在 `site/changelog.json` 最前面加一条新版本（如 `v12`）。
3. `npm test && npm run build`，提交并推送。构建会把新版本存入 `versions/`，安装页上每个存档版本都可单独安装。

## 部署安装页

安装页是纯静态文件，任选其一：

- **GitHub Pages**：仓库已包含 `.github/workflows/pages.yml`。在仓库 Settings → Pages → Source 选 *GitHub Actions*，推送到 `main` 后自动发布。
- **Cloudflare Pages**：连接本仓库，构建命令 `npm run build`，输出目录 `dist`。

## 更新记录

见 [CHANGELOG.md](CHANGELOG.md)。

## License

[MIT](LICENSE)
