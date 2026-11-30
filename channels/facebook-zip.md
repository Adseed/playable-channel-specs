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
    notes: "与单文件 facebook 一致，在 Meta Ads Manager 的 App Promotion 广告层级上传 Playable .zip 包时，强制要求在后台配套上传一段引导视频（Lead-in / Intro Video，带系统 Tap to Try 提示），用于在 Facebook / Instagram Feed、Stories、Reels 中吸引用户点击进入试玩；Audience Network 部分版位可直接全屏展示试玩或作为激励视频 IEC。引导视频在广告后台独立配置，不计入也不打入本 5 MB ZIP 包内。"
  testingTools:
    - name: "Meta Ads Manager — Playable Source Upload & Preview"
      url: "https://adsmanager.facebook.com/"
      usage: "在 App Promotion 广告编辑页选择上传 Playable .zip 归档，实时检验 5 MB 包体上限、100 文件数上限、根级 index.html 结构与拆分 JS 中的 FbPlayableAd.onCTAClick() 静态扫描，并在内置预览器验证点击回调。"
    - name: "Meta Creative Hub"
      url: "https://business.facebook.com/latest/creativehub"
      usage: "导入 .zip 试玩包创建广告样机（Mockup），生成分享预览链接或推送至绑定账号的 Facebook / Instagram 手机端真机实测加载速度、相对路径解析与顶栏安全边距。"
delivery:
  artifactFormat: zip
  zipLayout: split-scripts
  entryFile: "index.html"
  requiredFiles: ["index.html", "runtime.js", "channel-adapter.js", "runtime-artifact.js"]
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
  notes: "核心防误报规则（Playcools 真实排障教训）：解压 .zip 后，预检器必须将根目录 index.html 与包内所有外部 .js 文件（如 runtime.js、channel-adapter.js、game.js 等）的文本拼接合并后再扫描 FbPlayableAd.onCTAClick，严禁只读 index.html 否则会 100% 误报缺失跳转函数！同时校验：(1) 压缩后 .zip <= 5,242,880 bytes（5 MB）；(2) ZIP 内总文件数 <= 100；(3) index.html 必须直接位于 ZIP 一级根目录（禁止外层多套一级文件夹）；(4) 单个内联 <script> 块 <= 2 MB，所有本地资源须用相对路径且在包内真实存在；(5) 严禁 mraid.js 与任何外部 http(s):// 请求。"
reviewRedLines:
  - "压缩后 .zip 包体超过 5 MB（5,242,880 bytes）或 ZIP 内文件总数超过 100 个"
  - "未将大体积可执行脚本拆出 index.html（若仅把一个超过 2 MB 的全内联单 HTML 原封不动塞进 ZIP，仍会触发 Meta 对主入口 index.html / 单个内联 <script> 的 2 MB 审查上限而上传失败）"
  - "ZIP 一级根目录缺少 index.html（如打包文件夹时多套了一层外层目录 my-ad/index.html）或相对脚本路径无法解析"
  - "包含任何 mraid.js 引用、外部 HTTP/HTTPS 网络请求、window.location 重定向，或未保留明文 FbPlayableAd.onCTAClick() 调用"
  - "内部渠道预检工具解压 ZIP 时只扫描 index.html 而漏扫拆分出的外部 .js 文件，造成 Missing FbPlayableAd 假阳性误报"
evidence:
  grade: B
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Meta for Developers — Playable Ads Overview"
      url: "https://developers.facebook.com/docs/app-ads/formats/playable-ad/"
    - title: "Meta Business — Playable Ad Format"
      url: "https://www.facebook.com/business/ads/playable-ad-format"
---

# Facebook · ZIP 渠道投放规范与工程实践（`facebook-zip`）

## 1. 渠道定位与投放版位

`facebook-zip` 是面向 **Meta 全系流量（Facebook Feed / Stories / Reels、Instagram Feed / Stories / Reels、Meta Audience Network）投放中大型高品质 Playable（2 MB ~ 5 MB）的首选主力交付形态**。

### 1.1 为什么需要独立的 `facebook-zip`（相比单文件 `facebook`）
在 Meta Ads Manager 中，虽然单文件 `.html`（参见 `facebook.md`）部署简单，但同时面临两大瓶颈：**Base64 编码的 33% 体积膨胀**，以及 **Meta 上传校验器对入口 `index.html` 本身 / 单个内联 `<script>` 块约 2 MB 的体积限制**。`facebook-zip` 一次性解决了这两个工程卡点：
1. **释放完整 5 MB 预算**：外层 `.zip` 的 Deflate 压缩能够把 JSON 场景配置、JS 代码以及 Base64 编码开销全部压回接近原始二进制字节数，让原本单 HTML 高达 6.5 MB 的富媒体作品压缩进 **5 MB** 以内；
2. **拆分脚本绕开内联上限（`split-scripts`）**：将引擎运行时、渠道桥接与业务逻辑拆分为同级独立 `.js` 文件并通过 `<script src="./...">` 相对引用，避免单个 HTML / 内联脚本块体积超限被拒。

### 1.2 投放版位与广告后台配套素材（`campaignContext`）
- **适用战役与版位**：Meta **App Promotion（应用安装/推广）**，覆盖 Facebook / Instagram 信息流、Stories、Reels 及 Audience Network 应用内插屏/激励视频试玩位。
- **强制配套引导视频（Lead-in Video）**：
  - 与上传单文件 HTML 完全一致，在 Meta Ads Manager 广告层级上传 `facebook-zip` 压缩包时，**必须在后台同步配置一段引导视频（Lead-in Video）**。
  - 用户在信息流中先看到带 `"Tap to Try"` 提示的引导视频，点击后全屏加载解压后的 `index.html`。引导视频走广告后台独立视频槽位，不占用本 ZIP 的 5 MB 配额。

---

## 2. 交付包规格与大小口径

- **交付物理形态**：标准 **`.zip` 压缩归档**，`index.html` 必须直接位于 ZIP **第一级根目录**（严禁把外层文件夹一起打包导致变成 `folder/index.html`）。
- **大小与文件数口径**：
  - **压缩包总体积**：上传的 `.zip` 文件上限 **5 MB（5,242,880 bytes）**，工程推荐目标 **≤ 5,000,000 bytes**；
  - **文件总数上限**：ZIP 内包含的全部文件数 **≤ 100 个**；
  - **入口 HTML 与单内联脚本限制**：建议将大块可执行 JS 拆分为独立 `.js` 文件（若第三方引擎采用外置资源树方案，也可将图片/音频放在相对子目录如 `./assets/bg.png`，只要总文件数 ≤ 100 且入口 `index.html` 本身 ≤ 2 MB）。
- **Adseed 生产包物理结构（`split-scripts` 4 文件确定性布局）**：
  ```text
  facebook-zip-playable.zip
  ├── index.html            # 根入口 HTML（安全序列化配置与内联素材清单，相对路径引用以下 3 个脚本）
  ├── runtime.js            # 引擎生产运行时（独立 classic-script 文件）
  ├── channel-adapter.js    # Meta FbPlayableAd CTA 与可见性适配脚本（独立文件）
  └── runtime-artifact.js   # 作品编译业务逻辑代码（独立文件）
  ```
  > **架构优势**：文件数恒定为 **4 个**（远低于 100 文件红线），既将百 KB ~ MB 级可执行脚本彻底移出 `index.html`，又免去了上百个零散碎图/音频文件在特殊移动 WebView 下的相对路径大小写与 MIME 兼容隐患（【生产实践已验证】）。
- **严格技术禁令**：
  - **严禁 `mraid.js`**：包内任何 HTML 或 JS 文件均不得引用 `mraid.js` 或调用 MRAID 接口；
  - **严禁外部网络请求**：所有 `<script>`、`<img>`、CSS、字体与音视频必须全部自包含在 ZIP 包内部，禁止任何运行时 HTTP/HTTPS 外链请求；
  - **禁止绝对路径**：引用包内同级或子目录文件必须使用相对路径（如 `./channel-adapter.js` 或 `js/game.js`），切勿写成 `/channel-adapter.js`（根斜杠在托管沙盒子路径下会 404）。

---

## 3. 方向、视口与附属文件

- **屏幕方向（竖屏优先 + 响应式适配）**：
  - 无需 `config.json` 或特定 `<meta>` 方向声明。Meta 移动端核心流量（Reels / Stories / Feed）以 **9:16 竖屏（Portrait）** 为绝对主力，Audience Network 兼有竖屏与横屏。作品应基于窗口实时宽高自适应布局，优先确保竖屏体验。
- **附属侧车文件**：ZIP 包内无需 `config.json` 或缩略图侧车；引导视频与广告创意文案在 Meta Ads Manager 广告层级配套上传。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 宿主桥接与商店跳转
- **全局对象**：Meta 宿主环境自动注入 **`window.FbPlayableAd`**（无需远程引入 SDK）。
- **CTA 跳转方法**：玩家主动点击下载按钮时执行无参调用：
  ```js
  window.FbPlayableAd.onCTAClick();
  ```
  > 注意：在拆分脚本的 ZIP 包中，这行明文调用通常位于外部 `.js` 文件（如 `./channel-adapter.js` 或 `./game.js`）中，Meta 官方上传校验器会扫描 ZIP 内的 `.js` 文件识别该调用。

### 4.2 引擎无关：标准原生 HTML/JS 最小接入模板（拆分脚本 `.zip` 结构）

任何第三方引擎或构建脚本在生成 Meta ZIP 包时，均可直接对照以下最小双文件（`index.html` + `playable-sdk.js`）结构打包到 ZIP 根目录：

**1. 根目录 `index.html`（保持轻量，通过相对路径加载外部 JS）：**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
  <title>Playable Ad</title>
  <style>
    html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #111; touch-action: none; }
    #stage-wrap { position: relative; width: 100%; height: 100%; padding-top: env(safe-area-inset-top); }
    #cta-btn { position: absolute; left: 50%; bottom: 40px; transform: translateX(-50%); padding: 14px 32px; font-size: 18px; }
  </style>
</head>
<body>
  <div id="stage-wrap">
    <canvas id="game-canvas"></canvas>
    <button id="cta-btn" type="button">Install Now</button>
  </div>
  <!-- 使用 ./ 相对路径加载同级拆分出的脚本，规避单 HTML 内联 <script> 大小限制 -->
  <script src="./playable-sdk.js"></script>
  <script src="./game-bundle.js"></script>
</body>
</html>
```

**2. 根目录 `playable-sdk.js`（承载 Meta 桥接、静音门控与本地回退）：**
```js
(function () {
  var audioUnlocked = false;
  var containerVisible = !document.hidden;

  function syncMediaState() {
    var shouldPlayAudio = audioUnlocked && containerVisible;
    if (window.__GAME_ENGINE__ && typeof window.__GAME_ENGINE__.setAudioEnabled === "function") {
      window.__GAME_ENGINE__.setAudioEnabled(shouldPlayAudio);
    }
  }

  window.addEventListener("pointerdown", function () {
    audioUnlocked = true;
    syncMediaState();
  }, { once: true, passive: true });

  document.addEventListener("visibilitychange", function () {
    containerVisible = document.visibilityState === "visible";
    syncMediaState();
  });

  window.gameStart = function () { containerVisible = true; syncMediaState(); };
  window.gameClose = function () { containerVisible = false; syncMediaState(); };

  // 导出全局跳店函数，明文保留 FbPlayableAd.onCTAClick() 供 Meta 静态扫描
  window.triggerMetaInstall = function (fallbackIosUrl, fallbackAndroidUrl) {
    if (window.FbPlayableAd && typeof window.FbPlayableAd.onCTAClick === "function") {
      window.FbPlayableAd.onCTAClick();
      return;
    }
    var isApple = /iPad|iPhone|iPod|Macintosh/i.test(navigator.userAgent || "");
    var url = isApple ? fallbackIosUrl : fallbackAndroidUrl;
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("cta-btn");
    if (btn) {
      btn.addEventListener("click", function () {
        audioUnlocked = true;
        window.triggerMetaInstall(
          "https://apps.apple.com/app/id000000000",
          "https://play.google.com/store/apps/details?id=com.example.game"
        );
      });
    }
  });
})();
```

### 4.3 Adseed 作品内渠道感知特别提醒
在 Adseed 体系中，虽然 `facebook` 与 `facebook-zip` 共用同一个底层 `facebook` Adapter，但作品运行时的只读渠道身份 `ctx.host.channel` 在本包下精确等于 **`'facebook-zip'`**（曾有别名历史映射如 Playcools 的 `facebook_split -> facebook`）。作者若需对 Meta 渠道统一调整 UI，请务必同时判断：
```ts
const isMeta = ctx.host.channel === 'facebook' || ctx.host.channel === 'facebook-zip'
```

---

## 5. 创意内容与交互投放准则

- **无声可玩与首交互解锁音频**：首次真实触摸前严禁出声；核心玩法需配合清晰的图形指引（允许使用引导手势）。
- **顶栏安全边距与禁自绘关闭按钮**：Meta 原生顶栏覆盖应用图标与右侧关闭按钮，创意严禁自绘关闭按钮，顶部关键 UI 须留足 `56px+` 安全距离。
- **严禁无交互自动跳店**：所有 `FbPlayableAd.onCTAClick()` 调用必须绑定在真实用户交互 / CTA 点击上。

---

## 6. 数据上报与事件埋点

- 无创意内自定义关卡进度上报 JS API；严禁在包内任何 `.html` 或 `.js` 中嵌入 Facebook Pixel、App Events 网络请求或第三方统计探针。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 自动化预检器（Validator）实现要点（血泪防坑必读！）
> **Playcools 2026-03 真实线上事故复盘**：在 `facebook-zip`（及历史 `facebook_split`）包中，所有 JS 逻辑与 `FbPlayableAd.onCTAClick()` 都被拆分到了外部 `.js` 文件（如 `channel-adapter.js`）。早期预检工具解压 ZIP 后**只读取了 `index.html` 的字符串**去匹配 `FbPlayableAd`，结果导致所有合规的 Facebook ZIP 包 100% 误报 `Missing FbPlayableAd.onCTAClick`！

开发 ZIP 渠道预检器时必须严格遵守以下算法：
1. **归档结构与体积检查**：校验压缩后 `.zip <= 5,242,880 bytes`；遍历非目录 Entry 总数 `<= 100`；确认一级根路径直接存在 `index.html`（即 `entryName === 'index.html'`，而不是 `dist/index.html`）。
2. **跨文件代码聚合扫描（关键）**：将根目录 `index.html` 与 ZIP 内**所有 `.js` 后缀文件**解码为 UTF-8 字符串拼接成完整源码视图，再检查：
   - 必须包含未混淆的字面量 `FbPlayableAd.onCTAClick`；
   - 禁止出现 `mraid.js`、外部 `http://` / `https://` 资源加载或 `window.location` 强跳。
3. **相对路径完整性校验**：解析 `index.html` 中所有 `<script src="...">`、`<link href="...">`、`<img src="...">`，确认其均为相对路径（无前导 `/`）且目标文件在 ZIP Entry 集合中真实存在。
4. **渠道别名兼容**：若外部导入包文件名带有 `facebook_split`、`facebook-zip`、`fb_zip` 等命名，预检路由应统一映射至本 `facebook-zip` 规格，切勿当作未知渠道抛 `400 BadRequest` 中断整批检测。

### 7.2 本地与官方测试方法
1. **本地解压预览不要直接双击 `file://`**：由于 `index.html` 通过相对路径加载 `./runtime.js` 等外部脚本，在部分开启严格本地文件隔离的浏览器中直接双击打开可能受阻；请在解压目录运行静态 HTTP 服务（如 `npx serve .` 或 `python3 -m http.server`）打开预览。
2. **Meta Ads Manager / Creative Hub 实测**：将 `.zip` 直接上传至 Meta Ads Manager 的 Playable Source 或 Creative Hub 样机工具，确认上传进度条走完无红字报错，并在真机 Facebook / Instagram 客户端内点按 CTA 验证商店唤起。

### 7.3 提审自检 Checklist
- [ ] ZIP 解压后第一层直接就是 `index.html`（用 `unzip -l playable.zip` 检查无顶层冗余文件夹，且不含 macOS `__MACOSX/.DS_Store` 垃圾文件避免浪费 100 文件名额）。
- [ ] 压缩后 `.zip` 大小 `<= 5 MB`，且大体积 JS 已拆出 `index.html`。
- [ ] 代码压缩器未混淆 `FbPlayableAd.onCTAClick` 标识符。
- [ ] 已向投放同学同步提供或确认配套的广告后台引导视频（Lead-in Video）。

---

## 8. 待确认边界与官方参考资料

- **三层证据边界说明**：
  - **已从官方公开渠道与上传校验器确认**：`.zip` 交付格式、5 MB 压缩包上限、最多 100 个文件、根目录 `index.html`、`FbPlayableAd.onCTAClick()` 跳转协议、禁 `mraid.js` 与外部网络请求、广告层级需配套引导视频。
  - **已由 Adseed / Playcools 生产实践验证**：`split-scripts` 四文件布局可稳定承载 2 MB ~ 5 MB 富媒体作品通过 Meta 上传器；预检工具必须合并 ZIP 内全部 `.js` 扫描 CTA 关键字。
  - **受限文档与待向 Meta AM 确认项（Grade B 原因）**：Meta 官方未登录页面未公开 ZIP 解压后未压缩总字节数（Unpacked Total Bytes）是否存在隐性上限；对于压缩后逼近 4.8 MB ~ 5.0 MB 且包含大量高压缩比文本的极端包体，建议务必先通过目标广告账号的 **Ads Manager Playable Preview** 实测确认。
- **官方参考资料**：
  - [Meta for Developers — Playable Ads Overview](https://developers.facebook.com/docs/app-ads/formats/playable-ad/)
  - [Meta Business — Playable Ad Format](https://www.facebook.com/business/ads/playable-ad-format)
