---
channelId: facebook-zip
displayName: "Facebook · ZIP"
vendor: "Meta (Facebook / Instagram / Audience Network)"
status: active
protocolFamily: facebook-playable
campaignContext:
  placementTypes: ["in-feed-playable", "interstitial-playable", "rewarded-video-iec"]
  companionAssets:
    leadInVideoRequired: required
    thumbnailSidecarRequired: false
    notes: "在 Meta Ads Manager 的 App promotion（Marketing API: APP_INSTALLS）战役下创建 Playable Ad 时，官方要求除可玩源包外还需配套一段引导视频（Lead-in Video，支持横屏、方形与竖屏全部宽高比；Ads Manager 虽提供单图选项但官方明确不推荐）。Facebook 与 Instagram 信息流/Stories/Reels 版位先展示带 Tap to Try 提示的引导视频，点击后全屏加载试玩；Meta Audience Network 投放时不展示引导视频（直接进入试玩），但创建广告与 API /adcreatives 时仍需配置视频素材。引导视频通过独立视频槽位或 /advideos 上传，不打入也不计入本 5 MB ZIP 包。"
  testingTools:
    - name: "Meta Ads Manager — Playable Source Upload & Preview"
      url: "https://adsmanager.facebook.com/"
      usage: "官方文档明确支持的 .zip 实测入口：在 App promotion 广告创建页的 Destination -> Playable source 上传 .zip 包，实时校验 5 MB 归档上限、100 文件数上限、杀毒扫描与 FbPlayableAd.onCTAClick()，并在上传对话框旁直接交互预览（含 Refresh playable）。注意官方明确标注 iPad 不支持测试 Playable Ads，iOS 端须用手机真机测试。"
    - name: "Meta for Developers — Playable Preview Tool"
      url: "https://developers.facebook.com/tools/playable-preview/"
      usage: "Meta 开发者后台的独立试玩校验与 CTA 激活检测工具（需 Meta Business 登录）。注：Meta 2019 年官方发布博客说明当时仅支持单文件 HTML，当前登录后是否支持 .zip 需在目标账号内实测确认，ZIP 验收优先以 Ads Manager Playable Source 上传预览为准。"
delivery:
  artifactFormat: zip
  zipLayout: split-scripts
  entryFile: "index.html"
  requiredFiles: ["index.html"]
  headMeta: []
  headHostScripts: []
  rootConfigJson: null
  requiredInputs: []
  accessModes: []
packageLimits:
  officialMaxBytes: 5242880
  recommendedTargetBytes: 5000000
  sizeAccountingBasis: compressed-zip-bytes
  maxFileCount: 100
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
    visibility: "No Meta-specific JS visibility/lifecycle callback documented; use standard Page Visibility API (document.visibilitychange / document.hidden) and window pagehide/blur/focus"
    audioVolume: null
    viewport: "Standard browser window resize / orientationchange (responsive portrait layout across screen resolutions)"
creativeGuidelines:
  orientations: ["portrait"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: allowed
validatorRules:
  requiredCodePatterns:
    - "FbPlayableAd\\.onCTAClick\\s*\\("
  forbiddenCodePatterns:
    - "mraid\\.js"
    - "\\bXMLHttpRequest\\b"
    - "<script[^>]+src\\s*=\\s*[\"']https?://"
    - "<link[^>]+href\\s*=\\s*[\"']https?://"
    - "\\b(?:window|top|parent)\\.location(?:\\.href)?\\s*=(?!=)"
    - "\\b(?:window|top|parent)\\.location\\.(?:assign|replace)\\s*\\("
  notes: "核心跨文件扫描规则（Meta 官方文档明确说明 ZIP 内所有 HTML 与 JS 共享单文件约束，但 FbPlayableAd.onCTAClick() 只需调用一次）：解压 .zip 后，预检器必须将根目录 index.html 与包内所有 .js 文件的文本合并后再匹配 FbPlayableAd.onCTAClick()，严禁只扫 index.html 否则会对拆脚本包 100% 误报缺失 CTA！同时校验：(1) 压缩后 .zip <= 5,242,880 bytes（推荐 <= 5,000,000 bytes 规避十进制 5 MB 口径边界）；(2) ZIP 内文件总数 <= 100（排除 __MACOSX/.DS_Store）；(3) 根目录必须直接存在 index.html（不得外层多套目录）；(4) 建议同时校验根目录 index.html 单文件体积 <= 2,097,152 bytes（Meta for Developers 排障文档仍列出 index.html > 2MB 报错 Uploaded File Is Too Large）；(5) 相对路径引用必须指向包内存在的文件（禁止前导 / 绝对路径）；(6) 严禁 mraid.js、XMLHttpRequest、外部 http(s):// 脚本/样式/动态资源请求与任何 JS 重定向。"
reviewRedLines:
  - "压缩后 .zip 总体积超过 5 MB（官方报错 Upload Too Large）或 ZIP 内文件总数超过 100 个（官方报错 Playable asset has too many files / Uploaded Bundle Too Many SubAssets）"
  - "ZIP 一级根目录缺少 ./index.html（例如多套一层外层目录 my-ad/index.html），或子目录/脚本资源未相对 index.html 正确引用"
  - "根目录 index.html 自身文件体积超过 2 MB（Meta for Developers 排障文档明确列出 Uploaded File Is Too Large: Your single HTML file is larger than 2MB or the index.html file is larger than 2MB）"
  - "全包 HTML/JS 合并后缺失明文 FbPlayableAd.onCTAClick() 调用（官方报错 File missing CTA function call / Missing CTA Click Function Call），或在无用户点击时触发自动跳店"
  - "包内任意 HTML/JS 含 mraid.js（或同类框架）、外部网络调用（如 XMLHttpRequest 或动态外链加载）或 JavaScript 重定向代码（官方报错 Uploaded File Contains Redirect to External Link）"
  - "未在 App promotion（API: APP_INSTALLS）目标与受支持版位下投放、广告账户缺少该推广 App 权限（官方报错 App not selected / Invalid App ID），或文件未通过杀毒扫描（官方报错 This HTML file cannot be uploaded / Unsupported HTML For Playable Ad）"
evidence:
  grade: A
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Meta Business Help Center — Specifications for Playable Ads Assets"
      url: "https://www.facebook.com/business/help/412951382532338"
    - title: "Meta for Developers — Playable Ads for Mobile Apps"
      url: "https://developers.facebook.com/docs/app-ads/formats/playable-ad/"
    - title: "Meta Business Help Center — Upload a Playable Source File"
      url: "https://www.facebook.com/business/help/338940216641734"
    - title: "Meta Business Help Center — Troubleshoot Playable Assets Uploads"
      url: "https://www.facebook.com/business/help/586615595196412"
    - title: "Meta Business Help Center — About Playable Ads"
      url: "https://www.facebook.com/business/help/2138506633095259"
    - title: "Meta for Developers — Marketing API Reference: Ad Account Adplayables"
      url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/adplayables"
    - title: "Meta for Developers Blog — Introducing Playable Preview Tool"
      url: "https://developers.facebook.com/blog/post/2019/08/22/introducing-playable-preview-tool-to-validate-playable-assets/"
---

# Facebook · ZIP 渠道投放规范与工程实践（`facebook-zip`）

## 1. 渠道定位与投放版位

`facebook-zip` 是面向 **Meta 全系移动应用推广流量**的 **`.zip` 多文件压缩包**试玩广告交付格式。Meta 官方业务帮助中心明确确认：**ZIP 格式试玩包已全面支持 iOS 与 Android 的所有可玩广告版位**（`"Playable ads packaged as a zip file are supported on all placements on iOS and Android"`）。

### 1.1 为什么选择 `.zip` 格式（相比单文件 HTML）
1. **规避单文件 Base64 膨胀并利用完整 5 MB 归档配额**：`.zip` 允许将脚本、样式、图片、音频作为独立二进制/文本文件打包，避免将所有媒体都编码为 Base64 Data URI 带来的约 33% 体积膨胀，同时享受 Deflate 压缩。
2. **保持 `index.html` 轻量以规避 2 MB `index.html` 校验风险**：Meta Business Help Center（`412951382532338`）现行文档已将单 HTML 文件与 ZIP 归档的上限均写为 5 MB，但 **Meta for Developers 官方排障表（`developers.facebook.com/docs/app-ads/formats/playable-ad/`）仍明文列出错误 `Uploaded File Is Too Large`：`Your single HTML file is larger than 2MB or the index.html file is larger than 2MB`**。采用 ZIP 拆出大体积 `.js` 与媒体资源，可确保 `index.html` 远低于 2 MB，同时覆盖 Ads Manager 与 Marketing API 两条校验路径。

### 1.2 适用战役目标、投放版位与配套引导视频（`campaignContext`）
- **唯一支持的战役目标**：**App promotion（应用推广，Marketing API 为 `APP_INSTALLS`，含 Advantage+ app campaigns）**。选择其他目标将报错 `Selected objective not supported for playable ads` / `Unsupported Objective For Playable Ads`。
- **上传 ZIP 的账号前置条件**：Meta 官方上传指南（`338940216641734`）特别注明：**上传 `.zip` 文件时，广告账户必须至少拥有一个已在 Meta 注册应用的移动应用安装广告投放权限**，否则会报错 `App not selected` / `Invalid App ID`。
- **支持版位（以 Meta 2026 现行 Business Help Center 为准）**：
  - **Facebook**：Facebook Feed（官方注明自 2026 年 3 月起包含 Facebook Friends tab）、Facebook Stories、Facebook Reels；
  - **Instagram**：Instagram Feed、Instagram Stories、Instagram Reels；
  - **Meta Audience Network**：Interstitial（插屏）与 Rewarded（激励视频）。
  - *注：较早版本的 Meta for Developers 页面曾写“Instagram 版位仅展示引导视频”，而现行 2026 Meta Business Help Center（`2138506633095259`、`338940216641734`、`586615595196412`）均明确将 Instagram Feeds / Stories / Reels 列为完整可玩广告版位。*
- **强制配套引导视频（Lead-in Video）**：
  - 创建广告时需同时提供可玩源包与一段引导视频（Ads Manager 中格式选 `Single image or video`，官方明确推荐使用单个视频而非单图；视频支持横屏、方形与竖屏全部宽高比）。
  - 信息流等版位先播放带 `"Tap to Try"` 提示的引导视频，点击后进入全屏试玩；**Meta Audience Network 投放时不展示引导视频**，但创建广告或调用 Marketing API `/adcreatives` 时仍需配置 `video_id`。引导视频独立上传，不计入 5 MB ZIP 配额。
- **Marketing API 上传入口**：通过 `POST /act_{ad_account_id}/adplayables` 上传，ZIP 包使用 **`source_zip`** 参数（单文件 HTML 使用 `source` 参数），返回 `playable_asset_id` 后与 `/advideos` 返回的 `video_id` 绑定到 `/adcreatives`。

---

## 2. 交付包规格与大小口径

以下规格均直接核实自 Meta Business Help Center（`412951382532338`、`586615595196412`）与 Meta for Developers（`docs/app-ads/formats/playable-ad/`）：

- **交付物理形态**：标准 `.zip` 压缩归档。
- **根目录入口与子目录规则**：
  - **必须**在 ZIP 根目录直接包含 **`index.html`**（官方示例：`./index.html`），严禁将整个外层文件夹打包进 ZIP 导致变成 `my-playable/index.html`。
  - **允许使用子目录**：Meta 官方明确允许将其他脚本与素材放在子目录中，只要全部**相对 `index.html` 引用**即可（官方示例：文件 `./assets/splash.png` 在 `index.html` 中使用相对路径 `assets/splash.png` 引用；禁止使用以 `/` 开头的根绝对路径）。
- **包体大小与文件数口径**：
  - **压缩后 `.zip` 总大小上限**：**≤ 5 MB**（`5,242,880 bytes`；官方文案：`"Total uploaded file size (entire archive) must not exceed 5MB"` / `"Reduce the size of zip file to less than 5MB"`）。为避免十进制 5,000,000 bytes 与二进制 5,242,880 bytes 边界差异，工程推荐目标 **≤ 5,000,000 bytes**。
  - **ZIP 内文件总数上限**：**≤ 100 个文件**（官方文案：`"The number of files inside the bundle must not exceed 100"`；超限报错 `Playable asset has too many files` / `Uploaded Bundle Too Many SubAssets`）。
  - **`index.html` 自身大小与内联脚本说明（重要纠偏）**：
    - Meta 官方文档**并未公布**“单个内联 `<script>` 标签字节上限”（因此 `maxInlineScriptBytes: null`）。
    - Meta for Developers 官方排障文档明确列出 **`Uploaded File Is Too Large`：`Your single HTML file is larger than 2MB or the index.html file is larger than 2MB`**；而 Meta Business Help Center（`412951382532338`、`586615595196412`）当前仅写 HTML5/ZIP 上限 5 MB。为确保同时兼容 Ads Manager 与 Marketing API 校验，**工程上强烈建议将 ZIP 根目录 `index.html` 自身体积严格控制在 ≤ 2 MB（2,097,152 bytes）以内**——不仅拆出大型 `.js` 文件，若内联 Base64/gzip 媒体数据导致 `index.html` 超过 2 MB，也应将媒体文件拆为 ZIP 内独立相对路径资源。
  - **解压后未压缩总体积（Unpacked Total Bytes）**：Meta 公开文档未公布上限（见第 8 节待确认边界）。
- **允许的文件扩展名与文件名规则**：
  - **扩展名白名单**：Meta 公开规格未发布固定扩展名白名单（`allowedZipExtensions: null`），明确提及的文件类型包含 `.html`/`.htm`（入口须为 `index.html`）、JavaScript、CSS、图片与音频，且所有上传内容必须通过 Meta 的杀毒扫描（失败时报错 `This HTML file cannot be uploaded` / `Unsupported HTML For Playable Ad`）。
  - **文件名与字符集**：Meta 公开 Playable 文档未明文发布 ASCII-only 文件名规则；但为防止跨平台解压编码错乱与大小写路径 404，工程上强烈建议使用**纯 ASCII 小写字母/数字/短横线/下划线**命名，并剔除 macOS 打包自动生成的 `__MACOSX/` 与 `.DS_Store`（既避免浪费 100 文件名额，也避免触发异常文件扫描）。
- **严格技术禁令（官方明确要求 ZIP 内所有 HTML 与 JS 文件同样遵守）**：
  - **严禁 `mraid.js` 或同类框架**：`"Must work without mraid.js or similar frameworks."`
  - **严禁外部网络请求**：`"No external network calls are permitted. For example, 'XMLHttpRequest' is not allowed."` 且 `"No dynamic asset loading from an external network is permitted."`（所有脚本、CSS、图片、字体、音频均须自包含在 ZIP 包内）。
  - **严禁 JavaScript 重定向**：`"JavaScript redirects are not allowed."`（违规触发 `Uploaded File Contains Redirect to External Link`）。
- **参考打包布局示例（非 Meta 官方强制文件名）**：
  - 通用第三方项目常见结构：`index.html` + `js/*.js` + `assets/*`（总文件数 ≤ 100，`index.html` ≤ 2 MB，整包 `.zip` ≤ 5 MB）。
  - *Adseed 参考实现*：Adseed 当前 `facebook-zip`（`split-scripts` 布局）输出根级 `index.html`、`runtime.js`、`channel-adapter.js`、`runtime-artifact.js` 共 4 个文件；需注意若项目内联媒体导致 `index.html` 超过 2 MB，仍需关注上述 `index.html <= 2 MB` 校验风险。

---

## 3. 方向、视口与附属文件

- **屏幕方向（官方明文要求竖屏 + 响应式）**：
  - Meta 官方素材规格（`412951382532338`）明确规定：
    > `"Must be built in portrait orientation and responsive across multiple screen resolutions."`
  - ZIP 包中所有 HTML 与 JS 继承该约束，无需 `config.json` 或 `<meta name="ad.orientation">` 声明。核心试玩界面必须以 **竖屏（Portrait）** 为基准设计，并基于实时视口宽高响应式适配不同比例的移动设备（包括刘海屏与不同 DPR）。
  - *区分说明*：Meta 允许**配套引导视频（Lead-in Video）**使用横屏、方形或竖屏任意宽高比，但试玩本体规格要求为竖屏响应式。
- **附属侧车文件**：
  - ZIP 包内**无需** `config.json`、缩略图侧车或任何清单文件；唯一必需根文件为 `index.html`。
  - 引导视频、广告文案与推广 App 绑定均在 Ads Manager 广告层级或 Marketing API（`/advideos`、`/adcreatives`）独立配置。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 宿主桥接与商店跳转（官方唯一 JS API）
- **宿主注入对象**：Meta 运行时环境自动向全局注入 **`FbPlayableAd`**（无需也不能通过 `<script src="...">` 远程引入任何 SDK）。
- **CTA 跳转方法（无参调用）**：当用户主动点击试玩内的下载/安装 CTA 按钮时，调用：
  ```js
  FbPlayableAd.onCTAClick();
  ```
- **官方规则要点**：
  1. **无参数**：禁止传入 App Store / Google Play URL，商店目标完全由 Ads Manager 广告组中选择的注册应用（或 API `promoted_object.object_store_url`）决定。
  2. **ZIP 多文件单次存在即可**：Meta 官方明确说明：`"All HTML and JavaScript files must follow the same constraints as HTML5 single-file playables, although FbPlayableAd.onCTAClick() only needs to be called once."` 因此拆分到外部 `.js` 文件中调用完全合规，不必强行塞回 `index.html`。
  3. **保留明文字面量**：Meta 上传校验器静态检测缺失时会直接拒收（报错 `File missing CTA function call` / `Missing CTA Click Function Call`）。代码压缩/转译时切勿拆碎或改写为可能绕过静态扫描的动态属性访问（例如优先保留明确的 `window.FbPlayableAd.onCTAClick()` 字面量，避免仅出现 `window.FbPlayableAd?.onCTAClick` 后用 `.call()` 间接调用）。
- **生命周期与宿主事件说明（诚实边界）**：
  - Meta 官方 Playable Ads 文档**并未定义**任何生命周期上报方法（无 `ready`/`started`/`complete`/`retry`/`progress`/`endCardShown`），也**并未定义** `window.gameStart()`、`window.gameClose()` 或音量回调事件（`gameStart`/`gameClose` 属于 Mintegral 等其他渠道的回调约定，非 Meta 一手协议）。
  - 页面可见性暂停/恢复与音频管理应使用浏览器标准 API：`document.addEventListener("visibilitychange", ...)`、`window.addEventListener("pagehide", ...)` 与 `window.addEventListener("resize", ...)`。

### 4.2 引擎无关：标准原生 HTML/JS 最小接入模板（`.zip` 结构）

任何引擎或构建脚本导出 Meta `.zip` 试玩包时，可对照以下最小目录结构打包至 ZIP 根目录（总文件数 ≤ 100）：

```text
playable.zip
├── index.html          # 必须位于 ZIP 根目录，建议保持 <= 2 MB
├── playable-sdk.js     # 承载 FbPlayableAd.onCTAClick() 与标准可见性/音频管理
├── game-bundle.js      # 业务与渲染逻辑
└── assets/
    └── splash.png      # 示例子目录资源，相对 index.html 引用
```

**1. 根目录 `index.html`（相对路径加载同级脚本与子目录素材，无外部请求与 `mraid.js`）：**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
  <title>Playable Ad</title>
  <style>
    html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #111; touch-action: none; }
    #stage-wrap { position: relative; width: 100%; height: 100%; box-sizing: border-box; padding-top: env(safe-area-inset-top); }
    #game-canvas { display: block; width: 100%; height: 100%; }
    #cta-btn { position: absolute; left: 50%; bottom: 40px; transform: translateX(-50%); padding: 14px 32px; font-size: 18px; }
  </style>
</head>
<body>
  <div id="stage-wrap">
    <canvas id="game-canvas"></canvas>
    <!-- 子目录素材示例：相对 index.html 引用，禁止以 / 开头 -->
    <img id="splash-logo" src="assets/splash.png" alt="" hidden>
    <button id="cta-btn" type="button">Install Now</button>
  </div>
  <script src="./playable-sdk.js"></script>
  <script src="./game-bundle.js"></script>
</body>
</html>
```

**2. 根目录 `playable-sdk.js`（纯 Meta 一手协议，不含 `window.open` / `window.location` 外跳，不含 `gameStart`/`gameClose`）：**
```js
(function () {
  var audioUnlocked = false;
  var pageVisible = !document.hidden;

  function syncMediaState() {
    var shouldPlayAudio = audioUnlocked && pageVisible;
    if (window.__GAME_ENGINE__ && typeof window.__GAME_ENGINE__.setAudioEnabled === "function") {
      window.__GAME_ENGINE__.setAudioEnabled(shouldPlayAudio);
    }
  }

  window.addEventListener("pointerdown", function () {
    audioUnlocked = true;
    syncMediaState();
  }, { once: true, passive: true });

  document.addEventListener("visibilitychange", function () {
    pageVisible = document.visibilityState === "visible";
    syncMediaState();
  });

  window.addEventListener("pagehide", function () {
    pageVisible = false;
    syncMediaState();
  });

  // 仅在真实用户点击 CTA 时调用；明文保留 FbPlayableAd.onCTAClick() 供 Meta 校验器识别
  // 严禁在回退分支写入 window.open("https://...") 或 window.location 重定向，避免触发外部重定向拒审
  window.triggerMetaInstall = function () {
    if (window.FbPlayableAd && typeof window.FbPlayableAd.onCTAClick === "function") {
      window.FbPlayableAd.onCTAClick();
      return;
    }
    if (typeof console !== "undefined" && typeof console.info === "function") {
      console.info("[Meta Playable] FbPlayableAd.onCTAClick() invoked in local preview.");
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("cta-btn");
    if (btn) {
      btn.addEventListener("click", function () {
        audioUnlocked = true;
        window.triggerMetaInstall();
      });
    }
  });
})();
```

### 4.3 Adseed 作品内渠道感知参考
在 Adseed 体系中，`facebook`（单 HTML）与 `facebook-zip`（ZIP）共用底层 `facebook` Adapter，但运行时只读标识 `ctx.host.channel` 在本包下精确等于 **`'facebook-zip'`**。作者若需对 Meta 两个形态统一做渠道判断，需同时匹配：
```ts
const isMeta = ctx.host.channel === 'facebook' || ctx.host.channel === 'facebook-zip'
```

---

## 5. 创意内容与交互投放准则

- **严禁无交互自动重定向（官方硬规）**：Meta 官方明确禁止任何 JavaScript 自动重定向（`"JavaScript redirects are not allowed"`），`FbPlayableAd.onCTAClick()` 仅应在用户主动点击 CTA 按钮时调用。试玩过程中或结束页均可展示 CTA（`"The ad can display a call-to-action throughout the demo or when the demo is complete"`）。
- **无声可玩与音频管理（工程实践 + WebView 策略）**：Meta 公开规格页要求音频素材全部自包含在包内，未单独公布“首交互前必须静音”的文字条款；但受限于 iOS WKWebView / Android WebView 自动播放限制与广告体验，工程上应在首次真实用户交互前保持静音、配合清晰视觉引导，并在 `visibilitychange` 隐藏或 `pagehide` 时立即停止音频，防止试玩关闭后声音残留。
- **系统关闭按钮与安全区**：Meta 在全屏试玩容器中由原生客户端提供关闭入口与广告标识，且无 MRAID `useCustomClose` 接口，创意**不得自绘关闭按钮**（亦不可放置误导性的虚假关闭图标）。Meta 公开规格未公布具体顶栏安全像素数值，建议结合 `env(safe-area-inset-top)` 为顶部预留充足留白，并在 Ads Manager 预览及手机真机上核验是否被系统顶栏遮挡。
- **引导手势**：Meta 公开试玩规格文档未禁止引导手势（Tutorial Hand），正常玩法教学提示可用，同时须遵守 Meta Advertising Standards，不得误导点击。

---

## 6. 数据上报与事件埋点

- **无试玩内自定义埋点 JS API**：Meta 官方文档仅提供 `FbPlayableAd.onCTAClick()`，未公布任何关卡进度、试玩时长或自定义事件 JS 上报接口。
- **严禁外链统计探针**：基于 `"No external network calls are permitted"` 与 `"XMLHttpRequest is not allowed"` 硬规，严禁在 ZIP 内任何 `.html` 或 `.js` 文件中嵌入 Meta Pixel、App Events HTTP 请求、`navigator.sendBeacon` 外发或任何第三方统计脚本/像素。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 官方上传报错对照表（直接取自 Meta 官方文档）
| Ads Manager 报错（`586615595196412`） | Meta for Developers 报错（`playable-ad/`） | 官方原因与修复动作 |
| --- | --- | --- |
| `Error: File size too large` | `Upload Too Large` | `.zip` 文件超过 5 MB，压缩至 5 MB 以下 |
| — | `Uploaded File Is Too Large` | 单文件 HTML 或 ZIP 内 `index.html` 超过 2 MB，缩小 `index.html`（拆出 JS 与媒体资源） |
| `Error: Playable asset has too many files` | `Uploaded Bundle Too Many SubAssets` | ZIP 内包含超过 100 个文件，精简并剔除 `__MACOSX`/`.DS_Store` |
| `Error: File missing CTA function call` | `Missing CTA Click Function Call` | 缺少 `FbPlayableAd.onCTAClick()` 调用 |
| — | `Uploaded File Contains Redirect to External Link` | 至少一个文件包含 JavaScript 重定向代码，移除重定向/外链跳转 |
| `Error: This HTML file cannot be uploaded` | `Unsupported HTML For Playable Ad` | 未通过 Meta 杀毒扫描（Anti-virus scan failed） |
| `Error: App not selected` | `Invalid App ID` | 未选择推广应用或广告账户无该应用投放权限 |
| `Error: Selected objective not supported for playable ads` | `Unsupported Objective For Playable Ads` | 战役目标不是 `App promotion`（`APP_INSTALLS`） |
| `Error: Selected placement not supported for playable ads` | `Unsupported Placement For Playable Ads` | 勾选了不支持 Playable Ads 的版位 |

### 7.2 自动化预检器（Validator）实现要点
1. **归档结构与体积检查**：校验压缩后 `.zip <= 5,242,880 bytes`（超 `5,000,000 bytes` 建议报 Warning）；遍历非目录 Entry 总数 `<= 100`；确认存在根路径 `index.html`（严禁 `folder/index.html`）；建议对 `index.html` 单文件超 `2,097,152 bytes`（2 MB）给出强告警或阻断提示。
2. **跨文件代码聚合扫描（核心防误报）**：Meta 官方明确说明 ZIP 内 `FbPlayableAd.onCTAClick()` 只需出现一次且可位于独立 `.js` 文件中。预检器解压 ZIP 后必须将根目录 `index.html` 与所有 `.js` 文件解码拼接后再检查：
   - 必须匹配 `FbPlayableAd\.onCTAClick\s*\(`；
   - 严禁匹配 `mraid\.js`、`\bXMLHttpRequest\b`、外链 `<script src="http(s)://">` / `<link href="http(s)://">` 以及 `(window|top|parent).location(.href)? =` / `.assign(` / `.replace(`（注意不要误伤只读的 `window.location.search`）。
3. **相对路径完整性校验**：解析 `index.html`（及 CSS）中的本地资源引用，确认均相对 `index.html`（无前导 `/`），且目标文件在 ZIP Entry 集合中按精确大小写存在。

### 7.3 本地与官方测试方法
1. **本地验证使用静态 HTTP 服务**：解压后在根目录运行本地静态服务（如 `npx serve .` 或 `python3 -m http.server`）验证相对路径与交互，避免 `file://` 协议下的跨域/模块加载限制。
2. **Meta Ads Manager 实测（ZIP 首选官方入口）**：在 App promotion 广告创建页的 `Destination -> Playable source -> Upload playable asset` 上传 `.zip`，确认无上述上传报错，并在右侧内置预览中点击 `Refresh playable` 与 CTA 交互。
3. **移动端真机测试注意事项**：Meta 官方文档明确说明 **iPad 不支持测试 Playable Ads**（`"iPads are not supported for testing playable ads. When testing iOS devices, use a mobile device."`），iOS 端验收必须使用 iPhone 真机。
4. **Playable Preview Tool**：`https://developers.facebook.com/tools/playable-preview/` 需 Meta Business 账号登录；其 2019 年官方发布说明仅支持 HTML 文件，测试 `.zip` 前请以 Ads Manager 实际上传预览为准。

### 7.4 提审自检 Checklist
- [ ] `unzip -l playable.zip` 显示根级直接存在 `index.html`，无外层嵌套文件夹，无 `__MACOSX/` 与 `.DS_Store`。
- [ ] `.zip` 文件总大小 ≤ 5 MB（推荐 ≤ 5,000,000 bytes），总文件数 ≤ 100，且根目录 `index.html` 自身 ≤ 2 MB。
- [ ] 至少一个 HTML 或 JS 文件保留未混淆的明文 `FbPlayableAd.onCTAClick()` 调用（绑定在真实用户点击上），无 `mraid.js`、`XMLHttpRequest`、外链请求或 JS 重定向。
- [ ] 所有子目录与脚本资源均通过相对 `index.html` 的路径引用，且竖屏下在不同屏幕比例正常缩放。
- [ ] 已准备配套引导视频（Lead-in Video），且目标广告账户已绑定并获权推广目标 App。

---

## 8. 待确认边界与官方参考资料

### 8.1 已核实事实 vs 待确认边界
- **已直接从 Meta 一手公开文档核实（Grade A 依据）**：
  - `.zip` 格式全量支持 iOS / Android 所有可玩广告版位（FB/IG Feeds、Stories、Reels 与 Meta Audience Network），仅限 `App promotion`（`APP_INSTALLS`）目标；
  - 根级 `./index.html`、允许子目录与相对路径引用、总上传 `.zip` 体积 ≤ 5 MB、包内总文件数 ≤ 100、Developer 排障文档明文列出 `index.html > 2 MB` 报错 `Uploaded File Is Too Large`；
  - 唯一官方 CTA API 为无参 `FbPlayableAd.onCTAClick()`（ZIP 内跨 HTML/JS 只需出现一次），商店地址由平台广告配置决定；
  - 禁止 `mraid.js` 或同类框架、禁止外部网络调用（官方明文点名 `XMLHttpRequest`）与外部动态资源加载、禁止 JavaScript 重定向、须通过杀毒扫描；
  - 试玩本体要求竖屏且多分辨率响应式；配套引导视频支持横/方/竖全部宽高比（Audience Network 投放时不展示引导视频）；iPad 不支持测试 Playable Ads。
- **公开文档未明确或受登录墙限制的边界（需通过 Ads Manager 实测或向 Meta AM 确认）**：
  1. **ZIP 解压后未压缩总字节数上限**：Meta 公开文档未公布 unpacked bytes 上限，仅限定压缩后上传归档 ≤ 5 MB；对高压缩比大体积文本/资源包建议在目标账户 Ads Manager 实测。
  2. **`index.html` 2 MB 上限在现行 Ads Manager UI 与 Marketing API 的一致性**：Meta Business Help Center（`412951382532338`、`586615595196412`）现行页面已统一写 5 MB，而 Meta for Developers（`playable-ad/`）仍保留 `index.html > 2MB` 报错说明；在未向 AM 确认当前网关是否完全放宽前，工程上应坚持 `index.html <= 2 MB`。
  3. **ZIP 内部允许的文件扩展名白名单与非 ASCII 文件名限制**：官方公开文档未公布精确白名单或字符集限制，仅要求通过杀毒扫描；建议只包含常规 Web 静态资源并采用 ASCII 小写路径。
  4. **独立 Playable Preview Tool（`developers.facebook.com/tools/playable-preview/`）对 `.zip` 的支持现状**：工具页受 Meta Business 登录保护，2019 年官方博客注明当时仅支持 HTML 文件，需登录后实测。
  5. **系统顶栏关闭控件的具体安全像素高度与首交互前静音条款**：官方公开规格未给出固定像素值（如 `56px`）或音频静音 JS 约束，需结合 `env(safe-area-inset-top)` 与手机真机预览确认。

### 8.2 官方参考资料
- [Meta Business Help Center — Specifications for Playable Ads Assets](https://www.facebook.com/business/help/412951382532338)
- [Meta for Developers — Playable Ads for Mobile Apps](https://developers.facebook.com/docs/app-ads/formats/playable-ad/)
- [Meta Business Help Center — Upload a Playable Source File](https://www.facebook.com/business/help/338940216641734)
- [Meta Business Help Center — Troubleshoot Playable Assets Uploads](https://www.facebook.com/business/help/586615595196412)
- [Meta Business Help Center — About Playable Ads](https://www.facebook.com/business/help/2138506633095259)
- [Meta for Developers — Marketing API Reference: Ad Account Adplayables](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/adplayables)
- [Meta for Developers Blog — Introducing Playable Preview Tool](https://developers.facebook.com/blog/post/2019/08/22/introducing-playable-preview-tool-to-validate-playable-assets/)
