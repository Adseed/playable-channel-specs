---
channelId: "smadex"
displayName: "Smadex"
vendor: "Smadex, S.L.U. (Entravision)"
status: "active"
protocolFamily: "smadex-tracking"
campaignContext:
  placementTypes: ["standalone-playable", "rewarded-video-iec", "interstitial-playable"]
  companionAssets:
    leadInVideoRequired: "depends-on-placement"
    thumbnailSidecarRequired: false
    notes: "Smadex 官方公开资料（Creative Studio Guide 与 Creatives Guide PDF）证实其支持独立试玩（Standalone Playable）、插屏试玩（Interstitial Playable，可跳过）以及激励试玩/视频前后互动尾卡（Rewarded Playable / Playable Endcard，不可跳过）；官方明确说明具体创意尺寸、视频时长与互动尾卡技术规格需按目标 Exchange 渲染能力在 Campaign 阶段定制。公开站点未发布配套视频（分辨率、码率、封装）或包内缩略图/附属文件的技术规格，上线前须向 Smadex AM 确认。"
  testingTools:
    - name: "Smadex Hub / Account Manager Creative Preview (Login-Gated)"
      url: null
      usage: "Smadex 未提供公开免登录的在线试玩校验器；创意上传预览、宿主追踪包装注入与真机点击归因验收需通过登录受限的 Smadex Hub（hub.smadex.com）或专属客户经理（AM）配合目标 Exchange 环境完成。"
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
    - id: "smx-tracking-single-html"
      default: true
      experimental: false
      description: "【未获第一手公开文档证实，待向 AM 确认】行业遗留约定为单文件自包含 HTML，CTA 无参调用宿主注入的 window.smxTracking.redirect()；Smadex 是否同时支持 ZIP、入口文件名与 ASCII 命名要求、以及是否需要 <script src=\"mraid.js\"> 均无公开技术规格，须以 AM 或登录后的内部文档为准。"
packageLimits:
  officialMaxBytes: null
  recommendedTargetBytes: 5000000
  sizeAccountingBasis: "unverified"
  maxFileCount: null
  maxInlineScriptBytes: null
  allowedZipExtensions: null
  externalNetworkAllowed: false
  allowedExternalUrls: []
runtimeContract:
  adseedAdapterId: "smadex"
  sdkDependencyMode: "host-provided"
  remoteSdkUrl: null
  expectedGlobals: ["smxTracking"]
  ctaMethod: "smxTracking.redirect() (unverified legacy convention; confirm with AM)"
  storeUrlSource: "platform-backend"
  lifecycleSignals:
    ready: null
    started: null
    complete: null
    retry: null
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "unverified (standard document visibilitychange; confirm MRAID viewableChange or private Smadex hooks with AM)"
    audioVolume: null
    viewport: "unverified (standard window resize; confirm MRAID sizeChange with AM)"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: "unknown"
  customCloseButtonAllowed: false
  tutorialHandPolicy: "unknown"
validatorRules:
  requiredCodePatterns: []
  forbiddenCodePatterns: []
  notes: "Smadex 未公开发布免登录的 HTML5/Playable 技术规格或公开远端 SDK，因此不设基于未验证假设的 Error 级静态代码正则规则（不强制检查 mraid.js、smxTracking.redirect、mraid.open 或 window.location.href）。若项目按 AM 确认采用 window.smxTracking.redirect() 协议，请避免套用通用 MRAID 校验器强制要求源码出现 mraid.open，以免误报。"
reviewRedLines:
  - "[待向 AM 确认] 未取得当期 Campaign 对应的 Smadex 内部技术规格书（封装形态单 HTML/ZIP、入口文件名、ASCII 文件名规则及目标 Exchange 体积上限）即直接提审，可能因不同 Exchange 的渲染限制差异被拒"
  - "[待向 AM 确认] 未在 Smadex Hub 预览链路或 AM 真机环境中验证点击跳转与归因实现（例如确认是否使用宿主注入的 window.smxTracking.redirect()、点击宏或 MRAID 桥接，以及是否需要 <script src=\"mraid.js\">）"
  - "[待向 AM 确认] 在退出/关闭按钮邻近区域放置易误触热区，或未经用户真实交互即自动跳店/播放音频（Smadex 官方博客明确提及过滤退出按钮旁误触并反对以立即跳店为导向；具体硬性拒审红线以 AM 规格为准）"
evidence:
  grade: "C"
  lastVerified: "2026-12-09"
  officialDocs: []
---

# Smadex 渠道投放规范与工程实践（`smadex`）

> **证据等级说明（Grade `C` — 无公开免登录的第一手技术规格文档）**：经核查，Smadex 官方知识库 `docs.smadex.com` 公开可见页面仅包含 15 篇 MMP（AppsFlyer、Adjust、Singular、Kochava、Branch、Adbrix）归因集成指南，其非公开内部文档受 `hub.smadex.com` SSO 登录墙保护；`support.smadex.com` 重定向至外部表单；`smadex.com`、`website.smadex.com` 与 `cms.smadex.com` 上的公开 PDF/博客仅涵盖业务定位、版位与投放策略，**未发布任何公开的 HTML5 / Playable 打包规格、字节上限、`<head>` 标签要求或 JavaScript SDK（如 `smxTracking`）接口规范**。下文严格区分**第一手公开资料已核实的业务事实**与**未获官方公开文档证实的行业遗留约定（待向 AM 确认）**。

## 1. 渠道定位与投放版位

### 1.1 第一手公开资料已核实的定位与版位

- **厂商与状态**：**Smadex**（法律实体 `SMADEX, S.L.U.`，隶属 **Entravision**）是活跃运营的移动优先程序化需求方平台（DSP），覆盖 Mobile UA、App Retargeting 与 Performance CTV，并设有内部创意团队 **Smadex Creative Studio**。
- **已核实的试玩投放版位**（见 Smadex 2024 *Creatives Guide* PDF、2025 *Creative Studio Guide* 与 2026 *Rethinking Playable Ads* 公开文章）：
  1. **独立试玩（`standalone-playable`）**：作为独立全屏互动广告单元投放，Smadex 2026 年官方博客指出其在互动率与数据洁净度上通常优于视频尾卡。
  2. **插屏试玩（`interstitial-playable`）**：可跳过的全屏插屏位置，支持静态、视频与试玩形式。
  3. **激励试玩与视频互动尾卡（`rewarded-video-iec`）**：不可跳过的激励版位，试玩既可独立投放，也可作为视频广告播放后（或播放前）的 Playable Endcard。
- **底层渲染与跨 Exchange 定制机制**：Smadex 官方博客与 Creative Studio 指南证实其在移动应用内富媒体与视频库存中使用 **MRAID** 标准，并明确说明不同下游 Ad Exchange 具有各自独特的渲染能力与限制，具体创意技术规格需在 Campaign 的 Briefing / Strategy 阶段结合所投 Exchange 单独确定。

### 1.2 后台配套素材（Companion Assets）— 待向 AM 确认

- 若仅投放独立试玩版位，通常无需配套前贴视频；若投放激励视频 + 互动尾卡（Playable Endcard），需由买量团队/AM 配套前贴视频素材。
- **待向 AM 确认**：前贴视频的精确分辨率、横竖屏比例、时长与码率规格，以及是否需要额外的包外缩略图、图标或 JSON 描述文件（公开资料未说明）。

---

## 2. 交付包规格与大小口径

**本节所有具体打包参数均未见于 Smadex 公开技术文档，属于行业遗留约定或跨 Exchange 保守工程建议，提审前必须向 Smadex AM 核实。**

| 维度 | 官方公开规格状态 | 未验证遗留约定 / 保守工程建议 |
| --- | --- | --- |
| **交付形态（单 HTML vs ZIP）** | **未公开**（待向 AM 确认） | 行业多渠道工具常见按**单个自包含 `.html`** 交付；但是否同时接受或要求 `.zip`（含根目录 `index.html`）须以当期 AM 规格为准 |
| **入口文件名与 ASCII 规则** | **未公开**（待向 AM 确认） | 建议保守采用纯 ASCII 小写字母、数字、下划线或连字符命名（如 `game_playable_smadex.html`；若 AM 要求 ZIP 则确认是否为根目录 `index.html`），避免中文、空格与特殊字符 |
| **包体大小上限** | **未公开**（`officialMaxBytes: null`） | Smadex 官方明确指出规格受下游 Exchange 渲染限制约束；保守工程目标可暂按 **≤ 5,000,000 bytes（约 5 MB）** 控制，若覆盖更严苛的程序化子 Exchange 建议进一步压至 **≤ 2–4 MB** |
| **体积计算口径** | **未公开**（`sizeAccountingBasis: "unverified"`） | 须向 AM 确认按单 HTML 原始字节、ZIP 压缩包体积、解压后总体积还是网络加载总字节计费/校验 |
| **文件数 / 内联脚本 / ZIP 扩展名白名单** | **未公开**（`null`） | 若按单 HTML 交付则自然为单文件；若 AM 要求 ZIP，须确认文件数上限与允许扩展名白名单 |
| **外部网络请求** | **未公开**（待向 AM 确认） | 出于跨 Exchange 移动 WebView 稳定性，保守建议全部图片、音频、字体、样式与脚本内联，不发起外部 CDN/网络请求；如业务需外链请先经 AM 书面确认 |

---

## 3. 方向、视口与附属文件

- **横竖屏自适应（保守工程实践，具体方向要求待向 AM 确认）**：
  - Smadex 公开资料未发布试玩广告的方向锁定或 `<meta>` 声明规范。由于程序化 RTB 库存同时覆盖竖屏与横屏版位，保守建议创意基于 `window.resize` 响应视口变化，兼容 `portrait` 与 `landscape` 两种方向；若某次 Campaign 限定单一方向，以 AM 要求为准。
- **`<head>` 宿主脚本与 `<meta>` 标签（待向 AM 确认）**：
  - **无公开 `<meta>` 要求**：Smadex 未公开要求 `ad.size`、`ad.orientation` 等特定 `<meta>` 标签。
  - **`<script src="mraid.js"></script>` 存在行业分歧，未获官方公开证实**：部分历史实践与宿主集成会在 `<head>` 中声明相对路径 `<script src="mraid.js"></script>`（且不内联假 `mraid.js` 源码），而部分开源多渠道构建工具（如 `@smoud/playable-scripts`）针对 `smadex` 目标默认并不注入 `mraid.js`（可能由 Smadex 广告服务器下发包装层自行处理）。**切勿在未确认前将 `<script src="mraid.js">` 当作已证实的官方硬性规则**，新账户上线前应直接向 AM 核实创意源码中应保留、省略还是禁止 `<script src="mraid.js"></script>`。
- **附属文件**：Smadex 公开资料未提及 `config.json` 或包内缩略图要求；若特定 Campaign 存在附属文件规范，须由 AM 提供。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 协议核查结论（未获官方公开文档证实）

- **商店跳转（`window.smxTracking.redirect()` — 行业遗留约定，待向 AM 确认）**：
  - Smadex 公开站点、公开 `docs.smadex.com` 知识库与公开 GitHub 组织中**均未发布**任何关于 `window.smxTracking`、`smxTracking.redirect()`、`smxTracking.event` 或 `window.SMX_CLICK_URL` 的技术文档，也无公开可抓取的远端试玩 SDK JS 文件。
  - 业内多个开源多渠道试玩 SDK（如 `@smoud/playable-sdk`）与历史对接实践中，将 Smadex 的商店跳转协议约定为：由 Smadex 广告服务器在投放包装层动态注入全局对象 `window.smxTracking`，创意在用户点击 CTA 时调用无参方法 **`window.smxTracking.redirect()`**，由平台后端/包装层完成点击归因追踪并跳转目标商店（不需创意传入硬编码商店链接）。
  - **必须向 AM 核实的关键问题**：
    1. 当前账户/Campaign 投放的试玩广告是否确实由 Smadex 包装层注入 `window.smxTracking.redirect()`；
    2. 是否存在改用标准 `mraid.open(clickMacro)`、点击宏变量（如历史传闻的 `SMX_CLICK_URL` / `clickTag`）或其他私有桥接接口的席位；
    3. 创意 HTML 内是否必须或禁止包含 `<script src="mraid.js"></script>`。
- **生命周期与宿主事件（待向 AM 确认）**：
  - Smadex **未公开**任何专有全局生命周期回调规范（尤其没有任何一手证据表明 Smadex 会调用 `window.gameStart()` 或 `window.gameClose()`，切勿将其他渠道的全局函数名误当作 Smadex 官方合同）。
  - 保守工程做法：监听标准浏览器 `document.visibilitychange` 与 `window.resize` 事件；若运行时存在 `window.mraid`，可做防御性判空监听 `ready`、`viewableChange` 与 `sizeChange` 事件，在页面不可见时暂停渲染与音频。

### 4.2 引擎无关的最小参考骨架（基于未验证遗留约定，上线前须经 AM 确认）

> **声明**：以下 HTML/JS 片段**不是** Smadex 官方发布的代码模板，仅作为按“单文件 HTML + `window.smxTracking.redirect()` 遗留约定”进行本地联调与向 AM 确认的参考骨架。请务必在取得 AM 提供的当期技术规格书后再定稿。

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Playable Ad - Smadex (Draft Template Pending AM Confirmation)</title>
  <!-- 待向 AM 确认：是否需要在创意头部声明相对路径 <script src="mraid.js"></script>（若需声明，切勿内联本地假 mraid.js 源码） -->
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
    /* 顶部边角留出安全边距，避免与宿主退出/关闭按钮重叠并触发误触过滤 */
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
      // 仅用于本地离线预览的回退地址；线上环境应由 Smadex 宿主追踪机制接管跳转
      var LOCAL_PREVIEW_FALLBACK_IOS = 'https://apps.apple.com/app/id0000000000';
      var LOCAL_PREVIEW_FALLBACK_ANDROID = 'https://play.google.com/store/apps/details?id=com.example.game';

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

      // 1. 标准页面可见性与防御性 MRAID viewableChange 监听（具体宿主事件须向 AM 确认）
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') pauseAd();
        else resumeAd();
      });

      function bindOptionalMraidEvents() {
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
      bindOptionalMraidEvents();

      // 2. 横竖屏视口响应式布局
      function handleResize() {
        var mode = window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
        stageEl.setAttribute('data-orientation', mode);
      }
      window.addEventListener('resize', handleResize);
      handleResize();

      // 3. 首次真实用户交互后解锁音频（保守实践）
      stageEl.addEventListener('pointerdown', function () {
        if (!audioUnlocked) {
          audioUnlocked = true;
          if (!isPaused) setAudioMuted(false);
        }
      });

      // 4. CTA 点击：优先检测行业约定的 window.smxTracking.redirect()（需向 AM 确认当前账户协议）
      ctaBtn.addEventListener('pointerdown', function (ev) {
        ev.stopPropagation();
        audioUnlocked = true;

        if (window.smxTracking && typeof window.smxTracking.redirect === 'function') {
          window.smxTracking.redirect();
          return;
        }

        // 仅本地离线预览降级；切勿在线上绕过 Smadex 归因链路直跳硬编码商店链接
        var fallbackUrl = /iPad|iPhone|iPod/i.test(navigator.userAgent)
          ? LOCAL_PREVIEW_FALLBACK_IOS
          : LOCAL_PREVIEW_FALLBACK_ANDROID;
        var opened = window.open(fallbackUrl, '_blank');
        if (opened) opened.opener = null;
      });
    })();
  </script>
</body>
</html>
```

---

## 5. 创意内容与交互投放准则

- **已从第一手 Smadex 公开文章核实的创意优化导向**：
  - **过滤关闭按钮旁误触与无意义单点**：Smadex 2026 年 5 月官方试玩文章（*Rethinking Playable Ads*）明确指出，在试玩效果优化中会剔除无后续交互的单次点击以及紧邻退出按钮（exit button）的误触点击；创意 UI 应在屏幕四角保留安全边距，勿将可点击热区贴近宿主关闭按钮。
  - **避免以“立即跳店”为导向**：同一篇文章明确不建议为拉低表层 CPI 而设计立即跳转应用商店的体验，而提倡以留存成本（CPRU，D1/D3 留存）为优化目标，让高意向用户在有意义的互动后再跳转。
- **尚未获第一手公开合规文档证实、须向 AM 确认的项**：
  - **自动跳转政策（`autoRedirectPolicy: "unknown"`）**：Smadex 未公开发布试玩广告是否明文禁止自动跳转的审核红线（其 Creative Studio 指南中甚至介绍了若干在完成互动或倒计时后自动跳店的动态尾卡模板；同时多数下游移动 Exchange 严禁试玩广告无交互自动跳转）。建议在无明确豁免前一律仅在用户主动点击 CTA 时跳转，并与 AM 确认目标 Exchange 规则。
  - **首次交互前静音与自绘关闭按钮**：Smadex 未公开试玩音频与关闭按钮（如 `mraid.useCustomClose`）技术条文；按跨 Exchange 保守实践，建议默认静音至首次真实触摸、且不自绘伪造关闭按钮。
  - **引导手势（Tutorial Hand）、视频编码与 `<iframe>` 限制**：均无公开官方条款（`tutorialHandPolicy: "unknown"`），如涉及内嵌视频或特殊组件须向 AM 确认。

---

## 6. 数据上报与事件埋点

- **无公开可验证的 JS 埋点 API 规格**：经核查，Smadex 公开站点与 `docs.smadex.com` 未发布任何创意内 JavaScript 事件上报接口（既未公开 `smxTracking.redirect()`，也**未公开证实 `smxTracking.event(...)` 或其他自定义关卡上报方法**）。
- **存在私有/内部埋点能力的可能性（待向 AM 确认）**：Smadex 2026 年 5 月官方博客提及 *"tracking in-ad events with a deep-funnel logic"*（按深度漏斗追踪广告内事件以评估有效互动），但未公开该能力是通过 Smadex Creative Studio 内部埋点、私有 JS API（如潜在的 `smxTracking.event`）还是服务端包装层自动采集实现。
- **工程建议**：在未获得 Smadex AM 书面接口文档前，**切勿盲目调用未证实的 `smxTracking.event(...)` 方法**，也不要向外部第三方域名发送自定义埋点请求；如需向 Smadex 回传试玩进度/关卡完成事件，请直接向 AM 索取对应账户的事件上报规格。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检定位（无 Error 级硬性正则）

由于 Smadex 未公开免登录的试玩广告技术规格文档，本规范在 `validatorRules` 中将 `requiredCodePatterns` 与 `forbiddenCodePatterns` 均设为 `[]`，**不把未获第一手证实的约定升级为 Error 级静态拒检**：

| 检查维度 | 建议级别 | 说明 |
| --- | --- | --- |
| **包体体积与外链检查** | Warning / Info | 在取得 AM 指定的当期 Exchange 上限前，可按保守阈值（≤ 5 MB，严苛库存 ≤ 2–4 MB）及“无外部网络请求”给出提示 |
| **`smxTracking` / `mraid.js` 源码特征** | Info（待 AM 确认） | 若团队按 AM 规格采用 `window.smxTracking.redirect()`，请确保构建/压缩未把属性名混淆成不可读字符串，且**不要**套用通用 MRAID 规则强制要求源码出现 `mraid.open` |
| **是否需要 `<script src="mraid.js">`** | 人工确认项 | 行业工具与历史实现存在分歧，须在提交前与 AM 核对当期包装层行为 |

### 7.2 测试与验收流程

- **无公开在线校验器**：Smadex 未提供免登录的公共 Playable Validator URL。创意预览、点击宏注入及归因链路验收必须通过登录后的 Smadex Hub（`hub.smadex.com`）或由 Smadex AM 下发测试预览链接在真机完成。
- **本地冒烟测试桩（仅在已与 AM 确认采用 `smxTracking.redirect()` 协议后适用）**：

```javascript
// 仅用于本地离线冒烟验证 CTA 是否触发 window.smxTracking.redirect()
window.smxTracking = {
  redirect: function () {
    console.info('[Smadex Local Mock] smxTracking.redirect() invoked');
  }
};
```

### 7.3 提审前向 AM 确认 Checklist

- [ ] 向 AM 索取当期 Campaign 对应的 Smadex 内部 Playable / HTML5 技术规格书（或申请 `hub.smadex.com` / `docs.smadex.com` 登录后权限）
- [ ] 确认交付形态（单 `.html` 还是 `.zip`）、入口文件名、ASCII 命名限制及目标 Exchange 的实际字节上限与计算口径
- [ ] 确认点击跳转与归因协议（是否为 `window.smxTracking.redirect()`、点击宏还是 `mraid.open`）以及是否支持/要求 `smxTracking.event` 等私有互动事件上报
- [ ] 确认 `<head>` 中是否需要声明 `<script src="mraid.js"></script>`，以及前后台可见性/音量事件由哪个宿主接口触发
- [ ] 在 Smadex 真实预览链接与测试真机上完成跳转、MMP 点击归因、横竖屏适配、静音解锁与退出按钮安全区验证

---

## 8. 待确认边界与官方参考资料

### 8.1 受登录墙 / AM 流程限制、当前诚实标为待确认的项

1. **封装与命名规格**：单文件 `.html` vs `.zip`、入口文件名（`<name>.html` vs `index.html`）、是否强制 ASCII 文件名、文件数及扩展名限制。
2. **体积上限与计算口径**：Smadex 平台及当期目标下游 Exchange 的确切字节上限（是否 5 MB / 4 MB / 2 MB）与核算口径（`officialMaxBytes: null`、`sizeAccountingBasis: "unverified"`）。
3. **宿主脚本与运行时合同**：是否必须/禁止在 `<head>` 写入 `<script src="mraid.js"></script>`；是否统一采用 `window.smxTracking.redirect()`；是否存在私有 `smxTracking.event(...)` 或其他互动埋点接口；宿主前后台暂停/恢复与音量控制事件名称。
4. **合规红线与配套素材**：自动跳转政策、引导手势政策、首次交互前静音与关闭按钮安全区数值、以及激励视频 + Playable Endcard 配套视频的精确技术参数。

### 8.2 第一手核查记录（已直接抓取验证，但均非技术规格文档，故 `officialDocs: []`）

本次审计于 `2026-12-09` 直接抓取并查验了以下 Smadex 第一手站点资源，确认目前**不存在公开免登录的 HTML5 / Playable 技术规格页**（并移除旧版中不当引用的裸官网首页 `https://smadex.com/` 及非 Smadex 一手规格的通用 MRAID 链接）：

- `https://docs.smadex.com/llms.txt`（HTTP 200）与 `https://docs.smadex.com/`（HTTP 200）：Document360 官方知识库公开索引仅含 15 篇 MMP（AppsFlyer / Adjust / Singular / Kochava / Branch / Adbrix）归因配置指南，内部受限文档需通过 `https://hub.smadex.com/login?sso=document360`（HTTP 200）登录访问。
- `https://support.smadex.com/`（HTTP 301）：重定向至 Google Form，无公开文档库。
- `https://website.smadex.com/smadex-creative-studio-guide/`（HTTP 200）：*Smadex's Creative Studio Guide*（2025-05），证实支持 Standalone Playable、Interstitial / Rewarded Playable 及 Playable Endcard，并说明规格随目标 Exchange 渲染能力定制，无技术代码规范。
- `https://cms.smadex.com/api/media/file/Creatives%20Guide%20-%20Smadex.pdf`（HTTP GET 200，36 页 PDF）：*Maximizing Creatives Impact*（2024），创意效果分析报告，无 HTML5/SDK 技术规格。
- `https://website.smadex.com/rethinking-playable-ads-scaling-high-retention-ua-from-mobile-to-connected-tv/`（HTTP 200，2026-05）：试玩广告方法论文章，提及独立试玩、应用内事件过滤退出按钮旁误触与 CPRU 优化，无 JS API 规格。
- `https://website.smadex.com/adding-vast-mraid-native-pre-roll-mobile-video-inventory/`（HTTP 200）：证实 Smadex 在应用内移动库存中使用 MRAID 标准，无试玩广告封装规格。
- `https://smadex.com/sdk-terms-of-use`（HTTP 200）：面向媒体发布商的移动端 SDK 法律条款（须签署 Integration Agreement），非广告主试玩规格。
- `https://github.com/smadex`：官方 GitHub 组织仅含 OpenRTB Java/Protobuf 模型及基础设施模块，无试玩广告 SDK 或文档仓库。
