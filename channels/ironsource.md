---
channelId: ironsource
displayName: "ironSource"
vendor: "Unity (ironSource Ads / ironSource Exchange)"
status: legacy-compat
protocolFamily: mraid
campaignContext:
  placementTypes:
    - interstitial-playable
    - rewarded-video-iec
    - standalone-playable
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "重大生命周期更新（2026-11-16 官宣）：① ironSource Ads 独立直投需求端（Direct Demand）已于 2026-04-30 正式下线（请迁至 Unity Ads，对应本仓 unity 渠道）；② ironSource Exchange（iSX）将于 2026-12-31 正式关停，且 ironSource Ads（iAds）SDK 将于同日停止投放广告（LevelPlay 聚合平台不受影响），程序化 DSP 买方需迁至 Unity Exchange（UX）。当前 ironsource 规格仅用于 2026-12-31 关停前的 iSX 存量过渡期或显式声明 <script src=\"mraid.js\"></script> 的遗留 MRAID 2.0/3.0 程序化工作流；前贴视频或附属素材要求取决于买方 DSP 的广告单元配置。"
  testingTools:
    - name: "Ad Testing for Unity Ads"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/creative-packs/test"
      usage: "直投买量已全面迁入 Unity Ads User Acquisition（请改用 unity 渠道包），通过官方 Ad Testing for Unity Ads 真机 App 扫码验收（要求 HTTPS .html URL 且小于 5 MB；外部托管须返回 Access-Control-Allow-Origin: *）。"
    - name: "Unity Exchange Partner Portal — Bid Response Testing"
      url: "https://docs.unity.com/en-us/grow/programmatic/unity-exchange/partner-portal-bid-testing"
      usage: "原 iSX 程序化 DSP 买方在 2026-12-31 关停前迁移至 Unity Exchange（UX）后，通过 Partner Portal > Testing 校验 OpenRTB 2.5 竞价响应与 MRAID 3.0 创意。"
    - name: "Buyer DSP MRAID 2.0 Sandbox & iSX Low-Scale Test Traffic"
      url: null
      usage: "2026-12-31 前仍投放 iSX 过渡期流量时，须在买方 DSP 的 MRAID 2.0 沙盒及 iSX 低流量测试流（官方 onboarding 文档载明测试阶段为 10 QPS）中核验 mraid.getMaxSize()、mraid.open()、无 window.top 访问及 4 MB 总下载字节上限。早期 ironSource 线上 DAPI 测试工具（demos.ironsrc.com/test-tool/）已不可达。"
delivery:
  artifactFormat: standalone-html
  zipLayout: null
  entryFile: "<name>.html"
  requiredFiles: []
  headMeta: []
  headHostScripts:
    - "mraid.js"
  rootConfigJson: null
  requiredInputs: []
  accessModes: []
packageLimits:
  officialMaxBytes: 4194304
  recommendedTargetBytes: 4000000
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
  expectedGlobals:
    - "mraid"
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
    visibility: "mraid viewableChange / stateChange (iSX MRAID 2.0) + exposureChange (UX MRAID 3.0)"
    audioVolume: "mraid audioVolumeChange (UX MRAID 3.0; iSX MRAID 2.0 文档未定义)"
    viewport: "mraid.getMaxSize() + mraid sizeChange + window resize (仅本地无 mraid 回退)"
creativeGuidelines:
  orientations:
    - portrait
    - landscape
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: unknown
validatorRules:
  requiredCodePatterns:
    - "<script[^>]+src\\s*=\\s*[\"']mraid\\.js[\"'][^>]*>\\s*</script>"
    - "\\bmraid\\b"
    - "mraid\\.open\\s*\\("
  forbiddenCodePatterns:
    - "\\bdapi\\.openStoreUrl\\b"
    - "\\bdapi\\.isReady\\b"
    - "DAPI_AD:"
    - "\\bwindow\\.top\\b"
    - "\\btop\\.location\\b"
    - "(?:src|href)\\s*=\\s*[\"']http://"
    - "<!--[^\\r\\n]*-->"
  notes: "静态预检器应核验：① 面向 iSX 流量按 <= 4,194,304 bytes（4 MB，包含全部下载到设备的素材与代码；区别于 Unity Ads 直投的 < 5 MB）卡控；② 存在 mraid.open(...) 跳店调用，且容器尺寸优先通过 mraid.getMaxSize() 获取；③ 包含相对路径 <script src=\"mraid.js\"></script> 且未打包本地 mock mraid.js（遵循 IAB MRAID 2.0 且为后继平台 Unity Exchange 显式强制要求；若由买方 DSP 自行注入或改投 Unity Ads 直投后台则按目标平台规则调整）；④ 拦截已淘汰的 DAPI 代码（dapi.* / DAPI_AD:）、拦截访问 window.top / top.location（iSX 明确抛错）、拦截 http:// 非加密外链与单行 HTML 注释（<!-- ... -->）；⑤ 严禁 IAS / DoubleVerify 等第三方实时阻塞监测像素（iSX RTB 允许绝对路径 HTTPS 外链素材，但独立单文件可玩交付建议全部内联以便向 Unity Ads / DSP 迁移）。"
reviewRedLines:
  - "忽略 ironSource Ads 直投已于 2026-04-30 下线、且 ironSource Exchange（iSX）与 iAds SDK 将于 2026-12-31 全面关停的官方时间表，仍为新建直投或 2027 年长期项目沿用 ironsource 渠道或旧版私有 DAPI（dapi.isReady / dapi.openStoreUrl）"
  - "面向 ironSource Exchange（iSX）MRAID 2.0 流量时，下载到设备的全部代码与素材总量超过 4 MB（4,194,304 bytes）硬上限"
  - "在代码中访问 window.top 或 top.location（iSX 官方明确会触发报错）、使用 http:// 非安全链接、残留单行 HTML 注释，或嵌入 IAS / DoubleVerify 等第三方实时阻塞监测像素（blocking pixels）"
  - "未使用 mraid.open(url) 触发跳店（改用 window.open / window.location 会在 iSX SKAdNetwork 与点击追踪中引发归因偏差），或未使用 mraid.getMaxSize() 获取广告容器尺寸"
  - "自行绘制关闭按钮或倒计时（ironSource 容器统一渲染）、缺失加载过渡画面（Loading Screen）、未能自动开场呈现（Autoplay），或在无用户主动点击时自动跳转商店"
  - "面向标准 MRAID 2.0 / Unity Exchange（UX）容器遗漏 <script src=\"mraid.js\"></script> 声明，或反向将本地 mock mraid.js 代码打包进交付产物"
evidence:
  grade: A
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Unity — ironSource Ads sunset FAQ (2026-04-30 Direct Demand; 2026-12-31 iSX & iAds SDK)"
      url: "https://unity.com/products/ironsource-ads-sunset"
    - title: "Unity Grow — ironSource Exchange: MRAID specifications and guidelines"
      url: "https://docs.unity.com/en-us/grow/programmatic/ironsource-exchange/mraid-specifications-guidelines"
    - title: "Unity Grow — ironSource Exchange: SKAdNetwork and iOS 14 click logic"
      url: "https://docs.unity.com/en-us/grow/programmatic/ironsource-exchange/skadnetwork-ios-14-click-logic"
    - title: "Unity Grow — ironSource Exchange: OpenRTB 2.5 specs"
      url: "https://docs.unity.com/en-us/grow/programmatic/ironsource-exchange/openrtb-specs"
    - title: "Unity Grow — ironSource Exchange: Getting started - DSP onboarding"
      url: "https://docs.unity.com/en-us/grow/programmatic/ironsource-exchange/getting-started-dsp-onboarding"
    - title: "Unity Grow — Unity Exchange: Playable and interactive ads (iSX programmatic successor)"
      url: "https://docs.unity.com/en-us/grow/programmatic/unity-exchange/playable-ads"
    - title: "Unity Grow — Unity Exchange: Testing bid responses using the Partner Portal"
      url: "https://docs.unity.com/en-us/grow/programmatic/unity-exchange/partner-portal-bid-testing"
    - title: "Unity Grow — Unity Ads User Acquisition: Playable asset specifications (Direct Demand successor)"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/playable/specifications"
    - title: "Unity Grow — Preview creative packs with the Ad Testing app"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/creative-packs/test"
    - title: "Unity Playworks (Luna Labs) — Release Notes (v50.62.0 DAPI-to-MRAID & v59.44.1 ironSource sunset)"
      url: "https://docs.lunalabs.io/docs/playable/unityplayworks/release-notes/"
---

# ironSource 渠道投放规范与工程实践（`ironsource`）

## 1. 渠道定位与投放版位

### 1.1 平台关键演进（必读：全面退市时间表）
根据 Unity 官方退市公告（[ironSource Ads sunset FAQ](https://unity.com/products/ironsource-ads-sunset)，2026-11-16 更新，且 `docs.unity.com/en-us/grow` 全站横幅自 2026-12-01 置顶提示）及 Unity Playworks 官方发布记录，ironSource 广告网络与交易市场已进入最终退市阶段：

| 时间节点 | 官方里程碑（一手来源） |
| --- | --- |
| **2024-10-02** | Unity 官方可玩制作平台 Unity Playworks（v50.62.0）将 ironSource 渠道导出从私有 **DAPI** 切换为标准 **MRAID**；历史 `developers.is.com` DAPI 文档页已全部下线并重定向至 `docs.unity.com/en-us/grow`。 |
| **2026-03-26** | Unity 正式宣布关停 ironSource Ads 直投需求端（Direct Demand）。 |
| **2026-04-30** | **ironSource Ads Direct Demand 正式下线并停止投放**，直投买量全面整合至 **Unity Ads（Unity Grow / Vector）**。 |
| **2026-06-01** | Unity Playworks（v59.44.1）对所有用户正式禁用 ironSource 渠道的下载与发布入口。 |
| **2026-11-16** | Unity 更新官方退市公告，宣布 **ironSource Exchange（iSX）将正式关停，ironSource Ads（iAds）SDK 将停止投放广告**。 |
| **2026-12-31** | **ironSource Exchange（iSX）全面关停，iAds SDK 自动停止下发广告**；程序化竞价与托管活动迁往 **Unity Exchange（UX）**。**LevelPlay 聚合平台不受影响**，仍作为 Unity 核心中立聚合产品运行。 |
| **2027-01-01 ~ 2027-04-30** | iSX 自动化 DSP 报表于 2027-01-01 终止（争议与补拉截止 2027-01-31）；旧 ironSource 后台只读报表访问维持至 2027-04-30（托管/工单补拉至 2027-12-31）。 |

- **本规范定位（`status: legacy-compat`）**：
  - `ironsource` 渠道已彻底告别私有 DAPI 协议，当前仅服务于 **2026-12-31 关停前的 ironSource Exchange（iSX）MRAID 2.0 过渡期流量**，以及部分仍要求在 `<head>` 显式声明 `<script src="mraid.js"></script>` 的遗留程序化工作流。
  - **所有新项目与长期买量必须直接按目标落地平台选型**（见下表）。

### 1.2 投放路径与迁移决策表

| 实际投放场景 | 推荐渠道 / 目标平台 | 关键技术差异（一手官方文档核验） |
| --- | --- | --- |
| **Unity Ads User Acquisition 直投**（原 ironSource Direct Demand 继承者） | **改选 `unity` 渠道** | 单个压缩后的 `index.html`，**< 5 MB**，全部素材 Base64 内联、**禁止运行时 XHR 网络请求**；MRAID 3.0 由 Unity Ads WebView 自动注入，**无需写 `<script src="mraid.js"></script>`**。 |
| **通过第三方 DSP 程序化竞价采买 Unity 流量**（原 iSX 继承者：**Unity Exchange / UX**） | **按买方 DSP / Unity Exchange 规范交付** | **MRAID 3.0**（含 `window.MRAID_ENV`、`exposureChange`、`audioVolumeChange`），官方文档**明确要求尽早包含 `<script src="mraid.js"></script>`**（缺失会抛 `Cannot read property 'getVersion' of undefined`）。 |
| **2026-12-31 前仍需兼容 iSX 过渡期流量** | **使用本 `ironsource` 渠道** | **MRAID 2.0**（OpenRTB `imp.banner.api` 声明 `[5, 3, 7]`），下载到设备的总代码+素材 **≤ 4 MB**；强制 `mraid.getMaxSize()` 与 `mraid.open(url)`；严禁 `window.top`、非 HTTPS 链接、单行 HTML 注释及阻塞监测像素。 |

### 1.3 支持版位（iSX OpenRTB 2.5 规格核验）
- **插屏可玩 / 全屏富媒体（`interstitial-playable` / `standalone-playable`）**：对应 OpenRTB `imp.instl = 1` 与 `imp.banner.api`（含 `5` = MRAID 2.0、`3` = MRAID 1.0、`7` = OMID 1.0）。
- **激励视频交互式尾卡（`rewarded-video-iec`）**：对应 OpenRTB `imp.video.ext.reward = 1`（仅激励视频请求携带该字段，非激励请求省略）配合 `companiontype: [1, 2]`。

---

## 2. 交付包规格与大小口径

### 2.1 官方规格与体积上限（区分 iSX 4 MB 与 Unity Ads 5 MB）
- **ironSource Exchange（iSX）官方硬性规格**（[MRAID specifications and guidelines](https://docs.unity.com/en-us/grow/programmatic/ironsource-exchange/mraid-specifications-guidelines)）：
  - **大小计算口径（`downloaded-assets-and-code`）**：下载到用户设备的**全部素材与代码总量不得超过 4 MB（4,194,304 bytes）**（原文：`All assets + code downloaded to the device must be up to 4MB max.`）。
  - **Tag 底层形态**：iSX RTB 协议接收的 `adm` MRAID tag **不是完整 HTML 文档，而是原始 HTML / JS 代码片段**（`MRAID tag should not be full HTML document but snippets of raw HTML (or JS) code.`）。
  - **外链协议与路径规则**：所有 URL 必须为 `HTTPS://`（禁止 `HTTP://`，OpenRTB 请求强制 `imp.secure = 1`）；在 MRAID tag 中引用外部资源时，**必须使用绝对 `HTTPS://` URL 而非相对路径**。
  - **禁止单行 HTML 注释**：Tag 内**不得包含单行 HTML 注释**（`Tag must not include single-line HTML comments.`）。
  - **禁止第三方实时阻塞像素**：严禁植入 IAS、DoubleVerify（DV）等实时阻塞式监测脚本或像素（`No 3rd party real time blocking pixels allowed (IAS, DV, etc).`）。
- **为什么行业常见 5 MB 口径与独立单文件 `.html` 形态**：
  - 早期 ironSource 直投工具链与直投继承平台 **Unity Ads User Acquisition** 的官方上限为 **`< 5 MB` 单文件 `index.html`**（且强制全部素材 Base64 内联、零运行时外链请求）。
  - 但在真实投放 iSX 流量时，**超过 4 MB 的包体违反 iSX 官方上限**；因此本规范将 `officialMaxBytes` 严格定为 **4,194,304 bytes（4 MB）**，工程导出目标建议 **≤ 4,000,000 bytes（约 3.81 MiB）**（原始二进制图片+音视频约控制在 2.6 MB ~ 2.8 MB 以内）。
  - 尽管 iSX 底层 RTB 允许绝对路径 `HTTPS://` 外链素材，但在交付给买方 DSP 后台或兼容未来迁移至 Unity Ads 时，**全内联自包含单文件 `.html`** 仍是最稳妥的母包形态（免除 CDN 跨域与离线加载失败风险）。

### 2.2 入口文件名与 ASCII 命名说明
- **官方实情**：iSX 官方文档（MRAID 规格与 OpenRTB 2.5 规格）以及 Unity Exchange 可玩文档均面向 OpenRTB `adm` 标记下发，**未发布任何文件名或 ASCII-only 文件名规则**（不涉及 ZIP 解包目录结构）。
- **工程约定**：向买方 DSP 上传单个 `.html` 文件时，建议沿用纯 ASCII 小写文件名（如 `index.html` 或 `<campaign_name>.html`，避免中文和空格）；若迁移至 Unity Ads Direct Demand，官方文档明确指定文件名为单个 `index.html`。

---

## 3. 方向、视口与附属文件

### 3.1 `<script src="mraid.js"></script>` 声明边界（三套 Unity 文档精准对照）
这是极易混淆的工程细节，三套一手官方文档的实情对照如下：

| 平台 / 规范 | `<script src="mraid.js"></script>` 要求（一手文档核验） |
| --- | --- |
| **ironSource Exchange（iSX）MRAID 2.0** | iSX 文档页本身未逐字写出 `<script src="mraid.js">`，但明确声明支持 **IAB MRAID 2.0 Protocol**（IAB MRAID 2.0 标准以 `<script src="mraid.js"></script>` 作为容器识别并注入 MRAID 桥接的信号）。 |
| **Unity Exchange（UX）MRAID 3.0**（iSX 程序化继承者） | 官方文档**显式强制要求**：必须在代码尽可能靠前、且早于任何 MRAID 调用之前写入 `<script src="mraid.js"></script>`，否则将报错 `Uncaught TypeError: Cannot read property 'getVersion' of undefined`。 |
| **Unity Ads Direct Demand**（直投继承者，`unity` 渠道） | 官方文档**明确无需写入**：`The Unity Ads webview injects MRAID, so your playable doesn't need an MRAID script tag.` |

- 因此，面向 iSX / Unity Exchange 程序化可玩单文件交付时，应在 `<head>` 顶部保留相对路径：
  ```html
  <script src="mraid.js"></script>
  ```
- **绝对禁止**在交付包内附带任何本地 `mraid.js` 源码或 mock 实现。

### 3.2 容器尺寸、方向与 `window.top` 禁令
- **强制使用 `mraid.getMaxSize()`**：iSX 官方文档明确要求——`In order to get the size of the ad, you must use mraid.getMaxSize(). Don't get the size from anywhere else.`（仅在本地无 `mraid` 对象的桌面浏览器预览场景才可回退读取 `window.innerWidth` / `window.innerHeight`）。
- **严禁访问 `window.top`**：iSX 官方明确声明 `Do not access the top window object (will cause an error).`。在跨域 WebView / iframe 沙盒中访问 `window.top` 或 `top.location` 会直接抛异常阻断创意运行。
- **双方向自适应**：iSX 推荐同时支持竖屏（`portrait`）与横屏（`landscape`）；监听 `mraid` 的 `sizeChange`（以及本地回退的 `window.resize`）动态重排画面。
- **原生计时器与关闭按钮**：iSX 官方明确声明 `ironSource will render the timer and the close button. Don't add your own.`（同时 Unity Exchange 亦将 `useCustomClose` 列为不支持的方法）。创意四角尤其是顶部左右两角应预留安全区，避免交互按钮被宿主关闭/倒计时控件遮挡。
- **加载过渡画面（Loading Screen）**：iSX 官方明确要求创意在加载阶段必须展示 Loading 画面（`The ad must include a loading screen while the ad is loading.`），并在就绪后自动呈现可玩画面，避免白屏或黑屏。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 彻底退役 DAPI，统一标准 MRAID 2.0（前向兼容 UX MRAID 3.0）
- **旧版 DAPI 已完全退出历史舞台**：旧版模板曾依赖 `dapi.js`、`dapi.isReady()`、`dapi.getScreenSize()`、`dapi.getAudioVolume()`、`dapi.openStoreUrl()` 或 `postMessage("DAPI_AD:...")`。目前 Unity 官方文档已彻底移除 DAPI 文档，Unity Playworks 早在 2024-10-02（v50.62.0）就已将 ironSource 切换至 MRAID，且直投业务已于 2026-04-30 下线。在 iSX 与 Unity Exchange 容器中调用 DAPI 会失效或报错。
- **标准 MRAID 生命周期与事件**：
  1. 在 `<head>` 顶部声明 `<script src="mraid.js"></script>`；
  2. 检查 `window.mraid`：若 `mraid.getState() === "loading"` 则监听 `ready` 事件，否则立即初始化；若本地桌面浏览器预览时 `window.mraid` 不存在，则降级为本地试玩模式；
  3. **可见性监听**：iSX（MRAID 2.0）监听 `viewableChange` 与 `stateChange`；为前向兼容程序化继承者 **Unity Exchange（MRAID 3.0）**，同时兼容监听 `exposureChange(exposedPercentage, visibleRectangle, occlusionRectangles)` 与 `audioVolumeChange(volumePercentage)`；不可见时立即暂停游戏循环并静音；
  4. **容器尺寸读取**：通过 `mraid.getMaxSize()` 读取容器宽高，并响应 `sizeChange` 事件；
  5. **商店跳转（CTA）**：玩家主动点击 CTA 后调用 **`mraid.open(storeUrl)`**。
     - **iOS 14.5+ SKAdNetwork 关键合同**（[SKAdNetwork and iOS 14 click logic](https://docs.unity.com/en-us/grow/programmatic/ironsource-exchange/skadnetwork-ios-14-click-logic)）：当 DSP 在竞价响应 `seatbid.bid.ext.skadn` 返回有效 `itunesitem` 时，展示/可玩创意**必须调用 `mraid.open()`**，ironSource 会据此拉起 iOS StoreKit；官方特别警告——**使用 `window.open` 或 `window.location` 等其他方式将导致点击归因统计偏差（click-tracking discrepancies）**。

### 4.2 引擎无关的标准 HTML/JS 最小接入代码范例
> **构建提示**：以下范例刻意不包含任何 HTML 注释（`<!-- ... -->`）与单行 JS 注释（`//`），以直接满足 iSX “禁止单行 HTML 注释”及 DSP 压缩拍平为单行字符串时的安全要求；上线前仍应通过构建工具彻底剥离全部注释。

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover" />
  <script src="mraid.js"></script>
</head>
<body>
  <div id="loading-screen">Loading...</div>
  <canvas id="game-canvas"></canvas>
  <script>
  (function () {
    var STORE_URLS = {
      ios: "https://apps.apple.com/app/id0000000000",
      android: "https://play.google.com/store/apps/details?id=com.example.game"
    };

    var state = {
      viewable: false,
      userInteracted: false,
      hostMuted: false
    };

    function getStoreUrl() {
      var ua = navigator.userAgent || navigator.vendor || "";
      return /android/i.test(ua) ? STORE_URLS.android : STORE_URLS.ios;
    }

    function readContainerSize() {
      if (typeof window.mraid !== "undefined" && window.mraid && typeof window.mraid.getMaxSize === "function") {
        var sz = window.mraid.getMaxSize();
        if (sz && sz.width > 0 && sz.height > 0) {
          return { width: sz.width, height: sz.height };
        }
      }
      return {
        width: window.innerWidth || document.documentElement.clientWidth,
        height: window.innerHeight || document.documentElement.clientHeight
      };
    }

    function syncRuntime() {
      var size = readContainerSize();
      if (window.GameApp && typeof window.GameApp.resize === "function") {
        window.GameApp.resize(size.width, size.height);
      }
      if (window.GameApp && typeof window.GameApp.setPaused === "function") {
        window.GameApp.setPaused(!state.viewable);
      }
      var allowAudio = state.viewable && state.userInteracted && !state.hostMuted;
      if (window.GameApp && typeof window.GameApp.setMuted === "function") {
        window.GameApp.setMuted(!allowAudio);
      }
    }

    function setupMraid() {
      var mraid = window.mraid;

      function refreshViewable() {
        var st = typeof mraid.getState === "function" ? mraid.getState() : "default";
        var v = typeof mraid.isViewable === "function" ? !!mraid.isViewable() : true;
        state.viewable = st !== "hidden" && v;
        syncRuntime();
      }

      mraid.addEventListener("viewableChange", function (viewable) {
        var st = typeof mraid.getState === "function" ? mraid.getState() : "default";
        state.viewable = st !== "hidden" && !!viewable;
        syncRuntime();
      });
      mraid.addEventListener("exposureChange", function (exposedPercentage) {
        var st = typeof mraid.getState === "function" ? mraid.getState() : "default";
        state.viewable = st !== "hidden" && Number(exposedPercentage) > 0;
        syncRuntime();
      });
      mraid.addEventListener("stateChange", refreshViewable);
      mraid.addEventListener("sizeChange", syncRuntime);
      mraid.addEventListener("audioVolumeChange", function (vol) {
        state.hostMuted = vol === null || Number(vol) <= 0;
        syncRuntime();
      });

      refreshViewable();
    }

    window.addEventListener("resize", syncRuntime);
    window.addEventListener("pointerdown", function () {
      if (!state.userInteracted) {
        state.userInteracted = true;
        syncRuntime();
      }
    }, { passive: true });

    if (typeof window.mraid !== "undefined" && window.mraid) {
      if (typeof window.mraid.getState === "function" && window.mraid.getState() === "loading") {
        window.mraid.addEventListener("ready", setupMraid);
      } else {
        setupMraid();
      }
    } else {
      state.viewable = true;
      syncRuntime();
    }

    window.onPlayableAssetsLoaded = function () {
      var loader = document.getElementById("loading-screen");
      if (loader) {
        loader.style.display = "none";
      }
    };

    window.onPlayableCtaClick = function () {
      var url = getStoreUrl();
      if (typeof window.mraid !== "undefined" && window.mraid && typeof window.mraid.open === "function") {
        window.mraid.open(url);
      } else {
        window.open(url, "_blank");
      }
    };
  })();
  </script>
</body>
</html>
```

---

## 5. 创意内容与交互投放准则

- **加载屏 + 自动开场呈现（Visual Autoplay，官方硬要求）**：
  - iSX 官方明确规定：① 加载期间必须显示 Loading 画面；② 创意必须自动开场（`The creative needs to autoplay (no user interaction needed).`），不应停留在静止黑屏或要求用户先点“Play”按钮才开始渲染主画面。
- **音频静音门控与 iOS 静音键兼容**：
  - iSX 官方文档未单独列出音频条款，但受移动 WebView 自动播放策略约束，声音应在玩家首次真实交互后再解锁，且在不可见/后台/宿主静音时立即停止。
  - 若计划同步迁移至 Unity Ads，需遵循其官方音频规范：优先使用 **Web Audio API**（避免 `HTMLAudioElement` 绕过 iOS 实体静音开关），并隐藏原生视频控件（`video::-webkit-media-controls { display: none !important; }`）。
- **严禁自绘关闭按钮、倒计时与无交互强跳**：
  - 关闭按钮与倒计时由 ironSource 容器统一渲染；严禁自绘关闭/假关闭按钮或倒计时。
  - `mraid.open` 仅可在用户主动点击 CTA 后触发，严禁自动跳店（迁移至 Unity Ads 时亦严禁首触即跳店或欺骗性玩法元素跳店）。
- **引导手（Tutorial Hand）策略**：
  - iSX 官方文档未规定引导手条款（`tutorialHandPolicy: unknown`）；若同步面向 Unity Ads，其最佳实践建议用一个清晰提示直观教会核心玩法。

---

## 6. 数据上报与事件埋点

- **官方公开事实**：
  - iSX MRAID 2.0 规格未定义任何自定义可玩进度/关卡埋点 API，且**明确禁止植入第三方实时阻塞监测像素**（`No 3rd party real time blocking pixels allowed (IAS, DV, etc).`）。
  - 点击与展示归因由宿主容器通过 OpenRTB `nurl`/`burl`、VAST `<ClickTracking>` 及 MRAID `mraid.open()` 配合 SKAdNetwork（`seatbid.bid.ext.skadn`）完成。
- **工程处理**：
  - 内部生命周期观察信号（`ready`、`started`、`complete`、`retry`、`progress`、`end-card-shown`）不向宿主发送专有 SDK 事件；不要在创意内私自发射第三方归因或阻塞式验证脚本。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 渠道包静态预检规则（供包体检测工具实现）
> **对比修正说明**：早期行业检测工具常把 `ironSource` 放宽到 `5 MB` 并允许匹配 `dapi`，这源自已下线的旧版直投时代。按 2026 官方一手文档核验，应按下表执行规则：

| 检查项 | 级别 | 判定逻辑与正则表达式 |
| --- | --- | --- |
| 渠道退市提示 | `warning` | 提示维护者/运营：ironSource Direct Demand 已于 2026-04-30 下线，iSX 与 iAds SDK 将于 2026-12-31 全面关停；新项目请直接切换 `unity`（直投）或 Unity Exchange（DSP 程序化） |
| 包体 4 MB 硬上限 | `error` | `> 4,194,304 bytes (4 MB)` 报 `error`（iSX 官方要求全部下载资源+代码 ≤ 4 MB；注：Unity Ads 直投上限为 `< 5 MB`） |
| `<script src="mraid.js">` | `error` | 源码 `<head>` 必须匹配 `/<script[^>]+src\s*=\s*["']mraid\.js["'][^>]*>\s*<\/script>/i`，且包内不得附带本地 `mraid.js` 实现 |
| MRAID 跳店调用 | `error` | 源码必须匹配 `/mraid\.open\s*\(/`（`window.open` 仅允许作为无 `mraid` 时的本地浏览器预览降级） |
| 容器尺寸获取 | `warning` | 若代码未匹配 `/mraid\.getMaxSize\s*\(/`，提示核验容器尺寸获取是否遵循 iSX 官方 `mraid.getMaxSize()` 要求 |
| 禁止访问 `window.top` | `error` | 拦截 `/\bwindow\.top\b/` 与 `/\btop\.location\b/`（iSX 官方明确抛错） |
| 淘汰旧版 DAPI | `error` | 拦截 `/\bdapi\.openStoreUrl\b/`、`/\bdapi\.isReady\b/` 与 `/DAPI_AD:/`（DAPI 已全面退役） |
| 禁用 `http://` 非安全资源 | `error` | 拦截 `/(?:src\|href)\s*=\s*["']http:\/\//i`（iSX 强制全部 URL 走 `HTTPS://`） |
| 禁用单行 HTML 注释 | `error` | 拦截 `/<!--[^\r\n]*-->/`（iSX 明确禁止 MRAID tag 含单行 HTML 注释） |
| 禁用阻塞像素 & 建议内联 | `warning` | 若检测到未知外部 `https://` `<script>`/`<link>`，警告排查是否误植 IAS/DoubleVerify 等实时阻塞像素，并建议独立单文件可玩包全部内联素材 |

### 7.2 测试与验收建议
1. **已迁至 Unity Ads 直投的团队**：导出 `unity` 渠道单文件 `index.html`（`< 5 MB`、不含 `<script src="mraid.js">`），上传至 Unity Ads UA 后台或 HTTPS（带 `Access-Control-Allow-Origin: *`）地址，使用 **[Ad Testing for Unity Ads](https://docs.unity.com/en-us/grow/acquire/creatives/creative-packs/test)** 真机 App 扫码验收横竖屏旋转、静音键与跳店。
2. **迁往 Unity Exchange（UX）的程序化 DSP 团队**：在 **[Unity Exchange Partner Portal — Testing](https://docs.unity.com/en-us/grow/programmatic/unity-exchange/partner-portal-bid-testing)** 校验 OpenRTB 2.5 竞价响应，并确认 MRAID 3.0 `<script src="mraid.js"></script>`、`exposureChange`、`audioVolumeChange` 与 `mraid.open` 均正常。
3. **2026-12-31 前仍投放 iSX 过渡期流量的 DSP 团队**：
   - 先在本地无 `mraid.js` 桌面浏览器确认脚本 404 不阻塞游戏回退启动、Loading 遮罩正常退场；
   - 再于买方 DSP 的 MRAID 2.0 预览沙盒与 iSX 低流量测试流（10 QPS）实机核验：① 总下载字节 ≤ 4 MB；② `mraid.getMaxSize()` 旋转适配正常且无 `window.top` 异常；③ `mraid.open` 正常拉起商店且 iOS SKAdNetwork 点击归因无偏差。

### 7.3 生产工程踩坑总结
1. **单行注释截断白屏事故**：iSX 官方特别禁止 MRAID tag 包含单行 HTML 注释；且部分 DSP 在将单文件 HTML 剥壳压成单行 OpenRTB `adm` 字符串时，若代码残存单行 HTML 注释（`<!-- ... -->`）或未清除的 `//` JS 注释，会把后续全部脚本注释掉导致白屏。构建阶段务必开启 HTML/JS Minifier 剥离所有注释。
2. **`<script src="mraid.js">` 在本地验收时的 404 容错**：离线双击打开 `.html` 时同级目录不存在 `mraid.js`，会产生一次脚本加载失败但不阻塞后续内联 `<script>`；接入层必须先判断 `typeof window.mraid !== "undefined"` 再访问 `mraid.getState()`。
3. **直投 vs 交易市场脚本标签反转陷阱**：Unity Ads 直投文档明确无需 `<script src="mraid.js">`，而 Unity Exchange（UX）文档明确强制要求 `<script src="mraid.js">`，缺少它会在 UX 容器直接抛 `Uncaught TypeError: Cannot read property 'getVersion' of undefined`；切勿把两者的构建模板混用。

---

## 8. 待确认边界与官方参考资料

### 8.1 未公开 / 需向买方 DSP 或 AM 确认项（`unknown`）
- **买方 DSP 上传外壳转换与文件名规则（`unknown`）**：iSX 底层 OpenRTB 规格要求 `adm` 为不含 `<html>/<body>` 外壳的 raw HTML/JS snippet，官方未发布文件上传命名/ASCII 规则；多数程序化 DSP 允许上传完整单文件 `.html` 并由服务端剥壳转 Tag，具体封装、文件名与是否自动注入 `<script src="mraid.js">` 须以所投买方 DSP 后台说明为准。
- **4 MB 下载上限的传输编码统计口径（`unknown`）**：iSX 官方仅写明“All assets + code downloaded to the device must be up to 4MB max”，未说明外链/远程托管场景下按 HTTP `gzip`/`br` 传输字节还是解压后字节统计；最稳妥的工程基线是保证单文件未压缩原始体积本身 **≤ 4 MB（4,194,304 bytes）**。
- **引导手 / 交互提示审核尺度（`unknown`）**：iSX 官方文档未发布引导手（tutorial hand）或前几秒玩法节奏审核细则；若投放至迁移目标 Unity Ads，需遵循其“首触不可直接跳店、禁止欺骗性点击”审核红线。

### 8.2 官方参考资料
- [Unity — ironSource Ads sunset FAQ](https://unity.com/products/ironsource-ads-sunset)（2026-11-16 更新：确认 2026-04-30 直投下线与 2026-12-31 iSX & iAds SDK 全面关停）
- [Unity Grow — ironSource Exchange: MRAID specifications and guidelines](https://docs.unity.com/en-us/grow/programmatic/ironsource-exchange/mraid-specifications-guidelines)（iSX MRAID 2.0 规格、4 MB 上限、`mraid.open`、`mraid.getMaxSize`、禁 `window.top`、禁单行 HTML 注释、禁阻塞像素）
- [Unity Grow — ironSource Exchange: SKAdNetwork and iOS 14 click logic](https://docs.unity.com/en-us/grow/programmatic/ironsource-exchange/skadnetwork-ios-14-click-logic)（iOS 14.5+ 必须用 `mraid.open()` 触发 StoreKit，警告 `window.open`/`window.location` 导致点击偏差）
- [Unity Grow — ironSource Exchange: OpenRTB 2.5 specs](https://docs.unity.com/en-us/grow/programmatic/ironsource-exchange/openrtb-specs)（`imp.secure = 1`、`imp.instl`、`imp.video.ext.reward`、`imp.banner.api: [5, 3, 7]`）
- [Unity Grow — ironSource Exchange: Getting started - DSP onboarding](https://docs.unity.com/en-us/grow/programmatic/ironsource-exchange/getting-started-dsp-onboarding)（DSP 接入与 10 QPS 测试期说明）
- [Unity Grow — Unity Exchange: Playable and interactive ads](https://docs.unity.com/en-us/grow/programmatic/unity-exchange/playable-ads)（iSX 程序化继承者：MRAID 3.0、显式强制 `<script src="mraid.js"></script>`、`exposureChange`、`audioVolumeChange`、不支持 `useCustomClose`）
- [Unity Grow — Unity Exchange: Testing bid responses using the Partner Portal](https://docs.unity.com/en-us/grow/programmatic/unity-exchange/partner-portal-bid-testing)（UX Partner Portal OpenRTB 响应测试器）
- [Unity Grow — Unity Ads User Acquisition: Playable asset specifications](https://docs.unity.com/en-us/grow/acquire/creatives/playable/specifications)（直投继承者：单文件 `index.html`、`< 5 MB`、无外链 XHR、无需 `<script src="mraid.js">`）
- [Unity Grow — Preview creative packs with the Ad Testing app](https://docs.unity.com/en-us/grow/acquire/creatives/creative-packs/test)（Unity Ads 真机测试 App 官方指南）
- [Unity Playworks (Luna Labs) — Release Notes](https://docs.lunalabs.io/docs/playable/unityplayworks/release-notes/)（v50.62.0 DAPI 切 MRAID、v59.44.1 因退市禁用 ironSource 渠道）
