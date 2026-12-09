---
channelId: appier
displayName: Appier
vendor: "Appier (Ad Cloud / AIBID, formerly CrossX DSP)"
status: active
protocolFamily: mraid
campaignContext:
  placementTypes: ["interstitial-playable", "rewarded-video-iec", "standalone-playable"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "【未公开官方规格 / 待向 AM 确认】Appier 未在公网发布 Playable 投放的配套素材清单。实际投放通常为托管或半托管模式（Ad Cloud / AIBID），是否需要同步提供激励视频前置视频、兜底静态 Banner 或应用图标及其尺寸限制，须以当期 Appier AM 提供的入稿规范为准。"
  testingTools:
    - name: "Appier Ad Cloud Console & AM Managed Sandbox (Login-Gated)"
      url: null
      usage: "Appier 未公开发布独立的可玩广告在线校验工具；广告主后台（https://adcloud.appier.com，原 crossx.appier.com 已跳转至此）为登录态控制台。正式投放前须交由 Appier AM / 客户成功团队在内部或目标下游 SSP 沙盒中核验展示效果与归因点击链路。"
    - name: "AppLovin Playable Preview (Third-Party Generic MRAID Sanity Check)"
      url: "https://p.applov.in/playablePreview?create=1"
      usage: "第三方通用 MRAID 2.0 真机预览工具（非 Appier 官方工具）。仅适合在交付 AM 前自查离线资源加载、横竖屏自适应、静音逻辑与 mraid.open 调用，不能代表 Appier 或目标下游 SSP 的最终审核结果。"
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
  officialMaxBytes: null
  recommendedTargetBytes: 5000000
  sizeAccountingBasis: unverified
  maxFileCount: null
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
  autoRedirectPolicy: unknown
  customCloseButtonAllowed: false
  tutorialHandPolicy: unknown
validatorRules:
  requiredCodePatterns: []
  forbiddenCodePatterns: []
  notes: "【Grade C / 无公开一手可玩广告技术规范】本渠道不设 Error 级硬性代码预检规则。在向 Appier AM 确认当期 Campaign 的封装形态（单 HTML 或 ZIP）、字节上限、是否需要 <script src=\"mraid.js\"> 以及点击跳转协议（MRAID mraid.open 或 DSP clickTag）前，常见 MRAID / 离线零外链 / 体积 <= 5 MB（或更低）等检查仅应作为 Warn 级提示。已从 Appier 官方 MMP 文档核实：常规新客投放（UA）应使用标准 AppsFlyer（app.appsflyer.com）或 Adjust（app.adjust.com）点击归因链接，勿擅自使用 OneLink / Universal Link，且不得篡改或二次编码查询参数。"
reviewRedLines:
  - "【待确认 / 未核实官方基线】Appier 未公开发布 Playable / HTML5 创意技术规格；未向 Appier AM 核实封装形态（单 HTML vs ZIP）、字节上限、<script src=\"mraid.js\"> 要求与点击协议（MRAID vs clickTag）即批量出包，存在拒审与返工风险"
  - "【已核实自 Appier 官方 MMP 集成文档】常规新客（UA）投放时违反官方归因指南，擅自使用 AppsFlyer OneLink 或 Adjust Universal Link（未与 Appier 预先沟通），或在打包/透传时损坏标准归因链接参数与宏占位符，导致归因或 Cost API 异常"
  - "【通用 MRAID / 下游 SSP 常见风险（待向 AM 核实）】创意内存在外部 HTTP/HTTPS 网络请求、首交互前自动播放音频、无交互自动跳店或调用 mraid.useCustomClose(true) 覆盖宿主关闭按钮"
  - "【亚太本地化工程风险（非 Appier 官方硬规）】面向日/韩/繁中市场投放时内联整包未子集化的 CJK 字体导致体积膨胀，或未处理日文行首禁则与韩文按词折行导致按钮文案截断溢出"
evidence:
  grade: C
  lastVerified: "2026-12-09"
  officialDocs: []
---

# Appier（Ad Cloud / AIBID，原 CrossX）渠道投放规范与工程实践（`appier`）

## 1. 渠道定位与投放版位

**Appier** 是以亚太市场（日本、韩国、中国台湾及东南亚等）见长的 AI 驱动营销与程序化广告平台。其官方应用买量核心产品线现已整合在 **Appier Ad Cloud** 之下，包含程序化新客买量方案 **AIBID**（原 **CrossX**，`https://www.appier.com/en/products/crossx` 现已跳转至 `https://www.appier.com/en/products/aibid`，登录台 `https://crossx.appier.com/` 亦跳转至 `https://adcloud.appier.com`）与再互动方案 **Aictivate**；同时在 AppsFlyer 等 MMP 合作列表中亦区分程序化 DSP（`Appier` / AiBid）与非程序化 CPI（`Appier (ADNW)`）两类合作模式。

> **证据等级说明（Grade C）**：截至 `2026-12-09`，已对 Appier 官网全站索引（`www.appier.com`）、Appier 官方 AD Cloud ReadMe 文档站（`appier-docs.readme.io` 全量 40 篇文档）以及相关域名进行排查。Appier 官网仅公开了面向营销人员的 Playable Ads 概念介绍与白皮书落地页，ReadMe 文档站仅涵盖 MMP 归因接入（AppsFlyer、Adjust、DFINERY、Kochava、Singular、Airbridge、Branch）、S2S 回传、SKAdNetwork 与 Web GTM，**没有任何公开的第一手 Playable / HTML5 / MRAID 创意技术规格文档或在线校验工具**；广告主控制台 `adcloud.appier.com` 处于登录墙后。因此本规范定级为 **Grade C**：文中所有关于封装形态、体积上限、MRAID 桥接与创意细则的内容均明确区分**已核实的官方事实**与**待向 Appier AM 确认的行业通用约定**。

### 投放版位与配套素材（待向 AM 确认）
- **常见互动版位（待确认）**：作为程序化买量平台，Appier 常见移动应用内 Playable 投放场景包括全屏插屏（`interstitial-playable`）、激励视频互动结束卡（`rewarded-video-iec`）及独立互动席位（`standalone-playable`），具体可用版位与支持的规格取决于当期采买的下游 SSP 组合，须由 Appier AM 确认。
- **配套素材（待确认）**：Appier 未公开 Playable 广告系列的配套素材规范。是否需随单同步交付激励视频前置视频、多尺寸静态兜底 Banner、应用图标或本地化文案，以及具体像素尺寸与时长限制，均须以 Appier AM 提供的入稿单为准。

---

## 2. 交付包规格与大小口径

> **重要声明**：以下交付形态与体积数值均**非 Appier 官方公开发布标准**（`officialMaxBytes: null`，`sizeAccountingBasis: "unverified"`），仅作为面向通用 MRAID DSP 场景的**暂定工程基线（待向 Appier AM 确认）**。

- **交付形态（待确认）**：
  - 暂定基线采用**单个自包含 `.html` 文件**（`standalone-html`），所有图片、样式、脚本与音频经内联打包，不依赖外部网络请求。
  - **须提前向 AM 核实**：部分程序化活动或特定下游 SSP 席位可能要求交付包含根目录 `index.html` 的 **`.zip` 归档包**（并可能对目录结构、允许扩展名与 ASCII 文件名有额外限制）。
- **包体大小与口径（未核实 / 待确认）**：
  - **官方上限**：**未公开（`officialMaxBytes: null`）**，大小计算口径（单 HTML 字节、ZIP 压缩体积或解压后总体积）亦未公开（`sizeAccountingBasis: "unverified"`）。
  - **暂定工程建议目标**：通用移动 MRAID 试玩广告行业常见目标为 **≤ 5,000,000 bytes（~5 MB）**；若 Appier AM 告知本次投放需覆盖对包体更敏感的下游本土 SSP，则可能需要进一步压缩（常见严格档位为 2 MB ~ 3 MB，具体数值以 AM 书面确认为准）。
- **离线自包含与字体体积控制（通用安全建议）**：
  - 建议按**零外部网络请求**制作（不加载远程 CDN 脚本、远程 Google Fonts 或外链音视频），以降低在严格隔离的移动 WebView 中被拦截的风险。
  - 完整 CJK 字体（日/韩/繁中 `.ttf/.woff2`）体积常达数 MB，内联后极易导致包体急剧膨胀；优先使用系统字体回退栈或构建期静态字体子集化（见第 5.1 节）。

---

## 3. 方向、视口与附属文件

- **方向与视口适配（通用工程建议 / 待确认）**：
  - Appier 未公开方向锁定 `<meta>` 标签要求；在未收到 AM 锁定单方向指令前，建议同一交付包同时兼容 **竖屏（Portrait）** 与 **横屏（Landscape）** 响应式重排，并适配小屏手机及刘海/灵动岛安全区域（`viewport-fit=cover` 与 `env(safe-area-inset-*)`）。
- **附属文件（未核实 / 待确认）**：
  - 暂定基线不生成 `config.json` 或独立缩略图文件；若 AM 确认需采用 ZIP 封装或特定下游渠道 sidecar 文件，按 AM 规范补充。
- **宿主脚本 `<script src="mraid.js"></script>`（待确认）**：
  - 暂定基线默认不在 `<head>` 中注入 `<script src="mraid.js"></script>`（`headHostScripts: []`）。不同 DSP 后台与下游 SSP 对 `<script src="mraid.js"></script>` 是否由创意显式声明或由广告标签自动注入存在差异，**交付前务必向 Appier AM 确认**。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 协议假设与 MRAID 2.0 / 3.0 兼容基线（待向 AM 确认）
Appier **未公开**任何专有 Playable JavaScript SDK 文档。若经 Appier AM 确认本次投放走标准应用内 **MRAID 2.0 / 3.0** 容器，创意侧建议仅依赖 IAB MRAID 2.0 与 3.0 的通用安全子集（详见 IAB Tech Lab 官方 MRAID 2.0 / 3.0 PDF 规范）：
- 在 `mraid.getState() === 'loading'` 时监听 `ready` 事件（并在注册监听后复查一次状态以防竞态）。
- 同时监听 `viewableChange`（MRAID 2.0）、`exposureChange`（MRAID 3.0）及 `stateChange`（`state === 'hidden'` 视为不可见），不可见时立即暂停游戏逻辑与音频。
- 监听 `audioVolumeChange`（MRAID 3.0，仅在宿主触发时生效）响应宿主音量变化。
- 若 Appier AM 告知某期活动并非纯 MRAID，而是采用标准 HTML5 `clickTag` 或特定第三方标签封装，则须按 AM 提供的点击接口规范调整。

### 4.2 已核实的官方 MMP 归因链接规范与点击透传注意点
根据直接抓取核验的 Appier 官方 AD Cloud 文档（`appier-docs.readme.io`），广告主在为 Appier 新客买量（AiBid / User Acquisition）配置 MMP 归因链接时有以下**已核实的官方要求**：
1. **AppsFlyer 标准链接要求（切勿擅自使用 OneLink）**：
   - Appier 官方 AppsFlyer UA 文档明确要求：程序化 DSP（AiBid）活动在 Partner Marketplace 中选择 **`Appier`**（非程序化 CPI 选 `Appier (ADNW)`），并生成标准点击归因链接（域名为 **`app.appsflyer.com`**）与曝光归因链接（域名为 `impression.appsflyer.com`）。
   - 官方原文提示：**新客活动不要生成 OneLink**（*"Please do not generate OneLinks for the campaign, but if your campaign requires OneLinks, please describe your goals to Appier."*）；同时，若使用 Cost API 或 Aggregated Advanced Privacy 模式，不要将 `c`、`af_c_id`、`af_adset`、`af_adset_id`、`af_ad`、`af_ad_id` 参数写死为特定值。
2. **Adjust 标准链接要求（切勿擅自使用 Universal Link）**：
   - Appier 官方 Adjust UA 文档明确要求：创建 **Single-device link**，使用标准域名 **`app.adjust.com`**（点击）与 `view.adjust.com`（曝光）；**新客活动不要生成 Universal Link**（除非已向 Appier 说明需求），且新客买量（UA）与再互动（Re-engagement / Aictivate）不得共用同一条追踪链接。
3. **创意包内 URL 透传方式（待向 AM 确认）**：
   - Appier 官方文档仅描述广告主将上述 MMP 链接提供给 Appier 团队，**并未公开**说明 Playable HTML 内部是直接将商店直链 / MMP 点击链接传入 `mraid.open(url)`，还是由 Appier 广告服务器在外层宏/重定向层接管点击追踪。
   - 若经 AM 确认需将追踪链接封入 HTML 内供 `mraid.open(url)` 调用，工程上应仅做首尾空白去除（`.trim()`），**严禁**限定域名仅允许 `apple.com` / `google.com`，**严禁**对已有查询参数与宏占位符做二次 URL 编码或强制转小写。

### 4.3 引擎无关：暂定 MRAID 2.0 / 3.0 兼容参考模板（待向 AM 确认，非 Appier 官方模板）

> 下方代码是按照 IAB MRAID 2.0/3.0 通用规范与亚太 CJK 排版工程实践编写的**参考模板**，**并非 Appier 官方提供或认证的模板**。使用前请先与 Appier AM 确认：是否需要 `<script src="mraid.js"></script>`、`mraid.open(url)` 传入商店直链还是 MMP 归因链、以及是否要求改用 `clickTag` 等其他跳转协议。

```html
<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="utf-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"
  />
  <title>Playable Ad</title>
  <!-- 如 Appier AM 明确要求创意自带 mraid.js 标签，取消下行注释： -->
  <!-- <script src="mraid.js"></script> -->
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #12131a;
      touch-action: none;
      /* 零包体系统原生 CJK 无衬线字体回退栈（覆盖 iOS / Android 日、韩、繁中） */
      font-family: "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans JP",
                   "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR",
                   "PingFang TC", "Noto Sans TC", system-ui, -apple-system, sans-serif;
    }
    [lang="ja"] {
      line-break: strict;
      word-break: normal;
    }
    [lang="ko"] {
      word-break: keep-all;
      overflow-wrap: break-word;
    }
    #cta-btn {
      position: absolute;
      left: 50%;
      bottom: max(24px, env(safe-area-inset-bottom, 24px));
      transform: translateX(-50%);
      max-width: calc(100vw - 32px);
      padding: 14px 28px;
      font-size: clamp(14px, 4.2vw, 18px);
      font-weight: 800;
      line-height: 1.25;
      color: #fff;
      background: #e11d48;
      border: 0;
      border-radius: 999px;
      box-sizing: border-box;
      text-align: center;
    }
  </style>
</head>
<body>
  <button id="cta-btn" type="button">今すぐプレイ</button>

  <script>
    (function () {
      // 1. 目标跳转链接：由 AM 确认传入商店直链还是标准 MMP 点击归因链接（如 app.appsflyer.com / app.adjust.com）。
      //    仅 trim 首尾空白，严禁二次 URL 编码查询参数或改写大小写；使用 AppsFlyer Cost API 时避免手写固定 c/af_ad* 参数。
      var STORE_DESTINATION = {
        iosUrl: 'https://apps.apple.com/app/id0000000000'.trim(),
        androidUrl: 'https://play.google.com/store/apps/details?id=com.example.game'.trim()
      };

      function resolveTargetUrl() {
        return /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent || '')
          ? STORE_DESTINATION.iosUrl
          : STORE_DESTINATION.androidUrl;
      }

      // 2. 自动检测 WebView 系统语言（示例：ja / ko / zh-TW / en）
      var COPY = {
        'ja': '今すぐ無料でプレイ',
        'ko': '지금 무료로 플레이',
        'zh-TW': '立即免費試玩',
        'en': 'PLAY FOR FREE'
      };
      var rawLang = (navigator.language || 'en').toLowerCase();
      var activeLocale = rawLang.indexOf('ja') === 0 ? 'ja'
        : rawLang.indexOf('ko') === 0 ? 'ko'
        : (rawLang.indexOf('zh-tw') === 0 || rawLang.indexOf('zh-hk') === 0 || rawLang.indexOf('zh-hant') === 0) ? 'zh-TW'
        : 'en';

      document.documentElement.lang = activeLocale;
      var ctaEl = document.getElementById('cta-btn');
      ctaEl.textContent = COPY[activeLocale];

      // 3. MRAID 2.0 / 3.0 生命周期与静音控制（行业通用保守基线）
      var interacted = false;
      var viewable = false;
      var hostVolume = 1;

      function applyState() {
        if (viewable) {
          // 恢复渲染与玩法计时
        } else {
          // 暂停渲染并静音全部音效
        }
        var gain = (viewable && interacted) ? hostVolume : 0;
        void gain;
      }

      window.addEventListener('pointerdown', function () {
        interacted = true;
        applyState();
      }, { once: true, passive: true });

      var m = (window.mraid && typeof window.mraid.getState === 'function') ? window.mraid : null;
      if (m) {
        var initEvents = function () {
          var sync = function (v) {
            viewable = Boolean(v) && m.getState() !== 'hidden';
            applyState();
          };
          m.addEventListener('viewableChange', function (v) { sync(v === true); });
          m.addEventListener('exposureChange', function (p) { sync(typeof p === 'number' && p > 0); });
          m.addEventListener('stateChange', function () { sync(m.isViewable()); });
          m.addEventListener('audioVolumeChange', function (vol) {
            hostVolume = typeof vol === 'number' ? Math.max(0, Math.min(1, vol / 100)) : 1;
            applyState();
          });
          sync(m.isViewable());
        };
        var settled = false;
        var onReady = function () {
          if (settled) return;
          settled = true;
          try { m.removeEventListener('ready', onReady); } catch (_) {}
          initEvents();
        };
        if (m.getState() === 'loading') {
          m.addEventListener('ready', onReady);
          if (m.getState() !== 'loading') onReady();
        } else {
          onReady();
        }
      } else {
        viewable = document.visibilityState !== 'hidden';
        document.addEventListener('visibilitychange', function () {
          viewable = document.visibilityState !== 'hidden';
          applyState();
        });
        applyState();
      }

      ctaEl.addEventListener('click', function () {
        var targetUrl = resolveTargetUrl();
        if (m && typeof m.open === 'function') {
          m.open(targetUrl);
        } else {
          var win = window.open(targetUrl, '_blank', 'noopener,noreferrer');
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

Appier 公开博客仅从概念层面提及 Playable 广告通常由**引导提示（Tutorial Prompt）**、**核心互动体验（Interactive Experience）**与**带 CTA 的结束页（End Card with CTA）**三部分组成，并未公开强制性的创意审核细则（因此 `autoRedirectPolicy` 与 `tutorialHandPolicy` 均标为 `unknown`）。以下内容按**通用跨 SSP 安全护栏**与**亚太本地化工程建议**区分列出：

### 5.1 亚太（日/韩/繁中）本地化排版建议（通用工程实践，非 Appier 官方硬规）
1. **字体体积策略**：
   - 正文提示与 UI 按钮优先使用 **iOS / Android 系统内置 CJK 字体回退栈**（如 iOS 的 `Hiragino Sans` / `Apple SD Gothic Neo` / `PingFang TC`，Android 的 `Noto Sans CJK`），零包体开销。
   - 标题或艺术字如需自定义字体，避免内联整包 `.ttf/.woff2`，改用构建期静态字符子集化（Font Subsetting）或位图字体。
2. **日文（`ja`）禁则与按钮留白**：
   - 日文译文通常较中文更长，建议启用 `line-break: strict` 避免促音/长音/标点出现在行首，并用 `clamp()` 或自适应缩字防止撑破 CTA 按钮。
3. **韩文（`ko`）按词折行**：
   - 建议对韩文文本容器设置 `word-break: keep-all; overflow-wrap: break-word;`，避免单个韩语词被拦腰截断。
4. **繁体中文（`zh-TW`）用语核对**：
   - 注意核对目标市场本地习惯用语，避免直接机翻或混入简体残字。

### 5.2 通用 MRAID / 跨 SSP 保守合规护栏（具体细则待向 AM 核实）
- **首次用户真实交互前默认静音**，页面隐藏或切后台时立即暂停逻辑并静音。
- **不要自绘伪造关闭按钮或调用 `mraid.useCustomClose(true)`**；在屏幕顶部四角预留足够安全净空区，避免遮挡下游宿主 SDK 的关闭按钮或地区广告角标。
- **避免无交互自动跳店**，CTA 跳转仅在用户明确点击后触发（若某期活动有特殊结卡策略，以 AM 书面确认为准）。

---

## 6. 数据上报与事件埋点

- **创意内 JS 上报接口**：截至 `2026-12-09`，未发现任何公开的 Appier 私有创意内 JavaScript 埋点或事件上报 API；`lifecycleSignals` 全部置为 `null`。若某期活动需要注入互动进度/首击/试玩完成追踪宏或像素，须以 Appier AM 提供的文档为准。
- **已核实的归因与转化回传体系**：根据 Appier 官方 AD Cloud 文档站（`appier-docs.readme.io`），Appier 的曝光、点击、安装、应用内事件及收入/ROAS 闭环依托广告主集成的 **MMP**（官方文档覆盖 AppsFlyer、Adjust、DFINERY、Kochava、Singular、Airbridge、Branch）、**Server-to-Server (S2S) Postback** 以及 **iOS SKAdNetwork (SKAN)** 实现。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检策略（仅 Warn / Advisory，不设 Error 硬拦截）
由于 Appier 无公开第一手可玩广告技术规格，`validatorRules.requiredCodePatterns` 与 `validatorRules.forbiddenCodePatterns` 均保持为空（`[]`），避免自动化校验器用未经证实的假设误拒合法交付包。建议在导出工作流中以**警告提示（Warn / 待确认）**方式提醒以下检查项：
1. **文件形态与体积提示**：提示当前为暂定单文件 `.html` 基线；若超过 5 MB（或目标活动涉及严苛本土 SSP 席位时超过 2~3 MB），提醒先与 Appier AM 核对实际体积上限与是否需要 `.zip` 封装。
2. **MRAID 与离线外链提示**：若 AM 确认走标准 MRAID 离线包，自检是否存在明文 `http://` / `https://` 外部资源请求、是否误调用 `mraid.useCustomClose(true)` / `window.location.href` / `top.location`，以及构建压缩是否把 `mraid.open` 混淆掉。
3. **归因链接合规提示（已核实 MMP 规则）**：若包内直接写入 MMP 点击链接，提示核对新客活动是否使用了标准 `app.appsflyer.com` / `app.adjust.com` 链接（而非未预先沟通的 OneLink / Universal Link），且未出现 `%25` 双重编码或宏占位符损坏。

### 7.2 测试工具与排查要点
1. **Appier Ad Cloud 控制台与 AM 沙盒（登录态）**：`https://adcloud.appier.com` 需登录权限，无公开匿名校验页。正式上线前，应将成品包提交给 Appier AM 在内部及目标下游 SSP 真机沙盒中复测。
2. **第三方通用 MRAID 预览器（仅作前置自检）**：可使用 [AppLovin Playable Preview](https://p.applov.in/playablePreview?create=1)（非 Appier 官方工具，须带 `?create=1` 参数，已核实 HTTP 200 可访问）配合浏览器 DevTools（Locale 模拟 `ja-JP`、`ko-KR`、`zh-TW` 与紧凑屏尺寸）做前置排版与 MRAID 2.0 基础冒烟测试。

### 7.3 提审前自检 Checklist
- [ ] 已与 Appier AM 完成下方第 8.1 节的全部待确认核对项，并以书面确认结果覆盖本文暂定基线。
- [ ] 已按 AM 确认的封装形态（单 HTML 或 ZIP）与字节上限出包，且无意外外部资源请求或未子集化的整包 CJK 字体。
- [ ] 若涉及 AppsFlyer / Adjust 归因配置，已核对 Appier 官方 MMP 文档：常规新客投放使用标准 `app.appsflyer.com` / `app.adjust.com` 链接，未擅自使用 OneLink / Universal Link，查询参数无损。
- [ ] 已在目标市场语言环境与横竖屏小屏/大屏视口下检查排版，无文案溢出、首交互前无声音、四角留有宿主关闭按钮安全区。

---

## 8. 待确认边界与官方参考资料

### 8.1 Grade C 必读：与 Appier AM 首投对接的核对清单
由于 Appier 未在公网发布 Playable / HTML5 创意技术规格文档，首次向 Appier Ad Cloud / AIBID 团队交付可玩广告前，务必在对接群或入稿沟通中一次性核实以下全部未验证边界：
1. **物理封装形态与命名**：接收单个 `.html` 文件，还是包含根目录 `index.html` 的 `.zip` 归档？是否限制纯 ASCII 文件名及允许的资产扩展名？
2. **字节上限与计算口径**：当期 Campaign 及目标下游 SSP 的明确字节上限是多少（例如 2 MB、3 MB 还是 5 MB）？按单文件、ZIP 压缩体积还是解压后总体积核算？
3. **点击协议与 `<head>` 标签**：使用标准 MRAID（`mraid.open(url)`）还是 `clickTag` / 其他标签协议？HTML `<head>` 中是否需要显式写入 `<script src="mraid.js"></script>` 或特定 `<meta>` 标签？
4. **跳转链接与点击宏归属**：创意内 `mraid.open(url)` 应填入 App Store / Google Play 裸链、标准 MMP 点击链接（`app.appsflyer.com` / `app.adjust.com`），还是由 Appier 广告服务器通过特定点击宏接管？
5. **创意合规与互动红线**：是否允许引导手势、是否严禁自动跳店、是否有特定顶部/底部安全区尺寸或地区广告标识（如 `PR` / `広告`）避让要求？
6. **创意内埋点与配套素材**：是否存在可选/必选的互动事件回调接口？是否需要同步提供前置视频、兜底静态图与应用图标及其规格？

### 8.2 官方参考资料与已核验边界

- **Appier 公开 Playable / HTML5 创意技术规范**：**无**（`evidence.officialDocs: []`）。已于 `2026-12-09` 直接排查 `www.appier.com` 站点地图（2,493 条索引 URL）、官方 AD Cloud 文档站 `appier-docs.readme.io`（全量 40 篇文档）、以及已停用的 `appier.zendesk.com` 与登录态平台 `adcloud.appier.com`（原 `crossx.appier.com`），均无公开可访问的可玩广告技术规格页或 PDF。
- **已抓取核验的 Appier 公开官方文档（仅涉产品定位与 MMP 归因，非可玩创意技术规格）**：
  - [Appier AD Cloud Documentation Index (llms.txt)](https://appier-docs.readme.io/llms.txt) — HTTP 200，Appier AD Cloud 公开文档全量目录（仅含 MMP / S2S / SKAN / Web GTM 指南）
  - [Appier AD Cloud — AppsFlyer AiBid / New User Acquisition Campaign (For Advertisers)](https://appier-docs.readme.io/docs/appsflyer-new-user-acquisition-campaign-for-advertisers) — HTTP 200，核实 `Appier`（AiBid DSP）与 `Appier (ADNW)` 区分、标准 `app.appsflyer.com` 链接及勿擅用 OneLink 要求
  - [Appier AD Cloud — Adjust New User Acquisition Campaign](https://appier-docs.readme.io/docs/adjust-new-user-acquisition-campaign) — HTTP 200，核实标准 `app.adjust.com` 单端链接及勿擅用 Universal Link 要求
- **行业通用协议标准（非 Appier 一手声明，仅作 AM 确认采用 MRAID 时的协议对照）**：
  - [IAB Tech Lab — MRAID 3.0 Final Specification (PDF, June 2018)](https://iabtechlab.com/wp-content/uploads/2018/06/MRAID_3.0_FINAL_June_2018.pdf) — HTTP 200
  - [IAB — MRAID 2.0 Final Specification (PDF)](https://www.iab.com/wp-content/uploads/2015/08/IAB_MRAID_v2_FINAL.pdf) — HTTP 200
