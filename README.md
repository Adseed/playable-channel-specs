# Playable Channel Specifications (`playable-channel-specs`)

本仓库汇总全球 21 个移动互动试玩广告（Playable Ads / Interactive End Cards）投放渠道的**第一方官方技术规范、广告后台投放与配套素材要求、引擎无关标准 HTML/JS 接入模板、静态预检规则及一线工程踩坑复盘**，采用**人机双友好**结构维护，供买量投放系统、创意生成/打包工具、渠道包预检服务及研发/投放团队独立消费。

> **第一手证据铁律（2026-12-09 全量核验）**：本仓库全部 21 个渠道均已逐一抓取并核对第一方官方技术页、官方 PDF、线上生产 SDK 源码或官方验证器前端逻辑。**严禁以营销官网首页充当证据来源**；对处于登录墙后或官方未公开的条款（如 `appier`、`smadex`、`tapjoy` 及部分 Exchange 侧上限），一律诚实标为 `null` / `unverified` / `unknown`，不将未经核实的假设写入阻断级校验规则。

---

## 目录结构与消费方式

```text
playable-channel-specs/
├── README.md                        # 仓库入口、接入指南、21 渠道全景表与官方测试工具汇总
├── OVERVIEW.md                      # 跨渠道深度对比：包体预算、文件名规则、配套素材矩阵、协议分野与预检准则
├── channels.json                    # 自动生成的全渠道机器可读索引（含包体/协议/版位/测试工具/预检正则）
├── schemas/
│   └── channel-spec.schema.json     # 单渠道元数据 JSON Schema (Draft 2020-12)
├── scripts/
│   └── build-index.mjs              # 零外部依赖的 Schema/章节校验与索引生成脚本（Node.js >= 20）
└── channels/
    └── <channelId>.md               # 21 个渠道的独立规范文档（统一 YAML Frontmatter + 8 节深度正文）
```

### 下游产品如何消费

1. **程序化 / 校验服务 / Agent 读取**：
   - 直接读取根目录 [`channels.json`](./channels.json)（或解析单篇 `channels/<channelId>.md` 顶部的 YAML Frontmatter），完整字段定义见 [`schemas/channel-spec.schema.json`](./schemas/channel-spec.schema.json)。
   - 每个渠道对象均提供：
     - `campaignContext`：支持的投放版位（`placementTypes`）、广告后台配套前置视频/缩略图要求（`companionAssets`）、官方预览/真机测试工具（`testingTools`）；
     - `delivery` & `packageLimits`：单 HTML / ZIP 布局、必含文件、`config.json`、官方字节上限（未公开则为 `null`）与计量口径、文件数与扩展名白名单；
     - `runtimeContract`：SDK 加载模式、预期全局对象、生命周期与 CTA 调用契约、商店链接来源；
     - `creativeGuidelines`、`validatorRules` & `reviewRedLines`：方向/静音/自动跳店/引导手准则、静态扫描必含/禁用正则模式与高频拒审红线；
     - `evidence`：证据等级（`A` / `B` / `C`）、核验日期与直接抓取核验的具体第一方技术文档 URL。
2. **研发 / 产品 / 投放团队查阅**：
   - 先读 [`OVERVIEW.md`](./OVERVIEW.md) 掌握跨渠道包体口径差异、ZIP 目录与 ASCII 文件名硬规、广告后台配套素材规律、生命周期解耦原因与预检器开发避坑；
   - 再按具体渠道查阅 `channels/<channelId>.md`（每篇第 4 节均附带**脱离特定引擎、可直接复制运行的标准原生 HTML/JS 接入模板**，第 7 节附带**官方测试工具分步验收清单**，第 8 节列出真实待确认边界与已验证的一手链接）。
3. **构建与一致性门禁**（零外部 npm 依赖，Node.js ≥ 20）：
   ```bash
   # 从 channels/*.md 重新生成汇总索引 channels.json
   npm run build

   # 校验全部 21 篇文档的 YAML Schema、8 个必填二级章节与 channels.json 同步性
   npm run check

   # 仅校验指定渠道文档
   node scripts/build-index.mjs --only=applovin,google,tiktok
   ```

---

## 21 个已适配渠道全景速查表

> 证据等级：`A` = 直接抓取并核实具体第一方公开技术规格页 / 官方 PDF / 线上 SDK 或验证器（覆盖交付形态、体积限制与核心 SDK/CTA 合同）；`B` = 直接抓取部分第一方技术文档（如 Exchange 运行时规范），但上游上传形态或硬上限未公开/需向 DSP 或 AM 确认；`C` = 无公开免登录第一方试玩技术规格（处于登录墙后或渠道已退市/不再接收 Playable），所有未证实项均诚实标为 `null` / `unverified` / `unknown`。

| # | `channelId` | 展示名称 | 状态 | 交付形态 | 官方上限与计量口径 | 后台前置视频要求 | 核心跳转 / 生命周期协议 | 关键附属物与高危红线 | 证据 |
| :-: | --- | --- | :-: | --- | --- | --- | --- | --- | :-: |
| 1 | [`applovin`](./channels/applovin.md) | AppLovin | active | 单 HTML | **5 MB**（`5,242,880 B` 单 HTML） | 视版位（IEC 必配 / 独立免配） | `mraid.open(url)` + `ALPlayableAnalytics` | 禁 `mraid.js`、禁自动跳店与首点跳店；WebGL 须降级；挑战埋点严格保序 | A |
| 2 | [`unity`](./channels/unity.md) | Unity Ads | active | 单 HTML | **5 MB**（单 HTML，须 minify） | 视版位（独立 / Video+Endcard） | `mraid.open(url)`（MRAID 3.0） | UA 免 `mraid.js`（UX 程序化必含）；须用 Web Audio 遵从 iOS 静音键；避让上下安全区 | A |
| 3 | [`ironsource`](./channels/ironsource.md) | ironSource | **legacy-compat** | 单 HTML | **4 MB**（iSX 下载总量） | 视版位 | `<script src="mraid.js">` + `mraid.open(url)` | Direct Demand 2026-04 已下线；**iSX & iAds SDK 2026-12-31 停服**；禁 `window.top`/单行注释 | A |
| 4 | [`liftoff`](./channels/liftoff.md) | Liftoff (Accelerate) | active | **ZIP** (`single-html`) | **5 MB**（压缩 ZIP；无视频建议 <700KB/≤1MB） | 视版位（VAST/IEC 配套） | `mraid.open(url)` / `window.open` | **须纯 ASCII 文件名（禁 UTF-8）且区分大小写**；单目录 `index.html`；禁 `<iframe>`/`window.location` | A |
| 5 | [`chartboost`](./channels/chartboost.md) | Chartboost | active | 单 HTML | **未设硬上限**（推荐 **< 5 MB** 下载总量） | 视版位（VAST 结束卡配视频） | `mraid.open(url)`（MRAID 2.0；SDK 9.9+ 3.0） | 强制 HTTPS（禁 `http://`）；禁非 `srcdoc` `<iframe>`；含音须默认静音+静音键；iOS 改 `location` 自动关广告 | B |
| 6 | [`tapjoy`](./channels/tapjoy.md) | Tapjoy (Unity Offerwall) | **legacy-compat** | 单 HTML（暂定） | **未公开**（`unverified`） | 视版位（待确认） | 历史 MRAID 基线（无公开试玩规范） | **视频/聚合网络已退市**；现行 Unity Offerwall 仅支持 CPE，**不支持 HTML5 Playable**；请改投 `unity` | C |
| 7 | [`appier`](./channels/appier.md) | Appier (Ad Cloud) | active | 单 HTML（暂定） | **未公开**（`unverified`） | 待 AM 确认 | 暂定 MRAID 基线（登录墙后/AM 交付） | 无公开试玩规格；**官方 MMP 文档明示常规新客用标准 AF/Adjust 链接，勿擅用 OneLink/Universal Link** | C |
| 8 | [`adcolony`](./channels/adcolony.md) | AdColony (DT Exchange) | **legacy-compat** | 单 HTML | **未公开硬限**（DT 推荐 **≤ 2 MB**） | 视版位（VAST End Card） | `<script src="mraid.js">` + `mraid.open(url)` | 已并入 DT Exchange；**仅支持 MRAID 2.0（不支持 3.0）**；Playable **允许** `useCustomClose()`（15s/30s 兜底） | B |
| 9 | [`mraid`](./channels/mraid.md) | MRAID (IAB 2.0/3.0) | active | 单 HTML（约定） | **标准未定**（`unverified`，行业常限 2–5 MB） | 视版位 | `<script src="mraid.js">` + `mraid.open(url)` | IAB 标准原文须声明唯一 `<script src="mraid.js">` 且全文勿重复字面量；`loading` 仅保 `getState`/`addEventListener` | A |
| 10 | [`mintegral`](./channels/mintegral.md) | Mintegral | active | **ZIP** (`single-html`) | **< 5 MB**（压缩 ZIP） | 视版位（后台配 512px Icon/视频） | `gameReady`/`gameEnd`/`gameRetry`/`install` + `gameStart`/`gameClose` | **仅收三同名 ZIP**（`<name>.zip -> <name>/<name>.html`，全 `[A-Za-z0-9_]`）；**禁覆写 `console`**；禁自动跳店与自绘 Loading | A |
| 11 | [`facebook`](./channels/facebook.md) | Facebook · HTML | active | 单 HTML | **5 MB**（Help Center）/ **2 MB**（Dev API 报错） | **必填**（引导视频；AN 免） | 明文无参 `FbPlayableAd.onCTAClick()` | 须竖屏响应式构建；禁 `mraid.js`/`XMLHttpRequest`/重定向；无 `gameStart`/`gameClose`；>2 MB 建议用 `facebook-zip` | A |
| 12 | [`moloco`](./channels/moloco.md) | Moloco | active | 单 HTML | **< 5 MB**（单 HTML 字节） | 视版位（DCA 可自动转独立试玩） | 明文无参 `FbPlayableAd.onCTAClick()` | **禁传 ZIP**；**严禁 `XMLHttpRequest` 与 `mraid.js`**；越南 SDK 禁用 End Card；禁带参调用 `onCTAClick` | A |
| 13 | [`smadex`](./channels/smadex.md) | Smadex | active | 单 HTML（暂定） | **未公开**（`unverified`） | 待 AM 确认 | `smxTracking.redirect()`（待 AM 确认） | 技术文档位于 Smadex Hub SSO 后；`mraid.js`、封装形态与体积上限均须先向 AM 确认 | C |
| 14 | [`google`](./channels/google.md) | Google Ads | active | ZIP (`single-html`) | **5 MB**（压缩 ZIP，≤512 文件不含目录） | 免强绑（同组配文/图/视频） | 远程 `exitapi.js` + 明文 `ExitApi.exit()` | 仅限安装活动（≤20/组）；路径仅 `[A-Za-z0-9._-]`；无同源沙盒须防 `localStorage` 崩溃；禁自闭合内联 SVG / 空 `<video>` | A |
| 15 | [`tiktok`](./channels/tiktok.md) | TikTok / Ad Network | active | ZIP (`single-html`) | **5 MB**（压缩 ZIP） | **必填**（须配视频/图/轮播，单投找销售） | 远程全小写 `playable-sdk.js` + `window.openAppStore()` | 根 `config.json`（`playable_orientation: 0`）；**纯 ASCII `[A-Za-z0-9_-]` 文件名、禁 0 字节文件**；SDK 内置 **500ms 手势守卫** | A |
| 16 | [`kwai`](./channels/kwai.md) | Kwai | active | ZIP (`single-html`) | **≤ 5 MB**（压缩 ZIP） | 视版位（信息流；激励手册暂不支持） | 远程 `kwai-playable-sdk.js` + `ks_playable_*` 三方法（返回 Promise） | **须单根目录压缩 `<Dir>.zip -> <Dir>/index.html` 且禁改名**；含 `config.json` + `thumbnail_*.jpg\|png`（1:1 ≥720px ≤300KB） | A |
| 17 | [`bigoads`](./channels/bigoads.md) | Bigo Ads | active | ZIP (`single-html`) | **5 MB**（压缩 ZIP） | **必填**（须挂在视频广告，需白名单） | `<body>` 引入 `bgy-mraid-sdk.js` + 无参 `BGY_MRAID.open()` & `gameEnd()` | 根 `config.json`（`orientation: 0`）；`gameEnd()` 立即盖全屏跳店层；禁传 URL 给 `open()`；禁失效域名 `test.bgdsp.com` | A |
| 18 | [`vungle`](./channels/vungle.md) | Vungle (Liftoff Monetize) | active | ZIP (`single-html`) | **5 MB**（压缩/总计均建议 ≤5 MB） | **必填**（前贴视频，Playables 需白名单） | `parent.postMessage('complete' \| 'download', '*')` + `ad-event-pause/resume` | **扁平根零子目录** `index.html`（旧模板 `ad.html`）；**严禁内层调用 `mraid.js`/`mraid.open`**；严禁 `complete` 与 `download` 同触发 | A |
| 19 | [`yandex`](./channels/yandex.md) | Yandex Direct | active | ZIP (**`split-scripts`**) | **3 MB**（Playable ZIP；**压缩后 `index.html` <150KB RU / <500KB EN**，≤20 文件） | 免配 | `yandexHTML5BannerApi.getClickURLNum(1)` | **Playable 也必填 `<meta name="ad.size">` 命中 15 个标准尺寸**；**禁含音视频**、禁混淆；同步点击栈调 `window.open` | A |
| 20 | [`snapchat`](./channels/snapchat.md) | Snapchat | active | ZIP (`single-html`) | **5 MB**（压缩 ZIP） | **必填**（9:16 Top Snap + App Icon） | `ScPlayableAd.onCTAClick()` | **竖屏独占**（`config.json` 值 `1`）；**API 明文禁 ZIP 内任何子目录**；禁 `mraid.js`/外链 | A |
| 21 | [`facebook-zip`](./channels/facebook-zip.md) | Facebook · ZIP | active | ZIP (`split-scripts`) | **5 MB**（ZIP，≤100 文件；Dev 文档 `index.html` ≤2 MB） | **必填**（引导视频；AN 免） | 明文无参 `FbPlayableAd.onCTAClick()`（单次即可） | 须竖屏响应式构建；根须 `./index.html`（建议 ≤2 MB）；禁 `mraid.js`/`XMLHttpRequest`/重定向；无 `gameStart`/`gameClose` | A |

---

## 官方预览与真机测试工具速查

| 渠道 | 官方验证器 / 测试 App | 核心验收事项 |
| --- | --- | --- |
| **AppLovin** | [AppLovin Playable Preview](https://p.applov.in/playablePreview?create=1) + iOS (`id6468529760`) / Android (`com.applovin.apps.playables`) App | 须带 `?create=1`；检查单 HTML ≤5,242,880 B、横竖屏旋转、首交互静音、无首点/自动跳店与 `ALPlayableAnalytics` 时序 |
| **Unity Ads** | [Ad Testing for Unity Ads 指南](https://docs.unity.com/en-us/grow/acquire/creatives/creative-packs/test) + iOS/Android App | 单 HTML 托管至带 `Access-Control-Allow-Origin: *` 的 HTTPS `.html` URL，实测 iOS 物理静音键、锁屏停音、上下安全区与 `mraid.open` |
| **Liftoff (Accelerate)** | [Interactive Ad Validator](https://app.liftoff.io/creatives/validator) + Liftoff Ads Manager 自动 QA | 拖入目录或 `.zip` 验证 `index.html` 入口、纯 ASCII 大小写一致文件名、无 `<iframe>` 与 `mraid.open` 点击，通过后打包 `.zip` 交付 |
| **Mintegral** | [Mindworks / Playturbo Playable Review](https://www.playturbo.com/review) + 真机 SDK 测试 App | 仅收三同名 `.zip`（`< 5 MB`）；完整打通局内点亮 `gameReady`/`gameStart`/`gameEnd`/`gameRetry`/`install`/`gameClose`，无覆写 `console` 报错 |
| **Google Ads** | [Google HTML5 Validator](https://h5validator.appspot.com/adwords/asset)（**在线服役**，须勾选 *Select for App Campaigns*）+ Google Ads 上传预览 | 通过 19 项自动校验（`Exit API Script`、5 MB、≤512 文件、扩展名/MIME 等）；另须在无 `allow-same-origin` 匿名沙盒自测 `localStorage` |
| **Meta (`facebook` / `facebook-zip`)** | [Meta Playable Preview](https://developers.facebook.com/tools/playable-preview/) + Ads Manager Playable Source 校验器（登录态） | 验证明文 `FbPlayableAd.onCTAClick()`、无 `mraid.js`/XHR/外链、竖屏响应式适配，并用 iPhone/Android 真机实测（官方不支持 iPad） |
| **TikTok / Ad Network** | TikTok Ads Manager Creative Library 预览 + [Business API `/v1.3/playable/validate/`](https://business-api.tiktok.com/portal/docs/check-the-status-of-a-playable-creative/v1.3) | 校验纯 ASCII `[A-Za-z0-9_-]` 文件名、零空文件、`config.json`、主站安全区与点击 500ms 内触发 `window.openAppStore()` |
| **Kwai** | [Kwai Ads Manager](https://ads.kwai.com/) 网页端 *Preview and Test Playable Ads*（登录态） | 单根目录 `.zip` 不改名上传；必须全部触发 `exposurePage`、`startPlay`、`openAppStore` 三回调亮绿灯才可保存 |
| **Bigo Ads** | Bigo Ads 后台预览 + Playable Transformer + 官方 Android Testing APK | 验证 `<body>` 载入 `bgy-mraid-sdk.js`、`config.json`、`open()` 与 `gameEnd()` 全屏蒙层行为 |
| **Vungle (Liftoff Monetize)** | [Liftoff Creative Verifier App](https://vungle.com/creative-verifier/)（iOS / Android） | 局域网传扁平根目录 `.zip` 进真机原生 SDK 实测 `index.html`、`download`/`complete` 不双发与 `ad-event-pause/resume` |
| **Snapchat** | Snapchat Creative Library **Snapcode**（7 天有效）+ Marketing API `ad-preview.snapchat.com` | 手机 Snapchat 扫码实测竖屏独占、`config.json`、零子目录 ZIP 与 `ScPlayableAd.onCTAClick()` |
| **Moloco** | Ads Manager 眼睛图标预览 + **Moloco Creative Lab** App（iOS/Android） | Web 端确认弹窗 `"Click action is working"`；App 端用 *View Logs* 排查 `XMLHttpRequest`/`mraid.js`/带参 `onCTAClick` 报错 |
| **Chartboost / AdColony (DT)** | [Chartboost DSP Demo App](https://docs.chartboost.com/en/partners/exchange/creative-formats/#testing-creatives) / [DT Exchange DSP Test App](https://docs.digitalturbine.com/dt-ads-demand/dsp-test-app) | 面向 Exchange DSP 端到端真机验收；本地粗检可辅助使用 `https://p.applov.in/playablePreview?create=1` |
| **Yandex Direct** | Yandex Direct UPC 广告上传器内置静态检查 | 上传 `.zip` 实测 3 MB / 压缩后 `index.html` 阈值、`ad.size` 匹配 15 尺寸、禁音视频与同步点击栈弹窗 |
