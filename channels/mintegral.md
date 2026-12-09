---
channelId: mintegral
displayName: "Mintegral"
vendor: "Mintegral (Mobvista / Mindworks / Playturbo)"
status: active
protocolFamily: mintegral
campaignContext:
  placementTypes:
    - rewarded-video-iec
    - interstitial-playable
    - standalone-playable
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "在 Mintegral AppGrowth 投放后台（User Acquisition -> Manage Creative -> Playable Ads 或 Edit Offer -> Upload Creatives；亦支持 OpenAPI POST https://ss-storage-api.mintegral.com/api/open/v1/playable/upload）中，创意按 Creative Set（ad_output 枚举）组合投放：ad_output=212（Video&Playable，覆盖 Rewarded Video / Interstitial Video / Display Interstitial）需配套视频（MP4，推荐 9:16 720x1280/1080x1920 与 16:9 1280x720/1920x1080，公开 API 附录标明单视频 <= 50 MB；如自助网页后台允许更大体积以登录页提示为准）、必传主图 1200x627 px（<= 5 MB，jpg/png/JPEG/gif）及必传应用图标 512x512 px（<= 5 MB，jpg/png/JPEG/gif）；ad_output=311（Playable，Display Interstitial 独立试玩）无需前贴视频，但仍需配套 1200x627 主图与 512x512 图标。Playable ZIP 包本身无需内附缩略图或 config.json；目标商店链接在后台 Offer/Campaign 层统一配置。"
  testingTools:
    - name: "Mindworks / Playturbo Playable Testing Tool (Web)"
      url: "https://www.playturbo.com/review"
      usage: "Mintegral 官方试玩指南（adv-new.mintegral.com/doc/en/creatives/playable.html -> mindworks-creative.com/review/doc -> playturbo.com/review/doc）指定的官方在线审核检测台，同时也是 Mintegral AppGrowth 自助后台内置检测组件（testing_mod=ss/portal）。上传框强制 accept=\".zip\" 且严格校验文件大小 < 5 MB（size/1024/1024 < 5），依次执行静态检查（html_label、file、base64、outer_chain）与桌面浏览器模拟真玩检查（game_ready、game_start、game_end、install、game_close、条件项 game_retry 与 code 代码异常含禁止重写 console 检测）。"
    - name: "Mindworks Test Tool App (iOS & Android SDK Environment Test)"
      url: "https://www.playturbo.com/review/doc"
      usage: "在 Web 检测台全部绿灯通过后，可点击页面内的“SDK 环境测试 / SDK environment test”按钮生成专属预览二维码与链接，使用 Mindworks 官方测试 App（Android APK / iOS 测试包）扫码在真实 Mintegral SDK 容器中验收渲染、音效与跳转表现。"
delivery:
  artifactFormat: zip
  zipLayout: single-html
  entryFile: "<name>/<name>.html"
  requiredFiles:
    - "<name>/<name>.html"
  headMeta: []
  headHostScripts: []
  rootConfigJson: null
  requiredInputs: []
  accessModes: []
packageLimits:
  officialMaxBytes: 5242880
  recommendedTargetBytes: 5000000
  sizeAccountingBasis: compressed-zip-bytes
  maxFileCount: null
  maxInlineScriptBytes: null
  allowedZipExtensions: null
  externalNetworkAllowed: false
  allowedExternalUrls: []
runtimeContract:
  adseedAdapterId: mintegral
  sdkDependencyMode: host-provided
  remoteSdkUrl: null
  expectedGlobals:
    - "gameReady"
    - "gameEnd"
    - "gameRetry"
    - "install"
  ctaMethod: "window.install()"
  storeUrlSource: platform-backend
  lifecycleSignals:
    ready: "window.gameReady()"
    started: null
    complete: "window.gameEnd()"
    retry: "window.gameRetry()"
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "window.gameStart() / window.gameClose()"
    audioVolume: null
    viewport: "window resize + free rotation (portrait & landscape)"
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
    - "charset\\s*=\\s*[\"']?[uU][tT][fF]-8[\"']?"
    - "\\bgameReady\\b"
    - "\\bgameStart\\b"
    - "\\bgameEnd\\b"
    - "\\bgameClose\\b"
    - "\\binstall\\s*(?:\\?\\.)?\\("
  forbiddenCodePatterns:
    - "<script[^>]+src\\s*=\\s*[\"'][^\"']*mraid\\.js[\"']"
    - "<script[^>]+src\\s*=\\s*[\"']https?://"
    - "<link[^>]+href\\s*=\\s*[\"']https?://"
    - "[^a-zA-Z0-9_.]mraid\\.open\\s*\\("
    - "window\\.location(?:\\.href)?\\s*=(?!=)"
    - "\\bconsole(?:\\.[a-zA-Z_$][\\w$]*)?\\s*=(?!=)"
  notes: "静态预检器应核验：① 物理产物为 .zip，压缩后总大小严格 < 5 MB（官方前端上传器代码校验 e.size / 1024 / 1024 < 5，即 < 5,242,880 bytes；建议目标 <= 5,000,000 bytes）；② 三同名 + 字符集规则：ZIP 包名 <name>.zip、解压后顶层目录 <name>/、主入口 <name>/<name>.html 三者严格一致，且压缩包内所有目录名与文件名（扩展名前）仅允许英文字母、数字与下划线 [A-Za-z0-9_]（严禁空格、连字符 -、中文、括号及 __MACOSX/.DS_Store），主 HTML 须支持本地直接打开；③ 资源内联规则（第 12 条）：除 .js 与 .html（及可选 <name>/action.json）外，所有图片/音频/字体等媒体资源须处理为 Base64，并清理无用/冗余引擎调试库；④ HTML 结构（第 1 条）：必须含 html/head/body 标签与 utf-8 charset，并推荐声明 viewport meta；⑤ 生命周期与跳转：具备 gameReady、gameEnd、install 调用及全局 gameStart、gameClose 声明（注意：仅当画面存在重玩功能时才包含 gameRetry，无重玩按钮时不得写入无触发点的 gameRetry 代码）；⑥ 严禁引入 mraid.js、外部在线脚本/样式/动态请求、自行跳转（window.location / window.open / mraid.open）以及重写或覆盖全局 console 方法（第 15 条）；自动/延迟跳转（第 16 条）须在业务层禁止（官方静态工具暂不检测但平台运行时会拦截）。"
reviewRedLines:
  - "未以 .zip 交付、压缩包体积达到或超过 5 MB（实测上传器校验 size / 1024 / 1024 < 5），或违反“ZIP 文件名 / 顶层素材文件夹名 / 主 HTML 名三者严格一致且全部文件名仅允许 [A-Za-z0-9_]”规则，或压缩包内 HTML 无法在本地直接打开"
  - "除 .js 与 .html（及可选 action.json）外仍以独立裸文件存放图片/音视频等资源（未处理为 Base64），或残留无用/冗余的引擎调试工具与开发插件，或存在任何外部在线请求/动态拉取资源"
  - "HTML 缺少标准 html/head/body 结构或未声明 utf-8 编码"
  - "未设置贯穿全流程的常驻 CTA 下载按钮，或点击下载未调用 window.install()，或创意自行跳转应用商店/网页（如 window.location、window.open、mraid.open），或存在无用户操作的自动跳转/延迟跳转（Mintegral 平台会直接拦截）"
  - "未在全局公开 gameStart 与 gameClose 方法，或资源加载完成后未调用 window.gameReady()，或胜负结算画面未调用 window.gameEnd()（或终局下载按钮缺少视觉引导提示），或在提供重玩功能时未调用 window.gameRetry()，或收到 gameClose() 后未立即停止背景音乐与音效"
  - "重写或覆盖全局 console 方法（官方第 15 条明令禁止，会破坏跳转、gameClose 等核心功能并在检测台直接报 Error: Do not override console methods）"
  - "自行添加关闭按钮或自定义 Loading 界面（官方第 8、9 条明令禁止），或包含虚假关闭/跳过/诱导点击控件，或仅支持移动端 touch 未兼容 PC 浏览器鼠标点击与拖拽导致检测台无法走完全流程，或未适配横竖屏自由旋转"
evidence:
  grade: A
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Mintegral Advertiser Docs — Playable Guide (EN)"
      url: "https://adv-new.mintegral.com/doc/en/creatives/playable.html"
    - title: "Mintegral Advertiser Docs — 试玩素材指南 (CN)"
      url: "https://adv-new.mintegral.com/doc/cn/creatives/playable.html"
    - title: "Mindworks / Playturbo — Official Playable Testing Guideline (EN/CN)"
      url: "https://www.playturbo.com/review/doc"
    - title: "Mindworks / Playturbo — Official Playable Testing Tool"
      url: "https://www.playturbo.com/review"
    - title: "Mintegral Advertiser API Docs — Upload Creatives & Playable"
      url: "https://adv-new.mintegral.com/doc/en/guide/creative/uploadCreative.html"
    - title: "Mintegral Advertiser API Docs — Creative Dimensions & Size Limits"
      url: "https://adv-new.mintegral.com/doc/en/guide/appendix/creative.html"
    - title: "Mintegral Advertiser API Docs — Creative Set ad_output Enum"
      url: "https://adv-new.mintegral.com/doc/en/guide/appendix/enum.html"
    - title: "Mintegral Advertising Creative Policy Outside Mainland China (PDF)"
      url: "https://adv.mintegral.com/doc/files/en/Policies_on_Creatives_Published_outside_Mainland_China_Mintegral.pdf"
---

# Mintegral 渠道投放规范与工程实践（`mintegral`）

## 1. 渠道定位与投放版位

### 1.1 渠道生态定位
- **官方公开事实**：Mintegral（汇量科技 Mobvista 旗下全球程序化广告与变现平台）的官方试玩创意技术规范与检测工具由旗下创意平台 **Mindworks / Playturbo** 统一维护（Mintegral 广告主文档 `adv-new.mintegral.com/doc/en/creatives/playable.html` 与中文页 `cn/creatives/playable.html` 均直接指向 `mindworks-creative.com/review/doc`，该地址 302 跳转至现行规范主页 `https://www.playturbo.com/review/doc`；大陆版跳转至 `https://www.playturbo.cn/review/doc`）。
- **协议体系**：**Mintegral 完全不使用 MRAID 协议**，而是采用自研双向全局函数协议（主动调用 `window.gameReady()`、`window.gameEnd()`、`window.gameRetry()`、`window.install()`；宿主反向调用全局 `gameStart()`、`gameClose()`），并将 **Mindworks / Playturbo 检测台全部检测项绿灯通过**作为创意进入投放的硬性门槛。
- **审核时效（官方说明）**：Mintegral Help Center 说明动态交互素材（Playable / IEC）需经技术人工测试，审核通常需 **1–2 个工作日**；Mindworks 规范文档（`review/doc` 末尾说明）标注 Playable 适配 / QA 流程通常需 **3–5 个工作日**，如有疑问联系 Mintegral AM。

### 1.2 投放版位与后台 Creative Sets 配套素材
在 Mintegral AppGrowth 投放后台（`User Acquisition -> Manage Creative -> Playable Ads` 或 `Edit Offer -> Upload Creatives`）及开放平台 API（`POST https://ss-storage-api.mintegral.com/api/open/v1/playable/upload`）中，Playable 创意按 **Creative Set（`ad_output` 枚举）** 绑定投放：

1. **主流版位形态（来自 `appendix/enum.html`）**：
   - **`ad_output: 212`（`Video&Playable`）**：覆盖 **Rewarded Video（激励视频）**、**Interstitial Video（插屏视频）** 与 **Display Interstitial**，即“前贴视频 + Playable 互动尾卡（IEC）”组合，是 Mintegral 的主力消耗版位；
   - **`ad_output: 311`（`Playable`）**：覆盖 **Display Interstitial**，可作为独立全屏试玩创意展示（无需前贴视频）。
2. **后台配套素材规格（来自 `appendix/creative.html` 与 `appendix/enum.html`）**：
   - **App Icon（必传）**：`512 × 512 px`，支持 `jpg` / `png` / `JPEG` / `gif`，上限 **5 MB**；
   - **主图 / 备用静态图（必传）**：`1200 × 627 px`，支持 `jpg` / `png` / `JPEG` / `gif`，上限 **5 MB**；
   - **前贴视频（`ad_output: 212` 搭配视频组合时上传）**：`mp4` 格式，推荐配齐竖屏 9:16（`720×1280` / `1080×1920`）与横屏 16:9（`1280×720` / `1920×1080`）（亦支持 `768×1024` / `1024×768`）；公开 API 附录（`appendix/creative.html`）标明单视频上限 **50 MB**（自助网页后台如针对特定账户放宽上限，以登录后台上传页提示为准）；
   - **目标商店链接与追踪**：统一在 Mintegral 后台 Offer / Campaign 层配置，运行时通过 `window.install()` 自动接管跳店，严禁在 Playable 内硬编码跳转商店链接。

---

## 2. 交付包规格与大小口径

### 2.1 官方唯一明确的物理交付形态：三同名嵌套 `.zip`（`< 5 MB`）
根据 Mindworks / Playturbo 官方规范第 12–14 条（`https://www.playturbo.com/review/doc` 及可下载的官方中英文 PDF）以及线上官方检测上传器（`https://www.playturbo.com/review`，该组件同时以 `testing_mod=ss` / `portal` 方式直接嵌入 Mintegral AppGrowth 自助后台）：

1. **必须交付 `.zip` 压缩包（官方上传器拒绝裸 `.html`）**：
   - 官方上传组件显式设置 `accept=".zip"`，上传非 `.zip` 文件会直接报错 **`Upload failed: please upload a zipped file`（请上传zip格式文件）**；
   - 压缩包体积**必须严格小于 5 MB**（上传器前端校验源码为 `e.size / 1024 / 1024 < 5`，即严格 `< 5,242,880 bytes`；工程上建议控制在 `<= 5,000,000 bytes` 预留安全余量）。
2. **铁律——“ZIP 文件名 / 顶层目录名 / 主 HTML 名”三者严格一致 + 严格字符集**：
   - 官方命名示意图（`en-exp.708e243.png`）明确规定：**HTML 文件必须放在一层文件夹内，再将该文件夹压缩为 ZIP**，且三者名称必须完全一致：
     ```text
     my_game_v1.zip
     └── my_game_v1/
         ├── my_game_v1.html      # 主入口（与 ZIP、顶层文件夹严格同名！）
         ├── main.min.js          # 可选：分离的 JS 脚本（亦可全部内联进 HTML）
         └── action.json          # 可选：仅启用 HttpAPI.sendPoint 埋点时放置
     ```
   - **全部文件名与目录名字符集**：**只允许英文字母、数字和下划线 `[A-Za-z0-9_]`**（扩展名前），严禁空格、连字符 `-`、中文、括号或特殊符号（Mintegral OpenAPI `uploadCreative.html` 同样要求 `creative_name` 仅含字母、数字或下划线）；打包时须排除 `__MACOSX/`、`.DS_Store` 等隐藏文件。
   - 一旦运营下载后顺手改名为 `my-game (1).zip`，上传会立即触发官方报错：**`Upload Failed: The names of html, folder and the zip file need to be the same.`**。
3. **资源 Base64 内联与本地可运行（第 12、13、14 条）**：
   - **除 `.js` 和 `.html` 外的文件都需要处理成 Base64**（官方示例截图 `base64.50e10a6.png` 展示将图片、音频、JSON 全部编码为 Base64 内嵌于 JS/HTML 中）。最佳实践是将全部脚本、样式与 Base64 媒体资源打包为单个自包含的 `<name>.html`，再按 `<name>/<name>.html` 封入 `<name>.zip`——既完全满足“除 JS/HTML 外皆为 Base64”，又确保主 HTML 在本地双击即可离线运行，杜绝多文件相对路径或多余静态资源踩坑；
   - **严禁任何外部在线请求或动态资源拉取**（无 CDN `<script>`/`<link>`、无远程图片/音频/API 请求、无 `mraid.js`）；
   - **导出前必须清理所有无用或冗余的库与引用资源**（如游戏引擎默认携带的调试工具、开发插件、未使用的外部引用），避免触发加载异常或检测失败。

### 2.2 HTML 文档结构硬性要求（第 1 条，`html_label` 静态必检）
官方检测台会静态扫描主入口 HTML 的基础结构，**必须包含标准 `html`、`head`、`body` 标签，且编码必须为 `utf-8`**：
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,user-scalable=no,initial-scale=1.0, minimum-scale=1.0,maximum-scale=1.0"/>
</head>
<body>
  <!-- Playable content -->
</body>
</html>
```

---

## 3. 方向、视口与附属文件

- **横竖屏双适配与自由旋转（第 10 条）**：
  - 同一份试玩必须自行适配**竖屏（Portrait）与横屏（Landscape）**，并支持在投放与测试过程中**自由旋转**（监听 `window.resize` / 视口变化实时重排，覆盖 iPhone SE/8、全面屏 iPhone X+ 与 iPad 比例，无需 `config.json` 或方向 `<meta>`）。
- **必须兼容 PC 浏览器鼠标点击与拖拽（第 2、3 条高频拒审点）**：
  - 官方文档在第 2、3 条连续两次重点警告：Mindworks / Playturbo 在线检测工具运行在 PC 网页浏览器模拟环境中！如果代码只监听移动端 `touchstart` / `touchmove` / `touchend` 而未兼容鼠标点击/拖动，审核流程将无法完成。**务必统一使用 Pointer Events（`pointerdown` / `pointermove` / `pointerup`）或同时兼容 Mouse + Touch 事件**。
- **严禁自绘关闭按钮与 Loading 界面（第 8、9 条）**：
  - **第 8 条（关闭按钮）**：“我们会处理关闭按钮，请不要自行添加。”（`We will handle the close button of the playable, and please do not add it yourself.`）同时顶部左右角建议各预留至少 `64×64 CSS px` 安全区，避免被宿主原生关闭/静音/倒计时浮层遮挡。
  - **第 9 条（Loading 界面）**：“我们添加 LOADING 界面，请不要自行添加。”（`We will add a LOADING page, please do not add it yourself.`）Mintegral 容器在拉起 WebView 时由原生层统一展示加载界面，直到创意调用 `window.gameReady()` 后才揭开；切勿自造耗时开屏 Loading 遮罩。
- **附属文件边界**：
  - 默认投放包无需 `config.json`、无需内置缩略图；
  - 仅在启用可选 5 点自定义埋点（`HttpAPI.sendPoint`）时，才在 `<name>/` 目录下放置 `action.json`（与 `<name>.html` 同级，详见第 6.2 节）。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 双向全局函数契约（6 大接口，第 2–7 条）
Mintegral 协议分为 **Outbound（创意主动调用宿主）** 与 **Inbound（宿主反向调用创意）** 两个方向：

#### A. 创意主动调用宿主（Outbound，调用前均须判空保护）

| 官方条款 | 触发时机 | 标准调用语句 | 核心语义与审核红线 |
| --- | --- | --- | --- |
| 第 4 条 | 初始化加载完所有资源后 | `window.gameReady && window.gameReady();` | **必调**：通知容器所有资源加载完毕，可揭开原生 Loading 遮罩 |
| 第 3 条 | 试玩结束（**无论胜利还是失败，出结束画面时**） | `window.gameEnd && window.gameEnd();` | **必调（最常漏调拒审项）**：通知容器本局试玩结束。**切记：`gameEnd()` 绝不会自动触发商店跳转！** |
| 第 6 条 | 存在重新试玩场景且玩家点击重玩时 | `window.gameRetry && window.gameRetry();` | **条件必调**：有重玩入口时每次重玩必须调用；**若试玩无重玩功能，官方文档明确说明“无需添加此参数”，切勿保留死代码引用**（否则检测台可能要求手动触发该项） |
| 第 2 条 | 玩家点击常驻 CTA 或结算页下载按钮时 | `window.install && window.install();` | **唯一合规跳店出口**：必须有一个常驻 CTA 按钮贯穿全程，且结算页下载按钮须有视觉点击引导；严禁自行跳转商店或外部网页 |

#### B. 宿主反向调用创意（Inbound，须在脚本加载最早期同步暴露到全局）

| 官方条款 | 全局函数签名 | 调用方与时机 | 创意内强制响应动作 |
| --- | --- | --- | --- |
| 第 5 条 | `function gameStart() { ... }` 或 `window.gameStart = function () { ... }` | Mintegral 容器在试玩正式开始时自动调用 | 启动/恢复游戏主循环、倒计时及背景音乐（注意兼容宿主在 `gameReady()` 前或后调用 `gameStart` 的时序，且在 `gameStart()` 前不得偷跑倒计时或出声） |
| 第 7 条 | `function gameClose() { ... }` 或 `window.gameClose = function () { ... }` | Mintegral 容器在试玩关闭/结束时自动调用 | **生死红线：必须立即关闭全部背景音乐与音效（WebAudio `AudioContext.suspend()` / `<audio>.pause()`）并停止计时器与渲染循环** |

### 4.2 引擎无关的标准 HTML/JS 最小接入范例（严格对齐官方第 1–16 条）
以下模板严格遵循官方 HTML 结构、零 `console` 重写、零自跳外链、零自定义 Loading/关闭按钮、支持 PC 鼠标与移动端触控，并妥善处理 `gameStart` 时序竞态与 `gameClose` 瞬时静音：

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,user-scalable=no,initial-scale=1.0, minimum-scale=1.0,maximum-scale=1.0"/>
  <title>Playable</title>
</head>
<body>
  <canvas id="game-canvas"></canvas>
  <!-- 官方第 2 条：需要一个常驻 CTA 按钮贯穿整个试玩素材 -->
  <button id="download-btn" type="button">Download</button>

  <script>
  (function () {
    // 警告（官方第 15 条）：严禁重写或覆盖全局 window.console 及其任何方法！
    var mtgState = {
      assetsReady: false,
      hostStarted: false,
      hostClosed: false,
      userInteracted: false,
      roundEnded: false
    };

    function applyLifecycleState() {
      var isRunning = mtgState.assetsReady && mtgState.hostStarted && !mtgState.hostClosed;
      var allowAudio = isRunning && mtgState.userInteracted;

      window.GameApp && window.GameApp.setPaused && window.GameApp.setPaused(!isRunning);
      window.GameApp && window.GameApp.setMuted && window.GameApp.setMuted(!allowAudio);
    }

    // 1. 立即同步暴露全局 gameStart / gameClose（Inbound），避免错过宿主提前回调
    window.gameStart = function () {
      mtgState.hostStarted = true;
      mtgState.hostClosed = false;
      applyLifecycleState();
      window.GameApp && window.GameApp.onHostStart && window.GameApp.onHostStart();
    };

    window.gameClose = function () {
      mtgState.hostClosed = true;
      applyLifecycleState();
      // 同步彻底关停所有 WebAudio / HTMLAudio，杜绝关闭后残留声音
      if (window.GameApp && typeof window.GameApp.suspendAllAudioImmediately === "function") {
        window.GameApp.suspendAllAudioImmediately();
      }
    };

    // 2. 兼容 PC 鼠标与移动端触屏，确保 Mindworks 网页检测台可正常点击/拖拽并解锁音频
    function onFirstUserInput() {
      if (mtgState.userInteracted) return;
      mtgState.userInteracted = true;
      applyLifecycleState();
    }
    window.addEventListener("pointerdown", onFirstUserInput, { passive: true });
    window.addEventListener("mousedown", onFirstUserInput, { passive: true });
    window.addEventListener("touchstart", onFirstUserInput, { passive: true });

    // 3. 横竖屏自适应与自由旋转重排（官方第 10 条）
    function handleResize() {
      var w = window.innerWidth || document.documentElement.clientWidth;
      var h = window.innerHeight || document.documentElement.clientHeight;
      window.GameApp && window.GameApp.resize && window.GameApp.resize(w, h);
    }
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    // 4. 暴露给游戏业务逻辑的标准主动通知桥（Outbound）
    window.MintegralBridge = {
      // 全部初始资源加载完毕后调用一次（官方第 4 条）
      notifyReady: function () {
        if (mtgState.assetsReady) return;
        mtgState.assetsReady = true;
        if (typeof window.gameReady === "function") {
          window.gameReady();
        } else {
          // 离线双击本地预览（无宿主调用 gameStart）时自动放行，便于本地打开验收
          mtgState.hostStarted = true;
        }
        applyLifecycleState();
      },

      // 试玩胜利或失败进入结束画面时必须调用（官方第 3 条）
      notifyGameEnd: function () {
        if (mtgState.roundEnded) return;
        mtgState.roundEnded = true;
        window.gameEnd && window.gameEnd();
      },

      // 可选（官方第 6 条）：仅当创意包含“重新试玩”按钮时保留此方法并在点击重玩时调用；
      // 若创意无重玩功能，请整段删除此方法，避免静态扫描误将 game_retry 列为必检项！
      notifyRetry: function () {
        if (!mtgState.roundEnded) return;
        mtgState.roundEnded = false;
        window.gameRetry && window.gameRetry();
      },

      // 玩家主动点击常驻 CTA 或结算页下载按钮时调用（官方第 2、11 条）
      // 严禁在生产包内自行使用 window.open / window.location 跳转商店或网页！
      triggerInstall: function () {
        window.install && window.install();
      }
    };

    var downloadBtn = document.getElementById("download-btn");
    if (downloadBtn) {
      downloadBtn.addEventListener("click", function () {
        window.MintegralBridge.triggerInstall();
      });
    }
  })();
  </script>
</body>
</html>
```

---

## 5. 创意内容与交互投放准则

- **严禁无用户操作的自动跳转与延迟跳转（第 16 条 & 创意政策 PDF）**：
  - 官方第 16 条明确规定：**Mintegral 平台会拦截素材的自动跳转行为**（例如加载完成后自动触发 `window.install()`，或点击按钮后延迟 n 秒才跳转），且特别注明“**检测工具暂不支持该项检测**”——即使网页检测台亮绿灯，投放侧仍会被拦截或拒审。
  - 同时，Mintegral 创意政策（`Policies_on_Creatives_Published_outside_Mainland_China_Mintegral.pdf` 第 1.3.3 / 1.4 / 1.7.1 节）明令禁止无用户交互自动重定向、透明/不可见误点区域与虚假系统弹窗。
- **常驻 CTA 与胜负终局页要求（第 2、11 条）**：
  - 必须有一个 CTA 下载按钮从始至终贯穿整个试玩过程；
  - 无论玩家胜利还是失败，都必须呈现明确的结束画面，先调用 `window.gameEnd()`，且结束画面中的下载按钮必须具备**点击引导视觉效果**（如脉冲缩放、光效或指引动效）并统一调用 `window.install()`。
- **严格解耦 `gameEnd()` 与 `window.install()`**：
  - 在 Mintegral 中，`window.gameEnd()` 仅表示本局试玩结束，**绝不会自动触发跳店**；必须由用户在终局画面点击下载按钮主动触发 `window.install()`。
- **音频控制与 `gameStart` / `gameClose` 配合（第 5、7 条）**：
  - 在宿主调用 `gameStart()` 之前不得提前播放音频或开始倒计时；
  - 官方第 5 条允许在 `gameStart()` 中启动背景音乐（在现代移动端 WebView / 浏览器自动播放策略下，工程上仍建议结合首次用户交互安全解锁 `AudioContext`，确保既不报错也不偷跑声音）；
  - 当宿主调用 `gameClose()` 时，必须瞬间切断全部背景音乐与循环音效，杜绝关闭后声音泄漏。
- **禁止重写全局 `console` 方法（第 15 条）**：
  - 官方明确警告：请勿重写或覆盖全局 `console` 方法（例如常见的“发布版一键置空 `console.log = () => {}`”脚本），否则会破坏容器底层桥接逻辑，导致跳转、`gameClose` 等关键功能失效，并在检测台直接触发报错 `Error: Do not override console methods`。
- **教学手势与反诱导合规**：
  - 官方指南示例图本身即使用白色引导手指图标辅助教学，正常玩法指引手势完全允许；但严禁使用声称“点击/滑动可跳过广告”的欺骗性手势、伪造关闭按钮 `X`、假暂停/假快进按钮或假倒计时（创意政策 PDF 第 1.3.4 节）。

---

## 6. 数据上报与事件埋点

### 6.1 核心生命周期信号（默认启用）
- `gameReady`、`gameStart`、`gameEnd`、`gameRetry`（如有重玩）、`gameClose`、`install` 既是 Mintegral 宿主控制协议，也是平台统计试玩加载率、开始率、完玩率、重玩率与转化的核心基础数据。

### 6.2 可选 5 点自定义业务埋点（`HttpAPI.sendPoint` + `action.json`，第 17 条 Optional）
- **官方公开规范（`review/doc` 第 17 条，归类于 `Optional / 可选择内容`）**：
  1. 在素材目录 `<name>/` 下（与 `<name>.html` 同级，参见官方目录截图 `en-exp.708e243.png`）放置描述文件 `action.json`，最多定义 **5 个埋点**（键名 `action1`–`action5`，官方提交表单源码确认仅解析这 5 个键）：
     ```json
     {
       "action1": "Select character",
       "action2": "Complete tutorial",
       "action3": "Finish level 1",
       "action4": "Enter boss stage",
       "action5": "Reach end screen"
     }
     ```
  2. 在对应交互节点调用上报接口（`action` 仅限整数 `1`、`2`、`3`、`4`、`5`）：
     ```javascript
     window.HttpAPI && window.HttpAPI.sendPoint("action&action=" + actionNumber);
     ```
- **工程边界说明**：该功能为完全可选项；标准渠道导出默认不注入 `sendPoint` 与 `action.json`，仅在客户与 Mintegral AM 约定自定义漏斗点位字典时按需启用。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 渠道包静态预检规则（对齐 Mindworks 11 项官方检测清单）
官方 Web 检测台（`https://www.playturbo.com/review`）源码中定义的完整 11 项检测维度为：静态 4 项（`html_label`、`file`、`base64`、`outer_chain`）+ 动态 6 项（`game_ready`、`game_start`、`game_end`、`install`、`game_close`、条件项 `game_retry`）+ 运行时异常项（`code`，含禁止重写 `console` 检测）。本地静态预检器应逐项实现（全部为 AND 关系）：

| 检查项 | 级别 | 判定逻辑与正则表达式 |
| --- | --- | --- |
| ZIP 格式、体积与三同名 | `error` | 产物必须为 `.zip`；总字节 `< 5,242,880`（推荐 `<= 5,000,000`）；ZIP 名匹配 `/^([A-Za-z0-9_]+)\.zip$/`，内部存在唯一顶层目录 `$1/` 与入口 `$1/$1.html`；包内所有目录及文件名（扩展名前）仅含 `[A-Za-z0-9_]` 且不含 `__MACOSX`/`.DS_Store` |
| 资源 Base64 化（第 12 条） | `error` | ZIP 内不得存在未内联的裸媒体文件（如 `.png`/`.jpg`/`.jpeg`/`.webp`/`.gif`/`.mp3`/`.wav`/`.ogg`/`.mp4`/`.woff2` 等）；除 `.html`、`.js` 及可选 `action.json` 外应告警或阻断 |
| HTML 结构与编码（第 1 条） | `error` | 入口 HTML 须包含 `<html`、`<head`、`<body` 标签并匹配 `/charset\s*=\s*["']?[uU][tT][fF]-8["']?/` |
| `gameReady` 初始化调用 | `error` | 源码必须匹配 `/\bgameReady\b/` |
| `gameStart` 全局方法 | `error` | 源码必须匹配 `/\bgameStart\b/`（建议进一步核验存在 `function gameStart` 或 `.gameStart =` 同步赋值） |
| `gameEnd` 结束调用 | `error` | 源码必须匹配 `/\bgameEnd\b/`（Mintegral 高频拒审项） |
| `gameClose` 关闭静音 | `error` | 源码必须匹配 `/\bgameClose\b/`（建议核验存在 `function gameClose` 或 `.gameClose =` 同步赋值） |
| `install` CTA 跳店 | `error` | 源码必须匹配 `/\binstall\s*(?:\?\.)?\(/` |
| `gameRetry` 条件检测 | `info` | 仅当产品包含“重玩”入口时必须调用 `window.gameRetry()`；若无重玩 UI 却检测到 `/\bgameRetry\b/` 死代码，应发出 warning 提示移除 |
| 禁含 MRAID / 外链 / 自跳 | `error` | 拦截 `mraid.js` 引用、`mraid.open(`、任何 `http(s)://` 外部 `<script>`/`<link>` 及 `window.location(.href) =` 强跳赋值 |
| 禁止重写 `console`（第 15 条） | `error` | 拦截 `/\bconsole(?:\.[a-zA-Z_$][\w$]*)?\s*=(?!=)/`，防止构建插件或混淆器置空 `console.log` |

### 7.2 官方测试工具（Mindworks / Playturbo Playable Testing）验收流程
上传至 Mintegral 投放后台前，**100% 必走官方检测台完成 Web + 真机双验收**：

1. 打开 **[Mindworks / Playturbo Playable Testing Tool](https://www.playturbo.com/review)**（或先查阅 **[官方指南](https://www.playturbo.com/review/doc)**，亦可直接在 Mintegral 后台素材上传页打开内嵌检测台）；
2. 拖入符合三同名规范且 `< 5 MB` 的 `<name>.zip`，确认上传成功且静态 4 项（HTML 结构、文件规范、Base64 处理、无外链）立即亮绿灯；
3. **在桌面浏览器模拟设备中从头到尾真实游玩（60 秒内须完成核心触发，否则 `install`/`game_end` 超时标红）**：
   - 加载完成后确认 **`gameReady`** 与 **`gameStart`** 变绿；
   - 使用 PC 鼠标点击/拖拽完整跑通一局（建议分别验证胜利与失败路径），确认进入结算页瞬间 **`gameEnd`** 变绿；
   - 若含“重玩”按钮，点击触发确认 **`gameRetry`** 变绿；
   - 点击常驻 CTA 与结算页下载按钮，确认 **`install`** 变绿；
   - 触发 **`gameClose`** 并佩戴耳机确认背景音乐与音效**瞬间归零**；
   - 点击预览器顶部工具栏切换 **iPhone 8 / iPhone X / iPad** 及**横竖屏旋转**按钮，确认无裁切、无遮挡、无 JS 报错（`code` 项绿灯）；
4. Web 全绿灯后，点击 **“SDK 环境测试 / SDK environment test”**，用手机安装 Mindworks 官方测试 App 扫描预览二维码，在真实 Mintegral SDK 环境中二次复验。

### 7.3 生产工程踩坑总结
1. **单文件 `.html` 直传碰壁**：部分多渠道打包工具误将 Mintegral 归类为“单文件 HTML 直传渠道”。但官方检测台与自助后台上传框硬编码 `accept=".zip"` 且严格校验 `<name>.zip -> <name>/<name>.html` 三同名结构；即便核心产物采用单 HTML 内联构建，交付阶段也必须再封一层三同名 ZIP！
2. **构建链误清 `console` 导致核心功能瘫痪**：不少 Webpack/Terser/Vite 生产配置或防调试脚本会重写 `window.console.log = function(){}`，这在 Mintegral 上会直接触犯第 15 条红线，导致 `install` / `gameClose` 失效并报 `Error: Do not override console methods`。务必关闭覆盖全局 `console` 的任何逻辑（如确需减噪，仅可在编译期做 AST `drop_console` 移除调用语句，绝不可在运行时改写 `window.console` 对象或其方法）。
3. **无重玩按钮却残留 `gameRetry` 包装**：若通用适配壳把 `window.gameRetry()` 写进产物但创意本身没有“重玩”按钮，可能导致测试员或检测流程等待 `gameRetry` 回调。遵循第 6 条原文：无重玩场景则不输出 `gameRetry`。
4. **`gameStart` / `gameClose` 同步挂载与防混淆**：必须在入口脚本最早期同步挂载全局 `gameStart` 与 `gameClose`（不可等异步资源加载完毕后再挂载，避免错过容器提前触发）；压缩混淆阶段必须将 `gameReady`、`gameStart`、`gameEnd`、`gameRetry`、`gameClose`、`install`、`HttpAPI`、`sendPoint` 加入保留字白名单。
5. **“有包装函数、无触发点”的 `gameEnd` 漏调**：创作引擎必须将 `complete`（胜利/失败）作为独立于 `openStore` 的一等生命周期事件触发 `window.gameEnd()`，切勿把终局事件与下载按钮混为一谈。

---

## 8. 待确认边界与官方参考资料

### 8.1 未公开 / 需向 AM 或投放后台确认项（`unknown`）
- **Mintegral 自助后台或 OpenAPI 是否存在裸单文件 `.html` 白名单入口（`unknown`）**：现行所有公开一手文档（`adv-new.mintegral.com/doc/en/creatives/playable.html`、`playturbo.com/review/doc` 第 13 条）及官方检测上传器（`playturbo.com/review`，含 Mintegral 自助后台内嵌模式）均**只接受 `.zip` 且强校验三同名**；公开文档未说明任何裸 `.html` 直传方式。除非 Mintegral AM 针对特定账号另行确认，一律按三同名 `.zip` 交付。
- **AppGrowth 网页后台配套视频的实际体积上限（`unknown`）**：公开 API 附录（`appendix/creative.html`）标注 `mp4` 上限为 **50 MB**；而广告主文档（`creatives/guide.html`）指向的外部 DingTalk 尺寸表链接目前返回“该链接已失效无法访问”。网页自助后台实际是否支持高于 50 MB 的前贴视频，需以登录 AppGrowth 后台上传界面为准。
- **`HttpAPI.sendPoint` 统计口径与单 HTML 封 ZIP 时的 `action.json` 行为（`unknown`）**：官方第 17 条正文混写 `window.HttpAPI()` 与代码示例 `window.HttpAPI.sendPoint("action&action=" + action)`（以带 `.sendPoint` 的示例为准），且 `action.json` 需放在 `<name>/` 目录中；但同一用户重复触发同一编号按展示去重还是累计计数，公开文档未作说明，启用前需向 Mintegral AM 确认。
- **原生关闭按钮出现的精确秒数与版位差异（`unknown`）**：官方 Help Center 说明激励视频通常为 30s 且默认不支持提前出关闭按钮、插屏视频可后台设 X 秒出关闭按钮，但试玩阶段关闭按钮的具体延时由 Mintegral SDK 结合版位与变现端配置动态控制，公开文档未承诺固定秒数。

### 8.2 官方参考资料
- [Mintegral Advertiser Docs — Playable Guide (EN)](https://adv-new.mintegral.com/doc/en/creatives/playable.html)
- [Mintegral Advertiser Docs — 试玩素材指南 (CN)](https://adv-new.mintegral.com/doc/cn/creatives/playable.html)
- [Mindworks / Playturbo — Official Playable Testing Guideline (EN/CN)](https://www.playturbo.com/review/doc)
- [Mindworks / Playturbo — Official Playable Testing Tool](https://www.playturbo.com/review)
- [Mintegral Advertiser API Docs — Upload Creatives & Playable](https://adv-new.mintegral.com/doc/en/guide/creative/uploadCreative.html)
- [Mintegral Advertiser API Docs — Creative Dimensions & Size Limits](https://adv-new.mintegral.com/doc/en/guide/appendix/creative.html)
- [Mintegral Advertiser API Docs — Creative Set ad_output Enum](https://adv-new.mintegral.com/doc/en/guide/appendix/enum.html)
- [Mintegral Advertising Creative Policy Outside Mainland China (PDF)](https://adv.mintegral.com/doc/files/en/Policies_on_Creatives_Published_outside_Mainland_China_Mintegral.pdf)
