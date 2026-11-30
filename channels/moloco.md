---
channelId: "moloco"
displayName: "Moloco"
vendor: "Moloco (Moloco Ads)"
status: "active"
protocolFamily: "facebook-playable"
campaignContext:
  placementTypes: ["standalone-playable", "rewarded-video-iec", "interstitial-playable"]
  companionAssets:
    leadInVideoRequired: "depends-on-placement"
    thumbnailSidecarRequired: false
    notes: "Moloco Ads Manager 严格区分两条试玩上传路径：(1) 独立试玩（Standalone Playable）在 Creatives > HTML(Playable) 页签直接上传单文件 .html，无需前贴视频；(2) 视频后互动尾卡（Interactive End Card, IEC）必须在 Creatives > Videos 页签先上传或导入前贴视频（横竖屏匹配），再于下方 End cards 区域选择 Upload -> End card type = Playable 上传该 .html 文件。Moloco 官方强烈建议同一 Creative Group 配齐 Video、Image、Native 与 Playable/IEC 全套素材以赢取全量竞价库存（注意：受越南当地在线广告法规限制，Moloco SDK 流量在越南不支持渲染任何 End card）。"
  testingTools:
    - name: "Moloco Ads Manager Preview (Eyeball Icon)"
      url: "https://help.moloco.com/hc/en-us/articles/24124525963799-Playable-and-Interactive-End-Card-IEC-creative-guide"
      usage: "在 Moloco Ads Manager 的 HTML(Playable) 或 Videos 列表中点击素材右侧的眼睛图标（Preview）打开预览面板，实际试玩并点击 CTA 下载按钮；若 CTA 接入正确，页面会弹出“{intended user action} action is working”成功确认提示。"
    - name: "Moloco Creative Lab App (iOS / Android)"
      url: "https://help.moloco.com/hc/en-us/articles/22553113373335-Test-your-creatives"
      usage: "在 iOS 或 Android 真机安装 Moloco Creative Lab App，用 Moloco Ads Manager 账号登录，依次选择 Workplace -> Ad account -> 与测试机同系统的 App -> View Creatives，在 Playables 或 Videos-IEC 页签点击对应素材旁的 Render 即可在真实 Moloco SDK 环境验收渲染与交互，点击 View Logs 可查看客户端与服务端记录的测试事件日志。"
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
    - id: "fb-playable-single-html"
      default: true
      experimental: false
      description: "单文件 Data-URI 内联 HTML（.html / .htm，严禁 .zip）+ 无参调用 FbPlayableAd.onCTAClick()，同时适用于 Moloco Standalone Playable 与 Video IEC"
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
  adseedAdapterId: "facebook"
  sdkDependencyMode: "host-provided"
  remoteSdkUrl: null
  expectedGlobals: ["FbPlayableAd"]
  ctaMethod: "FbPlayableAd.onCTAClick()"
  storeUrlSource: "platform-backend"
  lifecycleSignals:
    ready: null
    started: null
    complete: null
    retry: null
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "window.gameStart() / window.gameClose() (with document visibility fallback)"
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
    - "FbPlayableAd.onCTAClick"
  forbiddenCodePatterns:
    - "XMLHttpRequest"
    - "mraid.js"
    - "window.location"
  notes: "Moloco Ads Manager 上传器会对 HTML 源码执行严格的静态关键字拦截（任一不满足立即弹窗报错拒绝上传）：(1) 必须为单个 .html 或 .htm 文件且 < 5 MB，严禁 .zip；(2) 必须明文包含无参调用 FbPlayableAd.onCTAClick()；(3) 源码中严禁包含 JavaScript 对象标识符 XMLHttpRequest（特别警惕游戏引擎或音频库内未摇树剔除的 XHR 加载器垫片！）、严禁包含 mraid.js、严禁包含外部 HTTP/fetch 请求或 JS location 重定向。"
reviewRedLines:
  - "提交 .zip 压缩包（Moloco 官方明确禁止将广告文件压缩为 .zip 上传，只接收单个自包含 .html / .htm 文件，切勿误用 facebook-zip 包）"
  - "单文件 HTML 体积达到或超过 5 MB（5,242,880 bytes），或未将音频、图片等全部资源通过 Data URI 内联压缩进单文件"
  - "HTML/JS 源码中残留了 XMLHttpRequest 对象或 mraid.js 引用（Moloco 官方 Checklist 明令禁止这两项，上传静态扫描器命中后会直接报错拒收）"
  - "未调用无参的 FbPlayableAd.onCTAClick()，或向其传入多余参数，或使用 JavaScript location 重定向绕过宿主点击桥"
  - "发起任何外部网络或动态 HTTP/fetch 资源加载请求，或植入第三方跨渠道统计追踪脚本"
  - "首次用户点击前自动播放声音（未与后台音频开关对齐）或自行绘制容器关闭按钮"
evidence:
  grade: "A"
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Moloco — Playable and Interactive End Card (IEC) Creative Guide"
      url: "https://help.moloco.com/hc/en-us/articles/24124525963799-Playable-and-Interactive-End-Card-IEC-creative-guide"
    - title: "Moloco — Creative Settings (Uploading Standalone Playables & IECs)"
      url: "https://help.moloco.com/hc/en-us/articles/360049889974-Creative-settings"
    - title: "Moloco — Test Your Creatives (Moloco Creative Lab App)"
      url: "https://help.moloco.com/hc/en-us/articles/22553113373335-Test-your-creatives"
    - title: "Moloco — What is an Engaged Click?"
      url: "https://help.moloco.com/hc/en-us/articles/28409389453975-What-is-an-Engaged-Click"
---

# Moloco 渠道投放规范与工程实践（`moloco`）

## 1. 渠道定位与投放版位

**Moloco（Moloco Cloud DSP / Moloco Ads）** 是全球移动程序化买量领域体量最大的独立机器学习 DSP 之一，广泛接入 AppLovin MAX / ALX、Unity LevelPlay、Google AdMob、Fyber、Vungle Exchange 以及 Moloco SDK 等全流量池。在试玩与互动广告场景中，Moloco 同时覆盖**独立试玩广告（Standalone Playable）**与**激励/插屏视频后的交互式结束卡（Interactive End Card, IEC）**两大主力买量形态。

### 投放版位与后台上传路径差异（Standalone Playable vs Video + IEC）

同一份符合 Moloco 规范的单文件 `.html` 既可以作为独立 Playable 投放，也可以作为视频后的 IEC 投放，但在 **Moloco Ads Manager** 后台对应的配置入口与配套素材要求完全不同，买量与制作团队需协同对齐：

| 投放形态 | 后台上传路径（`Creatives > Create`） | 前贴视频与配套素材要求 | 适用版位与节奏建议 |
| --- | --- | --- | --- |
| **独立试玩（`standalone-playable` / `interstitial-playable`）** | 进入 **`HTML(Playable)`** 页签 → 点击 `Upload` 直接上传单个 `.html`（右侧齿轮图标可配置点击前音频元数据开关，眼睛图标可预览） | **无需前贴视频**，仅由交互式 Demo 本体构成 | 独立全屏试玩及富媒体插屏版位；需在首屏 1 秒内交代核心玩法目标与手势引导 |
| **视频互动尾卡（`rewarded-video-iec`）** | 进入 **`Videos`** 页签 → 先在 `Videos` 栏上传/导入**前贴视频** → 在下方 `End cards` 栏点击 `Upload`，将 `End card type` 从默认的 `Image end card` 切换为 **`Playable`** 后上传 `.html` | **必须绑定前贴视频**（系统会将同方向的视频与 IEC 自动组合配对） | 激励视频及带尾卡的全屏视频版位；玩家已看完 15–30s 视频，IEC 宜省去冗长前情铺垫，首帧直入高爽感交互与清晰 CTA |

> **投放运营补充要点**：
> 1. **Creative Group 全格式覆盖**：Moloco 官方在《Creative settings》中强调，不同 Exchange 版位接受的素材格式各异，建议每个 Creative Group 同时配齐 `Image`、`Video`、`Native` 与 `Playable / IEC`，避免错失仅收原生或纯视频的高优流量。
> 2. **越南地区法规特例**：受越南政府在线广告监管法规限制，通过 **Moloco SDK** 渲染的广告在越南地区**不支持展示任何 End card**（包括图片尾卡与 IEC）。

---

## 2. 交付包规格与大小口径

- **为什么严禁上传 `.zip`，只收 `≤ 5 MB` 单文件 HTML**：
  - Moloco 官方《Playable and Interactive End Card (IEC) creative guide》明确规定：上传文件格式必须为 **HTML5 单文件（`.html` 或 `.htm`）**，总大小必须 **小于 5 MB（5,242,880 bytes，工程推荐目标 `≤ 5,000,000 bytes`）**，且**严禁将广告文件压缩为 `.zip` 格式上传（Ad file must not be compressed into `.zip` format for upload）**。
  - **原因解析**：Moloco 自助上传器在浏览器与网关侧直接读取单个 HTML 文本流，执行 AST/特征词合规扫描（拦截 `XMLHttpRequest`、`mraid.js`、外链与非法重定向），并在竞价下发时由 Moloco 渲染包装器将该单 HTML 注入各下游 Exchange 的 WebView 容器中。若误把 `facebook-zip`（多文件 `.zip`）上传至 Moloco，系统会立即报文件扩展名错误。
  - *注：受认证第三方托管平台（如 Unity Playworks / Luna）存在另一套专用的“Upload playable ad tags”通道（上传 `< 3 KB` 的 `.txt` 托管标签文件指向合作方 CDN），该通道仅对白名单合作商开放；所有常规自研与工具导出的本地包均走 `< 5 MB` 单文件 `.html` 标准通道。*
- **全量 Data-URI 内联与严苛的代码禁令**：
  - 所有音频、背景图、精灵图集、图标、字体、CSS 与 JS 必须在打包阶段通过 **Base64 Data URI** 完整压缩内联进同一个 `.html` 文件中。
  - **官方 Checklist 四大静态红线**（任一违背都会在上传时直接报错拦截）：
    1. **严禁包含 `XMLHttpRequest` JavaScript 对象**；
    2. **严禁包含 `mraid.js`**；
    3. **严禁任何外部网络引用或动态 HTTP / `fetch` 资源加载**；
    4. **严禁包含 JavaScript 重定向代码**（如 `window.location.href = ...`）。

---

## 3. 方向、视口与附属文件

- **横竖屏与多终端全适配（Portrait, Landscape & Tablet）**：
  - 官方规格明确要求单个 HTML 必须**同时支持竖屏（Portrait）与横屏（Landscape）**，并兼容手机、平板（Tablet）等不同屏幕分辨率与宽高比。程序化竞价无法保证单文件只落入单一方向流量，必须监听 `window.resize` 实时自适应排版。
- **零外部附属文件，严禁声明 `mraid.js`**：
  - 无 `config.json`，无外部缩略图文件。
  - 不同于 Smadex 或 ironSource，**Moloco 明令禁止在 HTML 中写入 `<script src="mraid.js"></script>`**——即使只是声明一个空引用标签，也会触发 Moloco 上传校验报错！

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 为什么 Moloco 原生采用 `FbPlayableAd.onCTAClick()`

Moloco 作为跨十余家移动广告交易市场的独立 DSP，底层面对各家 Exchange 差异巨大的 MRAID 版本、SKOverlay 参数与归因点击宏。为了向广告主提供零参数、无硬编码 URL 污染的统一出口，并且让广告主能够无缝复用存量 Meta 试玩代码生态，**Moloco 在其运行时广告外层容器中原生注入了兼容 Meta 协议的 `window.FbPlayableAd` 桥接对象**：

- **唯一标准 CTA 调用（无任何参数）**：
  ```javascript
  FbPlayableAd.onCTAClick();
  ```
- **商店地址与点击追踪完全由后台接管**：
  - 创意代码**不需要也不允许**向 `onCTAClick()` 传递商店 URL；实际跳转的 App Store / Google Play 目标地址以及 MMP（AppsFlyer / Adjust / Singular）点击归因链接完全由 Moloco Ads Manager 中配置的 App 与 Tracking Link 在竞价下发时动态绑定。
- **本地浏览器预览回退注意事项**：
  - 在本地电脑浏览器直接双击打开 `.html` 验收时，`window.FbPlayableAd` 未定义，此时可安全降级调用 `window.open(fallbackUrl, '_blank')` 方便内部测试；但**切记绝不能使用 `window.location` 赋值跳转**，以免触发 Moloco 上传器对“JavaScript redirect”的静态拒收规则。

### 4.2 可见性与音频生命周期

- 挂载全局回调 `window.gameStart` 与 `window.gameClose`（兼容部分下游容器生命周期通知），并结合标准 `document.addEventListener('visibilitychange', ...)` 与 `window.addEventListener('blur' / 'focus', ...)` 控制游戏主循环与音频静音。
- 虽然 Moloco 后台上传列表旁提供了“点击前是否允许播放音频”的元数据齿轮设置，但受限于苹果 iOS WebKit 自动播放策略及绝大多数下游 Exchange 审核规范，**代码实现上仍应坚持“首次用户交互前默认静音，首次点击/触摸后再解锁播放音频”**。

### 4.3 引擎无关的标准 HTML/JS 最小接入模板

以下原生 HTML/JS 模板严格遵守 Moloco 全部 Checklist 约束（零 `XMLHttpRequest`、零 `mraid.js`、零外部请求、零 `window.location`、支持横竖屏动态重排与无参 `FbPlayableAd.onCTAClick()`）：

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Playable Ad - Moloco</title>
  <!-- 注意：严禁引入 mraid.js，严禁引用任何外部 CSS/字体/脚本链接 -->
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #111827;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    #container {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      box-sizing: border-box;
      padding: 24px;
    }
    #container[data-orientation="landscape"] {
      flex-direction: row;
      gap: 40px;
    }
    #ctaButton {
      margin-top: 20px;
      padding: 14px 36px;
      font-size: 18px;
      font-weight: 700;
      color: #ffffff;
      background: #3b82f6;
      border: none;
      border-radius: 999px;
      cursor: pointer;
    }
    #container[data-orientation="landscape"] #ctaButton {
      margin-top: 0;
    }
  </style>
</head>
<body>
  <div id="container">
    <div id="gameplay-area">Tap here to play interactive demo!</div>
    <button id="ctaButton" type="button">Install Now</button>
  </div>

  <script>
    (function () {
      // 仅用于本地桌面浏览器离线验收（线上环境由 Moloco 宿主 FbPlayableAd 接管）
      var PREVIEW_FALLBACK_IOS = 'https://apps.apple.com/app/id0000000000';
      var PREVIEW_FALLBACK_ANDROID = 'https://play.google.com/store/apps/details?id=com.example.game';

      var containerEl = document.getElementById('container');
      var gameplayEl = document.getElementById('gameplay-area');
      var ctaBtn = document.getElementById('ctaButton');
      var hasInteracted = false;
      var isPaused = false;

      function updateAudio(muted) {
        if (!hasInteracted) return;
        // 在此控制内联 Base64 解码后的 WebAudio AudioContext suspend/resume
        // 注意：解码内联音频请使用 atob() -> Uint8Array -> audioCtx.decodeAudioData，严禁使用 XMLHttpRequest！
      }

      // 1. 横竖屏与多设备分辨率自适应
      function onResize() {
        var orientation = window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
        containerEl.setAttribute('data-orientation', orientation);
      }
      window.addEventListener('resize', onResize);
      onResize();

      // 2. 前后台可见性与容器回调管理
      window.gameStart = function () {
        isPaused = false;
        updateAudio(false);
      };
      window.gameClose = function () {
        isPaused = true;
        updateAudio(true);
      };
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') {
          window.gameClose();
        } else {
          window.gameStart();
        }
      });

      // 3. 试玩内交互（Moloco 平台会自动将其计入 Engaged Click，无需发网络埋点）
      gameplayEl.addEventListener('pointerdown', function () {
        if (!hasInteracted) {
          hasInteracted = true;
          if (!isPaused) updateAudio(false);
        }
        gameplayEl.textContent = 'Great move! Ready to install?';
      });

      // 4. 标准无参 CTA 商店跳转
      ctaBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        if (typeof window.FbPlayableAd !== 'undefined' && typeof window.FbPlayableAd.onCTAClick === 'function') {
          window.FbPlayableAd.onCTAClick();
          return;
        }
        // 本地浏览器无宿主环境时的预览回退（严禁使用 window.location 重定向）
        var fallbackUrl = /iPad|iPhone|iPod/i.test(navigator.userAgent)
          ? PREVIEW_FALLBACK_IOS
          : PREVIEW_FALLBACK_ANDROID;
        var opened = window.open(fallbackUrl, '_blank');
        if (opened) opened.opener = null;
      });
    })();
  </script>
</body>
</html>
```

> **Adseed 运行时实践对照**：在 Adseed 中，`moloco` 作为独立的 `DeliveryChannelId` 存在（作品内可通过运行时渠道标识与 `facebook` 区分，并享受完整的 **5 MB** 单文件体积预算，而非 Meta 单 HTML 常见的 ~2 MB 门槛），底层复用 `facebook` Adapter（`facebook-entry.ts`）与无外部脚本标签的 `standalone-html` 产物配置，确保明文输出 `window.FbPlayableAd.onCTAClick()`。

---

## 5. 创意内容与交互投放准则

- **针对 Standalone Playable 与 IEC 差异化打磨开局节奏**：
  - 若面向 `HTML(Playable)` 独立试玩投放：前 2 秒应包含极低认知门槛的新手手势引导（Tutorial Hand）与明确目标文案；
  - 若面向 `Videos > Playable End card`（IEC）投放：玩家刚看完 15–30 秒视频，切忌再放一段漫长的开场剧情动画，应当首屏立即可交互，并在 1–3 步高频爽感反馈后平滑呈现高对比度 CTA。
- **禁止自绘关闭按钮**：关闭按钮、跳过倒计时与静音/隐私角标统一由 Moloco SDK 及各 Exchange 宿主容器绘制，创意四角须留足安全区。
- **严禁无交互自动跳店**：不得设置倒计时结束自动调用 `FbPlayableAd.onCTAClick()`。

---

## 6. 数据上报与事件埋点

- **无创意内主动自定义埋点 JS API**：Moloco 官方试玩规范没有定义供作者主动上报关卡进度的 JS 接口，且由于严禁 `XMLHttpRequest` / 外部 HTTP 请求，绝不可自行埋入第三方埋点上报代码。
- **平台自动互动指标 —— Engaged Click（深度互动点击）**：
  - **统计逻辑**：当玩家在独立 Playable 或 IEC 内发生了真实点击/互动操作，但**尚未触发跳转应用商店或拉起 App** 时，Moloco 容器会自动记录一次 **Engaged Click**，并通过 MMP 点击追踪链路（Click Tracking Link）发送，沿用与常规点击转化一致的归因窗口设置。
  - **报表查看与已知边界**：广告主可在 Moloco Ads Manager 的 Overview 与 Report 报表中直接查看 Views → **Engaged Clicks** → Clicks 全漏斗指标（支持 Android 与 iOS 的 User Acquisition 买量活动）。
  - *官方披露的两个数据边界*：
    1. 代理商（Agency）账户受隐私与数据权限限制，无法获取原始日志级（Log-level）Engaged Click 明细，仅可向 Moloco 代表获取汇总（Aggregate）报表；
    2. 官方 FAQ 特别注明，通过 **Luna Labs（Unity Playworks）** 托管标签导出的 IEC 与 Playable 目前暂不支持 Engaged Click 日志级数据记录，而直接上传标准单文件 `.html` 原生享受完整统计。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检规则（Validator Rules）

| 检查项 | 级别 | 判定标准 |
| --- | --- | --- |
| **单文件扩展名与体积** | Error | 必须为 `.html` 或 `.htm` 单文件（严禁 `.zip`），文件大小 `< 5,242,880` bytes（5 MB） |
| **CTA 桥接函数明文存在** | Error | 必须匹配明文 `FbPlayableAd.onCTAClick` 且调用处不传参数 |
| **禁用 API 扫描（Moloco 专属高危项）** | Error | 源码全文（含内联引擎运行时代码）**严禁命中 `XMLHttpRequest`、`mraid.js`、`window.location.href` / `location.replace`** 及任何非 `data:` / `blob:` 的外部资源加载请求 |

### 7.2 官方预览与真机测试工具全流程

上线前应依次通过 **Ads Manager 网页预览** 与 **Moloco Creative Lab 真机 App** 双重验证：

1. **第一步：Moloco Ads Manager 网页预览（验证 CTA 信号）**
   - 在 `HTML(Playable)` 或 `Videos` 上传界面点击素材旁的**眼睛图标（Preview）**；
   - 在右侧预览框内试玩并点击下载按钮，确认系统弹出 **`"{intended user action} action is working"`** 提示框（若未弹出，说明 `FbPlayableAd.onCTAClick()` 未被点击事件正确触发或被上层透明 DOM 遮挡）。
2. **第二步：Moloco Creative Lab App 真机 SDK 测试（验证渲染与日志）**
   - 在 iOS 或 Android 真机下载启动 **Moloco Creative Lab** App，使用 Moloco Ads Manager 账号密码登录；
   - 依次选择 `Workplace` → `Ad account` → 目标 `App`（注：App 列表仅展示与当前测试手机系统一致的 iOS 或 Android 应用）→ 点击 **View Creatives**；
   - 切换至 **Playables** 或 **Videos-IEC** 页签，点击目标素材旁的 **Render** 按钮在真实 Moloco SDK 内体验横竖屏、音效与交互流畅度；
   - 测试结束后点击 **View Logs**，核查客户端与 Moloco 服务端记录的事件日志是否完整无报错。

### 7.3 真实工程踩坑总结（Adseed & Playcools 实战）

1. **头号隐蔽大坑：游戏引擎内置的死代码 `XMLHttpRequest` 导致上传直接报错**
   许多 HTML5 引擎（如 Cocos Creator、PixiJS、Three.js、Howler.js）在内置资源加载器中习惯用 `new XMLHttpRequest()` 请求甚至解码 `data:application/octet-stream;base64,...` 内联资源。即便运行时从未访问外网，只要打包产物中出现了 `XMLHttpRequest` 标识符，就会撞上 Moloco 官方 Checklist 第一条（*must not include the JavaScript object `XMLHttpRequest`*）而被上传器直接拒收！**解决方案**：单文件内联解码一律改用纯内存 `atob()` → `Uint8Array` / `Blob` + `URL.createObjectURL` / `Image.src` / `AudioContext.decodeAudioData`，并在构建产物中剔除 XHR 加载分支。
2. **切勿拿 `facebook-zip` 或通用 MRAID 包改名上传 Moloco**
   - 拿 `facebook-zip` 上传：因 `.zip` 扩展名直接被拒；
   - 拿通用 MRAID 包上传：既包含被禁的 `mraid.js`，又缺少 `FbPlayableAd.onCTAClick()`，双重被拒。
3. **禁止混淆 `FbPlayableAd.onCTAClick`**：保持属性名与方法名明文，确保 Moloco 上传扫描器与内部渠道预检工具准确识别。

### 7.4 提审前自检 Checklist

- [ ] 交付物为单个 `.html` 文件（绝非 `.zip`），文件大小 `< 5 MB`（推荐 `≤ 5,000,000` bytes）
- [ ] 已与买量优化师对齐上传入口：独立试玩走 `HTML(Playable)`，视频尾卡走 `Videos > End card type: Playable`
- [ ] 全文搜索打包后的 `.html`，确认 **`XMLHttpRequest` 出现次数为 0**、**`mraid.js` 出现次数为 0**、外部 `http(s)` 资源请求为 0
- [ ] CTA 按钮明文调用无参 `FbPlayableAd.onCTAClick()`，未使用 `window.location` 重定向
- [ ] 横屏、竖屏及平板比例均正常自适应，首次交互前静音，切后台时静音挂起
- [ ] 在 Ads Manager 预览器点击 CTA 弹出 `action is working` 提示，并在 **Moloco Creative Lab App** 真机 `Render` 通过

---

## 8. 待确认边界与官方参考资料

- **待与 AM / 投放后台确认项**：
  1. 若当期 Campaign 定向特定私有交易市场（PMP）或特殊地区子流量池（如韩国 Kakao、三星 Exchange 或越南市场），需结合对应子渠道创意指南核对是否有低于 5 MB 的包体上限或尾卡展示限制；
  2. 确认账户后台上传时 `HTML(Playable)` 旁齿轮开关（点击前音频）的配置习惯，与创意内音频解锁策略保持一致。
- **官方参考资料**：
  - [Moloco Help Center — Playable and Interactive End Card (IEC) Creative Guide](https://help.moloco.com/hc/en-us/articles/24124525963799-Playable-and-Interactive-End-Card-IEC-creative-guide)
  - [Moloco Help Center — Creative Settings (Standalone Playable & IEC Upload)](https://help.moloco.com/hc/en-us/articles/360049889974-Creative-settings)
  - [Moloco Help Center — Test Your Creatives with Moloco Creative Lab](https://help.moloco.com/hc/en-us/articles/22553113373335-Test-your-creatives)
  - [Moloco Help Center — What is an Engaged Click?](https://help.moloco.com/hc/en-us/articles/28409389453975-What-is-an-Engaged-Click)
