---
channelId: ironsource
displayName: "ironSource"
vendor: "Unity (ironSource Exchange / LevelPlay)"
status: legacy-compat
protocolFamily: mraid
campaignContext:
  placementTypes:
    - interstitial-playable
    - rewarded-video-iec
    - standalone-playable
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "重要演进：ironSource Ads 独立直投需求端（Direct Demand）已于 2026-04-30 正式下线，常规买量直投已全面迁入 Unity Ads / LevelPlay 后台（请使用 unity 渠道规范）。当前 ironsource 规格仅面向程序化 DSP 采买 ironSource Exchange（iSX）MRAID 2.0 流量或需要显式声明 <script src=\"mraid.js\"></script> 的存量聚合工作流；前贴视频或附属素材要求取决于买方 DSP 的广告单元配置。"
  testingTools:
    - name: "Ad Testing for Unity Ads / LevelPlay"
      url: "https://docs.unity.com/en-us/grow/acquire/creatives/playable/testing"
      usage: "若实际投放入口已迁入 Unity Grow / Acquire 直投后台，请改用 unity 渠道包并通过 Unity 官方 Ad Testing 真机应用扫码验收。"
    - name: "Buyer DSP MRAID 2.0 Sandbox & iSX Test Stream"
      url: null
      usage: "若通过外部程序化 DSP 竞价投放 ironSource Exchange (iSX) MRAID 流量，须在对应买方 DSP 的 MRAID 2.0 预览环境与真机测试流中核验 <script src=\"mraid.js\"> 拦截注入、mraid.getMaxSize() 尺寸读取及 4 MB 下载总字节限制。"
delivery:
  artifactFormat: standalone-html
  zipLayout: null
  entryFile: "<name>.html"
  requiredFiles: []
  headMeta: []
  headHostScripts:
    - "mraid.js"
  rootConfigJson: null
  requiredInputs: []
  accessModes: []
packageLimits:
  officialMaxBytes: 4194304
  recommendedTargetBytes: 4000000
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
    - "<script[^>]+src\\s*=\\s*[\"']mraid\\.js[\"'][^>]*>\\s*</script>"
    - "\\bmraid\\b"
    - "mraid\\.open\\s*\\("
  forbiddenCodePatterns:
    - "\\bdapi\\.openStoreUrl\\b"
    - "DAPI_AD:"
    - "\\bwindow\\.top\\b"
    - "<script[^>]+src\\s*=\\s*[\"']https?://"
    - "<link[^>]+href\\s*=\\s*[\"']https?://"
  notes: "静态预检器应核验：① 面向 iSX 流量按 <= 4,194,304 bytes（4 MB）严格卡控（兼容历史工具链可设 4~5 MB warning、> 5 MB error）；② <head> 显式包含相对路径 <script src=\"mraid.js\"></script> 且包内未内联 mock mraid 实现；③ 拦截已淘汰的 dapi.* / DAPI_AD: 样板代码、拦截访问 window.top（在 iSX 容器内会触发跨域报错）、拦截第三方阻塞式监测像素。"
reviewRedLines:
  - "仍按已于 2026-04-30 下线的旧版 ironSource Ads 直投后台与私有 DAPI（dapi.openStoreUrl）规则准备新建直投活动"
  - "面向 ironSource Exchange（iSX）MRAID 流量时，下载到设备的全部代码与素材总量超过 4 MB（4,194,304 bytes）硬上限"
  - "遗漏宿主拦截所需的 <script src=\"mraid.js\"></script> 标签，或反之将本地 mock mraid.js 代码打包进交付产物"
  - "在代码内访问 window.top 对象（iSX 沙盒明确禁止，直接抛异常），或植入 IAS / DoubleVerify 等实时阻塞式监测像素（blocking pixels）"
  - "自行绘制关闭按钮或倒计时（由 ironSource 容器统一渲染），或在无用户交互时自动调用 mraid.open 强跳商店"
evidence:
  grade: A
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Unity / ironSource — Guide for ironSource Ads Direct Demand Sunset"
      url: "https://docs.unity.com/en-us/grow/is-ads/ironsource-ads-sunset"
    - title: "ironSource Exchange — MRAID Specifications and Guidelines"
      url: "https://docs.unity.com/grow/en-us/is-ads/user-acquisition/ironsource-exchange/mraid-specifications-guidelines"
---

# ironSource 渠道投放规范与工程实践（`ironsource`）

## 1. 渠道定位与投放版位

### 1.1 平台关键演进（必读：直投下线与 iSX 存续）
- **官方公开事实**：
  1. **ironSource Ads Direct Demand 已正式下线**：Unity 官方已于 **2026-04-30** 正式关停原 ironSource Ads 独立直投需求端业务，常规广告主直投买量已全面整合至 **Unity Ads（Unity Grow / LevelPlay）** 平台。
  2. **ironSource Exchange（iSX）程序化流量仍在服役**：面向外部程序化买方 DSP（如 Moloco、Liftoff、Smadex、自研 RTB DSP 等）竞价采买的 **ironSource Exchange** 交易市场继续运行，并在 Unity Grow 文档体系下维护其 **MRAID 2.0** 创意技术规范。
- **生产适配定位（Adseed / Playcools 实践）**：
  - 早期行业模板曾长期使用 ironSource 私有 **DAPI 协议**（`dapi.isReady()`、`dapi.openStoreUrl()`）。随着直投合并与容器全面转向 MRAID，我们将 `ironsource` 标记为 `legacy-compat`，建模为**在 `<head>` 显式声明 `<script src="mraid.js"></script>` 的单文件 MRAID 渠道**，彻底移除过时的 DAPI 样板代码。

### 1.2 投放路径决策与配套素材建议
当买量或创意团队提出“需要出 ironSource 渠道包”时，产品与运营应先按下表对齐真实投放入口：

| 实际投放场景 | 应选渠道规格 | 后台配套素材与配置说明 |
| --- | --- | --- |
| 在 **Unity User Acquisition / LevelPlay** 后台新建直投活动 | **改选 `unity` 渠道** | 按 Unity Creative Packs 规范上传单文件 HTML（不含 `<script src="mraid.js">`），可选配 16:9 / 9:16 前贴视频 |
| 通过第三方 **DSP 程序化竞价**采买 ironSource Exchange（iSX）流量，或存量平台明确要求 `<script src="mraid.js">` | **使用本 `ironsource` 渠道** | 严格控制总字节 **≤ 4 MB**；前贴视频、图标或 Ad Tag 封装形式按具体买方 DSP 广告组要求配置 |

---

## 2. 交付包规格与大小口径

### 2.1 交付形态与双口径体积注意
- **官方公开规范（ironSource Exchange MRAID）**：
  - **大小计算口径（`downloaded-assets-and-code`）**：下载到用户设备的**全部素材与代码总大小（All assets and code downloaded to the device）不得超过 4 MB（4,194,304 bytes）**。
  - **Tag 形态细节**：iSX 面向 RTB DSP 的底层竞价协议接收的是 MRAID raw HTML/JS snippet（若引用外部资源必须走绝对路径 `https://` 且不得含单行 HTML 注释）；而创意制作工具交付给投放/DSP 团队的标准母包通常为**全内联自包含 `.html` 文件**（再由 DSP 后台托管或转为 Tag）。
  - **严禁实时阻塞像素（Blocking Pixels）**：MRAID 代码内严禁嵌入第三方实时阻塞式监测/验证脚本或像素（如 IAS、DoubleVerify 同步拦截脚本）。
- **工程预算水位（Adseed & Playcools 实践）**：
  - 历史工具链（如早期 Playcools 检测配置）曾统一按 5 MB 检查，但在真实投放 iSX 流量时 **4 MB~5 MB 之间的包会被交易市场拒绝或竞价过滤**！
  - 因此 `ironsource` 渠道官方上限记为 **4,194,304 bytes（4 MB）**，工程导出目标建议控制在 **≤ 4,000,000 bytes（约 3.81 MiB）**，相当于内联前的原始二进制图片+音视频总和需控制在 **2.6 MB ~ 2.8 MB** 以内。

---

## 3. 方向、视口与附属文件

- **显式声明 `<script src="mraid.js"></script>`**：
  - 与 `applovin` 和 `unity`（宿主静默注入全局对象、不写标签）不同，标准 MRAID 2.0 交易市场容器（含 `ironsource`、`adcolony`、`smadex`）期望在 `<head>` 顶部看到相对路径引用：
    ```html
    <script src="mraid.js"></script>
    ```
  - 宿主 WebView 会在加载时拦截该相对请求并注入原生 MRAID 2.0 桥接脚本；**构建产物中绝不能打包任何本地 `mraid.js` 源码或 mock 文件**。
- **容器尺寸读取与横竖屏双适配**：
  - **官方公开规范**：iSX MRAID 规范要求支持竖屏与横屏自适应，并指出获取广告容器最大可用尺寸应优先参考 `mraid.getMaxSize()`，**且严禁访问 `window.top` 对象**（在跨域 iframe/WebView 沙盒中读取 `window.top` 会直接抛出异常阻断执行）。
  - **工程兼容写法**：结合 `mraid.getMaxSize()` / `mraid.getCurrentPosition()` 与当前 `window.innerWidth` / `window.innerHeight` + `resize` 事件做响应式布局，完全不触碰 `window.top` 或 `window.parent.document`。
- **原生关闭按钮与加载过渡**：
  - **禁止自绘关闭按钮与计时器**：iSX 容器会自动渲染原生倒计时与关闭按钮（`X`），创意顶部左右两角建议预留至少 `64×64 CSS px` 安全区。
  - **必须提供加载过渡画面（Loading Screen）**：iSX 官方规范明确要求在创意内容解码和初始化期间展示清晰的 Loading 画面，且加载完成后自动进入可玩视觉呈现（Visual Autoplay），避免白屏或黑屏等待。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 彻底退役 DAPI，统一标准 MRAID 2.0
- **为什么不能再写 `dapi.*`**：旧一代模板常注入 `postMessage("DAPI_AD:...")` 动态拉取脚本并调用 `dapi.isReady()`、`dapi.getScreenSize()`、`dapi.getAudioVolume()`、`dapi.openStoreUrl()`。在当前 iSX MRAID 容器与合并后的 Unity 容器中，强依赖 DAPI 会导致初始化超时或与 MRAID 事件产生双倍回调竞态。
- **标准 MRAID 2.0 生命周期**：
  1. 引入 `<script src="mraid.js"></script>`；
  2. 检查 `window.mraid`：若 `mraid.getState() === 'loading'` 则监听 `ready` 事件；若在本地浏览器打开（`mraid.js` 404，`window.mraid === undefined`），自动降级为普通网页试玩模式；
  3. 监听 `viewableChange`、`stateChange`（以及兼容 MRAID 3.0 的 `exposureChange` / `audioVolumeChange`），不可见时立即暂停逻辑与音频；
  4. 玩家点击 CTA 下载按钮时，按设备 UA 选择 iOS / Android 商店地址并调用 **`mraid.open(storeUrl)`**（严禁使用 `window.open` 或 `window.location` 代替 `mraid.open`，否则会导致点击归因丢失）。

### 4.2 引擎无关的标准 HTML/JS 最小接入代码范例

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover" />
  <!-- 宿主容器运行时拦截注入，切勿在包内附带本地 mraid.js 文件 -->
  <script src="mraid.js"></script>
</head>
<body>
  <div id="loading-screen">Loading...</div>
  <canvas id="game-canvas"></canvas>
  <script>
  (function () {
    var STORE_URLS = {
      ios: "https://apps.apple.com/app/id0000000000",
      android: "https://play.google.com/store/apps/details?id=com.example.game"
    };

    var state = {
      viewable: false,
      userInteracted: false,
      hostMuted: false
    };

    function getStoreUrl() {
      var ua = navigator.userAgent || "";
      return /iPad|iPhone|iPod|Macintosh/i.test(ua) ? STORE_URLS.ios : STORE_URLS.android;
    }

    // 优先使用 mraid.getMaxSize() 获取容器尺寸，严禁访问 window.top
    function readContainerSize() {
      if (typeof window.mraid !== "undefined" && window.mraid && typeof window.mraid.getMaxSize === "function") {
        var sz = window.mraid.getMaxSize();
        if (sz && sz.width > 0 && sz.height > 0) {
          return { width: sz.width, height: sz.height };
        }
      }
      return {
        width: window.innerWidth || document.documentElement.clientWidth,
        height: window.innerHeight || document.documentElement.clientHeight
      };
    }

    function syncRuntime() {
      var size = readContainerSize();
      window.GameApp && window.GameApp.resize(size.width, size.height);
      window.GameApp && window.GameApp.setPaused(!state.viewable);

      var allowAudio = state.viewable && state.userInteracted && !state.hostMuted;
      window.GameApp && window.GameApp.setMuted(!allowAudio);
    }

    function setupMraid() {
      var mraid = window.mraid;

      function refreshViewable() {
        var st = typeof mraid.getState === "function" ? mraid.getState() : "default";
        var v = typeof mraid.isViewable === "function" ? !!mraid.isViewable() : true;
        state.viewable = st !== "hidden" && v;
        syncRuntime();
      }

      mraid.addEventListener("viewableChange", function (viewable) {
        var st = typeof mraid.getState === "function" ? mraid.getState() : "default";
        state.viewable = st !== "hidden" && !!viewable;
        syncRuntime();
      });
      mraid.addEventListener("stateChange", refreshViewable);
      mraid.addEventListener("sizeChange", syncRuntime);
      mraid.addEventListener("audioVolumeChange", function (vol) {
        state.hostMuted = vol === null || vol <= 0;
        syncRuntime();
      });

      refreshViewable();
    }

    window.addEventListener("resize", syncRuntime);
    window.addEventListener("pointerdown", function () {
      if (!state.userInteracted) {
        state.userInteracted = true;
        syncRuntime();
      }
    }, { passive: true });

    if (typeof window.mraid !== "undefined" && window.mraid) {
      if (window.mraid.getState() === "loading") {
        window.mraid.addEventListener("ready", setupMraid);
      } else {
        setupMraid();
      }
    } else {
      // 本地普通浏览器预览回退（mraid.js 未注入）
      state.viewable = true;
      syncRuntime();
    }

    // 游戏首帧资源就绪后隐藏 Loading 遮罩
    window.onPlayableAssetsLoaded = function () {
      var loader = document.getElementById("loading-screen");
      if (loader) loader.style.display = "none";
    };

    // CTA 跳转入口
    window.onPlayableCtaClick = function () {
      var url = getStoreUrl();
      if (typeof window.mraid !== "undefined" && window.mraid && typeof window.mraid.open === "function") {
        window.mraid.open(url);
      } else {
        window.open(url, "_blank");
      }
    };
  })();
  </script>
</body>
</html>
```

---

## 5. 创意内容与交互投放准则

- **加载屏 + 视觉自动开场（Visual Autoplay）**：资源解码阶段必须展示 Loading 过渡页；资源就绪且可见后自动进入动态引导画面（如呼吸按钮、引导手动画），无需玩家先点“开始按钮”才渲染主场景。
- **音频静音门控**：虽然画面要求自动进入可玩状态，但**声音必须在玩家首次真实触摸/点击后才可播放**，且在容器隐藏/关闭或音量置零时立即停止。
- **严禁自绘关闭按钮与自动跳店**：容器自带计时器与关闭按钮；禁止无用户主动点击时自动调用 `mraid.open`。

---

## 6. 数据上报与事件埋点

- **官方公开事实**：iSX MRAID 2.0 规范不包含自定义游戏内关卡/挑战埋点接口，且**明确禁止插入第三方实时阻塞追踪像素（blocking measurement pixels）**。
- **Adseed 运行时处理**：内部生命周期信号（`ready`、`started`、`complete`、`retry`、`progress`、`end-card-shown`）仅保留在本地运行观察流中，不向宿主发送额外请求。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 渠道包静态预检规则（供包体检测工具实现）
> **对比修正说明**：早期 Playcools 检测器（`useChannelCheck.ts`）对 `ironSource` 放宽到了 `5 MB` 并允许匹配 `dapi`。在新一代预检产品中，建议按下表升级规则以对齐 2026 官方现状：

| 检查项 | 级别 | 判定逻辑与正则表达式 |
| --- | --- | --- |
| 包体 4 MB 上限 | `error` / `warning` | `> 4,194,304 bytes (4 MB)` 对 iSX 流量报 `error`（若用户仅做泛 MRAID 兼容测试可标记 `4~5 MB` 强告警，`> 5 MB` 绝对拦截） |
| `<script src="mraid.js">` | `error` | 源码 `<head>` 必须匹配 `/<script[^>]+src\s*=\s*["']mraid\.js["'][^>]*>\s*<\/script>/i` |
| MRAID 跳店调用 | `error` | 源码必须匹配 `/mraid\.open\s*\(/` |
| 禁止访问 `window.top` | `error` | 拦截 `/\bwindow\.top\b/` 或 `/\btop\.location\b/`（iSX 容器明确禁止访问顶层窗口） |
| 淘汰旧版 DAPI | `warning` | 匹配 `/\bdapi\.openStoreUrl\b\|DAPI_AD:/` 时提示：“ironSource Direct Demand 及 DAPI 已下线，请迁移至标准 MRAID 或 Unity 渠道” |
| 禁用外部阻塞脚本 | `error` | 拦截任何 `http://` 引用及未知第三方监测 `<script src="https://...">` |

### 7.2 测试与验收建议
1. **直投团队**：确认 Campaign 建在 Unity Grow / Acquire 后台后，直接导出 `unity` 渠道包并使用 **Ad Testing for Unity Ads** 真机扫码测试。
2. **DSP 程序化团队（投放 iSX）**：
   - 先在本地无 `mraid.js` 浏览器确认 404 不阻塞游戏回退启动、Loading 页正常退场；
   - 再上传至买方 DSP 的 MRAID 2.0 预览器及 iSX 真机测试广告位，重点验证：① 总下载字节 ≤ 4 MB；② 容器尺寸旋转切换时 `mraid.getMaxSize()` 适配正常且无 `window.top` 报错；③ `mraid.open` 正常拉起商店并回传 DSP 点击追踪。

### 7.3 生产工程踩坑总结
1. **单行注释截断事故（MRAID Snippet 场景）**：iSX 官方文档特别警告 MRAID snippet 不得包含单行注释——部分 DSP 在将你的单文件 HTML 剥壳压成单行 JS/HTML 字符串下发给客户端时，若残存 `//` 或未闭合的 HTML 注释，会把后续整段代码全部注释掉导致白屏！构建期务必通过 Terser / HTML Minifier 移除全部注释。
2. **`<script src="mraid.js">` 在本地浏览器的容错**：当客户双击本地 `.html` 验收时，同级目录并不存在 `mraid.js`，浏览器会产生一条静态 `<script>` 加载失败但不会中断后续内联 `<script>` 执行；接入代码必须判断 `typeof window.mraid !== 'undefined'`，不可假定 `<script src="mraid.js">` 之后 `window.mraid` 必然存在。

---

## 8. 待确认边界与官方参考资料

### 8.1 未公开 / 需向买方 DSP 或 AM 确认项（`unknown`）
- **买方 DSP 上传入口的包装转换规则（`unknown`）**：iSX 底层 RTB 规范要求 MRAID tag 为不含 `<html>/<body>` 外壳的 raw HTML/JS snippet，但多数程序化 DSP 后台支持上传完整单文件 HTML 并由 DSP 服务端自动转换托管；具体需以所投买方 DSP 的上传说明为准。
- **4 MB 下载上限的传输编码计费细节（`unknown`）**：iSX 官方文档仅规定“downloaded to the device maximum of 4MB”，未说明当 DSP 采用远程托管时按 HTTP `Content-Encoding: gzip/br` 压缩前还是解压后字节统计；最稳妥的生产基线是确保单文件原始字节数本身 **≤ 4 MB**。

### 8.2 官方参考资料
- [Unity / ironSource — Guide for ironSource Ads Direct Demand Sunset](https://docs.unity.com/en-us/grow/is-ads/ironsource-ads-sunset)
- [ironSource Exchange — MRAID Specifications and Guidelines](https://docs.unity.com/grow/en-us/is-ads/user-acquisition/ironsource-exchange/mraid-specifications-guidelines)
