---
channelId: unity
displayName: "Unity Ads"
vendor: "Unity (Unity Grow / Acquire / Unity Exchange)"
status: active
protocolFamily: mraid
campaignContext:
  placementTypes:
    - standalone-playable
    - rewarded-video-iec
    - interstitial-playable
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "Unity Ads User Acquisition 后台通过 Creative Packs（创意包）投放，支持两种试玩创意包：① Playable（独立全屏试玩，无需前贴视频）；② Video & Playable end card（15~60 秒 H.264 MP4 视频 + 试玩尾卡，其中 30~60 秒长视频官方标注为 beta）。视频只需至少上传 1 条（推荐 10 MB、上限 100 MB），但强烈建议同时上传 16:9 横屏与 9:16 竖屏视频以提升算法覆盖。Playable 自身为单文件已压缩 index.html，无附属封面文件或 config.json；新上传创意包均需通过人工审核（human moderation）方可投放。"
  testingTools:
    - name: "Ad Testing for Unity Ads (iOS / Android App)"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/creative-packs/test"
      usage: "在 App Store（id1463016906）或 Google Play（com.unity3d.auicreativetestapp）安装官方 Ad Testing 应用；将单文件 .html 上传至 Unity Ads UA 后台使用内置 Show QR code，或部署到自有托管地址（须满足：① URL 以 .html 结尾；② iOS 强制 https://；③ 响应头配置 Access-Control-Allow-Origin: *）并用任意二维码工具生成码，在真机扫码验证 viewableChange 预加载等待、横竖屏切换、iOS 物理静音键、锁屏停音与 mraid.open 跳店。"
delivery:
  artifactFormat: standalone-html
  zipLayout: null
  entryFile: "index.html"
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
    visibility: "mraid viewableChange / exposureChange / stateChange"
    audioVolume: "mraid audioVolumeChange"
    viewport: "mraid sizeChange + window resize"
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
    - "viewableChange|exposureChange"
  forbiddenCodePatterns:
    - "<script[^>]+src\\s*=\\s*[\"'][^\"']*mraid\\.js[\"']"
    - "<script[^>]+src\\s*=\\s*[\"']https?://"
    - "<link[^>]+href\\s*=\\s*[\"']https?://"
    - "<iframe[^>]+src\\s*=\\s*[\"']https?://"
    - "mraid\\.useCustomClose\\s*\\("
    - "window\\.location\\s*="
  notes: "静态预检器应核验：① 单文件已压缩（minified）HTML（非 ZIP 归档）且原始字节数 < 5 MB（建议控制 < 5,000,000 bytes 以同时满足十进制与二进制口径，达到/超过 5,242,880 bytes 报 error）；② 源码含明文 mraid、mraid.open( 及可见性事件监听（viewableChange 或 exposureChange）；③ Unity Ads UA 直投包不包含 <script src=\"mraid.js\">（WebView 自动注入，避免相对路径引用与控制台报错；仅 Unity Exchange DSP 程序化竞价代码片段要求尽早引入该标签）、不包含任何远程 http(s):// script/link/iframe 外链、不调用不支持的 mraid.useCustomClose(、不使用 window.location = 强跳；④ 若含 <video> 标签须检查 video::-webkit-media-controls 隐藏规则，音频主路径应优先 Web Audio API。"
reviewRedLines:
  - "单文件 HTML 未压缩（未 minify）或体积达到/超过 5 MB 上限，或拆分为多文件/ZIP 包、通过相对路径或远程 URL 引用外部素材"
  - "未等待 MRAID ready 及可见态（isViewable / viewableChange / exposureChange）就提前启动动画、倒计时或音频，或在不可见/锁屏/切后台时未暂停玩法与停止音频"
  - "忽略 iOS 物理静音开关（仅使用会无视 iOS 静音键的 HTMLAudioElement 而非 Web Audio API 主路径）或未隐藏原生 video 控件（video::-webkit-media-controls）"
  - "运行时发起 XHR/网络请求加载外部素材或配置，或自行触发归因事件（即使发起统计请求也不得包含任何用户/设备标识等个人数据）"
  - "未经用户点击自动跳转、首次点击直接跳店（One-tap playable）、将玩法元素伪装成跳店的欺骗性跳转（Deceptive redirects），或缺少可正常打开商店的 CTA 按钮"
  - "未以单一响应式包体同时适配竖屏与横屏旋转、交互元素侵入顶部/底部 Unity 原生控件预留区，或出现自定义/虚假关闭按钮与虚假系统弹窗"
  - "在 Unity Ads UA 单文件包中引入 <script src=\"mraid.js\"> 等相对路径外链脚本导致控制台报错，或调用 expand / resize / useCustomClose 等 Unity 不支持的 MRAID 方法"
evidence:
  grade: A
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Unity Ads — Playable Asset Specifications"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/playable/specifications"
    - title: "Unity Ads — Playable Ad Best Practices"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/playable/best-practices"
    - title: "Unity Ads — Preview Creative Packs with the Ad Testing App"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/creative-packs/test"
    - title: "Unity Ads — Introduction to Creative Packs"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/creative-packs/introduction"
    - title: "Unity Ads — Playable End Cards"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/end-cards/playable"
    - title: "Unity Ads — Video Asset Specifications"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/video/specifications"
    - title: "Unity Ads — Creative Moderation Checks"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/moderation/checks"
    - title: "Unity Exchange — Playable and Interactive Ads (MRAID 3.0 Reference)"
      url: "https://docs.unity.com/en-us/grow/programmatic/unity-exchange/playable-ads"
    - title: "Unity Grow — Sunsetting ironSource Ads"
      url: "https://docs.unity.com/en-us/grow/is-ads/ironsource-ads-sunset"
---

# Unity Ads 渠道投放规范与工程实践（`unity`）

## 1. 渠道定位与投放版位

### 1.1 渠道生态定位与两条产品线边界
- **官方公开事实**：Unity Ads 隶属 **Unity Grow** 生态，是全球移动游戏买量核心广告网络之一。全屏互动试玩运行在 Unity Ads 原生 WebView 内，遵循 **IAB MRAID 3.0** 标准，最低系统要求为 **Android 5+** 与 **iOS 13+**（且旧版 Android WebView 不得出现 polyfill 兼容性报错）。
- **必须区分的两条投放链路（Unity Ads UA 直投 vs Unity Exchange 程序化竞价）**：
  1. **Unity Ads User Acquisition（直投买量，本 `unity` 规格的主目标）**：广告主在 Unity Ads UA 后台（或 Advertising Management API）以 Creative Pack 形式直接上传**单文件已压缩内联 HTML（`index.html`）**。Unity Ads WebView 会**自动注入 `window.mraid`**，官方明确说明无需添加 `<script src="mraid.js">` 标签，且禁止引用任何相对路径或远端文件。
  2. **Unity Exchange（程序化 DSP / OpenRTB 2.6）**：DSP 伙伴通过竞价响应交付 MRAID 3.0 创意片段时，Unity Exchange 官方文档（`Playable and interactive ads`）要求**尽早在广告代码中显式包含 `<script src="mraid.js"></script>`**，以便 SDK 识别为 MRAID 兼容广告并挂载接口；程序化 Display 广告亦支持通过 `<iframe>` 加载 HTTPS HTML 资源。本规范以直投单文件 `unity` 规格为主体，并在关键差异点显式标注 Unity Exchange 要求。
- **ironSource Ads 合并时间线（官方已公告）**：据 Unity Grow《Sunsetting ironSource Ads》官方文档，原 ironSource Ads 直投需求（Direct Demand）已于 **2026-04-30** 停止投放，ironSource Exchange（iSX）与 ironSource Ads（iAds）SDK 将于 **2026-12-31** 正式停止发广告；Unity 全面收口至 Unity Vector 与统一的 Unity Ads SDK / 网络 / Exchange（LevelPlay 聚合平台继续保留）。新建 Unity 直投买量一律按本 `unity` 规范交付。
- **Unity Ads ≠ Unity Playworks（原 Luna）**：Playworks 是商业化创意制作与分析套件；第三方引擎或自研工具直接投放 Unity Ads 仅需输出标准 MRAID 3.0 单文件 HTML，宿主不会向普通 HTML 注入 `window.Luna`。

### 1.2 投放版位与后台 Creative Packs 配套素材
在 Unity Ads User Acquisition 后台（`Creative packs`）新建试玩创意包时，支持以下两种形态，且**所有新上传创意包均须经过人工审核（human moderation）批准后方可起量**：

1. **Video & Playable End Card（前贴视频 + 试玩尾卡组合包）**：
   - 在 **15~60 秒**常规视频广告之后无缝衔接可玩尾卡（注意：Unity 官方明确标注 **30~60 秒长视频目前为 beta 阶段**）。
   - **配套视频规格（`Video asset specifications`）**：
     - 格式与时长：`H.264` 编码 `MP4`，**≤ 60 秒**；
     - 画面比例：横屏 **16:9**、竖屏 **9:16**（虽然单条视频即可创建创意包，但官方强烈建议同时上传横竖屏两条视频，由 Unity 估价算法择优投放）；
     - 体积：**官方推荐 10 MB，硬上限 100 MB**（平台会自动转码多码率适配弱网与缓存）；
     - Apple 规范：iOS 应用视频与试玩创意中**仅可展示 Apple App Store 标识**（遵循 Apple 营销徽章规范，不得混放 Google Play 图标）。
   - 试玩尾卡必须满足全部 Playable 规格，并明确包含打开 Google Play / Apple App Store 的 CTA 按钮；官方特别注明**试玩尾卡可能与前贴视频同时在后台启动**，因此必须严守 MRAID 可见性闸门。
2. **Playable（独立全屏试玩创意包）**：
   - 无需前贴视频，曝光首帧即直接呈现全屏互动试玩。后台支持直接上传本地 `.html` 文件或 `Add by URL` 导入，并需指定语言（Language）。
3. **敏感品类限制**：
   - 博彩类（Gambling）广告仅允许 **Managed Account（托管账户）**投放，非托管账户提交的博彩创意会在人工审核阶段直接驳回。

---

## 2. 交付包规格与大小口径

### 2.1 官方硬性交付与体积红线
依据《Playable asset specifications》与《Creative moderation checks》：

- **交付格式**：**单个已压缩（Minified）、全内联的自包含 HTML 文件**（官方文档以 `index.html` 指代；客户端设备仅从 CDN 下载这 1 个 HTML 文件，Unity Ads 会忽略该文件之外的一切内容）。不支持 ZIP 归档或目录结构。
- **文件名与字符集规则**：
  - 官方规格示例文件名为 `index.html`；Ad Testing 真机预览要求自托管 URL **必须以 `.html` 结尾**；Unity Advertising Management API（`oas-advertise/1.0.0`）`fileName` 约束为 1~255 字符且后缀匹配 `.html`/`.htm`（大小写不敏感）。
  - 公开文档未单独明文写死 ASCII-only 文件名规则，但为避免 CDN、API 与扫码 URL 编码异常，工程上统一使用纯 ASCII 文件名 `index.html`（不含空格与非 ASCII 字符）。
- **代码压缩（Minification）为强制审核项**：官方《Playable asset specifications》、《Playable ad best practices》与《Creative moderation checks》均明确要求代码**必须经过 Minify（移除空白并缩短标识符，非展开源码）**，即使文件已小于 5 MB 也必须执行压缩。
- **大小计算口径（`single-html-bytes`）**：
  - 官方硬性要求为 **Less than 5 MB（`< 5 MB` / `up to 5 MB`）**。由于公开文档未写明按十进制 `5,000,000 bytes` 还是二进制 `5,242,880 bytes` 截断，工程推荐上限设为 **`< 5,000,000 bytes`**（同时满足两种口径），静态预检硬红线设为 `>= 5,242,880 bytes`。
  - 注：Unity 官方文档未发布 “2 MB” 硬/软体积阈值，但《Playable ad best practices》提交前清单明确要求**在中端机型上加载并到达首次可交互时间 `< 2 秒`**；推荐按以下顺序瘦身：先将动画帧与 UI 图打包为雪碧图（sprite sheets）→ 将美术分辨率降至设备实际显示尺寸 → 内联前压缩音频 → 最后执行全量 Minify。
- **内联与外部请求规则**：
  - 所有图片、音频、视频、字体、样式与脚本必须全部内联在单 HTML 文件中（如 Base64 Data URI），**禁止任何相对路径或远程 URL 引用**（包括外部 `<script src="https://...">`、`<link href="https://...">` 或 `<iframe src="...">`）。官方提醒：本地正常但真机广告位白屏，最常见原因就是残留了相对路径或外链引用。
  - **网络请求（XHR / fetch）**：Playable 必须在无运行时网络请求下完整运行，禁止运行时从服务端拉取图片、配置或其他内容。
  - **归因与统计边界**：严禁创意自身发起 start/view/click 归因事件（由 Unity 服务端统一处理）。Unity 文档注明可允许仅采集玩法交互数据的轻量 analytics 请求，但**严禁包含任何个人数据（如用户 ID 或设备标识）**且须符合适用法律与平台政策；未获 AM 确认前，生产包默认保持零外部网络请求最稳妥。
  - **零控制台报错**：《Creative moderation checks》明确核验 `Content doesn't include console log errors`，运行期不得输出未捕获异常或 404 错误。

---

## 3. 方向、视口与附属文件

### 3.1 响应式双方向适配（强制）
- Unity Ads 会同时在**竖屏（Portrait）与横屏（Landscape）**投放同一份 Playable，广告主无法手动锁定方向。
- **单一响应式构建（Single responsive build）**：所有新提交 Playable 必须从同一份 HTML 响应式适配横竖屏切换，并适配 9:16 竖屏手机、16:9 横屏手机、4:3 平板以及超长屏/扁横屏等极端比例；严禁要求玩家旋转设备。
- 官方声明：**单方向 Playable 支持已标记废弃（marked for deprecation）**，仅存量创意包继续兼容，新创意一律要求响应式双方向。

### 3.2 Unity 原生控件预留区与安全区（极易踩坑！）
- Unity 原生容器会在屏幕**顶部与底部区域**绘制倒计时、关闭/跳过按钮以及隐私/同意（privacy & consent）UI；具体展示控件与尺寸会随广告形态、地区、玩家同意状态及 SDK 版本变化（官方提示关闭按钮最早可在 **5 秒**后出现）。
- **核心布局规范（《Playable asset specifications》&《Playable ad best practices》）**：
  - **顶部与底部预留区**只可用于背景/壁纸等非交互视觉延伸，**禁止放置文字、HUD、分数、引导提示或下载按钮等交互元素**，严禁遮挡关闭按钮或任何容器原生 UI；
  - **所有重要交互内容与 CTA 必须放在屏幕中部的安全区（Safe Zone）内**，且以安全区比例锚定而非写死像素偏移；
  - **横屏模式下的顶部与底部预留区占比显著大于竖屏**（官方示意线框图 `layout-guide-playable-portrait.svg` 1080×1920 中上下预留带约各占 ~8%；`layout-guide-playable-landscape.svg` 1920×1080 中顶部约占 ~14%、底部约占 ~28%，但官方图注明 `WIREFRAME — ILLUSTRATIVE ONLY, SUBJECT TO CHANGE`，不作为固定像素合同，须叠加 `env(safe-area-inset-*)` 并在真机旋转实测）。
- **禁止的 UI 元素**：严禁自定义关闭按钮、虚假关闭按钮、虚假系统 UI 或欺骗性错误弹窗。

### 3.3 头部标签与附属文件
- 无需 `config.json`、附属缩略图或特定广告 `<meta>` 标签（仅需常规 `<meta charset="utf-8">` 与响应式 `viewport`）。
- **关于 `<script src="mraid.js"></script>`**：
  - **Unity Ads UA 直投单文件 HTML**：**不要添加 `<script src="mraid.js"></script>`**。Unity Ads WebView 会自动注入 MRAID 3.0 对象，省略该标签可避免违反“无相对路径外部引用”及在独立环境产生 404 控制台错误。
  - **Unity Exchange 程序化竞价（DSP）**：若经 DSP 走 Unity Exchange 交付竞价 HTML 片段，则相反——Unity Exchange 文档明确要求在调用任何 MRAID API 之前尽早包含 `<script src="mraid.js"></script>`。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 MRAID 3.0 协议细节（UA 规范 + Unity Exchange 参考对照）
Unity Ads 容器实现 **MRAID 3.0**（全屏广告模式，`mraid.getVersion()` 返回 `"3.0"`）：

1. **后台预加载与可见性闸门（审核高频驳回点）**：
   - 在 `Video & Playable end card` 中，官方明确指出 **Playable 尾卡可能与前贴视频同时启动**。若在 `window.onload` 直接开跑游戏逻辑或播放声音，会导致玩家看到尾卡时内容已跑完或背景音频串音。
   - **必须先检查 `mraid.getState() === "loading"` 等待 `ready` 事件**；就绪后再检查 `mraid.isViewable()` 并订阅可见性事件，只有确认可见（且 `state !== "hidden"`）才启动玩法；变为不可见（锁屏、切后台、关闭或隐私弹窗遮挡）时立即暂停玩法并停止音频，恢复可见后恢复。
2. **`viewableChange`（旧）与 `exposureChange`（MRAID 3.0）并存现实**：
   - Unity Exchange MRAID 参考页注明 `viewableChange` 与 `isViewable()` 在 MRAID 3.0 中已标为 deprecated（Unity 仍保持向后兼容），并支持 MRAID 3.0 标准的 `exposureChange(exposedPercentage, visibleRectangle, occlusionRectangles)`（`0.0`~`100.0`）；
   - 但 Unity Ads UA《Playable asset specifications》与《Playable ad best practices》官方示例代码和提交前检查清单**仍然以 `mraid.addEventListener("viewableChange", ...)` 与 `mraid.isViewable()` 为核心判定**。
   - **最佳工程实践**：同时监听 `viewableChange`、`exposureChange` 与 `stateChange`（状态只会出现 `"loading"` / `"default"` / `"hidden"`），三者联合计算可见态。
3. **音量、音频路径与 `<video>` 控件（极关键的审核要求！）**：
   - **iOS 物理静音开关（官方明文要求 & Top 5 驳回原因）**：打开 iOS 侧边物理静音键时广告必须完全静音，拨动开关须即时启停声音。Unity 官方明确要求**以 Web Audio API 作为主音频路径，仅将 `HTMLAudioElement` 作为降级回退**，因为 `HTMLAudioElement` 会无视 iOS 物理静音开关。
   - **锁屏/切后台停音与恢复**：必须在 `viewableChange` / `exposureChange` 回调中暂停并静音音频，解锁/恢复可见时恢复音频。
   - **硬件音量变化（MRAID 3.0 `audioVolumeChange`）**：支持 `audioVolumeChange(volumePercentage)`（`0.0`~`100.0`，建议同时防御 `null`），当 `<= 0` 或 `null` 时静音；配合 Web Audio API 手势解锁机制，在首次真实交互前保持静音。
   - **隐藏原生 `<video>` 控件**：若试玩内含 `<video>` 元素，官方要求必须注入以下 CSS：
     ```css
     video::-webkit-media-controls {
       display: none !important;
     }
     ```
4. **视口变化与 `sizeChange`**：
   - Unity MRAID 支持 `sizeChange(width, height)` 事件与 `getCurrentAppOrientation()`（返回 `{ orientation: "landscape" | "portrait", locked: boolean }`，方向锁定时不支持 `setOrientationProperties` 的 `forceOrientation`）。建议同时监听 `mraid` `sizeChange` 与 `window` `resize`。
5. **商店跳转（`mraid.open(url)`）与平台识别**：
   - 仅允许在**玩家已完成有效玩法交互且主动点击 CTA 按钮**时调用 `mraid.open(url)`。
   - 严禁无交互自动跳店、首点直跳（One-tap playable）或伪装游戏元素触发跳店（Deceptive redirects）。
   - **官方推荐 UA 检测逻辑**：由于新版 iPadOS 在 `User-Agent` 中上报 `Macintosh`，Unity 官方示例建议**检测 `/android/i.test(navigator.userAgent || navigator.vendor)` 命中则跳 Google Play，其余均默认跳 Apple App Store**。
6. **支持的与明确不支持的 MRAID 能力（来自 Unity 官方清单）**：
   - **支持事件**：`error`、`ready`、`sizeChange`、`stateChange`、`exposureChange`、`audioVolumeChange`、`viewableChange`（deprecated 但保留兼容）。
   - **支持方法**：`addEventListener`、`removeEventListener`、`open`、`close`（仅将 `default` 切至 `hidden`）、`unload`（渲染致命异常时通知宿主关闭广告）、`getState`、`getVersion`、`getCurrentAppOrientation`、`getCurrentPosition`、`getDefaultPosition`、`getMaxSize`、`getPlacementType`（文档写作 `getplacementtype`）、`getScreenSize`、`supports`、`isViewable`（deprecated 但保留兼容）。
   - **`MRAID_ENV` 对象**：挂载于 `window`，包含 `version`（`"3.0"`）、`sdk`（`"The Unity Ads SDK"`）、`sdkVersion`、`appId`、`limitAdTracking`、`coppa`（**明确不支持 `ifa`**）。
   - **明确不支持的方法/特性（禁止调用）**：`expand`、`resize`、`useCustomClose`（及任何自定义关闭按钮）、`createCalendarEvent` / `calendar`、`storePicture`、`sms`、`tel`、`getExpandProperties`、`setExpandProperties`、`getResizeProperties`、`setResizeProperties`、`getLocation`、`initVpaid`、`playVideo`。

### 4.2 引擎无关的标准 HTML/JS 最小接入代码范例
以下模板严格对齐 Unity Ads UA 官方规范，包含原生视频控件隐藏 CSS、MRAID 3.0 / 2.0 双事件可见性闸门、`sizeChange` 与 `audioVolumeChange` 监听、非 MRAID 桌面浏览器调试回退以及官方推荐的双端商店 UA 判定：

```html
<style>
  video::-webkit-media-controls {
    display: none !important;
  }
</style>
<script>
(function () {
  var STORE_URLS = {
    ios: "https://apps.apple.com/app/id0000000000",
    android: "https://play.google.com/store/apps/details?id=com.example.game"
  };

  var hostState = {
    isReady: false,
    isViewable: false,
    hasStartedOnce: false,
    userInteracted: false,
    hostMuted: false
  };

  // 与 Unity 官方文档一致：iPadOS 上报 Macintosh，因此检测 Android，其余均归为 iOS
  function resolveStoreUrl() {
    var ua = navigator.userAgent || navigator.vendor || "";
    return /android/i.test(ua) ? STORE_URLS.android : STORE_URLS.ios;
  }

  function applyRuntimeGate() {
    // 只有对玩家真正可见后，才首次启动玩法与倒计时（防止视频尾卡后台偷跑）
    if (hostState.isViewable && !hostState.hasStartedOnce) {
      hostState.hasStartedOnce = true;
      window.GameApp && window.GameApp.startExperience();
    }
    window.GameApp && window.GameApp.setPaused(!hostState.isViewable);

    // 音频主路径须使用 Web Audio API 以响应 iOS 物理静音键；不可见/锁屏/宿主静音时立即静音
    var canPlayAudio = hostState.isViewable && hostState.userInteracted && !hostState.hostMuted;
    window.GameApp && window.GameApp.setMuted(!canPlayAudio);
  }

  function notifyViewport(w, h) {
    var width = w || window.innerWidth || document.documentElement.clientWidth;
    var height = h || window.innerHeight || document.documentElement.clientHeight;
    var orientation = width >= height ? "landscape" : "portrait";
    window.GameApp && window.GameApp.onViewportChange(width, height, orientation);
  }

  function onMraidReady() {
    hostState.isReady = true;
    var mraid = window.mraid;

    function recomputeViewable(overrideViewable) {
      var st = typeof mraid.getState === "function" ? mraid.getState() : "default";
      if (st === "hidden") {
        hostState.isViewable = false;
      } else if (typeof overrideViewable === "boolean") {
        hostState.isViewable = overrideViewable;
      } else {
        hostState.isViewable = typeof mraid.isViewable === "function" ? !!mraid.isViewable() : true;
      }
      applyRuntimeGate();
    }

    // Unity UA 官方文档与提交清单仍要求监听 viewableChange
    mraid.addEventListener("viewableChange", function (viewable) {
      recomputeViewable(!!viewable);
    });

    // MRAID 3.0 标准事件 exposureChange
    mraid.addEventListener("exposureChange", function (exposedPercentage) {
      if (typeof exposedPercentage === "number") {
        recomputeViewable(exposedPercentage > 0);
      }
    });

    mraid.addEventListener("stateChange", function () {
      recomputeViewable();
    });

    // MRAID 3.0 宿主容器尺寸变化（含横竖屏切换）
    mraid.addEventListener("sizeChange", function (width, height) {
      notifyViewport(width, height);
    });

    // MRAID 3.0 设备音量监听（0.0 ~ 100.0；兼容可能为 null）
    mraid.addEventListener("audioVolumeChange", function (volumePercentage) {
      hostState.hostMuted = volumePercentage === null || volumePercentage <= 0;
      applyRuntimeGate();
    });

    recomputeViewable();
  }

  function boot() {
    window.addEventListener("resize", function () {
      notifyViewport();
    });
    notifyViewport();

    var onFirstGesture = function () {
      if (hostState.userInteracted) return;
      hostState.userInteracted = true;
      applyRuntimeGate();
    };
    window.addEventListener("pointerdown", onFirstGesture, { passive: true });
    window.addEventListener("touchstart", onFirstGesture, { passive: true });

    if (typeof window.mraid !== "undefined" && window.mraid) {
      if (typeof window.mraid.getState === "function" && window.mraid.getState() === "loading") {
        window.mraid.addEventListener("ready", onMraidReady);
      } else {
        onMraidReady();
      }
    } else {
      // 官方 Best Practices 推荐保留无 MRAID 回退，便于桌面浏览器开发调试
      hostState.isReady = true;
      hostState.isViewable = true;
      applyRuntimeGate();
    }
  }

  // 仅绑定至玩家完成玩法交互后的明确 CTA 下载按钮（严禁首点直跳或自动跳转）
  window.triggerUnityCta = function () {
    var url = resolveStoreUrl();
    if (typeof window.mraid !== "undefined" && window.mraid && typeof window.mraid.open === "function") {
      window.mraid.open(url);
    } else {
      window.open(url, "_blank");
    }
  };

  boot();
})();
</script>
```

---

## 5. 创意内容与交互投放准则

依据《Playable asset specifications》、《Playable ad best practices》与《Creative moderation checks》：

- **首帧即核心玩法，3~5 秒内建立认知**：
  - 首帧直接进入可操作状态，避免品牌片头、工作室 Logo 页与大段文字规则墙；因为 Unity 关闭按钮最早可在 **5 秒**后出现，玩家必须在 3~5 秒内明白核心玩法。
  - **引导手势（`tutorialHandPolicy: allowed`）**：官方推荐使用单一视觉提示（例如脉冲指示手势或高亮路径）引导首次操作，随后淡出，仅在玩家停顿时复现。
- **典型体验时长与双场景差异**：
  - 超休闲重复机制通常 **20~40 秒**，解谜/合成/中重度探索机制可超过 **2 分钟**（由循环节奏而非硬性倒计时决定）；
  - **Standalone Playable** 需承担完整吸睛与机制教学；**Playable End Card** 玩家已看过前贴视频，应跳过冗长铺垫，直接承接视频承诺的高潮瞬间并聚焦转化。
- **严禁自动跳店、首点直跳与欺骗性跳转（`autoRedirectPolicy: prohibited`）**：
  - 玩家第一次点击必须执行有效游戏动作（`One-tap playables` 为高频驳回原因）；
  - 严禁把正常玩法交互元件伪装成跳店触发器（`Deceptive redirects` 位列 Unity 审核第二大高频驳回原因）；
  - 严禁倒计时结束或通关时未经点击自动调用 `mraid.open`。
- **常驻 CTA 与结算页（End Screen）设计**：
  - 建议在**安全区内且不遮挡主玩法区域**保留适度克制的常驻下载按钮，并在结算页保留独立的动词开头 CTA（避免强闪烁/频闪效果，Apple 政策禁止 strobe effects）；
  - **勿复刻 Unity 系统终页**：玩家跳过或关闭 Playable 后，Unity 容器会自动展示包含应用图标、评分、名称与下载按钮的系统级最终 End Card（不可定制），因此试玩自带的结算页应设计为玩法奖励高潮，而非模仿商店卡片或伪造关闭/系统弹窗。
- **内容合规与性能**：
  - 禁止色情裸露、仇恨言论、武器、真实暴力、违禁药物、盗版及未授权的惊悚/成人向内容；博彩类仅限托管账户；
  - 试玩难度不可过高导致无法体验，全程流畅无明显掉帧、无模糊马赛克、无控制台报错。

---

## 6. 数据上报与事件埋点

- **官方公开事实**：
  - Unity Ads MRAID 3.0 容器**未公开面向第三方 HTML 的自定义玩法生命周期埋点 JS API**；广告开始、曝光与点击归因由 Unity 服务端统一处理，**禁止创意代码自行发送归因事件**。
  - 《Playable asset specifications》注明：Unity 可允许仅采集玩家交互数据的轻量 analytics 请求，前提是**绝对不得包含任何个人数据（如用户 ID 或设备标识符）**，且必须遵守所有适用法律与平台政策。
- **工程处理建议**：
  - 作品内部的 `ready`、`started`、`complete`、`retry`、`progress`、`endCardShown` 等事件仅保留在引擎内部观测/测试诊断中，不向 `window.mraid` 调用任何非标方法；除非已向 Unity 账户团队确认合规匿名统计域名与字段，否则生产交付包保持零外部网络请求。
- **避免混淆 Unity Playworks API**：切勿在普通单文件 HTML 中无保护调用 `Luna.Unity.LifeCycle.GameEnded()` 或 `Luna.Unity.Analytics.LogEvent(...)`，普通 Unity Ads 容器不会注入 `window.Luna`，直接调用将引发 `ReferenceError` 并触发审核的“无控制台报错”拦截。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 渠道包静态预检规则（供包体检测工具实现）

| 检查项 | 级别 | 判定逻辑与正则表达式 |
| --- | --- | --- |
| 文件容器、压缩与大小 | `error` / `warning` | 必须为单个已 minify 的 `.html` 文件（非 ZIP）；`>= 5,242,880 bytes` 报 `error`，`>= 5,000,000 bytes` 报 `warning`（确保同时满足十进制/二进制 `< 5 MB` 口径）；检测未压缩大段缩进/注释时提示 `warning` |
| MRAID 与跳转调用 | `error` | 源码必须匹配 `/\bmraid\b/` 与 `/mraid\.open\s*\(/` |
| 可见性等待检测 | `error` | 必须匹配 `/viewableChange\|exposureChange/`，防止遗漏后台预加载等待与锁屏暂停逻辑 |
| 禁止外链 `mraid.js`（UA 直投） | `error` | 拦截 `/<script[^>]+src\s*=\s*["'][^"']*mraid\.js["']/i`（注：仅适用于 Unity Ads UA 单文件直投；Unity Exchange DSP 程序化交付相反，需要该标签） |
| 禁用外部网络标签 | `error` | 拦截 `/<script[^>]+src\s*=\s*["']https?:\/\//i`、`/<link[^>]+href\s*=\s*["']https?:\/\//i`、`/<iframe[^>]+src\s*=\s*["']https?:\/\//i` |
| 禁用不支持的 MRAID 与强跳 | `error` | 拦截 `/mraid\.useCustomClose\s*\(/` 与 `/window\.location\s*=/` |
| 音频与原生 `<video>` 核验 | `warning` | 若含 `<video>` 元素则核验存在 `::-webkit-media-controls` 隐藏规则；若未检测到 `AudioContext`/`webkitAudioContext` 仅使用 `HTMLAudioElement` 时提示 iOS 物理静音键审核风险 |
| 禁用裸 `Luna.*` 调用 | `warning` | 检测到未做 `typeof Luna !== 'undefined'` 保护的 `/\bLuna\.Unity\b/` 时提示非 Playworks 环境报错风险 |

### 7.2 官方测试工具（Ad Testing for Unity Ads）验收步骤
Unity 官方建议按 **桌面浏览器 → 真机 Ad Testing App → 提交前终检清单** 三步验证：

1. **安装官方真机测试应用**：
   - iOS：[Ad Testing (App Store, id1463016906)](https://apps.apple.com/us/app/ad-testing/id1463016906)
   - Android：[Ad Testing for Unity Ads (Google Play, com.unity3d.auicreativetestapp)](https://play.google.com/store/apps/details?id=com.unity3d.auicreativetestapp)
2. **生成测试二维码（两种官方路径）**：
   - **Unity UA 后台（推荐）**：上传单文件 `.html` 创建 Creative Pack 后，直接点击 `Show QR code`；
   - **自有测试服务器托管（三大硬性条件）**：① URL 路径**必须以 `.html` 结尾**；② iOS 受 Apple 安全协议限制**必须使用 `https://`**（禁止 `http://`）；③ 服务器响应头必须配置 **`Access-Control-Allow-Origin: *`**；随后用任意二维码工具生成扫码链接。
3. **真机必测清单（对应 Unity 审核 Top 10 驳回项）**：
   - **预加载与加载速度**：中端机型加载至首次可交互 `< 2 秒`；测试 Video + Playable End Card 模式，确认前贴视频结束后试玩从初始第 0 秒开始，未在后台偷跑；
   - **横竖屏与安全区**：播放中反复旋转设备，核验横竖屏自动重排且 HUD/CTA 均位于中部安全区，未与顶部/底部 Unity 原生控件（关闭按钮、倒计时、隐私条）重叠；
   - **iOS 物理静音键与锁屏**：在 iOS 真机拨动侧边物理静音开关，确认声音即时静音/恢复；锁屏或切后台时音频立即停止，解锁返回时恢复；
   - **跳店与防误触**：确认首次点击执行游戏动作而非跳店，完成交互后点击 CTA 能正确拉起对应平台的 App Store / Google Play 页面，且无任何控制台报错。

### 7.3 工程踩坑总结
1. **`HTMLAudioElement` 无视 iOS 静音键是高频隐形雷区**：桌面浏览器与 Android 真机表现正常，但 iOS 审核员一拨物理静音开关即直接驳回；务必确保音频主路径走 Web Audio API。
2. **横屏模式上下预留区比竖屏大得多**：很多团队仅按竖屏角落预留 64px，结果横屏下底部常驻 CTA 被 Unity 底部隐私/控件条遮挡；务必把交互控件与 CTA 锚定在中部安全区。
3. **内联 Blob Web Worker 在部分 Android WebView 死锁**：单文件全内联场景下，若渲染引擎通过 `new Worker(blobUrl)` 解码 Base64 纹理，在部分 Android 系统 WebView 中可能永久挂起导致黑屏；生产构建应关闭图片 Worker。
4. **旧版 Android（Android 5+）Polyfill 兼容**：Unity 最低系统要求下探至 Android 5，且审核项明确检查 `Content doesn't contain polyfill issues for older Android versions`；构建产物若使用内层数据压缩，须自带纯 JS 解压逻辑而不可裸调 `DecompressionStream`。
5. **保留明文 `mraid.open`**：切勿让混淆器将 `mraid.open` 拆字加密，以免触发静态检测漏判或调用异常。

---

## 8. 待确认边界与官方参考资料

### 8.1 未公开 / 需向 AM 或投放后台确认项（`unknown`）
- **5 MB 上限的精确字节口径（`unknown`）**：官方文档仅表述为 `Less than 5 MB` / `up to 5 MB` / `5MB`，未写明服务端截断值是十进制 `5,000,000 bytes` 还是二进制 `5,242,880 bytes`；工程上控制在 `< 5,000,000 bytes` 可双口径零风险通过。
- **合规第三方 analytics 请求的域名/审核细则（`unknown`）**：官方文档注明不含用户/设备等个人数据的交互统计调用 `Unity can permit`，但未公开白名单域名或审核放行细则；未经 Unity 账户团队书面确认前，生产包默认零外部网络请求。
- **原生控件预留区的精确像素尺寸（`unknown`）**：官方文档与示意线框图明确标注控件随广告类型、地区、隐私同意状态变化且 `SUBJECT TO CHANGE`，不提供固定像素安全区，须以 Ad Testing 真机横竖屏实测为准。
- **非 ASCII 文件名支持边界（`unknown`）**：UA 公开文档未明确规定文件名字符集，API 仅校验后缀与 1~255 长度；默认统一输出纯 ASCII `index.html`。

### 8.2 官方参考资料
- [Unity Ads — Playable Asset Specifications](https://docs.unity.com/en-us/grow/acquire/creatives/playable/specifications)
- [Unity Ads — Playable Ad Best Practices](https://docs.unity.com/en-us/grow/acquire/creatives/playable/best-practices)
- [Unity Ads — Preview Creative Packs with the Ad Testing App](https://docs.unity.com/en-us/grow/acquire/creatives/creative-packs/test)
- [Unity Ads — Introduction to Creative Packs](https://docs.unity.com/en-us/grow/acquire/creatives/creative-packs/introduction)
- [Unity Ads — Playable End Cards](https://docs.unity.com/en-us/grow/acquire/creatives/end-cards/playable)
- [Unity Ads — Video Asset Specifications](https://docs.unity.com/en-us/grow/acquire/creatives/video/specifications)
- [Unity Ads — Creative Moderation Checks](https://docs.unity.com/en-us/grow/acquire/creatives/moderation/checks)
- [Unity Exchange — Playable and Interactive Ads (MRAID 3.0 Reference)](https://docs.unity.com/en-us/grow/programmatic/unity-exchange/playable-ads)
- [Unity Grow — Sunsetting ironSource Ads](https://docs.unity.com/en-us/grow/is-ads/ironsource-ads-sunset)
