---
channelId: adcolony
displayName: AdColony
vendor: "Digital Turbine (DT Exchange / legacy AdColony; brand & SDK assets acquired by Affle in 2026)"
status: legacy-compat
protocolFamily: mraid
campaignContext:
  placementTypes: ["interstitial-playable", "rewarded-video-iec", "standalone-playable"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "原 AdColony Exchange 已于 2024-01-11 正式并入 Digital Turbine 的 DT Exchange（旧 AdColony 账户仅保留财务对账至 2024-03-31）；2026-06-15 Affle 宣布从 DT 收购 AdColony 旧 SDK/商标/域名资产，目前 adcolony.com 未公开独立 Playable 技术规范。因此本规范以承接原 AdColony 程序化流量的 DT Exchange 一手官方文档为准。投放 Interstitial Playable 与 Rewarded Playable 时无需前置视频，且交互结束卡须内建于创意自身、不依赖 SDK 控制；作为 VAST 激励/插屏视频后的 Playable End Card（CompanionAd，video.ext.mraidendcard=1）投放时需配合前置 VAST 视频（官方推荐视频 ≤ 3 MB、≤ 30s、码率 ≤ 5000 kbps / 建议 ≤ 2000 kbps）；若未提供或加载失败，DT SDK 会自动展示尾帧模糊默认结束卡，不强制要求额外静态兜底图。"
  testingTools:
    - name: "DT Exchange DSP Test App & Creative Tester Documentation"
      url: "https://docs.digitalturbine.com/dt-ads-demand/dsp-test-app"
      usage: "Digital Turbine 官方 DSP 测试工具文档。需使用 DSP 凭据登录 DT Demand Web Tool（https://forest.digitalturbine.com/demand），在 Creative Tester 粘贴 HTML/MRAID 或 VAST adm 代码及 OpenRTB 参数生成二维码，再通过 iOS / Android 版 Demand Test App 真机扫码验证渲染、MRAID 动作、关闭按钮延迟、点击/曝光追踪与 WebView 边距；正式接入 OpenRTB 后可用 Ad Lifecycle 进行端到端实盘验证。"
    - name: "DT Demand Web Tool Portal (DSP Login Required)"
      url: "https://forest.digitalturbine.com/demand"
      usage: "DT Exchange 官方需求方自测 Web 入口（HTTP 200，需 DSP 账号登录），提供 iOS / Android Demand Test App 下载链接与 Creative Tester 上传界面。"
    - name: "IAB Tech Lab — MRAID Ad Tester for Android (Official Repo)"
      url: "https://github.com/InteractiveAdvertisingBureau/mraidadtester-android-mobileapp"
      usage: "IAB Tech Lab 官方开源 Android MRAID 测试容器，可在未获取 DT DSP 登录凭据前用于本地验证标准 MRAID 2.0 的 <script src=\"mraid.js\"></script> 注入与基础事件回调。"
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
  officialMaxBytes: null
  recommendedTargetBytes: 2097152
  sizeAccountingBasis: unverified
  maxFileCount: null
  maxInlineScriptBytes: null
  allowedZipExtensions: null
  externalNetworkAllowed: true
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
    visibility: "mraid viewableChange / stateChange (MRAID 2.0)"
    audioVolume: null
    viewport: "window resize + mraid sizeChange"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: true
  tutorialHandPolicy: unknown
validatorRules:
  requiredCodePatterns:
    - "<script[^>]+src=[\"']mraid\\.js[\"']"
    - "\\bmraid\\b"
    - "\\bmraid\\.open\\s*\\("
  forbiddenCodePatterns:
    - "\\btop\\.location\\b"
  notes: "上述 requiredCodePatterns 适用于 MRAID 2.0 Playable 交付档位（DT Exchange 官方亦允许非 MRAID 的纯 HTML 试玩，但 MRAID 2.0 模式须遵循 DT 引用的 IAB MRAID 2.0 规范）。DT Exchange 官方仅公布 2 MB（2,097,152 bytes）为 Playables 与 Playable End Cards 的推荐体积，未公开硬性上限字节数：预检器超过 2 MB 应报 Warning，不应对 5 MB 设无一手依据的 DT 硬阻断 Error（实际硬上限以买方 DSP 后台或 AM 合同为准）。严禁将 mraid.useCustomClose(true) 判为 Error——DT Exchange 官方明确在 Playables、Rewarded Playables 与全部 MRAID 2.0 流量上支持 useCustomClose()，并配有 15s / 30s Fail-Safe 兜底关闭。"
reviewRedLines:
  - "未经用户主动触发的自动跳转或自动下载：DT Exchange《Prohibited Creative Attributes and Content》明确禁止 Redirects without user initiation 与 Auto-downloads / drive-by downloads without user initiation；MRAID 创意仅应在用户点击 CTA 后调用 mraid.open(storeUrl)"
  - "违反 MRAID 2.0 协议或错误依赖 MRAID 3.0：MRAID 2.0 试玩遗漏 <script src=\"mraid.js\"></script>、在 mraid.getState() === 'loading' 阶段提前调用 API、或在 HTML 内覆盖伪造 window.mraid；此外 DT Exchange 官方文档明确说明 Rewarded Playables 当前不支持 MRAID 3.0，不可将 audioVolumeChange / exposureChange 作为唯一控制依赖"
  - "关闭机制误用：若调用 mraid.useCustomClose(true) 却未在规定时间内呈现真实可用并调用 mraid.close() 的关闭按钮，会触发 DT SDK 的 15 秒（插屏 Playable / MRAID End Card）或 30 秒（Rewarded Playable）Fail-Safe 兜底关闭；另须注意 DT 官方明确警告在 Rewarded Video（视频本体）上不得使用 useCustomClose() 或自绘倒计时"
  - "违禁创意属性与严重超重：包含 DT 禁止的创意属性（自动展开 battr=3、弹窗 battr=8、极端闪烁动画 battr=10、恶意软件/欺骗性内容等），或 Playable / Playable End Card 体积大幅超过官方推荐的 2 MB 阈值影响移动端首帧加载"
evidence:
  grade: B
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Digital Turbine Docs — DT Exchange Playables"
      url: "https://docs.digitalturbine.com/dt-ads-demand/ad-creative-types/playables"
    - title: "Digital Turbine Docs — DT Exchange Rewarded Playables"
      url: "https://docs.digitalturbine.com/dt-ads-demand/ad-creative-types/rewarded-playables"
    - title: "Digital Turbine Docs — DT Exchange MRAID 2.0"
      url: "https://docs.digitalturbine.com/dt-ads-demand/ad-formats/mraid-2.0"
    - title: "Digital Turbine Docs — DT Exchange VAST and End Cards"
      url: "https://docs.digitalturbine.com/dt-ads-demand/ad-formats/vast-and-end-cards"
    - title: "Digital Turbine Docs — Handling Click Events in iOS"
      url: "https://docs.digitalturbine.com/dt-ads-demand/click-options/handling-click-events-in-ios"
    - title: "Digital Turbine Docs — Prohibited Creative Attributes and Content"
      url: "https://docs.digitalturbine.com/dt-ads-demand/best-practices/prohibited-creative-attributes-and-content"
    - title: "Digital Turbine Docs — DT Exchange DSP Test App"
      url: "https://docs.digitalturbine.com/dt-ads-demand/dsp-test-app"
    - title: "Digital Turbine Docs — DT Exchange OpenRTB 2.5 Specs"
      url: "https://docs.digitalturbine.com/dt-ads-demand/dt-exchange-openrtb-2.5-specs"
    - title: "Digital Turbine Docs — Ad Types and Specification"
      url: "https://docs.digitalturbine.com/dt-exchange/additional-resources/ad-types-and-specification"
    - title: "Digital Turbine Blog — DT Exchange x AdColony Merge is Now Complete (2024-01-11)"
      url: "https://www.digitalturbine.com/blog/dt-exchange-x-adcolony-merge-is-now-complete"
    - title: "IAB Tech Lab — MRAID 2.0 Final Specification (PDF, linked by DT Exchange)"
      url: "https://www.iab.com/wp-content/uploads/2015/08/IAB_MRAID_v2_FINAL.pdf"
---

# AdColony（历史兼容 / Digital Turbine DT Exchange）渠道投放规范与工程实践（`adcolony`）

## 1. 渠道定位与投放版位

### 1.1 平台并购、退市与品牌归属演进现状
- **2021 年被 Digital Turbine 收购，2024 年并入 DT Exchange 退市**：Digital Turbine 于 2024 年 1 月 11 日正式发布公告，宣布 **AdColony Exchange 并入 DT Exchange** 的整合全部完成，旧 AdColony 发行商与需求方账户仅保留至 **2024 年 3 月 31 日** 用于财务对账；原有 `AdColony/AdColony-iOS-SDK` GitHub 仓库已标为 **Deprecated** 并引导转向 Digital Turbine，Google Ad Manager / AdMob 等主流聚合平台也已弃用 AdColony 聚合适配器。
- **2026 年 Affle 收购 AdColony 商标与旧 SDK 资产**：2026 年 6 月 15 日，Affle 发布公告宣布与 Digital Turbine 达成协议，收购 AdColony 的旧 iOS/Android SDK、技术平台、`adcolony.com` 域名与商标资产。截至本次核验（2026-12-09），`https://adcolony.com/` 仅上线了“AdColony, powered by Affle”市场介绍页（面向发行商对接 Jampp / RevX / YouAppi 等 Affle DSP），原 `docs.adcolony.com` / `developer.adcolony.com` / `support.adcolony.com` 均不可访问，**Affle 尚未公开任何新版 AdColony Playable / MRAID 开发者文档**。
- **本渠道规范的定位（`status: legacy-compat`）**：由于历史上大量买量工作流、第三方代理商与下游 DSP 仍以 `adcolony` 标识对接原 AdColony 整合后的 **Digital Turbine DT Exchange** MRAID 2.0 程序化流量池，本文件以 **DT Exchange 官方一手 Demand 技术文档**作为唯一可验证的技术真相，同时诚实标明所有仅存在于下游 DSP 后台或待 Affle 后续公布的边界项（证据等级 **`B`**）。

### 1.2 DT Exchange 官方支持的试玩版位与 OpenRTB 信号
DT Exchange 属于 **OpenRTB 2.5** 程序化交易平台（数据中心位于 AWS US-East 弗吉尼亚，竞价响应超时 `350ms`），广告主通常通过对接 DT Exchange 的 DSP 采买以下三类试玩版位：

1. **插屏试玩（Playables / `interstitial-playable`）**：
   - 全屏插屏交互广告，支持横屏或竖屏；采用 **MRAID 2.0** 或纯 **HTML** 协议。
   - Bid Request 识别：`imp.instl = 1`，`banner.battr` **不含 `13`**（允许交互式/内嵌游戏），`banner.api` 包含 `5`（MRAID 2.0）。
   - Bid Response 声明：`bid.ext.crtype = "Playable"`，`seatbid.bid.attr` 包含 `13`。
   - 结束卡要求：Playable 之后可接结束卡，但官方明确规定**结束卡必须做在创意内部自身完成，不依赖 SDK 控制**（*"The end card should be part of the ad itself and not require any SDK control."*）。
2. **激励试玩（Rewarded Playables / `standalone-playable`）**：
   - 全屏激励版位，用户主动选择观看/试玩换取应用内奖励；最长展示/发奖时长 **30 秒**，DT SDK **不显示倒计时器**。
   - 官方文档明确指出：**VAST 与 MRAID 3.0 当前不支持**用于 Rewarded Playables（仅支持 MRAID 2.0 或 HTML）。
   - Bid Request 识别：在插屏试玩条件基础上增加 `banner.ext.rewarded = 1`；Bid Response 同样要求 `bid.ext.crtype = "Playable"` 且 `seatbid.bid.attr` 包含 `13`（缺少这两项 DT 不会按 Rewarded Playable 投放）。
   - 激励结算与返场行为：用户关闭广告时 DT SDK 发送完成事件，由发行商发放奖励；若用户中途跳去商店落地页后返回 App，用户会回到该 Rewarded Playable 继续剩余时长。
3. **视频后试玩结束卡（Playable End Cards / `rewarded-video-iec`）**：
   - 作为 VAST 2.0 / 3.0 / 4.x 插屏或激励视频的 `CompanionAd` 在视频播完或跳过后展示。
   - Bid Request 识别：`video.companiontype` 包含 `2`（HTML）或 `3`（iframe），且 `video.ext.mraidendcard = 1` 表示支持 MRAID End Card。
   - 前置 VAST 视频建议规格：DT 推荐视频体积 **< 3 MB**、时长 **30 秒**（激励视频严禁超过 30 秒）、最高码率 **5000 kbps**（优先 **≤ 2000 kbps**）、格式 MP4 / 3GPP / WebM。
   - 兜底行为：若未提供 Companion End Card 或加载失败，DT SDK 会自动暂停/模糊视频尾帧并叠加绿色 `"Install Now"` CTA 默认结束卡；此外 DT 还提供 OpenRTB 级的 **Dual End Card** / **DSP Dual End Card** 能力。

---

## 2. 交付包规格与大小口径

### 2.1 DT Exchange 官方传输形态 vs 创意工程交付形态
- **DT Exchange 平台层传输形态（一手事实）**：DT Exchange 是面向 DSP 的 OpenRTB 2.5 交易所，并不提供广告主直接上传 ZIP/HTML 文件的自助投放后台；创意内容由 DSP 通过 Bid Response 的 **`adm` 字段**以 HTML / MRAID 2.0 字符串（或 VAST XML 中的 CompanionAd HTML）返回给 DT Exchange。
- **创意交付物形态（工程约定）**：在广告主/制作方将成品交付给合作 DSP（或由 Adseed 导出供 DSP 导入/包裹进 `adm`）时，通用交付形态为**单个自包含 `.html` 文件**（`standalone-html`）。由于 DT Exchange 官方未发布文件上传 UI 规范，具体是上传单文件 HTML、ZIP 还是直接粘贴 MRAID Tag，以及是否存在文件名 ASCII 字符集限制，均**取决于实际采买所用的合作 DSP（需向对应 DSP / AM 确认）**。

### 2.2 体积阈值与计算口径
- **官方推荐体积：`≤ 2 MB`（`2,097,152 bytes`）**（一手已验证）：
  - DT Exchange《Playables》明确规定：*“For optimal performance, the recommended file size for Playables is **2 MB**.”*
  - DT Exchange《VAST and End Cards》同样规定：*“For Playable End Cards, we recommend a maximum file size of **2MB**.”*
- **官方硬上限：`officialMaxBytes: null`（未公开）**：
  - Digital Turbine 公开文档中**没有公布硬性字节天花板**（旧版资料流传的“5 MB 硬上限”并非 DT Exchange 官方条款，而是部分下游 DSP 自身的上传限制）。
- **大小计算口径：`sizeAccountingBasis: unverified`**：
  - DT Exchange 官方仅写了“2 MB”，未明确说明该口径是指原始未压缩 `adm` HTML 文本字节数、开启 HTTP `Accept-Encoding: gzip` 后的传输字节数，还是包含外部子资源在内的总下载体积。
  - 在单文件 `.html` 工程交付时，建议保守以**未压缩单文件 `.html` 字节数 ≤ 2 MB** 为目标档位（扣除引擎代码与 Base64 约 33% 膨胀后，原始图片/音频预算约 1.25~1.35 MB），以同时满足 DT 性能建议与各类下游 DSP 限制。

### 2.3 外部网络请求说明
- **DT Exchange 平台层未发布“禁止外部 HTTPS 请求”条款**：在 DT Exchange 官方 OpenRTB 样例（`sample-bid-requests`）与 MRAID/HTML 文档中，DSP 返回的 `adm` 可加载外部 HTTPS 托管脚本、资源与监测像素（因此机器字段诚实标注 `externalNetworkAllowed: true`）。
- **单文件 HTML 工程建议**：向外部 DSP 交付单文件试玩包时，仍强烈建议将全部业务逻辑、CSS、图片与音效内联为自包含单 HTML，避免因未授权 CDN 跨域/弱网超时拉低首帧渲染率；同时避免任何明文 `http://` 资源（防止 iOS ATS 拦截）。

---

## 3. 方向、视口与附属文件

- **MRAID 2.0 宿主脚本声明（`<script src="mraid.js"></script>`）**：
  - DT Exchange《MRAID 2.0》明确声明：*“DT SDK supports MRAID 2.0 according to the IAB MRAID 2.0 specification.”* 且《Playables》与《Rewarded Playables》直接链接至 IAB 官方 `IAB_MRAID_v2_FINAL.pdf`。
  - 按 IAB MRAID 2.0 规范，使用 MRAID 2.0 协议的创意应在 `<head>` 中声明相对路径 `<script src="mraid.js"></script>`，由客户端 WebView 容器拦截并注入原生 `window.mraid` 桥接对象；**严禁在 HTML 内联或打包实体/模拟 `mraid.js` 覆盖宿主**。
  - 补充说明：DT Exchange 亦声明*“Playables do not need to be MRAID”*（支持纯 HTML 试玩），但在本仓库 `protocolFamily: mraid` 交付模式下默认按 MRAID 2.0 产出。
- **方向与尺寸适配**：
  - Playables 与 Rewarded Playables 均支持 **竖屏（Portrait）** 与 **横屏（Landscape）** 全屏展示，无 `config.json` 或附属缩略图要求。
  - 对于普通 MRAID 2.0 插屏，DT 文档建议可返回 `320x480` 或 `480x320` 标记并由 DT 居中缩放；对于现代响应式全屏 Playable，应使用 `width: 100%; height: 100%` 铺满视口，并同时监听 `window.resize` 与 MRAID 2.0 的 `sizeChange` 动态重排 UI。
  - 对于 VAST **Playable End Card**，官方规定最小尺寸 `300x250`，且 HTML / iFrame 结束卡尺寸**不得超过** Bid Request 中传入的宽高。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 MRAID 2.0 协议契约（基于 DT Exchange 一手文档 + IAB MRAID 2.0）
DT Exchange OpenRTB 2.5 `API Frameworks Table` 列出的 API 框架为 `3`（MRAID-1）、`4`（ORMMA）、`5`（MRAID-2）、`7`（OMID-1），**不包含 MRAID 3.0（`6`）**，且《Rewarded Playables》明确指出 **MRAID 3.0 当前不受支持**。因此接入必须以标准 **MRAID 2.0** 为唯一基线：

1. **就绪握手（`loading` → `ready`）**：检测 `window.mraid` 存在后，若 `mraid.getState() === 'loading'`，必须注册 `mraid.addEventListener('ready', onReady)` 并在注册后再次复核状态，避免同步竞态；在 `ready` 之前不得调用其他 MRAID 接口。
2. **可见性与尺寸监听（纯 MRAID 2.0）**：
   - 使用 `mraid.isViewable()`、`viewableChange` 与 `stateChange` 控制渲染循环启停与音频静音（`state === 'hidden'` 或 `viewable === false` 时立即暂停动画与声音）。
   - 使用 `sizeChange` 与 `window.resize` 响应横竖屏及容器尺寸变化。
   - **不要依赖 MRAID 3.0 专属事件**：DT Exchange 未承诺支持 `audioVolumeChange` 或 `exposureChange`，因此 `hostEvents.audioVolume` 为 `null`，创意应在 UI 内提供静音切换按钮并遵守首触前静音策略。
3. **商店跳转与点击追踪（CTA）**：
   - DT Exchange《MRAID 2.0》明确规定：**点击追踪 URL 是在触发 `mraid.open` 事件时由 SDK 上报的**（*"The click tracking URL is fired (triggers the JS click event) upon `mraid.open` event."*），由创意作者控制何时在用户交互后调用 `mraid.open(storeUrl)`。
   - DT Exchange《Handling Click Events in iOS》同时确认了三种展示类创意的点击上报路径：MRAID 创意调用 `mraid.open()`；非 MRAID 纯 JS 创意可调用 `window.open()` / 更新 `window.location`；纯 HTML 创意可使用 `<a href="...">`。若 Bid Response 携带有效 `skadn.itunesitem`（及可选 Custom Product Page `ppid`），DT SDK 会在 iOS 侧拉起原生 `SKStoreProductViewController` 并后台追踪重定向链。

### 4.2 引擎无关：标准 MRAID 2.0 原生 HTML / JS 最小接入代码

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"
  />
  <title>Playable Ad — DT Exchange (AdColony Legacy Compat)</title>
  <!-- 按 IAB MRAID 2.0 规范声明，由 DT Exchange SDK WebView 容器拦截注入 window.mraid -->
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
    /* 默认由 DT SDK 在右上角渲染原生关闭按钮，顶部预留安全区避免 UI 遮挡 */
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
          // 启动或恢复玩法主循环（重置上一帧 delta 时间戳）
        } else {
          // 暂停玩法主循环并静音全部音频
        }
        var allowAudio = adVisible && userInteracted;
        void allowAudio; // 同步至音频管理器（MRAID 2.0 无 audioVolumeChange）
      }

      function onViewportResize() {
        // 根据 window.innerWidth / window.innerHeight 重排横竖屏布局
      }

      window.addEventListener('resize', onViewportResize);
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
        m.addEventListener('stateChange', function () { syncViewable(m.isViewable()); });
        m.addEventListener('sizeChange', onViewportResize);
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
        // 本地浏览器直接预览时，无宿主容器对象也不阻塞后续脚本，平滑回退至 Page Visibility
        adVisible = document.visibilityState !== 'hidden';
        document.addEventListener('visibilitychange', function () {
          adVisible = document.visibilityState !== 'hidden';
          applyLifecycle();
        });
        applyLifecycle();
      }

      document.getElementById('cta-button').addEventListener('click', function () {
        var url = getTargetStoreUrl();
        if (window.mraid && typeof window.mraid.open === 'function') {
          window.mraid.open(url);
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

### 5.1 关闭按钮机制、`useCustomClose()` 与 Fail-Safe 兜底（重要勘误）
Digital Turbine 官方文档对不同版位的关闭按钮机制有非常清晰且**明确支持 `mraid.useCustomClose()`** 的规定，按版位区分如下：

| 投放版位 | DT SDK 默认关闭机制 | 是否允许 `mraid.useCustomClose()` | DT SDK Fail-Safe 强制兜底 |
| --- | --- | --- | --- |
| **Interstitial Playables（插屏试玩）** | **2 秒**后显示原生 Close（iOS）或启用 Back 键（Android） | **允许**（文档建议：若使用 MRAID，可通过 `useCustomClose` 在 5 秒内/5 秒后展示自定义关闭按钮） | 检测到 `useCustomClose` 但未显示时，**15 秒**后强制弹出 Fail-Safe 关闭 |
| **Rewarded Playables（激励试玩）** | **30 秒**后显示原生 Close（iOS）或启用 Back 键（Android），无倒计时器 | **允许**（DSP 可用 `useCustomClose` 在 <30 秒时展示自定义关闭按钮） | 检测到 `useCustomClose` 但未显示时，**30 秒**后强制弹出 Fail-Safe 关闭 |
| **MRAID 2.0 通用插屏** | 右上角默认 **5 秒**（Display Interstitials 文档为 2 秒）后出现关闭按钮 | **允许**（`mraid-2.0` 文档明确：“DT supports `useCustomClose()` per MRAID 2.0 spec on all MRAID 2.0 inventory”） | iOS 右上角 **15 秒** / Android 返回键 **3 秒**（`display-interstitials` 文档） |
| **VAST Video MRAID End Card（视频试玩结束卡）** | 视频结束后右上角出现 `x` 按钮（文档不同处记为 3 秒或 7 秒，无倒计时） | **允许**（DSP 提供 MRAID End Card 时可用 `useCustomClose`） | **15 秒**后叠加 Fail-Safe `x` 按钮 |
| **Rewarded Videos（激励视频本体）** | 右上角显示倒计时，视频结束/最长 30 秒后显示关闭 | **明确警告禁止使用**（文档提示在 Rewarded Video 上自定义倒计时或调用 `useCustomClose()` 会引发异常） | 由 SDK 强制接管 |

- **工程建议**：
  - 若业务不需要自定义关闭时机，**不调用 `mraid.useCustomClose(true)`** 并将画面顶部两侧至少 `56×56 CSS px` 留作原生关闭按钮净空区，是最稳妥、跨下游 DSP 兼容性最高的做法；
  - 若买方 DSP 要求控制关闭按钮出现时机，DT Exchange 允许调用 `mraid.useCustomClose(true)`，但创意**必须**在约定时间内渲染真实可见、可点击并调用 `mraid.close()` 的关闭控件，切勿只隐藏原生按钮却不提供退出入口（否则会触发 15s / 30s Fail-Safe 并影响流量质量评分）。

### 5.2 禁止的创意属性、跳转合规与音频策略
- **严禁未经用户触发的自动跳转 / 自动下载**：DT Exchange《Prohibited Creative Attributes and Content》与《Demand Content Guidelines》明确禁止：
  - `Expandable (Automatic)`（OpenRTB `battr = 3`）
  - `Pop (Over, Under, or Upon Exit)`（`battr = 8`）
  - `Provocative or Suggestive Imagery`（`battr = 9`）
  - `Shaky, Flashing, Flickering, Extreme Animation, Smileys`（`battr = 10`）
  - **Auto-downloads / drive-by downloads without user initiation**
  - **Redirects without user initiation**
  - **Malware**
  - *注意区分*：DT Exchange 提供名为 **Auto Store**（`bid.ext.autostore = 1`）的 iOS 端 OpenRTB 功能，由 DT SDK 在合法流量上通过 `SKStoreProductViewController` 自动拉起商店浮层；这属于 DSP 竞价响应层开关，**绝不意味着允许试玩 HTML 里的 JS 脚本自行自动重定向**。
- **音频策略**：DT Exchange《Playables》页面本身未单列试玩静音条款，但 OpenRTB 2.5 发行商可通过 `battr: [1]` 屏蔽“自动播放音频广告”，且 DT Exchange Android/iOS SDK 均允许发行商按会话强制静音（`setMuteVideo(true)` / `muteAudio = YES`）。因此工程侧应保持**首次用户交互前默认静音**，并在画面角落提供音频开关按钮（对应 OpenRTB `attr: 15`），以最大化兼容所有发行商席位。
- **引导手势（Tutorial Hand）**：DT Exchange 公开文档未对教学手指/引导动画做出明确限制或豁免，故标记为 `unknown`，具体创意过审尺度视投放所用的合作 DSP 审核政策而定。

---

## 6. 数据上报与事件埋点

- **创意层无 DT 专属埋点 SDK**：DT Exchange 遵循标准 IAB MRAID 2.0，**未向 WebView 暴露关卡进度、试玩完成或重玩上报全局函数**。
- **平台层统计口径（一手已验证）**：
  - 展示类曝光（Impression）：DT Exchange 在广告至少有 **1 像素** 对用户可见时计一次曝光（`dt-exchange-demand`）。
  - MRAID 点击（Click）：在创意调用 `mraid.open(...)` 时由 DT SDK 触发点击追踪 URL。
  - Rewarded Playable 完成率：在用户关闭广告时由 DT SDK 发送完成事件，并在 DT Dynamic Reports 中计入 **Rewarded Completions** 与 **Completion Rate**。
- **Adseed 运行时对接**：`adcolony` 渠道直接复用标准 `mraid` Adapter，引擎内部的 `ready` / `started` / `complete` / `retry` 信号仅用于本地/诊断记录，不额外向 DT 上报自定义 JS 埋点。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检器（Channel Validator）规则边界
1. **MRAID 2.0 基础检查（Error 级，适用于 MRAID 模式）**：
   - 检查 `<head>` 是否声明 `<script src="mraid.js"></script>`（不应附带 `type="module"` 或 `async`，且不得在 HTML 内联定义/覆盖 `window.mraid`）。
   - 检查代码包含 `mraid` 与 `mraid.open` 调用入口。
   - 禁止 `top.location` 等破坏宿主框架的顶层跳转写法。
2. **单阈值 2 MB 体积告警（Warning 级，无硬阻断假规则）**：
   - `bytes <= 2,097,152`（2 MB）：**Pass**，符合 Digital Turbine 官方推荐最佳性能体积。
   - `bytes > 2,097,152`（> 2 MB）：**Warning**，提示“超出 Digital Turbine 官方推荐的 2 MB Playable / Playable End Card 体积，可能影响慢网加载表现或被下游 DSP 过滤；请核对目标 DSP 后台的硬性体积上限”。
   - 不再把 5 MB 伪装为 DT Exchange 官方硬上限 Error，也不再把 `mraid.useCustomClose(true)` 误判为 Error（若检测到 `useCustomClose(true)`，仅可提示 Info/Warning 提醒开发者确认创意内已实现可点击的 `mraid.close()` 按钮，避免触发 15s / 30s Fail-Safe）。
3. **明文 `http://` 提醒（Warning 级，非暴力字符串 Error）**：
   - 扫描外链资源中的明文 `http://`（需排除 SVG XML 命名空间 `http://www.w3.org/2000/svg` 等非网络请求字面量），避免 iOS ATS 拦截。

### 7.2 官方真机测试工具链
1. **DT Exchange DSP Test App & Creative Tester（首选官方工具，需 DSP 凭据）**：
   - 文档：`https://docs.digitalturbine.com/dt-ads-demand/dsp-test-app`
   - 入口：`https://forest.digitalturbine.com/demand`（登录墙）
   - 流程：在 Web Tool 的 **App Links** 下载 iOS / Android 版 **Demand Test App** → 在 **CREATIVE TESTER → + CREATE** 粘贴 HTML/MRAID `adm` 代码并添加 OpenRTB 扩展参数 → 保存生成二维码 → 用手机端 Demand Test App 扫码加载 Interstitial 或 Rewarded 广告，实测渲染、MRAID 动作、关闭按钮延迟、点击/曝光回调与 WebView 边距（Android 端支持通过 Chrome DevTools 远程调试）。
2. **IAB Tech Lab 官方 Android MRAID Ad Tester（无 DSP 账号时的开源替代）**：
   - 仓库：`https://github.com/InteractiveAdvertisingBureau/mraidadtester-android-mobileapp`
   - 可在未持有 DT Demand 账号时，先行在 Android 真机验证标准 MRAID 2.0 `mraid.js` 注入与事件回调。

### 7.3 工程实践与常见踩坑
1. **本地双击打开 `.html` 时控制台报 `mraid.js` 404 属正常现象**：本地目录没有实体 `mraid.js` 文件，浏览器加载失败后会继续执行后续内联脚本并平滑进入 `window.mraid == null` 的浏览器预览降级逻辑；切勿为了消除本地 404 而把 mock `mraid.js` 塞进交付包。
2. **切勿把 MRAID 3.0 当成 DT Exchange 的可用基线**：尽管 OpenRTB 表的 `bid.ext.crtype` 注释中出现过 `MRAID 3.0` 字样，但《Rewarded Playables》明确写明 **MRAID 3.0 当前不支持**，且 OpenRTB `API Frameworks Table` 仅列出 `5`（MRAID-2）。生产代码务必确保仅靠 MRAID 2.0（`ready` / `viewableChange` / `stateChange` / `sizeChange` / `open`）即可完整闭环。
3. **Playable 内部自带 End Card**：与部分由 SDK 拼接结束卡的渠道不同，DT Exchange 明确要求独立 Playable / Rewarded Playable 之后的结束卡必须做在试玩创意内部，不能假设 SDK 会在外部代为渲染结束卡。

---

## 8. 待确认边界与官方参考资料

### 8.1 未公开 / 需向合作 DSP 或 AM 确认的边界项
- **硬性最大体积与计费/统计字节口径**：DT Exchange 公开文档仅推荐 **2 MB**，未公布硬性上限字节数及具体计算口径（原始 `adm` 文本 vs gzip 传输字节 vs 含外链总大小）；硬上限由实际投放所使用的买方 DSP 后台或 AM 合同决定。
- **买方 DSP 上传形态与文件名规则**：DT Exchange 本身只接收 OpenRTB 2.5 `adm` 标记，不公开广告主文件上传规范；实际交付是否接受单文件 `.html`、是否要求 ZIP 打包、以及文件名是否限制纯 ASCII 字符，须向所接入的 DSP / AM 确认。
- **DT Demand Test App 登录权限**：官方 Creative Tester（`https://forest.digitalturbine.com/demand`）仅对已签约的 DT Exchange Demand Partner（DSP）开放登录，广告主直客通常需通过合作 DSP 协助生成测试二维码。
- **Affle 接手 AdColony 后的独立规范动向**：2026 年 6 月 Affle 宣布收购 AdColony 旧 SDK 与商标资产后，`adcolony.com` 尚未发布独立 Playable / MRAID 开发者文档；若未来需要直投“AdColony, powered by Affle”独立 SDK 流量而非 DT Exchange，须向 Affle / 对应 DSP（Jampp、RevX、YouAppi）AM 索取最新一手创意文档。

### 8.2 一手官方参考资料（均已直接抓取核验 HTTP 200）
- [Digital Turbine Docs — DT Exchange Playables](https://docs.digitalturbine.com/dt-ads-demand/ad-creative-types/playables)
- [Digital Turbine Docs — DT Exchange Rewarded Playables](https://docs.digitalturbine.com/dt-ads-demand/ad-creative-types/rewarded-playables)
- [Digital Turbine Docs — DT Exchange MRAID 2.0](https://docs.digitalturbine.com/dt-ads-demand/ad-formats/mraid-2.0)
- [Digital Turbine Docs — DT Exchange VAST and End Cards](https://docs.digitalturbine.com/dt-ads-demand/ad-formats/vast-and-end-cards)
- [Digital Turbine Docs — Handling Click Events in iOS](https://docs.digitalturbine.com/dt-ads-demand/click-options/handling-click-events-in-ios)
- [Digital Turbine Docs — Prohibited Creative Attributes and Content](https://docs.digitalturbine.com/dt-ads-demand/best-practices/prohibited-creative-attributes-and-content)
- [Digital Turbine Docs — DT Exchange DSP Test App](https://docs.digitalturbine.com/dt-ads-demand/dsp-test-app)
- [Digital Turbine Docs — DT Exchange OpenRTB 2.5 Specs](https://docs.digitalturbine.com/dt-ads-demand/dt-exchange-openrtb-2.5-specs)
- [Digital Turbine Docs — Ad Types and Specification](https://docs.digitalturbine.com/dt-exchange/additional-resources/ad-types-and-specification)
- [Digital Turbine Blog — DT Exchange x AdColony Merge is Now Complete (2024-01-11)](https://www.digitalturbine.com/blog/dt-exchange-x-adcolony-merge-is-now-complete)
- [IAB Tech Lab — MRAID 2.0 Final Specification (PDF)](https://www.iab.com/wp-content/uploads/2015/08/IAB_MRAID_v2_FINAL.pdf)

### 8.3 生命周期变更佐证参考
- [GitHub — AdColony/AdColony-iOS-SDK（README 已标明 Deprecated 并指向 Digital Turbine）](https://github.com/AdColony/AdColony-iOS-SDK)
- [PR Newswire — Affle Announces Strategic Acquisition of AdColony Technology Assets and Trademark from DT (2026-06-15)](https://www.prnewswire.com/news-releases/affle-announces-strategic-acquisition-of-adcolony-technology-assets-and-trademark-from-dt-302800408.html)
