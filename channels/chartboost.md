---
channelId: chartboost
displayName: Chartboost
vendor: "Chartboost (LoopMe / Chartboost Exchange & Monetization)"
status: active
protocolFamily: mraid
campaignContext:
  placementTypes: ["standalone-playable", "interstitial-playable", "rewarded-video-iec"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "Chartboost 公开技术规范面向 Chartboost Exchange（OpenRTB 2.3/2.6）与 Chartboost SDK：① 独立全屏插屏/激励试玩（imp.banner，placementtype 为 interstitial 或 rewarded）无需前置视频，竞价响应必须声明 seatbid.bid.ext.crtype:\"MRAID playable\" 与 seatbid.bid.attr:[13]（Rewarded 席位 banner.ext.playableonly 恒为 true，缺字段将自动拒单）；② VAST 视频互动结束卡（imp.video，支持 VAST 2.0/3.0/4.x 的 video/mp4，最短 5~6s、默认最长 45s、发行商可配 30~120s）需配套主视频并在 <Companion><HTMLResource> 内嵌 MRAID HTML（不强制另附静态兜底图，缺省时 SDK 自动展示通用 Learn More 兜底卡；支持 Double End Cards）。原自助广告文档路径已下线，若经第三方 DSP 或 LoopMe/Chartboost 托管服务上传素材，具体后台表单与配套素材要求待向对应 DSP 或 AM 确认。"
  testingTools:
    - name: "Chartboost DSP Demo App (Exchange End-to-End Testing)"
      url: "https://docs.chartboost.com/en/partners/exchange/creative-formats/#testing-creatives"
      usage: "Chartboost 官方为接入 Exchange 的 DSP 按需提供的端到端真机测试 App（在真实 Chartboost SDK WebView 内验证渲染、关闭计时器与 mraid.open 跳店，需对测试机 IFA 或 App Bundle 定向以确保竞价返回）。注意：Monetization 文档中的 Publisher Test Mode 仅下发 Buster's Boost 占位测试广告，不能用于测试广告主试玩创意。"
    - name: "AppLovin Playable Preview (第三方 MRAID 通用真机预检辅助)"
      url: "https://p.applov.in/playablePreview?create=1"
      usage: "非 Chartboost 官方工具；用于提审前快速在真机（含 9:16 手机与 3:4 / 4:3 平板视口）检查单文件 HTML 自包含完整性、MRAID 握手与横竖屏自适应。"
delivery:
  artifactFormat: standalone-html
  zipLayout: null
  entryFile: "<name>.html"
  requiredFiles: []
  headMeta: []
  headHostScripts: []
  rootConfigJson: null
  requiredInputs: []
  accessModes: []
packageLimits:
  officialMaxBytes: null
  recommendedTargetBytes: 5000000
  sizeAccountingBasis: downloaded-assets-and-code
  maxFileCount: 1
  maxInlineScriptBytes: null
  allowedZipExtensions: null
  externalNetworkAllowed: true
  allowedExternalUrls: []
runtimeContract:
  adseedAdapterId: mraid
  sdkDependencyMode: host-provided
  remoteSdkUrl: null
  expectedGlobals: ["mraid"]
  ctaMethod: "mraid.open(storeUrl)"
  storeUrlSource: bundle-store-destination
  lifecycleSignals:
    ready: null
    started: null
    complete: null
    retry: null
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "mraid viewableChange / stateChange (SDK 9.9.0+ 新增 MRAID 3.0 exposureChange)"
    audioVolume: "SDK 9.9.0+ MRAID 3.0 audioVolumeChange（旧版 SDK 仅保证 MRAID 1/2 事件集）"
    viewport: "mraid sizeChange + getCurrentPosition/getScreenSize + window resize"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: unknown
validatorRules:
  requiredCodePatterns:
    - "\\bmraid\\b"
    - "mraid\\.open\\s*\\("
  forbiddenCodePatterns:
    - "mraid\\.useCustomClose\\s*\\(\\s*true\\s*\\)"
    - "\\b(?:window|top|parent)\\.location(?:\\.href)?\\s*="
    - "\\b(?:window|top|parent)\\.location\\.(?:assign|replace)\\s*\\("
    - "<[iI][fF][rR][aA][mM][eE](?![^>]*\\bsrcdoc\\s*=)"
    - "http://(?!www\\.w3\\.org/|ns\\.adobe\\.com/)"
  notes: "Chartboost 官方文档对 HTML 创意/结束卡无强制硬体积上限，仅官方推荐标记 + 渲染期下载资源总计 < 5 MB（Exchange OpenRTB 竞价响应 HTTP Content-Length 硬上限 20 MB、推荐 < 6 MB）；允许 HTTPS 外部 CDN 资源，但所有 URL 必须为 HTTPS（非 HTTPS 将直接渲染失败）。静态预检器应重点拦截：非 HTTPS URL、非 srcdoc 的 <iframe>、mraid.useCustomClose(true)、直接修改 window/top/parent.location 跳转，并确认明文保留 mraid 与 mraid.open(。"
reviewRedLines:
  - "HTML 广告代码或资源中存在任何非 HTTPS（http://）URL：Chartboost 要求所有 URL 必须为 HTTPS（imp.secure=1），任一非 HTTPS URL 都会导致广告渲染失败"
  - "在 HTML 广告代码中使用非 srcdoc 的 <iframe>（如 <iframe src=...>）：Chartboost Exchange 明确封禁 iframe（btype:[4]、topframe:1），仅例外支持 srcdoc= 形式"
  - "绕过 mraid.open(url) 直接修改 window.location / window.location.href 跳转（iOS 端会触发 SDK 自动关闭广告），或未在真实用户手势中触发跳店（Android SDK 9.12.1+ 对 WebView 点击跳转实施用户手势门控）"
  - "调用 mraid.useCustomClose(true) 或在创意内自绘关闭按钮：Chartboost SDK 始终渲染原生关闭按钮与倒计时（插屏 5s / 激励试玩默认 20s / VAST 结束卡 1.5s），明确不支持自定义关闭"
  - "含音频的 HTML 创意未以静音状态启动或未提供静音按钮（在 imp.banner.battr:[1,2] 或未标注音频属性时为官方强制要求）"
  - "无用户交互自动跳转落地页（Auto-redirect）、自动下载（Auto-download）、伪造系统错误或弹窗告警（IAB battr 14）等违反 Chartboost 创意内容准则的行为"
  - "通过 Chartboost Exchange 投放 Playable 时，OpenRTB 竞价响应缺失 seatbid.bid.ext.crtype:\"MRAID playable\" 或 seatbid.bid.attr:[13]（Rewarded 席位将直接自动拒单）"
evidence:
  grade: B
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Chartboost Exchange — Creative Formats (VAST, HTML / MRAID, Playables, iFrames, Audio & Testing)"
      url: "https://docs.chartboost.com/en/partners/exchange/creative-formats/"
    - title: "Chartboost Exchange — Placement Types"
      url: "https://docs.chartboost.com/en/partners/exchange/placement-types/"
    - title: "Chartboost Exchange — OpenRTB 2.6 Bid Request Specifications"
      url: "https://docs.chartboost.com/en/partners/exchange/openrtb/2.6-bid-request/"
    - title: "Chartboost Exchange — OpenRTB 2.6 Bid Response Specifications"
      url: "https://docs.chartboost.com/en/partners/exchange/openrtb/2.6-bid-response/"
    - title: "Chartboost Exchange — Network Information (Bid Response Content-Length)"
      url: "https://docs.chartboost.com/en/partners/exchange/network-information/"
    - title: "Chartboost Exchange — Pre-caching"
      url: "https://docs.chartboost.com/en/partners/exchange/precaching/"
    - title: "Chartboost Exchange — Double End Cards"
      url: "https://docs.chartboost.com/en/partners/exchange/double-end-card/"
    - title: "Chartboost Exchange — Creative Content Guidelines (Blocked Categories & Attributes)"
      url: "https://docs.chartboost.com/en/partners/exchange/creative-content-guidelines/"
    - title: "Chartboost Legal — Advertiser & Creative Content Guidelines"
      url: "https://docs.chartboost.com/en/legal/advertiser-and-creative-content-guidelines/"
    - title: "Chartboost Monetization — iOS SDK Changelog"
      url: "https://docs.chartboost.com/en/monetization/integrate/ios/changelog/"
    - title: "Chartboost Monetization — Android SDK Changelog"
      url: "https://docs.chartboost.com/en/monetization/integrate/android/changelog/"
---

# Chartboost 渠道投放规范与工程实践（`chartboost`）

## 1. 渠道定位与投放版位

Chartboost 是面向手游生态的移动应用变现、聚合与程序化交易平台（2021 年被 Zynga 收购，2024 年 12 月由 Zynga / Take-Two 出售给 **LoopMe**，现作为 LoopMe 旗下 **Chartboost Monetization / Mediation / Chartboost Exchange** 持续运营）。

> **重要产品形态说明（基于一手文档核验）**：
> - `docs.chartboost.com` 当前仅公开 **Monetization（发行商变现 SDK）**、**Mediation（聚合）** 与 **Partners（Chartboost Exchange OpenRTB 2.3/2.6 SSP）** 三大文档体系；历史 `/en/advertising/*` 自助买量文档已 404，`www.chartboost.com/advertise/` 与 `/products/dsp/` 均重定向至 `loopme.ai/chartboost/`。
> - 因此，Chartboost 一手公开的试玩广告技术合同全部落脚于 **Chartboost Exchange + Chartboost SDK WebView 运行时**（广告主通常通过接入 Chartboost Exchange 的程序化 DSP 或 LoopMe/Chartboost 托管服务采买流量）。

### 核心支持版位与 OpenRTB 标识
依据 Chartboost Exchange 官方 `Placement Types`、`Creative Formats` 与 `OpenRTB 2.6` 文档：

1. **全屏插屏试玩（`interstitial-playable` / `standalone-playable`）**：
   - Bid Request：`imp[].instl = 1`，`imp[].banner.pos = 7`，`imp[].banner.ext.placementtype = "interstitial"`，`api` 常见为 `[3, 5, 7]`（MRAID 1.0、MRAID 2.0、OMID 1.0）。只要 `battr` 未屏蔽属性 `13`（User-Interactive），即允许投放 Playable。
   - Bid Response：**必须**在竞价响应中同时声明 `seatbid[].bid[].ext.crtype: "MRAID playable"` 与 `seatbid[].bid[].attr: [13]`。
2. **全屏激励试玩（`standalone-playable` on Rewarded）**：
   - Bid Request：`imp[].instl = 1`，`imp[].rwdd = 1`，`imp[].banner.ext.placementtype = "rewarded"`，且 **`imp[].banner.ext.playableonly` 恒为 `true`**（默认仅对开通 Playable 权限的 DSP 下发 Rewarded `imp.banner`）。
   - Bid Response：**强制要求**同时包含 `seatbid[].bid[].ext.crtype: "MRAID playable"` 与 `seatbid[].bid[].attr: [13]`，否则竞价响应将**被交易所自动拒单**。
3. **VAST 视频互动结束卡（`rewarded-video-iec` / Interstitial Video End Card）**：
   - Bid Request：`imp[].video`（`video/mp4`，VAST 2.0 / 3.0 / 4.x InLine 或最多 3 层 Wrapper、强烈建议 ≤ 1 层；时长最短 5~6 秒、`2.6 Bid Request` 默认 `minduration: 6`，默认最长 45 秒、发行商可配 30~120 秒），并通过 `imp[].video.companionad` 与 `companiontype: [1, 2]`（`1 = StaticResource`，`2 = HTMLResource`）声明全屏结束卡支持，`companionad.api` 声明 MRAID 能力（`[3, 5, 7]`）。
   - **兜底与 Double End Cards**：结束卡并非技术必填（未提供时 Chartboost SDK 自动展示通用 "Learn More" 静态兜底页），但官方强烈建议提供自定义结束卡；当同时提供多个 `<Companion>` 节点时，SDK 选择第一个受支持的类型。若请求同时出现两个 `companionad` 且 `imp.ext.cbec = 1`，可配合 `bundle` 与 `bid.ext.cbec = 1` 启用 **Double End Cards**（先展示广告主结束卡，再展示 Chartboost 品牌结束卡）。
4. **不支持 Playable 的版位**：
   - 标准横幅（Banner，`320×50`、`728×90`、`300×250`，以及 iOS/Android SDK 9.14.0 新增的 `300×600`）中 `banner.ext.playableonly = false` 且 `battr` 屏蔽 `13`，不支持 Playable。

---

## 2. 交付包规格与大小口径

- **运行时交付形态（`standalone-html`）**：
  - 在 Chartboost Exchange 协议层，HTML/MRAID 试玩作为字符串直接承载于 OpenRTB `seatbid[].bid[].adm` 或 VAST `<Companion><HTMLResource>` 中，Chartboost 官方并未公开独立的“自助后台 ZIP 上传规格”。
  - 工程侧产出**单个全内联 `.html` 文件**（`<name>.html`），可直接嵌入 `adm` / `HTMLResource` 或提交给买量 DSP；若合作 DSP 或 LoopMe 托管流程要求 ZIP 上传、指定入口文件名或 ASCII 文件名约束，需以该 DSP / AM 的上传规范为准（见第 8 节）。
- **大小上限与计量口径（`downloaded-assets-and-code`）**：
  - **创意/结束卡无强制硬字节上限，但官方推荐 `< 5 MB`**：Chartboost `Creative Formats — VAST End Card FAQ` 原文明确说明：*"We recommend limiting the full size of your end card to under 5MB (i.e. ad markup + downloaded assets at rendering time) for optimal performance, though there is no strict limit."*
  - **OpenRTB 竞价响应硬上限**：Chartboost `Network Information` 规定单次 Exchange Bid Response 的 HTTP **`Content-Length` 硬上限为 `20 MB`**（官方推荐 **`< 6 MB`**，支持 `Accept-Encoding: gzip` / `Content-Encoding: gzip`）。
  - **工程建议**：常规目标控制在 **≤ 5,000,000 bytes**（留出余量确保全内联后满足 `< 5 MB` 官方推荐及绝大多数上游 DSP 的 5 MB 网关限制）；作为 VAST Video End Card 使用时可进一步压低体积，缩短视频结束切入时的首帧渲染时间。
- **外部网络与预缓存规则（关键修正）**：
  - **允许 HTTPS 外链资源，但严禁任何非 HTTPS（`http://`）URL**：Chartboost `Creative Formats` 顶部明确规定 *"All URLs in ad markup must be HTTPS. If any URLs in the payload are not HTTPS, the ads will fail to render."*（`imp[].secure` 恒为 `1`）。
  - **Pre-caching 行为**：Chartboost `Pre-caching` 文档明确指出，SDK **仅对 InLine VAST 视频文件做预缓存**（iOS SDK v8.5.0+ / Android SDK v8.3.0+），**不会预缓存 `adm` 中引用的外部 JS / 图片等资源**（发行商调用 cache 时仅缓存 `adm` 文本本身，外部资源直到广告开始渲染时才由 WebView 发起下载）。
  - **工程权衡**：官方在采用外链资源时强烈建议使用地理就近的 HTTPS CDN；但在 Adseed 单文件全内联（`standalone-html`）模式下，把核心资源直接内联在 `adm` 内可让 SDK cache `adm` 时同步就位，彻底消除渲染期外网下载白屏（前提是严格控制整体体积 `< 5 MB` 推荐值）。

---

## 3. 方向、视口与附属文件

### 3.1 横竖屏、平板视口与 `viewport` 建议
- **官方 `viewport` 推荐**：`Creative Formats` 的 *Optimizing HTML ad markup for full-screen mobile in-app* 明确建议按 IAB MRAID 最佳实践在 `<head>` 中加入全屏缩放 `<meta>`（注：官方网页原文示例存在拼写笔误 `initialscale=1`，工程实现必须写标准的 `initial-scale=1`）：
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
  ```
- **HTMLResource 结束卡缩放归属**：官方 FAQ 明确说明，Chartboost SDK **仅对 `StaticResource` 结束卡自动居中缩放**；对于 **`HTMLResource` 结束卡，全部 CSS 排版与屏幕适配完全由创意 HTML 自行控制**。
- **手机与平板多尺寸适配**：OpenRTB `2.6 Bid Request` 明确列出手机常用逻辑尺寸（如 `320×480`、`320×568`、`300×600`）与平板常用尺寸（如 `768×1024`、`1024×768`，示例请求即为 `iPad4,4`），且 Chartboost 支持 `mraid.setOrientationProperties({ allowOrientationChange, forceOrientation })`、`mraid.getScreenSize()`、`mraid.getCurrentPosition()` 与 `sizeChange` 事件。
  - **工程建议**：核心玩法画布应按安全框等比缩放（Contain），同时在手机竖横屏（9:16 / 16:9）与平板竖横屏（3:4 / 4:3）下实测，避免顶部标题或底部 CTA 在宽短视口中被裁切或与棋盘重叠。

### 3.2 附属文件与头部脚本
- **无 `config.json`，无外置缩略图附属文件**（Chartboost Exchange 层无此类要求）。
- **默认不写 `<script src="mraid.js"></script>`（`headHostScripts: []`）**：
  - Chartboost 官方文档明确指出 **`mraid` 作为全局命名空间对象由宿主直接提供**（`mraid is provided as apart of the global namespace`），且官方 `2.6 Bid Response` MRAID Playable 示例中不包含 `<script src="mraid.js"></script>`。
  - 此外，Chartboost iOS SDK Changelog **v9.9.2（2025-07-31）** 曾专门修复 *"Resolved load failures for ads using mraid.js in specific Unity integrations"*，因此默认省略 `<script src="mraid.js"></script>` 在 Chartboost SDK 全版本矩阵下更安全。
  - 若通过第三方程序化 DSP 采买 Chartboost Exchange 且该 DSP 自身的上传网关/包装器强校验 `<script src="mraid.js"></script>`，请与对应 DSP 确认后再单独启用。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 MRAID 版本支持、方法清单与跳店协议
- **MRAID 版本演进**：
  - Chartboost Exchange `Creative Formats` 与 `2.6 Bid Request` 标明基础兼容面为 **MRAID 1.0 + 部分 MRAID 2.0**（Bid Request `api` 典型值 `[3, 5, 7]`，对应 MRAID 1.0 / MRAID 2.0 / OMID 1.0）。
  - **MRAID 3.0 新增支持**：Chartboost **iOS SDK v9.9.0（2025-05-20）** 与 **Android SDK v9.9.0（2025-06-30）** 已新增 **MRAID 3.0** 支持，OpenRTB `2.6 Bid Response` 的 `ext.crtype` 也已列出 `"MRAID 3.0"`。由于线上流量仍包含低于 9.9.0 的存量 SDK，创意代码**必须以 MRAID 1.0/2.0 事件与方法作为底线，对 MRAID 3.0 事件仅做特性探测式前向兼容**。
- **Chartboost 官方文档明确列出的支持 MRAID 方法与事件**：
  - **事件（`addEventListener` / `removeEventListener`）**：`error`、`ready`、`sizeChange`、`stateChange`、`viewableChange`（SDK 9.9.0+ 前向支持 MRAID 3.0 `exposureChange` / `audioVolumeChange`）。
  - **状态与可见性**：`getState()`（`loading` / `default` / `expanded` / `resized` / `hidden`）、`isViewable()`、`getVersion()`、`supports(feature)`。
  - **尺寸与方向**：`getCurrentPosition()`、`setCurrentPosition(x, y, width, height)`、`getDefaultPosition()`、`setDefaultPosition(x, y, width, height)`、`getScreenSize()`、`setOrientationProperties({ allowOrientationChange, forceOrientation })`。
  - **跳店与关闭**：`open(url)`、`close()`、`error(messages, action)`。
  - **明确不支持**：**`mraid.useCustomClose(true)` 不支持**，宿主始终显示原生关闭按钮。
- **商店跳转（CTA）、点击追踪与隐藏态预渲染规则**：
  1. **必须使用 `mraid.open(url)`**：官方明确规定**始终使用 `mraid.open(url)`** 打开外部落地页或应用商店（拉起原生浏览器/应用商店），**不支持 `window.location.href`**。在 **iOS 端**，若广告尝试直接修改 WebView 的 `window.location`（绕过 `mraid.open()` 或 `<a href>`），**Chartboost SDK 会立即自动关闭该广告**（防止页面跳转后用户无法关闭）；在 **Android SDK 9.12.1+（2026-06-04）**，WebView 点击跳转已实行用户手势门控（*"Gated WebView clickthrough on a user gesture"*），`mraid.open(url)` 必须在真实用户点击/触摸回调栈内同步调用。
  2. **VAST HTMLResource 结束卡点击归因**：官方 FAQ 明确 `CompanionClickThrough` **不适用于** `HTMLResource` 结束卡，因此 HTML 结束卡内部**必须自行实现 `mraid.open(url)` 跳店**；但触发点击跳转时，VAST 中的 `CompanionClickTracking`（若缺失则回退 `ClickTracking`）**仍会被 SDK 自动触发上报**。若竞价响应提供 OpenRTB `seatbid.bid.ext.deeplink` 与 `ext.fallback`，SDK 按 `deeplink -> fallback -> creative clickthrough` 优先级路由。
  3. **VAST HTML 结束卡隐藏态预渲染**：官方明确说明**视频一开始播放，HTML 结束卡就会在隐藏态（hidden state）开始渲染**。因此必须按官方推荐模式在 `ready` 后检查 `mraid.isViewable()` 并监听 `viewableChange`，**直到 `viewable === true` 才启动游戏开场动画与计时器**。

### 4.2 引擎无关：标准原生 HTML / JS 最小接入代码（含静音按钮、平板适配与 MRAID 握手）

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
  />
  <title>Chartboost Playable</title>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #1a1d24;
      touch-action: none;
    }
    /* 采用 Flex 安全容器确保在 9:16 手机与 3:4 / 4:3 平板视口下均不重叠出界 */
    #safe-stage {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      height: 100%;
      /* 顶部预留 64px 工程安全边距（非官方写死像素值），避让右上/左上角原生关闭按钮与倒计时 */
      padding: calc(env(safe-area-inset-top, 0px) + 64px) 16px
               calc(env(safe-area-inset-bottom, 0px) + 20px) 16px;
    }
    #toolbar {
      width: 100%;
      display: flex;
      justify-content: flex-start;
      align-items: center;
    }
    #mute-btn {
      padding: 6px 12px;
      font: 600 13px/1.2 -apple-system, BlinkMacSystemFont, sans-serif;
      color: #fff;
      background: rgba(255, 255, 255, 0.16);
      border: 1px solid rgba(255, 255, 255, 0.25);
      border-radius: 999px;
    }
    #board-slot {
      flex: 1 1 auto;
      width: 100%;
      min-height: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    #cta-btn {
      flex: 0 0 auto;
      margin-top: 12px;
      padding: 12px 32px;
      font: 700 17px/1.2 -apple-system, BlinkMacSystemFont, sans-serif;
      color: #fff;
      background: #ff6a00;
      border: 0;
      border-radius: 999px;
    }
  </style>
</head>
<body>
  <div id="safe-stage">
    <div id="toolbar">
      <!-- Chartboost 音频策略要求：含音频创意默认静音并提供静音切换按钮 -->
      <button id="mute-btn" type="button" aria-pressed="true">Muted</button>
    </div>
    <div id="board-slot"><!-- Canvas / 核心玩法挂载区 --></div>
    <button id="cta-btn" type="button">DOWNLOAD FREE</button>
  </div>

  <script>
    (function () {
      var STORE_DESTINATION = {
        iosUrl: 'https://apps.apple.com/app/id0000000000',
        androidUrl: 'https://play.google.com/store/apps/details?id=com.example.game'
      };

      function getStoreUrl() {
        return /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent || '')
          ? STORE_DESTINATION.iosUrl
          : STORE_DESTINATION.androidUrl;
      }

      var started = false;
      var visible = false;
      var muted = true; // 始终默认静音启动（满足 battr:[1,2] 与通用音频策略）
      var hostVolumeZero = false;

      var muteBtn = document.getElementById('mute-btn');

      function applyAudioState() {
        var effectiveMuted = muted || hostVolumeZero || !visible;
        muteBtn.setAttribute('aria-pressed', String(effectiveMuted));
        muteBtn.textContent = effectiveMuted ? 'Muted' : 'Sound On';
        // 在此处同步 WebAudio / HTMLAudio 静音状态
      }

      function syncVisibility(nextVisible) {
        visible = Boolean(nextVisible);
        if (visible && !started) {
          started = true;
          // 首次可见时才启动开场动画与玩法计时（兼容 VAST End Card 视频播放期隐藏态预渲染）
        }
        // visible === true ? 恢复游戏主循环 : 暂停游戏主循环
        applyAudioState();
      }

      muteBtn.addEventListener('click', function () {
        muted = !muted;
        applyAudioState();
      });

      function onViewportChange(width, height) {
        var w = width || window.innerWidth;
        var h = height || window.innerHeight;
        var isTabletLike = Math.min(w, h) / Math.max(w, h) >= 0.68;
        void isTabletLike;
      }

      window.addEventListener('resize', function () {
        onViewportChange(window.innerWidth, window.innerHeight);
      });
      onViewportChange(window.innerWidth, window.innerHeight);

      var m = (window.mraid && typeof window.mraid.getState === 'function') ? window.mraid : null;
      if (m) {
        var onReady = function () {
          var refresh = function (isViewableFlag) {
            var notHidden = m.getState() !== 'hidden';
            syncVisibility(Boolean(isViewableFlag) && notHidden);
          };

          m.addEventListener('viewableChange', function (v) {
            refresh(v === true);
          });
          m.addEventListener('stateChange', function () {
            refresh(m.isViewable());
          });
          m.addEventListener('sizeChange', function (w, h) {
            onViewportChange(w, h);
          });
          m.addEventListener('error', function () {
            // 仅捕获 MRAID 错误，避免在旧版 iOS SDK (<9.14.1) 上依赖非标准 console 方法
          });

          // MRAID 3.0 前向兼容（Chartboost iOS/Android SDK 9.9.0+ 新增）
          try {
            m.addEventListener('exposureChange', function (exposedPercentage) {
              if (typeof exposedPercentage === 'number') {
                refresh(exposedPercentage > 0);
              }
            });
            m.addEventListener('audioVolumeChange', function (volumePercentage) {
              if (typeof volumePercentage === 'number') {
                hostVolumeZero = volumePercentage === 0;
                applyAudioState();
              }
            });
          } catch (_) {}

          if (typeof m.getCurrentPosition === 'function') {
            var pos = m.getCurrentPosition();
            if (pos && pos.width && pos.height) {
              onViewportChange(pos.width, pos.height);
            }
          }
          refresh(m.isViewable());
        };

        var readyHandled = false;
        var handleReady = function () {
          if (readyHandled) return;
          readyHandled = true;
          try { m.removeEventListener('ready', handleReady); } catch (_) {}
          onReady();
        };

        if (m.getState() === 'loading') {
          m.addEventListener('ready', handleReady);
          if (m.getState() !== 'loading') handleReady();
        } else {
          handleReady();
        }
      } else {
        syncVisibility(document.visibilityState !== 'hidden');
        document.addEventListener('visibilitychange', function () {
          syncVisibility(document.visibilityState !== 'hidden');
        });
      }

      // 必须在真实用户手势回调内同步调用 mraid.open(url)
      document.getElementById('cta-btn').addEventListener('click', function () {
        var url = getStoreUrl();
        if (m && typeof m.open === 'function') {
          m.open(url);
        } else {
          var win = window.open(url, '_blank', 'noopener,noreferrer');
          if (win) win.opener = null;
        }
      });
    })();
  </script>
</body>
</html>
```

---

## 5. 创意内容与交互投放准则

1. **原生关闭按钮、倒计时与角区避让**：
   - Chartboost SDK **始终**绘制原生关闭按钮，明确禁止在创意内自绘关闭按钮，且 **`mraid.useCustomClose(true)` 不被支持**。
   - **官方原生倒计时规则**：
     - **Interstitial MRAID / Playable**：**5 秒**倒计时后显示原生关闭按钮。
     - **Rewarded MRAID Playable**（`playableonly: true`）：默认 **20 秒**倒计时（发行商可自定义时长），在屏幕**右上角**显示小型倒计时，计时结束后展示原生关闭按钮。
     - **VAST Video End Card**：结束卡可见后 **1.5 秒**显示原生关闭按钮。
     - OpenRTB 竞价响应可通过 `seatbid.bid.ext.buttonPlacement`（可选值 `"top-right"` 或 `"top-left"`）协商 MRAID 关闭按钮所在顶角。
   - **安全边距**：Chartboost 官方文档未公布固定 CSS 像素安全区数值；工程侧建议顶部左右角预留 **≥ 64×64 CSS px**（并叠加 `env(safe-area-inset-top)`）作为防误触安全边距。
2. **音频静音与静音按钮双要求（官方明确条款）**：
   - Chartboost Exchange 全网默认封禁列表包含 IAB 属性 `1`（Audio Ad Autoplay）与 `2`（Audio Ad User Initiated）。
   - `Creative Formats — HTML Creatives Containing Audio` 明确规定：当请求含 `imp.banner.battr:[1,2]`，或 DSP 未对所有含音频创意打标 / 无法响应 `battr:[1,2]` 信号时，**所有含音频的 HTML 创意必须同时满足：（1）包含静音按钮；（2）以静音状态启动**。容器隐藏（`viewable === false` / `state === 'hidden'`）后须立即停止全部音频。
3. **严禁非 `srcdoc` 的 `<iframe>`**：
   - `Creative Formats — iFrames` 与 `2.6 Bid Request`（`btype: [4]`、`topframe: 1`）明确规定：**不支持在 HTML 广告代码中使用 `<iframe>`（仅例外支持 `srcdoc=` 提供内联内容）**，因为外链 `<iframe>` 会将点击链接困在不受控的 WebView 内部而非拉起系统外部浏览器。
4. **严禁自动跳转、自动下载与欺骗性系统弹窗**：
   - Chartboost 法律条款 `Advertiser & Creative Content Guidelines` 明确列为 **Prohibited Ad Content**：
     - **Auto-redirect**：广告加载后未经用户操作自动跳转落地页（注：iOS 全屏 VAST 视频的 SDK 级 `Auto Store` 是通过 OpenRTB `bid.ext.autostore: 1` 由宿主 SDK 在视频结束后唤起 `SKStoreProductViewController`，不属于创意 JS 自动跳转，且不适用于独立 MRAID 试玩）。
     - **Auto-download**：未经用户操作自动触发文件下载。
     - **伪造系统错误、弹窗告警、诱导收集 PII 或误导性声明**（同时对应 Exchange 封禁属性 `battr` `8` Pop、`10` 剧烈闪烁、`14` Windows Dialog / Alert Style）。
   - **引导手势（Tutorial Hand）**：Chartboost 官方公开文档未对教学引导手势做专门限制（`tutorialHandPolicy: unknown`），但须遵守“不得误导、不得伪装系统控件”的通用内容准则。
5. **可点击区域与交互边界**：
   - 官方 `Clickable Area` 说明：普通 MRAID Banner 除关闭图标外应整面可点；而 **VAST Playable 结束卡（及独立交互试玩）由自定义 HTML 决定交互与 CTA 点击区域**，游戏内试玩操作在画布内响应，显式安装/CTA 按钮在真实用户点击回调中调用 `mraid.open(url)`。

---

## 6. 数据上报与事件埋点

- **无自有试玩进度 JS 上报 API**：Chartboost 不提供类似 `ALPlayableAnalytics` 或 `dapi` 的创意内玩法步骤/胜负事件上报接口。
- **交易所与归因侧追踪能力**：
  - **Open Measurement（OMID 1.0，`api: 7`）**：Chartboost iOS / Android SDK 9.3.0+ 已认证集成 IAB OM SDK（9.14.0 已升级至 OM SDK 1.6.7），支持标准可见性验证。
  - **OpenRTB & VAST 追踪**：展示、竞胜/竞败由 `burl` / `ext.imptrackers`、`nurl`、`lurl` 追踪；VAST HTML 结束卡的点击跳转会自动触发 `CompanionClickTracking`（或 `ClickTracking`）；iOS 14+ 支持 SKAdNetwork 2.0~4.0 及 SKOverlay（注意官方文档提示：用户直接点击 SKOverlay 时 Apple 不回调点击事件，因此不会触发 `ClickTracking` / `CompanionClickTracking`）。
- 在 Adseed 架构中，`chartboost` 复用标准 `mraid` Adapter，内部玩法生命周期事件不发出私有桥接调用。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检器（Channel Validator）实现规则
- **必含代码特征**：
  - `\\bmraid\\b` 与 `mraid\\.open\\s*\\(`（未混淆明文调用）。
- **禁含代码特征（Error 级，100% 对应一手文档红线）**：
  - `mraid\\.useCustomClose\\s*\\(\\s*true\\s*\\)`（官方明确不支持）。
  - `\\b(?:window|top|parent)\\.location(?:\\.href)?\\s*=` 与 `\\b(?:window|top|parent)\\.location\\.(?:assign|replace)\\s*\\(`（官方明确不支持，且 iOS 端直接导致广告自动关闭）。
  - `<[iI][fF][rR][aA][mM][eE](?![^>]*\\bsrcdoc\\s*=)`（官方明确禁止非 `srcdoc=` 的 iframe）。
  - `http://(?!www\\.w3\\.org/|ns\\.adobe\\.com/)`（官方明确要求全部 URL 必须 HTTPS，否则渲染失败；豁免 SVG/XML 命名空间 URI）。
- **体积提示（Warning / 推荐项，非 Chartboost 硬上限）**：
  - 单文件 HTML 体积 `> 5,242,880 bytes`（5 MB）时发出性能与上游 DSP 网关超限警告；若作为 OpenRTB 全内联 `adm` 传输且接近或超过 `6 MB`（Bid Response 推荐上限）/ `20 MB`（Bid Response 硬上限）则高优告警。

### 7.2 官方与辅助测试工具
1. **Chartboost DSP Demo App（官方端到端测试）**：
   - 按 `Creative Formats — Testing Creatives` 与 `Integration & Testing`，Chartboost 可向接入 Exchange 的 DSP 按需提供 **DSP Demo App**，通过定向测试机 IFA 或 App Bundle 在真实 Chartboost SDK WebView 中实测 HTML/MRAID 渲染、关闭计时器（5s / 20s / 1.5s）与跳店链路。
   - **切勿混淆**：Chartboost Monetization 的 **Publisher Test Mode**（`docs.chartboost.com/en/monetization/test-mode/`）只会下发 Chartboost 自带的 *Buster's Boost* 占位测试广告，用于发行商验收 SDK 集成，**不能用于测试广告主试玩素材**。
2. **AppLovin Playable Preview（第三方快速预检）**：
   - 在未拿到 DSP Demo App 联调环境前，可用 `https://p.applov.in/playablePreview?create=1` 在真机快速验证单文件自包含、MRAID 2.0 握手及横竖屏/平板排版（注意它不能替代 Chartboost SDK 的 iOS `window.location` 自动关闭策略、Android 9.12.1+ 手势门控与倒计时实测）。

### 7.3 工程踩坑总结（来自一手文档与 SDK Changelog）
1. **VAST HTML 结束卡隐藏态预渲染抢跑**：
   - 官方文档明确指出，HTML 结束卡在**视频刚开始播放时即进入隐藏态渲染**。若把倒计时、引导动画或音频挂在 `DOMContentLoaded` / `window.onload` 上，等 15~45 秒视频播完切出结束卡时，交互流程早已走完或超时失败。务必锚定 `mraid.isViewable() === true` + `viewableChange`。
2. **iOS 端 `window.location` 自动关广告 & Android 9.12.1+ 手势门控**：
   - 任何第三方库或跳转逻辑若误改 `window.location`，在 Chartboost iOS SDK 下会**直接秒关广告**；在 Android SDK 9.12.1+ 下，若跳店未发生在同步用户手势回调内，会被 WebView 拦截。
3. **旧版 iOS SDK（`< 9.14.1`）`console` 覆盖坑**：
   - Chartboost iOS SDK **v9.14.1（2026-09-14）** 才修复 *"Fixed an issue where SDK logging replaced the page's console object, which could prevent interactive ads that use other console methods from rendering"*。生产构建应移除或保护 `console.debug` / `console.table` / `console.group` 等调用，防止在存量旧版 iOS SDK 中因 `console` 方法缺失导致脚本异常白屏。
4. **旧版 iOS SDK（`< 9.9.2`）Unity 环境 `mraid.js` 加载失败坑**：
   - iOS SDK v9.9.2 修复了特定 Unity 集成中使用 `mraid.js` 导致加载失败的问题；Chartboost 原生注入全局 `mraid`，默认不写 `<script src="mraid.js"></script>` 即可规避。
5. **Android 端从内置浏览器返回后结束卡状态丢失（`< 9.14.1`）**：
   - Android SDK v9.14.1 修复了用户从内置浏览器返回后交互结束卡丢失状态的问题，且 v9.13.0 起在内置浏览器打开期间会暂停当前广告；游戏逻辑需妥善响应 `viewableChange` / `stateChange` 的暂停与恢复。

### 7.4 提审前自检 Checklist
- [ ] 单文件 `.html` 建议 ≤ 5 MB（避免渲染期卡顿并兼容多数买量 DSP 限制），且全部 URL 均为 `https://`（零 `http://` 链接）。
- [ ] 无任何非 `srcdoc=` 的 `<iframe>` 标签。
- [ ] 保留清晰的 `mraid` 与 `mraid.open(` 明文调用，未调用 `mraid.useCustomClose(true)`，未修改 `window.location` / `top.location`，未自绘关闭按钮。
- [ ] 所有 `mraid.open(url)` 均在真实用户手势回调内同步触发；无自动跳转或自动下载。
- [ ] 含音频创意默认以静音启动，界面提供清晰的静音/取消静音切换按钮，容器不可见时立即停音。
- [ ] 在 `mraid.isViewable() === true` 之前不启动倒计时与开场动画（防止 VAST 结束卡预渲染抢跑）。
- [ ] 已在手机（9:16 / 16:9）与平板（3:4 / 4:3）视口下实测无裁切重叠，顶部左右角留足原生关闭按钮与倒计时避让空间，且生产包不依赖非标准 `console.*` 方法。

---

## 8. 待确认边界与官方参考资料

### 8.1 仍待与买量 DSP 或 LoopMe / Chartboost AM 确认的边界（证据等级 `B`）
Chartboost Exchange 与 SDK 的运行时技术合同已由上述一手文档充分覆盖；但因 Chartboost 无公开的自助广告主创意上传门户规范（原 `/en/advertising/*` 已 404），以下**上传网关与托管投放层**细节未在公开一手文档中定义，首次投放前需向**对应买量 DSP 或 LoopMe / Chartboost AM** 确认：

1. **上传封装形态与文件名约束**：目标 DSP 或 LoopMe 托管流程是否除单文件 HTML 外还接受 `.zip` 包、是否限制入口文件名或强制纯 ASCII 文件名。
2. **上游 DSP 附加体积上限与外链禁令**：Chartboost Exchange 本身对 HTML 创意无硬字节上限（推荐 `< 5 MB`，OpenRTB Bid Response `Content-Length` 硬上限 `20 MB` / 推荐 `< 6 MB`）且允许 HTTPS CDN，但具体买量 DSP 后台常单独执行 `5 MB` 或 `2 MB` 硬校验及零外链策略。
3. **`<script src="mraid.js"></script>` 与点击宏**：Chartboost SDK 自身全局注入 `mraid` 无需标签；若某外部 DSP 网关强校验 `<script src="mraid.js"></script>` 或要求在 `mraid.open(...)` 内写入 DSP 点击追踪宏（如 AppsFlyer OneLink / OpenRTB 宏），需按该 DSP 模板适配。
4. **原生关闭按钮与倒计时的精确安全区像素尺寸**：官方文档仅明确位置（Rewarded 位于右上角，MRAID 可通过 `ext.buttonPlacement` 选 `"top-right"` / `"top-left"`）与时长（5s / 20s / 1.5s），未给出固定 CSS 像素框尺寸。
5. **MRAID 3.0 存量覆盖率**：iOS/Android SDK 9.9.0（2025 年中）起新增 MRAID 3.0 支持，但 `2.6 Bid Request` 文档示例仍以 `api: [3, 5, 7]` 为主，实际线上可依赖 MRAID 3.0 事件（`exposureChange` / `audioVolumeChange`）的流量占比待与 Exchange / DSP 确认。

### 8.2 一手官方参考资料（均已直接抓取并验证 HTTP 200）
- [Chartboost Exchange — Creative Formats](https://docs.chartboost.com/en/partners/exchange/creative-formats/)
- [Chartboost Exchange — Placement Types](https://docs.chartboost.com/en/partners/exchange/placement-types/)
- [Chartboost Exchange — OpenRTB 2.6 Bid Request Specifications](https://docs.chartboost.com/en/partners/exchange/openrtb/2.6-bid-request/)
- [Chartboost Exchange — OpenRTB 2.6 Bid Response Specifications](https://docs.chartboost.com/en/partners/exchange/openrtb/2.6-bid-response/)
- [Chartboost Exchange — Network Information](https://docs.chartboost.com/en/partners/exchange/network-information/)
- [Chartboost Exchange — Pre-caching](https://docs.chartboost.com/en/partners/exchange/precaching/)
- [Chartboost Exchange — Double End Cards](https://docs.chartboost.com/en/partners/exchange/double-end-card/)
- [Chartboost Exchange — Creative Content Guidelines](https://docs.chartboost.com/en/partners/exchange/creative-content-guidelines/)
- [Chartboost Legal — Advertiser & Creative Content Guidelines](https://docs.chartboost.com/en/legal/advertiser-and-creative-content-guidelines/)
- [Chartboost Monetization — iOS SDK Changelog](https://docs.chartboost.com/en/monetization/integrate/ios/changelog/)
- [Chartboost Monetization — Android SDK Changelog](https://docs.chartboost.com/en/monetization/integrate/android/changelog/)
