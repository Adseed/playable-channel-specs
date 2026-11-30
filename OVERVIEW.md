# 跨渠道投放准则与工程实践总览

本文提炼全部 21 个移动试玩广告（Playable Ads / IEC）渠道的共性架构、买量后台配套素材规律、包体体积预算模型、运行时协议分野、创意审核红线及静态预检器（Channel Validator）开发准则。单渠道完整技术细节与原生代码模板请查阅 [`channels/`](./channels/) 下对应文档。

---

## 1. 买量投放视角：独立 Playable vs 视频互动尾卡（IEC）与配套素材

对下游买量投放产品而言，上传试玩包前必须先区分渠道后台的**版位装配形态**：

1. **必须绑定前置视频（Lead-in Video / Top Snap）的社交与信息流渠道**：
   - **Meta (`facebook` / `facebook-zip`)**：在 App Promotion 广告层级创建信息流/Reels/Stories 试玩广告时，**强制要求配套上传一段引导视频（带 "Tap to Try" 提示）**作为信息流前贴钩子，用户点击后展开全屏试玩（Audience Network 版位可直接进试玩或作尾卡）。
   - **Snapchat (`snapchat`)**：后台强制要求上传竖版 **Top Snap 前置视频/图片**，上滑或点击进入竖屏全屏试玩。
   - **TikTok 主站信息流 (`tiktok`)**：In-Feed / Smart+ 投放需与 9:16 竖版导视视频组合（而海外 Pangle 联盟游戏流量支持激励视频尾卡或插屏试玩）。
   - **Vungle / Liftoff Monetize (`vungle`)**：Liftoff Direct 后台标准创意组由**前贴视频（15–30s 推荐，上限 61s）+ Playable Endcard ZIP** 组成（Adaptive Creative 机制决定展示顺序）。
2. **同时支持“独立全屏试玩”与“激励视频互动尾卡（IEC）”的 SDK / DSP 网络**：
   - **AppLovin、Unity Ads、Moloco、Mintegral、Liftoff DSP、Chartboost、AdColony (DT Exchange)** 均在后台提供两条路径：既可单独上传 HTML 作为插屏独立试玩（Standalone Playable），也可挂在 15–60s 视频后作为 Interactive End Card（注意：Moloco 对越南地区投放有禁用 End card 的特殊区域合规限制；Mintegral Creative Set 另要求必传 `512×512` App Icon）。
3. **资产池自由组合型（Google Ads App Campaigns）**：
   - **`google`** 仅适用于 **App campaigns for installs**（暂不支持互动/预注册活动），每个广告组最多上传 **20 个 HTML5 `.zip`**，不与单条视频 1:1 强绑，但同组强烈建议配齐标题、描述、横竖图片与视频以覆盖 Search / YouTube / Play 全版位。
4. **包内强制携带附属缩略图的特例（Kwai）**：
   - **`kwai`** 是唯一要求把封面图**直接打入 `.zip` 根目录**（`thumbnail_kwai.jpg|png`，严格 **1:1、`≥720×720 px`、`≤300 KB`**，且与 `config.json` 中 `thumbnailName` 逐字符一致）的渠道。

---

## 2. 工程架构视角：四层正交渠道模型

生产工程不应将渠道差异硬编码在业务代码里，而应拆解为四个正交层：

1. **渠道身份（`channelId`，21 个）**：面向导出选择与作品内只读环境感知（如 `ctx.host.channel`）。同一平台存在不同物理包体时拆为两个 ID（`facebook` vs `facebook-zip`）；同一包体内的接入策略（如 `google` 的 `official-sdk` 与实验性 `browser-direct`）作为渠道配置项。
2. **物理打包形态（`artifactFormat`）**：
   - **`standalone-html`（13 个渠道）**：单文件 HTML，静态代码与全部媒体 100% 内联。
   - **`zip`（8 个渠道）**：
     - **`single-html` 布局（7 个渠道）**：将全部媒体 Data URI 内联进根目录 `index.html` 再套外层 ZIP（外加所需的 `config.json` / 缩略图）。这一实践既借助外层 ZIP Deflate 消除了 Base64 的 33% 膨胀，又**一次性绕开了 Google Ads 等上传校验器对 `.mp4` / `.mp3` / `.webp` / `.json` / `.atlas` 独立文件扩展名的严苛拦截**，还天然满足 Snapchat / Vungle / TikTok“扁平一级根目录无嵌套子文件夹”的要求。
     - **`split-scripts` 布局（仅 `facebook-zip`）**：把引擎运行时、渠道适配器与作品代码拆分为同级独立 `.js` 文件，精准突破 Meta 对 `index.html` 单内联 `<script>` 约 2 MB 的静态审查上限。
3. **渠道运行时协议（`adseedAdapterId`，13 个 Adapter）**：作品统一发出渠道无关生命周期信号（`ready`、`started`、`complete(success|failure)`、`retry`、`progress(0..1)`、`end-card-shown`）与 `openStore({ trigger: 'cta' | 'automatic' })`，由 Adapter 单点翻译为目标平台协议。
4. **SDK 依赖模式（`sdkDependencyMode`）**：严格区分 `host-provided`（容器注入或同级相对 `<script src="mraid.js">`）、`remote-loaded`（`<head>` 静态加载唯一官方 HTTPS CDN 脚本：`google`、`tiktok`、`kwai`、`bigoads`）与 `host-optional`。

---

## 3. 包体大小三大计量口径与压缩铁律

| 计量口径 (`sizeAccountingBasis`) | 代表渠道 | 核心工程规律 |
| --- | --- | --- |
| **单 HTML 原始字节** (`single-html-bytes`) | AppLovin, Unity, Moloco, Mintegral, Liftoff, Tapjoy, Appier, AdColony (**DT 推荐 ≤2 MB** / 上限 5 MB), Facebook HTML (**~2 MB**) | 无外层压缩折扣！二进制媒体经 Base64 内联固定膨胀为 `ceil(n / 3) × 4`（**+33.3%**）。3.5 MB 原始图片+视频内联后即达 4.67 MB |
| **压缩后 ZIP 字节** (`compressed-zip-bytes`) | Google Ads, TikTok/Pangle, Kwai, Bigo Ads, Vungle, Snapchat, Facebook ZIP, Yandex (**标准横幅 ≤512 KB** / 专席 5 MB) | 外层 ZIP Deflate 会把 Base64 文本压回接近原始媒体字节（系数 ≈ `1.0`），同等素材比单 HTML 节省约 25%~30% |
| **渲染全程下载总量** (`downloaded-assets-and-code`) | ironSource Exchange (**4 MB**), Chartboost (5 MB) | 统计运行期下载的全部代码与资源总和；在零外链单 HTML 下即等于 HTML 文件字节数 |

### 压缩与编码生死线
- **✅ 结构化文本内层压缩**：Document JSON、Spine JSON/atlas 及单 HTML 内的构建产物适合用 `gzip` / `zstd` + Base64 内联并在启动期纯数据解压（不触发 `eval`），文本体积可缩减 75%~90%（注意：需内置轻量纯 JS 解压兜底，不裸依赖旧移动 WebView 可能缺失的 `DecompressionStream`）。
- **❌ 严禁将可执行 JS 做 `eval` / `new Function` / Blob `<script>` 壳动态执行**：会触发 Google CSP 沙盒、Meta/Moloco 安全审查拒收且彻底丢失线上堆栈。
- **❌ 严禁对已压缩媒体（PNG/JPEG/WebP/MP4/MP3）二次套 gzip**：体积收益 <1%，却使移动 WebView 启动峰值内存翻倍引发闪退。
- **✅ 源媒体降重优先级**：不透明图比选 MozJPEG / WebP；透明图用有损 WebP；Spine 预乘图集若需无损必须开启无损 WebP `exact: true` 保护透明像素 RGB；视频统一 H.264 + AAC MP4；音频用 MP3 / AAC 并试听循环接缝。

---

## 4. 关键协议分野：为什么 `complete` 与 `openStore` 必须严格解耦

| 渠道 | 游戏结束 (`complete`) 行为 | 商店跳转 (`openStore`) 行为 | 混用后果 |
| --- | --- | --- | --- |
| **Mintegral** | 胜负都**必须**调 `window.gameEnd()`（**绝不跳店**） | 单独调 `window.install()` | 漏调 `gameEnd` 在 Mindworks 检测直接不通过；误以为 `gameEnd` 会跳店则导致结算无转化 |
| **Vungle** | 调 `parent.postMessage('complete', '*')`（**在 ASOI 下会自动触发跳店！**） | 调 `parent.postMessage('download', '*')` | 通关同一帧若同时发 `complete` 和 `download` 会触发双倍跳店，被自动化审核秒拒；把 `complete` 绑在按钮上同样违规 |
| **AppLovin** | 报 `CHALLENGE_SOLVED` / `CHALLENGE_FAILED` | 调 `mraid.open(url)`；仅用户主动点击（`trigger: 'cta'`）报 `CTA_CLICKED` | 自动跳店若误报 `CTA_CLICKED` 会污染点击转化漏斗报表 |

---

## 5. 全渠道创意审核红线与特异坑点对照

### 5.1 全渠道通用红线（任何一处违反均会拒审或线上事故）
1. **首次真实用户交互前 100% 静音**；
2. **预加载防抢跑与后台零残留音频**：Unity / AppLovin / Chartboost / Liftoff 等常在视频播放期间后台预加载 WebView，必须等 `viewableChange(true)` / `gameStart()` 后再启动倒计时与动画；收到不可见或 `gameClose()` 时立即挂起全部音频与帧循环；
3. **严禁自绘关闭/跳过按钮**，也严禁调用 `mraid.useCustomClose(true)` 接管原生关闭钮；四角预留至少 `56~64 CSS px + safe-area-inset` 净空（TikTok 主站竖屏还需额外避让底部 ~660px 文案卡与右侧互动列）；
4. **零未授权外部请求 & 严禁 `window.location` 强跳**。

### 5.2 高频渠道特异坑点速查
- **Moloco 静态扫描封杀 `XMLHttpRequest` 字面量**：Moloco 官方 Checklist 明确禁止包内出现 `XMLHttpRequest` 与 `mraid.js`——即使游戏引擎只是想用 `new XMLHttpRequest()` 读取本地 `data:` URI 也会被静态扫描器一刀切拒收！打包到 Moloco 必须确保 Data URI 走纯内存解码（或 `Image` / Web Audio `decodeAudioData`）且不含 XHR 字面量。
- **Google 无同源沙盒与假手指限制**：Google 在无 `allow-same-origin` 的匿名沙盒 iframe 中运行创意，任何未包裹 `try/catch` 的 `localStorage` / `sessionStorage` / `document.cookie` 读取都会直接抛 `SecurityError` 白屏；同时建议对 `google` 渠道默认隐藏持续闪烁的引导手指防误导拒审。
- **Snapchat 竖屏独占与扁平 ZIP**：仅支持竖屏（`config.json` `orientation: 1`），纯横屏项目不可盲投；ZIP 内禁含任何子文件夹。
- **Yandex 512 KB 横幅与同步手势栈**：必须先确认买量账户投的是 Yandex Direct 标准 HTML5 横幅（硬限 ≤512 KB、≤20 文件、必填 `<meta name="ad.size">`）还是移动应用全屏试玩专席（≤5 MB）；且 `window.open(yandexHTML5BannerApi.getClickURLNum(1), '_blank')` 必须在用户点击同步调用栈中立即执行，延迟动画后再调会被浏览器拦截弹窗。
- **Tapjoy 积分墙奖励文案红线**：严禁试玩画面自行承诺“试玩即领钻石/金币”等宿主激励文案。
- **Bigo Ads 失效域名黑名单**：严禁使用早已 `NXDOMAIN` 失效的历史测试脚本 `test.bgdsp.com`，必须使用正式 `static-web.likeevideo.com/.../bgy-mraid-sdk.js`。

---

## 6. 下游静态预检工具（Validator）实现规范

若另一个产品需基于本仓库 [`channels.json`](./channels.json) 中的 `validatorRules` 构建自动化渠道包检测器，请务必遵守以下 5 条工程准则：

1. **ZIP 必须拼接全部 `.html` 与 `.js` 文本后再跑正则**：以防 `facebook-zip` 等拆分脚本包因 `index.html` 内无 `FbPlayableAd.onCTAClick` 被误判失败。
2. **检查渠道脚本未被字符串混淆**：打包器对渠道适配层只允许去空白（Minify），禁止开启 `JavaScriptObfuscator` 字符串数组加密，否则平台官方校验器与自身预检器都会找不到 `ExitApi.exit()`、`mraid.open`、`smxTracking.redirect` 等关键字。
3. **ZIP 根目录与垃圾文件检查**：断言 `entryFile`（`index.html`）及 `requiredFiles`（如 `config.json`、`thumbnail_kwai.*`）直接位于一级根目录（非 `folder/index.html`），并拦截 `__MACOSX/` 与 `.DS_Store`。
4. **多方法渠道使用 `AND` 全集校验而非 `OR`**：例如 `mintegral` 应同时验证 `gameReady`、`gameStart`、`gameEnd`、`gameClose`、`install` 五大核心钩子齐全（有重玩再检 `gameRetry`），避免只接了 `install` 漏了 `gameEnd` 的半残包混过预检。
5. **精确按渠道区分协议关键字**：`smadex` 检 `smxTracking`（不检 `mraid.open`）；`snapchat` 检 `ScPlayableAd.onCTAClick` + `orientation === 1`（拦截残留 `mraid.js`）；`moloco` 拦截 `.zip`、`mraid.js` 与 `XMLHttpRequest`。
