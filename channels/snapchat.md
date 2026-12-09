---
channelId: snapchat
displayName: Snapchat
vendor: "Snap Inc. (Snapchat Ads Manager)"
status: active
protocolFamily: snapchat-playable
campaignContext:
  placementTypes: ["in-feed-playable", "interstitial-playable"]
  companionAssets:
    leadInVideoRequired: required
    thumbnailSidecarRequired: false
    notes: "在 Snapchat Ads Manager 创建 App Promotion（应用推广）广告时，App Playables 不能裸投 HTML5，而是作为试玩附件（Playable Asset，Marketing API 为 media type PLAYABLE / playable_media_id）挂载到 Single Image or Video Ads、Story Ads 或 AR Ads 之下。后台必须先提供主广告视觉素材（Top Snap 9:16 竖屏视频或图片：推荐 1080x1920 px、图片最低 720x1280 px 且 <= 5 MB 自动转为 5 秒视频、视频 MP4/MOV H.264 <= 1 GB 且 3-180 秒），以及 App Install 附件所需的正方形 PNG 应用图标（200x200 至 2000x2000 px、无边框/留白）；若投放 Story Ads 的 Discover Feed/自动版位还需上传 Tile 素材（360x600 px PNG <= 2 MB + 993x284 px 透明 PNG Logo）。用户在主广告画面点击居中的“Try It Out”CTA 贴纸（playable_call_to_action: TRY_IT_OUT）后进入全屏试玩体验；所有主视觉与图标均在后台或 Marketing API 独立上传，不打入 Playable .zip 包内。"
  testingTools:
    - name: "Snapchat Ads Manager — Creative Library & Snapcode Preview"
      url: "https://ads.snapchat.com/"
      usage: "登录 Snapchat Ads Manager，在 Create Ads（App Promotion -> Ad Creatives -> Playable Asset）上传 .zip 完成结构与大小校验；广告过审后在 Creative Library 打开创意详情，等待约 5 分钟激活生成的 Snapcode（有效期 7 天，过期可重新生成；Dynamic Ads 暂不支持），使用手机 Snapchat App 相机对准屏幕长按扫描即可在真机容器内试玩并验证 CTA 跳转。"
    - name: "Snap Marketing API — Playable Media Upload & Snapcode / Hosted Preview"
      url: "https://developers.snap.com/api/marketing-api/Ads-API/creatives#get-snapcode-preview-for-a-creative"
      usage: "通过 POST /v1/media/{media_id}/upload（type=PLAYABLE）上传 .zip 并绑定到 APP_INSTALL Creative 的 app_install_properties.playable_media_properties，随后调用 GET /v1/creatives/{creative_id}/snapcode 获取 7 天有效的 Snapcode 图片（snapcode_link）或构造官方托管预览页 https://ad-preview.snapchat.com/?creative_id=... 进行校验。"
delivery:
  artifactFormat: zip
  zipLayout: single-html
  entryFile: "index.html"
  requiredFiles: ["index.html", "config.json"]
  headMeta: []
  headHostScripts: []
  rootConfigJson:
    orientation: 1
  requiredInputs: []
  accessModes: []
packageLimits:
  officialMaxBytes: 5242880
  recommendedTargetBytes: 5000000
  sizeAccountingBasis: compressed-zip-bytes
  maxFileCount: null
  maxInlineScriptBytes: null
  allowedZipExtensions: null
  externalNetworkAllowed: false
  allowedExternalUrls: []
runtimeContract:
  adseedAdapterId: snapchat
  sdkDependencyMode: host-provided
  remoteSdkUrl: null
  expectedGlobals: ["ScPlayableAd"]
  ctaMethod: "window.ScPlayableAd.onCTAClick()"
  storeUrlSource: platform-backend
  lifecycleSignals:
    ready: null
    started: null
    complete: null
    retry: null
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "document visibilityState"
    audioVolume: null
    viewport: "window resize + host container bounds"
creativeGuidelines:
  orientations: ["portrait"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: allowed
validatorRules:
  requiredCodePatterns:
    - "\\bScPlayableAd\\??\\.onCTAClick\\b"
  forbiddenCodePatterns:
    - "mraid\\.js"
    - "\\bmraid\\.open\\b"
    - "\\b(?:window\\.|top\\.|self\\.)?location(?:\\.href)?\\s*=(?!=)|\\b(?:window\\.|top\\.|self\\.)?location\\.(?:replace|assign)\\s*\\("
  notes: "Snapchat 预检四项硬指标：(1) 压缩后 .zip <= 5,242,880 bytes（建议 <= 5,000,000 bytes 兼容十进制 5 MB 口径）；(2) 严格零目录扁平根目录校验——官方 Marketing API 明确禁止 ZIP 内存在任何目录结构，遍历所有非空 ZIP Entry 严禁包含路径分隔符 '/'（拦截一切嵌套子目录与 __MACOSX/），且根目录必须同时包含 index.html 与 config.json；(3) 解析根目录 config.json 为合法 JSON，校验方向字段值为 1（行业通用键名为 orientation: 1，竖屏独占；写 0 或 2 一律报错）；(4) 扫描入口 HTML/同级脚本确认包含 ScPlayableAd.onCTAClick（兼容可选链 ScPlayableAd?.onCTAClick），并阻断 mraid.js、mraid.open、JS 重定向（location 赋值 / replace / assign）及外部 HTTP/HTTPS 资源请求。"
reviewRedLines:
  - "ZIP 包内包含任何目录结构（包括外层包裹文件夹、assets/ 子目录或 macOS 隐式生成的 __MACOSX/），违反 Snap Marketing API 明确要求的零目录扁平根级结构"
  - "压缩后 .zip 文件超过 5 MB（5,242,880 bytes；建议工程控制在 5,000,000 bytes 以内）"
  - "作品非竖屏布局，或根目录缺少合法 config.json / 方向字段值未设为 1（Snapchat App Playables 官方仅支持竖屏 Portrait）"
  - "混入 mraid.js / mraid.open 依赖（历史 PlayCanvas 旧方案或通用 MRAID 模板常见错配），或未在用户点击 CTA 时调用 ScPlayableAd.onCTAClick()"
  - "运行时发起任何外部 HTTP/HTTPS 网络请求、通过外部网络动态加载素材，或包含 JavaScript 自动重定向代码"
evidence:
  grade: A
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Snapchat Business Help Center — App Playables"
      url: "https://businesshelp.snapchat.com/s/article/app-playables?language=en_US"
    - title: "Snap Marketing API — Upload Media (PLAYABLE)"
      url: "https://developers.snap.com/api/marketing-api/Ads-API/media#upload-media---playable"
    - title: "Snap Marketing API — Creatives (Playable Media Properties & Snapcode Preview)"
      url: "https://developers.snap.com/api/marketing-api/Ads-API/creatives#playable-media-properties"
    - title: "Snapchat Business Help Center — Preview an Ad by Scanning a Snapcode"
      url: "https://businesshelp.snapchat.com/s/article/scan-ad-snapcode?language=en_US"
    - title: "Snapchat Business Help Center — Single Image or Video Specifications"
      url: "https://businesshelp.snapchat.com/s/article/top-snap-specs?language=en_US"
    - title: "Snapchat Business Help Center — App Install Specifications"
      url: "https://businesshelp.snapchat.com/s/article/specs-app-install?language=en_US"
    - title: "Snapchat Business Help Center — Safe Zones for Ads on Snapchat"
      url: "https://businesshelp.snapchat.com/s/article/safe-zones?language=en_US"
    - title: "Snapchat Business Help Center — Story Ad Specifications"
      url: "https://businesshelp.snapchat.com/s/article/story-ad-specs?language=en_US"
    - title: "Snapchat Business Help Center — Ad Specifications and Guidelines"
      url: "https://businesshelp.snapchat.com/s/topic/0TO0y000000YVcgGAG/ad-specifications-and-guidelines?language=en_US"
---

# Snapchat 渠道投放规范与工程实践（`snapchat`）

## 1. 渠道定位与投放版位

Snapchat（Snap Inc.）在北美、西欧及中东高 ARPU 市场（尤其是沙特、阿联酋等 GCC 国家）的年轻移动玩家群体中拥有高独占触达率。其自助投放体系下的 **App Playables（应用可试玩广告）** 协议精简清晰，但具备两条极具辨识度的官方硬约束：**全站强制竖屏独占（Portrait Mode Only，方向值 `1`）** 与 **零目录扁平根级 ZIP（禁止任何子目录结构）**。

### 1.1 投放目标、广告格式与后台配套素材（`campaignContext`，官方已核实）
- **适用推广目标与竞价（GBB）**：Snapchat Ads Manager 中的 **App Promotion（应用推广）** 目标，官方支持以 **App Install（应用安装）** 或 **App Purchase（应用内购买）** 作为目标竞价（Goal-Based Bids）。
- **支持的广告格式与触发入口**：
  - App Playable 作为试玩附件（Ads Manager 称 *Playable Asset*；Marketing API 对应 `Media` 类型 `PLAYABLE` 与 `APP_INSTALL` Creative 下 `app_install_properties.playable_media_properties`）挂载于：**Single Image or Video Ads（单图或视频广告）**、**Story Ads（故事广告）** 或 **AR Ads（AR 广告）**。
  - **用户触发方式**：主广告画面居中展示 **“Try It Out（立即试用）”** 贴纸 CTA（Marketing API 必填 `playable_call_to_action: "TRY_IT_OUT"`），用户点击该贴纸后无需离开 Snapchat 即可全屏进入 Playable 试玩体验；底部同时保留应用安装卡片（iOS SKAN 广告组支持 Apple SKOverlay）。
- **后台必填配套素材（均独立上传，不打入 Playable `.zip`）**：
  1. **主广告视觉（Top Snap — Single Image or Video）**：
     - 画布与比例：推荐 **`1080 × 1920 px`**，严格 **`9:16`** 竖屏（SAR `9:16` / DAR `9:16` / PAR `1:1`）；图片最低分辨率 **`720 × 1280 px`**。
     - 视频规格：`.mp4` 或 `.mov`（H.264 编码），大小 **`≤ 1 GB`**，时长 **`3 ~ 180` 秒**（不足 3 秒自动循环补足 3 秒）；视频音频需双声道平衡、目标响度 **`-16 LUFS`**、PCM/AAC 编码、`≥ 192 kbps`、16/24-bit。
     - 图片规格：`.jpg` 或 `.png`（仅 Ads Manager），大小 **`≤ 5 MB`**（系统自动转为 5 秒视频素材）。
     - 文案上限：Brand Name 最多 **32 字符**（含空格，须与付费广告主一致且不得与 Headline 相同），Headline 最多 **34 字符**（含空格，不得全大写）。
  2. **App Install 附件图标与归因配置**：
     - **App Icon**：正方形 **PNG**，尺寸 **`200 × 200 px` 至 `2000 × 2000 px`**，不得带边框或留白（no borders or padding）。
     - 须配置 iOS App Store 数字 ID 与 Google Play 包名 ID，并接入 Snap 认可的 MMP（Adjust、AppsFlyer、Branch、Kochava、mParticle、Singular、Tenjin）或 Snap Conversions API（CAPI）。
  3. **Story Ads 发现页磁贴（可选，视版位而定）**：若挂载于 Story Ads 且勾选 Automatic 或 Discover Feed 版位，还需提供 `993 × 284 px` 透明背景 PNG Logo、`360 × 600 px`（`≤ 2 MB`、`≤ 8-bit`）PNG 磁贴图及最多 55 字符 Headline（仅内容间插播时无需磁贴）。

---

## 2. 交付包规格与大小口径

- **交付物理形态**：标准 **`.zip` 压缩归档**（【官方已核实】Business Help Center + Snap Marketing API）。
- **严格零目录扁平根目录（No Directory Structure Allowed，官方已核实）**：
  - Business Help Center 要求一级目录下主 HTML 文件必须命名为 **`index.html`**，且一级目录必须包含 **`config.json`**。
  - Snap Marketing API（`Creatives -> Playable Resources`）进一步给出硬性禁令：**"There cannot be any directory structure within the zip file, both the index.html and the config.json should be at first directory level."**（ZIP 内**严禁存在任何目录结构**）。
  - **推荐工程布局（`single-html` + `config.json`）**：将引擎运行时、Snapchat 适配代码与全部 Base64 媒体资源内联进单个自包含 `index.html`，与 `config.json` 并列置于 ZIP 根目录，整个归档仅有 **2 个根级文件、0 个子目录**，彻底规避目录嵌套或 macOS 自动注入 `__MACOSX/` 导致的上传驳回：
    ```text
    snapchat-playable.zip
    ├── index.html      # 全内联自包含主入口 HTML
    └── config.json     # 根目录方向配置文件 {"orientation": 1}
    ```
  - 若第三方引擎拆分外置脚本/静态资源，也必须把所有文件平铺于 ZIP 一级根目录（严禁创建 `assets/`、`js/` 等任何子目录），并剔除 `__MACOSX/`、`.DS_Store` 等隐藏项。
- **大小计算口径（官方已核实）**：
  - 官方上限为 **`.zip` 文件 ≤ 5 MB**（`5,242,880 bytes`；Snap Marketing API `Upload Media - Playable` 明确标明 `File type: ZIP`、`File size: 5 MB max size`，接口按上传 `.zip` 文件的 `file_size_in_bytes` 计费校验）。
  - 因官方文档未明示按二进制 `5 MiB`（`5,242,880 B`）还是十进制 `5 MB`（`5,000,000 B`）截断，工程目标建议严格控制在 **`≤ 5,000,000 bytes`**。
- **文件数量、扩展名与文件名规则**：
  - Snapchat 公开官方文档**未公布**明确的文件数上限、ZIP 扩展名白名单或文件名字符集限制（`maxFileCount: null`、`allowedZipExtensions: null`）。出于跨系统解压稳定性，工程上建议仅使用纯 ASCII 字母/数字/下划线/短横线命名，避免中文、空格与特殊字符。
- **严格技术禁令（官方已核实）**：
  - **禁止依赖 `mraid.js`**：`Asset shouldn't require mraid.js.`；不得引入 `<script src="mraid.js">` 或等待 MRAID ready 事件。
  - **禁止 JS 重定向**：`Asset can't contain any JS redirect.`；严禁使用 `window.location` 赋值、`location.replace()` / `location.assign()` 等页面跳转。
  - **零外部网络请求**：`No dynamic asset loading through external network is permitted.` 且 `Playable Ad must not make any external http requests.`；禁止一切远程 CDN 资源加载、`fetch`、`XMLHttpRequest`、远程字体或第三方统计像素。

---

## 3. 方向、视口与附属文件

- **强制竖屏独占（Portrait Mode Only）与 `config.json`（官方已核实方向值）**：
  - Business Help Center 明确规定：**Display Requirements: Portrait mode**，且一级目录必须包含 `.json` 格式的 `config.json`，包含可试玩广告的横竖屏适配方向字段，**值必须为 `1`（仅支持竖屏 / only portrait supported）**。
  - 行业通用与 Ads Manager 实际投放使用的 `config.json` 内容为：
    ```json
    {
      "orientation": 1
    }
    ```
    > **证据边界与易混淆提醒**：
    > 1. Snapchat 公开的 Business Help Center 与 Marketing API 文档确认了文件名 `config.json`、一级目录位置、`.json` 格式以及方向值必须为 `1`，但公开正文**未直接给出 JSON 代码块打印键名**；行业主流试玩打包工具（如 `smoudjs/playable-scripts`、PlayableKit 等）与线上投放均使用 `"orientation": 1`。
    > 2. 切勿照搬 Bigo Ads 默认的 `{"orientation": 0}` 或 TikTok 的 `{"playable_orientation": 0}`；Snapchat 仅支持竖屏值 **`1`**。
- **横屏项目的创作与预检建议**：
  - 若原始试玩仅针对 `16:9` 横屏排版，强行以竖屏 `orientation: 1` 导出会导致画面严重裁切、黑边或审核驳回；导出端在检测到项目缺少 `9:16` 竖屏适配时应对 `snapchat` 渠道给出明确预警。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 `ScPlayableAd` 宿主跳转合同（官方已核实）
- **宿主自动注入对象**：Snapchat 客户端 WebView 原生注入全局对象 **`window.ScPlayableAd`**，包内无需也不能引入任何远程 SDK 脚本或 `mraid.js`。
- **唯一官方商店跳转调用**：当用户点击试玩内 CTA 按钮时，执行无参调用：
  ```js
  window.ScPlayableAd.onCTAClick();
  ```
  - **平台后台决定商店地址**：`onCTAClick()` 不接收任何参数，Snapchat 客户端根据设备平台（iOS / Android）自动打开广告主在 Ads Manager / Marketing API 中绑定的 App Store（或 SKOverlay）或 Google Play 页面。
  - **无额外官方生命周期 API**：Snapchat 公开文档未定义 `gameReady`、`gameComplete`、`audioVolume` 等宿主回调或上报函数；页面前后台切换与视口变化沿用标准浏览器 `document.visibilityState` 与 `window` `resize` 事件。

### 4.2 引擎无关：标准原生 HTML/JS 最小接入模板

任意引擎或打包脚本均可按以下两个根级文件产出零目录、零外部请求的合规 Snapchat App Playable `.zip` 包：

**1. 根目录 `config.json`：**
```json
{
  "orientation": 1
}
```

**2. 根目录 `index.html`：**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
  <title>Snapchat Playable</title>
  <!-- 自包含竖屏试玩包：严禁引入外部脚本、远程资源或发起外部 HTTP/HTTPS 请求 -->
  <style>
    html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #000; touch-action: none; }
    #stage-root {
      position: relative;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      padding-top: max(56px, env(safe-area-inset-top));
      padding-bottom: max(64px, env(safe-area-inset-bottom));
    }
    #cta-btn { position: absolute; left: 50%; bottom: 72px; transform: translateX(-50%); padding: 14px 36px; font-size: 18px; }
  </style>
</head>
<body>
  <div id="stage-root">
    <canvas id="game-canvas"></canvas>
    <button id="cta-btn" type="button">Install Now</button>
  </div>

  <script>
    (function () {
      // 1. 首交互前静音（移动端 WebView 工程最佳实践）+ 页面可见性暂停/恢复
      var userInteracted = false;
      var docVisible = document.visibilityState !== "hidden";

      function updateAudioAndLoop() {
        var enableAudio = userInteracted && docVisible;
        // 同步控制游戏引擎主音量与主循环挂起状态
        void enableAudio;
      }

      window.addEventListener("pointerdown", function () {
        userInteracted = true;
        updateAudioAndLoop();
      }, { once: true, passive: true });

      document.addEventListener("visibilitychange", function () {
        docVisible = document.visibilityState === "visible";
        updateAudioAndLoop();
      });

      // 2. 竖屏视口尺寸重算（适配 9:16 / 19.5:9 等全面屏）
      function handleResize() {
        var width = window.innerWidth || document.documentElement.clientWidth;
        var height = window.innerHeight || document.documentElement.clientHeight;
        // 更新竖屏 Canvas 分辨率与安全区锚点
        void width;
        void height;
      }
      window.addEventListener("resize", handleResize);
      handleResize();

      // 3. CTA 点击出口：仅在用户主动点击时调用无参 ScPlayableAd.onCTAClick()
      function onInstallClick() {
        if (window.ScPlayableAd && typeof window.ScPlayableAd.onCTAClick === "function") {
          window.ScPlayableAd.onCTAClick();
          return;
        }
        // 生产包内不硬编码外部商店链接，普通浏览器本地预览时仅输出调试日志
        if (typeof console !== "undefined" && typeof console.info === "function") {
          console.info("[Snapchat Playable Preview] ScPlayableAd.onCTAClick() invoked");
        }
      }

      document.getElementById("cta-btn").addEventListener("click", function () {
        userInteracted = true;
        onInstallClick();
      });
    })();
  </script>
</body>
</html>
```

---

## 5. 创意内容与交互投放准则

- **区分「前置 Top Snap 安全区」与「Playable WebView 安全区」**：
  - **前置主视觉（Top Snap）安全区（官方已核实）**：`App Install Specifications` 指出应避免将关键元素置于 `1080 × 1920` 画面的 **顶部 `150px` 与底部 `330px`**；更新后的统一版位规范 `Safe Zones for Ads on Snapchat`（覆盖 Stories、Spotlight、Commercials）进一步要求避开 **顶部 `10%`、左右各 `6%`、底部 `35%`**（含扩展叠加层/动态 CTA 变体时底部达 **`45%`**、底栏导航占 **`15%`**），同时注意画面中心会被 **“Try It Out”** 贴纸覆盖；提审前可在 Ads Manager 中开启 **Safe Zone toggle** 核对。
  - **Playable WebView 内安全区（工程经验，官方未公布独立像素值）**：试玩全屏展开后，顶部存在状态栏/刘海与宿主关闭控件，底部存在 Home Indicator。建议通过 `env(safe-area-inset-*)` 并在顶部预留至少 `56px ~ 72px`、底部预留 `64px ~ 80px`，最终效果以 Snapcode 真机预览为准。
- **首屏直入玩法与音频策略**：
  - 用户已点击 “Try It Out” 主动进入试玩，应 0 延迟呈现核心交互；Snapchat 公开的 App Playables 文档**未单独明文规定**试玩音频静音规则，但遵循移动端 WebView 自动播放限制与行业惯例，默认静音并在首次用户触摸后解锁音频最为稳妥。
- **严禁自动重定向与伪造原生/关闭 UI**：
  - 官方明文禁止一切 JS 自动重定向，CTA 跳转仅允许由用户显式点击触发 `ScPlayableAd.onCTAClick()`。
  - Snapchat 通用广告限制（`Single Image or Video Restrictions`）禁止在创意中仿造 Snapchat 原生 UI 元素或误导性交互；关闭试玩由宿主容器接管，不得在 HTML 内绘制伪造关闭按钮（`X`）或跳过按钮。

---

## 6. 数据上报与事件埋点

- **官方报表核心指标（官方已核实）**：Snapchat Ads Manager 原生上报 **CTA Clicks（CTA 点击数）** 与 **Playables Playtime（可试玩时长）**，以及其他标准广告投放指标；App Install / App Purchase 转化归因由后台配置的 MMP 或 Snap CAPI 完成。
- **无试玩内自定义埋点 JS 接口**：Snapchat 未开放供 HTML5 主动上报关卡事件或试玩进度的 JS API，且官方明文禁止包内发起任何外部 HTTP 请求，因此不得向第三方统计域名打点。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 历史错配与旧文档陷阱警示（务必避坑！）
1. **旧版 PlayCanvas 文档陷阱（MRAID 2.0 + CDN 方案已过时）**：Snap Marketing API 的 `Playable Resources` 列表至今仍挂着一条指向 PlayCanvas 文档（`developer.playcanvas.com/.../snapchat-playable-ads/`）的历史外链，该旧文描述的是早期直客/托管模式下的 `MRAID 2.0` + `snapchatCta()` + 外部目录上传至 `rtb-ads.shadow.snapads.com/html5` CDN 方案。**请务必以当前官方自助投放规范为准**：`Business Help Center — App Playables` 与 2025-10 上线的 Marketing API `PLAYABLE` 媒体接口均明确要求 **扁平零目录 `.zip` + `index.html` + `config.json` + 禁用 `mraid.js` + 禁外部网络请求 + `ScPlayableAd.onCTAClick()`**！
2. **跨渠道 `config.json` 混用坑**：不要把 Bigo Ads 的 `{"orientation": 0}` 或 TikTok 的 `{"playable_orientation": 0}` 直接复用到 Snapchat，Snapchat App Playables 仅支持竖屏值 `1`。

### 7.2 自动化预检器（Validator）实现清单
1. **包体与零目录校验**：确认文件后缀为 `.zip`，压缩包字节数 `<= 5,242,880`（建议警告阈值 `5,000,000`）；遍历全部 ZIP Entry，断言任意 Entry 路径均不含 `/`（拦截任何子目录、外层包裹目录及 `__MACOSX/`），且根目录必须同时存在 `index.html` 与 `config.json`。
2. **`config.json` 校验**：读取根级 `config.json` 并执行 `JSON.parse`，断言其为合法 JSON 对象且 `orientation === 1`（缺失文件、JSON 语法错误或值为 `0`/`2` 时报 Error）。
3. **入口代码与静态规则扫描**：读取 `index.html`（及同级 `.js` 文件，如有），断言命中 `\bScPlayableAd\??\.onCTAClick\b`；若命中 `mraid\.js`、`\bmraid\.open\b`、JS 重定向（`location` 赋值 / `replace` / `assign`）或外部 `http(s)://` 动态资源加载与网络请求，直接报 Error。

### 7.3 官方测试与真机预览流程（官方已核实）
Snapchat 目前**不提供免登录公开网页版 Playable ZIP 校验器**，验证需通过 Ads Manager 或 Marketing API 完成：
1. **Ads Manager 上传与 Snapcode 真机预览**：
   - 登录 [Snapchat Ads Manager](https://ads.snapchat.com/)，进入 **Create Ads -> App Promotion**，在广告层级选择 **Single Image or Video / Story Ad / AR Ad**，于 *Ad Creatives -> Playable Asset* 点击 **Upload** 上传 `.zip` 触发官方静态校验。
   - **已过审创意真机扫码预览**（据 `Preview an Ad by Scanning a Snapcode`）：点击左上角菜单进入 **Creative Library** -> 点击目标广告创意 -> 等待约 **5 分钟**使生成的 **Snapcode** 激活（有效期 **7 天**，到期后回到 Creative Library 可重新生成；Dynamic Ads 暂不支持）-> 打开手机 **Snapchat App** 相机对准屏幕上的 Snapcode **长按扫描**，即可在真实 Snapchat 容器内验证竖屏渲染、声音与 `ScPlayableAd.onCTAClick()` 跳转。
2. **Marketing API 自动化上传与预览**：
   - 调用 `POST https://adsapi.snapchat.com/v1/media/{media_id}/upload`（`multipart/form-data`，Media `type: PLAYABLE`）上传 `.zip`，绑定至 `APP_INSTALL` Creative 的 `app_install_properties.playable_media_properties`（含 `playable_media_id` 与 `playable_call_to_action: "TRY_IT_OUT"`）。
   - 调用 `GET https://adsapi.snapchat.com/v1/creatives/{creative_id}/snapcode` 获取 7 天有效的 `snapcode_link`，或利用返回的 `creative_id` / `expires_at` / `signature` 拼接托管预览链接 `https://ad-preview.snapchat.com/?creative_id={CREATIVE_ID}&expires_at={EXPIRES_AT}&signature={SIGNATURE}`。

### 7.4 提审自检 Checklist
- [ ] 已针对竖屏（`9:16`）完成交互与排版验收，非横屏画面强行缩放。
- [ ] `unzip -l snapchat.zip` 输出严格只有一级根目录文件（至少含 `index.html` 与 `config.json`），零子目录、无 `__MACOSX/`、无 `.DS_Store`。
- [ ] 压缩后 `.zip` 大小 `≤ 5,000,000 bytes`（严格不超过官方 5 MB 上限）。
- [ ] 根目录 `config.json` 合法且配置为 `{"orientation": 1}`。
- [ ] 代码明确调用 `ScPlayableAd.onCTAClick()`，且不含 `mraid.js`、`mraid.open`、JS 重定向或任何外部 HTTP/HTTPS 请求。
- [ ] 广告后台已备齐合规的 9:16 Top Snap 视频/图片及 200×200–2000×2000 px 无边框正方形 PNG 应用图标，且主视觉关键信息已避开 Safe Zones 及居中 “Try It Out” 贴纸区。

---

## 8. 待确认边界与官方参考资料

- **证据分层与待确认边界**：
  - **已从第一手公开官方文档直接核实（Grade A）**：App Promotion 目标与 App Install / App Purchase GBB、挂载于 Single Image or Video / Story Ads / AR Ads、居中 “Try It Out” CTA 贴纸（`playable_call_to_action: TRY_IT_OUT`）、`.zip` 交付格式、5 MB 压缩包上限、严禁任何 ZIP 目录结构且一级根目录必须含 `index.html` 与 `config.json`、仅支持竖屏且方向值为 `1`、`ScPlayableAd.onCTAClick()` 跳转协议、禁 `mraid.js` / 禁 JS 重定向 / 禁外部动态加载与外部 HTTP 请求、Ads Manager 报表指标（CTA Clicks & Playables Playtime）、Top Snap / App Icon / Story Tile / Safe Zones 配套规格、Creative Library Snapcode（5 分钟激活、7 天有效，需过审创意）及 Marketing API Snapcode/Hosted Preview 流程。
  - **公开文档未明确、需结合实际上传或向 Snap AM 确认的细节**：
    1. **`config.json` 精确键名**：官方 Business Help Center 原文说明 `config.json` 包含横竖屏方向字段且值须为 `1`，但未直接刊登 JSON 代码块字面键名；当前行业实践与打包器均使用 `{"orientation": 1}`，如遇 Ads Manager / API 报错请以实测校验提示或 Snap AM 确认为准。
    2. **5 MB 字节换算与运行时内存上限**：官方仅写 `Up to 5MB` / `5 MB max size`，未明示二进制 `5,242,880 B` 还是十进制 `5,000,000 B`，也未公布解压后文件体积或 Base64 解码后的 WebView 运行时内存上限（建议压至 `≤ 5,000,000 B` 并走真机实测）。
    3. **ZIP 文件数上限、允许扩展名与非 ASCII 文件名**：公开文档均未列明限制，建议保持双文件纯 ASCII 命名。
    4. **Playable WebView 内音频规则与精确像素安全区**：公开文档仅给出了 Top Snap 的音频与 Safe Zones 规格，未针对 Playable 全屏 WebView 发布独立音频静音条款或像素级安全区数字，需通过 Snapcode 真机预览核对。
    5. **未过审草稿创意是否支持 Snapcode 预览**：官方 `scan-ad-snapcode` 文档原文写明用于预览 *approved ad’s creative*，草稿态在 Ads Manager 内的即时预览范围以当期后台实测为准。
- **官方参考资料（均已直接抓取并验证有效）**：
  - [Snapchat Business Help Center — App Playables](https://businesshelp.snapchat.com/s/article/app-playables?language=en_US)
  - [Snap Marketing API — Upload Media (PLAYABLE)](https://developers.snap.com/api/marketing-api/Ads-API/media#upload-media---playable)
  - [Snap Marketing API — Creatives (Playable Media Properties & Snapcode Preview)](https://developers.snap.com/api/marketing-api/Ads-API/creatives#playable-media-properties)
  - [Snapchat Business Help Center — Preview an Ad by Scanning a Snapcode](https://businesshelp.snapchat.com/s/article/scan-ad-snapcode?language=en_US)
  - [Snapchat Business Help Center — Single Image or Video Specifications](https://businesshelp.snapchat.com/s/article/top-snap-specs?language=en_US)
  - [Snapchat Business Help Center — App Install Specifications](https://businesshelp.snapchat.com/s/article/specs-app-install?language=en_US)
  - [Snapchat Business Help Center — Safe Zones for Ads on Snapchat](https://businesshelp.snapchat.com/s/article/safe-zones?language=en_US)
  - [Snapchat Business Help Center — Story Ad Specifications](https://businesshelp.snapchat.com/s/article/story-ad-specs?language=en_US)
  - [Snapchat Business Help Center — Ad Specifications and Guidelines](https://businesshelp.snapchat.com/s/topic/0TO0y000000YVcgGAG/ad-specifications-and-guidelines?language=en_US)
