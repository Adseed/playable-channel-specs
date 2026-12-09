---
channelId: facebook
displayName: "Facebook · HTML"
vendor: "Meta (Facebook / Instagram / Audience Network)"
status: active
protocolFamily: facebook-playable
campaignContext:
  placementTypes: ["in-feed-playable", "interstitial-playable", "rewarded-video-iec"]
  companionAssets:
    leadInVideoRequired: required
    thumbnailSidecarRequired: false
    notes: "根据 Meta Business Help Center（412951382532338、338940216641734），创建试玩广告仅支持 App promotion（含 Advantage+ app campaigns）推广目标，除试玩 HTML/ZIP 外还须配套广告创意视频（Lead-in Video）：在 Ad setup 选择 Single image or video（官方推荐单个视频，不推荐单图），在 Ad creative 上传引导视频并在 Destination -> Playable source 上传试玩包。视频宽高比官方支持横向、正方形与竖屏全部比例（遵循 Meta 标准视频规格）。Facebook / Instagram 的 Feed（2026 年 3 月起 Facebook Feed 含 Friends 标签页）、Stories 与 Reels 版位先展示带试玩提示的引导视频，用户点击后全屏进入 HTML5 试玩；Meta for Developers 文档说明 Audience Network 版位不展示引导视频，直接呈现插屏或激励试玩。引导视频在广告后台或 Marketing API（/advideos）独立上传，不打包进 HTML 文件内。"
  testingTools:
    - name: "Meta Playable Preview Tool"
      url: "https://developers.facebook.com/tools/playable-preview/"
      usage: "Meta for Developers 官方试玩预览与校验工具（需登录 Meta 开发者/商务账号），用于上传验证单 HTML 或 ZIP 包是否符合 Meta 技术规格并交互测试 FbPlayableAd.onCTAClick() 触发。"
    - name: "Meta Ads Manager — Playable Source Upload & Preview"
      url: "https://adsmanager.facebook.com/"
      usage: "在 App promotion 战役广告层级（Destination -> Playable source -> Upload playable asset）上传 .html/.htm 文件（需账号已注册并授权目标移动应用），即时返回官方上传校验错误并在弹窗右侧实时预览与刷新试玩。"
    - name: "Meta Creative Hub"
      url: "https://business.facebook.com/latest/creativehub"
      usage: "在 Meta 商务平台 Creative Hub 创建广告样机（Mockup）并推送/分享移动真机预览（注：Meta 开发者文档明确指出不支持使用 iPad 测试试玩广告，iOS 真机验收请使用 iPhone）。"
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
  recommendedTargetBytes: 2000000
  sizeAccountingBasis: single-html-bytes
  maxFileCount: 1
  maxInlineScriptBytes: null
  allowedZipExtensions: null
  externalNetworkAllowed: false
  allowedExternalUrls: []
runtimeContract:
  adseedAdapterId: facebook
  sdkDependencyMode: host-provided
  remoteSdkUrl: null
  expectedGlobals: ["FbPlayableAd"]
  ctaMethod: "FbPlayableAd.onCTAClick()"
  storeUrlSource: platform-backend
  lifecycleSignals:
    ready: null
    started: null
    complete: null
    retry: null
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "document visibilitychange / pagehide / window blur-focus (Meta does not document custom JS lifecycle callbacks)"
    audioVolume: null
    viewport: "window resize + responsive viewport bounds"
creativeGuidelines:
  orientations: ["portrait"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: allowed
validatorRules:
  requiredCodePatterns:
    - "\\bFbPlayableAd\\.onCTAClick\\s*\\(\\s*\\)"
  forbiddenCodePatterns:
    - "mraid\\.js"
    - "\\bXMLHttpRequest\\b"
    - "FbPlayableAd\\.onCTAClick\\s*\\([^)\\s][^)]*\\)"
    - "\\b(?:window\\.|top\\.|self\\.|parent\\.|document\\.)?location(?:\\.href)?\\s*=(?!=)"
    - "\\b(?:window\\.|top\\.|self\\.|parent\\.|document\\.)?location\\.(?:assign|replace)\\s*\\("
    - "<(?:script|link|img|audio|video|source|iframe)[^>]+\\b(?:src|href)\\s*=\\s*[\"']https?:\\/\\/"
  notes: "依据 Meta 官方规范（help/412951382532338、help/586615595196412 与 developers.facebook.com/docs/app-ads/formats/playable-ad/）：(1) 须为单个 .html 或 .htm 自包含文件，全部 JS/CSS/图片/音频通过 Data URI / Base64 内联；(2) Meta Business Help Center 现行单 HTML 上限为 5 MB（Error: File size too large），但 Meta 开发者/Marketing API 排错文档仍标注单 HTML 或 index.html 超过 2 MB 会报 Uploaded File Is Too Large——因此预检器建议 > 5,242,880 bytes 报 Error，> 2,000,000 bytes 报 Warning 并提示压缩至 2 MB 内或改用 facebook-zip；(3) 源码须明文包含无参调用 FbPlayableAd.onCTAClick()（禁止传参、禁止混淆、禁止拆成可选链 FbPlayableAd?.onCTAClick 加 .call() 间接调用，否则易触发 File missing CTA function call）；(4) 严禁 mraid.js、XMLHttpRequest、任何外部 HTTP/HTTPS 网络请求与动态资源加载、以及 JavaScript 页面重定向。"
reviewRedLines:
  - "单文件 .html/.htm 体积超过 Meta 现行 Ads Manager 上限 5 MB（> 2 MB 亦可能触发 Marketing API / 旧校验器的 Uploaded File Is Too Large 错误，2 MB ~ 5 MB 作品强烈建议改用 facebook-zip）"
  - "未在用户点击 CTA 时明文调用无参 FbPlayableAd.onCTAClick()，或因代码混淆、可选链（FbPlayableAd?.onCTAClick）导致静态扫描报 File missing CTA function call / Missing CTA Click Function Call"
  - "包含 mraid.js 或同类框架引用、XMLHttpRequest 等外部网络调用、外部 HTTP/HTTPS 动态资源加载，或任何 JavaScript 页面重定向（触发 Uploaded File Contains Redirect to External Link）"
  - "HTML5 试玩未按竖屏（Portrait）构建或无法跨屏幕分辨率响应式适配，或在未获用户点击时自动跳店"
  - "广告战役目标非 App promotion、推广应用未注册/未授权至广告账户（触发 App not selected / Invalid App ID），或在 Ads Manager 未配套上传引导视频（Lead-in Video）"
evidence:
  grade: A
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Meta Business Help Center — Specifications for playable ads assets"
      url: "https://www.facebook.com/business/help/412951382532338"
    - title: "Meta Business Help Center — Troubleshoot playable assets uploads"
      url: "https://www.facebook.com/business/help/586615595196412"
    - title: "Meta Business Help Center — Upload a playable source file"
      url: "https://www.facebook.com/business/help/338940216641734"
    - title: "Meta for Developers — Playable Ads for Mobile Apps"
      url: "https://developers.facebook.com/docs/app-ads/formats/playable-ad/"
    - title: "Meta for Developers — Marketing API Reference: Ad Account Adplayables"
      url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/adplayables"
---

# Facebook · HTML 渠道投放规范与工程实践（`facebook`）

## 1. 渠道定位与投放版位

Meta 广告生态覆盖 **Facebook Feed（2026 年 3 月起含 Facebook Friends 标签页）、Facebook Stories、Facebook Reels、Instagram Feed、Instagram Stories、Instagram Reels 以及 Meta Audience Network**（Interstitial / Rewarded），是全球移动应用与游戏买量的核心平台。

### 1.1 单文件 HTML（`facebook`）与 ZIP（`facebook-zip`）的官方边界与选型分工
Meta 官方（[Specifications for playable ads assets](https://www.facebook.com/business/help/412951382532338) 与 [Playable Ads for Mobile Apps](https://developers.facebook.com/docs/app-ads/formats/playable-ad/)）同时接受 **单文件 HTML5（`.html` / `.htm`）** 与 **`.zip` 归档** 两种试玩交付形态：

- **`facebook`（本文档，单文件 `.html` / `.htm`）**：
  - 全部代码（JavaScript、CSS）与媒体（图片、音频等）通过 Data URI / Base64 编码内联到单个 HTML5 文件中，零外部相对路径或网络依赖。
  - **两份 Meta 官方文档对单 HTML 体积上限存在差异**：现行 Meta Business Help Center（[412951382532338](https://www.facebook.com/business/help/412951382532338) 与 [586615595196412](https://www.facebook.com/business/help/586615595196412)）均标注单 HTML5 最大 **5 MB**；而 Meta 开发者文档（[Playable Ads for Mobile Apps](https://developers.facebook.com/docs/app-ads/formats/playable-ad/)）的排错表仍明确列出 `Uploaded File Is Too Large` 阈值：**单 HTML 文件或 ZIP 内 `index.html` 不得超过 2 MB**。
  - **工程选型建议**：单文件 HTML 强烈建议控制在 **≤ 2 MB（≤ 2,000,000 bytes）** 以同时兼容 Ads Manager、Marketing API（`/adplayables`）与移动端首屏秒开；超出 2 MB 时请优先改用 `facebook-zip`。
- **`facebook-zip`（参见 `facebook-zip.md`，`.zip` 归档）**：
  - 官方支持 iOS 与 Android 全部试玩版位；根目录必须直接包含 `./index.html`，子资源按相对路径存放，总文件数 **≤ 100 个**，整个 `.zip` 压缩包 **≤ 5 MB**（可借助 Deflate 压缩抵消 Base64 的 +33% 膨胀，并通过拆分脚本/资源使根 `index.html` 保持在 2 MB 以内）。

### 1.2 投放目标、版位与广告后台配套素材（`campaignContext`）
- **唯一支持的推广目标**：**App promotion（应用推广，含 Advantage+ app campaigns）**（旧开发者文档称为 *App Installs*）。选择其他目标会直接触发 `Selected objective not supported for playable ads` / `Unsupported Objective For Playable Ads` 报错。
- **应用注册与权限前提**：在 Ad set 层级必须选择已注册并授权给当前广告账户的移动应用，否则上传试玩包会触发 `App not selected` / `Invalid App ID` 错误。
- **支持版位**：
  - 现行 Meta Business Help Center（[338940216641734](https://www.facebook.com/business/help/338940216641734)、[586615595196412](https://www.facebook.com/business/help/586615595196412)）：Facebook Feed（2026 年 3 月起含 Facebook Friends 标签页）、Instagram Feed、Facebook Stories、Instagram Stories、Facebook Reels、Instagram Reels、Meta Audience Network。
  - *文档版本差异说明*：较早的 [Meta for Developers 页面](https://developers.facebook.com/docs/app-ads/formats/playable-ad/) 仍写有 *"Only lead-in videos are shown for Instagram placements"*，已被现行 Business Help Center 更新覆盖；但该页关于 *"Lead-in videos are not shown for Audience Network placements"* 的版位差异仍需在投放验收时留意。
- **配套引导视频（Lead-in Video）**：
  - 在 Ads Manager 广告层级选择 **Single image or video** 格式（官方明确推荐单个视频，不推荐单图），于 **Ad creative -> Set up video ad** 上传引导视频，并在 **Destination -> Playable source** 上传本试玩 HTML 文件。
  - 引导视频宽高比据 [412951382532338](https://www.facebook.com/business/help/412951382532338) **支持横向（landscape）、正方形（square）与竖屏（vertical）全部比例**，遵循 Meta 标准视频规格，不打包进 HTML 文件。
  - 通过 Marketing API 创建时，需分别调用 `POST /act_{ad_account_id}/adplayables`（HTML 用 `source`，ZIP 用 `source_zip`）获取 `playable_asset_id` 与 `POST /act_{ad_account_id}/advideos` 获取 `video_id`，再在 `POST /act_{ad_account_id}/adcreatives` 中通过 `playable_asset_id` 与 `object_story_spec.video_data`（含 `video_id`、视频缩略图 `image_url` 及 `INSTALL_MOBILE_APP` CTA）绑定。

---

## 2. 交付包规格与大小口径

依据 [Meta Business Help Center — Specifications for playable ads assets](https://www.facebook.com/business/help/412951382532338) 与 [Meta for Developers — Playable Ads for Mobile Apps](https://developers.facebook.com/docs/app-ads/formats/playable-ad/)：

- **交付物理形态**：单个完全自包含的 HTML5 文件，扩展名为 **`.html` 或 `.htm`**。所有代码与媒体（JavaScript、CSS、图片、音频）必须使用 **Data URI / Base64 编码** 内联到这一个文件内（官方原文：*"All code and media (JavaScript, CSS, images, audio) must be included within a single compressed HTML file using data-uri encoding."* / *"embed images as base64 strings and inline JavaScript into index.html"*）。
- **文件命名与编码规则**：
  - Meta 公开文档**仅规定扩展名为 `.html` 或 `.htm`**，未发布显式的 ASCII 文件名字符集白名单。
  - 为避免跨平台工具链或 API multipart 上传解析异常，工程上仍建议使用纯 ASCII 字母/数字/`_`/`-` 命名（如 `playable_meta.html`），文件内容统一使用无 BOM 的 **UTF-8** 编码。
- **大小上限与双文档口径对照**：
  - **Meta Business Help Center 现行标准（[412951382532338](https://www.facebook.com/business/help/412951382532338)、[586615595196412](https://www.facebook.com/business/help/586615595196412)）**：单 HTML5 文件上限为 **5 MB**（超限报 `Error: File size too large`）。
  - **Meta for Developers / Marketing API 排错表（[developers.facebook.com](https://developers.facebook.com/docs/app-ads/formats/playable-ad/)）**：仍标明单 HTML 文件或 ZIP 内 `index.html` 超过 **2 MB** 会触发 `Uploaded File Is Too Large` 错误。
  - **字节口径说明**：Meta 官方文档仅写 `"5MB"` / `"2MB"`，未明示按二进制 MiB（`5,242,880` / `2,097,152`）还是十进制 MB（`5,000,000` / `2,000,000`）计费；且官方文档**并未定义独立的内联 `<script>` 标签字节上限**（`maxInlineScriptBytes: null`）。
  - **工程建议**：单文件 HTML 目标严控在 **≤ 2,000,000 bytes**（同时避开 2 MB API 阈值与二进制/十进制歧义，且 Base64 固定带来约 +33% 体积膨胀）；一旦原始素材导致单 HTML 突破 2 MB，请直接切换至 `facebook-zip` 以获得 ZIP Deflate 压缩与 5 MB 预算。
- **官方明文技术禁令（[412951382532338](https://www.facebook.com/business/help/412951382532338)）**：
  - **禁止 `mraid.js` 或同类框架**：*"Must work without mraid.js or similar frameworks."*
  - **禁止任何外部网络调用**：*"No external network calls are permitted. For example, 'XMLHttpRequest' is not allowed."*（同时不得发起 `fetch`、WebSocket、外部 CDN 脚本、远程图片/字体/音视频或第三方统计请求）。
  - **禁止动态加载外部资源**：*"No dynamic asset loading from an external network is permitted."*
  - **禁止 JavaScript 重定向**：*"JavaScript redirects are not allowed."*（触发 `Uploaded File Contains Redirect to External Link`）。
  - **安全扫描**：所有上传 HTML 均会经过 Meta 病毒/安全扫描，失败将触发 `This HTML file cannot be uploaded` / `Unsupported HTML For Playable Ad`；应避免将主逻辑打包为加密字符串后用 `eval` / `new Function` 动态执行。

---

## 3. 方向、视口与附属文件

- **屏幕方向（官方明文要求竖屏 + 多分辨率响应）**：
  - [Specifications for playable ads assets](https://www.facebook.com/business/help/412951382532338) 对 HTML5 试玩文件明确规定：
    > **"Must be built in portrait orientation and responsive across multiple screen resolutions."**（简体中文官方版：**“必须纵向构建并能在多种屏幕分辨率下响应。”**）
  - 创意应以 **竖屏（Portrait）** 为主设计，同时通过 `window.innerWidth / window.innerHeight` 与 `resize` 监听实现全视口自适应，确保在不同手机长宽比（及 Audience Network 等容器可能提供的非标准视口）下核心玩法与 CTA 均不裁切、不变形。
- **`<head>` 元标签与宿主脚本**：
  - 无需专用方向 `<meta>` 标签，无需且**禁止**在 `<head>` 中引入 `mraid.js` 或任何外部 SDK `<script src>`。
  - 建议配置标准移动端 `<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">`。
- **附属侧车文件**：无（`requiredFiles: []`，无 `config.json` 或包内缩略图要求；引导视频在 Meta 广告后台或 Marketing API 另行配置）。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 `FbPlayableAd.onCTAClick()` 跳转合同
- **宿主注入对象**：Meta 客户端 WebView 在运行时自动向全局注入 **`window.FbPlayableAd`**，创意内不需要也不允许加载外部 SDK。
- **官方 CTA 调用签名（无参）**：
  ```js
  window.FbPlayableAd.onCTAClick();
  ```
  - **参数规则**：**不接受任何参数**。目标 App Store / Google Play 链接完全由广告主在 Meta Ads Manager 或 Marketing API 战役中绑定的应用信息决定。
  - **触发前提**：仅在用户主动点击/轻触 CTA 按钮时调用（官方原文：*"when a person taps the call-to-action to open the correct app store page"*）。
  - **静态扫描要求**：虽 [412951382532338](https://www.facebook.com/business/help/412951382532338) 写作 *"(Strongly recommended)"*，但 Meta Ads Manager 上传校验器（[586615595196412](https://www.facebook.com/business/help/586615595196412)）与开发者排错表（[developers.facebook.com](https://developers.facebook.com/docs/app-ads/formats/playable-ad/)）均将其作为阻断项：缺失时直接报 **`Error: File missing CTA function call`** / **`Missing CTA Click Function Call`**。
  - **严禁破坏字面量**：切勿通过混淆器加密属性名，也切勿改写成 `window.FbPlayableAd?.onCTAClick` 再 `.call()`，必须保留未混淆的明文 `FbPlayableAd.onCTAClick()` 调用。
- **生命周期与宿主事件说明（重要澄清）**：
  - Meta 官方公开文档**未定义**任何类似 `gameReady`、`gameEnd`、`window.gameStart`、`window.gameClose` 或音量变更回调的专有 JS 生命周期协议。
  - 切屏暂停/恢复请直接使用标准 WebView 浏览器事件（`document.visibilitychange`、`window.pagehide`、`window.blur` / `window.focus`）管理渲染循环与音频上下文。

### 4.2 引擎无关：标准原生 HTML/JS 最小接入模板（单文件 `.html`）

以下模板严格满足 Meta 官方第一方技术要求：零外部依赖、全 Data URI 内联、竖屏响应式布局、首交互解锁音频、标准 WebView 可见性暂停，并保留明文无参 `FbPlayableAd.onCTAClick()` 调用（不内嵌任何外部商店重定向链接）：

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
  <title>Meta Playable Ad</title>
  <!-- 所有样式、脚本与媒体必须内联于单文件内，禁止任何外部资源请求或外部框架脚本 -->
  <style>
    html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #111; touch-action: none; }
    #app { position: relative; width: 100%; height: 100%; box-sizing: border-box; padding-top: env(safe-area-inset-top); padding-bottom: env(safe-area-inset-bottom); }
    #game-canvas { display: block; width: 100%; height: 100%; }
    #cta-button { position: absolute; left: 50%; bottom: max(36px, calc(env(safe-area-inset-bottom) + 20px)); transform: translateX(-50%); padding: 14px 32px; font-size: 18px; border: none; border-radius: 999px; cursor: pointer; }
  </style>
</head>
<body>
  <div id="app">
    <canvas id="game-canvas"></canvas>
    <button id="cta-button" type="button">Install Now</button>
  </div>

  <script>
    (function () {
      // 1. 内联素材示例（所有图片/音频须使用 data:...;base64,... 内联）
      var ASSETS = {
        pixelPng: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
      };

      // 2. 响应式画布尺寸同步（竖屏为主，跨分辨率自适应）
      var canvas = document.getElementById("game-canvas");
      function resizeStage() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
        canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
      }
      window.addEventListener("resize", resizeStage);
      resizeStage();

      // 3. 首交互解锁音频 + 标准 WebView 可见性暂停/恢复
      var audioUnlocked = false;
      var pageVisible = !document.hidden;

      function syncAudioAndLoop() {
        var active = pageVisible;
        var allowAudio = audioUnlocked && active;
        // 在此处将 active / allowAudio 同步到游戏主循环与音频管理器
        void allowAudio;
      }

      window.addEventListener("pointerdown", function () {
        audioUnlocked = true;
        syncAudioAndLoop();
      }, { once: true, passive: true });

      document.addEventListener("visibilitychange", function () {
        pageVisible = document.visibilityState === "visible";
        syncAudioAndLoop();
      });
      window.addEventListener("pagehide", function () {
        pageVisible = false;
        syncAudioAndLoop();
      });
      window.addEventListener("blur", function () {
        pageVisible = false;
        syncAudioAndLoop();
      });
      window.addEventListener("focus", function () {
        pageVisible = !document.hidden;
        syncAudioAndLoop();
      });

      // 4. CTA 商店跳转：保留未混淆的无参 FbPlayableAd.onCTAClick() 字面量
      function triggerCTA() {
        if (window.FbPlayableAd && typeof window.FbPlayableAd.onCTAClick === "function") {
          window.FbPlayableAd.onCTAClick();
          return;
        }
        // 仅用于本地桌面浏览器调试；正式包切勿写入硬编码外链重定向代码
        console.log("[Meta Playable] FbPlayableAd.onCTAClick() invoked in local preview.");
      }

      document.getElementById("cta-button").addEventListener("click", function () {
        audioUnlocked = true;
        syncAudioAndLoop();
        triggerCTA();
      });
    })();
  </script>
</body>
</html>
```

### 4.3 Adseed 渠道身份与运行时实践说明
- 在 Adseed 作者 SDK 中，`ctx.host.channel` 区分 `'facebook'`（单 HTML）与 `'facebook-zip'`（ZIP），二者复用同一底层 `facebook` Adapter。作品代码若需判断 Meta 平台，须同时覆盖两个值：
  ```ts
  const isMetaChannel = ctx.host.channel === 'facebook' || ctx.host.channel === 'facebook-zip'
  ```
- **工程注意（非 Meta 一手协议）**：Adseed 共享的 `createCallbackIntegration` 会在 `window` 上顺带挂载 `window.gameStart` / `window.gameClose` 作为通用兼容钩子，但这并非 Meta 容器定义的官方 API；Meta 容器下的前后台切换与暂停逻辑不能依赖宿主调用 `gameStart`/`gameClose`。同时，编译后的 Adapter 产物必须确保保留明文 `FbPlayableAd.onCTAClick()` 字面量，避免因可选链（`window.FbPlayableAd?.onCTAClick`）加 `.call()` 导致 Meta 静态扫描报缺失 CTA 函数。

---

## 5. 创意内容与交互投放准则

- **禁止自动跳转与 JavaScript 重定向（官方明文）**：
  - [412951382532338](https://www.facebook.com/business/help/412951382532338) 与 [developers.facebook.com](https://developers.facebook.com/docs/app-ads/formats/playable-ad/) 明文禁止 JavaScript 重定向，并要求仅在用户点击 CTA 时调用 `FbPlayableAd.onCTAClick()`。严禁加载完成、倒计时归零或操作达到固定次数后未经点击 CTA 强行跳转商店。
  - Meta 开发者文档同时指出 CTA 可以在试玩过程中持续展示，或在试玩结束时展示（*"The ad can display a call-to-action throughout the demo or when the demo is complete."*）。
- **无声可玩与首交互静音门控（平台 WebView 工程实践）**：
  - *证据区分*：Meta 上述公开技术规格页未单列音频静音条款，但受限于移动端 iOS WKWebView / Android WebView 自动播放策略以及信息流默认静音浏览习惯，试玩必须在首次真实用户手势前保持静音，并确保核心玩法与操作指引在完全静音下清晰可玩（允许使用简明教程与视觉/手势提示）。
- **原生顶栏与禁止自绘关闭按钮（平台容器工程实践）**：
  - *证据区分*：Meta 公开规格文档未公布具体像素级安全区数值，但线上 Meta 试玩容器顶部由宿主原生渲染应用信息栏与关闭按钮。创意严禁自绘假关闭按钮，顶部关键 HUD 与底部 CTA 应结合 `env(safe-area-inset-top)` / `env(safe-area-inset-bottom)` 预留安全留白（建议顶部至少 56px ~ 64px），并在真机预览中逐机型核验。

---

## 6. 数据上报与事件埋点

- **无创意内自定义埋点 JS 接口**：Meta 未向 Playable HTML 内部开放关卡进度或自定义交互埋点 API。
- **严禁嵌入外部统计脚本**：禁止在 HTML 中引入 Web 版 Meta Pixel（`fbevents.js`）、Google Analytics 或任何第三方打点请求——此类脚本会发起外部网络请求，直接违反 [412951382532338](https://www.facebook.com/business/help/412951382532338) 的零外部网络调用规定而导致上传失败或拒审。展示、试玩点击、CTA 点击与安装归因均由 Meta 广告容器及 App 端归因通道自动完成。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 自动化预检器（Validator）实现清单
1. **文件形态与体积分级检查**：
   - 确认为单个 `.html` 或 `.htm` 文件（`maxFileCount === 1`）。
   - 体积 `> 5,242,880 bytes`（5 MB）：报 **Error**（违反 Meta 现行 Ads Manager 上限 `File size too large`）。
   - 体积在 `2,000,000 ~ 5,242,880 bytes` 之间：报 **Warning**，提示 Meta 开发者 / Marketing API 文档仍存在 2 MB `Uploaded File Is Too Large` 阈值，建议压缩至 2 MB 以内或直接改用 `facebook-zip`（ZIP 压缩 + 拆分资源）。
2. **CTA 明文扫描**：去注释后使用正则 `\bFbPlayableAd\.onCTAClick\s*\(\s*\)` 检查必须命中无参明文调用；并用 `FbPlayableAd\.onCTAClick\s*\([^)\s][^)]*\)` 拦截错误传参。
3. **禁令 API 与外链扫描**：拦截 `mraid.js`、`XMLHttpRequest`、JavaScript 重定向赋值/方法（`location =` / `location.href =` / `location.assign(` / `location.replace(`）以及任何 `<script/link/img/audio/video/source/iframe>` 外部 `http://` / `https://` 资源引用；并对 `fetch(` / `WebSocket` / `window.open(` 给出高危告警复核。

### 7.2 官方上传错误码速查与测试工作流
Meta 官方两份排错文档（[Business Help Center 586615595196412](https://www.facebook.com/business/help/586615595196412) 与 [Meta for Developers](https://developers.facebook.com/docs/app-ads/formats/playable-ad/)）公布的常见上传报错对照：

| Ads Manager 报错（586615595196412） | Developer / API 报错 | 根因与修复动作 |
| --- | --- | --- |
| `Error: File missing CTA function call` | `Missing CTA Click Function Call` | 代码缺少明文 `FbPlayableAd.onCTAClick()` 调用（或被混淆/改写） |
| `Error: File size too large`（>5MB） | `Uploaded File Is Too Large`（>2MB） | 单 HTML 超过上限；压至 ≤2MB 或改用 `facebook-zip` |
| — | `Uploaded File Contains Redirect to External Link` | 包含 JS 重定向代码，须彻底移除 |
| `Error: This HTML file cannot be uploaded` | `Unsupported HTML For Playable Ad` | 未通过 Meta 反病毒/安全扫描，检查是否含可疑动态执行/畸形编码 |
| `Error: App not selected` | `Invalid App ID` | Ad set 未选应用或广告账户无该应用投放权限 |
| `Error: Selected objective not supported for playable ads` | `Unsupported Objective For Playable Ads` | 须选择 **App promotion**（旧称 App Installs）目标 |
| `Error: Selected placement not supported for playable ads` | `Unsupported Placement For Playable Ads` | 须选择 Meta 支持试玩的版位 |

**官方三步验收工作流**：
1. **Meta Playable Preview Tool**（[developers.facebook.com/tools/playable-preview/](https://developers.facebook.com/tools/playable-preview/)，需登录）：上传单 HTML 验证规格并通过交互点击确认 `FbPlayableAd.onCTAClick()` 正常触发。
2. **Meta Ads Manager 实时上传预检**（[adsmanager.facebook.com](https://adsmanager.facebook.com/)，步骤见 [338940216641734](https://www.facebook.com/business/help/338940216641734)）：新建 App promotion 草稿战役 -> Ad set 绑定已注册应用 -> Ad setup 选 Single image or video -> Destination 选 Playable source 上传 `.html`，在弹窗右侧预览并点击 `Refresh playable` 复检，随后配置引导视频。
3. **Meta Creative Hub 手机真机实测**（[business.facebook.com/latest/creativehub](https://business.facebook.com/latest/creativehub)）：推送预览至真机 Facebook / Instagram 客户端核验竖屏适配、首交互音频解锁、顶栏安全区与 CTA 唤起。**注意**：Meta 官方明确说明 **iPad 不支持测试试玩广告**，iOS 真机请使用 iPhone。

### 7.3 工程踩坑与提审 Checklist
- [ ] **禁止混淆或可选链改写 `FbPlayableAd.onCTAClick()`**：打包压缩器不得启用字符串加密混淆 `FbPlayableAd` / `onCTAClick`，且源码中须直接写成 `window.FbPlayableAd.onCTAClick()`（避免 `FbPlayableAd?.onCTAClick` + `.call()` 绕过静态正则匹配）。
- [ ] **严控体积并在 2 MB 临界点果断切 `facebook-zip`**：原始素材超过 ~1.4 MB 时经 Base64（+33%）即逼近 2 MB；与其极限降质，不如改投 `facebook-zip` 享受 Deflate 压缩并规避 API 2 MB 阈值。
- [ ] **彻底清理 `XMLHttpRequest` 与外链**：检查第三方引擎运行时（如图片/音频解码模块）是否暗含 `XMLHttpRequest` 字面量或默认远程 CDN 回退。
- [ ] **确认后台配套引导视频与应用权限**：提审前核对推广应用已在 Meta Business Portfolio 中注册并授权给目标广告账户，且已备齐引导视频素材。

---

## 8. 待确认边界与官方参考资料

- **已从 Meta 第一方公开技术文档直接抓取并核验（Grade A 依据）**：
  - 单文件 `.html` / `.htm` 形态、全部代码与媒体采用 Data URI / Base64 内联、零外部网络调用（明文禁 `XMLHttpRequest` 与外部动态加载）、禁用 `mraid.js` 或同类框架、禁止 JavaScript 重定向；
  - 竖屏构建并跨多屏幕分辨率响应式适配（[412951382532338](https://www.facebook.com/business/help/412951382532338)）；
  - 无参 `FbPlayableAd.onCTAClick()` CTA 协议及全部官方上传报错信息（[586615595196412](https://www.facebook.com/business/help/586615595196412)、[developers.facebook.com](https://developers.facebook.com/docs/app-ads/formats/playable-ad/)）；
  - App promotion 推广目标限制（含 Advantage+ app campaigns）、已注册应用权限要求、Facebook / Instagram Feed（含 2026 年 3 月起 Friends 标签页）/ Stories / Reels 与 Audience Network 支持版位、引导视频支持全宽高比、Audience Network 不展示引导视频、不支持 iPad 测试、Marketing API `/adplayables` 接口定义。
- **官方公开文档未明示或存在跨页差异、需以目标账户实测 / 向 Meta AM 确认的边界**：
  1. **单 HTML 2 MB vs 5 MB 跨文档差异**：Meta Business Help Center（[412951382532338](https://www.facebook.com/business/help/412951382532338)、[586615595196412](https://www.facebook.com/business/help/586615595196412)）现行标注单 HTML 上限 **5 MB**，但 [Meta for Developers](https://developers.facebook.com/docs/app-ads/formats/playable-ad/) 排错表仍写 **2 MB**（`Uploaded File Is Too Large`）；且官方未明示字节按 1024 进制还是 1000 进制计算。对于 2 MB ~ 5 MB 作品，请以目标账户 Ads Manager / Marketing API 实测为准，或优先交付 `facebook-zip`。
  2. **登录态校验工具细则**：[Meta Playable Preview Tool](https://developers.facebook.com/tools/playable-preview/)、Ads Manager 上传器与 Creative Hub 均需登录 Meta 商务账号访问，其内部静态正则细节（例如对 `window.open`、非 ASCII 文件名或特定压缩壳的拦截策略）未公开源码，临上线须在工具内实测。
  3. **音频静音、自定义关闭按钮与顶栏安全区像素值**：Meta 公开技术规格页未写明精确像素值或首交互静音条款，本文第 5 节按移动 WebView 与 Meta 容器线上通例给出建议，具体视觉遮挡需以真机预览为准。
- **第一方官方参考资料**：
  - [Meta Business Help Center — Specifications for playable ads assets](https://www.facebook.com/business/help/412951382532338)
  - [Meta Business Help Center — Troubleshoot playable assets uploads](https://www.facebook.com/business/help/586615595196412)
  - [Meta Business Help Center — Upload a playable source file](https://www.facebook.com/business/help/338940216641734)
  - [Meta for Developers — Playable Ads for Mobile Apps](https://developers.facebook.com/docs/app-ads/formats/playable-ad/)
  - [Meta for Developers — Marketing API Reference: Ad Account Adplayables](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/adplayables)
