---
channelId: "smadex"
displayName: "Smadex"
vendor: "Smadex (Entravision)"
status: "active"
protocolFamily: "smadex-tracking"
campaignContext:
  placementTypes: ["standalone-playable", "rewarded-video-iec", "interstitial-playable"]
  companionAssets:
    leadInVideoRequired: "depends-on-placement"
    thumbnailSidecarRequired: false
    notes: "Smadex（Entravision 旗下程序化 DSP）以 MRAID 竞价席位跨全球主流聚合 Exchange（AppLovin ALX、Unity/ironSource LevelPlay、Google AdMob、Vungle Exchange、BidMachine、Chartboost 等）买量：独立全屏试玩（Standalone / Interstitial Playable）直接投放单文件 HTML；当投向激励视频后互动尾卡（Rewarded Video + IEC）或仅收 VAST 视频的席位时，需在 Smadex Campaign 中由客户经理（AM）或买量团队配齐横竖屏前贴视频素材（16:9 与 9:16 MP4）。无需包内缩略图或 config.json。"
  testingTools:
    - name: "Smadex DSP Creative Preview & AM Sandbox"
      url: "https://smadex.com/"
      usage: "将单文件 HTML 提交至 Smadex 平台或专属 AM 后，由 Smadex 广告服务器动态注入 window.smxTracking 点击追踪包装层，并在 DSP 预览链接及测试真机中验证 MMP 点击宏替换与商店跳转。"
    - name: "Local smxTracking + MRAID Mock Harness"
      url: "https://iabtechlab.com/standards/mraid/"
      usage: "提审前在本地测试容器中注入 window.smxTracking = { redirect: () => console.log('[Smadex QA] redirect fired') } 模拟桩并配合 MRAID WebView 测试器，验证 <script src=\"mraid.js\"> 加载、横竖屏自适应及点击归因调用。"
delivery:
  artifactFormat: "standalone-html"
  zipLayout: null
  entryFile: "<name>.html"
  requiredFiles: []
  headMeta: []
  headHostScripts: ["mraid.js"]
  rootConfigJson: null
  requiredInputs: []
  accessModes:
    - id: "smx-tracking-single-html"
      default: true
      experimental: false
      description: "单文件 Base64 自包含 HTML，头部声明相对路径 <script src=\"mraid.js\"></script>，CTA 无参调用宿主注入的 window.smxTracking.redirect()"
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
  adseedAdapterId: "smadex"
  sdkDependencyMode: "host-provided"
  remoteSdkUrl: null
  expectedGlobals: ["smxTracking", "mraid"]
  ctaMethod: "smxTracking.redirect()"
  storeUrlSource: "platform-backend"
  lifecycleSignals:
    ready: null
    started: null
    complete: null
    retry: null
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "window.gameStart() / window.gameClose() (with mraid viewableChange & document visibility fallback)"
    audioVolume: null
    viewport: "window resize + host container bounds"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: "prohibited"
  customCloseButtonAllowed: false
  tutorialHandPolicy: "allowed"
validatorRules:
  requiredCodePatterns:
    - "mraid.js"
    - "smxTracking"
    - "redirect"
  forbiddenCodePatterns:
    - "window.location.href"
  notes: "静态预检工具针对 smadex 渠道必须检查 <script src=\"mraid.js\"> 标签与明文 smxTracking / smxTracking.redirect() 调用，严禁套用通用 MRAID 规则强制要求源码出现 mraid.open（Playcools 实战验证：底层 mraid.open 由 Smadex 服务端动态注入的 smxTracking.redirect() 内部封装调用，在创意包内强制查 mraid.open 会导致 100% 误报失败）。"
reviewRedLines:
  - "CTA 未调用 window.smxTracking.redirect()，或在线上环境直接调用 window.open / mraid.open 打开硬编码商店链接导致绕过 Smadex 点击归因宏与 MMP 丢单"
  - "单文件 HTML 超过 5 MB（5,242,880 bytes），或未将全部图片、音视频、字体、样式与脚本内联进单文件而发起外部网络请求"
  - "构建阶段对代码启用了字符串混淆加密，导致 smxTracking.redirect 字面量不可见而被 Smadex 上传扫描器或内部预检拒收"
  - "遗漏 <head> 中的 <script src=\"mraid.js\"></script> 声明，或错误地把本地静态 mraid.js 源码内联进 HTML 覆盖底层 Exchange 原生桥"
  - "首次用户真实交互前自动播放音频、无交互自动跳店，或自行绘制伪造的右上角关闭按钮"
evidence:
  grade: "B"
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Smadex (Entravision) Programmatic DSP Portal"
      url: "https://smadex.com/"
    - title: "IAB Tech Lab — Mobile Rich Media Ad Interface Definitions (MRAID)"
      url: "https://iabtechlab.com/standards/mraid/"
---

# Smadex 渠道投放规范与工程实践（`smadex`）

## 1. 渠道定位与投放版位

**Smadex**（隶属于全球数字媒体集团 **Entravision**）是欧美、拉美及亚太出海游戏与工具类买量常用的头部程序化移动 DSP。它通过 OpenRTB 竞价席位连接 AppLovin Exchange（ALX）、Unity / ironSource LevelPlay、Google AdMob、Vungle Exchange、BidMachine、Chartboost 等数十家主流移动广告交易市场。

与常规直接由创意调用 `mraid.open(storeUrl)` 的纯 MRAID DSP 不同，Smadex 在其广告下发包装层（Ad Markup Wrapper）中设计了专有的点击归因与重定向桥接对象 **`window.smxTracking`**。因此在渠道技术选型上，`smadex` **绝不能简单等同于通用 `mraid` 包**，必须走专属的 `smxTracking.redirect()` 协议。

### 投放版位与后台配套素材（Companion Assets）

- **主要投放版位**：
  1. **全屏插屏与独立试玩（`standalone-playable` / `interstitial-playable`）**：在各聚合平台支持 MRAID 2.0/3.0 HTML5 富媒体的全屏插屏及可玩激励席位直接渲染单文件 HTML。
  2. **激励视频后互动尾卡（`rewarded-video-iec`）**：在视频主导的激励广告位中，前贴视频播放完毕后切入 Smadex 托管的 HTML 互动尾卡。
- **后台配套素材协同**：
  - Smadex 多采用专业买量席位或客户经理（AM）协同上线机制：若仅跑独立 Playable 席位，交付单个 `.html` 即可；若 Campaign 同时竞价纯视频 + IEC 流量，买量团队需同步向 Smadex 提供横屏 `16:9` 与竖屏 `9:16` 配套视频素材（MP4）。
  - 交付包本身无需附带包内缩略图或 `config.json`。

---

## 2. 交付包规格与大小口径

- **交付形态**：**单个自包含 `.html` 文件**（`standalone-html`）。建议使用纯英文、数字、下划线或连字符命名（如 `game_playable_smadex.html`）。
- **大小计算口径**：
  - 按**单 HTML 文件原始字节数**计算，常规交付上限为 **5 MB（5,242,880 bytes）**，工程推荐目标控制在 **≤ 5,000,000 bytes**。
  - **下游子 Exchange 体积压包建议**：由于 Smadex 席位跨多家外部 Exchange 竞价，部分下游 SSP / PMP 席位对实时下发的 HTML Creative Markup 设有 **2 MB 或 4 MB** 限制；若买量团队希望覆盖最广的竞价长尾库存，建议将大包进一步压缩至 **≤ 4 MB（4,194,304 bytes）**。
- **全量内联与零外部请求**：
  - 所有图片、音频、字体、CSS 样式与 JS 逻辑必须通过 Base64 Data URI 等内联方式完整封装进单 HTML 内，运行时禁止发起任何外部 HTTP/HTTPS 动态资源请求。

---

## 3. 方向、视口与附属文件

- **横竖屏双适配（Portrait & Landscape）**：
  - 程序化 RTB 流量同时涵盖竖屏与横屏移动应用版位，创意必须基于视口尺寸变化（`window.resize`）动态调整 Canvas 与 UI 锚点，保证双方向完整可玩且 CTA 按钮不被遮挡。
- **头部必须声明 `<script src="mraid.js"></script>`（但不打包本地文件）**：
  - 在 `<head>` 内显式写入相对路径引用：
    ```html
    <script src="mraid.js"></script>
    ```
  - **关键约束**：该标签的作用是让底层聚合 SDK（如 MAX、LevelPlay、AdMob）的 WebView 容器识别本广告为 MRAID 富媒体并注入宿主原生 `mraid` 环境。**严禁在单 HTML 中内联一份本地静态 `mraid.js` 垫片源码**，否则会覆盖宿主真实的原生桥接对象（在本地普通浏览器预览时，`mraid.js` 请求 404 属于完全正常的预期现象，代码做判空兼容即可）。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 `<script src="mraid.js">` 与 `window.smxTracking.redirect()` 的双层协作原理

理解 Smadex 接入架构的关键，在于看清线上运行时的**两层宿主结构**：

1. **第一层：底层流量 Exchange 的 MRAID 容器（`<script src="mraid.js">`）**
   负责提供原生移动 WebView 容器环境、屏幕可视状态以及底层打开系统商店（`SKOverlay` / `SKStoreProductViewController` / Google Play Intent）的系统级通道。
2. **第二层：Smadex DSP 服务端动态注入的归因包装层（`window.smxTracking`）**
   当 Smadex 竞价胜出并下发广告 HTML 时，其广告服务器会在页面上下文注入 `window.smxTracking` 对象，里面预先绑定了当次竞价曝光的拍卖宏（Auction Macros）、Smadex 计费点击串以及广告主在后台配置的 MMP（AppsFlyer / Adjust / Singular）点击归因链接。
   - 当创意调用无参方法 **`window.smxTracking.redirect()`** 时，`smxTracking` 内部会自动完成点击追踪上报与宏参数替换，并由它代表创意调用底层容器的 `mraid.open(resolvedTrackingUrl)` 拉起目标应用商店！
   - **反面后果**：如果开发者绕过 `window.smxTracking.redirect()`，直接在创意里手写 `mraid.open('https://apps.apple.com/...')` 或 `window.open(...)`，虽然在测试机上看似也能打开商店，但 **Smadex 的点击宏与 MMP 归因链路被彻底短路跳过**，线上投放将产生“有展示、有跳店、但后台 0 点击、MMP 0 归因安装”的严重买量事故！

### 4.2 生命周期与前后台可见性

- 注册全局 `window.gameStart` 与 `window.gameClose` 生命周期钩子，同时监听 `document.visibilityState`（以及底层存在 `window.mraid` 时的 `viewableChange` 事件）。
- 当容器尚未可见或切入后台（`gameClose` / `hidden` / `!isViewable`）时，立即挂起游戏逻辑推进与一切音视频播放；回到前台后恢复。

### 4.3 引擎无关的标准 HTML/JS 最小接入模板

以下原生 HTML/JS 模板完整展示了 `<script src="mraid.js"></script>` 声明、前后台可见性同步、首次交互静音解锁以及 `window.smxTracking.redirect()`（带本地无宿主预览安全降级）的标准实现：

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Playable Ad - Smadex</title>
  <!-- 必须保留相对路径 mraid.js 引用供底层 Exchange 容器挂载，切勿打包本地 mraid.js 文件 -->
  <script src="mraid.js"></script>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #18181b;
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
      color: #fafafa;
    }
    /* 顶部区域留空给底层 MRAID 容器关闭按钮，禁止自绘关闭按钮 */
    #cta-btn {
      margin-top: 24px;
      padding: 14px 36px;
      font-size: 18px;
      font-weight: 700;
      color: #ffffff;
      background: #f97316;
      border: none;
      border-radius: 999px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div id="stage">
    <div id="prompt">Tap to interact!</div>
    <button id="cta-btn" type="button">Play Now</button>
  </div>

  <script>
    (function () {
      // 仅在本地普通浏览器离线打开（无 window.smxTracking）时作为预览回退地址
      var LOCAL_FALLBACK_IOS = 'https://apps.apple.com/app/id0000000000';
      var LOCAL_FALLBACK_ANDROID = 'https://play.google.com/store/apps/details?id=com.example.game';

      var stageEl = document.getElementById('stage');
      var ctaBtn = document.getElementById('cta-btn');
      var audioUnlocked = false;
      var isPaused = false;

      function setAudioMuted(muted) {
        if (!audioUnlocked) return;
        // 在此挂起或恢复内联音频播放
      }

      function pauseAd() {
        isPaused = true;
        setAudioMuted(true);
      }

      function resumeAd() {
        isPaused = false;
        if (document.visibilityState !== 'hidden') {
          setAudioMuted(false);
        }
      }

      // 1. 暴露宿主生命周期回调并监听 MRAID / 文档可见性
      window.gameStart = resumeAd;
      window.gameClose = pauseAd;
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') pauseAd();
        else resumeAd();
      });

      function bindMraidViewability() {
        if (!window.mraid || typeof window.mraid.addEventListener !== 'function') return;
        var attach = function () {
          window.mraid.addEventListener('viewableChange', function (viewable) {
            if (viewable) resumeAd();
            else pauseAd();
          });
        };
        if (typeof window.mraid.getState === 'function' && window.mraid.getState() === 'loading') {
          window.mraid.addEventListener('ready', attach);
        } else {
          attach();
        }
      }
      bindMraidViewability();

      // 2. 横竖屏视口响应式布局
      function handleResize() {
        var mode = window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
        stageEl.setAttribute('data-orientation', mode);
      }
      window.addEventListener('resize', handleResize);
      handleResize();

      // 3. 首次真实触摸解锁音频
      stageEl.addEventListener('pointerdown', function () {
        if (!audioUnlocked) {
          audioUnlocked = true;
          if (!isPaused) setAudioMuted(false);
        }
      });

      // 4. CTA 点击：优先调用宿主注入的 window.smxTracking.redirect()
      ctaBtn.addEventListener('pointerdown', function (ev) {
        ev.stopPropagation();
        audioUnlocked = true;

        if (window.smxTracking && typeof window.smxTracking.redirect === 'function') {
          window.smxTracking.redirect();
          return;
        }

        // 仅本地桌面浏览器无 Smadex 容器时降级预览（线上一定走上方 smxTracking.redirect）
        var fallbackUrl = /iPad|iPhone|iPod/i.test(navigator.userAgent)
          ? LOCAL_FALLBACK_IOS
          : LOCAL_FALLBACK_ANDROID;
        var opened = window.open(fallbackUrl, '_blank');
        if (opened) opened.opener = null;
      });
    })();
  </script>
</body>
</html>
```

> **Adseed 运行时实践对照**：在 Adseed 中，`smadex` 渠道在 `delivery-channel-registry.ts` 中配置为 `standalone-html` 并自动注入 `headHostScripts: ['mraid.js']`；运行时绑定专属 `smadex` Adapter（`smadex-entry.ts`），在 `openStore()` 时检测并调用 `window.smxTracking?.redirect()`，仅当宿主未注入该函数（如本地浏览器预览）时才回退打开导出快照中的 `storeDestination`。

---

## 5. 创意内容与交互投放准则

- **首交互前严格静音**：未发生玩家主动触摸前禁止播放 BGM 或音效；容器不可见或后台挂起时立即静音。
- **禁止自绘关闭按钮**：关闭按钮、跳过倒计时与合规角标统一由底层 Exchange MRAID 容器渲染，画面顶部左右角落须留出安全边距。
- **严禁自动重定向与绕过归因直跳**：只允许在玩家明确点击下载/CTA 按钮时触发 `window.smxTracking.redirect()`；严禁无交互自动跳店，严禁在线上逻辑中硬编码覆盖 Smadex 点击链接。

---

## 6. 数据上报与事件埋点

- **无公开创意内关卡埋点协议**：Smadex 公开与常规账户规范仅定义了 `smxTracking.redirect()` 转化跳转出口，未提供自定义试玩关卡百分比 JS 上报接口。引擎内的 `ready`、`progress`、`complete` 等事件仅保留在运行时内部观测，不向 `smxTracking` 发送未定义方法调用，也不向外网发送私有统计请求。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 为什么预检工具查 `smxTracking` 而不强制查 `mraid.open`（Playcools 实战复盘）

在 Playcools 2026-03 的多渠道预检规则排查（`2026-03-10-channel-check-fixes.md`）中，我们曾遇到一个极具代表性的预检误报问题：

- **误报根因**：早期预检规则看到 Smadex 头部带有 `<script src="mraid.js"></script>`，便将其归入通用 MRAID 检测模板，强制要求 JS 源码必须同时包含 `mraid.js` 与 `mraid.open`。然而在合规的 Smadex 创意包中，CTA 调用的是 `window.smxTracking.redirect()`，真正的 `mraid.open` 位于 **Smadex 竞价服务器下发时动态包裹在外部的 `smxTracking` 实现体内**，创意包自身源码里根本不需要出现 `mraid.open`！这导致所有完全合规的 Smadex 导出包在预检工具中 100% 误报“缺少 MRAID 跳转”。
- **正确预检判定准则**：

| 检查项 | 级别 | 判定标准 |
| --- | --- | --- |
| **单文件形态与体积** | Error | 必须为单个 `.html` 文件（非 `.zip`），字节数 `≤ 5,242,880`（5 MB） |
| **头部宿主脚本声明** | Error | `<head>` 中必须包含 `<script src="mraid.js"></script>` |
| **Smadex 专属点击桥** | Error | 源码必须明文包含 `smxTracking` 与 `redirect`（即 `smxTracking.redirect()`）；**绝不强制要求出现 `mraid.open`** |
| **禁用代码特征** | Error | 严禁出现 `window.location.href` 直接赋值强跳、严禁外部 HTTP/HTTPS 静态资源请求、严禁对 `smxTracking` 字符串做混淆编码 |

### 7.2 本地 Mock 自测与上线验收流程

由于 `window.smxTracking` 仅在 Smadex 广告服务器线上/预览环境中动态注入，提审前可在浏览器控制台或本地测试外壳中用以下最小桩脚本完成完整闭环验证：

```javascript
// 在创意脚本执行前注入模拟桩，验证点击 CTA 时是否正确命中 smxTracking.redirect()
window.smxTracking = {
  redirect: function () {
    console.info('[Smadex Mock] smxTracking.redirect() triggered successfully!');
  }
};
```

确认本地点击 CTA 稳定打印上述日志、无未捕获异常（包括 `mraid.js` 未加载时的安全判空），即可交付给买量团队上传至 Smadex DSP 后台或交由 Smadex AM 在真机预览链接中核验归因跳转。

### 7.3 其他真实工程踩坑

1. **构建混淆导致 `smxTracking` 静态扫描失败**：同样在 Playcools 构建管线实践中验证，开启 `JavaScriptObfuscator` 会把 `window.smxTracking.redirect()` 转译为类似 `window[_0x1a2b('0x3')][_0x1a2b('0x4')]()` 的形态，导致 Smadex 平台上传扫描器与内部渠道检测正则双双判定“未接入点击追踪宏”。务必使用不加密属性名的压缩策略（如 UglifyJS `{ compress: false, mangle: false }` 或 Terser 保留全局属性名），保持 `smxTracking.redirect()` 明文可见。
2. **部分历史合作模板使用 `window.SMX_CLICK_URL` 宏变量**：极少数早期定制化富媒体横幅模板曾采用读取 `window.SMX_CLICK_URL` 再手动传给 `mraid.open` 的旧模式；对于当前标准 Playable / IEC 投放，统一以无参 `window.smxTracking.redirect()` 为准，如有特殊定制席位再与对应账户 AM 核实。

### 7.4 提审前自检 Checklist

- [ ] 产物为单个自包含 `.html` 文件，体积 `≤ 5 MB`（若需通投严苛子 Exchange 建议压至 `≤ 4 MB`）
- [ ] `<head>` 中已包含 `<script src="mraid.js"></script>`，且包内未内联假的本地 `mraid.js` 实现
- [ ] CTA 按钮明文调用无参 `window.smxTracking.redirect()`，未经过字符串加密混淆
- [ ] 未在线上分支硬编码调用 `mraid.open(storeUrl)` 绕过 `smxTracking`（仅无 `smxTracking` 的本地浏览器环境允许 `window.open` 预览降级）
- [ ] 全量资源已 Base64 内联，零外部 HTTP 请求，首次交互前静音，四角未自绘关闭按钮，横竖屏自适应正常

---

## 8. 待确认边界与官方参考资料

- **待与 AM / 投放后台确认项**：
  1. Smadex 的详细技术接入白皮书通常由客户经理（AM）随合作账户发放，未在公开官网开放免登录文档库（因此本渠道证据等级记为 `B`，由 Adseed 与 Playcools 线上生产投放验证）；新开户首次上线前，建议请 AM 在 Smadex Preview 环境做一次真机点击归因测试；
  2. 确认当期 Campaign 所勾选的下游聚合 Exchange 是否存在低于 5 MB（如 2 MB / 4 MB）的包体限制，以及是否需要同步提交配套前贴视频跑激励 IEC 流量。
- **官方参考资料**：
  - [Smadex (Entravision) Official Portal](https://smadex.com/)
  - [IAB Tech Lab — MRAID Specifications](https://iabtechlab.com/standards/mraid/)
