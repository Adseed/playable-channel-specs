---
channelId: "vungle"
displayName: "Vungle"
vendor: "Liftoff Monetize (formerly Vungle)"
status: "active"
protocolFamily: "vungle-postmessage"
campaignContext:
  placementTypes: ["standalone-playable", "rewarded-video-iec", "interstitial-playable"]
  companionAssets:
    leadInVideoRequired: "depends-on-placement"
    thumbnailSidecarRequired: false
    notes: "在 Liftoff Direct 自助后台（Playables 类别仅对经 AM 预审批开通的广告主开放）创建 Playables 创意时，常见结构为“前贴视频（16:9 1920x1080/1280x720 或 9:16 1080x1920/720x1280，MP4/MOV，推荐 15–30s、上限 61s、推荐 30–60 MB）+ Playable Endcard ZIP 包”；而在 Adaptive Creative（AC）自适应分发架构下，同一套 Playable 包也可作为独立全屏试玩（Standalone / Interstitial Playable）展示。新上传的 Playable Asset 会触发独立资产审核（通常约 1 个工作日），无需提供包内缩略图或 config.json。"
  testingTools:
    - name: "Liftoff / Vungle Creative Verifier App"
      url: "https://vungle.com/creative-verifier/"
      usage: "在 iOS 或 Android 测试真机访问 https://vungle.com/creative-verifier/ 安装 Creative Verifier App（页面当前提供 iOS VCLTool_1_1_4 与 Android VCLTool_1_1_3_26），打开 App 并保持手机解锁以获取局域网上传地址（如 http://192.168.1.xx:yyyy）；在同局域网浏览器打开该地址拖入 .zip 包（根目录须含 index.html 与 parent.postMessage('download','*')）点击 Start Upload，再回到 App 点 Test 即可在真实 Liftoff Monetize SDK 内验收。详见官方指南 4908908675355。"
    - name: "Liftoff Direct Creative Manager Preview"
      url: null
      usage: "需登录 Liftoff Direct 广告主后台（Creatives 标签页 → Add Creatives），上传配套视频与已通过资产审核的 Playable ZIP 包后，可实时预览前贴视频与试玩尾卡的串联效果。"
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
    - id: "index-html-root"
      default: true
      experimental: false
      description: "ZIP 根目录主入口命名为 index.html（符合现行 Liftoff Creative Verifier 真机验收工具强制校验、Creative Asset Requirements 与 Dos and Don'ts 文档）"
    - id: "legacy-ad-html-root"
      default: false
      experimental: false
      description: "部分早期 Adaptive Creative 模板与文档（Adaptive Creative Asset Requirements）沿用根目录 ad.html；若特定上传入口提示缺少 ad.html，将根目录 index.html 重命名为 ad.html 即可（进入 Creative Verifier 测试前须改回 index.html）"
packageLimits:
  officialMaxBytes: 5242880
  recommendedTargetBytes: 5000000
  sizeAccountingBasis: "compressed-zip-bytes"
  maxFileCount: null
  maxInlineScriptBytes: null
  allowedZipExtensions: null
  externalNetworkAllowed: false
  allowedExternalUrls: []
runtimeContract:
  adseedAdapterId: "vungle"
  sdkDependencyMode: "host-provided"
  remoteSdkUrl: null
  expectedGlobals: ["VungleHelper"]
  ctaMethod: "parent.postMessage('download', '*')"
  storeUrlSource: "platform-backend"
  lifecycleSignals:
    ready: null
    started: null
    complete: "parent.postMessage('complete', '*')"
    retry: null
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "window 'ad-event-init' / 'ad-event-pause' / 'ad-event-resume' + document visibilityState"
    audioVolume: "START_MUTED token (remote mute/unmute; no runtime JS audioVolume event)"
    viewport: "window resize + aspect-ratio breakpoints (avoid CSS vw/vh)"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: "allowed-via-complete"
  customCloseButtonAllowed: false
  tutorialHandPolicy: "allowed"
validatorRules:
  requiredCodePatterns:
    - "parent\\.postMessage"
    - "['\"]download['\"]"
    - "['\"]complete['\"]"
  forbiddenCodePatterns:
    - "mraid\\.js"
    - "mraid\\.open"
    - "document\\.location\\.reload"
  notes: "静态预检应校验：(1) 产物为 <= 5 MB 的 .zip（建议压缩后与解压后总字节均 <= 5 MB）且根目录扁平无嵌套子文件夹，主入口为 index.html（兼容特定旧入口 ad.html）；(2) 代码明文保留 parent.postMessage('download', '*') 与（仅限可玩 Playable，非可玩 Endcard / FSC 严禁包含）parent.postMessage('complete', '*')，严禁对消息字符串做混淆加密；(3) 严禁引入 <script src=\"mraid.js\">、严禁在创意内调用 mraid.open 或硬编码直接跳往商店、严禁调用 document.location.reload()、严禁外部 HTTP/HTTPS 资源/追踪库与 // 协议相对路径；(4) 建议同时告警 CSS vw/vh 单位及强依赖 window load 事件初始化。"
reviewRedLines:
  - "在同一点击事件或同一触发时机同时发送 postMessage('complete', '*') 与 postMessage('download', '*')（官方文档明确规定两者绝不可同时触发或绑定在同一动作上，否则会引发双次拉起商店并被审核拒审）"
  - "未经用户交互直接发送 postMessage('download', '*')，或将 complete 绑在下载按钮上 / 开局无交互即触发（可玩广告的 complete 只能由真实玩法推进触发，官方文档要求通常 >= 3 次交互，无明确通关终点的开放玩法要求 >= 5 次交互）"
  - "静态/轻动效 Endcard 或第 1–2 次点击即跳店的全屏可点广告（FSC）包含了 complete 事件（官方文档明确规定非可玩 Endcard 与 FSC 严禁包含 complete，只允许发送 download）"
  - "在创意内硬编码直接调用 App Store / Google Play 链接、调用 mraid.open() 或声明 <script src=\"mraid.js\">（Adaptive Creative 外层容器已接管 MRAID 与商店跳转，文档明令禁止在创意内直接跳店或引用 mraid.js）"
  - "总包体积超过 5 MB（5,242,880 bytes）、使用嵌套子目录结构、引用外部托管资源或第三方追踪库，或使用 // 协议相对路径"
  - "自行绘制关闭按钮、调用 document.location.reload() 重载页面、在核心体验完成前开启全屏可点跳店，或混淆 parent.postMessage('download', '*') 导致 Creative Verifier 与审核报错"
  - "混淆了 Liftoff Monetize / Direct 直投包（本渠道 vungle，扁平根 ZIP + parent.postMessage）与 Liftoff Accelerate DSP 程序化包（liftoff 渠道，单目录 ZIP / 可选单 HTML + mraid.open）"
evidence:
  grade: "A"
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Liftoff / Vungle — Customize the Adaptive Creative Experience"
      url: "https://support.vungle.com/hc/en-us/articles/360057120251-Customize-the-Adaptive-Creative-Experience"
    - title: "Liftoff / Vungle — Adaptive Creative Asset Requirements"
      url: "https://support.vungle.com/hc/en-us/articles/360061060131-Adaptive-Creative-Asset-Requirements"
    - title: "Liftoff / Vungle — Dos and Don'ts of Adaptive Creative"
      url: "https://support.vungle.com/hc/en-us/articles/360056663752-Dos-and-Don-ts-of-Adaptive-Creative"
    - title: "Liftoff / Vungle — Understand Adaptive Creative"
      url: "https://support.vungle.com/hc/en-us/articles/360056661852-Understand-Adaptive-Creative"
    - title: "Liftoff / Vungle — Call the Liftoff Monetize SDK and ASOI"
      url: "https://support.vungle.com/hc/en-us/articles/360056671952-Call-the-Liftoff-Monetize-SDK-and-ASOI"
    - title: "Liftoff / Vungle — Test Your Playable Asset With Our Creative Verifier"
      url: "https://support.vungle.com/hc/en-us/articles/4908908675355-Test-Your-Playable-Asset-With-Our-Creative-Verifier"
    - title: "Liftoff / Vungle — Creative Asset Requirements (Liftoff Direct)"
      url: "https://support.vungle.com/hc/en-us/articles/360057064312-Creative-Asset-Requirements"
    - title: "Liftoff / Vungle — Creative Verifier QA Tool Download Portal"
      url: "https://vungle.com/creative-verifier/"
---

# Vungle（Liftoff Monetize）渠道投放规范与工程实践（`vungle`）

## 1. 渠道定位与投放版位

Liftoff 与 Vungle 合并后，将原 Vungle 广告变现与直投网络命名为 **Liftoff Monetize / Liftoff Direct**，同时保留了面向外部程序化交易市场买量的 **Liftoff Accelerate DSP**（以及面向外部 DSP 接入的 **Vungle Exchange** OpenRTB MRAID 通道）。这几条业务线在底层容器架构、交付包格式与点击跳转协议上完全不兼容，研发出包与买量提审前必须严格区分：

| 对比维度 | `vungle`（本文档：Liftoff Monetize / Direct） | `liftoff`（参见 [liftoff.md](./liftoff.md)：Liftoff Accelerate DSP / Vungle Exchange MRAID） |
| --- | --- | --- |
| **业务定位** | 原 Vungle SDK 自有广告网络直投 / Adaptive Creative（AC）容器 | Liftoff Accelerate DSP 跨外部聚合 Exchange 程序化买量，或 Vungle Exchange OpenRTB 2.5 MRAID 创意 |
| **交付格式** | **`.zip` 压缩包**（根目录扁平结构、严禁嵌套子目录，主入口 `index.html`，部分旧 AC 入口为 `ad.html`） | **`.zip` 压缩包**（官方 v2/2026 文档要求包含单个创意目录与 `index.html`/唯一根 HTML、全 ASCII 文件名；2026 文档亦提及单 HTML 直传；Ads Manager 支持列表为 `ZIP -> Interactive HTML`） |
| **核心协议** | 子页面向外层 AC 容器发送 `parent.postMessage('download' \| 'complete', '*')`，**严禁**内层调用 `mraid.js` / `mraid.open` 或硬编码商店链接 | 标准 MRAID 2.0/3.0，使用 `mraid.open(storeUrl)`（首选）或 `window.open`（禁止 `window.location` 跳转） |
| **自动跳店语义** | **宿主 ASOI 机制控制自动跳店**：创意在真实体验后发送 `'complete'`，宿主按发行商 ASOI 档位决定是否触发商店跳转 | 严禁任何非用户主动点击的自动跳店 |
| **真机测试工具** | **Liftoff Creative Verifier App**（`https://vungle.com/creative-verifier/` 局域网传包进原生 SDK 预览） | **Liftoff Interactive Ad Validator**（`https://app.liftoff.io/creatives/validator`）与 Liftoff Ads Manager 自动 QA |

### 投放版位与后台配套素材（Companion Assets）

- **核心版位类型**：
  1. **激励视频后试玩尾卡（`rewarded-video-iec`）**：在 **Liftoff Direct Dashboard** 自助后台中，`Playables` 创意分类仅对**经客户经理（AM）预审批开通的广告主**可见，常见形态为**“前贴视频资产（Video Asset）+ Playable 试玩尾卡资产”**组合。
  2. **独立试玩与全屏插屏（`standalone-playable` / `interstitial-playable`）**：Liftoff 的 **Adaptive Creative（AC，自适应创意框架）** 用前端 Web 框架（HTML/CSS/JS + 外层 MRAID）将广告控制逻辑（关闭按钮、倒计时、进度条、StoreKit/SKOverlay、ASOI 策略与 Tokens）与创意本体解耦，使同一份 Playable 资产可跨 iOS、Android、Windows 等 Liftoff Monetize SDK 平台运行，既可作为视频后互动 Endcard，也可作为独立全屏试玩展示。
- **后台配套视频规格（参考《Creative Asset Requirements》Full Screen 模板视频标准）**：
  - **比例与分辨率**：横屏 `16:9`（`1920×1080` 或 `1280×720`）或竖屏 `9:16`（`1080×1920` 或 `720×1280`）；
  - **格式、时长与体积**：`MP4` 或 `MOV` 格式，推荐时长 **15–30 秒**（硬上限 **61 秒**），文件体积推荐 **30 MB–60 MB**；
  - **独立资产审核与附属文件**：在 Liftoff Direct Creative Manager 中上传新的 Playable ZIP 资产会触发**独立于创意审核之外的资产审核流程**（官方说明常规审核周期约 **1 个工作日**），通过后方可挂载到创意中。Playable 包内**不需要**缩略图或 `config.json`。

---

## 2. 交付包规格与大小口径

- **交付形态**：**`.zip` 压缩归档**（官方 Creative Verifier 验收与 Liftoff Direct Playable Asset 上传均以 `.zip` 包为主流交付形态）。
- **`index.html` vs `ad.html` 命名历史与现行规则（高频排障点）**：
  - **架构溯源**：在 Adaptive Creative 容器架构中，外层宿主包装页面称为 `index.html`，它以子框架加载内层创意页面（早期文档统称为 `ad.html`）。因此早期文章《Adaptive Creative Asset Requirements》和《Customize the Adaptive Creative Experience》写明提交 `ad.html`，而《Dos and Don'ts of Adaptive Creative》明确 **`ad.html` 或 `index.html` 均可**，《Creative Asset Requirements》现行 Playables 段落亦要求提供 `index.html`。
  - **真机工具强制校验**：官方真机测试工具 **Creative Verifier App** 强制要求 ZIP 根目录存在 **`index.html`**（大小写敏感），若仍命名为 `ad.html` 会直接报错：
    `Error Code: 'index.html' NOT found! Rename your 'ad.html' to 'index.html' and you can resume your testing.`
  - **工程实践准则**：默认统一在 ZIP 根目录输出 **`index.html`**；仅当个别遗留自助模板上传界面明确提示找不到 `ad.html` 时，再将根目录的 `index.html` 重命名为 `ad.html` 重新打包（无须改动内部代码；进 Creative Verifier 测试前改回 `index.html`）。
- **严禁嵌套子文件夹（Flat Root Structure）与文件名规范**：
  - 官方《Dos and Don'ts of Adaptive Creative》明确规定：**严禁使用嵌套目录结构（Do not use nested directories）**，所有 CSS、JS 与静态资源都必须与主 HTML 平铺在同一根目录下，更不能在打包时把外层项目目录一并压入产生 `my_playable/index.html` 层级。
  - 工程上推荐将全部 JS、CSS 与 Base64 媒体内联进单个 `index.html` 再打成扁平 `.zip`（`single-html`），彻底杜绝子目录嵌套与路径大小写错误。若采用多文件平铺方案，虽然官方文档未单独发布 ASCII-only 文件名硬性条款，仍强烈建议仅使用小写 ASCII 字母、数字、`-` 与 `_`（无空格与非 ASCII 字符），以防跨 iOS/Android/Windows WebView 路径解析异常。
- **大小计算口径（`< 5 MB`）**：
  - 官方《Dos and Don'ts of Adaptive Creative》明确规定：**压缩所有资源，广告总文件体积不得超过 5 MB（`<5mb file size` / 5,242,880 bytes）**。
  - 由于公开文档仅写明“compressed assets + total file size does not exceed 5MB”而未明示后台机审按压缩后 `.zip` 字节还是解压后总字节计费，工程上以 `compressed-zip-bytes` 作为交付校验基线，同时强烈建议**压缩后 `.zip` 与解压后总字节均控制在 ≤ 5,000,000 bytes**，确保双口径均稳妥过审。
- **离线自包含、零外部请求与禁止 `//` 协议相对路径**：
  - 官方《Dos and Don'ts of Adaptive Creative》明确规定：
    1. **禁止外部托管资源（External assets）**：所有图片、字体、音视频、脚本必须本地打包或 Base64 内联，禁止发起任何外部 HTTP/HTTPS 网络请求，避免离线播放破损与 CORS 失败；
    2. **禁止第三方追踪链接与外部追踪库（Ad tracking links）**：不得在创意代码内嵌入外部广告追踪链接或第三方统计 SDK；
    3. **禁止协议相对路径（Adaptive paths `//`）**：不得使用 `//example.com/...` 这类以 `//` 开头的资源前缀，否则在本地磁盘/WebView 环境下会被错误解析为本地路径请求。

---

## 3. 方向、视口与附属文件

- **横竖屏双适配（Portrait & Landscape）**：
  - 官方《Dos and Don'ts of Adaptive Creative》要求创意必须同时兼容竖屏与横屏，并通过**宽高比断点（aspect ratio breakpoints）**动态调整布局，确保旋转屏幕、平板或分屏窗口下均无裁切或按钮出界。
- **禁止使用 CSS `vw` / `vh` 单位**：
  - 官方《Dos and Don'ts of Adaptive Creative》明确列出“**Please DO NOT: `vw` and `vh` units**”——跨 iOS、Android、Amazon 与 Windows WebView 对 `vw` / `vh` 的渲染存在不一致问题，容易引发布局错位。推荐在 `html, body` 上使用 `width: 100%; height: 100%; overflow: hidden;`，并在 JS 中基于 `window.innerWidth` / `window.innerHeight` 与 `resize` 事件实时计算画布与 UI 布局。
- **严禁引入 `<script src="mraid.js">` 且无 `config.json`**：
  - 官方《Dos and Don'ts of Adaptive Creative》明确列出“**Please DO NOT: `mraid.js` references**”——外层 Adaptive Creative 容器自身已经集成 MRAID，在内层创意中引用 `mraid.js` 或调用 MRAID 会干扰广告体验。包内亦不需要任何 `config.json` 或 `<meta>` 专有标签。
- **避免平台专属 API 或实验性特性**：
  - 官方要求避免使用依赖特定操作系统/浏览器或实验性的 Web API，确保在 iOS、Android、Windows 与 Amazon 全平台 Liftoff Monetize SDK WebView 中一致运行；并保证 HTML/JS 语义正确、通过 W3C/Lint 校验、零控制台报错（Error-free code）。

---

## 4. SDK 接入、生命周期与商店跳转协议

Vungle / Liftoff Monetize（Adaptive Creative）的核心通信完全建立在**宿主自定义 DOM 事件（Parent → Creative）**与 **`parent.postMessage` 上行消息（Creative → Parent）**之上。内层创意**不直接接触 MRAID，也不直接硬编码商店 URL**——商店地址与跳店展示形态（StoreKit / SKOverlay / ASOI）统一由 Liftoff Direct 平台后端与外层 AC 容器托管。

### 4.1 宿主下发事件、全局辅助对象与 Tokens（Parent → Creative）

| 事件 / 对象 | 监听与读取方式 | 官方语义与工程用途 |
| --- | --- | --- |
| `ad-event-init` | `window.addEventListener('ad-event-init', fn)` | 当外层 `index.html` 与内层创意完成通信握手后触发。由于存在短暂初始化延迟，官方文档明确要求**在 `ad-event-init` 回调内读取全局对象 `window.VungleHelper`**，确保属性已正确定义。同时官方《Dos and Don'ts》强调**不要依赖 `window` `load` 事件初始化广告**（若有次要资源加载失败，WebView 可能永不触发 `load`）。 |
| `VungleHelper` | `VungleHelper.closeDelay`、`VungleHelper.rewardedAd` | 宿主注入的只读全局辅助对象：`closeDelay` 返回数字（单位秒，表示尾卡关闭按钮延迟，例如 `4`）；`rewardedAd` 返回布尔值（`true`/`false`，表示当前是否为激励视频版位）。本地离线预览无宿主容器时该对象为 `undefined`，代码必须做存在性保护。 |
| `ad-event-pause` | `window.addEventListener('ad-event-pause', fn)` | 当用户切出/关闭应用，或点击打开隐私政策/提示遮罩页时触发。创意必须在此回调内**立即暂停所有动画、音频与视频**，防止在非活跃视图中继续播放。 |
| `ad-event-resume` | `window.addEventListener('ad-event-resume', fn)` | 当用户返回广告或关闭隐私遮罩页时触发。在此恢复动画、音视频与计时器（仍须遵守静音/首交互解锁状态）。 |
| `START_MUTED` Token | 音频/视频创意配置 Token | 官方《Dos and Don'ts》第 7 条要求：若创意包含音频或视频元素，需支持通过 `START_MUTED` Token 实现远程静音/取消静音控制；同时创意自身默认静音直到首次用户交互。具体 Token 注入语法随自定义模板配置，提审前可与 AM 核对。 |

### 4.2 创意上行指令与 ASOI 联动机制（Creative → Parent）

| 动作场景 | 标准调用代码 | 官方规则与 ASOI（App Store on Interaction）联动说明 |
| --- | --- | --- |
| **CTA 下载跳转（`download`）** | `parent.postMessage('download', '*')` | 仅由用户主动点击 CTA 按钮，或在主体验完成后的结算尾屏点击全屏热区时调用。**不传任何商店 URL 参数**（由平台后端配置目标商店地址）。官方文档明确禁止在创意内直接调用 App Store / Play Store，也禁止未经用户交互调用 `'download'`。 |
| **玩法完成信号（`complete`）** | `parent.postMessage('complete', '*')` | 通知外层 AC 容器用户已完成主要试玩体验（《Adaptive Creative Asset Requirements》要求通常在 **≥ 3 次交互**后到达核心完成点触发；《Dos and Don'ts》补充若无明确终点，则在 **≥ 5 次交互**后触发）。该信号驱动外层 ASOI 机制——**绝不可与 `'download'` 同时触发**。 |

**ASOI（App Store on Interaction）三档发行商策略**（详见官方《Call the Liftoff Monetize SDK and ASOI》）：
发行商在自助后台的 Application settings 页面控制 ASOI 档位，创意只需按规范发送 `'complete'` 与 `'download'`，外层 AC 容器会自动适配以下三档，同时拦截开局即强跳的违规创意：
1. **Aggressive（默认档位）**：用户在广告内任意点击或交互后，Adaptive Creative 会在数秒后自动触发 CTA/商店跳转；
2. **Complete**：当用户消耗了足够体验或达到创意声明的完成里程碑（即创意发出 `'complete'`）时，Adaptive Creative 自动触发 CTA/商店跳转；
3. **Off**：不因交互或完成自动触发商店跳转，必须由用户主动点击 CTA 按钮（发出 `'download'`）才会跳转商店。

### 4.3 三条不可逾越的提审铁律

1. **铁律一：严禁同帧/同手势同时触发 `'complete'` 与 `'download'`**
   官方《Adaptive Creative Asset Requirements》明确规定：`'download'` 与 `'complete'` **绝不能同时触发或绑定在同一个点击/自动动作上**，否则会导致容器短时间内发起两次商店跳转（Double Store Call）并直接拒审。
2. **铁律二：严禁无交互调用 `'download'`、严禁直接跳店或调用 MRAID**
   下载按钮（“Install Now” / “Download”）只能发送 `parent.postMessage('download', '*')`，绝不能发送 `'complete'`；开局 0 交互严禁发送任何跳店事件；内层创意严禁硬编码 App Store / Google Play 链接跳转，严禁引入 `mraid.js` 或调用 `mraid.open()`。
3. **铁律三：严格区分 Playable、Endcard 与 FSC（Full Screen Clickable）**
   - **可玩广告（Playable）**：必须**同时包含**玩法推进后单次触发的 `'complete'` 与用户点击 CTA 触发的 `'download'`；
   - **静态/短视频尾卡（Endcard）与全屏可点尾卡（FSC，第 1–2 次点击即跳店）**：属于非可玩（Non-playable）形态，**严禁包含 `'complete'` 事件**，全包只允许发送 `'download'`。

### 4.4 引擎无关的标准 HTML/JS 最小接入模板

以下原生 HTML/JS 模板严格遵循 Liftoff Monetize / Vungle Adaptive Creative 一手规范：不引入 MRAID、不硬编码商店跳转、不依赖 `window.onload`、不使用 `vw`/`vh`、正确监听 `ad-event-init` / `ad-event-pause` / `ad-event-resume`、在 ≥ 3 次真实玩法交互后单次发送 `parent.postMessage('complete', '*')`，并将 `parent.postMessage('download', '*')` 严格限定于用户主动点击 CTA 或尾屏热区（可直接打入 `index.html` 并压缩为扁平 `.zip` 送入 Creative Verifier 验收）：

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Playable Ad - Vungle / Liftoff Monetize</title>
  <!-- 注意：外层 Adaptive Creative 容器已接管 MRAID 与商店跳转，内层严禁引入或调用 MRAID -->
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #10141f;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    #stage {
      position: relative;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: #ffffff;
    }
    /* 四角预留系统关闭按钮与隐私图标安全区，严禁自绘关闭按钮 */
    #cta-btn {
      margin-top: 24px;
      padding: 14px 32px;
      font-size: 18px;
      font-weight: 700;
      color: #ffffff;
      background: #2563eb;
      border: none;
      border-radius: 999px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div id="stage">
    <div id="status-label">Tap 3 times to complete gameplay (0 / 3)</div>
    <!-- 全程可见的 CTA 按钮 -->
    <button id="cta-btn" type="button">Install Now</button>
  </div>

  <script>
    (function () {
      var interactionCount = 0;
      var hasCompleted = false;
      var isPaused = false;
      var audioUnlocked = false;
      var startMuted = true;
      var lastCompleteTimestamp = 0;

      var stageEl = document.getElementById('stage');
      var statusEl = document.getElementById('status-label');
      var ctaBtn = document.getElementById('cta-btn');

      function setAudioMuted(muted) {
        // 首次用户交互解锁前始终静音；遵循宿主 pause/resume 与 START_MUTED 策略
        if (!audioUnlocked || startMuted) return;
        // 在此统一 suspend() / resume() WebAudio 或静音 HTMLAudioElement
      }

      function pauseExperience() {
        if (isPaused) return;
        isPaused = true;
        setAudioMuted(true);
        // 暂停游戏主循环、计时器、视频与动效
      }

      function resumeExperience() {
        if (!isPaused) return;
        isPaused = false;
        if (document.visibilityState !== 'hidden') {
          setAudioMuted(false);
        }
        // 恢复游戏主循环与动效
      }

      // 1. 监听 Adaptive Creative 容器初始化与暂停/恢复事件（不依赖 window load）
      window.addEventListener('ad-event-init', function () {
        if (typeof window.VungleHelper !== 'undefined') {
          // 此时可安全读取 VungleHelper.closeDelay（数字秒）与 VungleHelper.rewardedAd（布尔）
        }
      });
      window.addEventListener('ad-event-pause', pauseExperience);
      window.addEventListener('ad-event-resume', resumeExperience);
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') {
          pauseExperience();
        } else {
          resumeExperience();
        }
      });

      // 2. 横竖屏与宽高比断点自适应（使用 innerWidth/innerHeight，避免 CSS vw/vh）
      function handleResize() {
        var width = window.innerWidth;
        var height = window.innerHeight;
        var aspectRatio = height > 0 ? width / height : 1;
        stageEl.setAttribute('data-orientation', aspectRatio > 1 ? 'landscape' : 'portrait');
      }
      window.addEventListener('resize', handleResize);
      handleResize();

      // 3. 玩法完成信号（仅触发一次，绝不与 download 同帧触发）
      function notifyGameplayComplete() {
        if (hasCompleted) return;
        hasCompleted = true;
        lastCompleteTimestamp = Date.now();
        statusEl.textContent = 'Level Complete! Tap anywhere or Install Now';
        if (window.parent && window.parent !== window) {
          parent.postMessage('complete', '*');
        }
      }

      // 4. CTA 下载跳转（仅由用户主动点击 CTA 或结算尾屏热区触发；严禁硬编码直接跳店）
      function triggerDownload(ev) {
        if (ev) ev.stopPropagation();
        audioUnlocked = true;
        startMuted = false;

        // 防护锁：避免与刚发出的 complete 在同一手势/瞬间叠加触发造成双跳
        if (Date.now() - lastCompleteTimestamp < 300) return;

        if (window.parent && window.parent !== window) {
          parent.postMessage('download', '*');
        } else {
          // 仅本地非容器预览时输出调试提示，不硬编码直接跳转外部商店 URL
          console.info('[Vungle AC Preview] download message triggered');
        }
      }

      // 5. 核心玩法交互（累计 >= 3 次有效交互后触发 complete；仅完成后才开放尾屏全屏可点）
      stageEl.addEventListener('pointerdown', function (ev) {
        if (ev.target === ctaBtn) return;
        if (!audioUnlocked) {
          audioUnlocked = true;
          startMuted = false;
          if (!isPaused) setAudioMuted(false);
        }

        if (hasCompleted) {
          triggerDownload(ev);
          return;
        }

        interactionCount += 1;
        statusEl.textContent = 'Tap 3 times to complete gameplay (' + interactionCount + ' / 3)';
        if (interactionCount >= 3) {
          notifyGameplayComplete();
        }
      });

      ctaBtn.addEventListener('pointerdown', triggerDownload);
    })();
  </script>
</body>
</html>
```

> **Adseed 运行时对照与待对齐提示**：在 Adseed 当前的 `vungle` Adapter（`vungle-entry.ts`）中，引擎已将 `ctx.host.signal({ type: 'complete' })` 与 `ctx.host.openStore()` 拆分为独立原语，避免通关同帧双发。但须注意：当前 `vungle-entry.ts` 在发送 `window.parent.postMessage('download', '*')` 后还会额外检查并调用 `window.mraid.open(...)`，且尚未订阅 `ad-event-pause` / `ad-event-resume` 事件；按 Liftoff Monetize 官方 Adaptive Creative 规范，内层创意**不应调用 `mraid.open`**，并应补充监听 `ad-event-pause` / `ad-event-resume` 驱动运行时暂停与静音。

---

## 5. 创意内容与交互投放准则

- **首交互前静音、支持 `START_MUTED` 与前后台挂起**：首次玩家触摸前不得自动出声；含音视频元素的创意需配合 `START_MUTED` Token 与 `ad-event-pause` / `ad-event-resume` 控制启停。
- **全程可见的 CTA 按钮**：官方《Dos and Don'ts of Adaptive Creative》明确要求整个试玩过程中画面上始终保留清晰可点击的 CTA 按钮（如“Install Now” / “Download”）。
- **全屏可点热区仅限主体验完成后的尾屏**：核心玩法尚未完成前，禁止把整个画面做成一点即跳店的透明热区；仅在完成核心体验并发送 `'complete'` 进入最终结算尾屏（End Screen）后，才允许开启全屏点击发送 `'download'`。
- **严禁自绘关闭按钮**：外层 Adaptive Creative 容器按发行商配置自动生成系统关闭按钮与倒计时。创意内严禁绘制任何自定义关闭按钮（`×` / “跳过”），界面四角需预留系统控件安全区。
- **禁止直接跳店、禁止重载与禁止外链追踪**：严禁在创意内直接打开 App Store / Play Store、严禁调用 `document.location.reload()` 重载页面、严禁嵌入外部广告追踪链接或第三方统计库。
- **允许清晰的新手引导手势**：合理清晰的手指引导动画（Tutorial Hand）可用于引导前几步玩法交互，但不得误导点击或制造虚假系统 UI。

---

## 6. 数据上报与事件埋点

- **控制消息即平台核心漏斗信号**：在 Liftoff Monetize 原生 Adaptive Creative 规范中，`parent.postMessage('complete', '*')` 与 `parent.postMessage('download', '*')` 既是驱动外层容器与 ASOI 状态机的控制指令，也是平台统计试玩完成与点击转化的原生信号。
- **无公开自定义关卡进度 JS API，且禁止外部追踪库**：官方公开的 Adaptive Creative 文档未定义多级关卡百分比埋点 JS API，且《Dos and Don'ts of Adaptive Creative》明确禁止在创意内使用外部广告追踪链接或任何外部追踪库（Ad tracking links / external tracking libraries）。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检规则（Validator Rules）

自动化渠道包预检工具针对 `vungle` 包应执行以下检查：

| 检查项 | 级别 | 判定标准 |
| --- | --- | --- |
| **压缩包格式与体积** | Error | 必须为 `.zip` 文件且压缩包字节数 `≤ 5,242,880`（5 MB），同时建议解压后总字节数同样 `≤ 5 MB` |
| **根目录入口与扁平层级** | Error | ZIP 根目录必须包含 `index.html`（或兼容模式下的 `ad.html`），且包内无任何嵌套子目录层级 |
| **必需事件字面量** | Error | 源码中必须明文匹配 `parent\.postMessage` 与 `['"]download['"]`；若为可玩 Playable，还须匹配 `['"]complete['"]`（非可玩 Endcard / FSC 则严禁出现 `'complete'`） |
| **禁用代码与网络特征** | Error | 严禁出现 `mraid\.js`、`mraid\.open`、`document\.location\.reload`、外部 `http://` / `https://` 资源或追踪请求、以及 `//` 协议相对路径 |
| **布局与初始化告警** | Warning | 检测 CSS 中是否使用 `vw` / `vh` 单位，或将主初始化逻辑强绑定在 `window.onload` / `load` 事件上 |

### 7.2 官方真机测试流程（Creative Verifier App）

提审前官方强烈建议使用 **Creative Verifier** 在真机 Liftoff Monetize SDK 内完成 QA 验收（减少 1 个工作日审核周期的打回风险）：

1. 在测试手机/平板访问 `https://vungle.com/creative-verifier/`（已核验在线，提供 iOS `VCLTool_1_1_4` 与 Android `VCLTool_1_1_3_26` 安装包）下载安装 **Creative Verifier**；
2. 打开 App 并**保持手机屏幕常亮且处于解锁状态**，读取界面显示的局域网上传地址（如 `http://192.168.1.xx:yyyy`）；
3. 在同一局域网下的电脑或设备浏览器访问该地址，拖入或选择待测 `.zip` 包后点击 **Start Upload**；
4. 回到 Creative Verifier App 点击 **Test**，在真实 SDK 容器内逐项验证并对照官方错误码排障：
   - `Error Code: 'index.html' NOT found!`：说明主文件被命名为 `ad.html` 或包了一层外层文件夹，请改为根目录平铺 `index.html` 后重试；
   - `Error Code: parent.postMessage('download','*') NOT found!`：说明缺少下载事件或构建阶段开启了字符串混淆加密，须明文保留事件调用；
   - 浏览器访问 `http://192.168.1.xx:yyyy` 无响应或上传卡住：官方故障排查明确提示多由**测试手机锁屏**引起，保持设备解锁后重新连接即可。

### 7.3 高频工程踩坑总结

1. **禁止混淆 `parent.postMessage('download', '*')` 字符串**：Creative Verifier 与平台静态检查会直接扫描明文特征，若构建管线开启字符串数组加密混淆，上传即触发 `parent.postMessage('download','*') NOT found!`。生产压缩仅做语法与空白压缩，严禁对协议事件名编码混淆。
2. **跨渠道构建切勿在通关处同时发 `complete` 与 `download`**：其他渠道的通关自动跳店逻辑若直接复用到 `vungle`，会因 `complete` 在 ASOI 机制下自动触发商店跳转而形成双跳违规。通关处只发 `complete`，把 `download` 留给用户主动点击。
3. **不要依赖 `window.onload` 启动试玩，也不要使用 `100vh` / `100vw`**：官方明确指出部分资源加载异常会阻断 WebView 的 `load` 事件，且不同系统 WebView 对 `vw`/`vh` 存在兼容差异（如 Android 虚拟导航栏遮挡底部 CTA）。应直接在脚本就绪后启动渲染、在 `ad-event-init` 内读取 `VungleHelper`，并用 `height: 100%` + `window.innerWidth`/`innerHeight` 动态排版。
4. **切勿在 `vungle` 包内混入 `mraid.open(storeUrl)`**：外层 AC 容器已接管 MRAID；内层创意既不应加载 `mraid.js`，也不应调用 `mraid.open()` 或直接打开商店链接。若投放目标确实是 Liftoff Accelerate DSP（MRAID 渠道），应切换到 `liftoff` 渠道出包。

### 7.4 提审前自检 Checklist

- [ ] 已与买量同学确认目标后台为 **Liftoff Monetize / Direct（`vungle`）** 而非 Liftoff Accelerate DSP（`liftoff`）
- [ ] `.zip` 体积 `≤ 5 MB`（压缩后与解压后均建议 `≤ 5,000,000 bytes`），根目录直接是 `index.html` 且无任何嵌套子目录
- [ ] 全包零外部网络请求、无第三方追踪库、无 `//` 协议相对路径，未引入 `mraid.js`，未调用 `mraid.open()`，未硬编码商店直跳，未调用 `document.location.reload()`
- [ ] 未强依赖 `window.onload` 启动，未使用 `vw`/`vh` 单位，横竖屏宽高比断点适配正常
- [ ] 首次触摸前完全静音；正确监听 `ad-event-init`、`ad-event-pause`、`ad-event-resume` 与 `visibilitychange` 并在暂停/后台时立即静音停帧
- [ ] 画面全程保有清晰可见的 CTA 按钮，点击仅触发明文 `parent.postMessage('download', '*')`
- [ ] 真实试玩 `≥ 3` 次有效交互（无明确终点则 `≥ 5` 次）后单次触发 `parent.postMessage('complete', '*')`，且同一手势/帧绝未叠加触发 `'download'`；仅完成后才开放尾屏全屏可点
- [ ] 未自绘关闭按钮，并在 **Creative Verifier App** 真机横竖屏实测通过

---

## 8. 待确认边界与官方参考资料

- **待与 AM / 投放后台确认项**：
  1. 当前 Liftoff Direct 账户是否已开通 `Playables` 创意白名单权限，以及目标上传入口接收根目录 `index.html`（Creative Verifier 与现行文档标准）还是特定历史 AC 模板要求的 `ad.html`；
  2. 本次 Campaign 版位是否要求配套上传 16:9 / 9:16 前贴视频（Video + Playable Endcard 模式），以及目标流量池的 ASOI 档位策略；
  3. 官方公开文档将 `<5MB` 表述为压缩后广告总文件体积上限，未明确区分后台机审按压缩 `.zip` 字节还是解压后总字节校验（工程上建议双口径均 ≤ 5 MB），以及自定义模板下 `START_MUTED` Token 的具体注入语法与是否存在账户私有 `VungleHelper` 扩展属性，需向 AM 或 Liftoff Creative 团队核实。
- **官方参考资料**（注：`support.vungle.com` 帮助中心文章对纯命令行客户端启用了 Cloudflare 人机挑战，以下 7 篇具体技术文章均通过官方站点精确索引核验其条目与正文技术规则；`vungle.com/creative-verifier/` 及其 CDN 安装包已直接 HTTP 200 验证在线）：
  - [Liftoff / Vungle — Customize the Adaptive Creative Experience](https://support.vungle.com/hc/en-us/articles/360057120251-Customize-the-Adaptive-Creative-Experience)
  - [Liftoff / Vungle — Adaptive Creative Asset Requirements](https://support.vungle.com/hc/en-us/articles/360061060131-Adaptive-Creative-Asset-Requirements)
  - [Liftoff / Vungle — Dos and Don'ts of Adaptive Creative](https://support.vungle.com/hc/en-us/articles/360056663752-Dos-and-Don-ts-of-Adaptive-Creative)
  - [Liftoff / Vungle — Understand Adaptive Creative](https://support.vungle.com/hc/en-us/articles/360056661852-Understand-Adaptive-Creative)
  - [Liftoff / Vungle — Call the Liftoff Monetize SDK and ASOI](https://support.vungle.com/hc/en-us/articles/360056671952-Call-the-Liftoff-Monetize-SDK-and-ASOI)
  - [Liftoff / Vungle — Test Your Playable Asset With Our Creative Verifier](https://support.vungle.com/hc/en-us/articles/4908908675355-Test-Your-Playable-Asset-With-Our-Creative-Verifier)
  - [Liftoff / Vungle — Creative Asset Requirements (Liftoff Direct)](https://support.vungle.com/hc/en-us/articles/360057064312-Creative-Asset-Requirements)
  - [Liftoff / Vungle — Creative Verifier QA Tool Download Portal](https://vungle.com/creative-verifier/)
