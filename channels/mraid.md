---
channelId: mraid
displayName: MRAID
vendor: "IAB Tech Lab (Generic MRAID 2.0 / 3.0 Standard)"
status: active
protocolFamily: mraid
campaignContext:
  placementTypes: ["standalone-playable", "interstitial-playable", "rewarded-video-iec", "display-html5-banner"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "IAB MRAID 规范区分 inline（内嵌横幅）与 interstitial（全屏模态插屏）两类版位（MRAID 3.0 Section 6.2），规范本身不定义后台配套素材。在 Playable Ads 投放实践中：独立全屏插屏（OpenRTB imp.instl=1）一般直接交付试玩 HTML；若作为激励视频互动结束卡（Rewarded Video IEC / VAST Companion），需在目标 DSP 或广告网络后台配套上传前置视频与应用商店元数据，具体以投放方规范为准。"
  testingTools:
    - name: "IAB Tech Lab MRAID 3.0 Compliance Ads"
      url: "https://github.com/InteractiveAdvertisingBureau/MRAID-3.0-Compliance-Ads"
      usage: "IAB Tech Lab 官方开源 MRAID 3.0 合规测试创意仓库（含 loadandevents、viewability/mockTester.html 与 resize-negative），用于核验 MRAID_ENV、getVersion() 与 exposureChange 行为。注：IAB 历史上的 webtester.mraid.org 与 MRAID Ads SDK Tester（iabtechlab.com/software/mraid-ads-sdk-tester/）均已官方停止支持。"
    - name: "AppLovin Playable Preview"
      url: "https://p.applov.in/playablePreview?create=1"
      usage: "公开可用的在线 MRAID 2.0 试玩模拟器与配套扫码 App 入口：可上传或输入托管 HTML URL 测试横竖屏旋转与 CTA 点击（触发 'You have successfully clicked.'）。注意 AppLovin 后台要求省略 <script src=\"mraid.js\">，测试标准 MRAID 包时需留意该渠道差异。"
    - name: "Ad Testing for Unity Ads (MRAID 3.0 Mobile App)"
      url: null
      usage: "Unity 官方在 iOS App Store / Google Play 发布的真机测试 App，可通过二维码在真机 WebView 中实测 MRAID 3.0 曝光（exposureChange）与音量（audioVolumeChange）等容器行为。"
    - name: "Target DSP / SSP MRAID Preview Sandbox"
      url: null
      usage: "面向程序化 OpenRTB DSP / SSP 投放前，务必使用目标交易市场后台提供的扫码预览/沙盒工具核验 <script src=\"mraid.js\"> 拦截注入、包体限制与点击宏展开。"
delivery:
  artifactFormat: standalone-html
  zipLayout: null
  entryFile: "<name>.html"
  requiredFiles: []
  headMeta: []
  headHostScripts: ["mraid.js"]
  rootConfigJson: null
  requiredInputs: []
  accessModes: []
packageLimits:
  officialMaxBytes: null
  recommendedTargetBytes: 5000000
  sizeAccountingBasis: unverified
  maxFileCount: null
  maxInlineScriptBytes: null
  allowedZipExtensions: null
  externalNetworkAllowed: false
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
    visibility: "mraid exposureChange (3.0) / viewableChange (2.0, deprecated in 3.0) / stateChange"
    audioVolume: "mraid audioVolumeChange (3.0)"
    viewport: "mraid sizeChange (DIP) + getCurrentPosition / getMaxSize + window resize"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: unknown
validatorRules:
  requiredCodePatterns:
    - "\\bmraid\\b"
    - "\\bmraid\\.open\\s*\\("
  forbiddenCodePatterns:
    - "\\buseCustomClose\\s*\\(\\s*true\\s*\\)"
    - "\\buseCustomClose\\s*:\\s*true\\b"
    - "\\b(?:window|top|parent)\\.location(?:\\.href)?\\s*="
    - "\\b(?:window|top|parent)\\.location\\.(?:assign|replace)\\s*\\("
  notes: "标准 IAB MRAID 2.0/3.0 创意必须保留明文 mraid 与 mraid.open( 调用，并在加载完成前声明一次 mraid.js（且全文其他位置不得重复出现字面量 mraid.js）；禁止调用已弃用的 useCustomClose(true) 或通过 window/top/parent.location 跳转。体积上限与零外链请求属于下游 DSP/SSP 与 Playable 交付约定（IAB MRAID 规范本身不限定），应按目标买量方要求单独配置静态校验阈值。"
reviewRedLines:
  - "违反 mraid.js 标识规范：标准 IAB MRAID 2.0/3.0 要求在加载完成前声明 <script src=\"mraid.js\"></script>（或等效 DOM 注入），严禁将本地 mock 或真实 mraid.js 源码内联进交付包，且不得在注释或字符串中多处重复出现字面量 'mraid.js' 导致容器重复注入"
  - "未处理 mraid.getState() === 'loading' 就绪握手与 DOM/MRAID 双重就绪竞态：规范仅保证 loading 阶段宿主至少提供 getState() 与 addEventListener()，在 ready 事件触发前不得调用其余 MRAID 业务 API"
  - "硬依赖仅 MRAID 3.0 存在的接口（window.MRAID_ENV、mraid.unload()、getCurrentAppOrientation()）导致在 MRAID 2.0 宿主崩溃，或仅监听已弃用的 viewableChange / 仅监听 exposureChange 而在跨版本容器中漏接可见性信号"
  - "无用户离散点击/触摸交互即调用 mraid.open()（违反 MRAID 3.0 Section 4.2.4 用户触发要求），或使用 <a href>、window.location 替代 mraid.open(URL) 处理点击跳转"
  - "调用 mraid.useCustomClose(true) 或 setExpandProperties({ useCustomClose: true }) 企图隐藏宿主关闭图标（MRAID 3.0 已弃用且强制忽略，会导致双关闭按钮），或在插屏广告（状态为 default）上错误调用 mraid.expand() / mraid.resize()"
  - "在通用 Playable 离线交付场景中发起未获目标 DSP 许可的外部网络请求（CDN 脚本、远程字体、统计像素等）或超过目标交易市场合同规定的包体大小上限"
evidence:
  grade: A
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "IAB Tech Lab — Mobile Rich Media Ad Interface Definitions (MRAID) Official Standards Page"
      url: "https://iabtechlab.com/standards/mobile-rich-media-ad-interface-definitions-mraid/"
    - title: "IAB Tech Lab — MRAID Version 3.0 Specification (Updated June 21, 2018, PDF)"
      url: "https://iabtechlab.com/wp-content/uploads/2018/06/MRAID_3.0_FINAL_June_2018.pdf"
    - title: "IAB Tech Lab — MRAID 3.0 Best Practices Guide (June 21, 2018, PDF)"
      url: "https://iabtechlab.com/wp-content/uploads/2018/06/MRAID-3.0-Best-Practices-Guide.pdf"
    - title: "IAB — Mobile Rich-media Ad Interface Definitions (MRAID) v.2.0 Specification (Revised April 16, 2013, PDF)"
      url: "https://www.iab.com/wp-content/uploads/2015/08/IAB_MRAID_v2_FINAL.pdf"
    - title: "IAB Tech Lab — MRAID 3.0 Compliance Ads (GitHub Repository)"
      url: "https://github.com/InteractiveAdvertisingBureau/MRAID-3.0-Compliance-Ads"
    - title: "IAB Tech Lab — AdCOM v1.0 Specification (List: API Frameworks)"
      url: "https://github.com/InteractiveAdvertisingBureau/AdCOM/blob/main/AdCOM%20v1.0%20FINAL.md"
---

# 通用 MRAID 渠道投放规范与工程实践（`mraid`）

## 1. 渠道定位与投放版位

**MRAID（Mobile Rich Media Ad Interface Definitions）** 是由 **IAB Tech Lab** 制定的移动应用内富媒体与互动广告（In-App Rich Media Ads）工业标准接口协议，现行核心版本为 **MRAID 2.0**（2012 年发布、2013 年 4 月修订澄清）与 **MRAID 3.0**（2017 年 7 月发布、2018 年 6 月 21 日更新终稿）。在移动试玩买量生态中，`mraid` 承担两重基线角色：

1. **标准 IAB MRAID 2.0 / 3.0 通用协议母包**：面向遵循标准 OpenRTB / MRAID 协议的移动 DSP、SSP 与 Ad Exchange。在 IAB **AdCOM v1.0（List: API Frameworks）** 及 OpenRTB 2.5/2.6 中，容器支持的接口框架通过 `api` 数组枚举值声明：**`3` = MRAID 1.0，`5` = MRAID 2.0，`6` = MRAID 3.0**（`7` = OMID 1.0）。
2. **多渠道底层共享协议基座**：众多具名游戏广告网络（如 Unity Ads、AppLovin、ironSource、Liftoff、Chartboost、Tapjoy、AdColony 等）均以 MRAID 2.0 或 3.0 作为容器桥接基座，但各自在是否允许 `<script src="mraid.js">`, 包体上限、额外分析 API 上存在平台特化——那些平台应查阅本仓库对应的独立渠道规范，而本文件严格以 **IAB Tech Lab 第一手 MRAID 2.0 / 3.0 标准文本**为最高权威，并明确区分“IAB 标准原文要求”与“Playable Ads 行业交付约定”。

### 核心版位类型与 MRAID 语义

IAB MRAID 规范本身通过 `mraid.getPlacementType()` 仅定义两类版位：**`inline`**（嵌在应用内容流中的横幅）与 **`interstitial`**（覆盖在应用内容之上的全屏模态插屏，MRAID 2.0 p.21 / MRAID 3.0 Section 6.2）。映射到买量试玩场景如下：

| 版位类型 (`placementTypes`) | MRAID `getPlacementType()` / 行业形态 | 状态机与交互特征 | 后台配套素材说明 (`companionAssets`) |
| --- | --- | --- | --- |
| **独立全屏插屏试玩** (`standalone-playable` / `interstitial-playable`) | `interstitial`（OpenRTB `imp.instl = 1`） | 活跃态为 **`default`**（而非 `expanded`）；不可调用 `expand()`/`resize()`；用户关闭后转为 `hidden` | 独立插屏一般无需前置视频；具体 DSP 可能要求补充标题、应用图标或商店链接 |
| **激励视频互动结束卡** (`rewarded-video-iec`) | `interstitial`（VAST `<CompanionAds>` 或聚合 SDK End Card） | 前置激励视频播放完毕后切入 MRAID 试玩页 | 需在目标 DSP/网络后台配套上传前置视频（MP4）及商店元数据 |
| **富媒体展示横幅** (`display-html5-banner`) | `inline`（如 300×250 MREC） | 嵌在应用内容流内，支持 `expand()`（全屏模态）或 `resize()`（非模态局部缩放） | 由具体 SSP/DSP 定义尺寸与体量限制 |

---

## 2. 交付包规格与大小口径

### 2.1 IAB MRAID 标准原文边界（诚实声明）

**IAB MRAID 2.0（Out of Scope, pp. 8–9）与 MRAID 3.0（Section 1.2 Scope, p. 9）明确规定：以下内容全部超出 MRAID 标准范围：**

- **不规定文件大小上限（`officialMaxBytes: null`）与体积计算口径（`sizeAccountingBasis: unverified`）**：MRAID 2.0/3.0 全文不存在“5 MB 上限”或任何字节数硬限制。
- **不规定交付封装形态与文件数量（`maxFileCount: null`）**：MRAID 仅定义运行在 WebView 中的 HTML/CSS/JS 与宿主原生层之间的通信 API，不限定广告是单文件 HTML、ZIP 包还是 Ad Server 在线托管的 HTML 片段。
- **不禁止外部网络资源加载**：IAB MRAID 规范本身假定广告可能从 Ad Server 加载图片/脚本等子资源（见 MRAID 3.0 Section 3.1.1 “all of its sub-resources (including ad assets) have finished loading” 以及 `storePicture(URI)` / `playVideo(URI)`）。

### 2.2 Playable Ads 通用 MRAID 交付约定（行业基线）

尽管 IAB MRAID 规范本身不限定打包体积与外链，但在**移动试玩广告（Playable Ads）**跨 DSP/SSP 买量交付中，通用 `mraid` 交付包普遍遵循以下行业约定：

- **交付形态**：**单个自包含 `.html` 文件**（`standalone-html`），将 HTML、CSS、JavaScript、图片、音频与字体以 Data URI / Base64（或 Base122）内联，确保在离线或弱网预加载 WebView 中首屏即开即玩。
- **推荐体积目标（`recommendedTargetBytes: 5000000`）**：
  - 多数主流移动游戏广告网络将单 HTML 试玩上限设在 **5 MB（5,242,880 bytes）**，因此常规通用母包建议控制在 **≤ 5,000,000 bytes**。
  - **OpenRTB 程序化广撒网分档**：不同 DSP/SSP 的 `max_creative_size` 差异较大（常见 **2 MB**、**3 MB**、**4 MB** 或 **5 MB**，少数渠道还要求外层套壳 ZIP 并含根目录 `index.html`）。跨平台投放前必须向目标流量方确认真实上限与计费口径；若希望一套包覆盖大多数严苛席位，建议压至 **≤ 2 MB ~ 3.5 MB**。
  - Base64 内联会带来约 **33.3%** 的体积膨胀（`ceil(n / 3) * 4`），预估原始二进制资源预算时需提前扣除。
- **零外部网络请求（`externalNetworkAllowed: false`）**：通用 Playable 交付基线禁止运行时发起外部 `fetch`、`XMLHttpRequest`、`navigator.sendBeacon`、WebSocket、外部 CDN 脚本或远程字体请求，避免被程序化审核拦截或在离线预缓存容器内加载失败。

---

## 3. 方向、视口与附属文件

### 3.1 密度无关像素（DIP）、视口与屏幕方向

1. **密度无关像素（DIP）换算公式（MRAID 2.0 p. 6 / MRAID 3.0 p. 76）**：
   - MRAID API 传递的所有尺寸与坐标（`getCurrentPosition`、`getDefaultPosition`、`getMaxSize`、`getScreenSize`、`sizeChange`、`exposureChange` 的矩形字段）全部使用 **Density-Independent Pixels（DIP）**（iOS 对应 `points`，Android 对应 `dp`），**绝非物理像素**。
   - 规范给出换算公式：`css_pixels * viewport_scale = density_independent_pixels`。
   - **MRAID 2.0 / 3.0 Best Practices 推荐 `<meta>`**：在 `<head>` 中声明 `<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">`，确保 `viewport_scale = 1.0`，从而令 1 CSS 像素严格等于 1 DIP。
2. **禁止使用 `window.orientation` 判断横竖屏（MRAID 2.0 p. 41 / MRAID 3.0 Section 8.1 pp. 65–66）**：
   - MRAID 2.0 与 3.0 均明确指出 `window.orientation` 与 `orientationchange` 在不同设备和系统版本上不可靠（例如部分宽屏 Android 平板在横屏时 `window.orientation` 为 `0`）。
   - **IAB 规范要求**：应通过 **`mraid.getCurrentPosition()`**（或 MRAID 2.0 中的 `getScreenSize()`）比较 `width` 与 `height` 判定横竖屏，并监听 **`sizeChange(width, height)`** 响应布局变化；MRAID 3.0 还新增 **`mraid.getCurrentAppOrientation()`** 返回 `{ orientation: 'portrait' | 'landscape', locked: boolean }`（当 `locked === true` 时，宿主不支持 `setOrientationProperties` 中的 `forceOrientation`）。
   - **工程兼容建议**：同时监听 MRAID `sizeChange` 与标准 `window.resize`（配合容器 `getBoundingClientRect()` / `window.innerWidth` & `window.innerHeight`），既遵守规范，又避免个别老旧容器在旋转瞬间未同步触发 `sizeChange` 导致画布拉伸。
3. **双方向自适应**：Playable 创意应同时适配竖屏（Portrait）与横屏（Landscape），不要强行依赖 `mraid.setOrientationProperties({ allowOrientationChange: false, forceOrientation: ... })` 锁定屏幕方向——规范明确指出宿主 App 若已锁定方向（`locked: true`）或处于 `inline` / `resized` 态时，`orientationProperties` 不会生效。

### 3.2 `<script src="mraid.js"></script>`：IAB 标准强制要求 vs 渠道特化差异

**IAB 第一手规范原文（无歧义要求）：**
- **MRAID 2.0（Identification & Initialization, pp. 13–14）**：*"It is required that ads identify themselves as being MRAID compliant. This is done by adding an MRAID script reference as soon as possible ... `<script src="mraid.js"></script>`"*。
- **MRAID 3.0（Section 3.1.3 Identification, pp. 19–20）**：创意**必须**在广告加载完成（`window.load` / `document.readyState === 'complete'`）前，通过以下**三种合法方式之一**请求 `mraid.js`：
  1. HTML 标签：`<script src="mraid.js"></script>`（推荐，置于 `<head>` 尽早位置）；
  2. 脚本内 `document.write()` 输出该 `<script>` 标签；
  3. 脚本内 DOM 动态插入 `document.createElement('script')` 并设置 `src = 'mraid.js'`（此时需监听该 `<script>` 的 `load` 事件，再等待 MRAID `ready` 事件，见 Section 3.1 step 7）。
- **MRAID 3.0 Best Practices（June 2018, p. 14）**：明确警告开发者**不要假设容器会自动注入 MRAID 库**（*"Some ad designers assume that the container will automatically inject the MRAID libraries (and some containers do actually do this) but the script tag must always be included to ensure proper ad behavior in all MRAID implementations."*）。
- **严禁重复出现字面量 `mraid.js`（MRAID 2.0 p. 14 / MRAID 3.0 p. 19）**：不得将本地 mock 或真实 `mraid.js` 源码打包进产物；并且**不得在 HTML 注释或 JS 字符串的任何其他位置出现 `mraid.js` 字面量**，否则部分基于字符串正则拦截的宿主容器会错误地多次注入 MRAID 库，导致包体膨胀和异常。

因此，作为标准 IAB MRAID 协议基线，本规范的 `delivery.headHostScripts` 设为 **`["mraid.js"]`**。同时需区分下游渠道生态中的两类实际宿主行为：

| 宿主类型 | 代表场景 | `<head>` 中是否保留 `<script src="mraid.js"></script>` | 说明 |
| --- | --- | --- | --- |
| **标准 IAB MRAID 宿主（本规范默认）** | 标准 OpenRTB DSP/SSP、MRAID 2.0/3.0 合规 SDK（如 ironSource、AdColony / DT Exchange、Smadex 等） | **必须保留**（`headHostScripts: ["mraid.js"]`） | 宿主拦截相对路径 `mraid.js` 请求注入原生桥接脚本；桌面浏览器直接双击预览时仅产生无害 404，不影响回退逻辑 |
| **自动全局注入且排斥外链标签的特化渠道** | 部分专有审核后台（如 AppLovin、Unity Ads 自助上传后台） | **按对应独立渠道规范省略**（`headHostScripts: []`） | 这些平台在 WebView 初始化阶段直接注入 `window.mraid`，且后台静态审核可能拒绝任何 `<script src=...>` 标签，应直接导出对应的具名渠道包（如 `applovin` / `unity`） |

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 MRAID 2.0 与 MRAID 3.0 完整 API 对照

#### 1) 五种容器状态（MRAID 2.0 p. 19 / MRAID 3.0 Section 4.2.1 & 6.7）
`mraid.getState()` 返回值与 `stateChange(state)` 参数在 2.0 与 3.0 中完全一致：
- **`"loading"`**：容器尚未初始化完成，**宿主仅保证至少提供 `getState()` 与 `addEventListener()`**（MRAID 2.0 p. 15；MRAID 3.0 Section 3.1 step 6 & Section 7.2）。
- **`"default"`**：广告初始展示状态。**注意：插屏广告（`interstitial`）正常显示时的状态是 `"default"`，不是 `"expanded"`**；在插屏广告上调用 `expand()` 或 `resize()` 会报错或无效（MRAID 3.0 Best Practices p. 11）。
- **`"expanded"`**：内嵌横幅调用 `expand()` 后的全屏模态展开态。
- **`"resized"`**：内嵌横幅调用 `resize()` 后的非模态局部缩放态。
- **`"hidden"`**：插屏广告被关闭后（或支持关闭的横幅被关闭后）的隐藏态。

#### 2) 事件清单对照（MRAID 2.0: 5 个 vs MRAID 3.0: 7 个）

| 事件名 | 回调签名 | MRAID 2.0 | MRAID 3.0 | 规范要点与工程策略 |
| --- | --- | --- | --- | --- |
| `ready` | `()` | 支持 | 支持 | 容器 MRAID 库就绪；需与 `getState() === 'loading'` 配合防竞态，并同时确认 DOM 就绪（Best Practices p. 10） |
| `error` | `(message, action)` | 支持 | 支持 | `message` 为描述字符串，`action` 为出错的 MRAID 方法名（无对应动作时为 `null`）；建议始终监听做降级诊断 |
| `stateChange` | `(state)` | 支持 | 支持 | 容器状态变更；3.0 强制要求宿主先完成所有尺寸/属性变更再派发链式事件（Section 3.1.4） |
| `sizeChange` | `(width, height)` | 支持 | 支持 | 单位为 **DIP**；方向旋转、`resize`、`expand`、`close` 时触发 |
| `viewableChange` | `(viewable: boolean)` | 支持 | **Deprecated**（宿主仍须向后兼容） | 2.0 未规定可见像素阈值；3.0 中由 `exposureChange` 取代，跨版本创意应同时订阅两者 |
| `exposureChange` | `(exposedPercentage, visibleRectangle, occlusionRectangles)` | 不存在 | **新增（核心）** | `exposedPercentage` 为 `0.0~100.0`；注册监听后宿主**立即异步派发初始曝光状态**；轮询延迟 ≤ 200ms（≥ 5 次/秒）；弹出 `mraid.open()` 商店页/内嵌浏览器等模态遮挡时必须上报 `0.0`（Section 7.5 & 9.2） |
| `audioVolumeChange` | `(volumePercentage)` | 不存在 | **新增** | `0.0~100.0` 或 **`null`**（无法检测/无音频焦点/播放前）；注册监听后宿主**立即异步派发初始音量**；轮询延迟 ≤ 1.0s；反映设备/应用层有效音量，不含创意内部静音控制（Section 7.6） |

#### 3) 方法、属性与环境对象对照

| 能力类别 | MRAID 2.0 | MRAID 3.0 变更与新增 | Playable 工程实践 |
| --- | --- | --- | --- |
| **预注入环境对象** | 无 | **新增 `window.MRAID_ENV`**（加载广告 HTML 前即注入，即使未请求 `mraid.js` 也存在）：必含 `version`、`sdk`、`sdkVersion`，可选 `appId`、`ifa`、`limitAdTracking`、`coppa`（Section 3.1.2） | 仅作诊断与能力预判，绝不强依赖 `MRAID_ENV` 决定主流程 |
| **版本与事件管理** | `getVersion()`（返回 `"2.0"`）、`addEventListener(event, fn)`、`removeEventListener(event, fn)`（不传 `fn` 则移除该事件全部监听） | 同上（`getVersion()` 返回 `"3.0"`） | 在 `ready` 后再调用 `removeEventListener` 等非最小启动方法 |
| **点击跳转（CTA）** | `open(URL)`；明确建议避免 `<a href>` 与 `window.location`（p. 25） | `open(URL)` **必须由用户离散点击/触摸触发**（Section 4.2.4）；宿主必须正确处理 **Deep Links / Universal Links / Android App Links**（Section 5.4）；**禁止使用 `<a href>`**（Best Practices p. 9） | 全部商店跳转与落地页均经 `mraid.open(url)`，且绑定在真实用户点击回调内 |
| **关闭与卸载** | `close()`；`useCustomClose(boolean)`（仅隐藏关闭图标，不移除右上角 50×50 DIP 宿主关闭热区） | **`useCustomClose()` 与 `expandProperties.useCustomClose`、`resizeProperties.customClosePosition` 均已弃用，3.0 宿主必须忽略**；**新增 `unload()`** 用于加载失败或致命异常时请求宿主销毁 WebView；处于 `default` 态时应避免调用 `close()` 而改用 `unload()`（Section 5.5–5.7） | 严禁调用 `useCustomClose(true)`；正常游玩不主动调用 `close()`；仅在无法恢复的致命初始化错误时可选探测并调用 `mraid.unload()` |
| **展开与缩放** | `expand([URL])`、`get/setExpandProperties`、`resize()`、`get/setResizeProperties` | **Two-part 展开（`expand(URL)`）已弃用**（Section 1.4.1 & Best Practices p. 15） | 全屏试玩（`interstitial`）不得调用 `expand()` 或 `resize()` |
| **几何与方向属性** | `getPlacementType()`、`getState()`、`isViewable()`、`getCurrentPosition()`、`getDefaultPosition()`、`getMaxSize()`、`getScreenSize()`、`get/setOrientationProperties` | **`isViewable()` 弃用**（保留兼容）；**新增 `getCurrentAppOrientation()`** 返回 `{ orientation, locked }`（Section 6.4） | 不可硬要求 `isViewable` 存在才认出 MRAID；用 `sizeChange` / `getCurrentPosition()` 与 `window.resize` 适配布局 |
| **原生设备能力与 VPAID** | `supports(feature)` 支持 `sms`、`tel`、`calendar`、`storePicture`、`inlineVideo`；`playVideo(URI)`、`storePicture(URI)`、`createCalendarEvent(params)` | `supports()` 新增 **`vpaid`**、**`location`**；新增 **`getLocation()`**（不可用/拒绝时报错 `"-1"`，不得用 HTML5 Geolocation 替代）；整合可选 **VPAID** 方法 `initVpaid(vpaidObject)`（Section 5.14 & 9） | 通用 Playable 一般不使用日历/存图/定位/VPAID；内联视频优先 HTML5 `<video>`（先检查 `supports('inlineVideo')`） |

### 4.2 引擎无关：标准原生 HTML / JS 最小完整接入模板

以下参考模板严格遵循 **IAB MRAID 2.0 / 3.0 规范与 Best Practices**，涵盖：`<script src="mraid.js"></script>` 唯一声明、DOM + MRAID 双重就绪握手、`loading` 阶段仅依赖规范保证的 `getState()` / `addEventListener()` 最小接口、`exposureChange` + `viewableChange` + `stateChange` 不互相覆盖的可见性状态机、`audioVolumeChange` 静音感知（不二次衰减系统硬件音量）、`sizeChange` 布局同步、iPadOS UA 判端，以及无 MRAID 浏览器直接预览回退：

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"
  />
  <title>Playable Ad</title>
  <script src="mraid.js"></script>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #000;
      touch-action: none;
      -webkit-user-select: none;
      user-select: none;
    }
    #game-root {
      position: relative;
      width: 100%;
      height: 100%;
    }
    #cta-btn {
      position: absolute;
      left: 50%;
      bottom: max(24px, env(safe-area-inset-bottom, 24px));
      transform: translateX(-50%);
      padding: 14px 32px;
      font: 700 18px/1.2 system-ui, -apple-system, sans-serif;
      color: #fff;
      background: #1677ff;
      border: 0;
      border-radius: 999px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div id="game-root">
    <button id="cta-btn" type="button">INSTALL NOW</button>
  </div>

  <script>
    (function () {
      // 1. 双端商店链接配置（按打包流程注入，必须使用 https://）
      var STORE_DESTINATION = {
        iosUrl: 'https://apps.apple.com/app/id0000000000',
        androidUrl: 'https://play.google.com/store/apps/details?id=com.example.game'
      };

      // iPadOS 13+ 默认上报 Macintosh UA，需归入 iOS 链接分支
      function resolveStoreUrl() {
        var ua = navigator.userAgent || '';
        return /iPhone|iPad|iPod|Macintosh/i.test(ua)
          ? STORE_DESTINATION.iosUrl
          : STORE_DESTINATION.androidUrl;
      }

      // 2. 运行态与音频控制（首交互前静音；系统音量已由 OS 混音，切勿按百分比二次乘法衰减）
      var hasUserInteracted = false;
      var isHostVisible = false;
      var isHostAudioMuted = false;
      var lastReportedExposure = false;

      function syncRuntimeState() {
        if (isHostVisible) {
          // 恢复主循环（务必重置上一帧时间戳，避免后台切回产生 dt 尖刺）
          // game.resume();
        } else {
          // 暂停主循环并挂起音频上下文
          // game.pause();
        }
        var shouldPlayAudio = isHostVisible && hasUserInteracted && !isHostAudioMuted;
        // audioEngine.setMuted(!shouldPlayAudio);
        void shouldPlayAudio;
      }

      function syncViewportLayout() {
        // 避免使用 window.orientation；以实时视口或 mraid.getCurrentPosition() 宽高为准
        var width = window.innerWidth;
        var height = window.innerHeight;
        // game.resize(width, height);
        void width;
        void height;
      }

      window.addEventListener('pointerdown', function () {
        hasUserInteracted = true;
        // 在真实用户手势回调栈内解锁 WebAudio AudioContext
        syncRuntimeState();
      }, { once: true, passive: true });

      window.addEventListener('resize', syncViewportLayout);

      // 3. MRAID 启动阶段最小能力探测（规范仅保证 loading 态存在 getState 与 addEventListener）
      function hasMraidBootstrap(candidate) {
        return Boolean(
          candidate &&
          typeof candidate === 'object' &&
          typeof candidate.getState === 'function' &&
          typeof candidate.addEventListener === 'function'
        );
      }

      function computeVisible(m, rawVisible) {
        return Boolean(rawVisible) && m.getState() !== 'hidden';
      }

      function attachMraidListeners(m) {
        // MRAID 3.0 exposureChange（注册后宿主会立即异步派发初始曝光状态）
        m.addEventListener('exposureChange', function (exposedPercentage) {
          lastReportedExposure = typeof exposedPercentage === 'number' && exposedPercentage > 0;
          isHostVisible = computeVisible(m, lastReportedExposure);
          syncRuntimeState();
        });

        // MRAID 2.0 viewableChange（3.0 弃用但向后兼容）
        m.addEventListener('viewableChange', function (viewable) {
          lastReportedExposure = viewable === true;
          isHostVisible = computeVisible(m, lastReportedExposure);
          syncRuntimeState();
        });

        // stateChange：仅当进入 hidden 强制不可见；不调用已弃用的 isViewable() 覆盖 exposureChange
        m.addEventListener('stateChange', function (state) {
          if (state === 'hidden') {
            isHostVisible = false;
          } else {
            isHostVisible = computeVisible(m, lastReportedExposure);
          }
          syncRuntimeState();
        });

        // MRAID 3.0 audioVolumeChange（0.0 表示静音/禁止播放；null 表示暂不可测）
        m.addEventListener('audioVolumeChange', function (volumePercentage) {
          isHostAudioMuted = typeof volumePercentage === 'number' && volumePercentage <= 0;
          syncRuntimeState();
        });

        // MRAID 2.0 / 3.0 容器尺寸变化（单位：DIP）
        m.addEventListener('sizeChange', function () {
          syncViewportLayout();
        });

        // MRAID 错误事件监听（用于诊断与优雅降级）
        m.addEventListener('error', function (message, action) {
          void message;
          void action;
        });

        // 同步初始可见性（若宿主实现了 isViewable 则先读初值，后续由 exposureChange/viewableChange 接管）
        if (typeof m.isViewable === 'function') {
          lastReportedExposure = m.isViewable() === true;
          isHostVisible = computeVisible(m, lastReportedExposure);
        }
        syncViewportLayout();
        syncRuntimeState();
      }

      // 4. DOM 就绪与 MRAID 就绪双重门控（MRAID Best Practices 推荐）
      var isDomReady = document.readyState !== 'loading';
      var isMraidReady = false;
      var hasStarted = false;

      function tryStart() {
        if (hasStarted || !isDomReady) return;
        if (hasMraidBootstrap(window.mraid)) {
          if (!isMraidReady) return;
          hasStarted = true;
          attachMraidListeners(window.mraid);
        } else {
          hasStarted = true;
          var syncDomVisibility = function () {
            isHostVisible = document.visibilityState !== 'hidden';
            syncRuntimeState();
          };
          document.addEventListener('visibilitychange', syncDomVisibility);
          syncViewportLayout();
          syncDomVisibility();
        }
      }

      if (!isDomReady) {
        document.addEventListener('DOMContentLoaded', function () {
          isDomReady = true;
          tryStart();
        }, { once: true });
      }

      if (hasMraidBootstrap(window.mraid)) {
        var mraidObj = window.mraid;
        var markMraidReady = function () {
          if (isMraidReady) return;
          isMraidReady = true;
          if (typeof mraidObj.removeEventListener === 'function') {
            try { mraidObj.removeEventListener('ready', markMraidReady); } catch (_) {}
          }
          tryStart();
        };

        if (mraidObj.getState() === 'loading') {
          mraidObj.addEventListener('ready', markMraidReady);
          // 竞态防御：若在注册监听瞬间状态已脱离 loading，立即就绪
          if (mraidObj.getState() !== 'loading') {
            markMraidReady();
          }
        } else {
          markMraidReady();
        }
      } else {
        tryStart();
      }

      // 5. CTA 点击跳转（严格在用户离散点击事件中调用明文 mraid.open）
      document.getElementById('cta-btn').addEventListener('click', function () {
        var targetUrl = resolveStoreUrl();
        if (window.mraid && typeof window.mraid.open === 'function') {
          window.mraid.open(targetUrl);
        } else {
          var win = window.open(targetUrl, '_blank', 'noopener,noreferrer');
          if (win) { win.opener = null; }
        }
      });
    })();
  </script>
</body>
</html>
```

### 4.3 跨版本容器实现关键要点
- **单一可见性权威**：一旦运行在 MRAID 容器内，可见性应完全以 MRAID 的 `exposureChange` / `viewableChange` / `stateChange` 为准，避免再混用 `document.visibilityState` 覆盖——因为预加载 WebView 处于屏幕外时 `document.visibilityState` 往往仍为 `'visible'`，而 MRAID 正确报告 `exposedPercentage = 0` / `isViewable() = false`（MRAID 3.0 Section 3.1.5 明确要求插屏广告必须在离屏/隐藏 WebView 中预加载完成）。
- **`loading` 阶段的渐进能力校验**：切勿在 `ready` 触发前就强制断言 `open`、`isViewable`、`removeEventListener` 全部存在；IAB 规范明确允许宿主在 `loading` 态只先暴露 `getState` 与 `addEventListener`。
- **切勿对 `audioVolumeChange` 做二次音量乘法衰减**：MRAID 3.0 Section 7.6 明确指出 Android（`AudioManager.STREAM_MUSIC`）与 iOS（`AVAudioSession.outputVolume`）上报的百分比就是系统硬件/应用输出音量。系统混音器已经按该音量缩放了 WebView 音频，创意层若把 WebAudio `GainNode` 再乘以 `volumePercentage / 100` 会导致音量平方级衰减；正确做法是在 `volumePercentage <= 0` 时静音，在 `> 0` 时保持正常增益（`null` 表示暂不可测，切勿误当异常崩溃）。

---

## 5. 创意内容与交互投放准则

1. **所有跳转/展开动作必须由用户离散交互触发（MRAID 3.0 规范硬要求）**：
   - MRAID 3.0 Section 4.2.4（p. 31）引用 IAB New Ad Portfolio 明确规定：`mraid.open()`、`mraid.expand()` 与 `mraid.resize()` **必须由离散用户操作（click / tap）触发**，严禁倒计时自动跳转或无交互自动唤起商店。
   - 同样严禁将 HTML `<a href>` 超链接或 `window.location` 导航用于点击跳转（MRAID 2.0 p. 25；MRAID 3.0 Best Practices p. 9–10）。
2. **严禁自绘或接管关闭按钮，并预留关闭安全区（MRAID 3.0 规范硬要求）**：
   - **禁止调用 `mraid.useCustomClose(true)` 或设置 `expandProperties.useCustomClose: true`**：MRAID 3.0（Section 5.5, 5.7, 6.8, Best Practices p. 11）已弃用并要求宿主强制忽略该设置，宿主始终自行绘制关闭图标；若创意再自绘关闭按钮，屏幕上会出现**两个重叠关闭按钮**。
   - **关闭区域安全边距**：IAB MRAID 2.0（p. 31）与 MRAID 3.0（Section 5.5 p. 37）强制要求宿主保留至少 **`50×50` 密度无关像素（DIP）** 的关闭热区与图标（推荐位置为**右上角**）。在实际移动试玩投放中，考虑到各聚合 SDK 还会叠加静音按钮与 `Ad` / DAA 隐私角标（MRAID 3.0 Section 2.5），建议右上角与左上角结合 `env(safe-area-inset-top)` 至少留出 `60×60 CSS px` 无关键交互安全区。
   - Android 系统返回键在 MRAID 3.0（Section 5.5 p. 38）中被明确定义为等效关闭动作，创意不得拦截破坏系统返回体验。
3. **禁止在嵌套 `<iframe>` 内直接依赖 MRAID（MRAID 3.0 Section 3.1.6）**：
   - 规范明确指出 MRAID 无法直接支持嵌套 `<iframe>` 内的创意访问原生 MRAID 实现；试玩逻辑应运行在广告 WebView 的顶层 HTML 文档中。
4. **首交互前静音与预加载防偷跑（Playable 行业与移动浏览器通用准则）**：
   - 尽管 IAB MRAID API 规范本身未写入“首触前必须静音”条款，但受 iOS/Android WebView 自动播放策略、IAB New Ad Portfolio/LEAN 体验原则及主流买量渠道审核要求约束，BGM 与音效必须在首次真实触摸后解锁，且关卡倒计时/引导动画必须在首次收到可见信号（`exposedPercentage > 0` 或 `viewable === true`）后启动，严禁在离屏预加载期间后台偷跑出声。

---

## 6. 数据上报与事件埋点

- **IAB MRAID 标准不包含试玩内游戏漏斗埋点 API**：MRAID 2.0（p. 8）与 MRAID 3.0（Section 1.2 & Section 2.4）明确将 **Reporting（数据上报）与离线指标转发**划为规范 Out of Scope。曝光、可见曝光（MRC Viewable Impression，MRAID 3.0 Best Practices p. 13 推荐优先级为 **OM SDK -> MRAID 3.0 `exposureChange` -> MRAID 2.0 `isViewable`**）与点击均由宿主 SDK、OM SDK 或外层 OpenRTB/VAST 追踪完成。
- **可选 VPAID 视频事件（仅视频插屏场景）**：MRAID 3.0 Section 9 整合了可选的 VPAID 握手（`mraid.supports('vpaid')` + `mraid.initVpaid(vpaidObject)`），仅适用于含内嵌视频流且宿主支持 VPAID 的场景，不适用于纯 Canvas/WebGL 试玩关卡埋点。
- **禁止在离线 Playable 包内私自注入第三方远程统计**：通用 Playable 交付模式下禁止向 Google Analytics、Firebase 或自建服务器发外网埋点请求；若投放 AppLovin 等提供内存态原生分析桥的平台，应切换至对应具名渠道包。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检器（Channel Validator）实现规则
构建通用 `mraid` 试玩包的静态质检规则时，应区分 **IAB MRAID 协议级硬规则**与 **DSP/Playable 交付级可配置规则**：

- **协议级必需特征（Error）**：
  - 剥离注释后，脚本中必须匹配 `\bmraid\b` 与 `\bmraid\.open\s*\(`（禁止混淆器将 `mraid.open` 改写为动态字符串索引，以免触发 DSP 静态扫描误拒）。
  - 标准 IAB MRAID 交付物中应包含且**仅包含一次** `mraid.js` 脚本声明（`<script src="mraid.js"></script>` 或等效加载脚本），且严禁在 HTML 注释或字符串中再次出现字面量 `mraid.js`，严禁将本地 mock `window.mraid = { ... }` 定义打包进生产文件。
- **协议级违禁特征（Error）**：
  - 拦截 `\buseCustomClose\s*\(\s*true\s*\)` 与 `\buseCustomClose\s*:\s*true\b`。
  - 拦截 `\b(?:window|top|parent)\.location(?:\.href)?\s*=` 与 `\b(?:window|top|parent)\.location\.(?:assign|replace)\s*\(`。
  - 拦截用于跳店的 `<a href=...>` 锚点跳转。
- **Playable 交付级检查（按目标 DSP/SSP 配置阈值）**：
  - 体积检查：IAB MRAID 本身无硬上限，默认按行业建议阈值 `5,000,000` / `5,242,880` bytes 输出 Warning/Error，对严格 OpenRTB 席位可下调至 `2,097,152` 或 `4,194,304` bytes。
  - 外部网络请求检查：扫描 `<script src=`（放行相对路径 `mraid.js`）、`fetch(`、`XMLHttpRequest`、`sendBeacon(`、远程 `<link href=` 与 CSS `url(http`；**注意不要用裸正则 `http://` 全文拦截**，否则会误杀内联 SVG 的 `xmlns="http://www.w3.org/2000/svg"` 等标准命名空间声明。

### 7.2 高频工程踩坑总结
1. **在注释中写 `<!-- <script src="mraid.js"></script> -->` 引发宿主重复注入或审核失败**：
   - IAB MRAID 2.0（p. 14）与 MRAID 3.0（Section 3.1.3 p. 19）明确警告不得将字符串 `mraid.js` 用于标识以外的任何用途。许多原生 SDK 使用朴素字符串匹配检测 `mraid.js`，注释掉的标签同样会被命中并注入两份脚本，或被禁止外链的平台直接拒审。
2. **仅监听 `exposureChange` 或仅监听 `viewableChange`，或在 `stateChange` 中用 `isViewable()` 覆写状态**：
   - 线上大量容器处于 2.0 与 3.0 过渡混合态；同时订阅 `exposureChange` 与 `viewableChange`，并且让 `stateChange` 仅在 `state === 'hidden'` 时强制置不可见，避免旧版 `isViewable()` 覆盖 3.0 的真实曝光百分比。
3. **后台切回前台产生 Delta-Time 尖刺（Instant Death）**：
   - 当用户点击 CTA 唤起商店抽屉（MRAID 3.0 Section 9.2 要求宿主此时派发 `exposureChange(0)`）并在 20 秒后关闭回到试玩时，`requestAnimationFrame` 恢复首帧的 `dt` 高达数万毫秒。恢复可见时必须重置帧计时基准或钳制单帧 `dt`（如 `Math.min(dt, 50)`）。
4. **iPadOS 13+ 商店链接误判为 Android**：
   - iPadOS 13 起 WebView 默认 UA 包含 `Macintosh` 而不含 `iPad`，若仅匹配 `/iPhone|iPad|iPod/i` 会导致 iPad 用户点击 CTA 传入 Google Play 链接；必须同时匹配 `Macintosh`。

### 7.3 提审前自检 Checklist
- [ ] 已与目标投放方确认是否遵循标准 IAB `<script src="mraid.js"></script>` 声明（抑或属于自动注入且禁止该标签的专有渠道），且包内**绝未内联** mock `mraid.js`，也无注释中的多余 `mraid.js` 字面量。
- [ ] 已向目标 DSP/SSP 核实包体上限（2 MB / 4 MB / 5 MB）与封装形态（单 HTML 或 ZIP），且离线模式下可 100% 正常加载运行。
- [ ] 在 `mraid.getState() === 'loading'` 且仅暴露 `getState` / `addEventListener` 的严格容器模拟下，能正确等待 `ready` + DOM 就绪后再绑定业务监听。
- [ ] 在离屏预加载态（`exposedPercentage === 0` / `isViewable() === false`）下游戏倒计时未偷跑、零音频输出；曝光且首次点击后声音正常，收到 `audioVolumeChange(0)` 或 `stateChange('hidden')` 时立即静音。
- [ ] 竖屏、横屏与平板旋转时（依赖 `sizeChange` / `window.resize`，不依赖 `window.orientation`）无核心画面裁切，右上角预留 ≥ 50×50 DIP（推荐 60×60 CSS px + safe-area）关闭安全区，无 `useCustomClose(true)` 调用。
- [ ] 点击 CTA 在 iPhone、iPad（`Macintosh` UA）与 Android 上均经由用户手势调用 `mraid.open(url)`，且桌面浏览器直接打开可正常回退 `window.open`。

---

## 8. 待确认边界与官方参考资料

### 8.1 对接具体 MRAID 流量方时的四步确认清单
由于 IAB MRAID 2.0/3.0 仅定义容器通信接口而不规定发包封装与大小上限，接入任意未单列独立规范的 OpenRTB DSP / SSP 时，需向对方 AM 确认以下 4 项边界：
1. **包体硬上限与计费口径**：上限是 `2 MB` / `4 MB` / `5 MB`？按单 HTML 原始字节、ZIP 压缩体积还是解压总字节计量？
2. **交付形态**：接受单个自包含 `.html`，还是要求外层套 ZIP（根目录含 `index.html`）或在线托管 URL？
3. **`<script src="mraid.js"></script>` 声明要求**：是否按 IAB 标准要求创意自含 `<script src="mraid.js"></script>`，抑或属于宿主自动注入且后台禁扫外链 `<script src=...>` 的特化平台？
4. **CTA 目标链接来源与版本支持**：由创意直接传完整商店/监测 URL 给 `mraid.open(storeUrl)`，还是要求使用 DSP 动态宏（如 `window.clickTag`）？容器最低版本为 MRAID 2.0（`api: 5`）还是 MRAID 3.0（`api: 6`）？

### 8.2 官方参考资料
- [IAB Tech Lab — Mobile Rich Media Ad Interface Definitions (MRAID) Official Standards Page](https://iabtechlab.com/standards/mobile-rich-media-ad-interface-definitions-mraid/)（注：`iabtechlab.com` 需使用常规浏览器 User-Agent 访问）
- [IAB Tech Lab — MRAID Version 3.0 Specification (Updated June 21, 2018, PDF)](https://iabtechlab.com/wp-content/uploads/2018/06/MRAID_3.0_FINAL_June_2018.pdf)
- [IAB Tech Lab — MRAID 3.0 Best Practices Guide (June 21, 2018, PDF)](https://iabtechlab.com/wp-content/uploads/2018/06/MRAID-3.0-Best-Practices-Guide.pdf)
- [IAB — Mobile Rich-media Ad Interface Definitions (MRAID) v.2.0 Specification (Revised April 16, 2013, PDF)](https://www.iab.com/wp-content/uploads/2015/08/IAB_MRAID_v2_FINAL.pdf)
- [IAB Tech Lab — MRAID 3.0 Compliance Ads (GitHub Repository)](https://github.com/InteractiveAdvertisingBureau/MRAID-3.0-Compliance-Ads)
- [IAB Tech Lab — AdCOM v1.0 Specification (List: API Frameworks)](https://github.com/InteractiveAdvertisingBureau/AdCOM/blob/main/AdCOM%20v1.0%20FINAL.md)
