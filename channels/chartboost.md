---
channelId: chartboost
displayName: Chartboost
vendor: "Chartboost (LoopMe / Chartboost Network & Exchange)"
status: active
protocolFamily: mraid
campaignContext:
  placementTypes: ["standalone-playable", "interstitial-playable", "rewarded-video-iec"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "在 Chartboost Dashboard 创建独立 Playable Interstitial 广告组时可直接上传单文件 HTML；若投放激励视频或插屏视频后的 Video Playable End Card（MRAID Endcard），需在广告后台配套上传 15~30 秒主视频（建议同时上传 9:16 竖版与 16:9 横版 MP4）以及一张默认静态 End Card 兜底图。"
  testingTools:
    - name: "Chartboost Dashboard Test Mode & Device Whitelist"
      url: "https://help.chartboost.com/"
      usage: "在 Chartboost 控制台注册测试机 IDFA / GAID 并开启广告位 Test Mode，在集成 Chartboost SDK 的测试包中实测独立试玩及视频后 End Card 的关闭按钮出现时机与跳店链路。"
    - name: "AppLovin Playable Preview (MRAID 2.0 Quick Check)"
      url: "https://p.applov.in/playablePreview"
      usage: "提审前快速在真机（尤其是 iPad 4:3 视口）上验证 MRAID 2.0 握手、无外链自包含完整性及旋转自适应排版。"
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
  sizeAccountingBasis: downloaded-assets-and-code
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
  notes: "Chartboost 按渲染全程下载的代码与素材总字节（<= 5 MB）计量，全内联单 HTML 形态下直接校验文件字节数 <= 5,242,880 bytes 且外部网络请求数为 0；脚本内必须保留未加密混淆的 mraid 与 mraid.open 字面量。"
reviewRedLines:
  - "HTML 本体及渲染期间加载的全部代码与媒体资源总计超过 5 MB（5,242,880 bytes）"
  - "存在运行时外部网络请求（懒加载 CDN 资源、远程字体或第三方统计脚本），或未使用 mraid.open(storeUrl) 执行商店跳转"
  - "在顶部角落自绘假关闭按钮，或将关键交互 UI 放在 Chartboost 宿主约 5 秒后自动注入原生关闭按钮/倒计时环的热区内"
  - "未适配平板（iPad 4:3 / 3:4）宽短视口导致底部 CTA 按钮被裁切或与主玩法重叠"
  - "首次用户触摸前自动播放声音，或在容器隐藏后未立即关闭音频"
evidence:
  grade: B
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Chartboost Help Center — Creative & Campaign Documentation"
      url: "https://help.chartboost.com/"
    - title: "IAB Tech Lab — MRAID 2.0 Standard"
      url: "https://iabtechlab.com/standards/mraid/"
---

# Chartboost 渠道投放规范与工程实践（`chartboost`）

## 1. 渠道定位与投放版位

Chartboost 是深耕休闲、三消、棋牌与中重度手游买量的老牌移动游戏广告网络与聚合交易平台（现已并入 LoopMe 集团生态，包含 **Chartboost Network 直投后台**与面向 DSP 的 **Chartboost Exchange**）。其客户端 WebView 容器支持 **IAB MRAID 1.0 / 2.0** 标准（在 OpenRTB 竞价响应中常表示为 `api: [3, 5]`），并在运行时向页面提供 `window.mraid` 对象。

### 核心投放版位与后台配套素材
1. **独立插屏试玩（`standalone-playable` / `interstitial-playable`）**：
   - 在宿主手游关卡间隙直接全屏展示可玩 HTML，无需前置视频。适合首屏 1 秒即可开玩的直觉型轻度/消除/解谜创意。
2. **视频互动结束卡（`rewarded-video-iec` / Video End Card）**：
   - 在 15~30 秒激励视频或全屏视频播放完毕后，无缝切入 MRAID HTML 互动结束卡。
   - **后台配套素材（`companionAssets`）**：在 Chartboost 后台或对接 DSP 配置此版位时，**必须配套上传主视频文件（建议同时备齐竖屏 9:16 与横屏 16:9 MP4）以及默认静态 End Card 图片**（当设备系统版本过旧或网络超时无法初始化 WebView 时自动降级展示静态卡）。

---

## 2. 交付包规格与大小口径

- **交付形态**：**单个自包含 `.html` 文件**（`standalone-html`）。
- **大小计算口径（`downloaded-assets-and-code`）**：
  - Chartboost 官方规范对 HTML / MRAID Playable 及 End Card 的体积定义是**渲染期间下载到设备的全部代码与资源总重上限 5 MB（`5,242,880 bytes`）**——这意味着即使采用外部懒加载也无法绕过 5 MB 总预算，且外部请求还会显著拖慢视频播完切入 End Card 瞬间的首帧渲染。
  - 在全内联单文件 HTML 架构下，“渲染总下载量”完全等价于**单个 HTML 文件字节数**。工程侧常规目标控制在 **≤ 5,000,000 bytes**；若主要作为 **Video End Card** 投放，建议进一步压缩至 **≤ 3 MB**，确保视频结束一帧之内零白屏瞬时接管画面。
- **外部依赖禁令**：禁止任何运行时外部 HTTP/HTTPS 请求（包括远程图片、音视频流、Web 字体或外部埋点请求）。

---

## 3. 方向、视口与附属文件

### 3.1 横竖屏与平板（iPad 4:3）高占比适配重点
- **横竖屏双适配**：同一份单 HTML 需支持竖屏（Portrait）与横屏（Landscape）动态响应 `window.resize`。
- **为什么 Chartboost 必须重点验收 iPad（3:4 / 4:3）视口？**
  - 在欧美三消、纸牌（Solitaire）、Bingo 与模拟经营品类中，Chartboost 流量池里的 **iPad 及 Android 平板占比显著高于短视频信息流渠道**。
  - 许多按 `9:16`（宽高比 `0.5625`）死定位编写的试玩，一旦放到 iPad 竖屏 `3:4`（宽高比 `0.75`，如 `768×1024`）或横屏 `4:3`（`1024×768`）下，纵向高度大幅缩短，极易出现**顶部标题压住核心棋盘、底部 CTA 下载按钮遮挡操作区甚至溢出屏幕外**的严重事故。
  - **排版建议**：核心玩法画布采用“安全框等比缩放（Contain within Safe Area）”而非“定宽裁高（Cover Width）”，并对 `aspectRatio` 在 `0.7 ~ 1.4` 之间的方屏/平板档位单独验证 UI 锚点间距。

### 3.2 附属文件与头部脚本
- 无 `config.json`，无外置缩略图文件。
- Chartboost Network 直投环境下宿主默认注入 `window.mraid`，无需声明 `<script src="mraid.js"></script>`（若通过部分外部 DSP 投放 Chartboost Exchange 且该 DSP 要求显式标签，详见第 8 节说明）。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 MRAID 2.0 握手与跳店规范
1. **就绪与可见性**：
   - 检查 `window.mraid`；若 `mraid.getState() === 'loading'`，必须等待 `ready` 事件触发后再查询状态。
   - 同时绑定 `viewableChange`（MRAID 2.0 核心）、`exposureChange`（MRAID 3.0 前向兼容）与 `stateChange`。在 Video End Card 版位中，宿主往往在视频尚在播放最后几秒时提前在后台初始化 End Card WebView，因此**游戏计时器与引导动画必须严格推迟到 `viewable === true` 时才启动**。
2. **商店跳转（CTA）**：
   - 必须通过 **`mraid.open(storeUrl)`** 触发应用商店跳转，严禁使用裸 `<a href="...">`、`window.location` 或在有 MRAID 宿主时调 `window.open()`，否则会导致点击统计丢失或被 WebView 拦截静默失效。

### 4.2 引擎无关：标准原生 HTML / JS 最小接入代码（含平板视口安全适配）

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"
  />
  <title>Chartboost Playable</title>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #1a1d24;
      touch-action: none;
    }
    /* 采用 Flex 安全容器确保在 9:16 手机与 3:4 / 4:3 iPad 上均不重叠出界 */
    #safe-stage {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      height: 100%;
      /* 顶部留出 >= 64px 避让 Chartboost 5s 后注入的原生关闭按钮 */
      padding: calc(env(safe-area-inset-top, 0px) + 64px) 16px
               calc(env(safe-area-inset-bottom, 0px) + 20px) 16px;
    }
    #board-slot {
      flex: 1 1 auto;
      width: 100%;
      min-height: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    #cta-btn {
      flex: 0 0 auto;
      margin-top: 12px;
      padding: 12px 32px;
      font: 700 17px/1.2 -apple-system, BlinkMacSystemFont, sans-serif;
      color: #fff;
      background: #ff6a00;
      border: 0;
      border-radius: 999px;
    }
  </style>
</head>
<body>
  <div id="safe-stage">
    <div id="board-slot"><!-- Canvas / 核心玩法挂载区 --></div>
    <button id="cta-btn" type="button">DOWNLOAD FREE</button>
  </div>

  <script>
    (function () {
      var STORE_DESTINATION = {
        iosUrl: 'https://apps.apple.com/app/id0000000000',
        androidUrl: 'https://play.google.com/store/apps/details?id=com.example.game'
      };

      function getStoreUrl() {
        return /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent || '')
          ? STORE_DESTINATION.iosUrl
          : STORE_DESTINATION.androidUrl;
      }

      var interacted = false;
      var visible = false;

      function updateGameAndAudio() {
        if (visible) {
          // 启动或恢复玩法（End Card 视频播放期间 visible=false，切入瞬间才启动）
        } else {
          // 暂停玩法并挂起全部音频
        }
        var shouldPlayAudio = visible && interacted;
        void shouldPlayAudio;
      }

      window.addEventListener('pointerdown', function () {
        interacted = true;
        updateGameAndAudio();
      }, { once: true, passive: true });

      function onResize() {
        var w = window.innerWidth;
        var h = window.innerHeight;
        var isTabletLike = Math.min(w, h) / Math.max(w, h) >= 0.68; // 兼容 3:4 / 4:3 平板缩放策略
        void isTabletLike;
      }
      window.addEventListener('resize', onResize);
      onResize();

      var m = (window.mraid && typeof window.mraid.getState === 'function') ? window.mraid : null;
      if (m) {
        var startMraid = function () {
          var sync = function (v) {
            visible = Boolean(v) && m.getState() !== 'hidden';
            updateGameAndAudio();
          };
          m.addEventListener('viewableChange', function (v) { sync(v === true); });
          m.addEventListener('exposureChange', function (p) { sync(typeof p === 'number' && p > 0); });
          m.addEventListener('stateChange', function () { sync(m.isViewable()); });
          m.addEventListener('audioVolumeChange', function (vol) {
            if (vol === 0) { /* 同步宿主静音 */ }
          });
          sync(m.isViewable());
        };
        var settled = false;
        var handleReady = function () {
          if (settled) return;
          settled = true;
          try { m.removeEventListener('ready', handleReady); } catch (_) {}
          startMraid();
        };
        if (m.getState() === 'loading') {
          m.addEventListener('ready', handleReady);
          if (m.getState() !== 'loading') handleReady();
        } else {
          handleReady();
        }
      } else {
        visible = document.visibilityState !== 'hidden';
        document.addEventListener('visibilitychange', function () {
          visible = document.visibilityState !== 'hidden';
          updateGameAndAudio();
        });
        updateGameAndAudio();
      }

      document.getElementById('cta-btn').addEventListener('click', function () {
        var url = getStoreUrl();
        if (m && typeof m.open === 'function') {
          m.open(url);
        } else {
          var win = window.open(url, '_blank', 'noopener,noreferrer');
          if (win) win.opener = null;
        }
      });
    })();
  </script>
</body>
</html>
```

---

## 5. 创意内容与交互投放准则

1. **5 秒原生关闭按钮注入与四角净空规范**：
   - Chartboost SDK 会在插屏试玩或视频结束卡展示约 **1.5 ~ 5 秒**（常规插屏典型值为 **5 秒**）后，由原生容器自动在屏幕顶部角落叠放系统关闭按钮（`X`）及倒计时控件。
   - **严禁自绘假关闭按钮或跳过按钮**，严禁调用 `mraid.useCustomClose(true)`，且画面左上角与右上角必须留出至少 `64×64 CSS px` 的安全边距，避免玩家点关闭按钮时误触游戏内按钮导致拒审。
2. **首交互前强制静音**：
   - 即使用户在前面的激励视频阶段开着声音，切入 MRAID End Card 时在发生**首次触摸交互前**仍建议保持静音（或严格尊重系统静音状态），并在点击后平滑切入音效；一旦收到不可见事件立即停止音频。
3. **禁止无交互强跳与首触骗点**：
   - 禁止游戏时间耗尽或通关瞬间自动调用 `mraid.open(storeUrl)`；通关后应弹出带醒目 CTA 按钮的结算卡片引导玩家主动点击安装。

---

## 6. 数据上报与事件埋点

- Chartboost 采用标准 MRAID 容器接口，**不提供公开的创意内自定义玩法进度上报 API**。展示、视频完播、End Card 曝光与商店点击均由 Chartboost SDK 自动统计。
- 在 Adseed 架构中，`chartboost` 直接复用 `mraid` Adapter，内部生命周期事件不产生任何外部或私有桥接调用。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检器（Channel Validator）实现规则
- **文件数与字节上限**：单文件 `.html`，文件体积 `<= 5,242,880 bytes`（5 MB）；若检测用于 Video End Card 场景且体积 `> 3,145,728 bytes`（3 MB），可给出优化建议提示。
- **代码特征校验**：
  - 必含明文字面量：`mraid`、`mraid.open`（切勿对渠道适配脚本开启字符串混淆加密，以免后台审核器无法识别 MRAID 跳转逻辑）。
  - 禁含模式：`mraid.useCustomClose(true)`、`window.location.href`、一切外部 `http://` / `https://` 资源引用及内联 mock `mraid.js`。

### 7.2 工程实践与踩坑总结
1. **Video End Card 预加载抢跑问题**：
   - 在激励视频播放至第 20~25 秒时，Chartboost WebView 往往已经在后台挂载了 HTML。如果试玩的“3 秒不操作弹出引导手”或“15 秒关卡倒计时”直接写在 `window.onload` 里，等第 30 秒视频播完切出试玩画面时，玩家看到的已经是失败结算页！务必像上方示例代码一样，把所有玩法计时锚定在 `mraid.isViewable() === true` 之后。
2. **Chrome DevTools 平板预设必查**：
   - 出包质检时，除了常规检验 `iPhone 14 Pro (393×852)`，必须切换到 `iPad Mini / iPad Air (768×1024 及横屏 1024×768)` 检查棋盘、血条与底部 CTA 是否挤压重叠，以及 iPadOS UA（含 `Macintosh`）是否正确指向 Apple App Store 链接。

### 7.3 提审前自检 Checklist
- [ ] 单文件 `.html` ≤ 5 MB（Video End Card 优选 ≤ 3 MB），完全自包含无任何外部请求。
- [ ] 代码中保留清晰的 `mraid` 与 `mraid.open` 明文调用，未混入本地 mock `mraid.js`。
- [ ] 已在 `9:16`、`16:9` 以及 **`3:4` / `4:3`（iPad 横竖屏）** 四种典型比例下实测无 UI 裁切或重叠。
- [ ] 顶部左右角留足 ≥ 64px 原生关闭按钮净空区，无自绘关闭按钮。
- [ ] 视频播放后台预加载阶段（`viewable = false`）不偷跑计时、不出声；切后台后零残留音频。

---

## 8. 待确认边界与官方参考资料

- **待与 AM / 外部 DSP 确认项**（证据等级 `B`）：
  - 在 Chartboost 自有后台直投时直接使用本渠道默认产出的无外链标签单 HTML；若通过第三方程序化 DSP 以 OpenRTB MRAID Tag 采买 **Chartboost Exchange** 流量，个别 DSP 的上传网关可能要求 HTML `<head>` 显式包含 `<script src="mraid.js"></script>`，首次对接该 DSP 时与 AM 确认即可（如需带标签可直接切换带 `headHostScripts: ['mraid.js']` 的标准 MRAID 配置）。
- **官方参考资料**：
  - [Chartboost Help Center](https://help.chartboost.com/)
  - [IAB Tech Lab — MRAID 2.0 Standard](https://iabtechlab.com/standards/mraid/)
