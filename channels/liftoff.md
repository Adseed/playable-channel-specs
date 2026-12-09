---
channelId: "liftoff"
displayName: "Liftoff"
vendor: "Liftoff (Liftoff Accelerate DSP)"
status: "active"
protocolFamily: "mraid"
campaignContext:
  placementTypes: ["standalone-playable", "rewarded-video-iec", "interstitial-playable", "display-html5-banner"]
  companionAssets:
    leadInVideoRequired: "depends-on-placement"
    thumbnailSidecarRequired: false
    notes: "Liftoff Accelerate 支持独立全屏 HTML 插屏/试玩（320x480、480x320、768x1024、1024x768）、非全屏 HTML Banner/MREC（320x50、728x90、300x250），以及作为 VAST 视频互动尾卡（IEC）、Triple-Page（3P：可点视频 -> 试玩/互动尾卡 -> 静态尾卡）与 Vungle Exchange 独占的 Liftoff Exclusive Ads（LXA）组合投放。独立 HTML 试玩无需前贴视频；搭配 VAST 视频投放时，官方要求配套视频（.mp4/.mov，竖屏 1080x1920 9:16、横屏 1920x1080 16:9，上限 300 MB、最长 180 秒）并在 Ads Manager 为 VAST 指定静态兜底尾卡图，可选附加 HTML 互动尾卡。无需包内缩略图或 config.json 附属文件；Ads Manager 上传时需填写尺寸（手机/平板）、语言、应用/Campaign 及 AI 生成内容声明。"
  testingTools:
    - name: "Liftoff Interactive Ad Validator"
      url: "https://app.liftoff.io/creatives/validator"
      usage: "官方公开在线预检台（推荐使用 Google Chrome 并关闭广告拦截插件）。支持拖入创意文件夹（根目录含单个 HTML 或 index.html）或 .zip 压缩包，即时检查文件错误、按标准尺寸（320x480、480x320、768x1024、1024x768、320x50、728x90、300x250）可视化预览，并通过点击测试框架拦截 MRAID_OPEN / LIFTOFF_OPEN 事件（需触发 Click detected 才算验证通过）。页面在 div#liftoff-snippet 的 iframe 中渲染创意，可用 Chrome DevTools 排查 Console 与 Network 错误；验证通过后需将文件打包为 .zip 提交给 Liftoff。"
    - name: "Liftoff Accelerate Ads Manager Creative QA & Preview"
      url: "https://support.accelerate.liftoff.io/hc/en-us/articles/52129545832603-Managing-and-Uploading-Creatives-in-Ads-Manager"
      usage: "在 Ads Manager 的 Creative Manager 点击 + Add 上传 ZIP/HTML（支持本地拖拽、Dropbox、Google Drive），系统会自动执行内置 Creative QA 扫描；若未自动检测到 CTR 事件，需手动点击 CTA 或可点击区域完成点击确认，随后在 Step 2 Creative Preview 审批上线（内容审核通常在 24 小时内完成）。"
delivery:
  artifactFormat: "zip"
  zipLayout: "single-html"
  entryFile: "index.html"
  requiredFiles: ["index.html"]
  headMeta: []
  headHostScripts: []
  rootConfigJson: null
  requiredInputs: []
  accessModes:
    - id: "v2-zip-mraid"
      default: true
      experimental: false
      description: "标准 Liftoff Accelerate v2 / 2026 Help Center 交付模式：.zip 压缩包包含单个创意目录（内含 index.html 或唯一 HTML 入口及全部相对路径 ASCII 资源，亦可用单文件内联 index.html 打包进 ZIP 以规避多文件大小写与 Web Worker CORS 问题），使用 mraid.open（首选）或 window.open 跳转"
    - id: "single-html-direct"
      default: false
      experimental: false
      description: "2026 年 Interactive Ad Integration 文档亦说明支持直接上传单个自包含 HTML 文件（<= 5 MB，无需 ZIP）；但 Ads Manager 自助上传文档仍以 ZIP -> Interactive HTML 为标准交互创意文件类型，且 v2 规范与 Interactive Ad Validator 均要求提交前打包为 .zip，故跨入口通用默认交付仍应为 .zip"
    - id: "v1-legacy-liftoff-api"
      default: false
      experimental: false
      description: "历史兼容 Creative Integration API v1（v2 文档确认仍可接入）：ZIP 内单目录根部提供 <= 7.5 KB 的 HTML 片段 index.html（不得包含 html/head/body 标签），引入 https://cdn.liftoff.io/api/v1/adcreative/liftoff_api.js，调用 Liftoff.open() 与 Liftoff.getRootURL()/resolveAssetURL()，且在 v1 中禁止使用 window.onload 与 MRAID"
packageLimits:
  officialMaxBytes: 5242880
  recommendedTargetBytes: 1048576
  sizeAccountingBasis: "compressed-zip-bytes"
  maxFileCount: null
  maxInlineScriptBytes: null
  allowedZipExtensions: null
  externalNetworkAllowed: false
  allowedExternalUrls: []
runtimeContract:
  adseedAdapterId: "mraid"
  sdkDependencyMode: "host-provided"
  remoteSdkUrl: null
  expectedGlobals: ["mraid"]
  ctaMethod: "mraid.open(storeUrl) (preferred; window.open fallback; legacy v1: Liftoff.open())"
  storeUrlSource: "hybrid"
  lifecycleSignals:
    ready: null
    started: null
    complete: null
    retry: null
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "mraid ready / viewableChange (check isViewable/viewable immediately after ready) + exposureChange / stateChange + document visibilityState"
    audioVolume: "mraid audioVolumeChange (optional MRAID 3.0; audio prohibited before user interaction)"
    viewport: "window resize + mraid sizeChange / host container bounds (7 standard sizes)"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: "prohibited"
  customCloseButtonAllowed: false
  tutorialHandPolicy: "allowed"
validatorRules:
  requiredCodePatterns:
    - "\\bmraid\\b"
    - "mraid\\.open\\s*\\("
  forbiddenCodePatterns:
    - "<iframe\\b"
    - "<script[^>]+src\\s*=\\s*[\"']https?://"
    - "<link[^>]+href\\s*=\\s*[\"']https?://"
    - "window\\.location(?:\\.href)?\\s*=(?!=)"
    - "window\\.location\\.(?:assign|replace)\\s*\\("
    - "useCustomClose\\s*\\(\\s*true\\s*\\)"
    - "postMessage\\s*\\(\\s*['\"]complete['\"]"
  notes: "静态预检应校验：(1) 默认交付产物为 <= 5,242,880 bytes（5 MB）的 .zip（Ads Manager 明确限制 HTML/ZIP <= 5 MB；v2 规范建议不含视频的创意总资产 < 700 KB、最多 <= 1 MB，含视频 < 5 MB，超 1 MB 可报优化 Warning）；(2) ZIP 内所有目录与文件名仅限纯 ASCII 字符（严禁 UTF-8 非 ASCII 字符），且代码引用路径与真实文件名严格区分大小写，一律使用相对路径（禁止 / 开头绝对路径与 http(s):// 外部资源）；(3) 入口检测：根目录存在单个 .html 或（多 HTML 时）存在 index.html；(4) 默认 v2 模式明文包含 mraid 与 mraid.open(（注：官方亦允许 window.open 作为备选，历史 v1 包则改检 liftoff_api.js 与 Liftoff.open()）；(5) 严禁使用 <iframe>、严禁通过 window.location 赋值或 assign/replace 跳转（不误杀只读 window.location.href）、严禁调用 useCustomClose(true) 或自绘关闭按钮、严禁混入 Vungle 专属 postMessage('complete', '*')。"
reviewRedLines:
  - "混淆 Liftoff Accelerate DSP（本渠道 liftoff：ZIP/HTML + MRAID mraid.open）与 Liftoff Monetize / Vungle 直投网络（vungle 渠道：扁平 ZIP + parent.postMessage('download' | 'complete', '*')）导致点击归因或容器协议完全失效"
  - "ZIP 或 HTML 包体超过 5 MB（5,242,880 bytes）硬上限，或引用绝对路径（/...）与外部 HTTP/HTTPS CDN 资源"
  - "ZIP 内文件名包含 UTF-8 非 ASCII 字符（如中文、表情或特殊符号），或代码中的相对路径与实际文件名大小写不一致导致 CDN 404"
  - "创意内包含 <iframe> 标签、使用 window.location 跳转重定向，或在 MRAID 仍处于 loading 状态时过早调用 mraid.open()"
  - "在用户主动交互前自动触发外部跳转或自动播放音频，或自行绘制关闭按钮 / 调用 useCustomClose(true)，或把核心 UI 放置在四角系统遮挡区（顶部双角 50x50px、底部双角 40x25px）"
  - "缺少清晰品牌标识（App 名称或图标）或持续可见的 CTA，或包含虚假系统弹窗、虚假通知、虚假倒计时、闪烁诱导 CTA 等违反 Liftoff Creative Guidelines 的内容"
evidence:
  grade: "A"
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Liftoff Accelerate Help Center — Interactive Ad Integration"
      url: "https://support.accelerate.liftoff.io/hc/en-us/articles/52724569196699-Interactive-Ad-Integration"
    - title: "Liftoff Accelerate Help Center — Managing and Uploading Creatives in Ads Manager"
      url: "https://support.accelerate.liftoff.io/hc/en-us/articles/52129545832603-Managing-and-Uploading-Creatives-in-Ads-Manager"
    - title: "Liftoff Accelerate Help Center — Creative Guidelines"
      url: "https://support.accelerate.liftoff.io/hc/en-us/articles/52123097625499-Creative-Guidelines"
    - title: "Liftoff Accelerate Help Center — Ad Formats"
      url: "https://support.accelerate.liftoff.io/hc/en-us/articles/52723801637147-Ad-Formats"
    - title: "Liftoff Accelerate Help Center — Creative Features"
      url: "https://support.accelerate.liftoff.io/hc/en-us/articles/52724103308315-Creative-Features"
    - title: "Liftoff Accelerate — Creative Integration and API v2"
      url: "https://app.liftoff.io/public/docs/api/creative/v2/index.html"
    - title: "Liftoff — Creative Integration and API v1 (Legacy)"
      url: "https://app.liftoff.io/public/docs/api/creative/v1/index.html"
    - title: "Liftoff — Interactive Ad Validator"
      url: "https://app.liftoff.io/creatives/validator"
    - title: "Vungle Exchange — HTML and MRAID Creatives Submission Guidelines (OpenRTB Bidder Reference)"
      url: "https://support.vungle.com/hc/en-us/articles/8709966237723-HTML-and-MRAID-Creatives-Submission-Guidelines"
---

# Liftoff（Liftoff Accelerate DSP）渠道投放规范与工程实践（`liftoff`）

## 1. 渠道定位与投放版位

### 1.1 严防概念混淆：分清三条文档与产品边界

Liftoff 与 Vungle 合并后共用 Liftoff 主品牌，但工程上必须严格区分以下三套角色与技术体系：

| 对比维度 | `liftoff`（本文档）：Liftoff Accelerate 广告主创意接入 | `vungle`（参见 [vungle.md](./vungle.md)）：Liftoff Monetize / Direct | Vungle Exchange MRAID 2.0 指南（RTB Bidder 侧） |
| --- | --- | --- | --- |
| **面向角色** | 广告主 / 创意研发团队向 **Liftoff Accelerate DSP** 上传 HTML / Playable 创意（Ads Manager 或 AM 交付） | 广告主向 **Liftoff Monetize / Direct（原 Vungle 自有 SDK 网络）** 上传 Adaptive Creative（AC）试玩 | **DSP 竞价方（OpenRTB 2.5 Bidder）** 向 Vungle Exchange 在 Bid Response `adm` 返回 MRAID 2.0 广告代码 |
| **交付形态** | **`.zip` 压缩包（单创意文件夹，含 `index.html` 或唯一 HTML 入口）**；2026 文档亦提及部分入口可直接传单 HTML，但 Ads Manager 与 v2 规范以 `.zip` 为标准 | **`.zip` 压缩包**（根目录扁平无嵌套文件夹，主入口 `index.html`，旧模板 `ad.html`） | OpenRTB Bid Response 中的 `adm` 标记（完整 HTML / JS / HTML 片段）+ `seatbid.bid.ext.crtype: "MRAID 2.0"` + `attr: [13]` |
| **点击跳转协议** | **v2 / 2026 标准**：`mraid.open`（首选）或 `window.open`（禁止 `window.location`）；**历史 v1**：`Liftoff.open()` | `window.parent.postMessage('download', '*')` + `postMessage('complete', '*')` | `mraid.open`（首选）或 `window.open`（禁止 `window.location`） |
| **自动跳店规则** | **严禁**未经用户主动交互的跳转 | `'complete'` 在宿主 ASOI 机制下会自动触发跳店 | **严禁**未经用户交互的外部跳转 |
| **官方验证工具** | [Interactive Ad Validator](https://app.liftoff.io/creatives/validator) 与 Ads Manager 内置 Creative QA | Liftoff Creative Verifier 真机 App | Vungle Exchange OpenRTB 2.5 联调测试 |

> **关键结论**：`liftoff` 渠道的权威一手依据是 **Liftoff Accelerate 官方文档**（2026 年更新的 `support.accelerate.liftoff.io` 帮助中心与 `app.liftoff.io/public/docs/api/creative/v2/index.html`）；Vungle Exchange 的《HTML and MRAID Creatives Submission Guidelines》仅用于补充说明下游 Exchange 对 MRAID 2.0 竞价响应的约束（如忽略 `useCustomClose`、不支持 MRAID Video 与 `<iframe>`），**不能**替代 Liftoff Accelerate 广告主上传规范。

### 1.2 投放版位与后台配套素材（Companion Assets）

根据 Liftoff Accelerate 官方《Ad Formats》、《Creative Guidelines》、《Creative Features》与《Managing and Uploading Creatives in Ads Manager》：

- **支持的核心 HTML / Playable 形态**：
  1. **HTML Interstitial（独立全屏插屏 / 试玩，`standalone-playable` / `interstitial-playable`）**：适配 `320x480`、`480x320`、`768x1024`、`1024x768`，既可独立全屏展示，也可作为视频尾卡。
  2. **VAST 视频 + 互动尾卡（`rewarded-video-iec`）与 Triple-Page（3P）**：在 Ads Manager 上传 VAST 视频时，需先配静态兜底尾卡图，并可选绑定新上传或已有 HTML 互动尾卡；Triple-Page（3P）串联“可点击视频 → 试玩/互动尾卡 → 静态最终尾卡”。
  3. **Liftoff Exclusive Ads（LXA）**：Vungle Exchange 独占的高冲击力全屏模块化格式，可在单次广告流程中组合视频与试玩（如 Playable-to-Video）。
  4. **非全屏 HTML 广告（`display-html5-banner`）**：HTML Banner（`320x50`、`728x90`）与 HTML MREC（`300x250`），遵循同一套 Interactive Ad Integration 规范。
  5. **可选转化增强特性（Creative Features）**：平台按版位与设备支持度自动叠加 iOS StoreKit Overlay（SKO）、StoreKit Product View（SKPV）与 Android Google Inline Installer（GII）。
- **后台配套素材与元数据要求**：
  - **配套 VAST 视频（用于 Video + IEC / 3P / LXA 时）**：支持 `.mp4` / `.mov`，上限 **300 MB**，最长 **180 秒**；建议尺寸为竖屏 `1080×1920`（9:16）与横屏 `1920×1080`（16:9）。
  - **静态兜底图（VAST 尾卡 / 静图广告）**：支持 `.png` / `.jpg` / `.gif`（*Creative Guidelines* 标注静图上限 1 MB，*Interactive Ad Integration* 与 *Campaign Management API* 标注图片资产上限 10 MB；建议静图尾卡控制在 1 MB 内以兼容全入口），推荐竖屏 `1080×1920`、横屏 `1920×1080`。
  - **包内无附属配置文件**：HTML/ZIP 创意包内无需 `config.json` 或缩略图文件。上传至 Ads Manager 时需在右侧元数据面板选择尺寸（Phone / Tablet）、App、Campaign、语言、状态，并按合规要求勾选 **AI 生成内容声明（AI Label）**。

---

## 2. 交付包规格与大小口径

### 2.1 交付形态、ZIP 目录结构与入口文件判定

- **通用默认交付形态：`.zip` 压缩包（`artifactFormat: "zip"`）**
  - **Liftoff Accelerate Creative Integration v2** 明确规定：*"Liftoff must receive creatives as a zip file containing a single folder of all assets the creative needs to function properly... Liftoff will host these files on our content-delivery network (CDN)."* 且在测试章节要求：*"When the validation is successful, please make sure to zip the files used before sending them to Liftoff."*
  - **2026 年 Ads Manager 上传文档**（*Managing and Uploading Creatives in Ads Manager*）明确列出的支持文件类型为 `PNG, JPG, JPEG, GIF, MP4, MOV, ZIP`，系统按文件类型自动识别 **`ZIP → Interactive HTML`**。
  - **2026 年 Interactive Ad Integration 文档**进一步说明：Liftoff 可接受**单个 HTML 文件**或**包含单个文件夹的 `.zip` 压缩包**。为保证同时兼容 Ads Manager 自助上传、Interactive Ad Validator 以及 AM 人工集成全流程，**工程交付应默认输出标准 `.zip` 包**（仅当明确确认目标上传入口支持裸 `.html` 时才使用单文件直传）。
- **官方目录结构与入口判定规则**：
  - 压缩包包含单个创意文件夹（如 `your_creative/`），囊括全部 HTML、JS、CSS、图片、视频、音频与字体资源：
    ```text
    your_creative/
      index.html
      main.css
      main.js
      resources/
        images/
          image1.jpg
          image2.png
        scripts/
          utils.js
    ```
  - **入口 HTML 检测规则（v2 & 2026 文档一致）**：
    1. 若目录根部只有**唯一一个 `.html` 文件**，无论文件名是什么均会被识别为入口；
    2. 若目录根部存在**多个 `.html` 文件**，则主入口**必须命名为 `index.html`**。
    - 实操建议：始终将唯一入口命名为 **`index.html`**，并在导出单文件内联 HTML 时将其作为 `index.html` 打包进 `.zip`，既符合 ZIP 入口与单文件双重要求，又彻底避免多文件资源路径大小写失配与 Web Worker 跨域问题。

### 2.2 文件名、路径、视频编码、CORS 与渐进加载规范

- **文件名强约束（v2 `#filenames` & 2026 文档）**：
  - **仅限纯 ASCII 字符**：严禁使用 UTF-8 非 ASCII 字符（如中文、重音符、全角符号、Emoji），否则会导致资源加载或校验直接失败。
  - **严格区分大小写（Case-Sensitive）**：Liftoff CDN 托管服务器区分大小写，代码中引用的路径大小写必须与目录内真实文件名完全一致。
- **相对路径与零外部资源**：
  - 所有资源引用必须使用**相对路径**（如 `./images/logo.png`、`js/app.js`）。
  - **严禁使用 `/` 开头的根绝对路径**，**严禁使用 `http://` / `https://` 绝对 URL**（不得外链任何公共 CDN 库、Google Fonts 或远程媒体）。
- **MP4 视频编码要求（创意内嵌视频）**：
  - 若 HTML 创意包内包含视频文件，必须提供 **`.mp4` 格式**，且 **`moov` atom 必须位于文件头部（faststart）**（例如 FFmpeg 使用 `-movflags +faststart`），以支持移动端即时起播。
- **Web Worker 与 Liftoff CDN CORS 限制（2026 官方新增）**：
  - Liftoff CDN 出于跨站脚本安全考虑，**不会**为 `.js` 文件返回 `Access-Control-Allow-Origin` 响应头。若创意通过 `new Worker(scriptUrl)` 加载外置 JS 文件可能因 CORS 失败。
  - 官方推荐先用 `fetch(asset.url, { method: "HEAD" })` 检测 CORS，失败时回退为本地 `Blob` URL（`new Worker(URL.createObjectURL(new Blob([code], { type: "application/javascript" })))`）；注意 Blob 方式同样不支持导入第三方域名的外部脚本。若采用单文件内联 HTML 打包进 ZIP，则天然规避外置 JS 的 CORS 问题。
- **渐进加载建议（Progressive Loading，2026 官方新增）**：
  - 优先用最小引导包（官方建议 **10–20 KB**）立即渲染可见首屏，再按需后台加载主逻辑与次级资源（BGM、尾卡素材等），避免先阻塞下载约 3 MB 全量资产才渲染首帧导致弱网超时白屏。

### 2.3 大小上限与口径差异说明

Liftoff Accelerate 官方在不同文档中给出了“硬上传上限”与“推荐体量”两层口径，研发应同时关注：

| 指标 | 官方标准值 | 适用范围与出处 |
| --- | --- | --- |
| **硬上限（上传拦截线）** | **`≤ 5 MB`（`5,242,880 bytes`）** | 2026 *Managing and Uploading Creatives in Ads Manager*（`"5MB for HTML and ZIP files"`）与 *Interactive Ad Integration*（`"HTML: Up to 5MB"`） |
| **不含视频的推荐体量** | **`< 700 KB`（理想），最多 `≤ 1 MB`（`1,048,576 bytes`）** | *Creative Integration and API v2* `#asset-filesizes`（按创意内全部图片、脚本、字体、样式等总资产计） |
| **含视频创意的推荐体量** | **`< 5 MB`** | *Creative Integration and API v2* `#asset-filesizes`（按创意内含视频的全部资产总大小计） |
| **平台是否代为压缩** | **否** | v2 与 2026 文档均明确声明：Liftoff **不会**对创意资产做任何压缩或优化处理，体积控制完全由开发者负责 |

> **工程口径提醒**：Ads Manager 上传时按 `.zip`（或 `.html`）文件字节数卡死 **5 MB**；而创意解压托管到 CDN 后，终端设备实际拉取的是未压缩/传输态的创意全量资产，因此压包时既要保证 `.zip ≤ 5 MB`，也应尽量遵循 v2 的无视频 `< 700 KB ~ 1 MB` 轻量化目标以提升移动弱网首屏率。

---

## 3. 方向、视口与附属文件

### 3.1 官方支持的 7 个标准尺寸（Standard Sizes）

Liftoff Accelerate 按 Exchange 传入信息把每次曝光映射到最接近的**标准尺寸**（实际设备屏幕往往不等于标准尺寸，例如 `375×812 px` 手机会映射到 `320×480`）：

| 广告形态 | 标准尺寸（宽 × 高 px） | 说明 |
| --- | --- | --- |
| **手机全屏竖屏** | `320x480` | Full-screen phone portrait（Interstitial / Playable） |
| **手机全屏横屏** | `480x320` | Full-screen phone landscape（Interstitial / Playable） |
| **平板全屏竖屏** | `768x1024` | Full-screen tablet portrait（Interstitial / Playable） |
| **平板全屏横屏** | `1024x768` | Full-screen tablet landscape（Interstitial / Playable） |
| **手机横幅 Banner** | `320x50` | Phone banner |
| **平板横幅 Banner** | `728x90` | Tablet banner |
| **信息流中矩形 MREC** | `300x250` | Inline medium rectangle |

- **必须声明适配尺寸并响应式铺满**：向 Liftoff 交付或在 Ads Manager 配置时，必须明确声明该创意支持哪些标准尺寸（例如响应式双端全屏试玩应勾选全部 4 个全屏尺寸 `320x480`、`480x320`、`768x1024`、`1024x768`；若仅做手机竖屏则只报 `320x480`）。全屏创意必须随实际视口自适应缩放，严禁写死固定像素宽高。
- **命名巧技（Validator 自动识别）**：经核查官方 [Interactive Ad Validator](https://app.liftoff.io/creatives/validator) 前端代码，其上传器会用正则自动从文件夹/文件路径中匹配 `320x480` 等标准尺寸字符串预填预览尺寸；但最终投放尺寸仍以 Ads Manager 或向 AM 声明为准。

### 3.2 四角系统遮挡区、关闭按钮与字体

- **严禁自绘关闭按钮**：由 Liftoff 或流量主统一控制关闭按钮，创意不得包含任何关闭按钮或调用 `mraid.useCustomClose(true)`。
- **四角安全区留白（官方示意图实测尺寸）**：
  - **左上角 & 右上角**：各预留 **`50px × 50px`**（可能被关闭按钮遮挡）。
  - **左下角 & 右下角**：各预留 **`40px × 25px`**（v1 文档描述为 `< 42px × 25px`，可能被监管水印、隐私退出链接、年龄分级或广告来源标识遮挡；所有尺寸创意均可能出现水印）。
- **禁止 `<iframe>`**：v2、2026 帮助中心、v1 及 Vungle Exchange MRAID 指南**全部明确禁止**在创意内使用 `<iframe>` 元素，否则会导致渲染或投放失败。
- **平台默认字体**：Android 真机默认字体为 **`Roboto`**，iOS 真机默认字体为 **`Helvetica Neue`**。Liftoff 在真机渲染时会为 `document.body` 设置对应平台默认字体及回退栈；若需在桌面浏览器本地还原真机排版，须在创意中显式配置对应字体或打包自定义字体文件。
- **宿主自动提供 MRAID**：文档未要求在 `<head>` 中手写 `<script src="mraid.js">`，运行环境由宿主/Exchange 与 Liftoff 包装层提供；严禁将本地测试用 Mock `mraid.js` 打包进生产 ZIP 覆盖宿主全局 `window.mraid`。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 MRAID 加载时序、点击跳转协议与 v2 / v1 对照

#### 1) v2 / 2026 标准（当前推荐）vs Legacy v1 对照

| 维度 | v2 & 2026 标准（当前推荐） | Legacy v1（历史兼容，不建议新项目采用） |
| --- | --- | --- |
| **文档入口** | *Interactive Ad Integration*（2026）& *Creative Integration and API v2* | *Creative Integration and API v1* |
| **HTML 结构** | 完整 HTML 文档（`<!doctype html>`、`<html>/<head>/<body>`） | 仅允许 HTML **片段**（**≤ 7.5 KB / 7,500 字符**），禁止 `<html>`、`<head>`、`<body>` 标签 |
| **脚本引入** | 无需引入 Liftoff 远程 JS（MRAID 由宿主提供） | 必须在 `index.html` 顶部引入 `<script src="https://cdn.liftoff.io/api/v1/adcreative/liftoff_api.js"></script>` |
| **资产路径** | HTML / CSS / JS 均使用相对路径（ASCII、大小写一致） | HTML / CSS 用相对路径（且禁止 `./`）；JS 必须通过 `Liftoff.getRootURL()` 或 `Liftoff.resolveAssetURL(path)` 拼接 CDN 前缀 |
| **文件名限制** | 纯 ASCII、区分大小写 | 仅限小写 `[a-z0-9_.]`（不含大写字母） |
| **MRAID 与 `onload`** | **首选 MRAID**（等待 `ready` 与 `viewableChange`） | **明确禁止 MRAID** 与 `window.onload` |
| **点击跳转 API** | **`mraid.open(...)`（首选）** 或 **`window.open(...)`**；严禁 `window.location` | **`Liftoff.open()`**（无目标 URL 参数，由 Liftoff 注入追踪跳转地址） |

#### 2) v2 / 2026 MRAID 加载时序、可见性与点击跳转合同

1. **MRAID 就绪等待（Load Sequence）**：
   - 启动时先判断 `typeof window.mraid !== 'undefined'`：若 `mraid.getState() === 'loading'`，**必须**等待 `mraid.addEventListener('ready', onMRAIDReady)` 触发后再初始化 CTA 点击事件或调用任何 MRAID 方法；若已就绪则立即执行。
   - **严禁在 API 就绪前调用 `mraid.open()`**（2026 文档明确警告过早调用会导致点击无响应或归因丢失）。
2. **立即检查可见性 + 监听 `viewableChange`**：
   - 2026 *Interactive Ad Integration* 特别提醒：**部分外部 Exchange 在广告加载完成即处于可见状态时，不会再次触发 `viewableChange` 事件**，若死等回调会导致试玩永久卡死。
   - 因此在 `ready` 之后必须**立即检查当前可见状态**（同时兼容标准 MRAID 2.0/3.0 方法 `mraid.isViewable()` 与 2026 官方示例代码中的 `mraid.viewable` 属性）；若尚未可见再监听 `viewableChange`，并做好防重复启动与监听器清理，同时在无 `mraid` 的浏览器预览环境中优雅降级。
3. **点击跳转（CTA）与目标地址来源**：
   - **首选 `mraid.open(storeUrl)`，备选 `window.open(storeUrl, '_blank')`**；**严禁使用 `window.location` 进行跳转重定向**（注意：仅禁止写入/重定向，如 `window.location = ...`、`window.location.href = ...`、`window.location.assign/replace(...)`，并非禁止业务代码只读 `window.location.href` 解析参数）。
   - **URL 归属机制（`hybrid`）**：v2 文档与 Vungle Exchange 指南表述为向 `mraid.open` / `window.open` 传入目标商店 URL；而 2026 *Interactive Ad Integration* 代码示例注释写明 `// CTA - Liftoff intercepts this call and injects the destination URL`（`mraid.open()`），且官方 Interactive Ad Validator 通过 `liftoff-click-test-harness` 拦截 `MRAID_OPEN` / `LIFTOFF_OPEN` 事件。实战中在 `mraid.open(storeUrl)` 传入按平台识别的商店 URL（iOS App Store / Google Play）可同时满足 Liftoff 拦截替换与标准 MRAID Exchange 直接跳转（并在桌面回退 `window.open(storeUrl, '_blank')` 时也能打开正确页面）。
   - 仅允许在**明确的用户主动交互**（如点击 CTA 按钮）内调用跳转，严禁自动跳转。

### 4.2 引擎无关的标准 HTML/JS 最小接入模板（v2 / 2026 标准）

> 下方模板可作为 `index.html` 放入单目录 `.zip` 中提交至 [Interactive Ad Validator](https://app.liftoff.io/creatives/validator) 与 Liftoff Accelerate Ads Manager：

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, height=device-height, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Playable Ad - Liftoff Accelerate</title>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #0f172a;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      /* 对齐官方平台默认字体：Android Roboto / iOS Helvetica Neue */
      font-family: "Helvetica Neue", Roboto, Helvetica, Arial, sans-serif;
    }
    #app {
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      /* 四角留白：顶部双角 50x50px 关闭按钮区，底部双角 40x25px 水印安全区 */
      padding: 56px 16px 32px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: #f8fafc;
    }
    #brand {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 12px;
      opacity: 0.9;
    }
    #cta-button {
      margin-top: 24px;
      padding: 14px 36px;
      font-size: 18px;
      font-weight: 700;
      color: #ffffff;
      background: #10b981;
      border: none;
      border-radius: 999px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div id="app">
    <div id="brand">Example Game</div>
    <div id="game-stage">Tap to play!</div>
    <button id="cta-button" type="button">Install Now</button>
  </div>

  <script>
    (function () {
      var STORE_URLS = {
        ios: "https://apps.apple.com/app/id0000000000",
        android: "https://play.google.com/store/apps/details?id=com.example.game"
      };

      var hasStartedGameplay = false;
      var isAdVisible = false;
      var userInteracted = false;
      var hostVolumeMuted = false;
      var ctaBound = false;
      var mraidListenersBound = false;

      function resolveStoreUrl() {
        return /iPad|iPhone|iPod/i.test(navigator.userAgent)
          ? STORE_URLS.ios
          : STORE_URLS.android;
      }

      function syncAudioState() {
        var shouldPlayAudio = userInteracted && isAdVisible && !hostVolumeMuted;
        // 仅在 userInteracted === true 且广告可见、宿主未静音时恢复 WebAudio / BGM
        void shouldPlayAudio;
      }

      function setViewable(viewable) {
        isAdVisible = Boolean(viewable);
        if (isAdVisible && !hasStartedGameplay) {
          hasStartedGameplay = true;
          // 广告真实可见后再启动主循环与入场动效，避免后台预加载偷跑
        }
        syncAudioState();
      }

      function readMraidViewable(mraid) {
        if (typeof mraid.isViewable === "function") {
          return Boolean(mraid.isViewable());
        }
        if (typeof mraid.viewable === "boolean") {
          return mraid.viewable;
        }
        return true;
      }

      function handleResize() {
        var w = window.innerWidth;
        var h = window.innerHeight;
        if (window.mraid && typeof window.mraid.getMaxSize === "function") {
          var maxSize = window.mraid.getMaxSize();
          if (maxSize && maxSize.width > 0 && maxSize.height > 0) {
            w = maxSize.width;
            h = maxSize.height;
          }
        }
        document.getElementById("app").setAttribute("data-layout", w > h ? "landscape" : "portrait");
      }

      function openDestination(ev) {
        if (ev) ev.stopPropagation();
        userInteracted = true;
        syncAudioState();

        var url = resolveStoreUrl();
        // 首选 mraid.open（Liftoff 也会拦截该调用并注入追踪跳转地址）
        if (window.mraid && typeof window.mraid.open === "function") {
          window.mraid.open(url);
          return;
        }
        // 备选 window.open（严禁使用 window.location 跳转）
        var win = window.open(url, "_blank");
        if (win) win.opener = null;
      }

      function bindCtaOnce() {
        if (ctaBound) return;
        ctaBound = true;
        document.getElementById("cta-button").addEventListener("click", openDestination);
      }

      function onMraidReady(mraid) {
        bindCtaOnce();
        if (mraidListenersBound) return;
        mraidListenersBound = true;

        function onViewableChange(viewable) {
          setViewable(viewable);
        }

        mraid.addEventListener("viewableChange", onViewableChange);
        mraid.addEventListener("stateChange", function (state) {
          if (state === "hidden") setViewable(false);
        });
        // MRAID 3.0 可选事件兼容
        mraid.addEventListener("exposureChange", function (exposedPercentage) {
          if (typeof exposedPercentage === "number") {
            setViewable(exposedPercentage > 0);
          }
        });
        mraid.addEventListener("audioVolumeChange", function (volumePercentage) {
          hostVolumeMuted = volumePercentage === null || volumePercentage <= 0;
          syncAudioState();
        });
        mraid.addEventListener("sizeChange", handleResize);

        handleResize();
        // 立即检查可见性，避免部分 Exchange 首帧已可见时不触发 viewableChange 导致卡死
        setViewable(readMraidViewable(mraid));
      }

      function initRuntime() {
        window.addEventListener("resize", handleResize);
        document.addEventListener("visibilitychange", function () {
          if (document.visibilityState === "hidden") {
            setViewable(false);
          } else if (!window.mraid) {
            setViewable(true);
          }
        });

        document.getElementById("app").addEventListener("pointerdown", function () {
          if (!userInteracted) {
            userInteracted = true;
            syncAudioState();
          }
        });

        var mraid = window.mraid;
        if (mraid && typeof mraid.getState === "function") {
          if (mraid.getState() === "loading") {
            mraid.addEventListener("ready", function handleReady() {
              if (typeof mraid.removeEventListener === "function") {
                mraid.removeEventListener("ready", handleReady);
              }
              onMraidReady(mraid);
            });
          } else {
            onMraidReady(mraid);
          }
        } else {
          // 桌面浏览器本地预览 / 无 MRAID 环境的优雅降级
          bindCtaOnce();
          handleResize();
          setViewable(true);
        }
      }

      initRuntime();
    })();
  </script>
</body>
</html>
```

> **关于遗留 `window.Liftoff.open()` 的说明**：只有按 **Legacy v1 规范**开发（引入 `https://cdn.liftoff.io/api/v1/adcreative/liftoff_api.js`）或客户经理明确要求对接 Liftoff 内部模板包装层时，才需要调用 `window.Liftoff.open()`（在 2026 文档中写作先判断 `window.Liftoff && window.Liftoff.ready`）。面向全流量与外部 Exchange 的标准 v2 创意应以 `mraid.open` 为主。

---

## 5. 创意内容与交互投放准则

依据 Liftoff Accelerate 官方《Creative Guidelines》（2026-10-01 更新）与《Interactive Ad Integration》：

- **必须包含的要素**：
  - **清晰品牌识别**：展示准确代表推广产品的 App 名称或 App 图标。
  - **持续可见的 CTA**：明确、不被其他元素遮挡的行动号召按钮（如 `Install`、`Play Now`、`Learn More`）。
  - **高清晰度与准确文案**：画面清晰、方向正确、语法准确且匹配投放地区语言，排版整洁不遮挡按钮。
  - **遵循 IAB 标准**：同时符合 IAB New Ad Portfolio、Content Taxonomy 与 IAB Gaming Guidelines。
- **严禁包含的内容与行为**：
  - **首交互前自动播放音频**：仅允许在用户点击/触摸后触发声音；严禁页面加载即自动出声。
  - **无交互自动跳转或自动下载**：仅可在用户明确主动交互后执行 `mraid.open` / `window.open`。
  - **自定义关闭按钮**：严禁自绘关闭按钮或调用 `useCustomClose(true)`，并确保顶部双角 `50×50px` 与底部双角 `40×25px` 不放核心交互元素。
  - **欺骗或误导性元素**：严禁虚假系统弹窗、虚假通知、虚假倒计时、误导性产品呈现。
  - **过度干扰动效**：严禁频闪 CTA（strobing CTAs）或无关干扰特效。
  - **违规与恶意内容**：严禁色情/低俗（尤其是面向未成年人）、仇恨/暴力、违禁品（枪支、烟草、烟花、毒品、假冒品）以及恶意软件/间谍代码。
- **审核与 AI 声明**：Ads Manager 上传时若创意含 AI 生成内容，**必须勾选 AI Label 披露**；创意提交后可能进入内容审核（通常 24 小时内完成），多次违规将导致广告主上传权限受限。

---

## 6. 数据上报与事件埋点

- **v2 / 2026 标准无创意内关卡埋点 API**：Liftoff Accelerate v2 与 2026 *Interactive Ad Integration* 未定义创意侧自定义关卡/进度上报 JS API（不同于 Mintegral 的 `gameReady`/`gameEnd` 或 Vungle AC 的 `complete`）。广告主侧归因与点击追踪通过 Campaign 层追踪链接宏（[Tracking URL Macros](https://support.accelerate.liftoff.io/hc/en-us/articles/56052475887387-Tracking-URL-Macros-for-Liftoff-Accelerate-Campaigns)）与 MMP 回传完成。
- **严禁私自外发第三方网络请求**：官方文档要求创意内禁止绝对 HTTP/HTTPS URL 与外部资源加载，不得在创意内硬编码向外部统计域名发送 `fetch` / `XMLHttpRequest` / `Image` Beacon。
- **历史 v1 环境对象（仅参考）**：Legacy v1 的 `liftoff_api.js` 曾暴露只读 `Liftoff.env`（含 `trackingToken`、`creative`、`campaign`、`device` 等字段）与开发覆盖变量 `window.LIFTOFF_DEV_ENV`（提交前必须移除），v2 / 2026 标准已不再要求接入。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检规则（Validator Rules）

| 检查项 | 级别 | 判定标准 |
| --- | --- | --- |
| **ZIP 形态、入口与硬上限** | Error | 默认交付为 `.zip`（体积 `≤ 5,242,880` bytes / 5 MB），包内为单目录或根目录结构且存在唯一 HTML 或 `index.html` 入口；若创意不含视频且总资产 `> 1,048,576` bytes（1 MB），给出符合 v2 `< 700 KB ~ 1 MB` 建议的优化 Warning |
| **ASCII 文件名与大小写匹配** | Error | ZIP 内所有目录与文件名仅含纯 ASCII 字符（无 UTF-8 非 ASCII 字符），HTML/CSS/JS 中引用的相对路径与包内实际文件名大小写严格一致 |
| **MRAID 点击特征** | Error | 默认 v2 模式源码包含明文 `mraid` 与 `mraid.open(`（不混淆关键标识符；若检验 Legacy v1 包则改检 `liftoff_api.js` 与 `Liftoff.open()`） |
| **禁用标签与重定向 API** | Error | 严禁 `<iframe`；严禁通过 `window.location =`、`window.location.href =`、`window.location.assign(`、`window.location.replace(` 执行跳转（**不误拦截只读 `window.location.href`**）；严禁 `<script src="http(s)://...">` 与 `<link href="http(s)://...">`；严禁 `useCustomClose(true)` 与 Vungle 的 `postMessage('complete'` |
| **MP4 视频头部检查** | Warning / Error | 若 ZIP 内包含 `.mp4` 文件，检查 `moov` atom 位于 `mdat` 之前（faststart） |

### 7.2 官方预检工具使用要点（已验证线上行为）

1. **Interactive Ad Validator（`https://app.liftoff.io/creatives/validator`）**：
   - **环境要求**：仅针对 **Google Chrome** 优化（非 Chrome 会弹错误提示），且须关闭广告拦截插件（页面通过 `/static/ads.js` 检测 AdBlocker）。
   - **上传方式**：拖入未压缩的创意文件夹或单个 `.zip` 压缩包；前端在多文件拖拽时检查根部存在单个 HTML 或 `index.html`，点击 Next 后上传至 `/creatives/validator/api/third_party_upload`。
   - **点击校验机制**：预览阶段在 iframe（`div#liftoff-snippet`）内加载 `/dev/ad_html?...&include_click_validator=true`，点击测试器只认可来自 `liftoff-click-test-harness` 的 **`MRAID_OPEN`** 或 **`LIFTOFF_OPEN`** 消息；必须看到绿框 **`Click detected`** 才能点击 `Looks Good!` 通过验证。
   - **提交前务必压缩**：若上传的是本地目录，验证通过后必须把同批文件打成 `.zip` 再上传 Ads Manager 或发给 AM。
2. **Ads Manager 内置 Creative QA**：
   - 上传 ZIP 后自动扫描交互事件；若自动探测不到 CTR 事件，界面会提示人工点击 CTA 或图标完成确认，之后进入 Step 2 Creative Preview 审批。

### 7.3 工程踩坑总结

1. **历史误区纠正——Liftoff Accelerate 接受 `.zip` 而非“仅单 HTML 禁 ZIP”**：此前常因按通用 MRAID Exchange 习惯误以为 `liftoff` 只能传裸 `.html`；实际上 Liftoff Accelerate v2 文档、Interactive Ad Validator 和 2026 Ads Manager 自助上传均以 **`.zip`** 为核心交互交付格式（2026 文档同时开放单 HTML 选项，但 Ads Manager 类型映射仍写明 `ZIP → Interactive HTML`）。
2. **`viewableChange` 在部分 Exchange 不二次触发**：广告加载完成时若已处于屏幕可见态，某些 Exchange 不会补发 `viewableChange(true)`。务必在 `mraid` `ready` 后立即检查 `mraid.isViewable()` / `mraid.viewable` 并启动游戏。
3. **Web Worker 因 CDN 无 CORS 头报错**：若游戏引擎（如物理/寻路求解器）使用 `new Worker('worker.js')`，Liftoff CDN 不会给 JS 文件下发 `Access-Control-Allow-Origin` 头，必须改用 `Blob` URL 回退或直接将代码内联进 `index.html`。
4. **不要把 `window.location.href` 的只读查询误判为违规跳转**：官方禁止的是“用 `window.location` 打开目标跳转链接”，但常见游戏框架/工具库会读取 `window.location.href` 或 `window.location.search`；静态预检应仅拦截赋值及 `assign`/`replace` 调用。
5. **macOS 压缩包与中文文件名隐患**：macOS Finder 压缩可能夹带 `__MACOSX` 或非 ASCII 文件名；应使用命令行清理隐藏文件并保证全包路径纯 ASCII、大小写与代码完全一致。

### 7.4 提审前自检 Checklist

- [ ] 已确认投放平台为 **Liftoff Accelerate DSP**（`liftoff`，MRAID `mraid.open`），而非 Liftoff Monetize / Vungle 直投后台（`vungle`，`postMessage`）
- [ ] 已打包为 `.zip`（单目录或根目录含 `index.html`），文件大小 `≤ 5 MB`（不含视频建议压至 `< 700 KB ~ 1 MB`）
- [ ] 全包文件名均为纯 ASCII、无 UTF-8 字符，所有资源引用均为相对路径且大小写完全匹配，零外部 `http(s)://` 请求
- [ ] 页面不含任何 `<iframe>`，若含 `.mp4` 已启用 faststart（`moov` atom 在前），若含 Web Worker 已实现 `Blob` URL 兜底
- [ ] 正确等待 `mraid.getState() === 'loading'` 变为 `ready`，就绪后立即检测 `isViewable()` / `viewable` 并监听 `viewableChange`，无 MRAID 时优雅降级
- [ ] 仅在用户主动点击后调用 `mraid.open(url)`（备选 `window.open`），未使用 `window.location` 重定向，未残留 `postMessage('complete', '*')`
- [ ] 首交互前完全静音，未自绘关闭按钮，已预留顶部双角 `50×50px` 与底部双角 `40×25px` 系统安全区，并在 Chrome 打开 [Interactive Ad Validator](https://app.liftoff.io/creatives/validator) 测出 `Click detected`
- [ ] 创意具备清晰品牌标识与持续可见 CTA，无虚假通知/倒计时/闪烁特效，并在 Ads Manager 正确声明适配尺寸与 AI 生成标签（如适用）

---

## 8. 待确认边界与官方参考资料

### 8.1 仍需向 AM / 实际投放账号确认的边界

1. **Ads Manager 自助上传单文件 `.html` 的实际可用性**：2026 *Interactive Ad Integration* 写明支持直接上传单个 HTML 文件（无需 ZIP），而 2026 *Managing and Uploading Creatives in Ads Manager* 的支持格式列表仅列到 `ZIP`（并将 `ZIP` 映射为 `Interactive HTML`）。实际自助后台是否放开裸 `.html` 上传需以当前广告主账号 UI 为准，**默认交付 `.zip` 最稳妥**。
2. **ZIP 扁平根目录 vs 单层包裹文件夹在各上传入口的兼容性**：v2 与 2026 文档图示为单层文件夹（`your_creative/index.html`），Interactive Ad Validator 前端代码在拖入文件夹时会自动剥离顶层单目录并检查 `/index.html`，而 `.zip` 由服务端 `/creatives/validator/api/third_party_upload` 解包校验。若首次向新账号交付，建议在 Validator 实测目标 ZIP 结构确认一次。
3. **Campaign Management API 对 HTML/Playable 资产的支持状态**：截至 2026-12-09 检查 `cm-api.liftoff.io/spec.js`，`/assets` 上传接口目前仅列出图片（JPEG/PNG/WebP/GIF）与视频（MP4/MOV/WebM），HTML/Playable 创意上传仍需通过 Ads Manager UI 或 AM 处理。
4. **特定下游 Exchange 的更低体积门槛或 LXA / 3P 组合配置**：若 Campaign 重点投放 Vungle Exchange 独占 LXA、Triple-Page（3P）或特定有更低体量限制的子 Exchange，建议交付前向 AM 确认目标体积档位与是否需同步提供 16:9 / 9:16 配套视频及静态兜底图。

### 8.2 官方参考资料（均已直接拉取核验）

- [Liftoff Accelerate Help Center — Interactive Ad Integration](https://support.accelerate.liftoff.io/hc/en-us/articles/52724569196699-Interactive-Ad-Integration)（2026-10-01 更新，`docs.liftoff.io` 官方跳转目标）
- [Liftoff Accelerate Help Center — Managing and Uploading Creatives in Ads Manager](https://support.accelerate.liftoff.io/hc/en-us/articles/52129545832603-Managing-and-Uploading-Creatives-in-Ads-Manager)（2026-10-01 更新）
- [Liftoff Accelerate Help Center — Creative Guidelines](https://support.accelerate.liftoff.io/hc/en-us/articles/52123097625499-Creative-Guidelines)（2026-10-01 更新）
- [Liftoff Accelerate Help Center — Ad Formats](https://support.accelerate.liftoff.io/hc/en-us/articles/52723801637147-Ad-Formats)（2026-10-01 更新）
- [Liftoff Accelerate Help Center — Creative Features](https://support.accelerate.liftoff.io/hc/en-us/articles/52724103308315-Creative-Features)（2026-07-31 更新）
- [Liftoff Accelerate — Creative Integration and API v2](https://app.liftoff.io/public/docs/api/creative/v2/index.html)（官方公开 v2 技术文档，与 `https://cdn.liftoff.io/api/v2/adcreative/docs/index.html` 一致）
- [Liftoff — Creative Integration and API v1 (Legacy)](https://app.liftoff.io/public/docs/api/creative/v1/index.html)（历史 v1 规范，配套脚本 `https://cdn.liftoff.io/api/v1/adcreative/liftoff_api.js` 仍在线）
- [Liftoff — Interactive Ad Validator](https://app.liftoff.io/creatives/validator)（官方在线验证工具）
- [Vungle Exchange — HTML and MRAID Creatives Submission Guidelines](https://support.vungle.com/hc/en-us/articles/8709966237723-HTML-and-MRAID-Creatives-Submission-Guidelines)（2026-04-08 更新，面向 OpenRTB 2.5 DSP Bidder 的下游 Exchange MRAID 2.0 规范参考）
