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
    notes: "在 Liftoff Direct 自助后台（需联系 AM 开通 Playables 白名单权限）创建 Playables 创意时，标准结构为“前贴视频（16:9 或 9:16 MP4/MOV，推荐 15–30s、上限 61s、推荐 30–60 MB）+ Playable Endcard ZIP 包”；而在 Adaptive Creative（AC）自适应分发或全屏试玩广告位中，同一套 Playable 包也可按流量主版位设置作为独立全屏试玩（Standalone / Interstitial Playable）直接展示。无需提供包内缩略图附属文件。"
  testingTools:
    - name: "Liftoff / Vungle Creative Verifier App"
      url: "https://support.vungle.com/hc/en-us/articles/4908908675355-Test-Your-Playable-Asset-With-Our-Creative-Verifier"
      usage: "在 iOS 或 Android 测试真机下载安装 Creative Verifier App（https://vungle.com/creative-verifier/），保持手机屏幕解锁并读取 App 给出的局域网地址（如 http://192.168.1.xx:yyyy）；在同一局域网电脑浏览器打开该地址上传 .zip 包（根目录须含 index.html 与 parent.postMessage('download','*')），回到手机端点击 Test 即可在真实 Liftoff Monetize SDK 容器中验收交互、ASOI 跳转与横竖屏表现。"
    - name: "Liftoff Direct Creative Manager Preview"
      url: "https://support.vungle.com/hc/en-us/articles/360057064312-Creative-Asset-Requirements"
      usage: "在 Liftoff Direct 后台上传配套视频与 Playable 资产后，使用 Creative Manager Preview 核验前贴视频与试玩尾卡的串联展示。"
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
      description: "ZIP 根目录主入口命名为 index.html（符合现行 Liftoff Creative Verifier 真机验收工具强制要求与主流上传入口）"
    - id: "legacy-ad-html-root"
      default: false
      experimental: false
      description: "部分早期 Adaptive Creative 专属模板要求根目录主文件命名为 ad.html；若特定旧后台上传报缺少 ad.html，将根目录 index.html 重命名为 ad.html 即可"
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
  expectedGlobals: ["VungleHelper", "mraid"]
  ctaMethod: "window.parent.postMessage('download', '*') (+ mraid.open when present)"
  storeUrlSource: "hybrid"
  lifecycleSignals:
    ready: null
    started: null
    complete: "window.parent.postMessage('complete', '*')"
    retry: null
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "window 'ad-event-pause' / 'ad-event-resume' + document visibilityState"
    audioVolume: null
    viewport: "window resize + host container bounds"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: "allowed-via-complete"
  customCloseButtonAllowed: false
  tutorialHandPolicy: "allowed"
validatorRules:
  requiredCodePatterns:
    - "parent.postMessage"
    - "download"
    - "complete"
  forbiddenCodePatterns:
    - "mraid.js"
    - "document.location.reload"
  notes: "静态预检应校验：(1) 产物为 ≤ 5 MB 的 .zip 且根目录扁平无嵌套子文件夹，主入口为 index.html（兼容特定旧模板 ad.html）；(2) 代码明文保留 parent.postMessage('download', '*') 与（仅限可玩 Playable）parent.postMessage('complete', '*')，严禁对 postMessage 消息字符串做混淆加密；(3) 严禁在 HTML 中引入 <script src=\"mraid.js\">、严禁调用 document.location.reload()、严禁出现外部 HTTP/HTTPS 资源请求。"
reviewRedLines:
  - "在同一点击事件或同一执行帧中同时发送 postMessage('complete', '*') 与 postMessage('download', '*')（Vungle 的 complete 在 ASOI 机制下会自动触发一次 download 跳店，双发会导致连续两次拉起商店并被审核秒拒）"
  - "把 postMessage('complete', '*') 绑定在下载按钮点击上，或在开局无交互时自动触发（complete 只能由真实玩法推进触发，官方要求通常 ≥ 3 次独立交互，开放式无终点玩法建议 ≥ 5 次交互）"
  - "静态/轻动效 Endcard 或第 1–2 次点击即跳店的全屏可点广告（FSC）发送了 complete 事件（非真正可玩的 Endcard / FSC 严禁包含 complete，只允许发送 download）"
  - "ZIP 包体积超过 5 MB（5,242,880 bytes）、使用嵌套子目录结构，或发起任何外部 HTTP/HTTPS 网络请求（Liftoff Monetize SDK 强依赖离线预缓存播放）"
  - "在 HTML 内声明 <script src=\"mraid.js\">、自行绘制右上角关闭按钮，或调用 document.location.reload() 重载页面"
  - "混淆了 Liftoff Monetize 直投包（本渠道 vungle，ZIP + postMessage）与 Liftoff Accelerate DSP 程序化包（liftoff 渠道，单文件 HTML + mraid.open）"
evidence:
  grade: "A"
  lastVerified: "2026-11-30"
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
---

# Vungle（Liftoff Monetize）渠道投放规范与工程实践（`vungle`）

## 1. 渠道定位与投放版位

Liftoff 与 Vungle 合并后将原有广告变现与直投网络更名为 **Liftoff Monetize / Liftoff Direct**，同时保留了面向外部程序化交易市场买量的 **Liftoff Accelerate DSP**。这两条业务线在底层容器架构、交付包格式与跳转协议上截然不同，研发出包与买量提审前必须严格区分：

| 对比维度 | `vungle`（本文档：Liftoff Monetize / Direct） | `liftoff`（参见 [liftoff.md](./liftoff.md)：Liftoff Accelerate DSP） |
| --- | --- | --- |
| **业务定位** | 原 Vungle SDK 自有广告网络直投 / Adaptive Creative（AC）容器 | 原 Liftoff DSP 跨外部聚合 Exchange（MAX、LevelPlay、AdMob 等）程序化买量 |
| **交付格式** | **`.zip` 压缩包**（根目录自包含 `index.html`，部分旧模板为 `ad.html`） | **单个自包含 `.html` 文件**（`standalone-html`） |
| **核心协议** | 子 iframe 向外层 AC 容器发送 `window.parent.postMessage('download' \| 'complete', '*')` | 标准 MRAID 2.0/3.0，直接调用 `mraid.open(storeUrl)` |
| **自动跳店语义** | **`'complete'` 在宿主 ASOI 机制下会自动触发商店跳转** | 严禁任何非用户主动点击的自动跳店 |
| **真机测试工具** | **Liftoff Creative Verifier App**（局域网传包进原生 SDK 预览） | Liftoff Accelerate 后台预览器 & 下游 Exchange MRAID 测试器 |

### 投放版位与后台配套素材（Companion Assets）

- **核心版位类型**：
  1. **激励视频后试玩尾卡（`rewarded-video-iec`）**：在 **Liftoff Direct Dashboard** 自助后台中，`Playables` 创意分类（需联系客户经理 AM 审批开通账户权限）标准形态为**“前贴视频资产（Video Asset）+ Playable 试玩尾卡资产”**组合。
  2. **独立试玩与全屏插屏（`standalone-playable` / `interstitial-playable`）**：Liftoff 的 **Adaptive Creative（AC，自适应创意框架）** 将外层广告控制逻辑（关闭按钮、倒计时、进度条、StoreKit/SKOverlay 弹窗、ASOI 策略）与内层创意本体完全解耦，使同一套 Playable 资产既能接在视频后作为互动 Endcard 播放，也能根据发行商（Publisher）广告位配置作为全屏独立可玩广告直接展示。
- **后台配套视频规格（当投放 Video + Playable 组合时）**：
  - **比例与分辨率**：需准备横屏 `16:9`（`1920×1080` 或 `1280×720`）或竖屏 `9:16`（`1080×1920` 或 `720×1280`）视频；
  - **格式、时长与体积**：`MP4` 或 `MOV` 格式，推荐时长 **15–30 秒**（硬上限 **61 秒**），文件体积推荐 **30 MB–60 MB**；
  - **附属文件**：Playable `.zip` 包本身**不需要**像 Kwai 那样在包内附带封面缩略图，也无需 `config.json`。

---

## 2. 交付包规格与大小口径

- **交付形态**：**`.zip` 压缩归档**。虽然部分对接窗口也接受裸 `.html`，但 Liftoff Creative Verifier 真机验收工具与标准多渠道构建管线均以根目录单 HTML 内联的 `.zip`（`single-html`）作为标准交付物。
- **`index.html` vs `ad.html` 命名历史与现行规则（高频排障点）**：
  - **原因溯源**：在 Vungle 的 Adaptive Creative 内部架构中，宿主外层容器自身名为 `index.html`，它通过 iframe 加载内层创意子页面（早期规范称之为 `ad.html`）。因此早期文档《Adaptive Creative Asset Requirements》写明提交 `ad.html`，而后续更新的《Dos and Don'ts of Adaptive Creative》放宽为 **`ad.html` 或 `index.html` 均可**。
  - **现行真机工具强制要求**：官方真机测试工具 **Creative Verifier App** 强制校验 ZIP 根目录必须存在 **`index.html`**（大小写敏感），若命名为 `ad.html` 会直接报错：`Error Code: 'index.html' NOT found! Rename your 'ad.html' to 'index.html' and you can resume your testing.`
  - **工程实践准则**：默认统一在 ZIP 根目录输出 **`index.html`**；仅当个别遗留自助模板上传界面明确提示找不到 `ad.html` 时，再将根目录的 `index.html` 重命名为 `ad.html` 重新打包（无须改动任何内部代码）。
- **严禁嵌套子文件夹（Flat Root Structure）**：
  - 官方《Dos and Don'ts》明确规定 **禁止使用嵌套目录结构（Do not use nested directories）**。即便分拆了 JS/CSS/图片文件，所有文件也必须与主 HTML 平铺在同一根目录下，更不能在打包时把外层文件夹一并压入产生 `my_playable/index.html` 层级。采用将全部 JS、CSS 与 Base64 媒体内联进单个 `index.html` 再打成扁平 `.zip` 的方案，可彻底规避目录层级与大小写路径引用错误。
- **大小计算口径**：
  - 官方硬上限为 **5 MB（5,242,880 bytes）**，工程推荐目标控制在 **≤ 5,000,000 bytes**（考虑到全量资源 Base64 内联进单 HTML，建议确保解压后单 HTML 体积同样不超过 5 MB，以兼容后台解压扫描）。
- **离线自包含与零外部网络请求**：
  - Liftoff Monetize SDK 会在 Wi-Fi / 闲时将整个广告包预缓存到本地磁盘，玩家常常在弱网甚至完全离线的状态下观看广告。**严禁任何外部 HTTP/HTTPS 请求**（包括远程图片、WebFont、CDN 脚本、`fetch`/`XMLHttpRequest` 动态拉取或第三方统计链接），否则不仅离线渲染破损，还会触发跨域（CORS）报错并在审核阶段直接拒审。

---

## 3. 方向、视口与附属文件

- **横竖屏双适配（Portrait & Landscape）**：
  - 同一份创意必须同时兼容竖屏与横屏展示，通过监听视口尺寸与宽高比断点动态重排 UI 与游戏画布，保证旋转设备或投放到不同方向广告位时均无裁切、拉伸或按钮出界。
- **平板与缩放窗口适配注意**：
  - 官方文档特别指出，Adaptive Creative 的“全屏（Full-Screen）”指的是填满宿主 App 的内容展示区——在 iPad、折叠屏或 Windows 设备分屏模式下，宿主 App 窗口宽高比未必等于常规手机屏幕比例，布局不能写死 `9:16` / `16:9` 固定像素坐标。
- **慎用 CSS `vw` / `vh` 单位**：
  - 《Dos and Don'ts》明确提醒：跨 iOS、Android、Amazon 与 Windows 的不同系统 WebView 对 CSS `vw` / `vh` 单位解析存在历史兼容差异，可能导致局部 UI 错位。推荐在 `html, body` 上使用 `width: 100%; height: 100%; overflow: hidden;`，并在 JS 中基于 `window.innerWidth` / `window.innerHeight` 与 `resize` 事件实时计算 Canvas 与 UI 布局。
- **禁止引入 `<script src="mraid.js">` 且无 `config.json`**：
  - Adaptive Creative 外层框架自身已经接管了底层 MRAID 通信，**官方明确禁止在内层创意 HTML 中声明 `<script src="mraid.js"></script>`**，以免干扰外层 AC 容器状态机。包内亦不需要任何 `config.json`。

---

## 4. SDK 接入、生命周期与商店跳转协议

Vungle / Liftoff Monetize 的核心通信建立在外层 Adaptive Creative 容器与内层创意窗口之间的宿主自定义事件与 `window.parent.postMessage` 之上，其中 **`'complete'` 消息自带自动跳店副作用** 是全行业最独特的机制。

### 4.1 宿主下发事件与全局辅助对象（Parent → Creative）

| 事件 / 对象 | 监听与读取方式 | 官方语义与工程用途 |
| --- | --- | --- |
| `ad-event-init` | `window.addEventListener('ad-event-init', fn)` | 当外层 AC 容器与内层创意建立通信完成后触发。在收到该事件后，宿主注入的全局对象 `window.VungleHelper` 保证可用（可读取如 `VungleHelper.closeDelay` 关闭按钮延迟秒数、`VungleHelper.rewardedAd` 是否激励版位等只读属性）。注意：**切勿强依赖 `window.onload` 作为宿主通信就绪依据**，本地预览无容器时 `ad-event-init` 不会触发，游戏首帧渲染应独立启动。 |
| `ad-event-pause` | `window.addEventListener('ad-event-pause', fn)` | 当玩家切出宿主 App 到系统后台，或点击广告隐私政策（Privacy Page）遮罩层时由容器自动派发。创意必须在此回调内**立即暂停所有音频、视频、计时器与动画循环**。 |
| `ad-event-resume` | `window.addEventListener('ad-event-resume', fn)` | 当玩家从系统后台回到 App 或关闭隐私页遮罩时触发。若此前已完成首次触摸解锁音频，可在此恢复游戏推进与声音播放。 |
| `START_MUTED` / 静音约定 | 创意初始化默认静音 + 遵循宿主静音控制 | 若使用音视频元素，初始状态必须处于静音或待解锁状态，配合 `ad-event-pause` / `ad-event-resume` 及 `document.visibilityState` 控制启停。 |

### 4.2 创意上行指令与 ASOI 自动跳店机制（Creative → Parent）

| 动作场景 | 标准调用代码 | 关键行为与 ASOI（App Store on Interaction）联动规则 |
| --- | --- | --- |
| **玩法完成信号（`complete`）** | `window.parent.postMessage('complete', '*')` | 代表玩家已体验了试玩广告的核心内容（官方要求**通常在 ≥ 3 次独立交互后**到达结算态时发送；若是无明确通关终点的开放式循环玩法，可在 **≥ 5 次有效交互后**发送一次）。**⚠️ 核心副作用：在发行商开启 ASOI（默认 `aggressive` 或 `complete` 档位）时，外层 AC 容器收到 `'complete'` 后会自动触发一次 `'download'` 拉起应用商店 / SKOverlay！**（若发行商将 ASOI 设为 `off`，容器则静默记录里程碑而不自动强跳，等待玩家手动点 CTA。） |
| **CTA 下载跳转（`download`）** | `window.parent.postMessage('download', '*')` | 当玩家主动点击常驻 CTA 按钮，或在玩法完成后的结算尾屏（End Screen）点击全屏下载热区时调用，通知容器执行商店跳转。若运行环境同时暴露了 `window.mraid.open`（部分混合容器），可按需兼容，但在原生 AC iframe 内以 `postMessage('download', '*')` 为准。 |

### 4.3 三条不可逾越的提审铁律

1. **铁律一：严禁同帧/同手势双发 `'complete'` 与 `'download'`**
   由于 `'complete'` 在宿主侧本身就会自动调用 `'download'`，如果作品在到达通关结算的那一帧既发送了 `postMessage('complete', '*')`，又紧接着执行自动跳店发送 `postMessage('download', '*')`，会导致容器在极短时间内连续触发两次商店跳转（Double Store Call），在 Liftoff 内部审核必被秒拒！
2. **铁律二：严禁将 `'complete'` 绑在 CTA 按钮或首帧自动触发**
   任何下载按钮（“Install Now” / “Play Now”）的点击回调只能发送 `'download'`，绝不能发送 `'complete'`；同样，开局 0 交互时绝不允许发送 `'download'` 或 `'complete'`。
3. **铁律三：严格区分 Playable、Endcard 与 FSC（Full Screen Clickable）**
   - **可玩广告（Playable）**：必须**同时具备**玩法推进触发的 `'complete'`（仅触发一次）和 CTA 按钮触发的 `'download'`；
   - **静态/短视频尾卡（Endcard）与全屏可点尾卡（FSC，第 1–2 次点击即跳店）**：属于非试玩（Non-playable）形态，**严禁包含 `'complete'` 事件**，全包只允许存在 `'download'` 调用！

### 4.4 引擎无关的标准 HTML/JS 最小接入模板

以下原生 HTML/JS 模板完整演示了 Liftoff Monetize / Vungle Playable 的合规生命周期、前后台暂停静音、≥3 次交互触发 `complete` 单次锁以及防双发 CTA 跳转逻辑（可直接打入 `index.html` 并压缩为 `.zip` 在 Creative Verifier 中测试）：

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Playable Ad - Vungle / Liftoff Monetize</title>
  <!-- 注意：严禁在此引入 <script src="mraid.js"></script> -->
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
    /* 顶部角落预留安全区，严禁自绘关闭按钮，交由外层 AC 容器渲染系统关闭按钮 */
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
    <!-- 常驻可见的 CTA 按钮 -->
    <button id="cta-btn" type="button">Install Now</button>
  </div>

  <script>
    (function () {
      var FALLBACK_IOS_URL = 'https://apps.apple.com/app/id0000000000';
      var FALLBACK_ANDROID_URL = 'https://play.google.com/store/apps/details?id=com.example.game';

      var interactionCount = 0;
      var hasCompleted = false;
      var isPaused = false;
      var audioUnlocked = false;
      var lastCompleteTimestamp = 0;

      var stageEl = document.getElementById('stage');
      var statusEl = document.getElementById('status-label');
      var ctaBtn = document.getElementById('cta-btn');

      function setAudioMuted(muted) {
        // 在此统一静音或恢复 WebAudio / HTMLAudioElement
        // 未经首次用户交互解锁前始终保持静音
        if (!audioUnlocked) return;
        // audioContext.suspend() / resume() ...
      }

      function pauseExperience() {
        if (isPaused) return;
        isPaused = true;
        setAudioMuted(true);
        // 暂停游戏主循环、计时器与动效
      }

      function resumeExperience() {
        if (!isPaused) return;
        isPaused = false;
        if (document.visibilityState !== 'hidden') {
          setAudioMuted(false);
        }
        // 恢复游戏主循环与动效
      }

      // 1. 监听 Adaptive Creative 容器初始化与暂停/恢复事件
      window.addEventListener('ad-event-init', function () {
        if (typeof window.VungleHelper !== 'undefined') {
          // 可按需读取 VungleHelper.closeDelay 或 VungleHelper.rewardedAd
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

      // 2. 视口横竖屏自适应（使用 innerWidth/innerHeight 而非 vw/vh）
      function handleResize() {
        var width = window.innerWidth;
        var height = window.innerHeight;
        var isLandscape = width > height;
        stageEl.setAttribute('data-orientation', isLandscape ? 'landscape' : 'portrait');
      }
      window.addEventListener('resize', handleResize);
      handleResize();

      // 3. 玩法完成信号（仅触发一次，且绝不与 download 同帧触发）
      function notifyGameplayComplete() {
        if (hasCompleted) return;
        hasCompleted = true;
        lastCompleteTimestamp = Date.now();
        statusEl.textContent = 'Level Complete! Tap anywhere or Install Now';
        if (window.parent && window.parent !== window) {
          window.parent.postMessage('complete', '*');
        }
      }

      // 4. 商店下载跳转（仅由用户主动点击 CTA 或尾屏热区触发）
      function triggerDownload(ev) {
        if (ev) ev.stopPropagation();
        audioUnlocked = true;

        // 防护锁：若同一事件循环刚刚发送过 complete，严禁叠加发送 download
        if (Date.now() - lastCompleteTimestamp < 300) return;

        var isFramed = Boolean(window.parent && window.parent !== window);
        if (isFramed) {
          window.parent.postMessage('download', '*');
        }

        var storeUrl = /iPad|iPhone|iPod/i.test(navigator.userAgent)
          ? FALLBACK_IOS_URL
          : FALLBACK_ANDROID_URL;

        if (window.mraid && typeof window.mraid.open === 'function') {
          window.mraid.open(storeUrl);
          return;
        }
        if (!isFramed) {
          var win = window.open(storeUrl, '_blank');
          if (win) win.opener = null;
        }
      }

      // 5. 核心玩法交互（累计 >= 3 次有效交互后触发 complete）
      stageEl.addEventListener('pointerdown', function (ev) {
        if (ev.target === ctaBtn) return;
        if (!audioUnlocked) {
          audioUnlocked = true;
          if (!isPaused) setAudioMuted(false);
        }

        // 若已进入通关结算尾屏，此时全屏点击才允许调用 download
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

> **Adseed 运行时实践对照**：在 Adseed 的 `vungle` Adapter（`vungle-entry.ts`）中，引擎将作品层的 `ctx.host.signal({ type: 'complete' })` 唯一映射为 `window.parent?.postMessage('complete', '*')`，将用户点击触发的 `ctx.host.openStore()` 映射为 `window.parent.postMessage('download', '*')`（并在容器额外暴露 `window.mraid.open` 时兼容调用，顶层浏览器直接预览时回退 `window.open`）。引擎严格将 `complete` 与 `openStore` 拆分为两个独立原语，从架构根源避免通关时双发被拒。

---

## 5. 创意内容与交互投放准则

- **首交互前静音与后台挂起**：首次玩家触摸前不得自动出声；收到 `ad-event-pause` 或页面切入后台时必须立即停止一切BGM与音效。
- **常驻可见的 CTA 按钮**：《Dos and Don'ts》要求整个试玩过程中画面上始终保有清晰可点击的导流 CTA 按钮（如“Install Now” / “Download”）。
- **全屏可点击热区仅限结算尾屏**：在核心玩法尚未完成前，禁止把整个画布做成一点就跳店的透明热区；只有在发送过 `'complete'` 进入最终结算页（End Screen）后，才允许开启全屏点击触发 `'download'`。
- **严禁自绘关闭按钮与诱导图标**：外层 Adaptive Creative 容器会根据发行商配置的倒计时统一绘制系统级关闭按钮与隐私图标。创意内严禁绘制任何 `×`、“跳过”图标，且界面四角应留出安全边距避免遮挡系统控件。
- **允许新手引导手势**：合理清晰的手指引导动画（Tutorial Hand）被官方鼓励，但不得欺骗诱导误触。

---

## 6. 数据上报与事件埋点

- **控制指令即核心漏斗信号**：在 Liftoff Monetize 原生规范中，`postMessage('complete', '*')` 与 `postMessage('download', '*')` 既是驱动外层容器与 ASOI 状态机的控制协议，也是平台统计试玩完成率与点击转化的核心依据。
- **无公开自定义关卡进度 JS API**：公开的 Adaptive Creative 文档未定义类似 AppLovin `ALPlayableAnalytics.trackEvent` 的多级关卡百分比埋点接口（注：Unity Playworks 文档中提及的 Vungle Insights 属于 Playworks 自有 Pro 工具服务，而非原生 Vungle WebView 注入的通用 JS API），切勿自行向第三方服务器发送遥测请求。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检规则（Validator Rules）

自动化渠道包预检工具针对 `vungle` 包应执行以下检查：

| 检查项 | 级别 | 判定标准 |
| --- | --- | --- |
| **压缩包格式与体积** | Error | 必须为 `.zip` 文件且压缩包字节数 `≤ 5,242,880`（5 MB），解压后总字节数建议同样 `≤ 5 MB` |
| **根目录入口与扁平层级** | Error | ZIP 根目录必须包含 `index.html`（或兼容模式下的 `ad.html`），且包内无任何子目录层级 |
| **必需事件字面量** | Error | HTML/JS 源码中必须明文匹配 `parent.postMessage` 与 `'download'`（或 `"download"`）；若标记为可玩 Playable，还须匹配 `'complete'`（或 `"complete"`） |
| **禁用代码特征** | Error | 严禁出现 `<script src="mraid.js"`、`document.location.reload`、外部 `http://` / `https://` 静态资源标签（商店回退链接字符串常量除外） |

### 7.2 官方真机测试流程（Creative Verifier App）

提审前强烈建议使用官方 **Creative Verifier** 在真机 SDK 内走完一遍验收：

1. 在测试手机/平板访问 `https://vungle.com/creative-verifier/` 下载安装对应 iOS / Android 版 **Creative Verifier**；
2. 打开 App 并**保持手机屏幕常亮解锁**，记录界面提示的局域网上传地址（形如 `http://192.168.1.xx:yyyy`）；
3. 在同一局域网下的电脑（或手机自身）浏览器访问该地址，拖入待测 `.zip` 包并点击 **Start Upload**；
4. 回到 Creative Verifier App 点击 **Test**，逐项验证：
   - 若报 `Error Code: 'index.html' NOT found!`：说明包内主文件被命名成了 `ad.html` 或包了一层外层文件夹，重命名为根目录 `index.html` 即可；
   - 若报 `Error Code: parent.postMessage('download','*') NOT found!`：说明缺少下载事件或构建阶段开启了字符串混淆加密；
   - 若网页端连接超时无法上传：检查手机是否锁屏息屏导致内置局域网服务挂起。

### 7.3 真实工程踩坑总结（Adseed & Playcools 实战）

1. **禁止使用字符串加密混淆（Playcools 血泪教训）**：Creative Verifier 与 Liftoff 后台机审都会对包体做静态字符串特征扫描。早期使用 `JavaScriptObfuscator` 将 `'download'` / `'complete'` 或 `postMessage` 编码成十六进制数组后，上传直接报 `parent.postMessage('download','*') NOT found!`。生产构建务必只做去空白/语法级压缩（如 UglifyJS/Terser 关闭字符串数组混淆），完整保留 `parent.postMessage('download', '*')` 与 `parent.postMessage('complete', '*')` 明文。
2. **跨渠道构建切勿共用“通关自动调 `openStore`”逻辑**：部分面向其他渠道的旧项目习惯在通关函数末尾同时写 `emitComplete(); openStore();`。这套代码导出到 Mintegral/AppLovin 或许只跳一次，但导出到 `vungle` 会因 `'complete'` 自带 ASOI 跳店而触发致命双跳。通关处只发 `complete` 信号，永远把 `openStore` 留给玩家主动点击。
3. **CSS `100vh` 在部分 Android 机型底部裁切**：部分带虚拟导航栏的旧版 Android WebView 中 `100vh` 大于实际可视容器高度，导致底部常驻 CTA 按钮半截被遮挡。改用 `height: 100%` 配合 `window.innerHeight` 动态排版后彻底根治。

### 7.4 提审前自检 Checklist

- [ ] 已与买量同学确认本次投往 **Liftoff Monetize / Direct（`vungle`）** 而非 Liftoff Accelerate DSP（`liftoff`）
- [ ] `.zip` 体积 `≤ 5 MB`，根目录直接是 `index.html`（无外层套娃目录、无嵌套子目录）
- [ ] 全包零外部网络请求，未引入 `<script src="mraid.js">`，未调用 `document.location.reload()`
- [ ] 首次触摸前完全静音；触发 `ad-event-pause` 或切后台时音频与动画立即暂停
- [ ] 画面全程有清晰可见的 CTA 按钮，点击仅触发 `parent.postMessage('download', '*')`
- [ ] 真实试玩 `≥ 3` 次有效交互后触发一次 `parent.postMessage('complete', '*')`，且同一帧绝未叠加触发 `'download'`
- [ ] 顶部左右角落未绘制自定义关闭按钮，并在 **Creative Verifier App** 真机横竖屏实测通过

---

## 8. 待确认边界与官方参考资料

- **待与 AM / 投放后台确认项**：
  1. 当前账户所使用的 Liftoff Direct / Monetize 上传入口是接收根目录 `index.html`（现行主流及 Creative Verifier 标准）还是特定历史模板要求的 `ad.html`；
  2. 本次 Campaign 版位是否要求配套上传 16:9 与 9:16 前贴视频（Video + Playable Endcard 模式），以及目标流量池默认的 ASOI 档位倾向；
  3. 账户是否启用任何私有 `VungleHelper` 扩展令牌（Token）或定制化遥测约定。
- **官方参考资料**：
  - [Liftoff / Vungle — Customize the Adaptive Creative Experience](https://support.vungle.com/hc/en-us/articles/360057120251-Customize-the-Adaptive-Creative-Experience)
  - [Liftoff / Vungle — Adaptive Creative Asset Requirements](https://support.vungle.com/hc/en-us/articles/360061060131-Adaptive-Creative-Asset-Requirements)
  - [Liftoff / Vungle — Dos and Don'ts of Adaptive Creative](https://support.vungle.com/hc/en-us/articles/360056663752-Dos-and-Don-ts-of-Adaptive-Creative)
  - [Liftoff / Vungle — Understand Adaptive Creative](https://support.vungle.com/hc/en-us/articles/360056661852-Understand-Adaptive-Creative)
  - [Liftoff / Vungle — Call the Liftoff Monetize SDK and ASOI](https://support.vungle.com/hc/en-us/articles/360056671952-Call-the-Liftoff-Monetize-SDK-and-ASOI)
  - [Liftoff / Vungle — Test Your Playable Asset With Our Creative Verifier](https://support.vungle.com/hc/en-us/articles/4908908675355-Test-Your-Playable-Asset-With-Our-Creative-Verifier)
  - [Liftoff / Vungle — Creative Asset Requirements](https://support.vungle.com/hc/en-us/articles/360057064312-Creative-Asset-Requirements)
