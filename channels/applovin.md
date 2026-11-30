---
channelId: applovin
displayName: "AppLovin"
vendor: "AppLovin (AppDiscovery / MAX)"
status: active
protocolFamily: mraid-with-analytics
campaignContext:
  placementTypes:
    - standalone-playable
    - rewarded-video-iec
    - interstitial-playable
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "AppDiscovery 后台按 Creative Set 组织素材：① 视频 + HTML Interactive Page（IEC）模式需配套上传全屏前贴视频（MP4/MOV/M4V，上限 1 GB / 60 秒，核心推荐 9:16 竖屏）；② 独立全屏 Playable 插屏/激励广告单元可直接投放单文件 HTML。HTML 产物无需内附缩略图；目标应用在 Campaign 层绑定，同时代码内必须向 mraid.open(storeUrl) 传入明确商店链接。"
  testingTools:
    - name: "AppLovin Playable Preview (Web)"
      url: "https://p.applov.in/playablePreview"
      usage: "拖入单个 .html 文件或填入 HTTPS 预览地址，在线校验 5 MB 体积上限、外部网络拦截、横竖屏 Rotate 切换及 CTA 点击反馈（提示“You have successfully clicked.”），并生成真机扫码二维码。"
    - name: "AppLovin Playable Preview App (iOS / Android)"
      url: null
      usage: "在 iOS App Store 或 Google Play 搜索安装官方 Playable Preview 应用，扫描 Web 预览器生成的二维码，在真实 AppLovin SDK WebView 容器中实测 MRAID 2.0 握手、系统静音同步、设备旋转与商店跳转。"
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
  adseedAdapterId: applovin
  sdkDependencyMode: host-provided
  remoteSdkUrl: null
  expectedGlobals:
    - "mraid"
    - "ALPlayableAnalytics"
  ctaMethod: "mraid.open(storeUrl)"
  storeUrlSource: bundle-store-destination
  lifecycleSignals:
    ready: "DISPLAYED (when viewable) + LOADED (if hasLoadingScreen)"
    started: "CHALLENGE_STARTED"
    complete: "CHALLENGE_SOLVED | CHALLENGE_FAILED"
    retry: "CHALLENGE_RETRY (only after failure)"
    progress: "CHALLENGE_PASS_25 | CHALLENGE_PASS_50 | CHALLENGE_PASS_75"
    endCardShown: "ENDCARD_SHOWN"
  hostEvents:
    visibility: "mraid viewableChange / exposureChange / stateChange"
    audioVolume: "mraid audioVolumeChange"
    viewport: "window resize + host container bounds"
creativeGuidelines:
  orientations:
    - portrait
    - landscape
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: discouraged
  customCloseButtonAllowed: false
  tutorialHandPolicy: allowed
validatorRules:
  requiredCodePatterns:
    - "\\bmraid\\b"
    - "mraid\\.open\\s*\\("
  forbiddenCodePatterns:
    - "<script[^>]+src\\s*=\\s*[\"'][^\"']*mraid\\.js[\"']"
    - "<script[^>]+src\\s*=\\s*[\"']https?://"
    - "<link[^>]+href\\s*=\\s*[\"']https?://"
    - "(?:class|function|var|let|const)\\s+ALPlayableAnalytics\\b"
    - "window\\.ALPlayableAnalytics\\s*="
    - "trackEvent\\s*\\(\\s*[\"']COMPLETED[\"']\\s*\\)"
  notes: "静态预检器应核验：① 文件非 ZIP（头部非 0x50 0x4B）且原始字节数 <= 5,242,880 bytes；② 源码包含未混淆的明文 mraid 与 mraid.open( 调用；③ 不含 <script src=\"mraid.js\"> 及任何 http(s):// 外部资源标签；④ 若包含 ALPlayableAnalytics 调用，未自行声明/覆盖同名全局对象且未上报已废弃的 COMPLETED 事件。"
reviewRedLines:
  - "单文件 HTML 超过 5 MB（5,242,880 bytes）硬上限；外层套 ZIP 无法改变单文件 HTML 字节计量口径"
  - "运行时存在任何外部 HTTP/HTTPS 请求（fetch、XHR、WebSocket、CDN 脚本、远程字体或外部图片/音视频）"
  - "HTML 内手动引入 <script src=\"mraid.js\">、内联 mock mraid，或自行定义覆盖 window.ALPlayableAnalytics"
  - "首次用户真实点击/触摸前自动播放声音，或在容器隐藏/关闭后仍有残留音频输出"
  - "首次点击直接跳转商店（First-tap redirect）、无交互自动强跳，或在首次交互前提前启动失败倒计时"
  - "在 MRAID state 仍为 loading 时过早调用 MRAID API，或使用 window.location / <a href> 代替 mraid.open(storeUrl) 跳店"
  - "创意内部自行绘制关闭按钮（X）或跳过按钮，或未同时适配竖屏（Portrait）与横屏（Landscape）响应式布局"
evidence:
  grade: A
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "AppLovin — Creative Specs & Guidelines"
      url: "https://support.applovin.com/en/growth/promoting-your-apps/welcome-to-applovin/creative-specs-and-guidelines"
    - title: "AppLovin — HTML Playable Analytics Integration"
      url: "https://support.applovin.com/en/growth/promoting-your-apps/welcome-to-applovin/playable-analytics-integration"
    - title: "AppLovin — Creative Best Practices and Guidelines"
      url: "https://support.applovin.com/en/growth/promoting-your-apps/creatives/best-practices-and-guidelines"
    - title: "AppLovin — Playable Preview & Validator"
      url: "https://p.applov.in/playablePreview"
---

# AppLovin 渠道投放规范与工程实践（`applovin`）

## 1. 渠道定位与投放版位

### 1.1 渠道生态定位
- **官方公开事实**：AppLovin（买量投放平台 **AppDiscovery** 与变现聚合 **MAX** 生态）是全球移动游戏及应用获客规模最大的核心 SDK 广告网络之一。其全屏互动广告容器运行在原生客户端 WebView 中，标准协议遵循 **IAB MRAID 2.0**，并由客户端 SDK 额外注入第一方创意内分析接口 `window.ALPlayableAnalytics`。
- **生产适配定位（Adseed / Playcools 实践）**：在生产交付目录中，`applovin` 采用 `standalone-html` 单文件形态与专属 `applovin` 运行时 Adapter（底层复用 MRAID 2.0/3.0 交集握手与可见性门控，上层叠加 `ALPlayableAnalytics` 严格状态机映射）。

### 1.2 投放版位与后台 Creative Set 配套素材
在 AppLovin AppDiscovery 投放后台中，素材以 **Creative Set（创意组）** 为单位组织并由算法自动寻优，HTML Playable 主要参与以下版位形态：

1. **前贴视频 + 互动尾卡（Rewarded / Interstitial Video + HTML Interactive Page / IEC）**：
   - AppLovin 典型高转化漏斗为「不可跳过全屏视频 → 互动试玩页（AppLovin Interactive Page / HTML End Card）→ 商店转化」。
   - **配套视频要求（官方公开规范）**：格式支持 `MP4`、`MOV`、`M4V`，单文件最大 **1 GB**（后台自动转码优化），最长 **60 秒**，核心推荐 **9:16 全屏竖屏**（亦可补充横屏视频覆盖横屏流量）。
   - 若某组测试不挂 HTML Playable 而改用静态尾卡，则需上传静态图片/GIF（`JPEG`/`PNG`/`GIF`，上限 **10 MB**，推荐 `1080×1920`）。
2. **独立全屏试玩（Standalone Playable Interstitial / Rewarded）**：
   - 在激励或插屏流量位直接拉起 HTML Playable，无需前贴视频即可独立完成试玩与导流。
3. **应用与商店链接绑定方式**：
   - Campaign 级别绑定推广 App（App Store ID / Google Play Package Name）及归因链接（AppsFlyer / Adjust 等）；
   - **同时代码侧必须在调用 `mraid.open(storeUrl)` 时显式传入目标商店 URL**（不可留空）。HTML 包本身**不需要**任何附属封面缩略图或 `config.json`。

---

## 2. 交付包规格与大小口径

### 2.1 交付形态与字节预算
- **官方公开规范**：
  - **唯一交付格式**：**单个自包含 `.html` 文件**（文件名无硬性固定要求，常用 `<creative_name>.html`）。
  - **大小计算口径（`single-html-bytes`）**：严格按上传的**单个 HTML 文件原始字节数**计量，硬上限为 **5 MB（5,242,880 bytes）**。外层套 ZIP 不会被当作压缩包折扣计算。
  - **全量内联与零外部请求**：所有图片、音视频、字体、CSS 样式与 JS 代码必须使用 **Base64** 或 **Base122** 完全内联在单个 HTML 文件内部；**严禁任何运行时外部 HTTP/HTTPS 请求**（包括 `fetch`、`XMLHttpRequest`、`WebSocket`、远程字体、CDN 脚本或动态外链媒体）。
- **工程预算水位（Adseed / Playcools 实践）**：
  - 建议将单 HTML 导出目标控制在 **≤ 5,000,000 bytes（约 4.76 MiB）**，为渠道元数据注入与边界留足安全余量。
  - 由于二进制资源经 Base64 编码会产生精确 `ceil(n / 3) × 4`（约 **+33.3%**）的字符体积膨胀，除去引擎与业务逻辑开销后，**原始二进制图片 + 音视频总和通常必须控制在 3.3 MB ~ 3.5 MB 以内**。

### 2.2 内层数据压缩与媒体瘦身边界
- **Adseed 生产实践**：
  - **结构化文本适合内层压缩**：对高重复度的 JSON 场景描述、Spine 骨骼 JSON / `.atlas` 文本及静态脚本负载，可在构建期使用 `zstd` / `gzip` 压缩后 Base64 内联，启动时在内存中纯数据解压（`Uint8Array -> JSON.parse`），可节省 75%~90% 文本体积。
  - **禁止动态代码壳**：严禁将业务代码压缩后依赖 `eval()`、`new Function()` 或动态 Blob `<script>` 执行（公开规范对其审核态度属 `unknown`，且极易破坏堆栈排查与静态扫描）。
  - **已压缩媒体禁止二次套 gzip**：对 PNG、WebP、MP4、MP3 再做通用无损压缩收益不足 1%，反而会导致低端移动 WebView 同时驻留 Base64 字符串、解压 Buffer 与纹理内存而引发 OOM。媒体超标必须通过导出前降重解决（不透明图转 MozJPEG/有损 WebP，透明图转有损/无损 WebP，视频控码率转 H.264+AAC MP4）。

---

## 3. 方向、视口与附属文件

- **横竖屏双适配（官方硬性红线）**：
  - 同一份单文件 HTML **必须在竖屏（Portrait）和横屏（Landscape）下均能正常显示和游玩**。
  - 必须监听 `window.addEventListener('resize', ...)`（以及容器尺寸变化）实时重排画布与 UI 锚点，覆盖 `9:16`、`19.5:9`（全面屏手机）、`3:4` / `4:3`（iPad/平板）及 `16:9` 等全比例区间，严禁写死固定像素宽高导致旋转后画面裁切、黑边死区或 CTA 按钮移出屏幕。
- **顶部容器控件与安全区留白**：
  - **官方公开规范**：AppLovin SDK 原生容器会自动叠加标准关闭按钮（`X`）、静音控制或倒计时控件，**创意内部严禁硬编码或绘制任何自定义关闭/跳过按钮**。
  - **未公开边界（`unknown`）与工程留白实践**：官方未固定单一的关闭按钮倒计时秒数（由变现侧 MAX 广告单元配置与算法动态决定，常见 5s~15s 不等）及精确像素坐标。工程上**强烈建议画面左上角与右上角各预留至少 `64×64 CSS px`（结合 `env(safe-area-inset-top)` 刘海安全区）的无交互留白**，切勿将关键分数、设置钮或下载按钮贴顶角放置，以免被原生控件遮挡或引发误触拒审。
- **头部标签与附属文件**：
  - 无 `config.json`，无外部附属图片。
  - 推荐标准视口声明：`<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">`。
  - **严禁声明 `<script src="mraid.js"></script>`**：AppLovin WebView 会在运行时直接注入 `window.mraid`；手写相对路径 `<script src="mraid.js">` 或打包第三方 `mraid.js` mock 会干扰宿主对象或引发 404 错误。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 协议核心约束
1. **锁定 MRAID 2.0 交集**：AppLovin 官方明确支持 **MRAID v2.0**。当 `mraid.getState() === 'loading'` 时，严禁提前读取尺寸/可见性或调用 MRAID 方法，必须等待 `mraid.addEventListener('ready', ...)` 触发。为兼容跨渠道共享代码，可同时防御性监听 `viewableChange`（MRAID 2.0 核心）与 `exposureChange`（MRAID 3.0 扩展），但不得强依赖 3.0 独有方法。
2. **可见性与音频同步**：
   - 当 `mraid.isViewable()` 为 `false` 或 `mraid.getState() === 'hidden'` 时，创意必须立即暂停逻辑计时与全部音视频输出；恢复可见后再恢复推进。
   - 若宿主支持 `audioVolumeChange` 事件，当音量百分比为 `0` 或 `null` 时同步静音。
3. **唯一合法商店跳转：`mraid.open(storeUrl)`**：
   - 点击 CTA 按钮时必须调用 `mraid.open(storeUrl)`。严禁使用 `window.location.href`、`top.location` 或 `<a href>` 强跳（本地普通浏览器无 `window.mraid` 调试时方可回退 `window.open`）。
   - **双端链接路由（Adseed 实践）**：导出时固化 iOS App Store 与 Android Google Play 两条 HTTP(S) 链接；运行时依据 `navigator.userAgent`（`/iPhone|iPad|iPod|Macintosh/i` 且支持触控或 Mac 归入 iOS 链接，其余归入 Android 链接）选出目标 URL 传给 `mraid.open(url)`。

### 4.2 引擎无关的标准 HTML/JS 最小接入代码范例
以下代码可直接用于原生 H5、Cocos、PixiJS、Three.js 等任意技术栈的 AppLovin 单文件打包接入层：

```html
<script>
(function () {
  var STORE_URLS = {
    ios: "https://apps.apple.com/app/id0000000000",
    android: "https://play.google.com/store/apps/details?id=com.example.game"
  };

  var state = {
    mraidReady: false,
    viewable: false,
    userInteracted: false,
    hostMuted: false,
    displayedSent: false,
    challengeStartedSent: false,
    lastChallengeFailed: false
  };

  function getTargetStoreUrl() {
    var ua = navigator.userAgent || "";
    var isApple = /iPad|iPhone|iPod|Macintosh/i.test(ua);
    return isApple ? STORE_URLS.ios : STORE_URLS.android;
  }

  // 防御性上报 AppLovin Playable Analytics（绝不自行定义 window.ALPlayableAnalytics）
  function trackAL(eventName) {
    try {
      if (
        typeof window.ALPlayableAnalytics !== "undefined" &&
        window.ALPlayableAnalytics &&
        typeof window.ALPlayableAnalytics.trackEvent === "function"
      ) {
        window.ALPlayableAnalytics.trackEvent(eventName);
      }
    } catch (_) {}
  }

  function syncAudioAndLoop() {
    var shouldRun = state.viewable;
    var allowAudio = state.viewable && state.userInteracted && !state.hostMuted;
    // 对接业务引擎：暂停/恢复主循环与音频总线
    window.GameApp && window.GameApp.setPaused(!shouldRun);
    window.GameApp && window.GameApp.setMuted(!allowAudio);

    if (state.viewable && !state.displayedSent && window.GameApp && window.GameApp.isReady()) {
      state.displayedSent = true;
      trackAL("DISPLAYED");
    }
  }

  function bindMraidEvents() {
    state.mraidReady = true;
    var mraid = window.mraid;

    function updateViewable() {
      var st = typeof mraid.getState === "function" ? mraid.getState() : "default";
      var isViewable = typeof mraid.isViewable === "function" ? !!mraid.isViewable() : true;
      state.viewable = st !== "hidden" && isViewable;
      syncAudioAndLoop();
    }

    mraid.addEventListener("viewableChange", function (viewable) {
      var st = typeof mraid.getState === "function" ? mraid.getState() : "default";
      state.viewable = st !== "hidden" && !!viewable;
      syncAudioAndLoop();
    });
    mraid.addEventListener("stateChange", function () {
      updateViewable();
    });
    // 兼容部分容器的 MRAID 3.0 exposureChange 与 audioVolumeChange
    mraid.addEventListener("exposureChange", function (exposedPercentage) {
      if (typeof exposedPercentage === "number") {
        var st = typeof mraid.getState === "function" ? mraid.getState() : "default";
        state.viewable = st !== "hidden" && exposedPercentage > 0;
        syncAudioAndLoop();
      }
    });
    mraid.addEventListener("audioVolumeChange", function (volumePercentage) {
      state.hostMuted = volumePercentage === null || volumePercentage <= 0;
      syncAudioAndLoop();
    });

    updateViewable();
  }

  function initHost() {
    // 首次真实手势解锁音频与游戏内部计时器
    var unlockOnce = function () {
      if (state.userInteracted) return;
      state.userInteracted = true;
      if (!state.challengeStartedSent) {
        state.challengeStartedSent = true;
        trackAL("CHALLENGE_STARTED");
      }
      window.GameApp && window.GameApp.startGameplayTimer();
      syncAudioAndLoop();
    };
    window.addEventListener("pointerdown", unlockOnce, { passive: true });
    window.addEventListener("touchstart", unlockOnce, { passive: true });

    if (typeof window.mraid !== "undefined" && window.mraid) {
      if (window.mraid.getState() === "loading") {
        window.mraid.addEventListener("ready", bindMraidEvents);
      } else {
        bindMraidEvents();
      }
    } else {
      // 本地普通浏览器预览降级
      state.viewable = true;
      syncAudioAndLoop();
    }
  }

  // 供玩法层调用的标准接口
  window.PlayableBridge = {
    notifyGameReady: function () {
      if (state.viewable && !state.displayedSent) {
        state.displayedSent = true;
        trackAL("DISPLAYED");
      }
    },
    notifyChallengeEnd: function (isWin) {
      if (!state.challengeStartedSent) {
        state.challengeStartedSent = true;
        trackAL("CHALLENGE_STARTED");
      }
      state.lastChallengeFailed = !isWin;
      trackAL(isWin ? "CHALLENGE_SOLVED" : "CHALLENGE_FAILED");
    },
    notifyRetry: function () {
      if (state.lastChallengeFailed) {
        trackAL("CHALLENGE_RETRY");
      }
    },
    notifyEndCardShown: function () {
      trackAL("ENDCARD_SHOWN");
    },
    openStore: function (isUserCtaClick) {
      if (isUserCtaClick) {
        trackAL("CTA_CLICKED");
      }
      var targetUrl = getTargetStoreUrl();
      if (typeof window.mraid !== "undefined" && window.mraid && typeof window.mraid.open === "function") {
        window.mraid.open(targetUrl);
      } else {
        window.open(targetUrl, "_blank");
      }
    }
  };

  initHost();
})();
</script>
```

---

## 5. 创意内容与交互投放准则

- **首次交互前强制静音 & 隐藏即静音（官方硬性要求）**：
  - 在玩家产生**第一次真实触摸/点击**之前，音频必须保持完全静音。
  - 当广告被关闭、切到后台或不可见时，所有音效与 BGM 必须立即停止，零延迟静音。
- **内部计时器必须在首次交互后才启动（官方明确要求）**：
  - 玩法内的倒计时、失败超时判定等内部 Timer **只能在玩家完成第一次交互后启动**，严禁在页面刚曝光、玩家尚未触屏时就偷偷倒计时直接判负进结算页。
- **禁止首次点击直跳与无交互自动跳店（官方硬性红线）**：
  - **第一次点击必须触发真实玩法互动**，绝不能把全屏首点直接做成跳店陷阱（First-tap redirect）。
  - 严禁在无明确用户参与的情况下自动跳转应用商店；即使结算阶段业务设计有延时导流，工程上也不建议启用，且绝不可伪报为 `CTA_CLICKED`。
- **引导手与挑战深度建议**：
  - 允许使用清晰的手指点击/拖拽引导动画（无需阅读大段说明文字即可在首屏直觉上手）。
  - 官方 Playable Analytics 指南建议：完整挑战型试玩体验应包含**至少 3 次以上有效交互**，且从首次交互到结束不少于 **5 秒**。

---

## 6. 数据上报与事件埋点

- **官方公开契约**：AppLovin 容器自动注入 `window.ALPlayableAnalytics.trackEvent(eventName)`。**平台仅接受预定义白名单事件名（不接受任何自定义字符串），且所有事件在平台侧均标记为按展示去重（`Deduped: Yes`）**。旧版 `COMPLETED` 事件已正式废弃，切勿调用。
- **事件白名单、前置依赖与 Adseed 映射规则**：

| 阶段 | AppLovin 官方事件名 | 官方约束与前置条件 | Adseed 运行时信号映射 |
| --- | --- | --- | --- |
| 加载 | `LOADING` / `LOADED` | 可选；若上报 `LOADING` 则完成后**必须**配对上报 `LOADED`；无独立加载画面时两者均省略 | 仅当 `hasLoadingScreen: true` 时启用：资源装配前发 `LOADING`，引擎首帧 `ready` 发 `LOADED` |
| 曝光就绪 | `DISPLAYED` | **接入 Analytics 时必报（Required）**：HTML 加载完成、对用户可见且可交互时触发 | 引擎 `ready` **且** MRAID 处于 `viewable` 可见状态时首次发送 |
| 挑战开始 | `CHALLENGE_STARTED` | 玩家发起首次有意义挑战交互；一旦上报则后续至少需有 `SOLVED` 或 `FAILED` 之一 | 引擎首次真实用户输入 `started`（若胜负或越档进度先到达，自动先补发 `CHALLENGE_STARTED`） |
| 挑战进度 | `CHALLENGE_PASS_25` / `50` / `75` | 依赖 `CHALLENGE_STARTED`；分别代表挑战推进至 25%、50%、75% | `progress`（`0..1`）首次越过 `0.25`、`0.50`、`0.75` 时发送；单次跨多档按序逐档补发 |
| 挑战终局 | `CHALLENGE_SOLVED` / `CHALLENGE_FAILED` | 依赖 `CHALLENGE_STARTED`；严禁将代码异常报错伪装成 `CHALLENGE_FAILED` | 玩法 `complete` 信号：`outcome: 'success'` → `SOLVED`，`'failure'` → `FAILED` |
| 失败重玩 | `CHALLENGE_RETRY` | **仅限 `CHALLENGE_FAILED` 之后**玩家点击重试时上报；胜利后重玩不得上报 | 玩法 `retry` 信号，且仅当上一轮 `complete` 结果为 `'failure'` 时发送 |
| 结算与转化 | `ENDCARD_SHOWN` / `CTA_CLICKED` | 展示内部结算页报 `ENDCARD_SHOWN`；用户主动点 CTA 报 `CTA_CLICKED`（可早于结算页） | `end-card-shown` → `ENDCARD_SHOWN`；仅 `openStore({ trigger: 'cta' })` 报 `CTA_CLICKED`（`automatic` 只调 `mraid.open` 不报埋点） |

> **注意**：对于交互少于 3 次、无胜负概念的纯展示型互动尾卡（Interactive Page），官方明确指出不应强行接入 `CHALLENGE_*` 系列挑战事件。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 渠道包静态预检规则（供包体检测工具实现）
如果构建独立的渠道包预检器（Validator），针对 `applovin` 建议执行以下静态检查：

| 检查项 | 级别 | 判定逻辑与正则表达式 |
| --- | --- | --- |
| 文件容器与大小 | `error` | 拒绝 `PK\x03\x04` ZIP 归档头；单 HTML 文件字节数必须 `<= 5,242,880`（`> 5,000,000` 可给体积预警 `warning`） |
| MRAID 核心引用 | `error` | 源码必须匹配 `/\bmraid\b/` 与 `/mraid\.open\s*\(/` |
| 禁用外部脚本/样式 | `error` | 拦截 `/<script[^>]+src\s*=\s*["']https?:\/\//i`、`/`<link[^>]+href\s*=\s*["']https?:\/\//i` |
| 禁止外链 `mraid.js` | `error` | 拦截 `/<script[^>]+src\s*=\s*["'][^"']*mraid\.js["']/i` |
| 禁止覆盖 `ALPlayableAnalytics` | `error` | 拦截 `/(?:class\|function\|var\|let\|const)\s+ALPlayableAnalytics\b/` 及 `/window\.ALPlayableAnalytics\s*=/` |
| 废弃事件告警 | `warning` | 拦截 `/trackEvent\s*\(\s*["']COMPLETED["']\s*\)/` |
| 内联脚本闭合逃逸 | `error` | 检查 `<script>` 块内部数据负载是否包含未转义的字面量 `</script>`（会导致 HTML 解析提前截断） |

### 7.2 官方测试工具与提审验收流程
1. **第一步：Web 端初筛（[AppLovin Playable Preview](https://p.applov.in/playablePreview)）**
   - 上传导出的单文件 `.html`，确认无外部请求报警、包体大小合规；
   - 点击界面上的 **Rotate** 按钮反复切换横竖屏，检查 UI 是否实时居中重排、无穿帮裁切；
   - 试玩至结算页并点击 CTA 按钮，确认预览器弹出 **`"You have successfully clicked."`** 成功捕获提示。
2. **第二步：真机 SDK 容器复核（AppLovin Playable Preview App）**
   - 在 iOS / Android 测试机安装官方 **Playable Preview** 应用，扫描第一步网页生成的二维码；
   - 验证点：① 首屏未触摸前手机外放完全无声；② 触摸后音效正常，拨动物理静音键或锁屏/切后台时声音立即消失；③ 旋转真机横竖屏顺滑无卡死；④ 点击下载按钮能正常拉起 App Store / Google Play 详情页。

### 7.3 生产工程踩坑总结（Adseed & Playcools 实战）
1. **混淆器加密字符串导致误拒**：Playcools 线上检测与平台静态扫描均会检索源码中的 `mraid.open` 字面量。若对渠道适配脚本开启 `javascript-obfuscator` 字符串数组加密，`mraid.open` 会变成 `_0x1a2b[0x3]`，直接触发静态预检报错。**渠道适配层代码只能做语法压缩（Minify），严禁混淆全局 API 名称**。
2. **MRAID 2.0 vs 3.0 混用陷阱**：AppLovin 容器锁定 MRAID 2.0（依赖 `isViewable()` 与 `viewableChange`），而 Unity Ads 为 MRAID 3.0。跨渠道复用 MRAID 模块时，初始化必须以 `getState() === 'loading'` 决定是否等待 `ready`，并同时绑定 `viewableChange` 与 `exposureChange`。
3. **移动 WebView 内联 Worker 纹理卡死**：部分移动广告 WebView 不支持从单文件内联脚本构造的 `Blob:` URL 启动图片解码 Web Worker（如 PixiJS v8 默认 Worker 解码），会导致画面永远卡在首帧前。生产构建应关闭图片解码 Worker，回退主线程异步解码。

---

## 8. 待确认边界与官方参考资料

### 8.1 未公开 / 需向 AM 或投放后台确认项（`unknown`）
- **原生关闭按钮的精确出现秒数与坐标尺寸（`unknown`）**：AppLovin 公开文档仅规定“由 SDK 自动提供关闭按钮，禁止创意自绘”，未公开固定秒数或像素级 Safe Area 规范（实际受 MAX 广告单元设置与出价策略控制）。若重点项目出现顶角 UI 遮挡，需结合真机 Preview App 实测或向对应 AM 确认目标版位配置。
- **`CHALLENGE_RETRY` 后的二次里程碑报表口径（`unknown`）**：官方文档写明全部 `ALPlayableAnalytics` 事件均标记去重（`Deduped: Yes`），但在重试示例中仍再次调用进度事件；失败重试后再次触发 `CHALLENGE_PASS_*` / `CHALLENGE_SOLVED` 在广告主后台报表中的具体展示列与归因口径，需以广告主账户实际报表或 AM 说明为准。
- **低版本系统 WebView 对原生 `DecompressionStream` 的覆盖下限（`unknown`）**：若单文件构建采用内层数据压缩，切勿裸依赖浏览器原生 `DecompressionStream`，工程上必须内置轻量纯 JS 解压器（如 `fzstd` / `fflate`）兜底。

### 8.2 官方参考资料
- [AppLovin — Creative Specs & Guidelines](https://support.applovin.com/en/growth/promoting-your-apps/welcome-to-applovin/creative-specs-and-guidelines)
- [AppLovin — HTML Playable Analytics Integration](https://support.applovin.com/en/growth/promoting-your-apps/welcome-to-applovin/playable-analytics-integration)
- [AppLovin — Creative Best Practices and Guidelines](https://support.applovin.com/en/growth/promoting-your-apps/creatives/best-practices-and-guidelines)
- [AppLovin — Playable Preview & Validator](https://p.applov.in/playablePreview)
