---
channelId: mraid
displayName: MRAID
vendor: "Generic IAB MRAID 2.0 / 3.0 Container"
status: active
protocolFamily: mraid
campaignContext:
  placementTypes: ["standalone-playable", "interstitial-playable", "rewarded-video-iec", "display-html5-banner"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "独立全屏插屏（Interstitial Playable，OpenRTB instl=1）直接上传单文件 HTML 即可投放；若作为激励视频互动结束卡（Rewarded Video IEC / VAST Companion）投放，需在对应 DSP 或广告网络后台配套上传 15~30 秒前置视频（MP4）及应用图标/商店元数据；部分程序化 DSP 建议额外提供一张静态兜底图（Fallback End Card）用于不支持 MRAID 的长尾席位。"
  testingTools:
    - name: "IAB MRAID WebTester (Open-Source Archive)"
      url: "https://github.com/InteractiveAdvertisingBureau/mraid-web-tester"
      usage: "IAB 官方开源的浏览器端 MRAID 容器模拟器（原线上域名 webtester.mraid.org 已停服归档），可在本地启动用于调试 MRAID 2.0 状态机（loading -> default -> hidden）、容器尺寸与 mraid.open 调用拦截。"
    - name: "AppLovin Playable Preview"
      url: "https://p.applov.in/playablePreview"
      usage: "业界通用的免费真机扫码 MRAID 2.0 测试台：上传不带 <script src=\"mraid.js\"> 的单文件 HTML 后用测试 App 扫码，实测全屏 WebView 首屏耗时、横竖屏旋转与可见性暂停行为。"
    - name: "Unity Ads Testing App (MRAID 3.0)"
      url: "https://docs.unity.com/grow/en-us/ads/creatives/playable-ads"
      usage: "用于在 iOS / Android 真机 WebView 中验证 MRAID 3.0 专属事件（exposureChange、audioVolumeChange）以及低端机内存峰值表现。"
    - name: "DSP MRAID Tag Sandbox (Crisp / Kayzen / Adform Preview)"
      url: null
      usage: "面向程序化交易市场（历史上常沿用 Crisp MRAID Tester 或各 DSP 内置沙盒）投放前，使用目标 DSP 后台提供的扫码预览工具核验 <script src=\"mraid.js\"> 拦截及归因点击宏展开。"
delivery:
  artifactFormat: standalone-html
  zipLayout: null
  entryFile: "<name>.html"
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
    visibility: "mraid viewableChange / exposureChange / stateChange"
    audioVolume: "mraid audioVolumeChange"
    viewport: "window resize + host container bounds"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: allowed
validatorRules:
  requiredCodePatterns:
    - "mraid"
    - "mraid.open"
  forbiddenCodePatterns:
    - "mraid.useCustomClose(true)"
    - "window.location.href"
    - "top.location"
    - "http://"
  notes: "通用 MRAID 单文件 HTML 必须保留明文的 mraid 与 mraid.open 调用字面量供 DSP 静态扫描器识别（禁止对桥接层开启字符串数组混淆）；严禁把本地 mock 的 mraid.js 实现代码打包进交付产物覆盖宿主 window.mraid；外部 http/https 资源引用应为 0。"
reviewRedLines:
  - "单文件 HTML 包含外部网络请求（fetch、XHR、CDN 脚本、远程字体或外链音视频）或超过目标交易市场字节上限"
  - "将本地调试用的 mock mraid.js 源码内联进正式包，导致运行时覆盖广告客户端注入的真实 window.mraid 对象"
  - "代码硬依赖仅 MRAID 3.0 才存在的 API（如 MRAID_ENV、unload）导致在 MRAID 2.0 宿主崩溃，或只监听已弃用的 viewableChange 而在纯 3.0 容器中漏接曝光信号"
  - "未处理 mraid.getState() === 'loading' 就绪握手与监听注册竞态，在容器尚未初始化完成前提前调用 mraid 方法"
  - "首次用户真实触摸前自动播放声音、调用 mraid.useCustomClose(true) 隐藏系统关闭按钮、自绘假关闭按钮或无交互自动跳店"
evidence:
  grade: A
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "IAB Tech Lab — MRAID (Mobile Rich Media Ad Interface Definitions)"
      url: "https://iabtechlab.com/standards/mraid/"
    - title: "IAB Tech Lab — MRAID 3.0 Final Specification (PDF)"
      url: "https://iabtechlab.com/wp-content/uploads/2018/06/MRAID_3.0_FINAL_June_2018.pdf"
    - title: "IAB Tech Lab — MRAID 2.0 Specification (PDF)"
      url: "https://www.iab.com/wp-content/uploads/2015/08/IAB_MRAID_v2_FINAL.pdf"
---

# 通用 MRAID 渠道投放规范与工程实践（`mraid`）

## 1. 渠道定位与投放版位

**MRAID（Mobile Rich Media Ad Interface Definitions）** 是由 IAB Tech Lab 制定的移动应用内富媒体与互动试玩广告（In-App Rich Media & Playable Ads）工业标准接口规范。在移动买量生态中，`mraid` 具有双重核心角色：

1. **所有程序化 MRAID 交易市场的通用交付母包**：面向未单独建立私有协议的 **OpenRTB 移动 DSP / SSP / Ad Exchange**（如 **Kayzen、InMobi Exchange、Verve Group、Aarki、Opera Ads、PubMatic、Magnite、Adform** 等），以及代理商/广告主在桌面或手机浏览器直接双击预览验收的通用单文件 HTML。在 OpenRTB 2.5/2.6 竞价协议中，流量主通过 `imp.banner.api` 字段声明容器能力：**`5` 代表 MRAID 2.0，`6` 代表 MRAID 3.0**（历史遗留 `3` 代表 MRAID 1.0）。
2. **多渠道底层共享协议基座**：不仅通用 `mraid` 渠道使用该规范，本仓库中的 `unity`（MRAID 3.0）、`applovin`（MRAID 2.0 + Analytics）、`ironsource`、`adcolony`、`liftoff`、`chartboost`、`tapjoy`、`appier` 等渠道在容器生命周期、可见性管理与 `mraid.open` 跳店机制上全部构建在同一套 MRAID 2.0/3.0 最大交集模型之上。

### 核心投放版位与后台配套素材

| 版位类型 (`placementTypes`) | OpenRTB / 后台形态 | 交互时机与时长特征 | 广告后台配套素材要求 (`companionAssets`) |
| --- | --- | --- | --- |
| **独立全屏插屏试玩** (`standalone-playable` / `interstitial-playable`) | `imp.instl = 1` 全屏 HTML/MRAID Ad Markup | 广告弹出即直接进入可玩画面；宿主通常在 5~15 秒后展示原生关闭按钮 | **无需前置视频**；仅上传单文件 `.html`（部分 DSP 要求填写标题、应用图标与商店目标链接） |
| **激励视频互动结束卡** (`rewarded-video-iec`) | VAST 视频流 + `<CompanionAds>` MRAID HTML 资源 | 用户先观看完 15~30 秒激励视频，视频播放完毕后无缝切入 MRAID 试玩页 | **必须配套前置视频**（通常要求 9:16 竖版与 16:9 横版 H.264 MP4）+ 应用图标 + 可选静态兜底图 |
| **富媒体展示横幅** (`display-html5-banner`) | 标准内嵌版位（如 300×250 MREC） | 嵌在应用内容流或关卡结算框内，支持轻交互或展开（`expand`，但买量试玩极少用展开） | 仅上传单 HTML，但包体通常受严苛限制（≤ 500 KB ~ 2 MB） |

---

## 2. 交付包规格与大小口径

- **交付形态**：**单个自包含 `.html` 文件**（`standalone-html`），所有 HTML 结构、CSS 样式、JavaScript 引擎与业务逻辑、图片、音频、视频及字体全部内联，无外部附属文件。
- **大小计算口径（`single-html-bytes`）**：
  - 按最终产出的**单个 `.html` 文件原始字节数**直接计量（外层无 ZIP Deflate 抵消 Base64 膨胀）。
  - **行业通用上限**：主流独立游戏网络与多数 Playable 专席上限为 **5 MB（5,242,880 bytes）**，常规交付建议控制在 **≤ 5,000,000 bytes（约 4.76 MiB）**。
  - **程序化广撒网分档建议**：在 OpenRTB 公开竞价市场中，不同 SSP 的 `max_creative_size` 差异显著（例如 ironSource Exchange 限制 4 MB，Digital Turbine 推荐 ≤ 2 MB，部分日韩本地 SSP 限制 2~3 MB）。若同一份通用 `mraid` 包计划跨多家程序化 DSP 广撒网，建议在素材压缩阶段优先压至 **≤ 2 MB ~ 3.5 MB** 以换取最高竞价填充率。
- **内联与零外部请求铁律**：
  - 二进制媒体转为 `data:<mime>;base64,...` 内联后体积会精确增加约 **33.3%**（`ceil(n / 3) * 4`），因此 5 MB 单 HTML 预算下原始二进制图片与音视频总和通常不能超过 **3.4 MB**。
  - **严禁任何外部网络请求**：运行时禁止发起 `fetch`、`XMLHttpRequest`、`navigator.sendBeacon`、WebSocket，禁止加载外部 CDN 脚本、Google Fonts 或第三方统计像素。

---

## 3. 方向、视口与附属文件

### 3.1 横竖屏自适应与视口真源
- **双方向响应式必备**：同一份 HTML 必须同时适配 **竖屏（Portrait）** 与 **横屏（Landscape）**，兼容全面屏手机（19.5:9 / 20:9）、标准手机（16:9）与平板（4:3 / 3:4）。
- **视口尺寸读取原则**：推荐直接以 `window.innerWidth` / `window.innerHeight`（配合 `visualViewport` 与 `window.addEventListener('resize', ...)`）作为画布排版的唯一实时几何真源。
  - *工程避坑*：虽然 MRAID 规范定义了 `mraid.getMaxSize()`、`mraid.getScreenSize()` 与 `sizeChange` 事件，但在真实线上数十款聚合 SDK WebView 中，部分宿主在屏幕旋转瞬间返回的 `getScreenSize()` 包含系统状态栏或未乘除 DPR，甚至晚于 WebView 实际布局更新；监听标准 `window.resize` 并读取挂载容器 `getBoundingClientRect()` 在所有 MRAID 2.0/3.0 容器中最稳定可靠。
  - **不要依赖 `mraid.setOrientationProperties({ forceOrientation })` 锁定屏幕方向**：现代聚合 SDK 普遍由广告位配置控制旋转权限，强行调用锁定方向在部分 iOS WebView 中会导致视口错位或被容器静默忽略。

### 3.2 核心分水岭：`<script src="mraid.js"></script>` 何时加、何时不加？

这是跨平台 MRAID 交付最常踩坑的细节。IAB 规范原本设计由创意在 `<head>` 声明 `<script src="mraid.js"></script>`，由客户端容器拦截该请求并注入原生桥接代码（**注意：任何情况下都绝对禁止把真实的或 mock 的 `mraid.js` 文件打包/内联进产物中！**）。但在实际行业演进中分化出了三类宿主：

| 宿主类型 | 代表平台 | HTML `<head>` 是否写 `<script src="mraid.js"></script>` | 原因与工程处理 |
| --- | --- | --- | --- |
| **A. 自动全局注入且排斥标签型** | AppLovin、Unity Ads | **严禁添加** | 客户端在 WebView `onPageStarted` 阶段直接注入 `window.mraid`，其后台静态审核器一旦扫到 `<script src="...">` 外链标签可能判定违规或触发无效 404 |
| **B. 标签拦截挂载型** | AdColony (DT Exchange)、ironSource Exchange、Smadex、部分传统 OpenRTB 2.0 SSP | **必须添加** | 宿主通过拦截 WebView 对同级相对路径 `mraid.js` 的请求才向页面注入桥接脚本；若缺失该标签，`window.mraid` 将始终为 `undefined` |
| **C. 现代兼容型与本地浏览器验收** | Chartboost、Tapjoy、Liftoff、现代 MRAID 3.0 SDK 及桌面浏览器预览 | **默认不加**（部分 DSP 托管后台上传时会自动在头部补齐） | 在 Adseed 交付矩阵中，默认 `mraid` 渠道保持纯净单 HTML（`headHostScripts: []`）；若下游买量方对接的特定 DSP 明确要求包含 `<script src="mraid.js"></script>`，可直接使用同为标准 MRAID 协议且开启了 `headHostScripts: ['mraid.js']` 的 `adcolony` / `ironsource` 规格，或在打包器中开启宿主脚本声明开关 |

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 MRAID 2.0 与 MRAID 3.0 核心差异对照

由于买量市场上 MRAID 2.0（如 AppLovin、DT Exchange、Chartboost、Tapjoy）与 MRAID 3.0（如 Unity Ads、部分新版 SSP）长期并存，**生产级代码绝不能只写 2.0 或只写 3.0，必须提取两者的兼容并集**：

| 能力维度 | MRAID 2.0（OpenRTB `api: 5`） | MRAID 3.0（OpenRTB `api: 6`） | 跨版本兼容工程策略 |
| --- | --- | --- | --- |
| **环境预探测** | 无标准预注入对象，需等待 `mraid.getState()` | WebView 加载 HTML 前预注入全局 `window.MRAID_ENV`（含 `version`、`sdk`、`sdkVersion`、`appId`） | 绝不强依赖 `MRAID_ENV`；仅在存在时作诊断日志，一切控制流以 `window.mraid` 能力探测为准 |
| **就绪握手** | `getState() === 'loading'` -> 监听 `ready` 事件 | 相同，但明确要求广告自身素材预加载期间也避免阻塞容器 | 检查 `getState() === 'loading'` 时绑定 `ready`，**绑定后立即二次复查 `getState()`** 防止同步竞态漏触发 |
| **可见性（Viewability）** | `mraid.isViewable()` + `viewableChange(boolean)` 事件 | 将 `isViewable` / `viewableChange` 标为 **Deprecated**，改用符合 MRC 标准的 **`exposureChange(exposedPercentage, visibleRect, occlusionRects)`**（`0.0` ~ `100.0`） | **必须同时订阅 `viewableChange` 与 `exposureChange`**，并叠加 `stateChange`（当 `getState() === 'hidden'` 时强制判定为不可见） |
| **宿主音量感知** | **无标准 API**（无法感知用户按物理静音键） | 新增 **`audioVolumeChange(volumePercentage)`**（`0.0` ~ `100.0` 或无法检测时为 `null`） | 始终注册 `audioVolumeChange` 监听器（2.0 容器会静默忽略未知事件名或永不触发，不会报错），收到 `0` 时立即静音 |
| **广告主动卸载** | 仅 `mraid.close()`（用于收起展开态或请求降级为 hidden） | 新增 `mraid.unload()`（通知宿主创意遇到致命错误或已完成使命请求销毁） | **Playable 严禁主动调用 `close()` 或 `unload()`**，退出权完全交给宿主原生关闭按钮 |
| **商店跳转（CTA）** | `mraid.open(url)` | `mraid.open(url)` | 两代完全一致，传入完整 `https://` 目标商店或监测链接 |

### 4.2 引擎无关：标准原生 HTML / JS 最小完整接入模板

以下是一份零依赖、可直接复制用于原生 Canvas / WebGL / PixiJS / Three.js / Cocos / PlayCanvas 项目的生产级 MRAID 2.0/3.0 桥接参考代码，完整覆盖了竞态防御、双可见性事件、音量同步、iPadOS UA 判端与无 MRAID 浏览器降级：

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
  <!-- 若目标 DSP 明确要求显式声明宿主脚本，取消下一行注释（切勿打包本地 mraid.js 文件！） -->
  <!-- <script src="mraid.js"></script> -->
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
      // 1. 双端目标链接配置（由打包器在导出阶段注入，保留完整归因参数）
      var STORE_DESTINATION = {
        iosUrl: 'https://apps.apple.com/app/id0000000000',
        androidUrl: 'https://play.google.com/store/apps/details?id=com.example.game'
      };

      // iPadOS 13+ 默认汇报桌面 Macintosh UA，必须归入 iOS 链接分支
      function resolveStoreUrl() {
        var ua = navigator.userAgent || '';
        return /iPhone|iPad|iPod|Macintosh/i.test(ua)
          ? STORE_DESTINATION.iosUrl
          : STORE_DESTINATION.androidUrl;
      }

      // 2. 游戏运行与音频状态机（确保首交互前静音、后台零残留声音）
      var hasUserInteracted = false;
      var isHostVisible = false;
      var hostVolumeRatio = 1; // 0.0 ~ 1.0

      function syncRuntimeState() {
        if (isHostVisible) {
          // 恢复渲染循环与计时器（注意：重置上一帧时间戳，切勿补帧快进！）
          // game.resume();
        } else {
          // 立即暂停渲染循环并挂起 AudioContext / 全部音视频
          // game.pause();
        }
        var effectiveGain = (isHostVisible && hasUserInteracted) ? hostVolumeRatio : 0;
        // audioEngine.setMasterGain(effectiveGain);
        void effectiveGain;
      }

      window.addEventListener('pointerdown', function onFirstInput() {
        hasUserInteracted = true;
        // 在真实用户手势回调栈内解锁 WebAudio AudioContext
        syncRuntimeState();
      }, { once: true, passive: true });

      // 3. MRAID 能力结构校验（防御部分异常 WebView 注入残缺对象）
      function isValidMraid(candidate) {
        return Boolean(
          candidate &&
          typeof candidate === 'object' &&
          typeof candidate.getState === 'function' &&
          typeof candidate.isViewable === 'function' &&
          typeof candidate.open === 'function' &&
          typeof candidate.addEventListener === 'function' &&
          typeof candidate.removeEventListener === 'function'
        );
      }

      // 4. 绑定 MRAID 2.0 / 3.0 双兼容生命周期与本地浏览器回退
      var mraidRef = isValidMraid(window.mraid) ? window.mraid : null;

      function computeMraidVisible(m, rawViewable) {
        return Boolean(rawViewable) && m.getState() !== 'hidden';
      }

      function onMraidReady(m) {
        // 同时监听 2.0 viewableChange、3.0 exposureChange 与 stateChange
        m.addEventListener('viewableChange', function (viewable) {
          isHostVisible = computeMraidVisible(m, viewable === true);
          syncRuntimeState();
        });
        m.addEventListener('exposureChange', function (exposedPercentage) {
          var exposed = typeof exposedPercentage === 'number' && exposedPercentage > 0;
          isHostVisible = computeMraidVisible(m, exposed);
          syncRuntimeState();
        });
        m.addEventListener('stateChange', function () {
          isHostVisible = computeMraidVisible(m, m.isViewable());
          syncRuntimeState();
        });
        // MRAID 3.0 宿主音量百分比（0~100 或 null）
        m.addEventListener('audioVolumeChange', function (volumePercentage) {
          hostVolumeRatio = typeof volumePercentage === 'number'
            ? Math.max(0, Math.min(1, volumePercentage / 100))
            : 1;
          syncRuntimeState();
        });

        // 同步初始可见性
        isHostVisible = computeMraidVisible(m, m.isViewable());
        syncRuntimeState();
      }

      if (mraidRef) {
        var initialized = false;
        var finishReady = function () {
          if (initialized) return;
          initialized = true;
          try { mraidRef.removeEventListener('ready', finishReady); } catch (_) {}
          onMraidReady(mraidRef);
        };

        if (mraidRef.getState() === 'loading') {
          mraidRef.addEventListener('ready', finishReady);
          // 竞态防御：若在注册监听期间状态已脱离 loading，立即触发
          if (mraidRef.getState() !== 'loading') {
            finishReady();
          }
        } else {
          finishReady();
        }
      } else {
        // 无 MRAID 环境（客户桌面/手机浏览器直接打开 HTML 验收）安全降级
        var syncDomVisibility = function () {
          isHostVisible = document.visibilityState !== 'hidden';
          syncRuntimeState();
        };
        document.addEventListener('visibilitychange', syncDomVisibility);
        syncDomVisibility();
      }

      // 5. 商店跳转（CTA 按钮必须在真实用户点击时调用）
      document.getElementById('cta-btn').addEventListener('click', function () {
        var targetUrl = resolveStoreUrl();
        if (mraidRef) {
          mraidRef.open(targetUrl);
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

### 4.3 Adseed 与 Playcools 生产管线实现要点
- **单一可见性权威（Single Visibility Authority）**：在 Adseed `mraid-integration.ts` 中，一旦探测到合法的 `window.mraid`，可见性事实 **100% 由 MRAID 事件驱动**，绝不再混用 `document.visibilityState` 去覆写它——因为部分 Android 聚合容器在弹出半透明系统权限框或预加载 WebView 时，`document.visibilityState` 仍为 `'visible'`，而 `mraid.isViewable()` 为 `false`；混用两个事实源会导致预加载在后台偷跑出声。
- **半残对象快速失败**：若全局存在非空的 `window.mraid` 但缺失 `getState`、`isViewable`、`open`、`addEventListener`、`removeEventListener` 五大核心方法中的任意一个，Adseed 运行时立即抛出结构化错误 `adapter_capability_missing`，拒绝在损坏的桥接层上静默吞掉点击。

---

## 5. 创意内容与交互投放准则

1. **首次交互前强制静音**：所有 MRAID 流量源均严禁在广告曝光瞬间自动出声。BGM 与音效必须在玩家首次真实触摸（`pointerdown` / `touchstart`）后才允许解锁播放。
2. **严禁接管或伪造关闭按钮**：
   - **禁止调用 `mraid.useCustomClose(true)`**：MRAID 2.0 曾设计该接口供富媒体展开广告自绘关闭钮，但在 MRAID 3.0 中已被彻底废弃，且现代游戏广告 SDK 均强制由原生层统一渲染关闭/跳过按钮与倒计时。
   - **画面四角留出安全区**：右上角与左上角（各平台关闭按钮、静音按钮及 `Ad` / `ⓘ` 隐私角标常驻位置）至少留出 `60×60 CSS px` 结合 `env(safe-area-inset-top)` 的无交互安全边距，禁止放置关键玩法按钮或假 `X` 图标。
3. **禁止无交互自动跳店与首触即跳店**：
   - 严禁通过 `setTimeout` 在倒计时结束时自动调用 `mraid.open(storeUrl)`。
   - 严禁把全屏首次引导点击直接绑定为跳店（俗称“骗点”），必须提供核心试玩交互并在结算页或常驻底栏展示清晰的 CTA 下载按钮。
4. **预加载期间禁止启动倒计时**：客户端常在上一条广告或关卡进行时在后台隐藏 WebView 提前预渲染 MRAID HTML。游戏开场动画、引导手势和关卡倒计时**必须在首次收到可见信号（`viewable === true` 或 `exposedPercentage > 0`）之后才能启动**，否则玩家真正看到广告时游戏早已超时结束。

---

## 6. 数据上报与事件埋点

- **IAB MRAID 标准无创意内关卡统计接口**：MRAID 协议只负责宿主容器生命周期、视口曝光、音量感知与外部链接打开（`mraid.open`）。广告曝光（Impression）、可见曝光（MRC Viewable Impression）与点击跳店（Click）全部由宿主原生 SDK 与外层 VAST / OpenRTB 追踪宏自动完成。
- **严禁私自植入外部统计请求**：为了遵守单文件零外部请求规范，切勿在通用 `mraid` 包内自行挂载 Google Analytics、Firebase 或自建埋点上报接口；若投放 AppLovin 等提供原生内存态埋点桥（`ALPlayableAnalytics`）的特定平台，应切换导出对应的专属渠道包。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检器（Channel Validator）实现规则
在构建渠道包自动质检工具（参考 Playcools / Adseed 预检实践）时，针对 `mraid` 渠道包应执行以下静态扫描：
- **文件形态与体积**：扩展名为 `.html`，文件数 = 1；超过 `5,242,880 bytes` 判为 **Error（阻断）**，介于 `2,097,152 ~ 5,242,880 bytes` 时可输出 **Info/Warning** 提示留意严苛程序化席位的 2 MB/4 MB 子上限。
- **必需代码特征**：剥离注释后，脚本中必须能匹配到明文标识符 `mraid` 与 `.open(`（打包压缩器仅允许做空白压缩和局部变量混淆，严禁将属性访问混淆为 `window['_0x1a2b']['_0x3c4d']`）。
- **违禁特征拦截**：
  - 扫描 `<script src=`、`fetch(`、`XMLHttpRequest`、`<link rel="stylesheet" href="http`、`url(http` 等一切非 `data:` / `blob:` 的外部资源引用；若 `<script src="mraid.js">` 之外存在任何远程 URL 则直接阻断。
  - 扫描是否误将 `window.mraid = { ... }` mock 定义打入生产包。
  - 扫描 `useCustomClose(\s*true\s*)` 与 `location\.href\s*=` 并报错拦截。

### 7.2 高频工程踩坑总结
1. **“为什么在 Unity / 部分 MRAID 3.0 容器里只写 `exposureChange` 还是不够？”**
   - 理论上 MRAID 3.0 用 `exposureChange` 取代了 `viewableChange`，但线上大量声称支持 3.0 的聚合 SDK 容器在特定系统版本上仍只派发 `viewableChange`，反之部分严格 3.0 沙盒只派发 `exposureChange`。**同时监听 `viewableChange` + `exposureChange` + `stateChange`** 是跨数十家 MRAID 宿主零白屏、零后台漏音的唯一正解。
2. **后台切回前台时的“瞬间暴毙（Delta-Time Spike）”**
   - 当宿主触发不可见（例如玩家切回桌面或弹出商店页 `StoreKit` 半屏抽屉 20 秒后再关闭回到试玩）时，`requestAnimationFrame` 或 `performance.now()` 恢复后的首帧时间差（`dt`）高达 `20000ms`。若物理引擎或倒计时直接乘算真实 `dt`，角色会瞬间穿模或倒计时归零失败。必须在恢复可见时重置帧计时基准（或对单帧 `dt` 做 `Math.min(dt, 50)` 钳制）。
3. **iPadOS 商店链接错跳 Google Play**
   - 自 iPadOS 13 起，iPad WebView 的默认 `navigator.userAgent` 与 macOS Safari 一致（包含 `Macintosh` 而不含 `iPad`）。如果 `resolveStoreUrl` 只正则匹配 `/iPhone|iPad|iPod/i`，所有 iPad 玩家点击 CTA 都会把 `play.google.com` 传给 `mraid.open()` 导致跳店失败！务必将 `Macintosh` 纳入 iOS 链接判定分支。

### 7.3 提审前自检 Checklist
- [ ] 单文件 `.html` 字节数 ≤ 5 MB（若投严苛 OpenRTB 席位已压至 ≤ 2~4 MB），Chrome Network 面板勾选 Offline 离线模式刷新可 100% 正常加载和游玩。
- [ ] 已与目标流量方确认是否需要 `<script src="mraid.js"></script>` 标签，且包内**绝未内联**任何本地 mock `mraid.js`。
- [ ] 在 `mraid.isViewable() === false` 模拟状态下，游戏倒计时未偷跑、无任何音频输出；切换为可见且点击屏幕后声音正常响起。
- [ ] 模拟 `viewableChange(false)` 或 `stateChange('hidden')` 时，背景音乐与音效立即归零，无残音。
- [ ] 竖屏（9:16）与横屏（16:9）及平板（3:4 / 4:3）实时旋转不裁切核心区域，右上角/左上角无自绘关闭按钮且留足原生按钮安全区。
- [ ] 点击 CTA 在 iPhone、iPad（`Macintosh` UA）与 Android 上均正确调用 `mraid.open(url)` 传入对应商店或监测链接，且普通浏览器双击打开可正常 `window.open` 跳转。

---

## 8. 待确认边界与官方参考资料

### 8.1 对接全新长尾 MRAID 流量方时的三步确认清单
当买量团队接入一家不在其余 20 个具名渠道列表中的新 DSP / SSP 时，只需向对方 AM 确认以下 3 个问题即可在 5 分钟内确定发包参数：
1. **包体硬上限是多少？**（`5 MB` / `4 MB` / `2 MB`，以及是否接受单文件 HTML 还是要求外层套一层根目录含 `index.html` 的纯壳 ZIP）。
2. **HTML `<head>` 是否要求包含 `<script src="mraid.js"></script>`？**（不需要则发 `mraid` 包；需要则发带该标签的同源 MRAID 包）。
3. **点击跳转目标怎么传？**（95% 标准平台直接由创意向 `mraid.open(storeUrl)` 传入商店直链或 AppsFlyer/Adjust 监测链接；极少数 DSP 若要求 `mraid.open(window.clickTag)` 动态宏替换，按对方宏变量名对接）。

### 8.2 官方参考资料
- [IAB Tech Lab — MRAID Standard Portal](https://iabtechlab.com/standards/mraid/)
- [IAB Tech Lab — MRAID 3.0 Final Specification (June 2018 PDF)](https://iabtechlab.com/wp-content/uploads/2018/06/MRAID_3.0_FINAL_June_2018.pdf)
- [IAB — MRAID 2.0 Final Specification (PDF)](https://www.iab.com/wp-content/uploads/2015/08/IAB_MRAID_v2_FINAL.pdf)
- [IAB Open-Source MRAID WebTester Repository](https://github.com/InteractiveAdvertisingBureau/mraid-web-tester)
