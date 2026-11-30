# Playable Channel Specifications (`playable-channel-specs`)

本仓库汇总全球 21 个移动互动试玩广告（Playable Ads / Interactive End Cards）投放渠道的**第一方官方技术规范、广告后台投放与配套素材要求、引擎无关标准 HTML/JS 接入模板、静态预检规则及一线工程踩坑复盘**，采用**人机双友好**结构维护，供买量投放系统、创意生成/打包工具、渠道包预检服务及研发/投放团队独立消费。

---

## 目录结构与消费方式

```text
playable-channel-specs/
├── README.md                        # 仓库入口、接入指南、21 渠道全景表与官方测试工具汇总
├── OVERVIEW.md                      # 跨渠道深度对比：包体预算、配套素材矩阵、协议分野、红线与预检器指南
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
     - `delivery` & `packageLimits`：单 HTML / ZIP 布局、必含文件、`config.json`、精确字节上限与计量口径、文件数与扩展名白名单；
     - `runtimeContract`：SDK 加载模式、预期全局对象、生命周期与 CTA 调用契约、商店链接来源；
     - `creativeGuidelines`、`validatorRules` & `reviewRedLines`：方向/静音/自动跳店/引导手准则、静态扫描必含/禁用正则模式与高频拒审红线；
     - `evidence`：证据等级（`A` / `B` / `C`）、核验日期与第一方官方文档链接。
2. **研发 / 产品 / 投放团队查阅**：
   - 先读 [`OVERVIEW.md`](./OVERVIEW.md) 掌握跨渠道包体口径差异、广告后台配套素材规律、生命周期解耦原因与预检器开发避坑；
   - 再按具体渠道查阅 `channels/<channelId>.md`（每篇第 4 节均附带**脱离特定引擎、可直接复制运行的标准原生 HTML/JS 接入模板**，第 7 节附带**官方测试工具分步验收清单**）。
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

> 证据等级：`A` = 第一方公开文档完整核实；`B` = 第一方 SDK / 部分公开文档 + 生产投放实测；`C` = 标准容器协议（MRAID）+ 生产实测，详细规格随 AM 投放单分发。

| # | `channelId` | 展示名称 | 交付形态 | 官方上限与计量口径 | 后台前置视频要求 | 核心跳转 / 生命周期协议 | 关键附属物与高危红线 | 证据 |
| :-: | --- | --- | --- | --- | --- | --- | --- | :-: |
| 1 | [`applovin`](./channels/applovin.md) | AppLovin | 单 HTML | **5 MB**（单 HTML 字节） | 视版位（IEC 必配 / 独立免配） | `mraid.open(url)` + `ALPlayableAnalytics` | 禁含 `mraid.js`；横竖双配；挑战埋点严格保序 | A |
| 2 | [`unity`](./channels/unity.md) | Unity Ads | 单 HTML | **5 MB**（单 HTML 字节） | 视版位（独立 / Video+Endcard） | `mraid.open(url)`（MRAID 3.0） | 禁含 `mraid.js`；必等 `viewableChange` 防后台偷跑 | A |
| 3 | [`ironsource`](./channels/ironsource.md) | ironSource | 单 HTML | **4 MB**（iSX 下载总量） | 视版位 | `<script src="mraid.js">` + `mraid.open(url)` | Direct Demand 已于 2026-04 下线；禁 `window.top` | A |
| 4 | [`liftoff`](./channels/liftoff.md) | Liftoff | 单 HTML | **5 MB**（部分子池 4 MB） | 视版位（IEC 必配视频） | `mraid.open(url)` | 面向 Liftoff DSP；勿与直投 `vungle` 混用 | B |
| 5 | [`chartboost`](./channels/chartboost.md) | Chartboost | 单 HTML | **5 MB**（下载总字节） | 视版位 | `mraid.open(url)` | 宿主 ~5s 注入关闭钮；重点核验 iPad 4:3 布局 | B |
| 6 | [`tapjoy`](./channels/tapjoy.md) | Tapjoy | 单 HTML | **5 MB**（单 HTML 字节） | 视版位 | `mraid.open(url)` | **严禁画面自拟积分墙宿主货币奖励承诺** | B |
| 7 | [`appier`](./channels/appier.md) | Appier | 单 HTML | **5 MB**（部分日韩 SSP 2~3 MB） | 视版位 | `mraid.open(url)` | 原样保留 OneLink/Adjust 宏；注意日韩断行 | C |
| 8 | [`adcolony`](./channels/adcolony.md) | AdColony | 单 HTML | **5 MB**（DT 推荐 **≤ 2 MB**） | 视版位 | `<script src="mraid.js">` + `mraid.open(url)` | 现属 Digital Turbine；禁调 `useCustomClose(true)` | A |
| 9 | [`mraid`](./channels/mraid.md) | MRAID | 单 HTML | **5 MB**（部分 DSP 2~4 MB） | 视版位 | `mraid.open(url)`（兼容 MRAID 2.0/3.0） | 通用 OpenRTB MRAID 母规范；本地无宿主安全降级 | A |
| 10 | [`mintegral`](./channels/mintegral.md) | Mintegral | 单 HTML | **5 MB**（单 HTML 字节） | 视版位（后台必传 512px Icon） | `gameReady`/`gameEnd`/`gameRetry`/`install` + `gameStart`/`gameClose` | 胜负都必调 `gameEnd`（不跳店）；跳店只调 `install` | A |
| 11 | [`facebook`](./channels/facebook.md) | Facebook · HTML | 单 HTML | **2 MB**（单 HTML / 内联脚本） | **必填**（后台配引导视频） | `FbPlayableAd.onCTAClick()` | 禁 `mraid.js`；2~5 MB 包请改用 `facebook-zip` | B |
| 12 | [`moloco`](./channels/moloco.md) | Moloco | 单 HTML | **5 MB**（单 HTML 字节） | 视版位（独立 / Video IEC） | `FbPlayableAd.onCTAClick()` | **禁传 ZIP**；**源码静态禁现 `XMLHttpRequest` 与 `mraid.js`** | A |
| 13 | [`smadex`](./channels/smadex.md) | Smadex | 单 HTML | **5 MB**（单 HTML 字节） | 视版位 | `<script src="mraid.js">` + `smxTracking.redirect()` | 跳转走 `smxTracking.redirect()` 而非 `mraid.open` | B |
| 14 | [`google`](./channels/google.md) | Google Ads | ZIP (`single-html`) | **5 MB**（ZIP，≤512 文件） | 免强绑（同组建议配齐视频/图） | 远程 `exitapi.js` + 字面量 `ExitApi.exit()` | 仅限安装活动（≤20个/组）；8 扩展名白名单；无同源沙盒；忌假手指 | A |
| 15 | [`tiktok`](./channels/tiktok.md) | TikTok | ZIP (`single-html`) | **5 MB**（压缩 ZIP） | 视版位（主站流必配 9:16 视频） | 远程 `playable-sdk.js` + `window.openAppStore()` | 根必含 `config.json`（`playable_orientation: 0`）；注意主站右/底遮挡 | A |
| 16 | [`kwai`](./channels/kwai.md) | Kwai | ZIP (`single-html`) | **5 MB**（压缩 ZIP） | 视版位 | 远程 `kwai-playable-sdk.js` + `ks_playable_*` 三方法 | **根必含方形缩略图**（1:1，≥720px，≤300KB）+ `config.json` | B |
| 17 | [`bigoads`](./channels/bigoads.md) | Bigo Ads | ZIP (`single-html`) | **5 MB**（压缩 ZIP） | 视版位（激励视频常绑定） | 远程 `bgy-mraid-sdk.js` + `BGY_MRAID.open()` | 根必含 `config.json`；严禁失效旧域名 `test.bgdsp.com` | B |
| 18 | [`vungle`](./channels/vungle.md) | Vungle | ZIP (`single-html`) | **5 MB**（压缩 ZIP） | **必填**（后台配前贴视频） | `parent.postMessage('complete' \| 'download', '*')` | **`complete` 会自动触发下载，严禁与 `download` 同帧双发** | A |
| 19 | [`yandex`](./channels/yandex.md) | Yandex | ZIP (`single-html`) | **512 KB**（标准横幅）/ 专席 5 MB | 免配 | `yandexHTML5BannerApi.getClickURLNum(1)` | 标准版位 ≤512KB/≤20文件/必含 `ad.size`；同步点击栈防拦弹窗 | A |
| 20 | [`snapchat`](./channels/snapchat.md) | Snapchat | ZIP (`single-html`) | **5 MB**（压缩 ZIP） | **必填**（后台配竖版 Top Snap） | `ScPlayableAd.onCTAClick()` | **竖屏独占**（`config.json` `orientation: 1`）；一级扁平根目录 | A |
| 21 | [`facebook-zip`](./channels/facebook-zip.md) | Facebook · ZIP | ZIP (`split-scripts`) | **5 MB**（ZIP，≤100 文件） | **必填**（后台配引导视频） | `FbPlayableAd.onCTAClick()` | 拆分独立 `.js` 突破内联脚本审查；预检须合并全部 `.js` 扫描 | B |

---

## 官方预览与真机测试工具速查

| 渠道 | 官方验证器 / 测试 App | 核心验收事项 |
| --- | --- | --- |
| **AppLovin** | [AppLovin Playable Preview](https://p.applov.in/playablePreview) + iOS/Android 测试 App | 检查单 HTML ≤5MB、横竖屏旋转、首交互静音、`ALPlayableAnalytics` 事件日志与 `mraid.open` |
| **Unity Ads** | **Ad Testing for Unity Ads**（App Store / Google Play） | 需将单 HTML 托管至带 CORS 头的 HTTPS `.html` URL 填入测试 App，验证 `viewableChange` 与跳店 |
| **Mintegral** | [Mindworks Playable Review](https://www.mindworks-creative.com/review/doc) | 在线拖入 HTML，逐项点亮 `gameReady`、`gameStart`、`gameEnd`、`gameRetry`、`install` 与 `gameClose` 静音 |
| **Google Ads** | Google Ads 资产上传内嵌预览 + 本地无 `allow-same-origin` 沙盒 | 验证 8 类扩展名白名单、`ExitApi.exit()` 响应、匿名沙盒不抛 `localStorage` SecurityError（注：旧 `h5validator.appspot.com` 已下线） |
| **Meta (`facebook` / `facebook-zip`)** | Meta Ads Manager Playable Source 校验器 + Creative Hub | 检查包体/脚本体积绿灯，推送至手机 Facebook/Instagram Feed 实测引导视频进试玩与 `onCTAClick` |
| **TikTok / Pangle** | TikTok Ads Manager 素材库试玩二维码预览 | 用真机 TikTok App 扫码实测主站右侧/底部安全区遮挡与 `openAppStore()` 拉起应用卡片 |
| **Snapchat** | Snapchat Creative Library 生成 **Snapcode**（7 天有效） | 真机打开 Snapchat 相机对准长按 Snapcode 解锁预览，验证竖屏贴合与 `ScPlayableAd.onCTAClick()` |
| **Vungle (Liftoff Monetize)** | **Liftoff / Vungle Creative Verifier** 测试 App | 验证根目录 `index.html` 识别、`complete` 与 `download` 均能正常触发且无重复双跳 |
| **Moloco** | Ads Manager 眼睛图标预览 + **Moloco Creative Lab** App | Web 端确认弹出 `"{intended user action} action is working"`；App 端用 `View Logs` 排查 XHR/MRAID 报错 |
| **Bigo Ads** | Bigo Ads 后台预览 + 官方 Android `Playable Ads Test Demo` APK | 验证 `config.json`、`BGY_MRAID.gameReady/gameEnd/open` 与真机跳店 |
