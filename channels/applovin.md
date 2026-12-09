---
channelId: applovin
displayName: "AppLovin"
vendor: "AppLovin (Axon / AppDiscovery / MAX)"
status: active
protocolFamily: mraid-with-analytics
campaignContext:
  placementTypes:
    - standalone-playable
    - rewarded-video-iec
    - interstitial-playable
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "AppLovin Ads Manager（Axon / 原 AppDiscovery）按 Creative Set 组织素材（V2 创意组每类最多 10 个素材，且必须包含 HOSTED_HTML，或包含 IMG_INTER_P + 视频 VID_LONG_P/VID_SHORT_P）。因此单文件 HTML（HOSTED_HTML）既可独立投放，也可在创意组中搭配前贴视频（MP4/MOV，MIME video/mp4、video/quicktime、video/x-m4v，9:16 竖屏，上限 1 GB / 60 秒）作为互动尾卡使用；静态尾卡 IMG_INTER_P 支持 GIF/JPEG/PNG（上限 10 MB，9:16 且最小 270×480）。HTML 无需附属缩略图或 config.json；推广应用、MMP 归因与 Custom Product Page（iOS ppid / Android listing）在后台配置，代码内须通过 mraid.open(storeUrl) 触发商店跳转。"
  testingTools:
    - name: "AppLovin Playable Preview (Web)"
      url: "https://p.applov.in/playablePreview?create=1"
      usage: "上传单个 .html 文件（前端硬校验 <= 5,242,880 bytes，accept=.html）或输入以 .html 结尾的托管地址；在模拟设备容器（预注入 MRAID 2.0 与 ALPlayableAnalytics）中测试交互、Rotate 横竖屏切换、Reload 重载及 CTA 点击反馈（提示“You have successfully clicked”），并生成真机扫码二维码；同时检测未做 Runtime Analysis 优化的 Luna WebGL 试玩。"
    - name: "AppLovin Playable Preview App (iOS)"
      url: "https://apps.apple.com/us/app/playable-preview/id6468529760"
      usage: "AppLovin 官方 iOS 真机测试应用（Bundle ID: com.applovin.apps.playable）。扫描 Web 预览器生成的二维码，在真实 AppLovin SDK 容器中复核横竖屏旋转、静音控制与 CTA 跳转触发。"
    - name: "AppLovin Playable Preview App (Android)"
      url: "https://play.google.com/store/apps/details?id=com.applovin.apps.playables"
      usage: "AppLovin 官方 Android 真机测试应用（Package: com.applovin.apps.playables）。扫描 Web 预览器生成的二维码，在真实 AppLovin SDK 容器中复核横竖屏旋转、静音控制与 CTA 跳转触发。"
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
  officialMaxBytes: 5242880
  recommendedTargetBytes: 5000000
  sizeAccountingBasis: single-html-bytes
  maxFileCount: 1
  maxInlineScriptBytes: null
  allowedZipExtensions: null
  externalNetworkAllowed: false
  allowedExternalUrls: []
runtimeContract:
  adseedAdapterId: applovin
  sdkDependencyMode: host-provided
  remoteSdkUrl: null
  expectedGlobals:
    - "mraid"
    - "ALPlayableAnalytics"
  ctaMethod: "mraid.open(storeUrl)"
  storeUrlSource: bundle-store-destination
  lifecycleSignals:
    ready: "LOADING + LOADED (only if loading screen exists) -> DISPLAYED (required when viewable & interactive)"
    started: "CHALLENGE_STARTED (optional; if used, must also implement CHALLENGE_SOLVED or CHALLENGE_FAILED)"
    complete: "CHALLENGE_SOLVED | CHALLENGE_FAILED (requires CHALLENGE_STARTED; never report technical errors as FAILED)"
    retry: "CHALLENGE_RETRY (only if CHALLENGE_FAILED is implemented, and only after failure)"
    progress: "CHALLENGE_PASS_25 | CHALLENGE_PASS_50 | CHALLENGE_PASS_75 (optional; requires CHALLENGE_STARTED)"
    endCardShown: "ENDCARD_SHOWN (optional; in-HTML end card or summary screen only)"
  hostEvents:
    visibility: "mraid viewableChange / stateChange (MRAID 2.0) + optional exposureChange (MRAID 3.0)"
    audioVolume: "mraid audioVolumeChange (optional MRAID 3.0 extension; not emitted by MRAID 2.0 preview)"
    viewport: "mraid sizeChange + window resize / orientationchange"
creativeGuidelines:
  orientations:
    - portrait
    - landscape
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: allowed
validatorRules:
  requiredCodePatterns:
    - "\\bmraid\\b"
    - "mraid\\.open\\s*\\("
  forbiddenCodePatterns:
    - "<script[^>]+src\\s*=\\s*[\"'][^\"']*mraid\\.js[\"']"
    - "<script[^>]+src\\s*=\\s*[\"']https?://"
    - "<link[^>]+href\\s*=\\s*[\"']https?://"
    - "(?:class|function|var|let|const)\\s+ALPlayableAnalytics\\b"
    - "window\\.ALPlayableAnalytics\\s*=(?!=)"
    - "window\\.mraid\\s*=(?!=)"
    - "mraid\\.useCustomClose\\s*\\(\\s*true\\s*\\)"
    - "trackEvent\\s*\\(\\s*[\"']COMPLETED[\"']\\s*\\)"
  notes: "静态预检器应核验：① 文件非 ZIP（头部非 PK）且单 HTML 原始字节数 <= 5,242,880 bytes（与 p.applov.in 前端校验一致）；② 源码包含明文 mraid 与 mraid.open( 调用；③ 无 http(s):// 外部脚本/样式引用，且省略 <script src=\"mraid.js\">（宿主直接注入 window.mraid，且 p.applov.in/mraid.js 实测返回 404）；④ 未自行定义/覆盖 window.mraid 或 window.ALPlayableAnalytics，未调用 mraid.useCustomClose(true)；⑤ 若命中已废弃的 trackEvent('COMPLETED') 给告警。"
reviewRedLines:
  - "单文件 HTML 超过 5 MB（5,242,880 bytes）硬上限，或提交 ZIP / 多文件包体"
  - "运行时发起任何外部网络请求或引用外部资源（全部资源必须以 Base64 或 Base122 内联于单 HTML 内）"
  - "自行定义或覆盖 window.ALPlayableAnalytics / window.mraid，或在单文件内引入外链 <script src=\"mraid.js\">（导致外链请求及 Preview 404）"
  - "首次用户真实交互前自动播放音频，或广告关闭/隐藏后音频未立即停止或静音"
  - "首次点击直接跳转商店（First-tap redirect）、无用户交互自动点击/自动跳转（No auto-click / auto-redirect），或在首次用户交互前提前启动广告计时器"
  - "在 MRAID ready 事件触发前（mraid.getState() === 'loading'）过早调用 MRAID API 或做 DOM/布局尺寸决策，或未使用 mraid.open() 触发点击跳转"
  - "在 MRAID 创意内自绘关闭按钮（AppLovin 为所有 MRAID 广告统一提供关闭按钮）、未同时兼容竖屏与横屏，或使用 WebGL 时缺少初始化失败/上下文丢失的 UI 回退方案"
evidence:
  grade: A
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "AppLovin — Creative Specs & Guidelines"
      url: "https://support.applovin.com/en/growth/promoting-your-apps/welcome-to-applovin/creative-specs-and-guidelines"
    - title: "AppLovin — HTML Analytics Integration"
      url: "https://support.applovin.com/en/growth/promoting-your-apps/welcome-to-applovin/playable-analytics-integration"
    - title: "AppLovin — Playable Preview Tool"
      url: "https://p.applov.in/playablePreview?create=1"
    - title: "AppLovin — oRTB Specification: Creative Types (MRAID & Playable Guidelines)"
      url: "https://support.applovin.com/en/max/demand-partners/demand-side-platforms/applovin-ortb-specification/creative-types"
    - title: "AppLovin — How to Create Creative Sets"
      url: "https://support.applovin.com/en/growth/promoting-your-apps/welcome-to-applovin/how-to-create-creative-sets"
    - title: "AppLovin — HTML Metrics API"
      url: "https://support.applovin.com/en/growth/promoting-your-apps/api/html-metrics-api"
    - title: "AppLovin — Policies for Demand Partners"
      url: "https://legal.applovin.com/policies-demand-partners/"
---

# AppLovin 渠道投放规范与工程实践（`applovin`）

## 1. 渠道定位与投放版位

### 1.1 渠道生态定位
- **官方公开事实**：AppLovin 旗下包含应用增长投放平台 **AppLovin Ads Manager / Axon（原 AppDiscovery）**、变现聚合平台 **MAX** 及程序化交易平台 **AppLovin Exchange**。其全屏 HTML Playable 广告运行在原生 SDK WebView 容器中，标准协议锁定 **IAB MRAID v2.0**，并由宿主容器自动注入第一方分析接口 `window.ALPlayableAnalytics`（以及事件枚举 `window.ALPlayableEvent`）。
- **直接买量 vs oRTB DSP 区分**：
  - **直接应用推广（Ads Manager / Growth）**：直接上传单文件 HTML（资产类型 `HOSTED_HTML`，`Content-Type: text/html`）至 Media Library 并加入 Creative Set，遵循 `Creative specs & guidelines` 与 `HTML analytics integration`。
  - **程序化 DSP 竞价（AppLovin Exchange / oRTB）**：通过 `bid.adm` 返回 MRAID 创意，受 `oRTB Specification: Creative types` 额外约束（例如激励 MRAID 默认关闭需联系对接人开通，且 oRTB 激励 MRAID 最长 30 秒，并须提供加载指示器）。本规范以 Growth 直接上传 HTML Playable 为主，同时完整纳入两份官方文档共同规定的 MRAID 2.0 与关闭按钮红线。

### 1.2 投放版位与后台 Creative Set 配套素材
在 AppLovin Ads Manager 中，素材先上传至 **Media Library**（经自动合规审核，状态为 `ACTIVE` 后方可入组，违规将被标为 `REJECTED` 且禁止加入创意组），再以 **Creative Set（创意组）** 为单位绑定至一个或多个 Campaign（支持 Creative-first 复用流）：

1. **Creative Set 组合规则（官方公开规范与 Campaign Management API）**：
   - 新建 V2 Creative Set 每种素材类型最多可包含 **10 个文件**，支持类型：`HOSTED_HTML`、`VID_LONG_P`、`VID_SHORT_P`、`IMG_BANNER`、`IMG_INTER_P`。
   - 合法创意组**必须**包含：**至少一个 `HOSTED_HTML`**（可单独投放，也可与视频混排搭配），**或者**同时包含 `IMG_INTER_P` 与视频（`VID_LONG_P` 或 `VID_SHORT_P`）。
2. **前贴视频规格（官方公开规范）**：
   - 支持格式：`MP4`、`MOV`（MIME：`video/mp4`、`video/quicktime`、`video/x-m4v`）；网站推广文档另列出 `M4V` 及最小分辨率 `270×480`。
   - 画面比例：**9:16（竖屏 Portrait）**；单文件上限 **1 GB**（AppLovin 后台会自动重编码优化移动端播放）；最长 **60 秒**。
3. **静态图片规格（若创意组使用静态尾卡/横幅/图标）**：
   - 支持格式：`GIF`、`JPEG`、`PNG`（MIME：`image/gif`、`image/jpeg`、`image/png`），上限 **10 MB**，GIF 最长 **60 秒**。
   - 官方资产尺寸表：
     - 静态尾卡 `IMG_INTER_P`：`9:16`（额外允许 `320×480`、`320×512`、`640×1138`、`768×1024`），最小 `270×480`；
     - 横幅 `IMG_BANNER`：`32:5`，最小 `320×50`；
     - 矩形 `IMG_MREC`：`6:5`（额外允许 `320×250`），最小 `300×250`；
     - 图标 `IMG_ICON`：`1:1`，最小 `50×50`。
4. **应用绑定、归因与商店跳转**：
   - Campaign 层绑定目标 App（iOS `itunes_id` / Android `package_name`）及 MMP 追踪链接（AppsFlyer / Adjust / Branch / Singular / Tenjin / Kochava 等）；Creative Set 层支持配置 **Custom Product Page**（iOS 填 `ppid` 参数值，Android 填 `listing` 参数值）。
   - HTML 包本身**不需要**任何附属封面缩略图或 `config.json`；代码侧点击 CTA 时必须调用 `mraid.open(storeUrl)` 传入明确商店链接。

---

## 2. 交付包规格与大小口径

### 2.1 交付形态、命名与字节预算
- **官方公开规范（`Creative specs & guidelines`、`Policies for Demand Partners`、`Playable Preview` 实测）**：
  - **唯一交付格式**：**单个自包含 `.html` 文件**（`Content-Type: text/html`，Playable Preview 上传框限定 `accept=".html"`，托管 URL 校验正则亦要求以 `.html` 结尾）。**不接受 ZIP 压缩包或多文件目录**。
  - **文件名与 ASCII 规则**：官方文档与 Campaign Management API **未强制固定入口文件名**（无需命名为 `index.html`，API 示例为 `playable.html`），也**未公开独立的 ASCII-only 文件名硬性条款**，API 仅要求单次批量上传内文件名唯一。工程实践仍建议使用纯 ASCII 字母/数字/短横线/下划线命名（如 `my_playable_v1.html`），避免 URL 编码与跨系统兼容问题。
  - **大小计算口径（`single-html-bytes`）**：严格按上传的**单个 HTML 文件原始字节数**计量，硬上限为 **5 MB = 5,242,880 bytes**（已在官方 Playable Preview 前端源码 `file.size <= 5242880` 直接核实）。
  - **全量内联与零外部请求**：所有图片、音视频、字体、样式与脚本**必须以 `base64` 或 `base122` 格式完全内联**在单个 HTML 文件内；**严禁任何外部资源引用与外部网络请求**（`fetch`、`XMLHttpRequest`、`WebSocket`、CDN 脚本、远程字体、外链图片或追踪像素）。
- **工程预算水位（Adseed 生产实践）**：
  - 建议导出目标控制在 **≤ 5,000,000 bytes（约 4.76 MiB）**，留足边界余量。
  - Base64 编码会产生精确 `ceil(n / 3) × 4`（约 **+33.3%**）的体积膨胀；扣除引擎与业务代码后，原始二进制图片与音频素材总量通常需控制在 **3.3 MB ~ 3.5 MB** 以内。

### 2.2 内层数据压缩与媒体瘦身边界
- **Adseed 生产实践**：
  - **结构化文本适合内层压缩**：高重复度的 JSON 场景数据、骨骼 `.json` / `.atlas` 文本可在构建期做无损压缩后 Base64 内联，启动时在内存中纯数据解压（`Uint8Array -> JSON.parse`）。
  - **避免动态代码执行壳**：不要将业务代码压缩后通过 `eval()`、`new Function()` 或动态 `Blob:` `<script>` 执行，以免影响静态扫描、CSP 或移动端 WebView 稳定性。
  - **已压缩媒体禁止二次套 gzip**：对 PNG、WebP、MP4、MP3 二次无损压缩收益极低，反而加重低端机内存峰值；媒体瘦身应在导出前通过格式选型与降码率完成。

---

## 3. 方向、视口与附属文件

- **横竖屏双适配（官方硬性红线）**：
  - 同一份单文件 HTML **必须在竖屏（Portrait）和横屏（Landscape）下均正常工作**。
  - 须同时监听 `mraid` 的 `sizeChange`（官方 Playable Preview 会在 `resize` 与 `orientationchange` 时触发无参 `sizeChange`）以及 `window` 的 `resize` / `orientationchange` 事件，动态重排画布与 UI 锚点，避免旋转后裁切、黑边或 CTA 按钮移出可视区。
- **原生关闭按钮与遮挡安全区**：
  - **官方硬性要求（`oRTB Specification: Creative types`）**：**必须移除 MRAID 广告内任何自定义关闭按钮（Remove any close button from your MRAID ad. AppLovin supplies the close button on all MRAID ads.）**。官方 Playable Preview 容器亦将 `mraid.useCustomClose()` 固定返回 `false`。
  - **容器叠加控件与安全区建议**：官方未公开关闭按钮的固定倒计时秒数与精确像素 Safe Area（属 `unknown`）。实测官方 Playable Preview 容器（`/getPreviewHTML`）还会于画面**左下角（`bottom: 0; left: 0`）**注入 Ad Info 隐私标（`al_adInfo`），而 SDK 关闭/倒计时控件通常覆盖顶部角落。工程上建议**顶部左右角（结合 `env(safe-area-inset-top)`）及左下角**避免摆放关键交互按钮或核心文案。
- **头部标签与 `<script src="mraid.js">` 说明**：
  - 无 `config.json`，无附属缩略图文件。
  - 推荐标准视口声明：`<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">`。
  - **省略 `<script src="mraid.js"></script>`（`headHostScripts: []`）**：AppLovin 官方文档**不要求**在 HTML 中手写 `<script src="mraid.js"></script>`，反而硬性禁止外部资源与外部网络请求；实测官方 Playable Preview（`p.applov.in/getPreviewHTML`）会在 `document.write(html)` **之前**直接向全局注入 `window.mraid`（`getVersion() === '2.0'`）与 `window.ALPlayableAnalytics`，且对相对路径 `https://p.applov.in/mraid.js` 发起请求会直接返回 **HTTP 404**。切勿手写外链 `mraid.js` 或在包内打包/覆盖 `window.mraid` mock。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 协议核心约束
1. **锁定 MRAID v2.0（官方硬性要求）**：
   - 官方 `Creative specs & guidelines` 与 `oRTB Creative types` 均明确要求 Playable **必须支持 MRAID v2.0**（Playable Preview 实测 `mraid.getVersion()` 返回 `'2.0'`）。
   - **必须等待 `ready` 事件**：在 `mraid.getState() === 'loading'` 时，**严禁调用任何 MRAID API、做布局/尺寸决策，或执行修改/引用 DOM 的初始化逻辑**，必须等待 `mraid.addEventListener('ready', ...)` 触发后再启动（如已非 `'loading'` 则直接初始化）。
   - **注意 `ready` 幂等性与 `viewableChange` 顺序**：实测官方 Playable Preview 容器的 `markReady()` 会**先触发 `viewableChange(true)` 再触发 `ready`**，且切回标签页时 `visibilitychange` 会再次调用 `markReady()` 重复派发 `ready`。因此 `ready` 回调**必须做幂等保护并解绑自身**，同时在 `ready` 触发后主动读取一次 `mraid.isViewable()` 与 `mraid.getState()`。
2. **可见性与音频同步**：
   - 核心依赖 MRAID 2.0 的 `viewableChange`、`stateChange` 与 `isViewable()`：当 `isViewable()` 为 `false` 或 `getState() === 'hidden'` 时，立即暂停玩法逻辑与全部音频输出；恢复可见后再恢复。
   - 虽然 AppLovin oRTB 普通 HTML 支持 MRAID 1.0/2.0/3.0，但 MRAID 3.0 的 `exposureChange` 与 `audioVolumeChange` **并非 Playable 保证事件**（实测 Playable Preview 容器仅实现 MRAID 2.0 事件，不派发 `exposureChange` 或 `audioVolumeChange`）。可作为防御性可选监听，绝不可强依赖。
3. **唯一合法点击跳转：`mraid.open(storeUrl)`**：
   - 官方明确规定：**所有点击跳转动作必须通过 `mraid.open()` 触发**，否则点击将失效并导致投放表现受损（serving broken HTML files）。
   - 严禁使用 `window.location`、`top.location` 或 `<a href>` 跳店（仅在本地无 `window.mraid` 的普通浏览器调试时降级 `window.open`）。
   - **双端商店 URL 路由**：在代码中预置 iOS App Store 与 Android Google Play 链接，运行时按 UA 区分设备传入 `mraid.open(targetUrl)`（在 Playable Preview App 真机测试中，文档注明只需确认跳转发生即可，具体落地页结果可忽略）。
4. **WebGL 异常回退（官方技术要求）**：
   - 若试玩使用 WebGL，官方硬性要求**在 WebGL 初始化失败或上下文丢失（`webglcontextlost`）时提供 UI 回退方案**（oRTB 指南亦建议初始检测失败时周期性重试检测可用性），以降低 AppLovin 监控的 `black_view_error` 与 `rendering_error`。

### 4.2 引擎无关的标准 HTML/JS 最小接入代码范例
以下代码遵循 AppLovin MRAID 2.0 规范与 `ALPlayableAnalytics` 约束，可直接接入任意 H5/Canvas/WebGL 试玩引擎：

```html
<script>
(function () {
  var STORE_URLS = {
    ios: "https://apps.apple.com/app/id0000000000",
    android: "https://play.google.com/store/apps/details?id=com.example.game"
  };

  // 仅当存在显式加载页时置为 true（无加载页必须同时省略 LOADING 与 LOADED）
  var HAS_LOADING_SCREEN = false;
  // 仅完整挑战型试玩（>= 3 次交互且从首触到跳转 >= 5 秒）启用 ALPlayableAnalytics
  var ENABLE_ANALYTICS = true;

  var state = {
    mraidReady: false,
    viewable: false,
    gameReady: false,
    userInteracted: false,
    hostMuted: false,
    loadingSent: false,
    loadedSent: false,
    displayedSent: false,
    challengeStartedSent: false,
    lastChallengeFailed: false,
    milestonesPassed: 0
  };

  var PROGRESS_MILESTONES = [
    [0.25, "CHALLENGE_PASS_25"],
    [0.50, "CHALLENGE_PASS_50"],
    [0.75, "CHALLENGE_PASS_75"]
  ];

  function getTargetStoreUrl() {
    var ua = navigator.userAgent || "";
    var isApple = /iPad|iPhone|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
    return isApple ? STORE_URLS.ios : STORE_URLS.android;
  }

  // 官方安全检查写法：绝不自行定义或覆盖 window.ALPlayableAnalytics
  function trackAL(eventName) {
    if (!ENABLE_ANALYTICS) return;
    try {
      if (
        typeof window.ALPlayableAnalytics !== "undefined" &&
        window.ALPlayableAnalytics &&
        typeof window.ALPlayableAnalytics.trackEvent === "function"
      ) {
        window.ALPlayableAnalytics.trackEvent(eventName);
      }
    } catch (_) {}
  }

  function tryTrackDisplayed() {
    if (state.viewable && state.gameReady && !state.displayedSent) {
      state.displayedSent = true;
      trackAL("DISPLAYED");
    }
  }

  function syncAudioAndLoop() {
    var shouldRun = state.viewable;
    var allowAudio = state.viewable && state.userInteracted && !state.hostMuted;
    if (window.GameApp) {
      window.GameApp.setPaused(!shouldRun);
      window.GameApp.setMuted(!allowAudio);
    }
    tryTrackDisplayed();
  }

  function handleResize() {
    if (window.GameApp && typeof window.GameApp.resize === "function") {
      window.GameApp.resize(window.innerWidth, window.innerHeight);
    }
  }

  function onMraidReady() {
    // 幂等保护：Playable Preview 切回前台时会再次触发 ready
    if (state.mraidReady) return;
    state.mraidReady = true;

    var mraid = window.mraid;
    if (typeof mraid.removeEventListener === "function") {
      mraid.removeEventListener("ready", onMraidReady);
    }

    function updateViewable() {
      var st = typeof mraid.getState === "function" ? mraid.getState() : "default";
      var isViewable = typeof mraid.isViewable === "function" ? !!mraid.isViewable() : true;
      state.viewable = st !== "hidden" && isViewable;
      syncAudioAndLoop();
    }

    mraid.addEventListener("viewableChange", function (viewable) {
      var st = typeof mraid.getState === "function" ? mraid.getState() : "default";
      state.viewable = st !== "hidden" && !!viewable;
      syncAudioAndLoop();
    });
    mraid.addEventListener("stateChange", updateViewable);
    mraid.addEventListener("sizeChange", handleResize);
    // 可选 MRAID 3.0 防御性监听（不强依赖）
    mraid.addEventListener("exposureChange", function (exposedPercentage) {
      if (typeof exposedPercentage === "number") {
        var st = typeof mraid.getState === "function" ? mraid.getState() : "default";
        state.viewable = st !== "hidden" && exposedPercentage > 0;
        syncAudioAndLoop();
      }
    });
    mraid.addEventListener("audioVolumeChange", function (volumePercentage) {
      state.hostMuted = volumePercentage === null || volumePercentage <= 0;
      syncAudioAndLoop();
    });

    updateViewable();
    handleResize();
    // 在 MRAID ready 后再挂载/初始化依赖 DOM 与视口尺寸的游戏视图
    if (window.GameApp && typeof window.GameApp.mount === "function") {
      window.GameApp.mount();
    }
  }

  function initHost() {
    // 首次真实用户手势：解锁音频并启动玩法内部计时器（绝不首点跳店）
    var unlockOnce = function () {
      if (state.userInteracted) return;
      state.userInteracted = true;
      if (window.GameApp && typeof window.GameApp.startGameplayTimer === "function") {
        window.GameApp.startGameplayTimer();
      }
      syncAudioAndLoop();
    };
    window.addEventListener("pointerdown", unlockOnce, { passive: true });
    window.addEventListener("touchstart", unlockOnce, { passive: true });
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    if (typeof window.mraid !== "undefined" && window.mraid) {
      if (window.mraid.getState() === "loading") {
        window.mraid.addEventListener("ready", onMraidReady);
      } else {
        onMraidReady();
      }
    } else {
      // 仅本地普通浏览器预览降级
      state.mraidReady = true;
      state.viewable = true;
      syncAudioAndLoop();
      handleResize();
      if (window.GameApp && typeof window.GameApp.mount === "function") {
        window.GameApp.mount();
      }
    }
  }

  function ensureChallengeStarted() {
    if (!state.challengeStartedSent) {
      state.challengeStartedSent = true;
      trackAL("CHALLENGE_STARTED");
    }
  }

  // 供玩法层调用的标准接口
  window.PlayableBridge = {
    notifyLoadingStarted: function () {
      if (HAS_LOADING_SCREEN && !state.loadingSent) {
        state.loadingSent = true;
        trackAL("LOADING");
      }
    },
    notifyGameReady: function () {
      if (state.loadingSent && !state.loadedSent) {
        state.loadedSent = true;
        trackAL("LOADED");
      }
      state.gameReady = true;
      tryTrackDisplayed();
    },
    notifyChallengeStarted: function () {
      ensureChallengeStarted();
    },
    notifyChallengeProgress: function (fraction) {
      while (state.milestonesPassed < PROGRESS_MILESTONES.length) {
        var entry = PROGRESS_MILESTONES[state.milestonesPassed];
        if (fraction < entry[0]) break;
        ensureChallengeStarted();
        state.milestonesPassed += 1;
        trackAL(entry[1]);
      }
    },
    notifyChallengeEnd: function (isWin) {
      ensureChallengeStarted();
      state.lastChallengeFailed = !isWin;
      trackAL(isWin ? "CHALLENGE_SOLVED" : "CHALLENGE_FAILED");
    },
    notifyRetry: function () {
      if (state.lastChallengeFailed) {
        state.lastChallengeFailed = false;
        trackAL("CHALLENGE_RETRY");
      }
    },
    notifyEndCardShown: function () {
      trackAL("ENDCARD_SHOWN");
    },
    // 仅由明确的用户 CTA 点击触发（AppLovin 禁止无交互自动跳转与首次点击直跳）
    openStoreFromCta: function () {
      if (!state.userInteracted) return;
      trackAL("CTA_CLICKED");
      var targetUrl = getTargetStoreUrl();
      if (typeof window.mraid !== "undefined" && window.mraid && typeof window.mraid.open === "function") {
        window.mraid.open(targetUrl);
      } else {
        window.open(targetUrl, "_blank", "noopener,noreferrer");
      }
    }
  };

  initHost();
})();
</script>
```

---

## 5. 创意内容与交互投放准则

- **首次交互前强制静音 & 关闭/隐藏即静音（官方硬性要求）**：
  - 在玩家产生**第一次真实触摸/点击**前，所有音频必须保持静音（`No auto-play`）。
  - 当广告关闭或进入隐藏状态（`hidden` / 不可见）时，所有音频必须立即停止或静音。
- **内部计时器必须在首次交互后才启动（官方硬性要求）**：
  - `Ad timer initialization`：任何玩法倒计时、超时判负或流程计时器**只能在首次用户交互之后启动**，严禁刚曝光尚未触屏就开始倒计时。
- **禁止首次点击直跳与无交互自动跳店（官方硬性红线）**：
  - `Interactivity`：广告必须是真正可玩的试玩体验，**严禁在用户的第一次点击/触摸时直接跳转商店**（First-tap redirect）。
  - `No auto-click`：**严禁在没有用户交互的情况下自动点击或自动跳转应用商店/落地页**（`autoRedirectPolicy: prohibited`）。
- **加载时间与 WebGL 健壮性（官方要求）**：
  - `Load time`：单文件必须能在合理时间内完成加载并进入可交互状态。
  - 若使用 WebGL，必须提供初始化失败或 `webglcontextlost` 的 UI 回退；如使用 Luna 等引擎导出，务必开启 Runtime Analysis 避免首帧着色器编译阻塞导致 ANR（AppLovin Playable Preview 已内置 `WebGLRenderingContext.prototype.getShaderParameter` 告警检测）。
- **内容合规与引导手势**：
  - 须遵守《AppLovin Policies for Demand Partners》，禁止欺骗性/误导性 UI 元素、规避审核机制（Cloaking）；若包含逼真 AI 生成音视频/画面，须按法规与政策要求履行披露标识义务。
  - 允许使用手指点击/拖拽等直觉化玩法引导动效，让玩家无需大段文字即可上手。

---

## 6. 数据上报与事件埋点

- **官方公开契约（`HTML analytics integration`、`HTML Metrics API`、`Playable Preview` 实测）**：
  - AppLovin SDK 在运行时自动注入 `window.ALPlayableAnalytics`（及 `window.ALPlayableEvent`），通过 `window.ALPlayableAnalytics.trackEvent('«event-name»')` 上报。
  - **三条硬约束**：① 必须始终用 `typeof window.ALPlayableAnalytics != 'undefined'` 包裹安全检查；② **绝不可自行定义 `ALPlayableAnalytics`**；③ **仅接受官方预定义白名单事件名**（自定义字符串会被直接忽略/报错），且全部事件在平台侧均按展示去重（`Deduped: Yes`）。
  - **适用前提（官方明确边界）**：仅适用于完整沉浸式挑战型试玩。官方文档明确指出**以下场景不要接入 Playable Analytics**：
    1. 完成交互少于 **3 次**的短 HTML 体验；
    2. 从首次交互起 **5 秒内**跳转的短 HTML 体验；
    3. 无胜负概念的纯展示型交互 Demo 或类尾卡 HTML（`Don't use Playable Analytics`）。
- **官方事件白名单、前置依赖、报表列与 API 字段对照**：

| 阶段 | 官方事件名 | 必选性 & 官方前置约束 | 去重 | 报表列 / HTML Metrics API 字段 |
| --- | --- | --- | --- | --- |
| 加载开始 | `LOADING` | **Optional**：仅当可交互前有加载流程/加载页时上报；无加载页必须省略 | Yes | `HTML loading` / `html_loading` |
| 加载完成 | `LOADED` | **Conditional¹**：若上报了 `LOADING` 则**必须**上报 `LOADED`；未报 `LOADING` 则**不得**上报 `LOADED` | Yes | `HTML loaded` / `html_loaded` |
| 曝光就绪 | `DISPLAYED` | **Required**：接入 Analytics 时必报；HTML 展示给用户且准备好交互时触发 | Yes | `HTML displayed` / `html_displayed` |
| 挑战开始 | `CHALLENGE_STARTED` | **Optional**：用户点击开始或有意义交互时触发；一旦接入，后续**必须**至少实现 `CHALLENGE_SOLVED` 或 `CHALLENGE_FAILED` 之一 | Yes | `Challenge started` / `challenge_started` |
| 挑战进度 | `CHALLENGE_PASS_25` / `50` / `75` | **Conditional¹**：仅在实现了 `CHALLENGE_STARTED` 时可用；分别对应 25% / 50% / 75% 挑战进度 | Yes | `Challenge pass 25/50/75` / `challenge_pass_25/50/75` |
| 挑战成功 | `CHALLENGE_SOLVED` | **Conditional¹,²**：依赖 `CHALLENGE_STARTED`；用户成功通关时触发 | Yes | `Challenge solved` / `challenge_solved` |
| 挑战失败 | `CHALLENGE_FAILED` | **Conditional¹,²**：依赖 `CHALLENGE_STARTED`；用户达成失败状态时触发；**严禁将崩溃、JS 异常、加载失败或技术超时报成 `CHALLENGE_FAILED`** | Yes | `Challenge failed` / `challenge_failed` |
| 失败重玩 | `CHALLENGE_RETRY` | **Conditional¹,²,³**：仅当实现了 `CHALLENGE_FAILED` 时可用，且**只能在用户失败后重试时调用**（胜利后重玩不得上报） | Yes | `Challenge retry` / `challenge_retry` |
| 内部结算页 | `ENDCARD_SHOWN` | **Optional**：展示 **HTML 内部**结算/总结页时上报（非外部宿主尾卡模板） | Yes | `Endcard shown` / `endcard_shown` |
| CTA 点击 | `CTA_CLICKED` | **Optional**：用户点击创意内部 CTA 按钮时上报；若首屏即有 CTA，可在 `DISPLAYED` 后的任意时刻早于 `ENDCARD_SHOWN` 触发 | Yes | `CTA clicked` / `cta_clicked` |
| 已废弃 | `COMPLETED` | **Deprecated**：旧版完成事件，新创意切勿调用 | Yes | `HTML completed` / `html_completed` |

- **官方推荐事件顺序**：
  - 正常通关：`[LOADING → LOADED] → DISPLAYED → CHALLENGE_STARTED → [PASS_25 → PASS_50 → PASS_75] → CHALLENGE_SOLVED → [ENDCARD_SHOWN] → [CTA_CLICKED]`（`CTA_CLICKED` 可视设计早于或晚于 `ENDCARD_SHOWN`）。
  - 失败重玩示例：`[LOADING → LOADED] → DISPLAYED → CHALLENGE_STARTED → [PASS_25] → CHALLENGE_FAILED → CHALLENGE_RETRY → [PASS_25 → PASS_50 → PASS_75] → CHALLENGE_SOLVED`。
- **平台自动采集的健康指标（HTML Metrics API `https://r.applovin.com/playableMetrics`）**：除上述埋点外，AppLovin 容器还会自动统计 `unique_interactions`、`unique_redirects`、`redirect_count` 以及三项健康故障指标：`black_view_error`、`rendering_error`、`runtime_error`。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 渠道包静态预检规则（供包体检测工具实现）
针对 `applovin` 单文件 HTML 导出产物，建议执行以下静态检查：

| 检查项 | 级别 | 判定逻辑与正则表达式 |
| --- | --- | --- |
| 文件容器与大小 | `error` | 拒绝 `PK\x03\x04` ZIP 归档头；单 HTML 原始字节数必须 `<= 5,242,880`（`> 5,000,000` 可给 `warning` 预警） |
| MRAID 核心引用 | `error` | 源码必须匹配 `/\bmraid\b/` 与 `/mraid\.open\s*\(/` |
| 禁用外部脚本/样式 | `error` | 拦截 `/<script[^>]+src\s*=\s*["']https?:\/\//i` 与 `/<link[^>]+href\s*=\s*["']https?:\/\//i` |
| 省略外链 `mraid.js` | `error` | 拦截 `/<script[^>]+src\s*=\s*["'][^"']*mraid\.js["']/i`（落实单文件无外链规范并规避 `p.applov.in/mraid.js` 404；注：官方文档未单独点名 `mraid.js`，而是规定所有资源内联、禁止外链） |
| 禁止覆盖宿主全局对象 | `error` | 拦截 `/(?:class\|function\|var\|let\|const)\s+ALPlayableAnalytics\b/`、`/window\.ALPlayableAnalytics\s*=(?!=)/` 及 `/window\.mraid\s*=(?!=)/` |
| 禁止自定义关闭按钮 | `error` | 拦截 `/mraid\.useCustomClose\s*\(\s*true\s*\)/` |
| 废弃事件告警 | `warning` | 拦截 `/trackEvent\s*\(\s*["']COMPLETED["']\s*\)/` |
| 内联脚本闭合逃逸 | `error` | 检查 `<script>` 数据块是否含未转义的字面量 `</script>`（会提前截断 HTML 解析） |

### 7.2 官方测试工具与提审验收流程
1. **第一步：Web 端模拟验证（[AppLovin Playable Preview](https://p.applov.in/playablePreview?create=1)）**
   - 注意必须访问带参数 `?create=1` 的官方入口（裸访问 `https://p.applov.in/playablePreview` 会报错 `"Could Not Render Ad Preview. Please Try Again."`）。
   - 拖入单文件 `.html` 或填入以 `.html` 结尾的托管地址，确认文件大小通过 `<= 5,242,880` bytes 校验且浏览器 DevTools Network 面板无任何外部请求或 404 报错；
   - 点击 **Rotate** 与 **Reload** 按钮反复检查竖屏/横屏重排与重进体验；
   - 在浏览器 Console 检查 `ALPlayableAnalytics` 打印的 `Sent ALPlayableEvent: ...` 序列是否合法，无 `Failed to track invalid ALPlayableEvent` 报错；
   - 点击 CTA 按钮，确认顶部弹出 **`"You have successfully clicked"`** 蓝色横幅提示。
2. **第二步：真机 SDK 容器复核（AppLovin Playable Preview App）**
   - 官方明确提示：部分试玩在 Web 模拟页正常但真机可能异常，因此必须使用官方 **Playable Preview App**（[iOS App Store](https://apps.apple.com/us/app/playable-preview/id6468529760) / [Google Play](https://play.google.com/store/apps/details?id=com.applovin.apps.playables)）扫描第一步网页底部生成的二维码在真机实测；
   - 重点复核：① 首触前外放完全静音；② 触屏后音频正常，切后台或关闭时声音立即停止；③ 真机旋转横竖屏流畅无裁切；④ 点击 CTA 正常触发跳转（官方注明测试 App 内只需确认触发跳转即可，实际落点可忽略）。

### 7.3 生产工程踩坑总结
1. **混淆器加密 API 名称导致静态检测/审核异常**：若对渠道适配脚本开启字符串加密混淆，源码中的 `mraid.open` 字面量会消失，易触发预检与审核工具误判。渠道适配层只做语法压缩（Minify），保留 `mraid`、`mraid.open`、`ALPlayableAnalytics` 明文。
2. **Playable Preview `ready` 重复触发与事件顺序**：实测 `p.applov.in` 容器的 `markReady()` 先发 `viewableChange(true)` 再发 `ready`，且 `visibilitychange` 恢复可见时会再次触发 `ready`（同时其内置 `addEventListener` 去重逻辑有 `for..in` 缺陷）。`ready` 回调必须做一次性守卫并立即解绑，且挂载后主动读取 `mraid.isViewable()`。
3. **移动 WebView 内联 `Blob:` Worker 解码卡死**：部分移动广告 WebView 限制单文件内联脚本通过 `Blob:` URL 拉起图片解码 Web Worker（如 PixiJS v8 默认 Worker 解码），容易导致 `black_view_error` 或首帧卡死；生产构建应关闭图片解码 Worker 回退主线程解码。
4. **WebGL 着色器编译阻塞与 Context Lost**：未预热/未优化的 WebGL Shader 编译会导致低端 Android 机 ANR（Playable Preview 已对未做 Runtime Analysis 的 Luna 试玩弹出红色告警条）；且必须处理 `webglcontextlost` 或 WebGL 不可用时的降级 UI。

---

## 8. 待确认边界与官方参考资料

### 8.1 未公开 / 需向 AM 或投放后台确认项（`unknown`）
- **原生关闭按钮的精确出现秒数、倒计时样式与像素 Safe Area（`unknown`）**：AppLovin 公开文档仅要求移除自定义关闭按钮、由 SDK 统一提供，未公开固定秒数或具体像素避让尺寸（实际受 MAX 广告单元配置与流量策略影响）。关键素材需在真机 Playable Preview App 实测或向 AM 确认目标版位遮挡区域。
- **`CHALLENGE_RETRY` 后二次触发进度/通关事件的具体报表口径（`unknown`）**：官方文档在全部事件表注明 `Deduped: Yes`，但在失败重试示例流程中仍于 `CHALLENGE_RETRY` 之后再次列出 `CHALLENGE_PASS_25`；同一次展示中重试后是否仅按每展示去重计 1 次，以广告主后台或 HTML Metrics API 实测为准。
- **Growth 直投时 `mraid.open(url)` 传入 URL 与 Campaign 归因/CPP 的优先级细节（`unknown`）**：文档规定代码须使用 `mraid.open()`，Campaign 与 Creative Set 层同时配置了 MMP Click URL 及 Custom Product Page（`ppid` / `listing`）；若存在多地区/多商店链接动态路由需求，建议向 AM 确认后台覆盖行为。

### 8.2 官方参考资料
- [AppLovin — Creative Specs & Guidelines](https://support.applovin.com/en/growth/promoting-your-apps/welcome-to-applovin/creative-specs-and-guidelines)
- [AppLovin — HTML Analytics Integration](https://support.applovin.com/en/growth/promoting-your-apps/welcome-to-applovin/playable-analytics-integration)
- [AppLovin — Playable Preview Tool](https://p.applov.in/playablePreview?create=1)
- [AppLovin — oRTB Specification: Creative Types (MRAID & Playable Guidelines)](https://support.applovin.com/en/max/demand-partners/demand-side-platforms/applovin-ortb-specification/creative-types)
- [AppLovin — How to Create Creative Sets](https://support.applovin.com/en/growth/promoting-your-apps/welcome-to-applovin/how-to-create-creative-sets)
- [AppLovin — HTML Metrics API](https://support.applovin.com/en/growth/promoting-your-apps/api/html-metrics-api)
- [AppLovin — Policies for Demand Partners](https://legal.applovin.com/policies-demand-partners/)
