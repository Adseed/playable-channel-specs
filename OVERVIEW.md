# 跨渠道投放准则与工程实践总览

本文基于 2026-12-09 对全部 21 个移动试玩广告（Playable Ads / IEC）渠道的**第一手官方文档、线上生产 SDK 源码与官方校验器**核验结果，提炼共性架构、买量后台配套素材规律、ZIP 目录与 ASCII 文件名规则、包体体积预算模型、运行时协议分野、创意审核红线及静态预检器（Channel Validator）开发准则。单渠道完整技术细节、原生代码模板与一手链接请查阅 [`channels/`](./channels/) 下对应文档。

---

## 1. 买量投放视角：独立 Playable vs 视频互动尾卡（IEC）与配套素材

对下游买量投放产品而言，上传试玩包前必须先区分渠道后台的**版位装配形态**与**渠道生命周期状态**：

1. **必须绑定前置视频/图文素材（Lead-in Video / Top Snap）的社交与信息流/白名单渠道**：
   - **Meta (`facebook` / `facebook-zip`)**：App Promotion（含 Advantage+ App Campaigns）中 Facebook/Instagram Feed、Stories、Reels 必须配引导视频（支持横/方/竖全部宽高比）；Audience Network 可不展示引导视频直接进试玩。
   - **Snapchat (`snapchat`)**：强制上传竖版 9:16 **Top Snap**（视频或图片）及 App Icon，用户点击居中 **“Try It Out”** 贴纸进入竖屏全屏试玩。
   - **TikTok / TikTok Ad Network (`tiktok`)**：官方 2026-09 文档明确规定试玩素材**不能单独投放**，每条广告必须至少搭配 1 个视频/图片/轮播素材（主站 Upgraded Smart+ 建议 ≥6 条视频 + 1 个试玩；独立单投需联系 TikTok 销售开通）。
   - **Vungle / Liftoff Monetize (`vungle`)**：Liftoff Direct 后台需向 AM 申请开通 Playables 白名单，标准形态为前贴视频（推荐 15–30s、上限 61s）+ Playable ZIP（新资产另有约 1 个工作日独立审核）。
   - **Bigo Ads (`bigoads`)**：官方操作指南明确仅支持挂载在 `Horizontal & Square Video` 或 `Vertical Video` 广告下，且须联系 AM/销售开通白名单。
2. **同时支持“独立全屏试玩”与“激励视频互动尾卡（IEC）”的 SDK / DSP 网络**：
   - **AppLovin、Unity Ads、Moloco、Mintegral、Liftoff Accelerate DSP、Chartboost、AdColony (DT Exchange)** 均支持独立全屏试玩与视频后互动尾卡两条路径（注意：Moloco 自 2026-02-15 KST 起越南 Moloco SDK 不再渲染 End card，且默认开启 DCA 可将 IEC 自动作为独立试玩投放；Mintegral 需配合 `512×512` 图标、`1200×627` 主图及 ≤50 MB MP4 视频）。
3. **资产池自由组合 / 独立卡片型**：
   - **`google`**：仅适用于 **App campaigns for installs**，每组最多上传 **20 个 HTML5 `.zip`**，同组搭配 1–5 标题、1–5 描述及最多各 20 条图片/视频。
   - **`yandex`**：Yandex Direct 统一效果广告（UPC）中 Playable Ads 作为独立广告单元上传，无需前置视频，但必须按固定 15 个标准尺寸申报 `<meta name="ad.size">`。
4. **包内强制携带附属缩略图的特例（Kwai）**：
   - **`kwai`** 是唯一要求把封面图直接打入 `.zip` 内的渠道（`thumbnail_*.{jpg|jpeg|png}`，严格 **1:1、`≥720×720 px`、`≤300 KB`**，与 `config.json` 中 `thumbnailName` 逐字符一致；且官方激励广告手册暂不支持试玩，当前已核实版位为信息流）。
5. **已退市或即将停服的 `legacy-compat` 渠道（共 3 个）**：
   - **`tapjoy`（Grade C）**：视频与聚合网络已随 SDK 13.2.0 / 14.0.0 与 LevelPlay 8.0.0 退市，现行 **Unity Offerwall 仅支持 CPE 积分墙，不支持 HTML5 Playable**；Unity 体系试玩请改投 `unity`。
   - **`ironsource`（Grade A）**：Direct Demand 已于 2026-04-30 下线，Unity 于 2026-11-16 官宣 **ironSource Exchange (iSX) 与 iAds SDK 将于 2026-12-31 全面关停**（直投迁往 `unity`，程序化迁往 Unity Exchange）。
   - **`adcolony`（Grade B）**：已于 2024-01-11 并入 Digital Turbine **DT Exchange**（2026-06 Affle 收购旧商标/SDK 但无公开试玩文档），本规范以 DT Exchange MRAID 2.0 规格为准。

---

## 2. 工程架构视角：四层正交渠道模型

生产工程不应将渠道差异硬编码在业务代码里，而应拆解为四个正交层：

1. **渠道身份（`channelId`，21 个）**：面向导出选择与作品内只读环境感知。同一平台存在不同物理包体时拆为两个 ID（`facebook` vs `facebook-zip`），同一厂商不同产品线严格拆分（`liftoff` = Liftoff Accelerate DSP vs `vungle` = Liftoff Monetize / Direct）。
2. **物理打包形态（`artifactFormat`）与 ZIP 目录结构**：
   - **`standalone-html`（11 个渠道）**：`applovin`、`unity`、`ironsource`、`chartboost`、`tapjoy`（暂定）、`appier`（暂定）、`adcolony`、`mraid`、`facebook`、`moloco`、`smadex`（暂定）。
   - **`zip`（10 个渠道）**：
     - **`single-html` 布局（8 个渠道）**：`liftoff`、`mintegral`、`google`、`tiktok`、`kwai`、`bigoads`、`vungle`、`snapchat`——将媒体以 Data URI / Base64 内联进单 HTML 再打包为 `.zip`（附带所需 `config.json` / 缩略图），既用 ZIP Deflate 抵消 Base64 的 33% 膨胀，又避开 Google Ads 等对 `.mp4`/`.mp3`/`.webp`/`.atlas` 独立扩展名的拦截。
     - **`split-scripts` 布局（2 个渠道）**：
       - **`facebook-zip`**：拆出独立 `.js` 使根 `index.html` 保持在 `≤ 2 MB` 以内（规避 Meta Developer 文档中 `index.html > 2 MB` 报错，总 ZIP 上限 5 MB / ≤100 文件）。
       - **`yandex`**：Yandex Direct 俄文全套文档与英文总规范强制**压缩后 `index.html < 150 KB`**（英文帮助页 `< 500 KB`，总 ZIP 上限 3 MB / ≤20 文件），全内联单 HTML 必然超标，必须拆分独立 JS/CSS/资源文件。
   - **⚠️ ZIP 目录层级的三大阵营（极易踩坑，不可一刀切）**：
     - **强制扁平零子目录**（`index.html` 与 `config.json` 必须直接在一级根目录）：`vungle`、`snapchat`（Marketing API 明文禁止 ZIP 内任何目录结构）；`google`、`tiktok`、`bigoads`、`facebook-zip`、`yandex` 亦要求根级 `index.html`（其中 `google`/`facebook-zip`/`yandex` 允许静态资源放子目录）。
     - **强制单层外包裹目录且同名**：
       - **`mintegral`**：必须 `<name>.zip` → `<name>/<name>.html` 三者严格同名（官方上传器硬编码 `accept=".zip"`）。
       - **`kwai`**：官方要求把 `index.html`、`config.json`、`thumbnail_*.jpg|png` 放进单个目录后直接压缩成同名 `.zip`，且**压缩后禁止重命名 `.zip`**。
       - **`liftoff`**：官方 v2 / 2026 文档要求 `.zip` 包含单个创意目录（内含 `index.html` 或唯一根 HTML），Interactive Ad Validator 同时支持拖入文件夹或 `.zip` 校验。
3. **渠道运行时协议（`adseedAdapterId`）**：作品统一发出渠道无关生命周期信号（`ready`、`started`、`complete(success|failure)`、`retry`、`progress(0..1)`、`end-card-shown`）与 `openStore({ trigger: 'cta' | 'automatic' })`，由 Adapter 单点翻译为目标平台协议。
4. **SDK 依赖模式（`sdkDependencyMode`）**：
   - `host-provided`：容器自动注入（`applovin`、`unity`、`liftoff`、`chartboost`、`mintegral`、`facebook`、`moloco`、`vungle`、`snapchat`、`yandex`）或相对路径声明 `<script src="mraid.js">`（`mraid` 标准原文、`ironsource`、`adcolony`）；
   - `remote-loaded`：静态加载唯一官方 HTTPS CDN 脚本（`google`、`tiktok`、`kwai`、`bigoads`——其中 `bigoads` 官方技术文档要求放 `<body>` 内业务脚本前，`tiktok` 官方建议放 `<body>` 底部业务脚本前）；
   - `host-optional`：实验性回退模式（如 `google-browser`）。

---

## 3. 跨渠道文件名与字符集硬规则总览

客户生产投放中最高频的“文件报错”来自中文/UTF-8 项目名或空格符号。以下 7 个渠道在第一手官方文档/API 中对文件名有明确约束，**强烈建议导出工具对所有渠道默认输出纯 ASCII 文件名**：

| 渠道 | 第一手官方文件名 / 字符集硬规则 |
| --- | --- |
| **Liftoff (Accelerate)** | **明文要求仅限 ASCII 字符，严禁 UTF-8 编码文件名**，CDN 严格区分大小写；多 HTML 时入口必为 `index.html` |
| **Mintegral** | **仅限 ASCII 字母、数字、下划线 `[A-Za-z0-9_]`**，且 `<name>.zip`、外层目录 `<name>/`、入口 `<name>.html` 三者严格同名 |
| **TikTok / Ad Network** | Business API v1.3 明文限定仅允许 **`[A-Za-z0-9_-]`**（含扩展名点），**禁止空格/中文/特殊符号**，且**禁止 0 字节空文件** |
| **Google Ads** | ZIP 路径仅允许 **`[A-Za-z0-9._-]`**（禁空格与特殊符号），文件内容中的非 ASCII 字符须用 UTF-8 编码 |
| **Kwai** | 一般文件名限字母/数字/下划线（技术文档亦允许 `-`），封面图必为 `thumbnail_*.{jpg\|jpeg\|png}` 且仅含 `[A-Za-z0-9_]`；**压缩后禁止重命名 `.zip`** |
| **Yandex Direct** | 路径仅限拉丁字母、数字与 `_`/`-`/`.`，禁空格/西里尔/中文字符，区分大小写；独立 Adfox 仅限 `[A-Za-z0-9_]` |
| **Vungle / Snapchat** | 入口必为根级 `index.html`（Vungle 旧模板兼容 `ad.html`），扁平根目录无子目录 |

---

## 4. 包体大小四大计量口径与压缩铁律

| 计量口径 (`sizeAccountingBasis`) | 代表渠道与官方上限 | 核心工程规律 |
| --- | --- | --- |
| **单 HTML 原始字节** (`single-html-bytes`) | AppLovin (`5,242,880 B`), Unity (`< 5 MB`, 须 minify), Moloco (`< 5 MB`), Facebook HTML (`5 MB` Help Center / `2 MB` Dev API) | 无外层压缩折扣！二进制媒体经 Base64 内联固定膨胀 `+33.3%`（3.5 MB 原始媒体内联后达 4.67 MB） |
| **压缩后 ZIP 字节** (`compressed-zip-bytes`) | Liftoff (`5 MB`, 无视频建议 `<700KB/≤1MB`), Mintegral (`< 5 MB`), Google (`5 MB`, ≤512 文件), TikTok (`5 MB`), Kwai (`≤ 5 MB`), Bigo Ads (`5 MB`), Vungle (`5 MB`), Snapchat (`5 MB`), Facebook ZIP (`5 MB`, ≤100 文件, `index.html` 建议 ≤2 MB), **Yandex (`3 MB` Playable / `512 KB` 横幅, 压缩 `index.html < 150 KB` RU)** | 外层 ZIP Deflate 把 Base64 文本压回接近原始媒体字节（系数 ≈ `1.0`），同等素材比单 HTML 节省 ~25%–30%；但须留意 `yandex` 与 `facebook-zip` 对 `index.html` 的独立体积阈值 |
| **渲染全程下载总量** (`downloaded-assets-and-code`) | ironSource Exchange (`4 MB` 硬上限), Chartboost (`null` 无硬上限, 推荐 `< 5 MB`, Bid Response 硬限 `20 MB`) | 统计运行期下载的全部代码与资源总和（两渠道均允许 HTTPS 外部资源，但严禁 `http://`） |
| **未公开 / 标准未定** (`unverified`) | MRAID (IAB 原文 Out of Scope), AdColony / DT Exchange (仅公布推荐 `≤ 2 MB`), Tapjoy (`legacy-compat`), Appier (AM 交付), Smadex (SSO 登录墙后) | `officialMaxBytes` 一律标为 `null`，预检器仅出 Warning 提示并引导向目标 DSP/AM 确认，不做 Error 硬阻断 |

### 压缩与编码生死线
- **✅ 结构化文本内层压缩**：Document JSON、Spine JSON/atlas 可用 `gzip` + Base64 内联并在启动期纯数据解压（不触发 `eval`），并内置轻量纯 JS 解压兜底。
- **❌ 严禁将可执行 JS 做 `eval` / `new Function` / 字符串数组混淆**：不仅触发 Google/Meta/Moloco 安全审查，还会破坏 Mintegral/Vungle/Liftoff/Meta/Moloco/Google 的明文关键字静态扫描，且 Yandex Direct 明文禁止代码混淆。
- **❌ 严禁对已压缩媒体（PNG/JPEG/WebP/MP4/MP3）二次套 gzip**：体积收益 <1%，却使移动 WebView 启动峰值内存翻倍。

---

## 5. 关键协议分野：为什么 `complete` 与 `openStore` 必须严格解耦

| 渠道 | 游戏结束 (`complete`) 行为 | 商店跳转 (`openStore`) 行为 | 混用或误用后果 |
| --- | --- | --- | --- |
| **Mintegral** | 胜负都**必须**调 `window.gameEnd()`（**绝不跳店**） | 单独调 `window.install()`（禁自跳外链） | 漏调 `gameEnd` 在 Playturbo 检测台红灯拒审；无重玩按钮时须删去无用 `gameRetry` |
| **Vungle** | 调 `parent.postMessage('complete', '*')`（**ASOI 下自动触发跳店！**） | 调 `parent.postMessage('download', '*')`（**禁调用 `mraid.open`**） | 通关同一帧若同时发 `complete` 和 `download` 会双跳秒拒；非可玩 Endcard 严禁发 `complete` |
| **Bigo Ads** | 调 `BGY_MRAID.gameEnd()`（**v3.3.0 立即盖全屏透明跳店层 `#bgy_endcard`！**） | 调无参 `BGY_MRAID.open()`（**禁传 URL 字符串**） | 含 Replay 交互时过早调 `gameEnd()` 会导致全屏透明层拦截重玩点击；传 URL 会污染统计事件 |
| **AppLovin** | 报 `CHALLENGE_SOLVED` / `CHALLENGE_FAILED`（发了 `CHALLENGE_STARTED` 则必发其一） | 调 `mraid.open(url)`；仅用户主动点击报 `CTA_CLICKED` | 严禁自动跳店与首点跳店；少于 3 次交互/无胜负短体验**不要接入** `ALPlayableAnalytics` |

---

## 6. 全渠道高频特异坑点速查（全部来自一手文档与线上 SDK 实测）

- **Meta & Moloco 字面量无参 `FbPlayableAd.onCTAClick()`**：两者均无 `window.gameStart` / `window.gameClose` 协议；Moloco `CreateCreative` API 有明确错误码 `CREATIVE_TYPE_MUST_CONTAIN_ON_CTA_CLICK` 与 `CREATIVE_ON_CTA_CLICK_CANNOT_HAVE_ARGUMENT`，代码压缩或使用 `?.` + `.call()` 破坏明文 `FbPlayableAd.onCTAClick()` 会直接拒收；同时 Moloco 静态封杀 `XMLHttpRequest` 与 `mraid.js`。
- **Liftoff Accelerate vs Vungle (Liftoff Monetize)**：两者都是 `.zip` 但协议完全不兼容——`liftoff` 是 `mraid.open` / `window.open` + 纯 ASCII 文件名 + `Interactive Ad Validator`；`vungle` 是扁平零子目录 `index.html` + `parent.postMessage('download'|'complete', '*')` + **禁用内层 MRAID** + `Creative Verifier App`。
- **TikTok 线上 SDK 500ms 手势守卫**：2026-12 实测线上 `playable-sdk.js` 内置 500ms 真实触摸窗口，延迟异步调用 `window.openAppStore()` 会被拦为 `monitorAutoClick`；SDK URL 严格全小写（大写变体实测 404）。
- **Unity Ads iOS 物理静音键与视频控件**：必须以 Web Audio API 为主音频路径（`HTMLAudioElement` 无视 iOS 硬件静音开关属 Top 5 驳回原因）；`<video>` 必加 `video::-webkit-media-controls { display: none !important; }`；横屏上下系统安全区占比远大于竖屏。
- **Mintegral 禁覆写 `console` 与禁自定义 Loading**：覆盖 `window.console` 会破坏宿主跳转与 `gameClose`，检测台直接报 `Error: Do not override console methods`；禁止自制 Loading 界面。
- **Google Ads 无同源沙盒、自闭合 SVG 与空 `<video>`**：匿名 iframe 下访问 `localStorage` 必须 `try/catch`、Canvas 图片需 `crossorigin="anonymous"`；禁止 `<path />` 自闭合内联 SVG 与无 `src` 的空 `<video>`；官方 [HTML5 Validator](https://h5validator.appspot.com/adwords/asset) **目前在线服役**（勾选 *Select for App Campaigns* 跑 19 项校验）。
- **Yandex Direct 3 MB + `< 150 KB` `index.html` + 禁音视频**：Playable Ads 上限是 **3 MB**（非 5 MB），压缩后 `index.html` 须 `< 150 KB`（RU）/ `< 500 KB`（EN）故必须 `split-scripts`；必须含 `<meta name="ad.size">` 命中 15 个固定尺寸；禁止音频/视频与代码混淆；`window.open(yandexHTML5BannerApi.getClickURLNum(1), '_blank')` 须在同步点击栈执行。
- **MRAID 2.0 vs 3.0 细节陷阱**：IAB 原文规定 `loading` 态宿主仅保证 `getState` + `addEventListener`，不可过早断言全量方法；`adcolony` (DT Exchange) 仅支持 MRAID 2.0 且允许 `useCustomClose()`；`chartboost` iOS 修改 `window.location` 会直接关广告且含音频创意须自带静音切换按钮。
- **Appier 官方 MMP 归因红线**：Appier 无公开试玩规格，但其官方 ReadMe 文档明示常规新客投放须使用标准 `app.appsflyer.com` / `app.adjust.com` 链接，**勿擅自使用 AppsFlyer OneLink 或 Adjust Universal Link**。

---

## 7. 下游静态预检工具（Validator）实现规范

若产品基于 [`channels.json`](./channels.json) 中的 `validatorRules` 构建自动化渠道包检测器，请遵守以下 6 条工程准则：

1. **尊重证据等级与 `null` / 空规则**：对 `evidence.grade === "C"`（`appier`、`smadex`、`tapjoy`）或 `officialMaxBytes === null`、`sizeAccountingBasis === "unverified"` 的渠道，绝不以假设上限或未证实协议做 Error 级阻断，只输出 Warn/待确认提示。
2. **ZIP 拼接全部 `.html` 与 `.js` 文本后再跑正则**：以防 `facebook-zip`、`yandex` 等 `split-scripts` 包因入口 `index.html` 内不含拆分出去的 CTA 调用被误判失败。
3. **按渠道区分 ZIP 目录模型与文件名字符集**：不要用单一“扁平根”规则校验全部 ZIP——`vungle`/`snapchat` 严禁任何子目录；`mintegral` 强校验 `<name>.zip -> <name>/<name>.html` 三同名；`kwai` 强校验单层目录与不改名；`liftoff`/`mintegral`/`tiktok`/`google`/`yandex`/`kwai` 须校验纯 ASCII 文件名；所有 ZIP 统一拦截 `__MACOSX/`、`.DS_Store`（`tiktok` 另拦截 0 字节文件）。
4. **严格保护协议明文关键字**：压缩只允许去空白与局部作用域改名，禁止字符串数组混淆，确保 `FbPlayableAd.onCTAClick()`、`ExitApi.exit()`、`mraid.open(`、`parent.postMessage('download', '*')`、`yandexHTML5BannerApi.getClickURLNum(1)` 明文可见。
5. **精准拦截跳转而非误杀只读 `window.location`**：所有禁用 `location` 重定向的正则均已采用赋值/方法模式（`location(.href)? =(?!=)`、`location.(assign|replace)(`），避免误杀合法的 `window.location.search` / `href` 读取或比较；同时避免用裸 `"http://"` 误杀 SVG `xmlns="http://www.w3.org/2000/svg"`。
6. **多方法渠道使用 `AND` 全集校验**：如 `mintegral` 须同时验证 `gameReady`、`gameStart`、`gameEnd`、`gameClose`、`install`（含重玩时加检 `gameRetry`）；`kwai` 同时检三项 `ks_playable_*`；`bigoads` 同时检 `BGY_MRAID`、`open` 与 `gameEnd`。
