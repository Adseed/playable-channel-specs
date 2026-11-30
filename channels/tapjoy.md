---
channelId: tapjoy
displayName: Tapjoy
vendor: "Unity (Tapjoy / Offerwall & Rewarded Video)"
status: active
protocolFamily: mraid
campaignContext:
  placementTypes: ["offerwall-playable", "rewarded-video-iec", "interstitial-playable"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "Tapjoy 以积分墙（Offerwall）与全屏激励视频流量为核心：若作为激励视频互动结束卡（Rewarded Video IEC）投放，需在后台配套上传 15~30 秒高清 MP4 视频（9:16 竖版与 16:9 横版，建议 720p/1080p）；若配合积分墙 CPI / CPE（多阶梯深度事件）活动投放，还需配置应用图标、清晰的宿主侧任务达成规则说明（如“升至 10 级领奖”）及 AppsFlyer / Adjust 回传映射。"
  testingTools:
    - name: "Tapjoy Dashboard Test Devices & Offerwall Preview"
      url: "https://dev.tapjoy.com/"
      usage: "在 Tapjoy / Unity Grow 控制台添加测试设备 IDFA / GAID 白名单，通过集成 Tapjoy SDK 的宿主测试包从积分墙或激励广告位拉起真实 MRAID 容器验证点击归因与奖励链路。"
    - name: "Unity Ads Testing App"
      url: "https://docs.unity.com/grow/en-us/ads/creatives/playable-ads"
      usage: "Tapjoy 现属 Unity Grow 商业化体系，出包阶段可先用 Unity 测试工具在真机 WebView 中核验 MRAID 可见性握手、静音控制与 mraid.open 跳店表现。"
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
  notes: "单文件 HTML 必须 <= 5,242,880 bytes 且零外部网络请求；必须使用 mraid.open(storeUrl) 触发商店跳转以便宿主记录点击与积分墙归因会话；审核侧需结合人工/OCR 检查画面文案严禁出现私自承诺宿主虚拟货币奖励的话术。"
reviewRedLines:
  - "创意画面或结算弹窗私自承诺积分墙奖励（如“试玩 30 秒立领 500 钻石”、“下载即得宿主金币”），违反 Tapjoy 激励合规红线"
  - "单文件 HTML 超过 5 MB（5,242,880 bytes）或包含任何未内联的外部静态资源与动态网络请求"
  - "未使用 mraid.open(storeUrl) 触发跳转（如误用 window.location），导致宿主无法拦截点击建立归因会话，或存在无用户交互的自动跳店"
  - "首次用户真实交互前自动播放音频、在容器隐藏后未关闭声音，或自行绘制伪造的系统关闭按钮"
evidence:
  grade: B
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Tapjoy Developer Center (Unity Grow)"
      url: "https://dev.tapjoy.com/"
    - title: "Unity Grow — Offerwall & Tapjoy Documentation"
      url: "https://docs.unity.com/en-us/grow/"
    - title: "IAB Tech Lab — MRAID 2.0 Standard"
      url: "https://iabtechlab.com/standards/mraid/"
---

# Tapjoy（Unity Grow）渠道投放规范与工程实践（`tapjoy`）

## 1. 渠道定位与投放版位

**Tapjoy**（现已深度整合进 **Unity Grow** 增长与变现产品矩阵）是全球移动游戏领域最具代表性的**积分墙（Offerwall）**及激励视频广告平台。与普通被动打断式插屏流量不同，Tapjoy 生态中的玩家往往抱有明确的“参与互动/探索新游以获取宿主游戏虚拟货币”的高主动性心智。

其应用内富媒体与互动试玩单元运行在符合 **IAB MRAID 2.0** 规范的宿主 WebView 容器中，客户端默认向页面提供 `window.mraid` 桥接对象。

### 核心投放版位与后台配套素材
1. **积分墙周边互动试玩（`offerwall-playable`）**：
   - 与积分墙 CPI（安装奖励）或 **CPE / Multi-Reward（多阶段深度事件奖励，如“完成新手教程”、“达到城堡 10 级”）** 活动配合展示。
   - **后台配套需求**：需在 Tapjoy 后台配置高清应用图标、符合平台条款的英文/本地化任务达成说明（由 Tapjoy 原生积分墙列表统一渲染），并在 MMP（AppsFlyer / Adjust / Singular）中准确打通回传事件。
2. **全屏激励视频 + 互动结束卡 / 独立全屏试玩（`rewarded-video-iec` / `interstitial-playable`）**：
   - 在宿主应用的激励视频点位（如“看广告领双倍体力”）播放 15~30 秒高清视频（MP4/MOV，9:16 竖屏与 16:9 横屏，720p/1080p）后切入 MRAID 试玩页，或直接展示全屏 MRAID 试玩插屏。

---

## 2. 交付包规格与大小口径

- **交付形态**：**单个自包含 `.html` 文件**（`standalone-html`）。
- **大小计算口径（`single-html-bytes`）**：
  - 按单个 `.html` 文件原始字节数计算，上限为 **5 MB（`5,242,880 bytes`）**，生产导出建议控制在 **≤ 5,000,000 bytes**（若面向弱网地区积分墙入口，压至 **2~3 MB** 可显著减少玩家中途退出的流失率）。
- **完全自包含与离线可用**：
  - 所有 JS、CSS、图片、音效与短视频资源均须内联在单个 HTML 内，禁止运行时发起任何外部 HTTP/HTTPS 请求，避免在积分墙 WebView 预缓存机制下因外链超时导致白屏。

---

## 3. 方向、视口与附属文件

- **全视口自适应与紧凑小屏兼容**：
  - 同时支持竖屏（Portrait）与横屏（Landscape）动态响应 `window.resize`。
  - **紧凑视口热区要求**：部分宿主游戏拉起积分墙附属 WebView 时，顶部可能带有宿主原生导航条或状态提示栏，实际可用高度比全屏略矮（甚至兼容 `320×480` 级别紧凑逻辑视口）。核心可交互元素与底部 CTA 按钮应具备充足对比度，点击热区不小于 **`44×44 CSS px`**，字号清晰易读。
- **无外部附属文件**：无需 `config.json`，无需外置缩略图文件，默认不声明 `<script src="mraid.js"></script>`。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 MRAID 2.0 接入与点击归因关键点
1. **标准 MRAID 生命周期**：
   - 启动时检查 `window.mraid`；当 `mraid.getState() === 'loading'` 时注册 `ready` 事件等待容器桥接初始化完毕。
   - 同时订阅 `viewableChange`、`exposureChange`、`stateChange` 与 `audioVolumeChange`（兼容 Unity 系较新容器的 MRAID 3.0 能力扩展）。仅在容器可见且非 `'hidden'` 状态时推进玩法与解锁音频。
2. **为什么必须严格使用 `mraid.open(storeUrl)`？**
   - 在 Tapjoy 激励与积分墙场景中，**宿主 SDK 必须拦截 `mraid.open` 调用才能记录有效广告点击并与后续 MMP 安装/CPE 事件建立归因关联**。如果使用 `window.location.href` 或裸 `<a>` 标签跳转，不仅可能被 WebView 阻断，还会导致玩家安装后拿不到积分墙奖励，进而引发严重客诉！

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
  <title>Tapjoy Playable Ad</title>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #0f172a;
      touch-action: none;
    }
    #stage {
      position: relative;
      width: 100%;
      height: 100%;
    }
    /* 确保在小屏/含顶栏紧凑 WebView 中仍拥有 >= 44px 的清晰点击热区 */
    #cta-button {
      position: absolute;
      left: 50%;
      bottom: max(20px, env(safe-area-inset-bottom, 20px));
      transform: translateX(-50%);
      min-height: 48px;
      padding: 0 32px;
      font: 700 16px/48px system-ui, -apple-system, sans-serif;
      color: #ffffff;
      background: #2563eb;
      border: 0;
      border-radius: 24px;
      white-space: nowrap;
    }
  </style>
</head>
<body>
  <div id="stage">
    <!-- 注意：画面文案仅展示所推广游戏自身玩法，严禁出现“试玩领宿主钻石/金币”等积分墙奖励承诺！ -->
    <button id="cta-button" type="button">INSTALL &amp; PLAY</button>
  </div>

  <script>
    (function () {
      var STORE_DESTINATION = {
        iosUrl: 'https://apps.apple.com/app/id0000000000',
        androidUrl: 'https://play.google.com/store/apps/details?id=com.example.game'
      };

      function resolveTargetUrl() {
        return /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent || '')
          ? STORE_DESTINATION.iosUrl
          : STORE_DESTINATION.androidUrl;
      }

      var hasInteracted = false;
      var isViewable = false;
      var hostVolume = 1;

      function syncAppState() {
        if (isViewable) {
          // 恢复游戏主循环（重置帧间隔基准）
        } else {
          // 挂起游戏主循环与全部音频
        }
        var gain = (isViewable && hasInteracted) ? hostVolume : 0;
        void gain;
      }

      window.addEventListener('pointerdown', function () {
        hasInteracted = true;
        syncAppState();
      }, { once: true, passive: true });

      var m = (window.mraid && typeof window.mraid.getState === 'function') ? window.mraid : null;
      if (m) {
        var bindEvents = function () {
          var updateView = function (v) {
            isViewable = Boolean(v) && m.getState() !== 'hidden';
            syncAppState();
          };
          m.addEventListener('viewableChange', function (v) { updateView(v === true); });
          m.addEventListener('exposureChange', function (pct) {
            updateView(typeof pct === 'number' && pct > 0);
          });
          m.addEventListener('stateChange', function () { updateView(m.isViewable()); });
          m.addEventListener('audioVolumeChange', function (vol) {
            hostVolume = typeof vol === 'number' ? Math.max(0, Math.min(1, vol / 100)) : 1;
            syncAppState();
          });
          updateView(m.isViewable());
        };

        var readyDone = false;
        var onReady = function () {
          if (readyDone) return;
          readyDone = true;
          try { m.removeEventListener('ready', onReady); } catch (_) {}
          bindEvents();
        };

        if (m.getState() === 'loading') {
          m.addEventListener('ready', onReady);
          if (m.getState() !== 'loading') onReady();
        } else {
          onReady();
        }
      } else {
        isViewable = document.visibilityState !== 'hidden';
        document.addEventListener('visibilitychange', function () {
          isViewable = document.visibilityState !== 'hidden';
          syncAppState();
        });
        syncAppState();
      }

      document.getElementById('cta-button').addEventListener('click', function () {
        var url = resolveTargetUrl();
        if (m && typeof m.open === 'function') {
          m.open(url);
        } else {
          var w = window.open(url, '_blank', 'noopener,noreferrer');
          if (w) w.opener = null;
        }
      });
    })();
  </script>
</body>
</html>
```

---

## 5. 创意内容与交互投放准则

### 5.1 头号合规红线：严禁创意自行承诺积分墙 / 宿主奖励
这是投放 Tapjoy 最独特、也最容易被普通买量设计师踩中的审核红线：
- **为什么绝对不能写奖励承诺？**
  - 同一支 Playable 创意会被投放到成百上千个不同的宿主手游中（有的宿主奖励“宝石”，有的奖励“金币”或“体力”；且积分墙活动的真实发奖条件可能是“安装并升到 15 级”，而不仅仅是“试玩这支广告 30 秒”）。
  - 如果试玩 HTML 画面里自行绘制了*“试玩通关即可领取 100 钻石！”*、*“点击下载立即获得免费奖励！”*或伪造宿主右上角的“已获得奖励（Reward Granted）”气泡，会直接误导玩家并违反 Tapjoy / Apple App Store / Google Play 的激励广告透明性政策，**100% 触发审核拒登甚至封停广告活动**。
- **正确做法**：试玩创意内的所有美术与文案只能围绕**被推广游戏本身的核心玩法与游戏内反馈**（例如游戏自身内的过关得分），所有宿主发奖状态提示与倒计时完全交由 Tapjoy 原生容器层渲染。

### 5.2 通用交互与音频底线
- **首次真实触摸前强制静音**，后台或关闭状态下严禁残留背景音乐。
- **严禁自绘关闭/跳过按钮**，顶部左右角落留足 `≥ 56×56 CSS px` 净空区避让宿主原生控件。
- **禁止无交互自动跳店**：只能由玩家主动点击 CTA 按钮调用 `mraid.open(storeUrl)`。

---

## 6. 数据上报与事件埋点

- 创意内部遵循纯净 MRAID 2.0 标准，无自定义关卡事件上报 JS API。
- 积分墙核心的深度转化漏斗（Install → Tutorial Complete → Reach Level X → Purchase）均通过客户端集成的 **MMP SDK（AppsFlyer / Adjust 等）服务端 Postback** 回传至 Tapjoy 结算与出价引擎，与试玩 HTML 本身解耦。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检器（Channel Validator）实现规则
- **包体与自包含**：校验单文件 `.html` `<= 5,242,880 bytes`，外部 `http://` / `https://` 资源数为 `0`。
- **API 特征**：必含明文字面量 `mraid` 与 `mraid.open`；拦截 `mraid.useCustomClose(true)`、`window.location.href` 及内联 mock `mraid.js`。
- **文案合规辅助提示**：若预检系统具备文案词条扫描能力，可对包含 `"reward granted"`、`"claim your gems"`、`"earn free coins for playing this ad"` 等疑似承诺宿主激励的话术发出人工复核预警。

### 7.2 工程实践与踩坑总结
1. **与 Unity 生态同源的高稳定性**：
   - Tapjoy 并入 Unity Grow 后，其现代 SDK 版本的 WebView 容器表现与 Unity Ads 高度收敛，共享 Adseed 经过大规模验证的通用 `mraid` Adapter（同时监听 `viewableChange` 与 `exposureChange`）即可零兼容故障运行。
2. **`storeDestination` 中归因监测链接的保护**：
   - 在部分 Tapjoy 广告活动中，广告主会在导出链接栏填入带 Tapjoy 渠道标识的 MMP 追踪链接（而非裸商店 URL）。打包管线必须原样保留 URL 中的大小写与全部 Query 参数，不得做任何截断或重写。

### 7.3 提审前自检 Checklist
- [ ] **已逐帧排查画面文案与结算页：没有任何暗示或承诺“试玩/下载即可领取宿主游戏奖励/货币”的字样或假弹窗。**
- [ ] 单文件 `.html` ≤ 5 MB，离线模式零外部请求。
- [ ] 点击下载按钮严格调用 `mraid.open(storeUrl)`，未使用 `window.location` 强跳。
- [ ] 首次交互前静音，切后台或关闭容器时音频立即停止。
- [ ] 在小屏逻辑视口（如 `320×480` / `375×667`）及横竖屏切换下，CTA 按钮点击热区 ≥ 44px 且文字清晰无遮挡。

---

## 8. 待确认边界与官方参考资料

- **待与 AM / 投放后台确认项**（证据等级 `B`）：
  - Tapjoy 公开文档站（`dev.tapjoy.com` / Unity Grow Docs）主要面向流量主（Publisher）SDK 集成与后台 CPE 活动配置，广告主侧各子版位 Playable 的细化参数常由客户经理（AM）按季度 Spec Sheet 同步；若特定积分墙直投子版位对包体提出低于 5 MB（如 ≤ 2 MB）的要求，以当期 AM 活动单为准。
- **官方参考资料**：
  - [Tapjoy Developer Center](https://dev.tapjoy.com/)
  - [Unity Grow Documentation Portal](https://docs.unity.com/en-us/grow/)
  - [IAB Tech Lab — MRAID 2.0 Standard](https://iabtechlab.com/standards/mraid/)
