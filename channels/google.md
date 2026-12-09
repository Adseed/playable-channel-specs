---
channelId: google
displayName: Google Ads
vendor: "Google (Google Ads App Campaigns)"
status: active
protocolFamily: google-exitapi
campaignContext:
  placementTypes: ["interstitial-playable", "rewarded-video-iec"]
  companionAssets:
    leadInVideoRequired: not-required
    thumbnailSidecarRequired: false
    notes: "Google Ads App Campaigns（仅限 App campaigns for installs；engagement 与 pre-registration 暂不支持 HTML5）采用资产池自动混排机制：单个广告组最多可上传 20 个 HTML5 (.zip) 资产，必填 1-5 条标题（≤30 字符，推荐 5 条）与 1-5 条描述（≤90 字符，推荐 5 条），另可选配最多 20 张图片（1.91:1 / 4:5 / 1:1，.jpg/.png ≤5 MB）与 20 条 YouTube 视频（10-60 秒）。HTML5 试玩资产无需 1:1 绑定前置引导视频，系统会在 Google Display Network（含 AdMob 应用内全屏插屏/激励试玩）自动组合应用图标与文案展示；但因 HTML5 不覆盖搜索与 YouTube 纯视频流，建议同步配齐图文与视频资产。"
  testingTools:
    - name: "Google Ads HTML5 Validator (App Campaigns Mode)"
      url: "https://h5validator.appspot.com/adwords/asset"
      usage: "Google 官方在线校验器（实测活跃可用）。上传 .zip 前务必勾选 \"Select for App Campaigns\"（启用 5 MB / 全屏插屏规则），内置 19 项自动检查（含 Exit API Script、Ad Dimensions、File Bundle Size、File Type/Count、4th party calls check、DoubleClick Studio check、HTML5 Not Allowed Features check 与 Asset preloading [WARN]）并支持 Design mode / Validation mode 预览切换。注意：(1) 工具声明上传结果可通过 URL 公开访问，勿上传涉密未发布素材；(2) 其预览 iframe 带有 allow-same-origin，无法复现线上匿名源沙盒的 localStorage SecurityError，仍须配合本地无 allow-same-origin 沙盒验证。"
    - name: "Google Ads Ad Group Asset Upload & Preview"
      url: null
      usage: "登录 Google Ads 后台，在 App Campaign 广告组的 Ads & assets -> HTML5 区域上传 .zip 触发官方权威上传校验与后置政策机审。官方排障文档（12771973）说明后台预览会刻意阻断跳出到最终落地页（仅可试玩交互），右键预览打开 Chrome DevTools 的 Console / Network 面板可定位 CSP 阻断与违规第四方请求。"
    - name: "Local Opaque-Origin Sandbox Harness"
      url: null
      usage: "在本地 HTTP 服务下使用 <iframe sandbox=\"allow-scripts allow-popups\">（严禁添加 allow-same-origin）加载 index.html，真实复现 Google 线上匿名源沙盒下的 localStorage/sessionStorage/cookie SecurityError 与 Canvas 图片 crossorigin=\"anonymous\" 约束，并核验点击 CTA 后 exitapi.js stub 跳转至 https://displayads-formats.googleusercontent.com/da/b/html5UploadAd.html。"
delivery:
  artifactFormat: zip
  zipLayout: single-html
  entryFile: "index.html"
  requiredFiles: ["index.html"]
  headMeta:
    - name: "ad.orientation"
      content: "portrait,landscape"
  headHostScripts: []
  rootConfigJson: null
  requiredInputs: []
  accessModes:
    - id: "official-sdk"
      default: true
      experimental: false
      description: "正式买量默认模式：在 <head> 以明文字面量静态引入 Google 官方 exitapi.js，启动时强校验 ExitApi.exit 可调用，CTA 调用字面量 ExitApi.exit()；普通浏览器打开时官方 stub 会跳转成功提示页 html5UploadAd.html"
    - id: "browser-direct"
      default: false
      experimental: true
      description: "实验性（仅限本地/网页直链验收，勿直接用于 Google Ads 买量）：不主动引入远程 exitapi.js（host-optional），运行时优先调用宿主提供的 ExitApi.exit，否则按 UA 打开包内 storeDestination 商店链接；若上传至 Google Ads，h5validator 将报 Exit API Script 失败，且线上会被系统自动追加默认 Install 按钮或导致整面误点"
packageLimits:
  officialMaxBytes: 5242880
  recommendedTargetBytes: 5000000
  sizeAccountingBasis: compressed-zip-bytes
  maxFileCount: 512
  maxInlineScriptBytes: null
  allowedZipExtensions: ["css", "gif", "html", "jpeg", "jpg", "js", "png", "svg"]
  externalNetworkAllowed: false
  allowedExternalUrls: ["https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js"]
runtimeContract:
  adseedAdapterId: google
  sdkDependencyMode: remote-loaded
  remoteSdkUrl: "https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js"
  expectedGlobals: ["ExitApi"]
  ctaMethod: "ExitApi.exit()"
  storeUrlSource: platform-backend
  lifecycleSignals:
    ready: null
    started: null
    complete: null
    retry: null
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "document visibilitychange (no Google-specific lifecycle hook documented)"
    audioVolume: null
    viewport: "window resize / visualViewport (full-screen responsive container)"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: channel-sensitive
validatorRules:
  requiredCodePatterns:
    - "https://tpc\\.googlesyndication\\.com/pagead/gadgets/html5/api/exitapi\\.js"
    - "ExitApi\\.exit\\s*\\("
    - "ad\\.(orientation|size)"
  forbiddenCodePatterns:
    - "Enabler\\.js"
    - "cdn\\.ampproject\\.org"
    - "<amp-"
    - "<(iframe|frame|frameset)\\b"
  notes: "正式投放（official-sdk 模式）必须在主 HTML 的 <head> 中以静态字面量 <script type=\"text/javascript\" src=\"https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js\"></script> 引入官方脚本（严禁 JS 动态注入，否则线上整面可点导致高 CTR/低 CVR），且包内源码保留未混淆的 ExitApi.exit() 明文字面量（勿包裹于 window.open() 中）。归档检查：(1) 压缩后 .zip <= 5,242,880 bytes（9981650 规定 5 MB，12771973 说明插屏容差可达 5.2 MB 但警告贴近上限易出问题，建议 <= 5,000,000 bytes）；(2) ZIP 内文件总数 <= 512（文件夹不计入总数），根目录存在 index.html；(3) 文件与目录路径仅允许字母、数字、.、-、_（禁空格与特殊符号），文件内容中的非 ASCII 字符须采用 UTF-8 编码；(4) 核心文档白名单扩展名为 [css, gif, html, jpeg, jpg, js, png, svg]（另见正文对音视频与内嵌字体格式的官方说明），采用 single-html 单文件进 ZIP 最稳妥；(5) 额外扫描告警：裸调 localStorage/sessionStorage/cookie/indexedDB、无 src 属性的空 <video> 标签、<meta name=\"productType\" content=\"dynamic\">、内联自闭合 SVG 标签（如 <path />）与不支持的 SVG 标签（如 <rdf:Description>）、Canvas 读取独立图片文件未设 crossorigin=\"anonymous\"、以及非 Google 托管的外部 URL。若导出实验性 browser-direct 模式，预检器须按模式豁免 exitapi.js 静态检查并标明不可直接用于 Google Ads 正式上刊。"
reviewRedLines:
  - "上传的 .zip 压缩包超过 5 MB（建议留余量 <= 5,000,000 bytes）或 ZIP 内文件数超过 512 个（不含目录），或文件/目录名含空格及非 [A-Za-z0-9._-] 字符，或引用了 ZIP 内不存在的本地路径"
  - "ZIP 内混入不受支持的文件类型或损坏图片（官方核心白名单为 .css/.gif/.html/.jpeg(.jpg)/.js/.png/.svg，h5validator 同时按 MIME 与图片头校验；裸 .glb 等会报 UNSUPPORTED_MIMETYPE，建议统一内联至单文件 index.html）"
  - "正式投放包未在 <head> 静态包含 exitapi.js 字面量标签或缺少明文 ExitApi.exit() 调用（JS 动态插入 exitapi.js 会导致线上整面可点引发误触；缺少 ExitApi.exit() 会导致 h5validator 报错或被系统强加默认 Install 按钮；将 ExitApi.exit() 误置于 window.open() 或多出口会引发退出失效/拒收）"
  - "违反匿名源沙盒约束：Google 线上以仅含 allow-scripts（无 allow-same-origin）的沙盒 iframe 运行创意，未捕获异常访问 localStorage/sessionStorage/cookie/indexedDB 会抛 SecurityError 导致白屏，且独立图片绘制到 Canvas 未设 crossorigin=\"anonymous\" 会渲染失败"
  - "包含官方明令禁止的元素或依赖：DoubleClick Studio 的 Enabler.js（自定义非 GWD 包报 DCLK_BUNDLE_NOT_ALLOWED）、AMPHTML 标签/脚本（<amp-*> / cdn.ampproject.org）、子帧标签（<iframe>/<frame>/<frameset>）、无 src 属性的空 <video> 标签、动态再营销标签（<meta name=\"productType\" content=\"dynamic\">）或未授权外部网络请求"
  - "违反 Google Ads 创意与交互政策：首交互前自动播放音频或视频、无用户点击自动跳店、伪造关闭按钮/系统弹窗/不可用控件、误导性箭头或未经用户触发/超过 5 秒的持续假光标与假引导手指（易触发 Misleading ad design / Image quality / Trick to Click 拒登）"
evidence:
  grade: A
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Google Ads Help — About HTML5/Playable ads for App campaigns"
      url: "https://support.google.com/google-ads/answer/9981650?hl=en"
    - title: "Google Ads Help — Fix issues with HTML5 assets for App campaigns"
      url: "https://support.google.com/google-ads/answer/12771973?hl=en"
    - title: "Google Ads Help — App campaigns specs and format requirements"
      url: "https://support.google.com/google-ads/answer/17091671?hl=en"
    - title: "Google Ads Help — Uploaded display ads specifications (Display vs App Campaigns Comparison)"
      url: "https://support.google.com/google-ads/answer/1722096?hl=en"
    - title: "Google Ads Help — Fix error messages with Uploaded ads (Display Modified Clickability Comparison)"
      url: "https://support.google.com/google-ads/answer/6335679?hl=en"
    - title: "Google Ad Manager Help — Traffic HTML5 creatives (GAM Product Comparison)"
      url: "https://support.google.com/admanager/answer/7046902?hl=en"
    - title: "Google Advertising Policies Help — Misrepresentation (Misleading ad design)"
      url: "https://support.google.com/adspolicy/answer/6020955?hl=en"
    - title: "Google Advertising Policies Help — Image quality (Mousing effects & flashing)"
      url: "https://support.google.com/adspolicy/answer/14848199?hl=en"
    - title: "Google Advertising Policies Help — Misuse of ad features (Audio/video default off)"
      url: "https://support.google.com/adspolicy/answer/14847686?hl=en"
    - title: "Google Ads Official ExitAPI Script (Live Remote SDK)"
      url: "https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js"
    - title: "Google Ads HTML5 Validator (Live Official Tool)"
      url: "https://h5validator.appspot.com/adwords/asset"
---

# Google Ads 渠道投放规范与工程实践（`google`）

## 1. 渠道定位与投放版位

Google Ads（本规范特指 **App Campaigns for Installs 应用安装广告系列中的 HTML5 / Playable 资产**）是全球买量规模最大、但**静态校验规则、匿名沙盒隔离与创意交互政策都极其严格**的核心渠道之一。

### 1.1 版位覆盖与广告组资产配额（官方已核实）
- **适用战役子类型**（Answer `9981650`）：
  - 仅支持 **App campaigns for installs（应用安装）**；
  - Google 官方明确说明 **App campaigns for engagement（应用互动）** 与 **App campaigns for pre-registration（预注册）** 目前不支持 HTML5/Playable 资产；
  - **AMPHTML** 资产在 App Campaigns 中不受支持。
- **实际展现版位**：HTML5 / Playable 资产投放在 **Google Display Network（GDN，核心为 AdMob 应用内全屏插屏 Interstitial 与激励试玩库存）**，在绝大多数设备上以**全屏广告**渲染；系统可能自动将其与广告组的应用图标、标题与描述混排组合。账户级网页/应用排除设置（account-level exclusions）同样生效。
- **广告组（Ad Group）资产数量上限与配套规格**（Answer `9981650`、`17091671`、`6357595`）：
  - **HTML5 试玩资产**：每个广告组最多可上传 **20 个 `.zip` 文件**；**无需**像信息流渠道那样逐个 1:1 绑定前置引导视频；
  - **文本资产（必填）**：1–5 条标题（每条 ≤ 30 字符，推荐 5 条）+ 1–5 条描述（每条 ≤ 90 字符，推荐 5 条）；系统不会自动翻译，须与投放语言定向一致；
  - **图片资产（可选，建议配齐）**：横版 1.91:1（推荐 `1200×628`，最小 `600×314`）、竖版 4:5（推荐 `1200×1500`，最小 `320×400`）、方图 1:1（推荐 `1200×1200`，最小 `200×200`），`.jpg`/`.png` 单张 ≤ 5 MB，各比例上限 20 张；
  - **视频资产（可选，建议配齐）**：横版 16:9 / 竖版 9:16 / 方图 1:1（推荐 10–60 秒），须先上传至 YouTube，上限 20 条（未提供时系统可能基于商店素材自动合成视频）。由于 HTML5 不会投放到 Search、Google Play 搜索或 YouTube 纯视频流，完整配齐图文与视频可避免流量覆盖受限。

### 1.2 严禁混淆 Google 旗下其他 HTML5 广告产品（官方已核实）

| 产品线 | 交付与体积上限 | 跳转合同与账号门槛 | 适用关系 |
| --- | --- | --- | --- |
| **Google Ads App Campaigns（本渠道 `google`）** | `.zip` 压缩包 **≤ 5 MB**（`12771973` 提及插屏容差可达 5.2 MB）、文件数 **≤ 512**、支持 `ad.orientation` | `<head>` 静态加载 `exitapi.js` + `ExitApi.exit()` | **本文档唯一目标渠道** |
| **Google Ads Uploaded Display / Demand Gen HTML5**（Answer `1722096`、`6335679`） | `.zip` **≤ 600 KB**、文件数 **≤ 40**、固定 Banner 尺寸（如 `300×250`） | **严禁使用 `ExitApi.exit()` 或 GWD Tap Area**（归为 modified clickability，须整面点击）；且要求账户开通 > 90 天且累计花费 > $9,000 USD 方可申请开通 HTML5 | 规则截然相反，**切勿把 `6335679` 中禁用 `ExitApi.exit()` 的条款误套用到 App Campaigns** |
| **Google Ad Manager（GAM，Answer `7046902`）** | `.zip` 或单 HTML，压缩包或解压总大小 **≤ 1 MB**，强制 SafeFrame | 必填至少一个标准 `clickTag` 变量 | 规则完全不同，**App Campaigns 无需也不应依赖 `clickTag`** |
| **Campaign Manager 360 / Studio（原 DoubleClick Studio）** | Studio 托管富媒体规格 | `Enabler.js` + `Enabler.exit()` | **严禁**将 `Enabler.js` 混入非 GWD 的 App Campaigns 自定义 HTML5 包（报 `DCLK_BUNDLE_NOT_ALLOWED`） |

---

## 2. 交付包规格与大小口径

- **交付物理形态**（Answer `9981650`、`6335679`、`h5validator`）：
  - 标准 **`.zip` 压缩归档**，建议将 `index.html` 直接置于 ZIP 根目录（打包时选中目录内各文件压缩，**不要**连同外层文件夹一起压缩；`h5validator` 虽能识别单层子目录内的 `index.html`，但其官方指引明确要求 *"Add an index.html file to the root of your ZIP bundle"*）。
  - HTML 骨架硬要求（Answer `9981650`、`12771973`）：必须包含 `<!DOCTYPE html>` 声明、`<html>`、`<body>` 标签，以及位于 `<head>` 内的方向/尺寸 `<meta>` 标签。
  - **显式闭合标签与 SVG 限制**（Answer `9981650`、`12771973`）：官方帮助文档明确要求使用显式闭合标签（如 `<path></path>`），**不接受自闭合/省略闭合标签**（如 `<path>` 或 `<path />`，官方建议必要时将内联 SVG 抽离为单独 `.svg` 文件）；同时 `.svg` 文件内仅支持标准容器/渐变/图形类 SVG 元素，设计工具导出的 `<rdf:Description>` 等非标准元数据标签会触发 `UNSUPPORTED_HTML5_FEATURE: rdf:description` 报错，须提前清理。
- **大小计算口径与文件数量上限**（Answer `9981650`、`12771973`、实时 `h5validator` 验证）：
  - **官方公开口径**：按**上传的 `.zip` 压缩归档字节数**计算（实测 10 MB 未压缩文本压成 ~10 KB `.zip` 可通过 `h5validator`）。Answer `9981650` 规定上限 **5 MB（5,242,880 bytes）**；Answer `12771973` 补充说明插屏规格（`320×480` / `480×320`）上限可达 **5.2 MB**，但同时警告**文件体积接近上限时仍可能触发上传异常，建议适当留出余量**。工程目标推荐控制在 **≤ 5,000,000 bytes（约 4.77 MB）**。
  - **文件总数上限**：ZIP 内文件数 **≤ 512 个**；Answer `12771973` 明确说明**目录（Folders）不计入 512 个文件总数**。
- **路径字符集与内容编码规则**（Answer `9981650`、`12771973`）：
  - **文件与目录名**：仅允许英文字母、数字、句点 `.`、连字符 `-` 与下划线 `_`（`[A-Za-z0-9._-]`），**严禁空格、中文及 `%` 等特殊符号**；所有代码内引用的相对路径须与 ZIP 内实际文件名完全一致（避免 `missing_asset_error`），且文件名不宜过长（`h5validator` 包含 `Filename length` 检查）。
  - **文本内容编码**：HTML/JS/CSS 内容中的非 ASCII 字符**必须使用 UTF-8 编码**（`<meta charset="UTF-8">`）。
- **ZIP 文件扩展名、音视频与字体规则**（Answer `9981650`、`12771973`、`1722096`、实时 `h5validator` 实测）：
  - **官方核心上传扩展名白名单**：Answer `12771973` 列出的受支持文件类型为 `.css`、`.gif`、`.html`、`.jpeg`、`.js`、`.png`、`.svg`（Answer `1722096` 同时显式列出 `.jpg`，合称 8 类核心扩展名）；不允许出现 `.mpeg`、`.fla`、`.glb` 等不支持类型。
  - **音视频与字体的官方细节**：
    - Answer `9981650` 明确声明 App Campaigns HTML5 现已支持声音与视频（但首交互前必须静音，且 `12771973` 指出**缺少 `src` 属性的空 `<video>` 标签**会直接触发 `"Invalid fourth party call"` / `"Unacceptable HTML5 ad"` 拒登）；
    - Answer `12771973` 在后置审核条款中明确豁免了以下内嵌字体格式（除 `fonts.googleapis.com` 外）：`.dfont`、`.eot`、`.otf`、`.tte`、`.ttf`、`.woff`、`.woff2`；
    - 实时 `h5validator` 校验不仅看后缀，还会校验真实 MIME 类型与图片文件头（例如 `.glb` 报 `UNSUPPORTED_MIMETYPE`，损坏图片报 `INVALID_IMAGE_FILE`）。
  - **工程最优解（`single-html` inside ZIP）**：由于 Google Ads 后台不同上传校验器与后置审核对非核心扩展名（如裸 `.webp`、`.json`、`.atlas`、`.wasm`、`.bin` 等）存在不一致或拒收风险，将音视频、图片、字体与关卡/骨骼数据全部内联进唯一的根目录 `index.html` 再压为 `.zip`（包内仅 1 个合法 `.html` 文件），既 100% 落在核心白名单内、彻底杜绝路径/缺文件/跨域 Canvas 问题，又借助外层 ZIP Deflate 抵消 Base64 体积膨胀（【生产实践已验证】）。
- **外部网络请求限制**（Answer `9981650`、`12771973`）：
  - 所有代码与资源必须使用指向 ZIP 内部的相对路径，**禁止任何业务侧外部 HTTP/HTTPS 请求**（统计像素、远程 CDN 资源、`fetch`/`XHR`/WebSocket 一律违规，须通过 HTTPS 且不得触发 `4th party calls check`）。
  - Google 官方仅豁免以下 Google 托管外部引用：
    1. `https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js`
    2. Google Fonts（`https://fonts.googleapis.com/...`）
    3. Google-hosted jQuery
    4. Google-hosted Greensock（`s0.2mdn.net/ads/studio/cached_libs/` 下的 `tweenlite`、`tweenmax`、`cssplugin`、`easepack`、`timelinelite`、`timelinemax`）
    5. Google-hosted CreateJS（`s0.2mdn.net/ads/studio/cached_libs/` 下的 `tweenjs`、`easeljs`、`createjs`）
  - **工程建议**：除必填的 `exitapi.js` 外，其余脚本、样式与字体全部本地打包进 ZIP，做到零额外外链。
- **匿名源严格沙盒 iframe 与 Canvas 跨域约束**（Answer `9981650`、`12771973`）：
  - Google 官方明确指出 HTML5 创意运行在仅含 `sandbox="allow-scripts"`（**无 `allow-same-origin`**）的匿名源沙盒 iframe 中，且明确禁止使用 Local Storage（`9981650`: *"Local storage methods can't be used in HTML5 ads"*）。
  - **两大高频崩溃坑**：
    1. **存储 `SecurityError` 白屏**：在 `null` opaque origin 下直接读写 `localStorage`、`sessionStorage`、`document.cookie` 或 `indexedDB` 会同步抛出 `DOMException: SecurityError`。所有引擎或业务读写必须包裹 `try / catch` 并降级到内存字典。
    2. **Canvas 图片 `crossorigin="anonymous"` 约束（`12771973` 官方特别提示）**：在无 `allow-same-origin` 沙盒下，若 Canvas/WebGL（如 PixiJS）通过相对路径加载 ZIP 内独立图片文件，必须为图片设置 `crossorigin="anonymous"`，否则会被浏览器拦截或渲染异常（若使用内联 `data:` URI 则天然无此跨域问题）。
- **明令禁止的 HTML/Meta 元素**（Answer `9981650`、`12771973`）：
  - **子帧标签**：禁止 `<iframe>`、`<frame>`、`<frameset>`（触发 `"Unacceptable HTML5 ad"` 拒登）；
  - **空 `<video>` 标签**：禁止不含 `src` 属性的 `<video>`（触发 `"Invalid fourth party call"` 拒登）；
  - **AMPHTML 元素**：禁止 `<amp-img>`、`<amp-ad-exit>` 及 `cdn.ampproject.org` 引用；
  - **动态再营销 Meta 标签**：禁止 `<meta name="productType" content="dynamic">` 与 `<meta name="vertical" ...>`；
  - **DoubleClick Studio `Enabler.js`**：自定义非 GWD HTML5 包严禁引用 `Enabler.js`（仅 Google Web Designer 选择 `Google Ads` / `gwd-googleads` / `gwd-admob` 环境并执行 `Publish locally` 产出的包允许内置 GWD Enabler，且 GWD 包严禁再混入 ExitAPI，须改用 Tap Area 组件）。

---

## 3. 方向、视口与附属文件

- **头部方向与尺寸 Meta 声明**（Answer `9981650`、`12771973`）：
  - Google Ads 通过 `<head>` 内的 `<meta>` 标签判定创意方向，无需 `config.json`：
    ```html
    <!-- 同时支持竖屏与横屏自适应（全屏 Playable 首选推荐） -->
    <meta name="ad.orientation" content="portrait,landscape">
    ```
  - 单方向声明方式：
    - 仅竖屏：推荐 `<meta name="ad.orientation" content="portrait">`，也接受 `<meta name="ad.size" content="width=320,height=480">`；
    - 仅横屏：推荐 `<meta name="ad.orientation" content="landscape">`，也接受 `<meta name="ad.size" content="width=480,height=320">`；
    - 双方向：`<meta name="ad.orientation" content="portrait,landscape">`（或 `"landscape,portrait"`）。
  - **官方优先级与边界规则（`12771973`）**：
    - 若使用 `ad.size`，**只允许 `320×480` 与 `480×320` 两种尺寸**，填写其他尺寸（如 `300×250`）会在上传时直接报 `Dimensions are not allowed` 拒收；
    - 若同时声明 `ad.orientation` 与 `ad.size`，系统**优先采用 `ad.orientation`**；
    - 若两者均未声明或值填写错误，上传不会被直接拒绝，但创意**只会被强制按竖屏（portrait）渲染**。
- **全屏响应式视口规范**（Answer `9981650`、`12771973`）：
  - 即使兼容填写了 `320×480`，实际展现仍是各种比例的全屏插屏（手机、折叠屏、平板）。严禁写死固定像素画布，必须监听 `window.resize` / `visualViewport` 动态适配尺寸与横竖屏布局，不依赖 `screen.orientation` 锁屏接口。
- **附属侧车文件（Sidecar）**：无（不需要 `config.json` 或独立缩略图文件）。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 官方 ExitAPI 协议、实时 SDK 实测与省略后果（官方已核实）
1. **静态引入 `exitapi.js`**：必须在 `index.html` 的 `<head>` 中以明文静态标签加载：
   ```html
   <script type="text/javascript" src="https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js"></script>
   ```
   - **严禁通过 JS 动态插入**：Answer `12771973`（*High CTR with low CVR*）明确警告，若未以字面量 `<script>` 标签写入 `<head>` 而是通过其他 JS 动态加载，**线上投放时整个广告画面会变成全屏可点击**，导致大量误点与转化率暴跌。
   - **若完全不引入 `exitapi.js` 会怎样**：Answer `9981650` 说明若不包含 `exitapi.js`（或 MRAID 等价框架），**Google Ads 会自行叠加一个默认的 `"Install"` CTA 按钮**；同时在官方 `h5validator`（勾选 App Campaigns）中，`Exit API Script` 校验项会因缺少 `ExitApi.exit()` 直接判 **FAIL**（`ExitApi.exit() call not found in bundle.`）。因此自定义 Playable 正式买量必须静态引入 `exitapi.js` 并主动调用 `ExitApi.exit()`。
2. **字面量无参调用 `ExitApi.exit()`**：仅在玩家主动点击明确可见的 CTA（如 Install / Download）按钮时调用：
   ```js
   window.ExitApi.exit();
   ```
   - **无参设计**：不传商店 URL，目标商店页由 Google Ads App Campaign 绑定的应用 ID 决定；
   - **禁止多出口（Multiple Exits）与误用 `window.open()`**：Answer `9981650` 与 `h5validator` 均禁止多出口；`h5validator` 官方提示（`exit_api_script_error.html`）特别警告**不要将 `ExitApi.exit()` 嵌套在 `window.open()` 内**，否则会导致跳店失败；
   - **禁止混淆函数名**：压缩/混淆工具必须保留 `ExitApi.exit()` 明文字面量，避免静态校验器漏检。
3. **实时 `exitapi.js` 脚本核验记录**（2026-12-09 直接抓取 HTTP 200，1,390 bytes）：
   - 官方公开托管的 `exitapi.js` 是一个面向本地浏览器测试的轻量 stub（线上由 Google Ads 容器替换为真实原生桥接实现），其公开导出对象 `window.ExitApi` 包含：
     - `ExitApi.exit()`：本地调用会打开 `https://displayads-formats.googleusercontent.com/da/b/html5UploadAd.html`（显示 *"Success! If you've arrived at this page, you've successfully integrated the ExitAPI..."*）；
     - `ExitApi.close()` 与 `ExitApi.delayCloseButton(seconds)`（stub 内部上限钳位至 5 秒）：存在于实时脚本源码中，但**未在 Google Ads App Campaigns 公开帮助文档中作为推荐 API 说明**，业务代码不应依赖这两个未文档化方法实现自定义关闭逻辑。
   - 该 stub 同时会在缺失时填充 `window.FbPlayableAd.onCTAClick`、`window.playableSDK.openAppStore` 并劫持 `window.open` 指向同一测试页——这仅是 Google 的兼容兜底，正式接入仍应严格以 `ExitApi.exit()` 为唯一出口。
4. **生命周期与可见性**：Google Ads App Campaigns **不定义**专属的 `gameStart`/`gameClose` 或 `audioVolume` 回调，也**不适用** GAM 的 `clickTag`；可见性与前后台暂停/静音恢复统一监听标准浏览器 `document.visibilitychange` 与 `pagehide` / `pageshow` 事件。

### 4.2 引擎无关：标准原生 HTML/JS 最小接入模板

任何自研或第三方游戏引擎（Cocos、PixiJS、Three.js、PlayCanvas、原生 Canvas）均可直接参考以下最小合规骨架打包 `index.html`：

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
  <meta name="ad.orientation" content="portrait,landscape">
  <title>Playable Ad</title>
  <!-- 1. 静态字面量引入 Google 官方 ExitAPI（正式投放必填，禁止 JS 动态插入） -->
  <script type="text/javascript" src="https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js"></script>
  <style>
    html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #000; touch-action: none; }
    #game-root { position: relative; width: 100%; height: 100%; }
    #cta-btn { position: absolute; right: 24px; bottom: 32px; padding: 12px 24px; font-size: 16px; cursor: pointer; }
  </style>
</head>
<body>
  <div id="game-root">
    <canvas id="stage"></canvas>
    <button id="cta-btn" type="button">Install Now</button>
  </div>

  <script>
    (function () {
      // 2. 匿名源沙盒（仅 allow-scripts，无 allow-same-origin）安全存储封装：严禁裸调 localStorage
      var memoryStore = Object.create(null);
      function safeGetItem(key) {
        try { return window.localStorage.getItem(key); } catch (e) { return memoryStore[key] || null; }
      }
      function safeSetItem(key, value) {
        try { window.localStorage.setItem(key, String(value)); } catch (e) { memoryStore[key] = String(value); }
      }

      // 3. 若从 ZIP 相对路径加载图片并绘制到 Canvas，必须设置 img.crossOrigin = "anonymous"（Answer 12771973）
      //    （采用 single-html 内联 data: URI 时无需跨域头）

      // 4. 首交互前强制静音门控 + 标准页面可见性暂停/恢复（Google 无专属生命周期回调）
      var hasUserInteracted = false;
      var isContainerVisible = !document.hidden;

      function syncAudioAndSimulation() {
        var shouldRunAudio = hasUserInteracted && isContainerVisible;
        // 在此通知引擎音频总线静音/恢复，并在 !isContainerVisible 时暂停游戏主循环计时
      }

      window.addEventListener("pointerdown", function onFirstTouch() {
        hasUserInteracted = true;
        syncAudioAndSimulation();
      }, { once: true, passive: true });

      document.addEventListener("visibilitychange", function () {
        isContainerVisible = document.visibilityState === "visible";
        syncAudioAndSimulation();
      });
      window.addEventListener("pagehide", function () { isContainerVisible = false; syncAudioAndSimulation(); });
      window.addEventListener("pageshow", function () { isContainerVisible = !document.hidden; syncAudioAndSimulation(); });

      // 5. 全屏响应式视口重算
      function onViewportResize() {
        var w = (window.visualViewport && window.visualViewport.width) || window.innerWidth || document.documentElement.clientWidth;
        var h = (window.visualViewport && window.visualViewport.height) || window.innerHeight || document.documentElement.clientHeight;
        var isLandscape = w > h;
        // 驱动引擎 Canvas 尺寸与横竖屏布局重排
      }
      window.addEventListener("resize", onViewportResize);
      if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", onViewportResize);
      }
      onViewportResize();

      // 6. CTA 点击出口：保留明文字面量 ExitApi.exit()，勿包裹在 window.open() 中
      document.getElementById("cta-btn").addEventListener("click", function (ev) {
        ev.preventDefault();
        hasUserInteracted = true;
        if (window.ExitApi && typeof window.ExitApi.exit === "function") {
          window.ExitApi.exit();
        }
      });
    })();
  </script>
</body>
</html>
```

### 4.3 Adseed 双接入模式工程实践（`official-sdk` vs `browser-direct`）
由于官方 `exitapi.js` 在普通桌面/手机浏览器中会创建 `window.ExitApi` stub，点击 CTA 时默认打开 Google 官方成功提示页 `html5UploadAd.html` 而非客户真实商店链接，易导致非技术验收方误以为跳店失效。Adseed 在导出 `google` 时显式提供两个受约束选项（`config.storeRedirect`）：
- **`official-sdk`（默认，正式买量必选）**：`<head>` 静态写入 `exitapi.js`（`remote-loaded`）；启动时强校验 `ExitApi.exit` 可调用（断网缺失时以 `adapter_capability_missing` 明确报错，绝不静默降级直链）；CTA 直接调用 `ExitApi.exit()`。
- **`browser-direct`（实验性，仅供网页预览/直链验收）**：不生成远程 `exitapi.js` 标签（`host-optional`）；点击 CTA 时优先调用宿主提供的 `ExitApi.exit`，否则按 iOS / Android UA 打开包内 `storeDestination` 商店链接。界面与文件名须明确标注实验用途，**严禁直接用于 Google Ads 正式投放**（`h5validator` 会报 `Exit API Script` 失败，且线上无 `exitapi.js` 会被 Google 强加默认 Install 按钮或导致异常可点击行为）。

---

## 5. 创意内容与交互投放准则

- **首交互前严格静音（官方已核实）**：Answer `9981650` 与广告政策 *Misuse of ad features*（`adspolicy/14847686`）明确规定，音视频默认必须为关闭/暂停状态，在用户发生首次主动交互前严禁自动出声。
- **误导性界面与引导手指/光标红线（官方政策 + 生产实践）**：
  - **官方政策依据**：
    - *Misrepresentation — Misleading ad design*（`adspolicy/6020955`）：明确禁止不可用的伪按钮/输入框、暗示广告并未实际执行的误导性图标或箭头、仿冒系统通知/弹窗，以及让用户难以识别其为广告的设计；
    - *Editorial — Image quality*（`adspolicy/14848199`）：禁止频闪/剧烈闪烁的干扰画面，且规定光标/鼠标跟随动效**仅允许由用户主动触发并在 5 秒内停止**；
    - *Editorial — Misuse of ad features*（`adspolicy/14847686`）：禁止诱骗用户以为点击即可赢得游戏奖励或奖品的误导设计；`h5validator` 亦强调 `ExitApi.exit()` 须严格限定于清晰 CTA 按钮以规避 `"Trick to Click"` 处罚。
  - **生产实践建议**：由于上述政策机审与人审对“模拟系统光标/持续点击的假引导手指”极其敏感，为 Google 渠道建议关闭常驻手型/鼠标指针贴图，改用目标元素的高亮呼吸光圈、缩放脉冲或简短操作文字提示（如 `"Drag to merge"`）。在 Adseed 架构中，作品根部可通过只读渠道输入显式控制：
    ```ts
    const showGuideHand = ctx.host.channel !== 'google'
    ```
- **严禁自动跳店（No Auto-Redirect）**：禁止在倒计时结束、关卡结算或全屏透明遮罩上未经用户主动点击 CTA 就调用 `ExitApi.exit()`；每次 `ExitApi.exit()` 均须由用户点击明确可见的安装/下载按钮触发。
- **禁止自绘关闭按钮 & 预留系统角标安全区**：Google/AdMob 原生容器会在顶部/角落统一渲染关闭按钮（`X`）、倒计时与 `AdChoices / (i)` 广告标识。创意严禁自绘假关闭按钮或假倒计时，且四周边缘（建议顶部 ≥ 48px、四角 ≥ 40px）不得放置核心交互控件。

---

## 6. 数据上报与事件埋点

- **无创意内自定义埋点 SDK（官方已核实）**：Google Ads App Campaigns **不向 HTML5 创意暴露任何关卡进度、通关或自定义事件 JS API**，且严禁向第三方或自建服务器发起外部上报请求（触发 `"Invalid fourth party call"` / `4th party calls check`）。
- **官方计费与归因口径（Answer `9981650`）**：
  - **Engagement（有效互动）**：当用户**首次与 HTML5/Playable 广告交互或点击广告**时计入一次 Engagement；
  - **CPE 计费模式**：App Campaigns 中的 HTML5/Playable 广告按 **Cost Per Engagement（CPE，单次互动费用）** 计费；
  - **30 天安装归因窗口**：当用户在产生 Engagement 后的 **30 天内**安装应用，计为一次安装转化（Conversion）。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 自动化预检器（Validator）实现清单
开发内部渠道包预检工具时，针对 `google` 渠道包应依次执行以下检查：
1. **归档与计数检查**：后缀为 `.zip`，压缩包字节数 `<= 5,242,880`（超过 `5,000,000` 发出余量预警），内部**非目录文件数** `<= 512`，根目录存在 `index.html`，且 HTML 含 `<!DOCTYPE html>`、`<html>`、`<body>` 与 `<meta charset="UTF-8">`。
2. **路径与扩展名白名单检查**：遍历所有 ZIP Entry，拒绝含空格或非 `[A-Za-z0-9._/-]` 字符的路径；确认核心文件扩展名在 `css, gif, html, jpeg, jpg, js, png, svg` 集合内（采用 `single-html` 模式时仅含 `index.html` 1 个文件）；核验所有本地相对路径引用在 ZIP 内真实存在。
3. **HTML 头部与 ExitAPI 静态扫描**：解析 `index.html`，确认 `<head>` 存在 `<meta name="ad.orientation" ...>`（若使用 `ad.size` 则仅允许 `320×480` 或 `480×320`）；在默认 `official-sdk` 模式下确认 `<head>` 存在静态字面量 `<script ... src="https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js"></script>`，并在合并内联与外部 `.js` 后匹配到未注释的 `ExitApi.exit(` 字面量（且未被包裹在 `window.open(` 中）。
4. **违禁元素与沙盒崩溃扫描**：
   - **阻断级（Error）**：命中 `Enabler.js`、`cdn.ampproject.org`、`<amp-`、`<iframe>`/`<frame>`/`<frameset>`、`<meta name="productType" content="dynamic">`、无 `src` 属性的空 `<video>` 标签，或非 Google 托管的外部 `http(s)://` 资源引用；
   - **高危告警（Warning）**：未包裹 `try/catch` 的 `localStorage`/`sessionStorage`/`indexedDB`/`document.cookie` 访问、内联自闭合 SVG 标签（如 `<path />`）、非标准 SVG 标签（如 `<rdf:Description>`）、以及加载独立图片到 Canvas 未设置 `crossorigin="anonymous"`。

### 7.2 官方预览与真机测试方法（官方已核实）
1. **第一关：Google Ads HTML5 Validator（公开在线工具）**：
   - 访问 [`https://h5validator.appspot.com/adwords/asset`](https://h5validator.appspot.com/adwords/asset)，**先勾选 `"Select for App Campaigns"`**，再拖拽上传 `.zip`；
   - 核对全部 19 项检查（`Required Structure`、`Size & File Integrity`、`Policy Compliance`、`Creation Tools Compliance`）无 FAIL（注：`Asset preloading` 针对懒加载提示的 `[Recommended] WARN` 为性能优化建议，非阻断错误）；
   - 切换 **Validation mode** 点击 CTA 验证退出触发提示。**注意隐私**：该工具明确提示上传的测试包可通过链接公开访问，勿上传涉密未发布素材。
2. **第二关：本地匿名源沙盒预检（必做）**：
   - 因 `h5validator` 预览 iframe 带有 `allow-same-origin`，无法暴露 `localStorage` 崩溃与 Canvas 跨域问题；本地务必在 HTTP 服务下用 `<iframe sandbox="allow-scripts allow-popups" src="./index.html">`（严禁 `allow-same-origin`）打开测试，核验首屏无 `SecurityError`、旋转/缩放响应正常，且点击 CTA 弹出官方 `html5UploadAd.html` 成功页。
3. **第三关：Google Ads 后台资产级实测**：
   - 在测试 App Campaign 广告组的 **Ads & assets -> HTML5** 上传 `.zip` 并观察审核状态；点击资产预览测试交互（预览会按预期拦截跳出至最终落地页），若预览白屏或报拒登，右键预览 -> **Inspect**，在 Chrome DevTools 的 **Console**（CSP 拦截）与 **Network**（第四方外链）面板定位问题。

### 7.3 真实生产踩坑总结与提审 Checklist
- [ ] **单 HTML 内联再压 ZIP**：避免 `.webp`、`.json`、`.atlas`、`.glb`、`.wasm` 等独立文件触发上传扩展名/MIME 拦截，同时天然避开匿名沙盒下的 Canvas `crossorigin` 坑。
- [ ] **静态 `<head>` 标签与明文 `ExitApi.exit()`**：确认 `exitapi.js` 未经 JS 动态注入（防止线上整面可点），且构建压缩/混淆工具未改写 `ExitApi.exit()` 字面量。
- [ ] **匿名沙盒存储兜底**：全局读写 `localStorage`/`sessionStorage`/`cookie`/`indexedDB` 均已包裹 `try / catch` 并降级至内存对象。
- [ ] **清理违禁标签与 SVG 元数据**：无 `<iframe>`、无空 `<video>`、无 `Enabler.js`、无 `<amp-*>`、无 `productType=dynamic`、无 `<rdf:Description>` 与内联自闭合 SVG 标签。
- [ ] **Google 渠道专属交互核验**：首交互前完全静音；隐藏常驻假光标/引导手后首屏视觉高亮与文案指引依然清晰；四角与顶部已预留系统关闭按钮与 `AdChoices` 安全区。

---

## 8. 待确认边界与官方参考资料

- **三层证据边界说明**：
  - **已从第一手官方公开文档 / 实时 SDK / 实时官方校验器核实（Grade A）**：
    - App Campaigns for Installs 专属适用范围（engagement / pre-registration / AMPHTML 不支持）、每广告组最多 20 个 HTML5 `.zip` 与配套文本/图片/视频规格（`9981650`、`17091671`、`6357595`）；
    - `.zip` 压缩包上限 5 MB（`12771973` 提及插屏容差可达 5.2 MB 并警告勿贴近上限）、文件数上限 512（文件夹不计入）、路径仅限 `[A-Za-z0-9._-]`、内容 UTF-8 编码、核心允许扩展名白名单与音视频/内嵌字体豁免细节（`9981650`、`12771973`、`1722096`）；
    - `ad.orientation` / `ad.size`（仅限 `320×480` 与 `480×320`）优先级与缺省竖屏回退、`<!DOCTYPE html>` 与显式闭合标签要求、禁 `Enabler.js` / `<iframe>` / 空 `<video>` / AMPHTML / `productType=dynamic` / 非法 SVG 标签（`9981650`、`12771973`）；
    - `<head>` 静态 `exitapi.js`（实测 HTTP 200 源码含 `ExitApi.exit()` / `close()` / `delayCloseButton()` 与 `html5UploadAd.html` 测试页）、省略 `exitapi.js` 追加默认 Install 按钮、JS 动态插入导致整面可点、仅 `allow-scripts` 无 `allow-same-origin` 沙盒、禁 Local Storage 与 Canvas `crossorigin="anonymous"`（`9981650`、`12771973`、`exitapi.js`）；
    - CPE 计费模式与 30 天 Engagement 后转化窗口（`9981650`），以及首交互前静音、禁止误导 UI 与光标动效 5 秒上限（`adspolicy/6020955`、`14848199`、`14847686`）；
    - `h5validator.appspot.com/adwords/asset` 实测活跃可用，具备 `"Select for App Campaigns"` 选项与 19 项校验逻辑。
  - **已由 Adseed 生产实践验证**：`single-html` 内联 Data URI 后封装单文件 ZIP 以彻底规避扩展名/路径/跨域坑；Google 渠道隐藏常驻假引导手降低政策拒登率；压缩构建保留 `ExitApi.exit()` 明文调用。
  - **待向 Google AM 或后台实测持续确认项**：
    1. Google Ads 后台在不同子版位/设备上除校验 `.zip` 压缩包大小外，是否存在未公开的解压后总内存或单图解码尺寸硬阈值；
    2. 实时 `exitapi.js` 中存在但未见于公开帮助文档的 `ExitApi.close()` 与 `ExitApi.delayCloseButton(seconds)` 在 AdMob 真实线上容器中的支持范围与政策合规边界（在官方公开文档明确支持前，业务严禁依赖）。
- **官方参考资料**：
  - [Google Ads Help — About HTML5/Playable ads for App campaigns](https://support.google.com/google-ads/answer/9981650?hl=en)
  - [Google Ads Help — Fix issues with HTML5 assets for App campaigns](https://support.google.com/google-ads/answer/12771973?hl=en)
  - [Google Ads Help — App campaigns specs and format requirements](https://support.google.com/google-ads/answer/17091671?hl=en)
  - [Google Ads Help — Uploaded display ads specifications（与标准展示 HTML5 规格对照）](https://support.google.com/google-ads/answer/1722096?hl=en)
  - [Google Ads Help — Fix error messages with Uploaded ads（与展示广告禁用 ExitApi 条款对照）](https://support.google.com/google-ads/answer/6335679?hl=en)
  - [Google Ad Manager Help — Traffic HTML5 creatives（与 GAM 规格对照）](https://support.google.com/admanager/answer/7046902?hl=en)
  - [Google Advertising Policies Help — Misrepresentation（Misleading ad design）](https://support.google.com/adspolicy/answer/6020955?hl=en)
  - [Google Advertising Policies Help — Image quality（Mousing effects & flashing）](https://support.google.com/adspolicy/answer/14848199?hl=en)
  - [Google Advertising Policies Help — Misuse of ad features（Audio/video default off）](https://support.google.com/adspolicy/answer/14847686?hl=en)
  - [Google Ads Official ExitAPI Script（实时远程 SDK）](https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js)
  - [Google Ads HTML5 Validator（实时官方在线校验器）](https://h5validator.appspot.com/adwords/asset)
