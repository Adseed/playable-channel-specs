---
channelId: unity
displayName: "Unity Ads"
vendor: "Unity (Unity Grow / Acquire / LevelPlay)"
status: active
protocolFamily: mraid
campaignContext:
  placementTypes:
    - standalone-playable
    - rewarded-video-iec
    - interstitial-playable
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "Unity User Acquisition 后台通过 Creative Packs（创意包）投放，支持两种试玩模式：① Playable（独立试玩创意包，无需前贴视频）；② Video & Playable end card（需配套上传 15~60 秒 H.264 MP4 视频，推荐同时上传 16:9 横屏与 9:16 竖屏视频以最大化覆盖）。Playable 产物自身为单文件 index.html，无附属封面文件；商店跳转需向 mraid.open(storeUrl) 传入明确链接并与后台 Campaign App 一致。"
  testingTools:
    - name: "Ad Testing for Unity Ads (iOS / Android App)"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/playable/testing"
      usage: "在 iOS App Store 或 Google Play 安装官方 Ad Testing 应用；将单文件 .html 上传至 Unity UA 后台（或部署到支持 HTTPS、.html 后缀且配置 Access-Control-Allow-Origin: * 的服务器）生成二维码，用真机扫码实测后台预加载等待（viewableChange）、横竖屏旋转、音量响应与 mraid.open 跳店。"
delivery:
  artifactFormat: standalone-html
  zipLayout: null
  entryFile: "index.html"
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
  expectedGlobals:
    - "mraid"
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
  orientations:
    - portrait
    - landscape
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: allowed
validatorRules:
  requiredCodePatterns:
    - "\\bmraid\\b"
    - "mraid\\.open\\s*\\("
    - "viewableChange|exposureChange"
  forbiddenCodePatterns:
    - "<script[^>]+src\\s*=\\s*[\"'][^\"']*mraid\\.js[\"']"
    - "<script[^>]+src\\s*=\\s*[\"']https?://"
    - "<link[^>]+href\\s*=\\s*[\"']https?://"
    - "window\\.location\\s*="
  notes: "静态预检器应核验：① 单文件 HTML（非 ZIP 归档）且原始字节数 <= 5,242,880 bytes（若大于 2 MB 可给出弱网加载优化提示 info/warning，超过 5 MB 报 error）；② 源码含未混淆的明文 mraid、mraid.open( 及可见性事件监听（viewableChange 或 exposureChange）；③ 未写死引入 <script src=\"mraid.js\"> 或任何远程 http(s):// 资源；④ 无 window.location 强跳。"
reviewRedLines:
  - "单文件 HTML 超过 5 MB（5,242,880 bytes）上限，或拆分为多文件目录 / ZIP 包提交"
  - "未等待 MRAID ready 及 viewableChange(true) 就提前启动动画、倒计时或音频（视频播放期后台预加载偷跑必拒）"
  - "运行时依赖 fetch / XMLHttpRequest 拉取外部素材、引用外部 CDN 脚本或自行发起带设备标识的归因请求"
  - "在 HTML 中引入外部 <script src=\"mraid.js\"> 导致 404 或覆盖 Unity WebView 原生注入的 MRAID 3.0 对象"
  - "首次点击直接跳店（First-tap redirect）、未经用户点击自动调用 mraid.open 强跳，或遮挡容器原生关闭按钮"
  - "未同时支持竖屏（Portrait）与横屏（Landscape）动态响应式重排，或混淆器加密了 mraid.open 字面量"
evidence:
  grade: A
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Unity Ads — Playable Asset Specifications"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/playable/specifications"
    - title: "Unity Ads — Testing Playable Creatives (Ad Testing App)"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/playable/testing"
    - title: "Unity Ads — Creative Packs Overview"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/creative-packs"
---

# Unity Ads 渠道投放规范与工程实践（`unity`）

## 1. 渠道定位与投放版位

### 1.1 渠道生态定位与常见概念辨析
- **官方公开事实**：Unity Ads（隶属 **Unity Grow / User Acquisition**，同时合并承接了原 ironSource 直投买量业务并与 LevelPlay 聚合深度协同）是全球游戏买量最核心的 SDK 广告网络之一。其全屏互动容器基于 **IAB MRAID 3.0** 标准（要求兼容 Android 5+ 与 iOS 13+ 系统 WebView）。
- **重要边界辨析（Unity Ads ≠ Unity Playworks / Luna）**：
  - 行业内常提及的 **Unity Playworks（原 Luna Labs）** 是 Unity 旗下的商业化创意构建插件与云端托管分析工具；
  - 任何第三方引擎或自研工具直接投放到 Unity Ads 广告网络时，**标准公开入口就是符合 MRAID 3.0 规范的单文件内联 HTML**，既不需要接入 Playworks 私有 SDK，宿主也不会向普通第三方 HTML 注入 `window.Luna`。
- **生产适配定位（Adseed / Playcools 实践）**：`unity` 采用 `standalone-html` 物理形态与标准 `mraid` 运行时 Adapter，不注入 `<script src="mraid.js">` 标签。

### 1.2 投放版位与后台 Creative Packs 配套素材
在 Unity User Acquisition 后台（`Creative library > Creative packs`）新建试玩创意时，投放团队可按业务诉求选择以下两种 **Creative Pack** 类型：

1. **Video & Playable End Card（前贴视频 + 试玩尾卡组合包）**：
   - 在激励视频或全屏视频播放完毕后无缝切入 Playable 试玩尾卡，是 Unity 流量池中消耗占比极高的主力形态。
   - **配套视频规格（官方公开规范）**：`MP4`（H.264 编码），时长通常 **15~60 秒**（部分版位上限 30 秒），单视频上限 **100 MB**（官方推荐控制在 10 MB~30 MB 内）；强烈建议同时上传 **16:9 横屏视频**与 **9:16 竖屏视频**，以便算法覆盖双向流量。
2. **Standalone Playable（独立全屏试玩包）**：
   - 无需绑定前贴视频，广告曝光首帧直接进入全屏互动试玩体验（覆盖全屏插屏与独立可玩激励广告位）。
3. **商店目标配置**：
   - 后台 Campaign 绑定目标 App Store / Google Play 应用及归因链接，同时 Playable 代码内部调用 `mraid.open(storeUrl)` 时**必须显式传入对应操作系统的目标商店 URL**。单文件 HTML 无需附属缩略图或 `config.json`。

---

## 2. 交付包规格与大小口径

### 2.1 交付形态与体积红线
- **官方公开规范**：
  - **交付格式**：**单个已压缩（Minified）、全内联的自包含 `.html` 文件**（官方文档常以 `index.html` 指代，禁止拆分为文件夹或上传 `.zip` 压缩包，禁止相对路径引用外部文件）。
  - **大小计算口径（`single-html-bytes`）**：严格按单个 `.html` 文件字节数计算，**硬上限为 5 MB（5,242,880 bytes）**；Unity 官方同时建议在画质允许的前提下尽量向 **2 MB** 靠拢，以提升弱网新兴市场首帧加载到达率。
  - **外部请求红线**：所有图片、字体、音频、视频、CSS 与 JS 必须内联在 HTML 内，禁止运行时依赖 `XMLHttpRequest` / `fetch` 动态加载外部资源，严禁自行携带独立归因追踪请求。虽然官方规范文字提及合规且不含个人/设备标识的第三方统计请求“may be permitted”，但极易触发人工与机器审核拦截，**工程上应严格执行零外部网络请求**。
- **工程预算水位（Adseed 实践）**：
  - 导出硬目标建议控制在 **≤ 5,000,000 bytes**；主推新兴市场或重度买量活动时，优先开启紧凑媒体压缩档位压降至 **2 MB ~ 3.5 MB** 区间。
  - 与 AppLovin 相同，允许对 JSON 场景数据、Spine 骨骼/图集描述文本做构建期内层 `zstd`/`gzip` + Base64 纯数据自解压，严禁对已压缩图片/音视频二次套 gzip 或使用 `eval` 代码壳。

---

## 3. 方向、视口与附属文件

- **横竖屏无缝双适配（官方强制审核项）**：
  - 无论是 Standalone Playable 还是 Video & Playable End Card，同一份单文件 HTML **必须响应式支持竖屏（Portrait）和横屏（Landscape）动态切换**。
  - 禁止出现漫长片头动画、工作室 Logo 页或大段规则文字墙，首帧必须立即呈现可交互核心画面。
- **容器原生控件与安全区留白**：
  - **官方公开规范**：关闭/跳过按钮与倒计时由 Unity Ads 原生容器统一渲染，**创意代码严禁自绘关闭按钮，且严禁将交互元素或 UI 覆盖遮挡原生关闭按钮区域**。
  - **未公开边界（`unknown`）与工程留白实践**：原生关闭按钮出现的具体倒计时秒数取决于广告位类型（插屏 vs 激励视频尾卡）及发行商变现设置，官方未固定单一像素坐标。工程上**建议在屏幕顶部左右两侧四角预留至少 `64×64 CSS px`（叠加 `env(safe-area-inset-*)` 安全区）避让区域**，将核心操作区集中在屏幕中下部，并将常驻 CTA 按钮置于底部或侧边安全区内。
- **头部标签规范**：
  - 无需任何 `config.json` 或特定广告 `<meta>` 标签。
  - **切勿添加 `<script src="mraid.js"></script>`**：Unity Ads WebView 会在页面上下文自动注入 MRAID 3.0 `window.mraid` 对象。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 MRAID 3.0 核心接入铁律（极其关键的后台预加载陷阱！）
1. **为什么“未可见先启动”在 Unity Ads 100% 出事故**：
   - 在 `Video & Playable end card` 版位中，**当玩家还在观看前贴 15~30 秒视频时，Unity SDK 已经在后台隐藏 WebView 中提前加载并执行了你的 Playable HTML！**
   - 如果代码在 `window.onload` 后立刻启动游戏动画、倒计时或背景音乐，等前贴视频播完、试玩页真正展示给玩家时，试玩早已超时结束或卡在残局。**人工审核必拒，线上转化也会崩盘**。
2. **`viewableChange` 与 `exposureChange` 双监听兼容**：
   - 虽然 IAB MRAID 3.0 规范将 `viewableChange` 标为弃用并改推 `exposureChange`，但 Unity 官方文档及存量 SDK 客户端仍普遍要求监听 `viewableChange` 与 `mraid.isViewable()`。
   - **最佳实践**：先检查 `mraid.getState() === 'loading'` 等待 `ready`；就绪后**同时订阅 `viewableChange`、`exposureChange` 与 `stateChange`**，只有确认可见（且 `state !== 'hidden'`）才真正解锁首帧动画推进与计时器。
3. **音量同步（`audioVolumeChange`）**：
   - 订阅 MRAID 3.0 `audioVolumeChange(volumePercentage)`，当返回值为 `0` 或 `null` 时立即静音；同时遵守首次用户真实手势交互前强制静音。
4. **商店跳转（`mraid.open(storeUrl)`）**：
   - 仅在玩家已参与试玩交互并主动点击下载按钮（CTA）时，按当前设备 UA 选择 iOS / Android 商店链接调用 `mraid.open(storeUrl)`。严禁首点直跳或无交互自动跳店。

### 4.2 引擎无关的标准 HTML/JS 最小接入代码范例
以下原生 JS 模板完整实现了 MRAID 3.0 / 2.0 预加载等待、可见性挂起、音量同步、横竖屏监听与双端商店跳转，可直接复用于任意 H5 游戏：

```html
<script>
(function () {
  var STORE_URLS = {
    ios: "https://apps.apple.com/app/id0000000000",
    android: "https://play.google.com/store/apps/details?id=com.example.game"
  };

  var hostState = {
    isReady: false,
    isViewable: false,
    hasStartedOnce: false,
    userInteracted: false,
    hostMuted: false
  };

  function resolveStoreUrl() {
    var ua = navigator.userAgent || "";
    return /iPad|iPhone|iPod|Macintosh/i.test(ua) ? STORE_URLS.ios : STORE_URLS.android;
  }

  function applyRuntimeGate() {
    // 只有真正对玩家可见后，才首次启动游戏开场并允许帧循环推进
    if (hostState.isViewable && !hostState.hasStartedOnce) {
      hostState.hasStartedOnce = true;
      window.GameApp && window.GameApp.startExperience();
    }
    window.GameApp && window.GameApp.setPaused(!hostState.isViewable);

    var canPlayAudio = hostState.isViewable && hostState.userInteracted && !hostState.hostMuted;
    window.GameApp && window.GameApp.setMuted(!canPlayAudio);
  }

  function onMraidReady() {
    hostState.isReady = true;
    var mraid = window.mraid;

    function recomputeViewable(overrideViewable) {
      var st = typeof mraid.getState === "function" ? mraid.getState() : "default";
      if (st === "hidden") {
        hostState.isViewable = false;
      } else if (typeof overrideViewable === "boolean") {
        hostState.isViewable = overrideViewable;
      } else {
        hostState.isViewable = typeof mraid.isViewable === "function" ? !!mraid.isViewable() : true;
      }
      applyRuntimeGate();
    }

    // MRAID 2.0 / Unity 官方文档要求的 viewableChange
    mraid.addEventListener("viewableChange", function (viewable) {
      recomputeViewable(!!viewable);
    });

    // MRAID 3.0 标准推荐的 exposureChange
    mraid.addEventListener("exposureChange", function (exposedPercentage) {
      if (typeof exposedPercentage === "number") {
        recomputeViewable(exposedPercentage > 0);
      }
    });

    mraid.addEventListener("stateChange", function () {
      recomputeViewable();
    });

    // MRAID 3.0 宿主硬件音量监听
    mraid.addEventListener("audioVolumeChange", function (volumePercentage) {
      hostState.hostMuted = volumePercentage === null || volumePercentage <= 0;
      applyRuntimeGate();
    });

    recomputeViewable();
  }

  function handleResize() {
    var w = window.innerWidth || document.documentElement.clientWidth;
    var h = window.innerHeight || document.documentElement.clientHeight;
    var orientation = w >= h ? "landscape" : "portrait";
    window.GameApp && window.GameApp.onViewportChange(w, h, orientation);
  }

  function boot() {
    window.addEventListener("resize", handleResize);
    handleResize();

    var onFirstGesture = function () {
      if (hostState.userInteracted) return;
      hostState.userInteracted = true;
      applyRuntimeGate();
    };
    window.addEventListener("pointerdown", onFirstGesture, { passive: true });
    window.addEventListener("touchstart", onFirstGesture, { passive: true });

    if (typeof window.mraid !== "undefined" && window.mraid) {
      if (window.mraid.getState() === "loading") {
        window.mraid.addEventListener("ready", onMraidReady);
      } else {
        onMraidReady();
      }
    } else {
      // 普通桌面/手机浏览器本地调试回退
      hostState.isReady = true;
      hostState.isViewable = true;
      applyRuntimeGate();
    }
  }

  // 绑定至游戏内 CTA 下载按钮（严禁无用户点击时自动调用）
  window.triggerUnityCta = function () {
    var url = resolveStoreUrl();
    if (typeof window.mraid !== "undefined" && window.mraid && typeof window.mraid.open === "function") {
      window.mraid.open(url);
    } else {
      window.open(url, "_blank");
    }
  };

  boot();
})();
</script>
```

---

## 5. 创意内容与交互投放准则

- **首帧即玩，零废戏开场**：Unity 审核明确要求试玩在可见后立即进入核心可交互画面，禁止前置冗长的过场剧情、不可跳过的厂商 Logo 或复杂规则说明页。
- **严禁首次点击跳店或自动跳店（`autoRedirectPolicy: prohibited`）**：
  - 玩家的第一次点击必须触发游戏内有效动作，严禁首点直接调用 `mraid.open`；
  - 严禁在倒计时结束或游戏通关瞬间不经玩家点击就自动调用 `mraid.open` 强跳应用商店。
- **清晰的结算 End Card 与常驻 CTA**：
  - 试玩核心循环结束后必须展示带游戏 Icon / 视觉主图与明确行动号召按钮（如“立即下载 / Play Now”）的结算界面；在试玩过程中也建议在安全区保留不遮挡主玩法的常驻下载按钮。
- **音频合规**：首次真实手势前静音；收到 `audioVolumeChange(0/null)` 或 `viewableChange(false)` / 锁屏切后台时立即挂起全部音频。

---

## 6. 数据上报与事件埋点

- **官方公开事实**：标准 Unity Ads MRAID 3.0 容器**未公开面向任意第三方 HTML 的自定义玩法埋点 JS 对象**；广告曝光、可见性、首次互动与点击跳店转化由客户端原生容器自动统计。
- **Adseed 运行时处理**：在我们的 `mraid` Adapter 中，作品内部发出的 `ready`、`started`、`complete`、`retry`、`progress`、`end-card-shown` 仅记录在引擎内部 `RuntimeObservation` 诊断流中用于自动化测试验收，不向 `window.mraid` 发送非标方法。
- **常见误区警示**：切勿在非 Playworks 构建产物中照搬网上教程写入未加保护的 `Luna.Unity.LifeCycle.GameEnded()` 或 `Luna.Unity.Analytics.LogEvent(...)`。那些属于 Unity Playworks Pro 付费套件注入的内部服务接口，在普通单文件 HTML 投放到 Unity Ads 时会导致 `ReferenceError: Luna is not defined` 运行时崩溃！

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 渠道包静态预检规则（供包体检测工具实现）

| 检查项 | 级别 | 判定逻辑与正则表达式 |
| --- | --- | --- |
| 文件容器与大小 | `error` / `warning` | 必须为单个 `.html` 文件（非 ZIP）；`> 5,242,880 bytes` 报 `error`，`> 2,097,152 bytes (2 MB)` 可提示弱网加载优化 `warning` |
| MRAID 与跳转调用 | `error` | 源码必须匹配 `/\bmraid\b/` 与 `/mraid\.open\s*\(/` |
| 可见性等待检测 | `warning` / `error` | 检查是否包含 `/viewableChange\|exposureChange\|isViewable/`，防止遗漏后台预加载等待逻辑 |
| 禁止外链 `mraid.js` | `error` | 拦截 `/<script[^>]+src\s*=\s*["'][^"']*mraid\.js["']/i` |
| 禁用外部网络标签 | `error` | 拦截 `/<script[^>]+src\s*=\s*["']https?:\/\//i`、`/`<link[^>]+href\s*=\s*["']https?:\/\//i` |
| 禁用裸 `Luna.*` 调用 | `warning` | 若检测到未做 `typeof Luna !== 'undefined'` 保护的 `\bLuna\.Unity\b`，提示非 Playworks 环境报错风险 |

### 7.2 官方测试工具（Ad Testing for Unity Ads）验收步骤
Unity 不推荐仅用桌面浏览器验收，官方提供 iOS 与 Android 双端独立真机测试应用 **Ad Testing for Unity Ads**：

1. **获取测试二维码（两种方式）**：
   - **后台生成（推荐）**：将导出的单文件 `.html` 上传至 Unity User Acquisition 后台 Creative Library，直接使用后台内置的二维码生成器；
   - **自托管 URL 生成（注意三大硬性要求）**：若将 `.html` 放到自有测试服生成二维码供真机扫描，官方要求 URL **① 必须为 `https://` 加密协议（iOS ATS 强制拦截 HTTP）；② URL 路径必须以 `.html` 结尾；③ 响应头必须配置跨域头 `Access-Control-Allow-Origin: *`**，否则测试 App 会拉取失败。
2. **真机逐项核验清单**：
   - 打开手机上的 **Ad Testing** App 扫描二维码，选择包含前贴视频或独立试玩的测试模式；
   - **重点测预加载**：若有前贴视频，在视频播放完切入 Playable 瞬间，确认试玩是从第 0 秒初始态开始、未提前偷跑结束；
   - **重点测旋转与刘海**：解锁手机屏幕旋转，来回切换竖屏与横屏，确认主玩法与 CTA 按钮完整可见且未与右上角/左上角原生关闭按钮重叠；
   - **重点测静音与跳店**：确认首屏未点前无声、点击后出声、切后台立即静音，点击 CTA 正常拉起对应应用商店。

### 7.3 生产工程踩坑总结（Adseed & Playcools 实战）
1. **内联 Blob Web Worker 在部分 Android WebView 死锁**：单文件全内联场景下，渲染引擎（如 PixiJS）若默认通过 `new Worker(blobUrl)` 解码 Base64 图片纹理，在部分 Android 系统 WebView 中既不触发 `onload` 也不抛 `onerror`，导致永久黑屏。生产构建务必强制关闭图片 Worker。
2. **保留明文 `mraid.open`**：Playcools 渠道检测器与 Unity 后台上传静态检查均会扫描 `mraid` 与 `mraid.open` 关键字，切勿使用混淆器加密方法名。
3. **铁源合并流量路由**：由于原 ironSource Ads 直投已在 2026-04 下线并入 Unity 买量后台，新建直投 Campaign 统一使用本 `unity` 规格包（无 `<script src="mraid.js">` 标签），切勿误传旧版 DAPI 包。

---

## 8. 待确认边界与官方参考资料

### 8.1 未公开 / 需向 AM 或投放后台确认项（`unknown`）
- **第三方轻量统计请求的实际审核通过边界（`unknown`）**：官方文档写明不含设备/用户标识的合规 analytics 请求“may be permitted”，但未公布域名白名单或审核判定细则；在未获 Unity AM 书面确认前，生产包一律禁止发起任何外部请求。
- **原生关闭按钮与跳过倒计时的精确像素安全区（`unknown`）**：不同发行商流量位（激励视频 IEC vs 插屏）的关闭按钮出现时机与角标尺寸由宿主 SDK 控制，未在公开文档固定具体像素值，需以 Ad Testing 真机实测为准。
- **低版本 Android WebView（Android 5~8）对原生 `DecompressionStream` 的支持缺口（`unknown`）**：Unity 官方最低运行要求下探至 Android 5+，若开启内层数据压缩，必须捆绑纯 JS 解压回退逻辑，不可裸调浏览器原生流式解压 API。

### 8.2 官方参考资料
- [Unity Ads — Playable Asset Specifications](https://docs.unity.com/en-us/grow/acquire/creatives/playable/specifications)
- [Unity Ads — Testing Playable Creatives (Ad Testing App)](https://docs.unity.com/en-us/grow/acquire/creatives/playable/testing)
- [Unity Ads — Creative Packs Overview](https://docs.unity.com/en-us/grow/acquire/creatives/creative-packs)
