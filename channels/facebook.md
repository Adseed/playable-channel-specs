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
    notes: "在 Meta Ads Manager 创建应用推广（App Promotion）Playable 广告时，广告层级（Ad Level）强制要求配套上传一段引导视频（Lead-in / Intro Video，带系统自动叠加的 Tap to Try 试玩提示），用于在 Facebook / Instagram Feed、Stories、Reels 信息流中先展示视频钩子，用户点击后再全屏唤起 Playable HTML；Meta Audience Network 部分游戏内版位可直接拉起试玩或作为激励视频 IEC 展示。引导视频在广告后台独立上传（遵循 Meta 常规视频规格，推荐 9:16 竖屏或 1:1 比例），不打包进 HTML 文件内。"
  testingTools:
    - name: "Meta Ads Manager — Playable Source Upload & Preview"
      url: "https://adsmanager.facebook.com/"
      usage: "在 App Promotion 战役的广告编辑页（Ad Setup -> Playable Source）上传单文件 .html，实时触发 Meta 体积、外链、MRAID 禁令及 FbPlayableAd.onCTAClick() 静态检查，并在右侧内置预览窗点击测试 CTA 回调触发提示。"
    - name: "Meta Creative Hub"
      url: "https://business.facebook.com/latest/creativehub"
      usage: "在商务管理平台 Creative Hub 创建应用安装试玩样机（Mockup），无需消耗预算即可生成真机预览通知或分享链接，在手机 Facebook / Instagram 客户端内实测 WebView 渲染性能与顶栏安全区。"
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
  officialMaxBytes: 2097152
  recommendedTargetBytes: 2000000
  sizeAccountingBasis: single-html-bytes
  maxFileCount: 1
  maxInlineScriptBytes: 2097152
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
    visibility: "window.gameStart() / window.gameClose() (with document visibility fallback)"
    audioVolume: null
    viewport: "window resize + host container bounds"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: allowed
validatorRules:
  requiredCodePatterns:
    - "FbPlayableAd.onCTAClick"
  forbiddenCodePatterns:
    - "mraid.js"
    - "XMLHttpRequest"
    - "window.location"
  notes: "单文件 HTML 形态下：(1) 校验 .html 文件总字节数 <= 2,097,152 bytes（2 MB），且单个内联 <script> 标签字节数 <= 2 MB（若在 2 MB ~ 5 MB 之间，应明确提示改用 facebook-zip 导出包）；(2) 静态文本扫描必须命中未混淆的明文 FbPlayableAd.onCTAClick；(3) 严禁出现任何 <script src=\"...\"> 外部脚本、mraid.js 引用、外部 http(s):// 请求（Data URI 除外）或 window.location 强跳代码。"
reviewRedLines:
  - "单文件 .html 总体积超过 2 MB（2,097,152 bytes）或单个内联 <script> 过大触发 Meta 上传校验器拦截（2 MB ~ 5 MB 作品请改用 facebook-zip）"
  - "代码中包含任何 mraid.js 标签或调用 mraid.* 接口（Meta 明确禁止在 Playable 中包含 MRAID）"
  - "发起任何外部 HTTP/HTTPS 网络请求（fetch、XMLHttpRequest、远程字体/图片/CDN 脚本、Facebook Pixel/App Events Web SDK）或使用 window.location / window.open 在宿主内强跳"
  - "CTA 按钮未调用 FbPlayableAd.onCTAClick()，或混淆加密了 FbPlayableAd.onCTAClick 字符串导致静态上传扫描报 Missing CTA click function call"
  - "在广告后台创建广告时漏传配套引导视频（Lead-in Video），或在试玩内未获用户主动点击即自动触发商店跳转"
evidence:
  grade: B
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Meta for Developers — Playable Ads Overview"
      url: "https://developers.facebook.com/docs/app-ads/formats/playable-ad/"
    - title: "Meta Business — Playable Ad Format"
      url: "https://www.facebook.com/business/ads/playable-ad-format"
---

# Facebook · HTML 渠道投放规范与工程实践（`facebook`）

## 1. 渠道定位与投放版位

Meta 广告生态（覆盖 **Facebook Feed / Stories / Reels、Instagram Feed / Stories / Reels 以及 Meta Audience Network** 应用内广告联盟）是欧美及全球移动游戏买量的核心阵地。

### 1.1 单文件 HTML（`facebook`）与 ZIP（`facebook-zip`）的选型分工
Meta Ads Manager 同时接受 **单文件 `.html`** 与 **`.zip` 压缩归档** 两种试玩上传形态。在工程与预检体系中，必须将二者明确拆分为两个独立渠道规格：
- **`facebook`（本文档，单文件 `.html`）**：所有代码、样式与 Base64 素材内联进单个 `.html` 文件，总大小硬控在 **≤ 2 MB（2,097,152 bytes）** 以内。适合轻量休闲创意，或部分代理商/自动化投放工具明确要求交付单个 `.html` 文件的场景。
- **`facebook-zip`（参见 `facebook-zip.md`，拆分脚本 `.zip`）**：总压缩包上限可达 **5 MB（5,242,880 bytes）**，且通过拆分外部 `.js` 脚本规避单 HTML / 内联脚本 2 MB 阈值。**凡是单 HTML 超过 2 MB 的中重度试玩，一律应切换至 `facebook-zip` 投放。**

### 1.2 投放版位与广告后台配套素材（`campaignContext`）
- **适用推广目标**：Meta **App Promotion（应用推广 / 应用安装）** 战役。
- **强制配套引导视频（Lead-in Video / Intro Video）**：
  - 在 Meta Ads Manager 的广告层级（Ad Level）创建 Playable 广告时，**不能只单独上传一个 HTML 文件就发布**——后台要求先上传一段**引导视频（Lead-in Video）**（选择 *Single image or video* 并勾选 *Add playable* / 选择 *Playable* 来源）。
  - **展现链路**：在 Facebook / Instagram 的信息流（Feed）、快拍（Stories）和 Reels 中，用户首先看到的是这段自动播放的引导视频（画面带系统自动叠加的试玩角标 / `"Tap to Try"` 提示）；用户点击视频或试玩按钮后，才全屏秒开 HTML5 Playable 试玩页面。而在 **Meta Audience Network** 的部分应用内插屏/激励视频库存中，试玩可能作为独立全屏互动广告或视频播放后的 Interactive End Card（IEC）直接呈现。
  - **制作分工提醒**：引导视频（推荐 9:16 竖屏适配 Reels/Stories 或 1:1/4:5 适配 Feed，通常 15 秒以内节奏最佳）由买量设计师作为独立视频资产上传至 Meta 广告后台，**切勿把整段引导视频塞进 Playable HTML 内部顶替后台视频**。

---

## 2. 交付包规格与大小口径

- **交付物理形态**：单个完全自包含的 **`.html`（或 `.htm`）文件**，全部图片、音频、视频、字体、CSS 与 JS 均内联于该文件内（无任何外部相对路径依赖）。
- **大小计算口径（为什么单 HTML 卡 2 MB）**：
  - 在 Meta Ads Manager 上传规范与行业长期实测中，虽然 `.zip` 归档总包上限为 5 MB，但 **主入口 HTML 文件本身（即单文件 `.html` 模式下的整个文件，以及单个内联 `<script>` 块）受限于 2 MB（2,097,152 bytes）阈值**（注：Meta 公开开发者文档对未登录访问隐藏了部分校验器细节，且不同广告账号灰度偶有差异，因此证据等级标为 `B`，工程建议严格控制在 **≤ 2,000,000 bytes**）。
  - 注意 Base64 编码会带来约 **33% 的体积膨胀**（例如 1.6 MB 的原始 PNG/MP3 内联成 Data URI 后单 HTML 就会突破 2.1 MB）。一旦超限，无需极限阉割画质，直接改用 `facebook-zip` 即可享受 5 MB 压缩后预算。
- **严格技术禁令**：
  - **严禁引用 `mraid.js`**：Meta Playable 容器采用自有 `FbPlayableAd` 桥接，不支持且明确禁止包含 `<script src="mraid.js">` 或调用 `mraid.*`（上传即报错）。
  - **零外部网络请求**：运行期间严禁发起任何外部 HTTP/HTTPS 请求（`fetch`、`XMLHttpRequest`、`WebSocket`、`new Image().src = 'https://...'`、Google Fonts 或第三方 CDN）。
  - **禁止 JS 页面重定向与 `eval` 黑盒打包**：禁止通过 `window.location.href` 或 `top.location` 强行跳转商店；可执行代码应保持常规静态 JS，避免把引擎主包压成字符串再用 `eval` / `new Function` 执行而触发安全审查拦截。

---

## 3. 方向、视口与附属文件

- **屏幕方向（竖屏优先 + 横竖屏响应式）**：
  - Facebook Reels、Instagram Reels / Stories 及移动端 Feed 绝大部分流量为 **9:16 竖屏（Portrait）**；Meta Audience Network 则同时包含竖屏与横屏手游库存。
  - 单文件 HTML 无需 `config.json` 或专属方向 `<meta>` 标签，容器直接按当前广告位视口宽高挂载 WebView。创意必须通过 `window.innerWidth / window.innerHeight` 实现响应式重排，**优先打磨竖屏单手操作手感**。
- **附属侧车文件**：无（单 `.html` 独立上传，引导视频与广告文案在 Meta Ads Manager 广告层级另行配置）。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 `FbPlayableAd` 跳转合同
- **宿主自动注入**：Meta 客户端 WebView 会在运行时原生注入全局对象 **`window.FbPlayableAd`**，创意内**不需要也不允许**通过外部 `<script src>` 加载任何 Meta SDK。
- **唯一合规商店跳转调用**：
  ```js
  window.FbPlayableAd.onCTAClick();
  ```
  - **严禁传参期望覆盖链接**：`onCTAClick()` **不接收任何参数**。点击后跳转的 App Store 或 Google Play 详情页完全由广告主在 Meta Ads Manager 战役中绑定的应用商店地址决定。
  - **本地浏览器验收降级**：在桌面浏览器或普通网页预览时，`window.FbPlayableAd` 为 `undefined`。必须在判断 `window.FbPlayableAd` 不存在时再走本地预览降级逻辑（而在检测到 `FbPlayableAd` 存在时，只调用 `FbPlayableAd.onCTAClick()`，绝不能同时触发 `window.open`）。

### 4.2 引擎无关：标准原生 HTML/JS 最小接入模板（单文件 `.html`）

任何引擎或独立打包工具均可参照以下自包含单文件 HTML 模板实现 Meta Playable 接入：

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
  <title>Playable Ad</title>
  <!-- 严禁引入 mraid.js 或任何外部 CDN 脚本，所有样式与资源必须内联 -->
  <style>
    html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #111; touch-action: none; }
    #app { position: relative; width: 100%; height: 100%; padding-top: env(safe-area-inset-top); }
    #cta-button { position: absolute; left: 50%; bottom: 40px; transform: translateX(-50%); padding: 14px 32px; font-size: 18px; }
  </style>
</head>
<body>
  <div id="app">
    <canvas id="game-canvas"></canvas>
    <button id="cta-button" type="button">Play Now</button>
  </div>

  <script>
    (function () {
      // 1. 内联素材示例（所有图片/音效均须转为 data:...;base64,...）
      var ASSETS = {
        heroPng: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
      };

      // 2. 首交互前静音控制 + 容器可见性暂停/恢复
      var unlockedAudio = false;
      var pageVisible = !document.hidden;

      function updateAudioGate() {
        var allowAudio = unlockedAudio && pageVisible;
        // 将 allowAudio 同步给引擎音频管理器
      }

      window.addEventListener("pointerdown", function () {
        unlockedAudio = true;
        updateAudioGate();
      }, { once: true, passive: true });

      document.addEventListener("visibilitychange", function () {
        pageVisible = document.visibilityState === "visible";
        updateAudioGate();
      });

      // 兼容 Audience Network / 聚合容器的暂停与恢复钩子
      window.gameStart = function () { pageVisible = true; updateAudioGate(); };
      window.gameClose = function () { pageVisible = false; updateAudioGate(); };

      // 3. CTA 跳转入口：保留未混淆的 FbPlayableAd.onCTAClick() 明文字面量
      function triggerCTA(fallbackIosUrl, fallbackAndroidUrl) {
        if (window.FbPlayableAd && typeof window.FbPlayableAd.onCTAClick === "function") {
          window.FbPlayableAd.onCTAClick();
          return;
        }
        // 仅在非 Meta 宿主（本地普通浏览器验收）时执行商店链接回退
        var isApple = /iPad|iPhone|iPod|Macintosh/i.test(navigator.userAgent || "");
        var targetUrl = isApple ? fallbackIosUrl : fallbackAndroidUrl;
        if (targetUrl) {
          window.open(targetUrl, "_blank", "noopener,noreferrer");
        }
      }

      document.getElementById("cta-button").addEventListener("click", function () {
        unlockedAudio = true;
        triggerCTA(
          "https://apps.apple.com/app/id000000000",
          "https://play.google.com/store/apps/details?id=com.example.game"
        );
      });
    })();
  </script>
</body>
</html>
```

### 4.3 Adseed 渠道身份与运行时实践
- Adseed 的 `facebook` 与 `facebook-zip` 共用同一份 `facebook` Adapter（优先调用 `window.FbPlayableAd.onCTAClick()`，普通浏览器回退消费导出批次固定的 `storeDestination`，同时监听 `window.gameStart` / `window.gameClose` 挂起与恢复音视频输出）。
- **作品源码渠道判断注意**：在 Adseed 作者 SDK 中，`ctx.host.channel` 与具体交付渠道 ID 一一对应。若作品逻辑需针对 Meta 平台定制表现，必须同时覆盖两个枚举值：
  ```ts
  const isMetaChannel = ctx.host.channel === 'facebook' || ctx.host.channel === 'facebook-zip'
  ```

---

## 5. 创意内容与交互投放准则

- **首帧秒开与无声可玩（Muted-First）**：
  - 用户从信息流引导视频点进试玩后耐心极短，重度预加载黑屏超过 2 秒会导致极高跳出率甚至审核报渲染超时。
  - 首次用户交互前必须保持静音；且由于大量用户在公共场合静音刷 Instagram / Facebook，核心操作提示必须具备清晰的视觉引导（允许使用引导手指动画），不能仅靠语音提示。
- **顶部应用栏安全区留白**：
  - Meta 试玩容器会在顶部原生覆盖一条系统应用头栏（含游戏图标、名称与右上角 `X` 关闭按钮）。**创意严禁自绘假关闭按钮**，且建议顶部预留至少 **56px ~ 64px（结合 `env(safe-area-inset-top)`）** 安全边距，避免计分板、血条或关键按钮被宿主顶栏遮挡。
- **禁止诱导点击与无交互自动跳店**：
  - 严禁加载完或倒计时结束未经点击直接调用 `FbPlayableAd.onCTAClick()`；通关结算页应展示明确的 CTA 按钮供玩家主动点击，或提供常驻合规的底部/角落 `"Install"` 按钮。

---

## 6. 数据上报与事件埋点

- **无创意内自定义事件 JS 接口**：Meta 未向 Playable HTML 内部开放关卡级自定义事件上报函数。
- **切勿混入外部统计 SDK（高频拒审原因）**：严禁在 Playable HTML 中引入 Web 版 **Meta Pixel（`fbevents.js`）**、Google Analytics 或任何第三方打点请求——这些脚本会发起外部网络调用，导致上传校验或审核直接失败。广告展示、试玩点击展开（Playable Views）、CTA 点击及安装归因均由 Meta 容器与 App 端 MMP / Facebook App SDK 自动闭环统计。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 自动化预检器（Validator）实现清单
1. **文件形态与体积检查**：确认为单个 `.html` 文件；字节数 `<= 2,097,152`（超过 2 MB 阻断并给出明确修复建议：“单 HTML 超过 Meta 2 MB 限制，请改用 `facebook-zip` 格式导出”）；提取所有内联 `<script>` 块确认单块字节数不超过 2 MB。
2. **CTA 明文扫描**：去注释后检查是否包含字面量 `FbPlayableAd.onCTAClick`（缺失则报 Error：`Missing FbPlayableAd.onCTAClick() call`）。
3. **外链与违禁 API 扫描**：检查所有 `<script src>`、`<link href>`、`<img src>`、`<audio src>`、`<video src>`、CSS `url(...)` 是否均为内联或无外链；扫描 `mraid.js`、`XMLHttpRequest`、`fetch(`、`window.location` 并告警/阻断。

### 7.2 官方测试与预览工作流
1. **Meta Ads Manager 上传实时预检**：在广告账号下新建草稿 App Promotion 战役 -> 进入 Ad 层级 -> 上传引导视频并选择上传 Playable `.html` 文件。Meta 上传器会在数秒内给出结构、外链与 CTA 函数校验结果；右侧预览器点击 CTA 时若顶部弹出绿/蓝色成功捕获事件提示条，说明桥接正常。
2. **Meta Creative Hub 真机实测**：将包导入 Creative Hub 生成预览推送到绑定账号的手机 Facebook / Instagram App 中，重点核验刘海屏顶部头栏是否遮挡 UI、音频在静音键开启时的表现以及低端安卓机帧率。

### 7.3 真实生产踩坑总结与提审 Checklist
- [ ] **禁止混淆 `FbPlayableAd.onCTAClick`**：Playcools 2026-03 线上事故证实，使用 `JavaScriptObfuscator` 开启字符串数组加密会把 `FbPlayableAd.onCTAClick` 变成混淆字典调用，导致内部预检器与 Meta 后台静态扫描双双报错；压缩代码时务必保持 `mangle: false` 或将 `FbPlayableAd`、`onCTAClick` 加入保留字白名单。
- [ ] **2 MB 临界值果断切 `facebook-zip`**：当原始素材超过 ~1.4 MB 时，Base64 内联后的单 HTML 极易突破 2 MB；此时不要反复压糊图片，直接交付 `facebook-zip` 即可。
- [ ] **广告后台引导视频已备齐**：提审前确认买量团队已拿到配套的引导视频，避免只有 HTML 无法在 Ads Manager 发布广告。

---

## 8. 待确认边界与官方参考资料

- **三层证据边界说明**：
  - **已从官方公开渠道与后台校验器确认**：`FbPlayableAd.onCTAClick()` 无参跳转协议、禁止 `mraid.js`、禁止外部 HTTP/HTTPS 网络请求、禁止 JS 重定向、App Promotion 战役需配套引导视频（Lead-in Video）。
  - **已由 Adseed / Playcools 生产实践验证**：单 HTML 控制在 2 MB 内最稳妥，2 MB ~ 5 MB 区间切换 `facebook-zip`（`split-scripts`）可稳定过审；保留未混淆的 `FbPlayableAd.onCTAClick` 明文可 100% 通过静态扫描。
  - **受限文档与待向 Meta AM 确认项（Grade B 原因）**：Meta 开发者文档（`developers.facebook.com`）与部分 Business Help 详细规格表对未登录环境存在访问拦截，且不同广告账户/投放版位上传器对单 HTML 字节上限（严格 2 MB vs 部分入口放宽至 5 MB）存在历史灰度差异；遇到临界包体请以目标投放账户 **Meta Ads Manager Playable Preview** 的实时上传结果为准。
- **官方参考资料**：
  - [Meta for Developers — Playable Ads Overview](https://developers.facebook.com/docs/app-ads/formats/playable-ad/)
  - [Meta Business — Playable Ad Format](https://www.facebook.com/business/ads/playable-ad-format)
