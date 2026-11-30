---
channelId: "liftoff"
displayName: "Liftoff"
vendor: "Liftoff (Liftoff Accelerate DSP)"
status: "active"
protocolFamily: "mraid"
campaignContext:
  placementTypes: ["standalone-playable", "rewarded-video-iec", "interstitial-playable"]
  companionAssets:
    leadInVideoRequired: "depends-on-placement"
    thumbnailSidecarRequired: false
    notes: "Liftoff Accelerate DSP 同时支持独立试玩（Standalone / Interstitial Playable）与激励视频后互动尾卡（Rewarded Video + IEC 及 Triple-Page Ads 多页串联形态）。在跨外部 Exchange 的 OpenRTB 竞价中，仅含 video 对象的纯视频激励版位必须依赖同组配套视频（16:9 与 9:16 MP4/MOV，源文件上限可达 300 MB，推荐 30–60 MB、15–60s）加互动尾卡参竞；而同时声明 banner + video 且允许交互属性（OpenRTB attr 13）的全屏版位可直接投放独立 MRAID 单文件 HTML。无需包内缩略图附属文件。"
  testingTools:
    - name: "Liftoff Accelerate Campaign / Creative Preview"
      url: "https://liftoff.io/"
      usage: "通过客户经理（AM）或 Liftoff Accelerate 客户门户上传单文件 HTML 后，在平台预览链接与测试设备中验证横竖屏自适应渲染、MRAID 就绪时序与商店跳转追踪。"
    - name: "Vungle Exchange MRAID 2.0 Compliance Guidelines & Sandbox"
      url: "https://support.vungle.com/hc/en-us/articles/8709966237723-HTML-and-MRAID-Creatives-Submission-Guidelines"
      usage: "由于 Liftoff Accelerate 大量竞价 Vungle Exchange 及外部聚合 MRAID 2.0/3.0 席位，提审前可对照官方 MRAID 提交规范验证 mraid.open 调用、无嵌套 iframe、无 useCustomClose 自定义关闭按钮及 viewableChange 可见性启停。"
delivery:
  artifactFormat: "standalone-html"
  zipLayout: null
  entryFile: "<name>.html"
  requiredFiles: []
  headMeta: []
  headHostScripts: []
  rootConfigJson: null
  requiredInputs: []
  accessModes:
    - id: "mraid-single-html"
      default: true
      experimental: false
      description: "标准单文件 Base64 自包含 HTML + 宿主注入 MRAID 2.0/3.0（mraid.open(storeUrl)），适配 Liftoff Accelerate 跨聚合交易市场程序化买量"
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
  adseedAdapterId: "mraid"
  sdkDependencyMode: "host-provided"
  remoteSdkUrl: null
  expectedGlobals: ["mraid"]
  ctaMethod: "mraid.open(storeUrl)"
  storeUrlSource: "bundle-store-destination"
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
  autoRedirectPolicy: "prohibited"
  customCloseButtonAllowed: false
  tutorialHandPolicy: "allowed"
validatorRules:
  requiredCodePatterns:
    - "\\bmraid\\b"
    - "mraid\\.open"
  forbiddenCodePatterns:
    - "postMessage\\(['\"]complete['\"]"
    - "useCustomClose\\(\\s*true\\s*\\)"
    - "window\\.location\\.href"
  notes: "静态预检应校验：(1) 产物为单个 .html 文件且原始字节数 ≤ 5 MB（若需通投 ironSource Exchange 等严苛下游流量池建议额外提供 ≤ 4 MB 档位告警）；(2) 明文包含 mraid 与 mraid.open 调用，严禁混淆加密 MRAID 关键字；(3) 严禁混入 Vungle 直投专属的 postMessage('complete', '*') 自动跳店逻辑、严禁使用 window.location 跳转、严禁嵌套 <iframe> 或调用 useCustomClose(true)。"
reviewRedLines:
  - "混淆 Liftoff Accelerate DSP（本渠道 liftoff，单文件 HTML + mraid.open）与 Liftoff Monetize / Vungle 直投网络（vungle 渠道，ZIP + parent.postMessage）导致包格式或点击协议完全失效"
  - "单文件 HTML 超过 5 MB（5,242,880 bytes），或未将全部图片、音视频、字体、脚本内联进单文件而发起外部 HTTP/HTTPS 请求"
  - "未使用 mraid.open 执行商店跳转（例如误用 window.location 直接重定向），或在 MRAID 仍处于 loading 状态时过早调用容器接口"
  - "在首次真实用户点击前自动触发跳店（包括残留了 vungle 渠道的 complete 自动跳店逻辑）或首次交互前自动播放音频"
  - "自行绘制右上角关闭按钮、调用 mraid.useCustomClose(true)，或在创意内部嵌套子 <iframe> 引发下游 Exchange 渲染异常"
evidence:
  grade: "B"
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Liftoff / Vungle Exchange — HTML and MRAID Creatives Submission Guidelines"
      url: "https://support.vungle.com/hc/en-us/articles/8709966237723-HTML-and-MRAID-Creatives-Submission-Guidelines"
    - title: "Liftoff Accelerate — User Acquisition Platform Overview"
      url: "https://liftoff.io/"
    - title: "IAB Tech Lab — Mobile Rich Media Ad Interface Definitions (MRAID)"
      url: "https://iabtechlab.com/standards/mraid/"
---

# Liftoff（Liftoff Accelerate DSP）渠道投放规范与工程实践（`liftoff`）

## 1. 渠道定位与投放版位

> **首要避坑：彻底分清 `liftoff` 与 `vungle` 两条产品线**
> 2021–2022 年 Liftoff 与 Vungle 合并后统一启用 Liftoff 主品牌，买量与设计同学口中的“投 Liftoff”在工程交付上对应两套完全不兼容的技术体系，出包前必须核实目标后台：
> - **`liftoff`（本文档）＝ Liftoff Accelerate（程序化 DSP 买量）**：作为独立需求方平台（DSP）通过 OpenRTB 在全球外部移动广告交易市场（AppLovin ALX、Unity / ironSource LevelPlay、Google AdMob、Chartboost 以及自家的 Vungle Exchange）竞价获客，采用行业通用的 **单文件自包含 HTML + 标准 MRAID 2.0/3.0（`mraid.open`）** 协议。
> - **`vungle`（参见 [vungle.md](./vungle.md)）＝ Liftoff Monetize / Liftoff Direct（原 Vungle 自有 SDK 网络）**：运行在 Vungle 专有 Adaptive Creative（AC）容器内，采用 **`.zip` 压缩包 + `window.parent.postMessage('download' | 'complete', '*')`** 协议。

### 投放版位与后台配套素材（Companion Assets）

- **支持的核心版位**：
  1. **独立全屏试玩（`standalone-playable` / `interstitial-playable`）**：在支持 MRAID 交互富媒体的全屏插屏与激励广告位直接加载单文件 HTML。以 Liftoff 官方公开的《Vungle Exchange OpenRTB 2.5 & MRAID Submission Guidelines》为例，当 Bid Request 同时包含 `video` 与 `banner` 对象且未屏蔽交互属性（`battr` 不含 `13`）时，DSP 可直接返回带 `"crtype": "MRAID 2.0"` 与 `"attr": [13]` 的全屏 MRAID Playable。
  2. **激励视频后互动尾卡与多页广告（`rewarded-video-iec`）**：当 Bid Request 仅包含 `video` 对象（纯 VAST 视频席位），或广告主采用 Liftoff 特色的 **Video + IEC**、**Triple-Page Ads（视频 → 试玩互动页 → 静态强化尾卡）** 组合投放时，HTML 试玩包作为视频播放完毕后的互动尾卡呈现。
- **后台配套素材建议**：
  - 强烈建议买量团队在同一 Campaign 中**同步配备横屏 `16:9`（`1920×1080`）与竖屏 `9:16`（`1080×1920`）视频素材**（`MP4` / `MOV`，源文件上传上限可达 300 MB，实战推荐压制在 30–60 MB、时长 15–60 秒），使该创意既能赢取纯视频 + IEC 席位，又能独立参竞全屏 MRAID Playable 席位。
  - 单文件 HTML 自身不需要配套上传包内缩略图或 `config.json`。

---

## 2. 交付包规格与大小口径

- **交付形态**：**单个自包含 `.html` 文件**（`standalone-html`）。文件名仅使用标准 ASCII 字母、数字、下划线或连字符（避免中文、空格或特殊符号导致 Linux 大小写敏感服务器或 OSS URL 编码解析异常）。
- **大小计算口径**：
  - 按**单个 `.html` 文件的原始字节数**计算，Liftoff 常规硬上限为 **5 MB（5,242,880 bytes）**，工程推荐目标控制在 **≤ 5,000,000 bytes**。
  - **跨聚合子流量池体积提示**：由于 Liftoff Accelerate DSP 会跨多家外部 Exchange 竞价，若某个 Campaign 重点跑量包含严格限制 2 MB 或 4 MB（如部分 ironSource Exchange 席位）的下游版位，买量 AM 会提出更低的包体上限要求；此时可在导出配置中下调图片/音频压缩档位将单 HTML 控制在 **2 MB–4 MB** 内以最大化竞价胜率。
- **资源全量内联与零外部请求**：
  - 所有 JS、CSS、图片（PNG/JPEG/WebP）、音效（MP3/OGG）与字体必须通过 Base64 Data URI 等方式 100% 内联在单 HTML 内。
  - **禁止任何运行时外部 HTTP/HTTPS 请求**（禁止加载外部 CDN 库、Google Fonts 或动态远程资源），且官方 MRAID 指南明确指出**不支持在 MRAID 内播放流式 MRAID Video**（视频动效需内联解码或采用序列帧/Canvas 渲染）。

---

## 3. 方向、视口与附属文件

- **横竖屏响应式双适配（Portrait & Landscape）**：
  - 程序化竞价流量覆盖全球竖屏休闲游戏、横屏中重度游戏及 iPad 平板版位。单文件 HTML 必须基于 `window.resize`（或 `mraid.addEventListener('sizeChange', ...)`）实时适配任意宽高比，确保横竖屏切换无黑边裁切、核心操作区与 CTA 按钮完整居中可见。
- **宿主自动注入 MRAID（无需 `<script src="mraid.js">`）**：
  - 目标流量宿主 WebView 会在运行时直接注入 `window.mraid` 对象。默认无需在 `<head>` 手写 `<script src="mraid.js"></script>`（更严禁把本地假的 `mraid.js` 源码内联进生产包覆盖宿主全局 `window.mraid`！）。
- **禁止嵌套 `<iframe>`**：
  - 官方《HTML and MRAID Creatives Submission Guidelines》明确警告：**MRAID 广告内嵌 `<iframe>` 极易引发底层容器尺寸计算、可见性检测与点击拦截故障**，所有游戏渲染（Canvas / WebGL / DOM）必须直接挂载在当前顶层文档内。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 MRAID 2.0 / 3.0 生命周期与状态机

| 阶段 / 能力 | 标准 MRAID 接入规范 | 注意事项 |
| --- | --- | --- |
| **就绪等待（Ready）** | 启动时检查 `typeof window.mraid !== 'undefined'`：若 `mraid.getState() === 'loading'`，必须注册 `mraid.addEventListener('ready', onSdkReady)` 等待就绪后再调用任何其他 MRAID 方法；若已处于 `'default'` / `'expanded'` 则直接初始化；无 `window.mraid`（桌面浏览器本地预览）则走降级分支。 | 严禁在 `loading` 阶段提前读取尺寸或调用 `mraid.open`。 |
| **可见性与前后台（Viewability）** | 订阅 `mraid.addEventListener('viewableChange', fn)`（MRAID 2.0）以及可选的 `exposureChange`（MRAID 3.0）与 `stateChange`，同时兜底监听 `document.visibilityState`。当不可见（`!isViewable` 或 `state === 'hidden'`）时立即挂起游戏计时与全部音频。 | 许多聚合 SDK 会在上一条广告展示期间提前在后台不可见 WebView 预加载本条 Playable，**必须等 `isViewable() === true` 后再启动倒计时或开场动画**，否则玩家真正看到广告时早已播完！ |
| **宿主音量同步（Audio Volume）** | 若宿主支持 MRAID 3.0 `audioVolumeChange`，监听音量百分比并在音量为 `0` 或 `null` 时强制静音。 | 无论宿主音量多少，**首次玩家交互前一律保持静音**。 |
| **商店跳转（CTA）** | 在用户明确点击事件内调用 **`mraid.open(storeUrl)`**，其中 `storeUrl` 根据运行时 `navigator.userAgent` 动态选取 iOS App Store 或 Google Play 链接；本地无 `mraid` 环境回退 `window.open(storeUrl, '_blank')`。 | 官方明确规定：**严禁使用 `window.location` / `location.href` 跳转**；严禁混入 `vungle` 渠道的 `postMessage('complete', '*')`。 |

> **关于 `mraid.open(storeUrl)` 与 `Liftoff.open()` 的补充辨析**：
> 部分第三方试玩制作工具文档会提到无参的 `Liftoff.open()`。该接口仅存在于 Liftoff 内部托管动态模板系统（由 Liftoff 服务端模板包装层注入全局 `Liftoff` 对象并代填商店地址）中；对于广告主直接提交的标准跨 Exchange 单文件 MRAID HTML，通用且兼容所有下游聚合交易市场的标准写法始终是 **`mraid.open(storeUrl)`**（若客户经理明确指定使用其内部托管模板，可在 CTA 处做 `if (window.Liftoff && typeof window.Liftoff.open === 'function') window.Liftoff.open(); else mraid.open(storeUrl);` 渐进兼容，但主体必须保留 `mraid.open`）。

### 4.2 引擎无关的标准 HTML/JS 最小接入模板

以下原生 HTML/JS 模板展示了符合 Liftoff Accelerate DSP 与下游 MRAID 2.0/3.0 Exchange 规范的完整生命周期、后台预加载等待可见性启动、音量联动与双端商店跳转实现：

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Playable Ad - Liftoff Accelerate (MRAID)</title>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #0f172a;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    #app {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: #f8fafc;
    }
    /* 四角留白给宿主系统关闭按钮与隐私图标，禁止自绘关闭按钮 */
    #cta-button {
      margin-top: 24px;
      padding: 14px 36px;
      font-size: 18px;
      font-weight: 700;
      color: #ffffff;
      background: #10b981;
      border: none;
      border-radius: 999px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div id="app">
    <div id="game-info">Tap to play!</div>
    <button id="cta-button" type="button">Download Now</button>
  </div>

  <script>
    (function () {
      var STORE_URLS = {
        ios: 'https://apps.apple.com/app/id0000000000',
        android: 'https://play.google.com/store/apps/details?id=com.example.game'
      };

      var hasStartedGameplay = false;
      var isAdVisible = false;
      var userInteracted = false;
      var hostVolumeMuted = false;

      function resolveStoreUrl() {
        return /iPad|iPhone|iPod/i.test(navigator.userAgent)
          ? STORE_URLS.ios
          : STORE_URLS.android;
      }

      function syncAudioState() {
        var shouldPlayAudio = userInteracted && isAdVisible && !hostVolumeMuted;
        // 根据 shouldPlayAudio 恢复或挂起 WebAudio / BGM
      }

      function setViewable(viewable) {
        isAdVisible = Boolean(viewable);
        if (isAdVisible && !hasStartedGameplay) {
          hasStartedGameplay = true;
          // 广告真正曝光到屏幕后再启动首帧入场动画与游戏主循环
        }
        syncAudioState();
      }

      function handleResize() {
        var w = window.innerWidth;
        var h = window.innerHeight;
        if (window.mraid && typeof window.mraid.getMaxSize === 'function') {
          var size = window.mraid.getMaxSize();
          if (size && size.width > 0 && size.height > 0) {
            w = size.width;
            h = size.height;
          }
        }
        document.getElementById('app').setAttribute('data-layout', w > h ? 'landscape' : 'portrait');
      }

      function bindMraidEvents(mraid) {
        mraid.addEventListener('viewableChange', function (viewable) {
          setViewable(viewable);
        });
        mraid.addEventListener('stateChange', function (state) {
          if (state === 'hidden') setViewable(false);
        });
        // MRAID 3.0 可选事件兼容
        mraid.addEventListener('exposureChange', function (exposedPercentage) {
          if (typeof exposedPercentage === 'number') {
            setViewable(exposedPercentage > 0);
          }
        });
        mraid.addEventListener('audioVolumeChange', function (volumePercentage) {
          hostVolumeMuted = volumePercentage === null || volumePercentage <= 0;
          syncAudioState();
        });
        mraid.addEventListener('sizeChange', handleResize);

        handleResize();
        setViewable(typeof mraid.isViewable === 'function' ? mraid.isViewable() : true);
      }

      function initRuntime() {
        window.addEventListener('resize', handleResize);
        document.addEventListener('visibilitychange', function () {
          if (document.visibilityState === 'hidden') {
            setViewable(false);
          } else if (!window.mraid) {
            setViewable(true);
          }
        });

        var mraid = window.mraid;
        if (mraid && typeof mraid.getState === 'function') {
          if (mraid.getState() === 'loading') {
            mraid.addEventListener('ready', function () {
              bindMraidEvents(mraid);
            });
          } else {
            bindMraidEvents(mraid);
          }
        } else {
          // 桌面浏览器预览降级
          handleResize();
          setViewable(true);
        }
      }

      function openAppStore(ev) {
        if (ev) ev.stopPropagation();
        userInteracted = true;
        syncAudioState();

        var url = resolveStoreUrl();
        if (window.mraid && typeof window.mraid.open === 'function') {
          window.mraid.open(url);
          return;
        }
        // 本地浏览器无 MRAID 时的安全预览回退（严禁使用 window.location）
        var win = window.open(url, '_blank');
        if (win) win.opener = null;
      }

      document.getElementById('app').addEventListener('pointerdown', function () {
        if (!userInteracted) {
          userInteracted = true;
          syncAudioState();
        }
      });
      document.getElementById('cta-button').addEventListener('pointerdown', openAppStore);

      initRuntime();
    })();
  </script>
</body>
</html>
```

> **Adseed 运行时实践对照**：在 Adseed 中，`liftoff` 渠道绑定标准 `mraid` Adapter（`mraid-entry.ts` + `createMraidIntegration`），打包配置为无外部脚本依赖的 `standalone-html`，自动完成 `loading -> ready` 状态等待、`viewableChange` / `exposureChange` / `audioVolumeChange` 统一订阅以及基于双端 `storeDestination` 的 `mraid.open(url)` 调用。

---

## 5. 创意内容与交互投放准则

- **首交互前强制静音**：在玩家完成首次真实触摸交互前不得发出任何音频；切入后台或 `audioVolumeChange` 归零时必须静音。
- **严禁自定义关闭按钮（`useCustomClose` 无效且违规）**：官方 MRAID 指南明确声明，调用 `mraid.useCustomClose(true)` 或在 `expandProperties` 中设置 `useCustomClose: true` 均会被容器直接忽略，且创意画面严禁自绘任何关闭按钮或自定义隐私图标，四角须预留系统 UI 安全区。
- **严禁无交互自动跳店与首帧诱导强跳**：仅允许在玩家主动点击 CTA 按钮（或明确的尾卡下载按钮）时调用 `mraid.open`，禁止计时结束自动跳店，禁止把首屏第一次引导点击直接映射为跳店。

---

## 6. 数据上报与事件埋点

- **标准 MRAID 无通用内部关卡上报协议**：Liftoff Accelerate DSP 跨越十余家外部 Exchange 竞价，标准 MRAID 2.0/3.0 仅负责可见性、尺寸与 `mraid.open` 宿主控制，不存在跨 Exchange 通用的创意内关卡百分比上报 JS API。
- **严禁私自外发统计请求**：不得在单文件 HTML 内植入向外部统计域名发送 `fetch` / `Image` Beacon 的跨渠道追踪代码，以免触发下游 Exchange 安全网关拦截。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检规则（Validator Rules）

| 检查项 | 级别 | 判定标准 |
| --- | --- | --- |
| **单文件形态与体积** | Error | 必须为单个 `.html` 文件（非 `.zip`），字节数 `≤ 5,242,880`（5 MB）；若大于 `4,194,304`（4 MB）可给出子流量池兼容性 Warning |
| **MRAID 跳转明文特征** | Error | 源码中必须包含明文 `mraid` 与 `mraid.open` 调用 |
| **跨渠道串包与禁用 API** | Error | 严禁出现 `postMessage('complete'`（防止误传 `vungle` 自动跳店逻辑）、严禁出现 `window.location.href` / `location.assign`、严禁出现 `<iframe` 与 `useCustomClose(true)`、严禁出现外部 HTTP/HTTPS 静态资源引用 |

### 7.2 真实工程踩坑总结（Adseed & Playcools 实战）

1. **与买量团队的一句话前置确认机制**：实战中超过一半的 Liftoff 拒审或无法上传都源于“研发按 Vungle 导了 `.zip`，买量却在投 Liftoff Accelerate DSP（或反之）”。产品导出界面与交付清单应清晰标注：`liftoff` = **Liftoff Accelerate DSP（单文件 HTML / MRAID）**，`vungle` = **Liftoff Monetize / Vungle（ZIP / postMessage）**。
2. **严禁混淆 `mraid.open` 关键字**：与 Playcools 在 2026-03 渠道检测修复中总结的规律一致，DSP 上传扫描器通过正则检查 `mraid.open` 是否存在。构建压缩只允许做空白移除或保留外部属性名的 AST 压缩，严禁开启字符串 Base64 字典混淆。
3. **后台预加载导致倒计时偷跑**：在聚合竞价瀑布流中，宿主往往提前 10–30 秒在不可见 WebView 加载 HTML。若未等待 `mraid.isViewable() === true` 就直接播放开场动效或倒计时，玩家真正看到广告时画面已经停留在静止尾卡，严重折损互动率（IVR）。

### 7.3 提审前自检 Checklist

- [ ] 已与买量同学确认投放后台为 **Liftoff Accelerate DSP**（接收单文件 `.html` + MRAID），而非 Vungle 直投后台
- [ ] 单文件 `.html` 体积 `≤ 5 MB`（若需覆盖 4 MB 限制子 Exchange 已按目标档位压包），文件名仅含 ASCII 安全字符
- [ ] 所有图片、音视频、字体、CSS/JS 均已 Base64 内联，零外部网络请求，页面内无嵌套 `<iframe>`
- [ ] 正确处理 `mraid.getState() === 'loading'` 等待 `ready`，并等待 `viewableChange` 为 `true` 后才正式推进试玩
- [ ] CTA 点击调用明文 `mraid.open(storeUrl)`（含 iOS / Android 双端地址判断），未使用 `window.location`，未残留 `postMessage('complete', '*')`
- [ ] 首次交互前完全静音，未自绘关闭按钮，横竖屏旋转及平板比例下 UI 无裁切错位

---

## 8. 待确认边界与官方参考资料

- **待与 AM / 投放后台确认项**：
  1. Liftoff Accelerate DSP 的广告主上传门户文档需登录客户账号查阅（因此本渠道证据等级定为 `B`，其中 Vungle Exchange MRAID 规范有公开第一方文档佐证）；交付前可向 AM 确认当期 Campaign 锁定的下游 Exchange 是否有低于 5 MB（如 2 MB / 4 MB）的子版位体积门槛；
  2. 若由 Liftoff Creative 团队代为挂靠其内部动态多页模板（如 Triple-Page Ads），确认是否要求将商店链接留空并改调 `Liftoff.open()`，还是沿用标准自包含 `mraid.open(storeUrl)`；
  3. 当前 Campaign 是否启用 Video + IEC 模式，从而需由设计团队同步交付 16:9 与 9:16 配套视频。
- **官方参考资料**：
  - [Liftoff / Vungle Exchange — HTML and MRAID Creatives Submission Guidelines](https://support.vungle.com/hc/en-us/articles/8709966237723-HTML-and-MRAID-Creatives-Submission-Guidelines)
  - [Liftoff Accelerate Official Site](https://liftoff.io/)
  - [IAB Tech Lab — MRAID Standard](https://iabtechlab.com/standards/mraid/)
