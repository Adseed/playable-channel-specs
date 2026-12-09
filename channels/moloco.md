---
channelId: "moloco"
displayName: "Moloco"
vendor: "Moloco (Moloco Ads)"
status: "active"
protocolFamily: "facebook-playable"
campaignContext:
  placementTypes: ["standalone-playable", "rewarded-video-iec", "interstitial-playable"]
  companionAssets:
    leadInVideoRequired: "depends-on-placement"
    thumbnailSidecarRequired: false
    notes: "Moloco Ads Manager 区分两条试玩上传路径：(1) 独立试玩（Standalone Playable）在 Creatives > HTML(Playable) 页签上传单个 .html/.htm 文件，无需前贴视频；(2) 视频互动尾卡（Interactive End Card, IEC）在 Creatives > Videos 页签先上传或导入前贴视频（.mp4，宽或高 >= 640px 推荐 >= 720px，24 FPS+，Help Center 标称 6-180s/<30s 自动循环至 60s，API/部分 Exchange 校验 6-100s，上传上限 450MB/API 300MB 自动转码至 <18MB，部分 Exchange 限 10MB），再于 End cards 区域选择 Upload -> End card type: Playable 上传单文件 .html（单个视频仅允许一种尾卡类型，CTV 不支持尾卡）。注意两项官方行为：一是 Dynamic Creative Assembly (DCA) 在符合条件的 Campaign 默认开启，可能自动将 IEC 作为 Standalone Playable 投放；二是自 2026-02-15 KST 起，受越南在线广告法规限制，经 Moloco SDK 在越南渲染的广告不展示任何 End card（含 IEC）。"
  testingTools:
    - name: "Moloco Ads Manager Preview (Eyeball Icon)"
      url: "https://help.moloco.com/hc/en-us/articles/24124525963799-Playable-and-Interactive-End-Card-IEC-creative-guide"
      usage: "在 Moloco Ads Manager (https://portal.moloco.cloud/) 的 HTML(Playable) 或 Videos 列表中点击素材右侧眼睛图标（Preview）打开预览面板，实际交互并点击 CTA 按钮；若 FbPlayableAd.onCTAClick() 接入成功，页面会弹出 \"{intended user action} action is working\"（如 \"Click action is working\"）确认提示。"
    - name: "Moloco Creative Lab App (iOS / Android)"
      url: "https://help.moloco.com/hc/en-us/articles/22553113373335-Test-your-creatives"
      usage: "在 Android (com.moloco.peeker) 或 iOS (App Store ID 6474686021) 真机安装 Moloco Creative Lab App，用 Moloco Ads Manager 账号登录，依次选择 Workplace -> Ad account -> 与测试机同系统的 App -> View Creatives，在 Playables 或 Videos-IEC 页签点击 Render 以真实 Moloco SDK 渲染验证（第三方 Exchange 实际表现可能略有差异），点击 View Logs 查看客户端与服务端测试事件日志。"
delivery:
  artifactFormat: "standalone-html"
  zipLayout: null
  entryFile: "<name>.html"
  requiredFiles: []
  headMeta: []
  headHostScripts: []
  rootConfigJson: null
  requiredInputs: []
  accessModes:
    - id: "fb-playable-single-html"
      default: true
      experimental: false
      description: "标准自助上传通道（UI: Upload HTML5 playable / API: asset_kind=FB_PLAYABLE_AD + PLAYABLE_AD_SOURCE_TYPE_URL）：单文件 Data-URI 压缩内联 HTML（.html / .htm，< 5 MB，严禁 .zip）+ 无参调用 FbPlayableAd.onCTAClick()，同时适用于 Standalone Playable 与 Video IEC"
    - id: "certified-partner-ad-tag"
      default: false
      experimental: false
      description: "认证第三方创意伙伴托管标签通道（UI: Upload playable ad tags / API: PLAYABLE_AD_SOURCE_TYPE_TAG）：仅面向 Moloco 官方认证伙伴（Tresensa/Liftoff、Spaceback、Craftsman Plus、Unity Playworks/Luna Playable、Playable Factory）生成的第三方托管标签"
packageLimits:
  officialMaxBytes: 5242880
  recommendedTargetBytes: 5000000
  sizeAccountingBasis: "single-html-bytes"
  maxFileCount: 1
  maxInlineScriptBytes: null
  allowedZipExtensions: null
  externalNetworkAllowed: false
  allowedExternalUrls: []
runtimeContract:
  adseedAdapterId: "facebook"
  sdkDependencyMode: "host-provided"
  remoteSdkUrl: null
  expectedGlobals: ["FbPlayableAd"]
  ctaMethod: "FbPlayableAd.onCTAClick()"
  storeUrlSource: "platform-backend"
  lifecycleSignals:
    ready: null
    started: null
    complete: null
    retry: null
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "document visibilitychange + window pagehide/blur/focus (Moloco 官方文档未定义专有 JS 生命周期回调)"
    audioVolume: null
    viewport: "window resize + CSS responsive layout (需同时适配 Portrait / Landscape 及手机、平板、桌面等多端分辨率)"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: "prohibited"
  customCloseButtonAllowed: false
  tutorialHandPolicy: "allowed"
validatorRules:
  requiredCodePatterns:
    - "FbPlayableAd\\.onCTAClick\\s*\\(\\s*\\)"
  forbiddenCodePatterns:
    - "\\bXMLHttpRequest\\b"
    - "mraid\\.js"
    - "FbPlayableAd\\.onCTAClick\\s*\\([^)\\s][^)]*\\)"
    - "\\b(?:window\\.|top\\.|self\\.|parent\\.|document\\.)?location(?:\\.href)?\\s*="
    - "\\b(?:window\\.|top\\.|self\\.|parent\\.|document\\.)?location\\.(?:assign|replace)\\s*\\("
    - "<(?:script|link|img|audio|video|source|iframe)[^>]+\\b(?:src|href)\\s*=\\s*[\"']https?:\\/\\/"
  notes: "Moloco Ads Manager 与 Campaign Management API (CreateCreative) 对自助上传的 FB-style 单文件 HTML 执行严格静态扫描与服务端校验（违背任一项即报错拒绝上传）：(1) 必须为单个 .html 或 .htm 文件且严格 < 5 MB，严禁 .zip；(2) 必须明文包含无参调用 FbPlayableAd.onCTAClick()（对应 API 错误码 CREATIVE_TYPE_MUST_CONTAIN_ON_CTA_CLICK 与 CREATIVE_ON_CTA_CLICK_CANNOT_HAVE_ARGUMENT，切勿传参或拆成可选链/call 间接调用）；(3) 源码（含内联引擎运行时与注释）严禁出现 XMLHttpRequest 对象、严禁包含 mraid.js、严禁任何外部网络/HTTP 动态资源引用、严禁 JavaScript 页面重定向。"
reviewRedLines:
  - "上传 .zip 压缩包（Moloco 官方 Checklist 明令禁止将广告文件压缩为 .zip 上传，只接收单个 Data-URI 内联的 .html / .htm 文件）"
  - "单文件 HTML 体积达到或超过 5 MB（官方要求 Less than 5MB；推荐控制在 5,000,000 bytes 以内以同时满足十进制与二进制口径）"
  - "HTML/JS 源码（含未摇树剔除的引擎加载器或注释）中出现 XMLHttpRequest 对象或 mraid.js 字符串（Moloco 官方 Checklist 明确禁止，上传即报错）"
  - "缺少无参明文调用 FbPlayableAd.onCTAClick()，或向其传入参数（API 直接报 CREATIVE_TYPE_MUST_CONTAIN_ON_CTA_CLICK / CREATIVE_ON_CTA_CLICK_CANNOT_HAVE_ARGUMENT），或使用 JavaScript 重定向"
  - "通过外部网络或 HTTP 请求动态加载资源、植入第三方统计/追踪脚本，或在创意内伪造应用商店页面、系统弹窗、假 UI 控件或自动触发下载（违反 Moloco Checklist 与 Content Policy）"
  - "自行绘制容器关闭按钮（标准 FB-style 试玩在 Moloco API 中声明为 CUSTOM_CLOSE_TYPE_NONE，关闭按钮由宿主/Exchange 渲染），或未配置点击前音频策略导致与目标 Exchange 音频限制冲突"
evidence:
  grade: "A"
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Moloco Help Center — Playable and Interactive End Card (IEC) creative guide"
      url: "https://help.moloco.com/hc/en-us/articles/24124525963799-Playable-and-Interactive-End-Card-IEC-creative-guide"
    - title: "Moloco Help Center — Creative settings (Standalone Playable & IEC upload)"
      url: "https://help.moloco.com/hc/en-us/articles/360049889974-Creative-settings"
    - title: "Moloco Help Center — Video creative guide (Companion video specs for IEC)"
      url: "https://help.moloco.com/hc/en-us/articles/7104841219095-Video-creative-guide"
    - title: "Moloco Help Center — Test your creatives (Moloco Creative Lab app)"
      url: "https://help.moloco.com/hc/en-us/articles/22553113373335-Test-your-creatives"
    - title: "Moloco Help Center — What is an Engaged Click?"
      url: "https://help.moloco.com/hc/en-us/articles/28409389453975-What-is-an-Engaged-Click"
    - title: "Moloco Help Center — Moloco Ads Manager release note (26.2.15 — Vietnam Moloco SDK end card restriction)"
      url: "https://help.moloco.com/hc/en-us/articles/38323036121623-Moloco-Ads-Manager-release-note-26-2-15"
    - title: "Moloco Help Center — Content policy"
      url: "https://help.moloco.com/hc/en-us/articles/11424083453975-Content-policy"
    - title: "Moloco Help Center — Automatically mix and match creative assets with Dynamic Creative Assembly (DCA)"
      url: "https://help.moloco.com/hc/en-us/articles/44058357352983-Automatically-mix-and-match-creative-assets-with-Dynamic-Creative-Assembly-DCA"
    - title: "Moloco Ads Developer Docs — Campaign Management API Guide"
      url: "https://developer.moloco.cloud/docs/campaign-management-api"
    - title: "Moloco Ads Developer Docs — CreateCreative API Reference"
      url: "https://developer.moloco.cloud/reference/dspapi_createcreative-1"
---

# Moloco 渠道投放规范与工程实践（`moloco`）

## 1. 渠道定位与投放版位

**Moloco（Moloco Ads / 原 Moloco Cloud DSP）** 是面向移动应用增长的机器学习程序化广告平台（DSP），聚合对接多家第三方广告交易市场（Ad Exchanges，如 Google AdX、Samsung、Kakao 等）以及 Moloco 自有 SDK 流量。在互动广告形态上，Moloco 官方同时支持**独立试玩广告（Standalone Playable）**与**视频后互动尾卡（Interactive End Card, IEC）**两大类型，主要用于游戏类应用，也逐步扩展至泛消费类应用。

### 投放版位与后台上传路径差异（Standalone Playable vs Video + IEC）

同一份符合 Moloco 规格的单个 `.html` / `.htm` 文件既可用于独立试玩，也可作为视频后的 IEC，但在 **Moloco Ads Manager**（`https://portal.moloco.cloud/`）及 **Campaign Management API** 中的挂载入口与配套素材要求不同：

| 投放形态 | 后台上传路径（`Creatives > Create`） | API 对应模型（`CreateCreative`） | 配套前贴视频与关键特性 |
| --- | --- | --- | --- |
| **独立试玩（`standalone-playable` / `interstitial-playable`）** | 进入 **`HTML(Playable)`** 页签 → 点击 `Upload` → 选择 **`Upload HTML5 playable (".html" file)`**（或 `Import` 复用已有试玩）；右侧齿轮图标配置点击前音频开关，眼睛图标可预览 | `type: "RICH_CUSTOM_HTML"`，`rich_custom_html.playable_ad_source.type: "PLAYABLE_AD_SOURCE_TYPE_URL"` | **无需前贴视频**，由交互式 Demo 独立构成 |
| **视频互动尾卡（`rewarded-video-iec`）** | 进入 **`Videos`** 页签 → 在 `Videos` 栏上传/导入前贴 `.mp4` 视频 → 在下方 `End cards` 栏点击 `Upload` → 将 `End card type` 选为 **`Playable`** → 点击 `Next` → 选择 **`Upload HTML5 playable (".html" file)`**（或 `Import` 复用已有 IEC） | `type: "VIDEO"`，`video.playable_endcard`（复用同一 `dspCreativeRichCustomHtmlSrc` 结构，与 `companion_images` / `dynamic_html_endcard` 互斥） | **必须绑定前贴视频**（单条视频只能配置一种尾卡类型；CTV 产品视频不支持尾卡） |

> **2026 年官方文档新增的 3 项关键投放行为**：
> 1. **Dynamic Creative Assembly（DCA，默认开启）**：Moloco 官方在《Automatically mix and match creative assets with Dynamic Creative Assembly (DCA)》中说明，DCA 目前处于开放 Beta 且在符合条件的 Campaign **默认开启**，会自动重排同一 Ad Group 内的活跃素材——**包含将已上传的 IEC 自动作为 Standalone Playable 单独投放**，以及重新组合视频与尾卡。因此，IEC 创意最好具备无需依赖前贴视频也能秒懂的独立可玩性；若品牌审核不允许自动组合，需联系 Moloco 代表关闭 DCA 或将素材分入不同 Ad Group。
> 2. **FormatFill（自动生成互动广告）**：在 `Videos` 或 `HTML(Playable)` 页签点击 `Generate`，可将现有视频/图片快速转为模板化互动广告（标题按 `{title}_generated.html` 命名）以补齐格式覆盖。
> 3. **越南地区法规特例（自 2026-02-15 KST 生效）**：依据越南政府最新在线广告监管法规，经 **Moloco SDK** 渲染并投放给越南用户的广告，**不再渲染任何 End card（含图片尾卡与 IEC）**，仅展示主素材；视频“跳过”按钮改为 5 秒内出现的单击“关闭（Close）”按钮，且不再支持 iOS Auto StoreKit 与 Android StoreKit 渲染广告（仍可展示 SKOverlay）。

---

## 2. 交付包规格与大小口径

### 2.1 自助上传标准通道（单文件 HTML5，严禁 `.zip`）

Moloco 官方《Playable and Interactive End Card (IEC) creative guide》与《Campaign Management API Guide》对自助上传（`Upload HTML5 playable (".html" file)` / API `asset_kind: "FB_PLAYABLE_AD"`）作出如下硬性规定：

- **文件格式**：仅接收单个 **HTML5 文件（`.html` 或 `.htm`）**。
- **严禁 `.zip` 压缩包**：官方 Checklist 明确规定 **`Ad file must not be compressed into .zip format for upload`**；上传多文件 `.zip`（如 `facebook-zip` 产物）会被直接拒收。
- **体积上限**：严格 **小于 5 MB（Less than 5MB）**；API 上传会话表同样标注 `FB_PLAYABLE_AD` 上限为 **`5MB`**。为同时稳妥通过二进制 MiB（`5,242,880 bytes`）与十进制 MB（`5,000,000 bytes`）边界检查，建议工程目标控制在 **`≤ 5,000,000 bytes`**。
- **全量 Data-URI 压缩内联**：声音、图片、样式、脚本等全部资源必须在上传前通过 **Data URI** 压缩内联至单个 HTML 文件中，不允许拆分为外部子文件。
- **文件名与字符集规则**：Moloco 官方 Help Center 与 API 文档**未公布**针对 `.html` 文件名的强制 ASCII-only 字符集限制（Ads Manager 上传界面的 `Title format` 可选 `File name with extension`、`File name without extension` 或 `Custom`；仅 Creative Group 层的 `MMP report group ID` 限制为英文字母、数字、下划线与连字符）。工程实践中仍推荐使用纯 ASCII 无空格短文件名（如 `index.html`），避免跨系统/API 转义异常。

### 2.2 官方 Checklist 禁用项与边界核对

在 Moloco Ads Manager 上传阶段，以下任一要求不满足都会直接弹窗报错拒绝上传：

| 检查维度 | 官方一手文档定性 | 说明 |
| --- | --- | --- |
| **`XMLHttpRequest` 对象** | **明令禁止（Error）** | 官方 Checklist 原文：`The standalone playable or IEC must not include the JavaScript object XMLHttpRequest.` |
| **`mraid.js`** | **明令禁止（Error）** | 官方 Checklist 原文：`The standalone playable or IEC must not include mraid.js.`（详见第 4 节：由 Moloco 后端自行注入 MRAID 包装层） |
| **外部网络引用 / HTTP 动态加载** | **明令禁止（Error）** | 官方 Checklist 原文：`must not make any external references such as dynamic asset loading through an external network and HTTP requests.` |
| **JavaScript 页面重定向** | **明令禁止（Error）** | 官方 Checklist 原文：`Ad file assets must not include JavaScript redirect.` |
| **`.zip` 打包上传** | **明令禁止（Error）** | 官方 Checklist 原文：`Ad file must not be compressed into .zip format for upload.` |
| **`<iframe>` 标签** | **未单独点名禁用，但严禁加载外链** | Moloco 官方文档未出现禁止 `<iframe>` 的单独条款；但任何指向外部 `http(s)://` 地址的 `<iframe>` 都会违反“禁止外部引用与 HTTP 请求”红线，实际自包含试玩亦无需使用 `<iframe>` |

### 2.3 认证第三方创意伙伴托管通道（`Upload playable ad tags`）

Moloco Ads Manager 的上传弹窗及 `CreateCreative` API 同时提供另一条面向认证第三方伙伴的托管标签路径（UI：**`Upload playable ad tags`**；API：`playable_ad_source.type = "PLAYABLE_AD_SOURCE_TYPE_TAG"`），仅适用于 Moloco 官方列出的 5 家合作服务商生成的托管标签：
- **Tresensa**（现属 Liftoff）
- **Spaceback**
- **Craftsman Plus**
- **Unity Playworks（Luna Playable）**
- **Playable Factory**

> *说明*：所有自研、代理商自制或普通工具导出的本地 HTML5 试玩，均走标准单文件 `< 5 MB` `.html` / `.htm` 上传通道，不可混用第三方托管标签通道。另据《What is an Engaged Click?》官方 FAQ，经 Luna Labs 导出的 IEC 与 Standalone Playable 目前暂不支持 Engaged Click 日志级数据。

---

## 3. 方向、视口与附属文件

### 3.1 方向与多设备分辨率适配

- **强制同时支持横竖屏（Both portrait and landscape）**：Moloco 官方规格表明确要求单个 HTML 必须同时适配竖屏（Portrait）与横屏（Landscape）。
- **多终端分辨率兼容**：官方明确要求兼容多种设备（**mobile phone, tablet, desktop, etc.**），需通过 `window.resize` 与响应式 CSS 动态布局，不可写死单一宽高比。

### 3.2 附属文件与前贴伴随视频规格（Video + IEC）

- **零额外侧车文件**：无需 `config.json`，无需随包缩略图文件，亦**严禁**在 `<head>` 中声明 `<script src="mraid.js"></script>`。
- **前贴伴随视频规格（仅 Video + IEC 需要）**：根据 Moloco 官方《Video creative guide》《Troubleshoot creatives》及 `CreateCreative` API 文档，IEC 所挂载的前贴视频须满足：
  - **格式**：仅支持 `.mp4`（API 错误码 `CREATIVE_INVALID_VIDEO_SRC_EXTENSION`）。
  - **方向**：支持横屏（任意比例）、竖屏（任意比例）或方形（`1:1`）；官方建议每个 Campaign 至少同时准备竖屏与横屏视频。*（注：与静态 Image end card 需要同方向图片匹配不同，Playable/IEC HTML 本身须双方向自适应。）*
  - **最低分辨率**：宽或高至少一边 `≥ 640px`，官方推荐 `≥ 720px`（如 `640x360px`、`720x1280px`）。
  - **帧率**：`24 FPS+`。
  - **时长**：Help Center 标称 `6–180 秒`（推荐准备 `16–30s`、`31–60s`、`61–120s` 多时长版本；**短于 30 秒的视频会自动循环播放至 60 秒**以扩大库存覆盖）。需特别注意：《Troubleshoot creatives》与 API 错误码 `CREATIVE_VIDEO_SRC_LENGTH_NOT_IN_LIMIT` 提示部分 Exchange/API 校验时长上限为 **`6–100 秒`**，且 **Samsung Exchange** 对视频有独立要求（Native video `6–30s` 16:9/9:16；Interstitial video `16–30s` 9:16）。因此面向 IEC 的通用前贴视频建议控制在 **`16–30 秒`**（且不超过 `100 秒`）。
  - **体积**：Ads Manager 上传上限 `450 MB`（API Schema 标注转码前 `300 MB`），上传后由平台自动转码至 **`< 18 MB`**；部分 Exchange 对视频上限更严（《Troubleshoot creatives》列明 `Max. 10MB`）。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 为什么 Moloco 采用无参 `FbPlayableAd.onCTAClick()`（及后端 MRAID 包装机制）

Moloco 的 Campaign Management API 文档（`CreateCreative` 响应体与 `dspCreativeRichCustomHtmlSrc` Schema）揭示了 Moloco 试玩运行时的底层机制：

1. **上传端采用无参 Facebook 协议**：广告主上传的单个 HTML 必须遵循无参 `FbPlayableAd.onCTAClick()`，且**严禁自行包含 `mraid.js`**。Moloco 服务端会直接执行静态校验：
   - 缺失 `FbPlayableAd.onCTAClick` → 报错 `CREATIVE_TYPE_MUST_CONTAIN_ON_CTA_CLICK`（*`FbPlayableAd.onCTAClick must be contained.`*）
   - 传入了任何参数 → 报错 `CREATIVE_ON_CTA_CLICK_CANNOT_HAVE_ARGUMENT`（*`FbPlayableAd.onCTAClick must be inserted without an argument.`*）
   - 存在不允许的代码或来源值 → 报错 `CREATIVE_TYPE_NOT_ALLOWED_VALUE_IN_PLAYABLE_AD_SOURCE`
2. **投放端由 Moloco 后端自动注入 MRAID2 包装**：创意入库后，Moloco 服务端自动将广告主上传的 FB-style HTML 包装生成只读的 `entry_html`（由 Moloco 统一注入 `<script src="mraid.js">` 及 `FbPlayableAd` 桥接层），并以 `flags: ["MRAID2"]`、`use_custom_close: "CUSTOM_CLOSE_TYPE_NONE"` 下发到各下游 Ad Exchange 与 Moloco SDK。
3. **商店跳转链接完全由平台后台接管**：创意内不需要也不允许向 `onCTAClick()` 传递 App Store / Google Play 链接，亦不可使用 `mraid.open()`、`window.location` 重定向或外链跳转；实际落地页与 MMP 点击归因追踪链接由 Moloco Ads Manager 的 App 与 Tracking Link 配置统一绑定。

#### 生命周期与音频控制约定

- **可见性生命周期**：Moloco 官方文档**未定义**专有的 JS 生命周期全局回调（如 Mintegral 的 `gameStart`/`gameClose`）。创意应使用标准 Web 生命周期事件 `document.visibilitychange` 以及 `window` 的 `pagehide` / `blur` / `focus` 来挂起渲染循环与静音音频，并监听 `window.resize` 重排横竖屏与多终端布局。
- **点击前音频策略（Wheel/Gear 开关与 `auto_play_audio`）**：
  - 在 Moloco Ads Manager 的 `HTML(Playable)` 列表点击素材旁的**齿轮（wheel）图标**，可显式设置“是否在用户点击广告前开始播放音频”；在 Campaign Management API 中对应必填字段 `html_requirement_attributes.auto_play_audio`（`AUTO_PLAY_AUDIO_TYPE_MUTED` / `AUTO_PLAY_AUDIO_TYPE_AUTO_PLAY` / `AUTO_PLAY_AUDIO_TYPE_CONTROLLABLE`，未设置会触发 `CREATIVE_TYPE_AUTO_PLAY_AUDIO_ATTRIBUTE_INVALID`）。
  - Moloco 在竞价阶段会根据该属性过滤不兼容的 Exchange 库存；因此从最大化可竞流量与兼容 iOS/Android WebView 自动播放限制出发，**工程实现与后台配置均推荐默认保持点击前静音（`AUTO_PLAY_AUDIO_TYPE_MUTED`），在首次用户交互后再解锁播放音频**。

### 4.2 引擎无关：标准原生 HTML/JS 最小接入模板

Moloco 官方指南提供两种等效的 CTA 绑定方式：通过 `addEventListener('click', ...)` 调用 `FbPlayableAd.onCTAClick()`（Option #1），或通过 `<button onclick="FbPlayableAd.onCTAClick()">` 内联调用（Option #2）。

以下自包含单文件 HTML 模板严格满足 Moloco 全部官方 Checklist（明文无参 `FbPlayableAd.onCTAClick()`、零禁用标识符、零外部请求、零页面重定向、双方向与多端自适应、首交互前静音及标准页面可见性挂起）：

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <title>Playable Ad - Moloco</title>
  <!-- 所有样式、脚本与媒体资源均须内联为 Data URI，不引入任何外部脚本或宿主桥文件 -->
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #111827;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    #stage {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      box-sizing: border-box;
      padding: max(24px, env(safe-area-inset-top)) 24px max(24px, env(safe-area-inset-bottom)) 24px;
      gap: 20px;
    }
    #stage[data-orientation="landscape"] {
      flex-direction: row;
      gap: 40px;
    }
    #gameplay {
      padding: 20px 28px;
      border-radius: 16px;
      background: #1f2937;
      font-size: 18px;
      cursor: pointer;
    }
    #ctaButton {
      padding: 14px 36px;
      font-size: 18px;
      font-weight: 700;
      color: #ffffff;
      background: #3b82f6;
      border: none;
      border-radius: 999px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div id="stage">
    <div id="gameplay" role="button" tabindex="0">Tap to play interactive demo</div>
    <button id="ctaButton" type="button">Install Now</button>
  </div>

  <script>
    (function () {
      var stageEl = document.getElementById('stage');
      var gameplayEl = document.getElementById('gameplay');
      var ctaBtn = document.getElementById('ctaButton');
      var hasInteracted = false;
      var isVisible = !document.hidden;

      function syncAudioState() {
        var shouldPlay = hasInteracted && isVisible;
        // 在此控制内联 Base64 解码后的 WebAudio AudioContext suspend/resume
        // 音频/二进制 Data URI 请用 atob() -> Uint8Array -> decodeAudioData 纯内存解码
        void shouldPlay;
      }

      // 1. 横竖屏及手机/平板/桌面多分辨率自适应
      function updateLayout() {
        var orientation = window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
        stageEl.setAttribute('data-orientation', orientation);
      }
      window.addEventListener('resize', updateLayout);
      updateLayout();

      // 2. 标准 Web 可见性与切后台挂起控制
      function setVisible(nextVisible) {
        isVisible = nextVisible;
        syncAudioState();
      }
      document.addEventListener('visibilitychange', function () {
        setVisible(document.visibilityState === 'visible');
      });
      window.addEventListener('pagehide', function () { setVisible(false); });
      window.addEventListener('blur', function () { setVisible(false); });
      window.addEventListener('focus', function () { setVisible(!document.hidden); });

      // 3. 试玩内交互（触发后解锁音频；Moloco 平台自动记录 Engaged Click，无需自发网络打点）
      gameplayEl.addEventListener('pointerdown', function () {
        if (!hasInteracted) {
          hasInteracted = true;
          syncAudioState();
        }
        gameplayEl.textContent = 'Great move! Ready to install?';
      });

      // 4. Moloco 唯一标准 CTA 跳转：保留明文、无参的 FbPlayableAd.onCTAClick()
      ctaBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        if (!hasInteracted) {
          hasInteracted = true;
          syncAudioState();
        }
        if (typeof FbPlayableAd !== 'undefined' && typeof FbPlayableAd.onCTAClick === 'function') {
          FbPlayableAd.onCTAClick();
        } else if (typeof console !== 'undefined' && console.info) {
          // 离线桌面浏览器无宿主对象时仅输出调试日志，不在生产包中硬编码外链或页面跳转
          console.info('[Moloco Preview] FbPlayableAd.onCTAClick() called');
        }
      });
    })();
  </script>
</body>
</html>
```

### 4.3 工程打包与适配器实现要点

- **禁止拆解或混淆 CTA 调用**：部分跨渠道适配器可能写成可选链加 `.call`（如 `const fn = window.FbPlayableAd?.onCTAClick; fn.call(window.FbPlayableAd)`）。此类写法会导致产物中缺失明文 `FbPlayableAd.onCTAClick()`，存在触发 Moloco 服务端静态扫描报错（`CREATIVE_TYPE_MUST_CONTAIN_ON_CTA_CLICK` / `CREATIVE_ON_CTA_CLICK_CANNOT_HAVE_ARGUMENT`）的风险。面向 Moloco 打包的适配器务必直接输出明文、无参的 `FbPlayableAd.onCTAClick()`。
- **切勿在源码注释中写入禁用关键字**：Moloco 静态扫描器若做纯文本/词法匹配，连注释中的 `XMLHttpRequest` 或 `mraid.js` 也可能命中拦截，构建阶段应自动剥离注释并做全文正则断言。

---

## 5. 创意内容与交互投放准则

基于 Moloco 官方《Playable and Interactive End Card (IEC) creative guide》与《Content policy》：

- **互动体验与引导建议（官方内部数据分析结论）**：
  - 游戏类应用建议提供动态、多选项的沉浸式互动（例如高速拖拽角色、点击/选择分支推进等）；
  - 使用清晰的视觉组件引导玩法（**官方明确允许并推荐使用手指引导图标**指示下一步点击位置）；
  - **尽量减少文字元素**，尤其是面向全球多地区投放时；
  - 保证互动体验有足够时长，让用户能够充分探索应用或游戏的核心玩法，而非点击一下立刻强跳商店。
- **兼顾 IEC 被 DCA 自动转为独立试玩的场景**：
  - 鉴于 Moloco 默认开启 **DCA**，已上传的 IEC 可能会被系统独立抽离作为 Standalone Playable 展示。因此设计 IEC 时既要做到首帧直入高爽感交互，也应保证**即便用户未观看前贴视频也能立刻看懂目标与操作**。
- **严禁欺骗性 UI、伪造商店与自动跳店（Content Policy 红线）**：
  - Moloco《Content policy》的 Scam 与隐私条款明令禁止：伪造 Apple App Store / Google Play 商店页面、伪装系统告警弹窗（如病毒/存储已满提示）、将非交互元素伪装成欺骗性 UI 或过度诱导动画骗取点击、点击广告时擅自发起自动下载、以及在创意内收集个人身份信息（PII）。
  - 严禁无交互倒计时自动调用 `FbPlayableAd.onCTAClick()`。
- **禁止自绘关闭按钮**：
  - 广告关闭按钮、倒计时及隐私角标由 Moloco SDK 与下游 Exchange 容器统一绘制（标准 FB-style 试玩对应 `CUSTOM_CLOSE_TYPE_NONE`），四角须预留足够安全区避免核心按钮被遮挡。

---

## 6. 数据上报与事件埋点

- **无创意内自定义埋点 JS API**：Moloco 未向自助上传的 HTML5 试玩开放关卡进度上报 JS 接口；同时由于严禁 `XMLHttpRequest` 与外部 HTTP 请求，绝不可自行埋入任何第三方网络打点脚本。
- **平台自动互动指标 —— Engaged Click（深度互动点击）**：
  - **定义**：当用户在 Standalone Playable 或 IEC 中点击互动、但**尚未跳转到应用商店或拉起 App** 时，Moloco 自动记录一次 **Engaged Click**。
  - **归因与报表**：Moloco 通过点击追踪链接（Click Tracking Link）发送 Engaged Click，沿用与点击转化相同的归因窗口设置；在 Moloco Ads Manager 的 Overview 页面与 Report 页签可查看 Views / **Engaged Clicks** / Clicks 指标。
  - **官方披露的适用范围与限制**：
    1. 仅支持 Android 与 iOS 的 **User Acquisition（UA）** 买量活动，且仅支持 IEC 与 Standalone Playable 格式；
    2. 代理商（Agency）客户无法获取原始日志级（Log-level）Engaged Click 数据，仅可联系 Moloco 代表获取汇总（Aggregate）报表；
    3. 经 **Luna Labs（Unity Playworks）** 导出的 IEC 与 Standalone Playable 目前暂不支持 Engaged Click 日志级数据，直接上传标准单文件 `.html` 则原生支持。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检规则（Validator Rules）

| 检查项 | 级别 | 判定标准 |
| --- | --- | --- |
| **单文件扩展名与体积** | Error | 必须为单个 `.html` 或 `.htm` 文件（严禁 `.zip`），文件大小严格 `< 5,242,880` bytes（推荐 `≤ 5,000,000` bytes） |
| **无参 CTA 桥接明文存在** | Error | 源码必须匹配 `FbPlayableAd\.onCTAClick\s*\(\s*\)`，且严禁匹配带参调用 `FbPlayableAd\.onCTAClick\s*\([^)\s][^)]*\)` |
| **禁用关键字与外链扫描** | Error | 源码全文（含内联引擎运行时与注释）严禁命中 `\bXMLHttpRequest\b`、`mraid\.js`、JS 重定向赋值/调用（`location =` / `location.href =` / `location.assign(` / `location.replace(`）及外部 `http(s)://` 标签资源引用 |
| **前贴伴随视频（仅 IEC）** | Warning/Error | `.mp4` 格式，宽或高 `≥ 640px`（推荐 `≥ 720px`），`24 FPS+`，推荐 `16–30s`（兼容 `6–100s` 及 Samsung 规则），转码后关注 `< 18 MB` / Exchange `≤ 10 MB` 上限 |

### 7.2 官方预览与真机测试工具全流程

1. **第一步：Moloco Ads Manager 网页预览（验证上传合规与 CTA 信号）**
   - 登录 [Moloco Ads Manager](https://portal.moloco.cloud/)，在 `HTML(Playable)` 或 `Videos` 上传界面点击素材旁的**眼睛图标（Preview）**；
   - 在右侧预览面板内操作试玩并点击 CTA 按钮，确认弹出 **`"{intended user action} action is working"`**（官方示例弹窗为 `portal.moloco.cloud says: Click action is working`）；若未弹出，检查 `FbPlayableAd.onCTAClick()` 是否被正确绑定或被透明遮罩拦截。
   - 在 `HTML(Playable)` 列表点击素材旁的**齿轮（wheel）图标**，核对点击前音频播放设置与创意自身行为一致。
2. **第二步：Moloco Creative Lab App 真机 SDK 验证（验证渲染与事件日志）**
   - 在测试真机安装 **Moloco Creative Lab** App：
     - Android：[Google Play (`com.moloco.peeker`)](https://play.google.com/store/apps/details?id=com.moloco.peeker)
     - iOS：[Apple App Store (`id6474686021`)](https://apps.apple.com/us/app/creative-lab/id6474686021)
   - 使用 Moloco Ads Manager 账号登录，依次选择 `Workplace` → `Ad account` → 目标 `App`（仅显示与当前手机 OS 一致的应用）→ 点击 **View Creatives**；
   - 切换至 **Playables** 或 **Videos-IEC** 页签（该 App 当前仅支持测试 `Videos`、`Videos-IEC` 与 `Playables` 三类），点击目标素材旁的 **Render** 进行真机渲染与交互验收；
   - 测试完成后点击 **View Logs**，核查 App 端与 Moloco 服务端记录的测试事件日志。
   - *官方提示*：Creative Lab 使用 **Moloco SDK** 渲染素材，不同第三方 Ad Exchange 容器中的实际显示效果可能存在差异。

### 7.3 真实工程踩坑总结

1. **游戏引擎/音频库内残留的死代码 `XMLHttpRequest` 导致上传直接拒收**
   许多 HTML5 引擎（如 Cocos Creator、PixiJS、Three.js、Howler.js）的默认加载器即便在读取内联 `data:` URI 时也会引用 `XMLHttpRequest`。只要最终 `.html` 产物中出现 `XMLHttpRequest` 标识符，即命中 Moloco Checklist 第一条被上传器拒收。**解决方案**：单文件内联解码改用纯内存 `atob()` → `Uint8Array` / `Blob` + `AudioContext.decodeAudioData` / `Image.src`，并在打包后用正则确认 `XMLHttpRequest` 出现次数为 0。
2. **切勿拿 `facebook-zip` 或通用 MRAID 包直接上传 Moloco**
   - `facebook-zip` 因 `.zip` 扩展名直接被拒；
   - 通用 MRAID 包既含被禁的 `mraid.js`，又缺少 `FbPlayableAd.onCTAClick()`，会被双重拦截。
3. **可选链/反射封装 CTA 触发服务端校验失败**
   若打包产物把 `FbPlayableAd.onCTAClick()` 改写为 `window.FbPlayableAd?.onCTAClick` 再 `.call(...)`，静态扫描器可能判定缺失 `FbPlayableAd.onCTAClick()`。必须在入口适配器直接保留明文无参调用 `FbPlayableAd.onCTAClick()`。
4. **注意审查状态中的 `Limited`（部分 Exchange 拒审）**
   根据《Creative review status on Moloco Ads Manager》，即使 Moloco 内部审核通过（`Approved`，通常需 1–3 个工作日），各下游 Ad Exchange 仍会独立复审；若部分 Exchange 拒审（例如 AdX、Samsung、Kakao 的特定语言、类目或体积限制），素材会显示为 `Limited`，需对照《Troubleshoot creatives》排查。

### 7.4 提审前自检 Checklist

- [ ] 交付物为单个 `.html` 或 `.htm` 文件（绝非 `.zip`），所有资源已 Data-URI 内联，文件大小严格 `< 5 MB`（推荐 `≤ 5,000,000` bytes）
- [ ] 已与买量优化师对齐上传入口：独立试玩走 `HTML(Playable)`，视频尾卡走 `Videos > End card type: Playable`（且前贴 `.mp4` 符合伴随视频规格）
- [ ] 已确认是否受 **DCA 默认开启**（IEC 可能被自动转为独立试玩）及 **越南 Moloco SDK 无尾卡法规** 影响
- [ ] 全文检索打包后的 `.html`（含注释与引擎代码），确认 `XMLHttpRequest` = 0、`mraid.js` = 0、JS 重定向 = 0、外部 `http(s)://` 资源引用 = 0
- [ ] CTA 按钮明文调用无参 `FbPlayableAd.onCTAClick()`，无传参、无混淆、无自动跳店
- [ ] 横屏、竖屏及手机/平板/桌面比例均自适应，首交互前静音并与后台齿轮（`auto_play_audio`）设置对齐，切后台时静音挂起
- [ ] 在 Moloco Ads Manager 预览器点击 CTA 弹出 `action is working` 提示，并在 **Moloco Creative Lab App** 真机 `Render` 与 `View Logs` 通过

---

## 8. 待确认边界与官方参考资料

- **需结合具体投放场景与 AM / 后台核对的边界项**：
  1. **下游子 Exchange 叠加限制**：Moloco 审核通过后，AdX、Samsung、Kakao、Naver 等下游 Exchange 会独立复审（`Limited` 状态）；若目标投放强依赖特定 Exchange 或国家，需核对对应 Exchange 指南的附加规格（如视频 10 MB / 30s 上限、语言限制等）。
  2. **越南地区非 Moloco SDK 流量与 DCA 开关**：越南地区取消 End card 明确适用于 **Moloco SDK** 流量；若需控制 IEC 不被 **DCA** 自动拆分为独立试玩，需在 Campaign Details 确认 `DYNAMIC CREATIVES` 状态或联系 Moloco 代表关闭。
  3. **上传器对读操作 `window.location` / `fetch('data:...')` 的精确词法边界**：Moloco 官方公开文档未公开上传静态扫描器的完整源码规则清单（仅公开了 Checklist 条目与 API 错误码）；若构建产物含只读 `window.location.href` 或 `fetch` 读取 `data:` URI，建议上线前直接在 Moloco Ads Manager 实测上传验收。
- **官方参考资料（均已直接抓取核验）**：
  - [Moloco Help Center — Playable and Interactive End Card (IEC) creative guide](https://help.moloco.com/hc/en-us/articles/24124525963799-Playable-and-Interactive-End-Card-IEC-creative-guide)
  - [Moloco Help Center — Creative settings](https://help.moloco.com/hc/en-us/articles/360049889974-Creative-settings)
  - [Moloco Help Center — Video creative guide](https://help.moloco.com/hc/en-us/articles/7104841219095-Video-creative-guide)
  - [Moloco Help Center — Test your creatives (Moloco Creative Lab)](https://help.moloco.com/hc/en-us/articles/22553113373335-Test-your-creatives)
  - [Moloco Help Center — What is an Engaged Click?](https://help.moloco.com/hc/en-us/articles/28409389453975-What-is-an-Engaged-Click)
  - [Moloco Help Center — Moloco Ads Manager release note (26.2.15)](https://help.moloco.com/hc/en-us/articles/38323036121623-Moloco-Ads-Manager-release-note-26-2-15)
  - [Moloco Help Center — Content policy](https://help.moloco.com/hc/en-us/articles/11424083453975-Content-policy)
  - [Moloco Help Center — Automatically mix and match creative assets with Dynamic Creative Assembly (DCA)](https://help.moloco.com/hc/en-us/articles/44058357352983-Automatically-mix-and-match-creative-assets-with-Dynamic-Creative-Assembly-DCA)
  - [Moloco Ads Developer Docs — Campaign Management API Guide](https://developer.moloco.cloud/docs/campaign-management-api)
  - [Moloco Ads Developer Docs — CreateCreative API Reference](https://developer.moloco.cloud/reference/dspapi_createcreative-1)
