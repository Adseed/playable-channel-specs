---
channelId: adcolony
displayName: AdColony
vendor: "Digital Turbine (DT Exchange / AdColony)"
status: legacy-compat
protocolFamily: mraid
campaignContext:
  placementTypes: ["interstitial-playable", "rewarded-video-iec", "standalone-playable"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "AdColony 已并入 Digital Turbine（DT Exchange）并通过合作 DSP 进行 OpenRTB 程序化竞价。投放独立全屏试玩（Full-Screen Interstitial Playable）时仅需单文件 HTML（或 DSP MRAID Tag）；若作为激励视频 / Aurora 视频广告后的互动结束卡（Interactive End Card）投放，需在 DSP 后台配套上传 15~30 秒高清 MP4 视频及保底静态 Companion End Card 图片。"
  testingTools:
    - name: "Digital Turbine (DT Exchange) SDK Test Environment"
      url: "https://developer.digitalturbine.com/"
      usage: "通过集成了 DT Exchange / FairBid SDK 的测试客户端或合作 DSP 的扫码预览功能，在 iOS / Android 真机上实测 MRAID 2.0 桥接注入、2 秒~5 秒原生关闭按钮叠放位置与 mraid.open 跳转。"
    - name: "IAB MRAID WebTester (Open-Source Archive)"
      url: "https://github.com/InteractiveAdvertisingBureau/mraid-web-tester"
      usage: "本地模拟传统 MRAID 2.0 容器拦截 <script src=\"mraid.js\"></script> 的握手时序（loading -> ready）与 viewableChange 事件。"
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
  officialMaxBytes: 5242880
  recommendedTargetBytes: 2097152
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
    - "<script src=\"mraid.js\"></script>"
    - "mraid"
    - "mraid.open"
  forbiddenCodePatterns:
    - "mraid.useCustomClose(true)"
    - "window.location.href"
    - "top.location"
    - "http://"
  notes: "AdColony / DT Exchange 渠道包必须在 <head> 中显式包含相对路径 <script src=\"mraid.js\"></script> 标签供容器拦截挂载，但严禁把任何 mock mraid.js 代码内联进 HTML；包体超过 2 MB（2,097,152 bytes）时预检器应发出性能与填充率 Warning，超过 5 MB（5,242,880 bytes）时发出阻断 Error。"
reviewRedLines:
  - "遗漏 <head> 中的 <script src=\"mraid.js\"></script> 宿主脚本声明导致容器不注入桥接对象，或反过来在 HTML 内自行内联假的 mraid.js 覆盖真实宿主"
  - "单文件体积过大：虽然行业硬上限为 5 MB，但 Digital Turbine 官方强烈建议 Playable 控制在 2 MB（2,097,152 bytes）以内，超大包在严苛 DSP 席位会被过滤或引发移动蜂窝网高白屏率"
  - "调用 mraid.useCustomClose(true) 试图隐藏系统关闭按钮，或在画面角落绘制假关闭按钮与 DT SDK 原生 Fail-Safe 关闭控件冲突"
  - "包含未内联的外部 HTTP/HTTPS 资源请求、首次用户交互前自动出声，或未经用户点击自动触发 mraid.open 跳店"
evidence:
  grade: A
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Digital Turbine Developer Portal — DT Exchange Documentation"
      url: "https://developer.digitalturbine.com/"
    - title: "IAB Tech Lab — MRAID 2.0 Standard"
      url: "https://iabtechlab.com/standards/mraid/"
---

# AdColony（Digital Turbine / DT Exchange）渠道投放规范与工程实践（`adcolony`）

## 1. 渠道定位与投放版位

### 1.1 平台并购演进现状（AdColony → Digital Turbine DT Exchange）
AdColony 曾是移动游戏领域最早普及高清激励视频（Instant-Play™）与富媒体互动广告（Aurora™ HD Interactive）的头部网络之一。被 **Digital Turbine** 收购后，AdColony 与 Fyber Marketplace 已全面整合为统一的程序化移动广告交易市场 **DT Exchange**。

尽管独立的老版 AdColony 广告主直投后台已完成历史使命并转向通过合作 DSP（如 Liftoff、Kayzen、Smadex、Moloco、Appier 等）以 **OpenRTB 2.5（`imp.banner.api: [5]`，即 MRAID 2.0）** 竞价采买，但大量买量团队、第三方制作代理商及渠道包预检系统仍普遍沿用 `adcolony` 作为面向 **DT Exchange MRAID 2.0 流量池**的交付标识（因此我们将 `status` 标记为 `legacy-compat` 并持续维护生产级兼容）。

### 1.2 核心投放版位与后台配套素材
- **全屏插屏试玩（`interstitial-playable` / `standalone-playable`）**：在应用关卡切换等全屏插屏流量位直接拉起 MRAID 2.0 试玩 HTML，无需前置视频，靠首屏直觉交互吸引点击。
- **激励视频互动结束卡（`rewarded-video-iec`）**：在 15~30 秒激励视频播放结束后展示 MRAID 2.0 试玩结束卡。通过 DSP 投放该版位时，后台**必须配套上传主视频素材（9:16 竖版 / 16:9 横版 H.264 MP4）以及一张静态 Companion Banner 兜底图**（用于在低速网络或不支持 MRAID 的旧版客户端降级展示）。

---

## 2. 交付包规格与大小口径

- **交付形态**：**单个自包含 `.html` 文件**（`standalone-html`）。
- **大小计算口径（重点关注 2 MB 官方推荐阈值）**：
  - 按单个 `.html` 文件原始字节数计算（`single-html-bytes`）。
  - **官方推荐最佳体积：`≤ 2 MB`（`2,097,152 bytes`）**——Digital Turbine 官方创意规范明确指出：*“For optimal performance, the recommended file size for Playables is 2 MB.”* 在程序化实时竞价与蜂窝移动网络场景下，控制在 2 MB 以内既能通过所有下游 DSP 对 DT Exchange 席位的竞价包体过滤，又能显著降低首帧白屏流失率。
  - **网络硬性天花板：`5 MB`（`5,242,880 bytes`）**——对于带骨骼动画或短视频切片的重度玩法，部分合作 DSP 席位最高放宽至 5 MB，但工程侧应优先将 `adcolony` 渠道的目标压缩档位对齐 **2 MB**（对应编码前原始图片与音频总量控制在 **约 1.35 MB** 以内）。
- **零外部网络请求**：除 `<head>` 中由宿主容器本地拦截的相对路径 `<script src="mraid.js"></script>` 外，所有脚本、CSS、图片、音效与字体必须 100% Base64 / 文本内联，严禁运行时请求外部 CDN 或远程资源。

---

## 3. 方向、视口与附属文件

- **强制声明宿主 `<script src="mraid.js"></script>`**：
  - 与自动注入全局对象的 AppLovin / Unity Ads 不同，DT Exchange（及历史 AdColony SDK）属于典型的传统 MRAID 2.0 容器，要求创意在 `<head>` 顶部显式书写相对路径引用：
    ```html
    <script src="mraid.js"></script>
    ```
  - **严禁打包实体 `mraid.js` 文件**：客户端 WebView 会在加载 HTML 时拦截该标签并注入原生桥接实现；切勿在单 HTML 内写入 mock 的 `window.mraid = ...`。
- **横竖屏双适配**：同一份单 HTML 需同时适配 **竖屏（Portrait）** 与 **横屏（Landscape）** 全屏视口，监听 `window.resize` 动态重排 UI，无 `config.json` 或外部缩略图附属文件。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 MRAID 2.0 协议契约
DT Exchange 容器严格实现 **IAB MRAID 2.0** 标准（OpenRTB `banner.api: 5`）：
1. **就绪等待（`loading` → `ready`）**：在 `mraid.getState() === 'loading'` 期间严禁提前调用其他 MRAID 方法；必须监听 `mraid.addEventListener('ready', ...)` 并在绑定后二次核查 `getState()` 防同步竞态。
2. **可见性控制**：以 `mraid.isViewable()` 与 `viewableChange`（兼容监听 MRAID 3.0 `exposureChange` 与 `stateChange`）作为游戏启动、计时与音频开关的唯一权威依据。在 `state === 'hidden'` 或 `viewable === false` 时必须立即挂起渲染循环与全部音频输出。
3. **商店跳转（CTA）**：玩家点击下载按钮时调用 **`mraid.open(storeUrl)`**，由 DT Exchange 容器拦截该调用、记录归因点击并拉起应用内商店页（iOS `SKStoreProductViewController` / Android Google Play）。

### 4.2 引擎无关：标准原生 HTML / JS 最小接入代码

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"
  />
  <title>Playable Ad — DT Exchange / AdColony</title>
  <!-- 必须保留：DT Exchange 容器在运行时拦截此相对路径注入 MRAID 2.0 桥接层 -->
  <script src="mraid.js"></script>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #111;
      touch-action: none;
    }
    /* 顶部预留原生关闭按钮安全区，严禁自绘关闭按钮 */
    #hud-header {
      position: absolute;
      top: calc(env(safe-area-inset-top, 0px) + 56px);
      left: 16px;
      right: 16px;
      pointer-events: none;
    }
    #cta-button {
      position: absolute;
      left: 50%;
      bottom: max(24px, env(safe-area-inset-bottom, 24px));
      transform: translateX(-50%);
      padding: 14px 36px;
      font: 700 18px/1.2 sans-serif;
      color: #fff;
      background: #00b865;
      border: none;
      border-radius: 28px;
    }
  </style>
</head>
<body>
  <div id="hud-header"></div>
  <button id="cta-button" type="button">PLAY NOW</button>

  <script>
    (function () {
      var STORE_URLS = {
        ios: 'https://apps.apple.com/app/id0000000000',
        android: 'https://play.google.com/store/apps/details?id=com.example.app'
      };

      function getTargetStoreUrl() {
        return /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent || '')
          ? STORE_URLS.ios
          : STORE_URLS.android;
      }

      var userInteracted = false;
      var adVisible = false;

      function applyLifecycle() {
        if (adVisible) {
          // 启动或恢复玩法主循环（重置上一帧时间戳）
        } else {
          // 暂停玩法主循环并静音全部音频
        }
        var allowAudio = adVisible && userInteracted;
        void allowAudio; // 将 allowAudio 同步至音频管理器
      }

      window.addEventListener('pointerdown', function () {
        userInteracted = true;
        applyLifecycle();
      }, { once: true, passive: true });

      function bindMraid(m) {
        var syncViewable = function (flag) {
          adVisible = Boolean(flag) && m.getState() !== 'hidden';
          applyLifecycle();
        };
        m.addEventListener('viewableChange', function (v) { syncViewable(v === true); });
        m.addEventListener('exposureChange', function (pct) {
          syncViewable(typeof pct === 'number' && pct > 0);
        });
        m.addEventListener('stateChange', function () { syncViewable(m.isViewable()); });
        syncViewable(m.isViewable());
      }

      var m = (window.mraid && typeof window.mraid.getState === 'function') ? window.mraid : null;
      if (m) {
        var readyHandled = false;
        var onReady = function () {
          if (readyHandled) return;
          readyHandled = true;
          try { m.removeEventListener('ready', onReady); } catch (_) {}
          bindMraid(m);
        };
        if (m.getState() === 'loading') {
          m.addEventListener('ready', onReady);
          if (m.getState() !== 'loading') onReady();
        } else {
          onReady();
        }
      } else {
        // 本地双击 HTML 预览时，mraid.js 404 不阻塞后续脚本，自动走浏览器预览降级
        adVisible = document.visibilityState !== 'hidden';
        document.addEventListener('visibilitychange', function () {
          adVisible = document.visibilityState !== 'hidden';
          applyLifecycle();
        });
        applyLifecycle();
      }

      document.getElementById('cta-button').addEventListener('click', function () {
        var url = getTargetStoreUrl();
        if (m && typeof m.open === 'function') {
          m.open(url);
        } else {
          var popup = window.open(url, '_blank', 'noopener,noreferrer');
          if (popup) popup.opener = null;
        }
      });
    })();
  </script>
</body>
</html>
```

---

## 5. 创意内容与交互投放准则

### 5.1 原生关闭按钮延迟机制与 `useCustomClose` 禁忌
- **DT SDK 原生关闭机制**：Digital Turbine Exchange SDK 默认由客户端原生层统一管理退出体验——在 **iOS** 上自动渲染右上角/左上角原生关闭按钮，在 **Android** 上同时启用原生关闭按钮与物理/手势返回键。
  - 独立试玩插屏通常在展示 **2~5 秒** 后浮现关闭按钮；激励版位视流量主配置可能延迟至 **5~30 秒**，且 SDK 内置强制故障安全锁（Fail-Safe Close Logic），确保广告绝不会锁死用户。
- **严禁调用 `mraid.useCustomClose(true)` 与严禁自绘假 `X`**：
  - 虽然 MRAID 2.0 协议包含 `useCustomClose(true)` 接口，且早期富媒体文档曾提及可用其定制关闭时机，但在当前买量审核规范下，**严禁调用 `mraid.useCustomClose(true)` 隐藏系统关闭按钮**，也**严禁在游戏画面内绘制任何形态的关闭或跳过图标**。
  - 若自绘关闭按钮，一旦触发 DT SDK 的 Fail-Safe 机制就会出现“双 `X` 重叠”或点击假 `X` 误触游戏引发客诉拒审。务必将画面顶部两侧至少 `56×56 CSS px` 留作无交互净空区。

### 5.2 音频与交互合规
- **首次触摸前强制静音**：由于 DT Exchange 大部分流量来自重度/休闲手游内嵌版位，未发生真实用户点击前严禁播放声音；同时由于 MRAID 2.0 容器未必派发 3.0 的 `audioVolumeChange`，建议在游戏 UI 安全区边缘提供一个真实的音效静音切换小图标供玩家自主开关。
- **禁止自动跳店**：仅响应玩家主动点击行为触发 `mraid.open(storeUrl)`，禁止倒计时结束自动打开商店。

---

## 6. 数据上报与事件埋点

- DT Exchange / AdColony 遵循纯净 MRAID 2.0 接口，**没有向 WebView 暴露创意内关卡进度上报全局函数**。曝光（Impression）、可见时长与点击（Click-through）均由宿主 SDK 和外层 OpenRTB 竞价链路自动统计。
- 在 Adseed 运行时中，`adcolony` 渠道直接复用标准 `mraid` Adapter，内部玩法事件（`ready`、`started`、`complete`、`retry`）保留在引擎诊断层，不向外发送网络请求。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检器（Channel Validator）实现规则
1. **头部宿主脚本必检**：HTML `<head>` 中必须匹配到 `<script src="mraid.js"></script>`（允许单双引号差异），同时确认该标签没有 `type="module"` 或 `async` 属性（确保同步阻塞点符合传统容器拦截预期），且 HTML 内不存在内联伪造 `window.mraid =` 赋值。
2. **双阈值体积告警模型**：
   - `bytes <= 2,097,152`（2 MB）：**Pass（最佳状态）**，全量兼容所有 DT Exchange 席位。
   - `2,097,152 < bytes <= 5,242,880`（2 MB ~ 5 MB）：**Warning（黄色预警）**，提示“超出 Digital Turbine 官方推荐的 2 MB 最佳性能体积，部分严苛 DSP 席位可能拦截或影响慢网加载率”。
   - `bytes > 5,242,880`（> 5 MB）：**Error（红色阻断）**。
3. **API 合规扫描**：必须包含明文 `mraid` 与 `mraid.open`；禁止包含 `useCustomClose(true)`、`window.location.href` 强跳及任何外部 `http://` / `https://` 资源加载。

### 7.2 工程实践与踩坑总结
1. **本地双击打开时的控制台 `ERR_FILE_NOT_FOUND (mraid.js)` 是正常现象**：
   - 交付给买量或 QA 同学在电脑 Chrome 直接双击预览 `adcolony` 渠道包时，因为同目录下并不存在物理 `mraid.js` 文件，浏览器控制台会打印一条 `mraid.js` 加载失败记录。
   - 切勿因此“好心”往同目录塞一个空文件或 mock 脚本！HTML 标准规定外部 `<script src="mraid.js">` 加载失败后仍会正常继续执行后续内联 `<script>`，此时 `window.mraid === undefined`，桥接代码会自动平滑切入本地浏览器回退模式（`BrowserFallbackPlayableCommands`），点击 CTA 正常新标签页打开商店链接。
2. **如何在不伤画质的前提下压进 2 MB？**
   - 2 MB 单 HTML 扣去引擎代码（约 150~300 KB）和 Base64 33.3% 编码开销后，留给图片与音效的原始字节预算约为 **1.25 MB ~ 1.35 MB**。实战最有效的三板斧是：① 全屏背景图改用 `MozJPEG / 有损 WebP (quality: 72)` 并将长边限制在 `1280px` 以内；② 砍掉内联 MP4 视频切片，改用轻量 Tween/粒子动画驱动交互反馈；③ BGM 裁剪为 8~12 秒单声道（Mono, 48~64 kbps）MP3 短循环。

### 7.3 提审前自检 Checklist
- [ ] `<head>` 顶部已包含 `<script src="mraid.js"></script>`，且包内未混入任何 mock `mraid.js` 实现。
- [ ] 单文件 `.html` 大小优先 ≤ 2 MB（重度项目绝对 ≤ 5 MB），离线环境零外部请求。
- [ ] 未调用 `mraid.useCustomClose(true)`，画面顶部左右角落已留出 ≥ 56px 原生关闭按钮净空区且无自绘假 `X`。
- [ ] 首次触摸前完全静音；模拟容器不可见（`viewableChange(false)` / `state === 'hidden'`）时声音与计时立即停止。
- [ ] 横竖屏自由旋转布局正常，CTA 按钮调用 `mraid.open(storeUrl)` 正确区分 iOS（含 iPadOS）与 Android 链接。

---

## 8. 待确认边界与官方参考资料

- **待与合作 DSP / AM 确认项**：
  - 由于 DT Exchange 流量通过不同买方 DSP 接入，具体买方后台对 `adcolony` / DT Exchange 席位要求上传的是**完整单文件 HTML** 还是需要包装为 **OpenRTB MRAID Snippet**，以及当期账户配置的硬性字节门槛是 **2 MB** 还是 **5 MB**，首投前建议与所在 DSP 的 AM 核对确认。
- **官方参考资料**：
  - [Digital Turbine Developer Portal (DT Exchange & FairBid)](https://developer.digitalturbine.com/)
  - [IAB Tech Lab — MRAID 2.0 Standard](https://iabtechlab.com/standards/mraid/)
