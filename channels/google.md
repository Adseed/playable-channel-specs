---
channelId: google
displayName: Google Ads
vendor: "Google (Google Ads App Campaigns)"
status: active
protocolFamily: google-exitapi
campaignContext:
  placementTypes: ["interstitial-playable", "rewarded-video-iec", "display-html5-banner"]
  companionAssets:
    leadInVideoRequired: not-required
    thumbnailSidecarRequired: false
    notes: "Google Ads App Campaigns 采用资产池（Asset Group）自动混排机制：单个广告组（Ad Group）最多可上传 20 个 HTML5 (.zip) 资产，并建议同步配齐最多 5 条标题、5 条描述、20 张图片与 20 条视频资产。HTML5 试玩资产无需像社交信息流那样逐个绑定 1:1 前置引导视频，容器会自动组合应用图标与文案在 Google Display Network / AdMob 展示全屏试玩；但因 HTML5 不覆盖搜索与 YouTube 纯视频流，缺少配套视频/图文会导致版位覆盖受限。"
  testingTools:
    - name: "Google Ads Ad Group Asset Upload & Preview"
      url: "https://ads.google.com/"
      usage: "在 App Campaign 对应广告组的 Ads & assets -> HTML5 区域上传 .zip 包，触发 Google 官方实时静态扫描器（检查扩展名、ExitApi、相对路径与包体大小），上传通过后点击资产卡片在嵌入式预览窗核验横竖屏与交互。"
    - name: "Google Ads HTML5 Validator (Legacy / Deprecated)"
      url: "https://h5validator.appspot.com/adwords/asset"
      usage: "历史独立网页预检工具，Google 已陆续停止维护并关停上传功能；若访问提示弃用或上传报错，请直接以 Google Ads 广告组资产上传校验器为准。"
    - name: "Local Opaque-Origin Sandbox Harness"
      url: null
      usage: "本地使用 <iframe sandbox=\"allow-scripts allow-popups\">（严禁添加 allow-same-origin）挂载 index.html，提前复现匿名源沙盒下的 localStorage / sessionStorage / cookie SecurityError 与 ExitApi 调用链路。"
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
      description: "在 <head> 静态引入 Google 官方 exitapi.js，启动时强校验 ExitApi.exit 可调用，CTA 调用字面量 ExitApi.exit()；普通浏览器打开会跳转 Google 官方测试落地页"
    - id: "browser-direct"
      default: false
      experimental: true
      description: "实验性：不主动引入远程 exitapi.js（host-optional），运行时若检测到宿主注入的可调用 ExitApi.exit 则优先调用，否则打开包内 storeDestination 商店链接"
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
    visibility: "window.gameStart() / window.gameClose() (with document visibility fallback)"
    audioVolume: null
    viewport: "window resize + host container bounds"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: channel-sensitive
validatorRules:
  requiredCodePatterns:
    - "https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js"
    - "ExitApi.exit"
    - "ad.orientation"
  forbiddenCodePatterns:
    - "mraid.js"
    - "Enabler.js"
  notes: "正式投放（official-sdk 模式）必须在 index.html 的 <head> 中以静态 <script src=\"https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js\"></script> 引入官方脚本（禁止运行时 createElement 动态插入），且 JS 源码中必须保留未混淆的 ExitApi.exit() 明文字面量。解压检查：(1) 压缩后 .zip <= 5,242,880 bytes，条目总数 <= 512；(2) 所有文件扩展名严格限制在 [css, gif, html, jpeg, jpg, js, png, svg] 白名单内，裸 .mp4/.mp3/.webp/.json/.atlas/.woff2 一律阻断；(3) 文件与目录名仅含字母、数字及 ._-（禁空格与特殊字符）；(4) 扫描未包裹 try/catch 的 localStorage/sessionStorage/cookie/indexedDB 调用并告警。若导出选择实验性 browser-direct 模式，预检器需按模式豁免 exitapi.js 静态标签检查。"
reviewRedLines:
  - "上传的 .zip 包体超过 5 MB（5,242,880 bytes）或 ZIP 内文件总数超过 512 个，或文件名含空格及非 ASCII 特殊符号"
  - "ZIP 内独立存放白名单以外的文件扩展名（如裸 .mp4、.mp3、.webp、.json、.atlas、.woff2 会被 Google 上传校验器直接拒收；必须内联进 HTML）"
  - "未在 <head> 静态包含 exitapi.js 脚本，或代码中缺少明文字面量 ExitApi.exit() 调用（动态创建 script、字符串拼接或混淆加密会导致静态扫描失败）"
  - "代码假设拥有同源存储权限（Google 在仅有 allow-scripts、无 allow-same-origin 的匿名源沙盒 iframe 中运行创意，未捕获异常读写 localStorage/cookie/indexedDB 会直接抛 SecurityError 导致白屏）"
  - "混入 mraid.js、Google Studio Enabler.js、AMPHTML 标签、未授权外部网络请求或无用户点击的自动重定向跳转"
  - "画面长期展示误导性虚假鼠标指针、持续闪烁的假引导手指或自定义伪造关闭按钮（Google Ads 政策极易按误导交互拒登）"
evidence:
  grade: A
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Google Ads Help — About HTML5/Playable Ads for App Campaigns"
      url: "https://support.google.com/google-ads/answer/9981650?hl=en"
    - title: "Google Ads Help — Fix Issues with HTML5 Assets for App Campaigns"
      url: "https://support.google.com/google-ads/answer/12771973?hl=en"
    - title: "Google Ad Manager Help — Traffic HTML5 Creatives (Product Comparison)"
      url: "https://support.google.com/admanager/answer/7046902?hl=en"
---

# Google Ads 渠道投放规范与工程实践（`google`）

## 1. 渠道定位与投放版位

Google Ads（本规范特指 **App Campaigns for Installs 应用安装广告系列中的 HTML5 / Playable 资产**）是全球买量规模最大、但**静态上传校验器与广告政策审核最严苛**的核心渠道之一。

### 1.1 版位覆盖与广告组资产配额（官方已核实）
- **适用战役子类型**：仅支持 **App campaigns for installs（应用安装）**；Google 官方明确说明 **App campaigns for engagement（应用互动）** 与 **App campaigns for pre-registration（预注册）** 目前不支持 HTML5 资产，且不支持 AMPHTML 格式。
- **实际展现版位**：HTML5 / Playable 资产主要投放在 **Google Display Network（GDN 展示广告网络，核心为 AdMob 应用内插屏 Interstitial 与激励试玩库存）**。系统会自动将上传的 HTML5 包与广告组内的应用商店图标、标题、描述组合成全屏试玩广告或带试玩入口的富媒体广告。
- **广告组（Ad Group）资产数量上限与配套要求**：
  - 每个广告组最多可上传 **20 个 HTML5（`.zip`）文件**；
  - **无需 1:1 绑定前置引导视频（Lead-in Video）**：与 Meta / Snapchat 不同，Google App Campaigns 采用资产池自动组合模型，单个 HTML5 包可独立参竞 AdMob 全屏试玩版位；
  - **买量投放配套建议**：由于 HTML5 资产本身不会直接投放到 Google Search、Google Play 搜索结果或 YouTube 纯视频流中，投放侧应在同一个广告组内同步配齐文本（最多 5 条标题 + 5 条描述）、图片（最多 20 张）与横竖屏视频（最多 20 条），以免机器学习因资产类型单一而损失 YouTube / Discover 流量。

### 1.2 严禁混淆 Google 旗下其他 HTML5 广告产品

| 产品线 | 交付与体积上限 | 跳转 SDK 合同 | 适用关系 |
| --- | --- | --- | --- |
| **Google Ads App Campaigns（本渠道 `google`）** | `.zip` 压缩包 **≤ 5 MB**、文件数 **≤ 512**、严格扩展名白名单 | `<head>` 静态加载 `exitapi.js` + `ExitApi.exit()` | **本文档唯一目标渠道** |
| **Google Ad Manager（GAM / 原 DFP）** | `.zip` 或单 HTML，但 bundle 或解压总大小通常限制 **≤ 1 MB** | `clickTag` 变量标准 | 规则完全不同，不可混用本配置 |
| **Campaign Manager 360 / Studio（GWD Studio）** | Studio 托管富媒体规格 | `Enabler.js` + `Enabler.exit()` | **严禁**将 `Enabler.js` 混入 App Campaigns 包 |

---

## 2. 交付包规格与大小口径

- **交付物理形态**：标准 **`.zip` 压缩归档**，根目录必须包含入口 `index.html`（【官方已核实】）。
- **大小计算口径**：
  - **官方公开口径**：按**上传的 `.zip` 归档文件字节数**计算，硬上限 **5 MB（5,242,880 bytes）**，工程推荐预留安全余量控制在 **≤ 5,000,000 bytes（约 4.77 MB）**；ZIP 内文件总数 **≤ 512 个**（【官方已核实】）。
  - **文件名字符集限制**：ZIP 内所有文件与目录名称仅允许使用标准英文字母、数字、句点 `.`、连字符 `-` 与下划线 `_`，**严禁包含空格、中文字符、URL 编码百分号 `%` 或特殊符号**（【官方已核实】）。
- **ZIP 文件扩展名严格白名单（头号拒收陷阱）**：
  - Google 官方排障文档（Answer `12771973`）明确规定，App Campaign HTML5 `.zip` 内仅允许出现以下 8 种文件扩展名（【官方已核实】）：
    **`.css`、`.gif`、`.html`、`.jpeg`、`.jpg`、`.js`、`.png`、`.svg`**。
  - **直接后果**：任何游戏常用的裸 `.mp4`、`.webm`、`.mp3`、`.ogg`、`.webp`、`.avif`、独立 `.json`（如 Spine 骨骼 / 关卡配置）、`.atlas`、`.bin`、`.wasm` 或字体 `.woff2`/`.ttf`，只要作为独立文件出现在 ZIP 目录树中，**上传 Google Ads 时会被静态校验器 100% 拦截拒收**。
  - **Adseed 生产工程解法（`single-html` inside ZIP）**：将全部媒体资源（图片、音频、视频）与文本数据（Document JSON、Spine JSON/atlas）编码为内联 Data URI / 安全 JSON 数据块嵌入唯一的 `index.html` 中，再将单个 `index.html` 打包进 `.zip`。这样 ZIP 内只有 `index.html` 1 个合法文件，既彻底规避扩展名黑名单，又借助外层 ZIP Deflate 算法消除了 Base64 约 33% 的文本体积膨胀（【生产实践已验证】）。
- **外部网络请求限制**：
  - 禁止运行时发起任何业务 HTTP/HTTPS 请求（`fetch`、`XMLHttpRequest`、WebSocket、外部图片/音视频/统计探针）。
  - Google 官方仅豁免极少数 Google 官方托管库地址（核心是 `https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js` 及 Google Hosted Libraries / Google Fonts；建议除 `exitapi.js` 外全部本地内联，保持零额外外链）。
- **匿名源严格沙盒 iframe（`SecurityError` 崩溃陷阱）**：
  - Google 官方明确说明 HTML5 Playable 运行在仅开启 `sandbox="allow-scripts"`（**未开启 `allow-same-origin`**）的沙盒 iframe 中（【官方已核实】）。
  - 在这种 `null` opaque origin 环境下，直接访问 `window.localStorage`、`window.sessionStorage`、`document.cookie`、`indexedDB` 或尝试访问 `window.top.location`，浏览器会同步抛出 `DOMException: SecurityError`！第三方游戏引擎（如 Cocos Creator `sys.localStorage`、Pixi/Three 缓存插件）若未做全局 `try / catch` 内存降级，会导致首帧直接白屏死机。

---

## 3. 方向、视口与附属文件

- **头部方向与尺寸 Meta 声明（`<head>` 必填）**：
  - Google Ads 通过 `<head>` 中的 `<meta>` 标签识别创意支持的屏幕方向（无需 `config.json`）：
    ```html
    <!-- 同时支持竖屏与横屏自适应（推荐全屏 Playable 默认采用） -->
    <meta name="ad.orientation" content="portrait,landscape">
    ```
  - 若创意仅针对单一方向设计，可分别声明 `content="portrait"`（或对应 `<meta name="ad.size" content="width=320,height=480">`）与 `content="landscape"`（或 `<meta name="ad.size" content="width=480,height=320">`）。
- **全屏响应式视口规范**：
  - 不要将画布写死为 `320x480` 固定像素；容器在手机与平板（如 `9:16`、`19.5:9`、`4:3`、`16:9`）上会全屏拉伸挂载。必须监听 `window.addEventListener('resize', ...)` 与 `visualViewport` 动态重排 UI，不得依赖 `screen.orientation` 锁定接口。
- **附属侧车文件（Sidecar）**：无（不需要 `config.json`，也不需要缩略图侧车文件）。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 官方标准协议与静态扫描要求（官方已核实）
1. **静态引入 `exitapi.js`**：必须在 `index.html` 的 `<head>` 中以明文静态标签加载：
   ```html
   <script src="https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js"></script>
   ```
   > 严禁通过 JS `document.createElement('script')` 动态拼接插入，否则静态上传扫描器无法识别 ExitAPI 依赖。
2. **字面量调用 `ExitApi.exit()`**：当且仅当玩家主动点击安装/下载 CTA 按钮时，执行无参调用：
   ```js
   window.ExitApi.exit();
   ```
   - **不接收商店 URL 参数**：真实跳转的 Google Play / App Store 落地页完全由广告主在 Google Ads Campaign 绑定的 App ID 决定；
   - **禁止混淆函数名**：切勿使用 `JavaScriptObfuscator` 将 `ExitApi.exit()` 拆成 `window['Exit' + 'Api']['ex' + 'it']()` 或 Base64 数组索引，否则 Google 上传校验器会报缺少点击出口。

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
  <!-- 1. 静态引入 Google 官方 ExitAPI（正式投放必填） -->
  <script src="https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js"></script>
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
      // 2. 兼容部分容器预检的默认 clickTag 兜底声明
      window.clickTag = window.clickTag || "https://www.google.com";

      // 3. 匿名源沙盒（无 allow-same-origin）安全存储封装：严禁裸调 localStorage
      var memoryStore = Object.create(null);
      function safeGetItem(key) {
        try { return window.localStorage.getItem(key); } catch (e) { return memoryStore[key] || null; }
      }
      function safeSetItem(key, value) {
        try { window.localStorage.setItem(key, String(value)); } catch (e) { memoryStore[key] = String(value); }
      }

      // 4. 首交互前强制静音门控 + 容器可见性暂停/恢复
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

      // 兼容聚合/部分容器注入的生命周期钩子
      window.gameStart = function () { isContainerVisible = true; syncAudioAndSimulation(); };
      window.gameClose = function () { isContainerVisible = false; syncAudioAndSimulation(); };

      // 5. 视口自适应重算
      function onViewportResize() {
        var w = window.innerWidth || document.documentElement.clientWidth;
        var h = window.innerHeight || document.documentElement.clientHeight;
        var isLandscape = w > h;
        // 驱动引擎 Canvas 尺寸与横竖屏布局重排
      }
      window.addEventListener("resize", onViewportResize);
      onViewportResize();

      // 6. CTA 点击出口：保留明文字面量 ExitApi.exit()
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
由于官方 `exitapi.js` 在普通桌面/手机浏览器中仍然会创建 `window.ExitApi` 对象，点击 CTA 时默认打开 Google 官方英文测试提示页而非客户的真实商店链接，常导致客户验收误以为“跳店坏了”。为此 Adseed 在导出 `google` 时显式提供两个受约束的装配选项（`config.storeRedirect`）：
- **`official-sdk`（默认，正式买量必选）**：`<head>` 静态写入 `exitapi.js`（`remote-loaded`）；启动时强制校验 `ExitApi.exit` 可调用（若离线断网缺失则以 `adapter_capability_missing` 明确失败，绝不静默降级直链）；CTA 直接调用 `ExitApi.exit()`。
- **`browser-direct`（实验性，仅供网页预览/直链验收）**：不生成远程 `exitapi.js` 标签（声明为 `host-optional`）；每次点击 CTA 时若检测到宿主环境注入了可调用的 `ExitApi.exit` 则调用它，否则按 iOS / Android 设备 UA 从包内 `storeDestination` 打开对应商店链接。界面与文件名均带有明确标识，不伪装成已通过 Google Ads 后台验证的正式投放包。

---

## 5. 创意内容与交互投放准则

- **引导手指 / 虚假光标敏感红线（Google 专属高频拒登点，生产实践已验证）**：
  - Google Ads 广告政策对“误导性界面元素（Trick-to-click / 模拟系统光标或持续点击的假手指图标）”执行极严的机审与人审。同一套带手指引导的创意在 AppLovin / Unity / Meta 正常过审，在 Google Ads 却极易被判违规拒登。
  - **工程推荐做法**：为 Google 渠道单独关闭“手型/鼠标指针”贴图，改用目标元素自身的高亮呼吸光圈、缩放脉冲或简短文字提示（如 `"Drag to merge"`）。在 Adseed 架构中，作品根部通过只读渠道输入显式控制：
    ```ts
    const showGuideHand = ctx.host.channel !== 'google'
    ```
- **首交互前严格静音（Muted until Interaction）**：在玩家产生首次真实触摸/点击前，严禁自动播放任何 BGM 或音效（包括 `<video>` 音轨）。
- **严禁自动跳店（No Auto-Redirect）**：严禁倒计时结束、通关结算或满屏透明遮罩在非 CTA 意图下自动调用 `ExitApi.exit()`。每次触发 `ExitApi.exit()` 必须源自用户对明确可见下载/安装入口的主动点击。
- **禁止自绘关闭按钮 & 预留系统角标安全区**：Google 容器会在屏幕顶部/角落统一渲染关闭按钮（`X`）、倒计时与 Google `AdChoices / (i)` 广告标识。创意严禁自绘假关闭按钮或虚假倒计时，且四周边缘（建议顶部 ≥ 48px、四角 ≥ 40px）不得放置关键交互按钮。

---

## 6. 数据上报与事件埋点

- **无创意内自定义埋点 SDK**：Google Ads App Campaigns **不向 HTML5 创意暴露任何关卡进度、通关或自定义事件 JS API**，并且严禁向外部统计服务器发送埋点请求（【官方已核实】）。
- **后台核心指标统计逻辑**：Google 容器会自动接管并统计展现（Impressions）、有效互动（Engagements，通常在玩家发生首次有效交互时计入）以及通过 `ExitApi.exit()` 触发的点击与后续归因安装转化。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 自动化预检器（Validator）实现清单
开发内部渠道包预检工具时，针对 `google` 渠道包应依次执行以下检查：
1. **归档与计数检查**：文件后缀为 `.zip`，压缩包字节数 `<= 5,242,880`（超过 `5,000,000` 给黄色预警），内部总条目数 `<= 512`，根目录存在 `index.html`。
2. **路径与扩展名白名单检查**：遍历所有 ZIP Entry，拒绝任何含空格/非 `[A-Za-z0-9._/-]` 字符的路径；取文件小写后缀，凡不在 `css, gif, html, jpeg, jpg, js, png, svg` 集合内（且非目录项）直接判 Error。
3. **HTML 头部与 SDK 静态扫描**：解析 `index.html`，确认存在 `<meta name="ad.orientation" ...>`；在默认 `official-sdk` 模式下确认 `<head>` 存在静态 `<script src="https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js"></script>`，并在合并 HTML 内联脚本与全部 `.js` 文件后匹配到未注释的 `ExitApi.exit(` 字面量。
4. **违禁依赖与沙盒崩溃风险扫描**：若扫描到 `mraid.js`、`Enabler.js`、外部非白名单 `http(s)://` 资源引用判 Error；若扫描到裸 `localStorage`、`sessionStorage`、`indexedDB`、`document.cookie` 且附近无异常捕获包装，给出高危沙盒崩溃 Warning。

### 7.2 官方预览与真机测试方法
1. **本地沙盒预检（必做）**：切勿仅双击打开 `index.html` 测试（`file://` 既测不出无 `allow-same-origin` 的 `SecurityError`，也可能因跨域限制表现失真）。应在本地 HTTP 服务下用 `<iframe sandbox="allow-scripts allow-popups" src="./index.html">` 包裹测试：能正常加载、交互、调整窗口宽高比且点击 CTA 弹出 Google ExitAPI 提示页即为本地通过。
2. **Google Ads 后台资产级实测**：注意早期广泛使用的独立网页工具 `h5validator.appspot.com` 已被 Google 弃用关停；当前权威验证方式是登录 Google Ads 后台，进入任意草稿或测试 App Campaign 广告组的 **Ads & assets -> HTML5** 上传该 `.zip`，通过上传校验后点击资产预览图标检查渲染表现。

### 7.3 真实生产踩坑总结与提审 Checklist
- [ ] **单 HTML 内联再压 ZIP 是否已启用**：确认未将 `.mp3`、`.mp4`、`.webp`、Spine `.json`/`.atlas` 裸露在 ZIP 文件列表中。
- [ ] **构建混淆器是否放行了 `ExitApi.exit`**：若使用 Terser / UglifyJS，确保属性名与全局对象 `ExitApi.exit` 未被 mangle 或字符串加密（Playcools 历史排障曾因 `JavaScriptObfuscator` 加密跳转代码导致静态校验全挂）。
- [ ] **匿名沙盒存储是否已兜底**：引擎音频开关、最高分、新手引导标记读写 `localStorage` 时已全部包裹 `try / catch`。
- [ ] **Google 渠道专属去引导手**：已在 `google` 渠道预览模式下核对隐藏假手指/光标后，首屏仍有清晰的视觉高亮或文字微引导。

---

## 8. 待确认边界与官方参考资料

- **三层证据边界说明**：
  - **已从官方公开文档核实（Grade A）**：`.zip` 交付格式、5 MB 归档上限、512 文件上限、每广告组最多 20 个 HTML5 资产、8 类允许的文件扩展名白名单、`ad.orientation` meta 标签、静态 `exitapi.js` + `ExitApi.exit()` 合同、仅 `allow-scripts` 无 `allow-same-origin` 的沙盒运行环境、首交互前静音要求。
  - **已由 Adseed / Playcools 生产实践验证**：`single-html` 内联 Data URI 后封装单文件 ZIP 以合法承载音视频/骨骼数据并压低包体；Google 渠道隐藏引导手指显著降低政策拒登率；UglifyJS/Terser 保留明文 API 调用避免静态扫描误杀。
  - **待向 Google AM 或真实后台持续确认项**：
    1. Google Ads 后台除校验上传 `.zip <= 5 MB` 外，是否在不同投放子网络中存在未公开的解压后总字节数或解码峰值内存硬阈值；
    2. 实验性 `browser-direct` 模式（不引入 `exitapi.js`）仅用于客户网页直链验收，其在真实 Google Ads 上传器中通常无法通过 ExitAPI 静态检查，严禁向客户承诺可直接用于买量上刊。
- **官方参考资料**：
  - [Google Ads Help — About HTML5/Playable Ads for App Campaigns](https://support.google.com/google-ads/answer/9981650?hl=en)
  - [Google Ads Help — Fix Issues with HTML5 Assets for App Campaigns](https://support.google.com/google-ads/answer/12771973?hl=en)
  - [Google Ad Manager Help — Traffic HTML5 Creatives](https://support.google.com/admanager/answer/7046902?hl=en)
