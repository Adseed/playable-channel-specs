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
    notes: "在 Snapchat Ads Manager 创建 App Promotion（应用推广）广告时，App Playables 并不是裸投 HTML5，而是作为广告单元（支持 Single Image or Video Ads、Story Ads 或 AR Ads）的试玩附件（Playable Asset）挂载。投放后台必须先配置主广告视觉素材（Top Snap 竖屏前置视频或图片，推荐 1080x1920 9:16 竖屏视频），用户上滑或点击 CTA 后全屏拉起本 Playable .zip 包。主视觉视频在广告后台独立上传，不打入 ZIP 包内。"
  testingTools:
    - name: "Snapchat Ads Manager — Creative Library & Snapcode Preview"
      url: "https://ads.snapchat.com/"
      usage: "登录 Snapchat Ads Manager -> Creative Library（或在 App Promotion 创编流的 Playable Asset 区域）上传 .zip 包完成官方结构与大小校验；打开该创意详情获取生成的 Snapcode（通常数分钟生效，有效期 7 天），使用手机 Snapchat App 相机对准屏幕 Snapcode 长按即可在真机端完整试玩并验证 CTA 跳转。"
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
    - "ScPlayableAd.onCTAClick"
  forbiddenCodePatterns:
    - "mraid.js"
    - "mraid.open"
    - "window.location"
  notes: "Snapchat 预检四项硬指标：(1) 压缩后 .zip <= 5,242,880 bytes（5 MB）；(2) 扁平一级根目录校验——遍历所有非空 ZIP Entry 名称，严禁包含任何路径分隔符 '/'（禁止任何嵌套子文件夹，也禁止 __MACOSX/ 隐藏目录），且必须同时包含 index.html 与 config.json；(3) 解析根目录 config.json，严格断言 parsed.orientation === 1（竖屏独占，写 0 或 2 一律报错）；(4) 合并 HTML 与同级 JS（如有）扫描明文 ScPlayableAd.onCTAClick，并阻断任何历史遗留的 mraid.js / mraid.open 引用。"
reviewRedLines:
  - "作品仅支持横屏布局，或根目录 config.json 缺失、orientation 未设为 1（Snapchat App Playables 官方仅支持竖屏 Portrait，orientation 必须为 1！）"
  - "ZIP 包内存在嵌套子文件夹或外层包裹目录（Snapchat 官方要求所有文件平铺在一级根目录下，禁止子目录结构）"
  - "压缩后 .zip 包体超过 5 MB（5,242,880 bytes）"
  - "混入 mraid.js / mraid.open（历史工具常见错配），或未在用户点击 CTA 时调用明文 ScPlayableAd.onCTAClick()"
  - "运行时发起任何外部 HTTP/HTTPS 网络请求、动态加载远程素材，或使用 window.location 执行 JS 自动重定向"
evidence:
  grade: A
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Snapchat Business Help Center — App Playables"
      url: "https://businesshelp.snapchat.com/s/article/app-playables?language=en_US"
    - title: "Snapchat Business Help Center — Ad Specifications"
      url: "https://businesshelp.snapchat.com/s/topic/0TO0y000000YVdPGAW/ad-specifications"
---

# Snapchat 渠道投放规范与工程实践（`snapchat`）

## 1. 渠道定位与投放版位

Snapchat（Snap Inc.）在北美、西欧及中东高 ARPU 市场（尤其是沙特、阿联酋等 GCC 国家）的年轻移动玩家群体中拥有极高独占触达率。其 **App Playables（应用试玩广告）** 协议简洁清晰，但有两条全行业最具辨识度的硬性结构约束：**全站强制竖屏独占（Portrait Only，`orientation: 1`）** 与 **扁平一级根目录 ZIP（禁止嵌套子目录）**。

### 1.1 投放版位与广告后台配套素材（`campaignContext`，官方已核实）
- **适用推广目标与竞价**：Snapchat Ads Manager 中的 **App Promotion（应用推广）** 目标，支持以 **App Installs（应用安装）** 或 **App Purchases（应用内购买）** 作为目标竞价（Goal-Based Bids）。
- **支持的广告格式与前置配套素材（Top Snap 必填）**：
  - 在 Snapchat 广告层级中，App Playable 作为试玩附件（*Playable Asset*）挂载在具体广告格式下，官方支持挂载于：**Single Image or Video Ads（单图/单视频广告）**、**Story Ads（故事流广告）** 或 **AR Ads（AR 滤镜广告）**。
  - **前置视觉（Top Snap）要求**：买量团队在后台创建广告时，**必须配套上传主广告视觉素材**（最主流为 `1080 × 1920`、`9:16` 全屏竖版前置视频 Top Snap）。用户在 Discover / Stories / Spotlight 刷到前置视频并上滑或点击试玩行动号召后，客户端无缝展开本 `.zip` 试玩包。前置视频在 Snapchat Ads Manager 广告创意页独立上传，不打包进 Playable `.zip` 中。

---

## 2. 交付包规格与大小口径

- **交付物理形态**：标准 **`.zip` 压缩归档**（【官方已核实】）。
- **扁平一级根目录硬约束（Flat First-Level Directory）**：
  - Snapchat Business Help 官方文档明确要求：**ZIP 第一级根目录下必须直接包含主文件 `index.html` 与配置文件 `config.json`（不建议使用嵌套子文件夹）**。
  - **Adseed 生产工程布局（`single-html` + `config.json`）**：将引擎运行时、Snapchat 适配代码与全部 Base64 媒体资源内联进单个自包含 `index.html`，与 `config.json` 并列平铺在 ZIP 根部，整个归档仅有 **2 个根级文件、0 个子目录**，彻底杜绝子目录引用解析失败或 macOS 压缩附带多层目录的问题：
    ```text
    snapchat-playable.zip
    ├── index.html      # 全内联自包含主入口 HTML
    └── config.json     # 根目录方向声明 {"orientation": 1}
    ```
  - 若第三方引擎选择保留外置脚本/图片文件而不内联进 HTML，也务必把所有 `.js`、`.png` 平铺在 ZIP 一级根目录下（如 `./game.js`、`./bg.png`），不要建立 `assets/`、`js/` 等多级子文件夹，且打包时务必剔除 `__MACOSX/` 目录。
- **大小计算口径**：压缩后 `.zip` 文件总大小上限为 **5 MB（5,242,880 bytes）**，工程推荐控制在 **≤ 5,000,000 bytes**（【官方已核实】）。
- **严格技术禁令（官方已核实）**：
  - **严禁依赖 `mraid.js`**：Snapchat 试玩容器非 MRAID 容器，不得引入 `<script src="mraid.js">` 或等待 MRAID ready 事件；
  - **零外部网络请求**：禁止通过外部网络动态加载任何资产，禁止发起任何外部 HTTP/HTTPS 请求（`fetch`、`XMLHttpRequest`、远程字体或统计图片）；
  - **禁止 JS 重定向**：严禁包含 `window.location.href = ...` 等任何 JavaScript 页面跳转代码。

---

## 3. 方向、视口与附属文件

- **强制竖屏独占（Portrait Only）与 `config.json` 规范（官方已核实）**：
  - Snapchat 为纯竖屏相机与内容流产品，**App Playables 官方仅支持竖屏模式（Portrait Mode）**。
  - 根目录 `config.json` 的内容必须严格为：
    ```json
    {
      "orientation": 1
    }
    ```
    > **极易混淆点对比**：在 Snapchat 的 `config.json` 中，**`1` 代表竖屏（Portrait）**，并且是唯一合法支持值！千万不要照搬 Bigo Ads 默认的 `{"orientation": 0}` 或 TikTok 的 `{"playable_orientation": 0}`。
- **横屏项目的创作与预检拦截建议**：
  - 如果原始游戏或试玩项目仅设计了横屏（`16:9` Landscape）排版而没有适配 `9:16` 竖屏布局，直接导出 `snapchat` 会导致在竖屏视口中严重挤压变形、两侧巨幅黑边或直接被 Snapchat 审核驳回。创意制作工具或导出工作台在检测到项目仅勾选横屏时，应对 `snapchat` 渠道弹出强预警提示。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 `ScPlayableAd` 宿主跳转合同（官方已核实）
- **宿主自动注入对象**：Snapchat 客户端 WebView 原生注入全局对象 **`window.ScPlayableAd`**，无需引入任何外部 SDK 脚本文件。
- **唯一合规商店跳转调用**：当用户点击试玩内的安装/下载 CTA 按钮时，执行无参调用：
  ```js
  window.ScPlayableAd.onCTAClick();
  ```
  - **后台决定商店地址**：`onCTAClick()` 不接收任何 URL 参数，Snapchat 会自动根据设备系统（iOS / Android）打开广告主在 Snapchat Ads Manager 中配置的 App Store 或 Google Play 页面。
  - **本地浏览器验收回退**：在桌面或手机普通浏览器直接打开 `index.html` 时不存在 `window.ScPlayableAd`，此时方可回退打开预览测试用的商店链接。

### 4.2 引擎无关：标准原生 HTML/JS 最小接入模板

任何第三方引擎或打包脚本均可按以下两个根级文件构造合规的 Snapchat Playable `.zip` 包：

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
  <!-- 严禁引入 mraid.js 或任何外部 HTTP/HTTPS 资源 -->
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
      // 1. 首交互前静音控制 + 页面可见性暂停/恢复
      var userInteracted = false;
      var docVisible = document.visibilityState !== "hidden";

      function updateAudioAndLoop() {
        var enableAudio = userInteracted && docVisible;
        // 同步控制游戏引擎主音量与挂起状态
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
      }
      window.addEventListener("resize", handleResize);
      handleResize();

      // 3. CTA 点击出口：明文调用 ScPlayableAd.onCTAClick()
      function onInstallClick(fallbackIosUrl, fallbackAndroidUrl) {
        if (window.ScPlayableAd && typeof window.ScPlayableAd.onCTAClick === "function") {
          window.ScPlayableAd.onCTAClick();
          return;
        }
        // 仅在普通浏览器本地验收环境执行商店直链回退
        var isApple = /iPad|iPhone|iPod|Macintosh/i.test(navigator.userAgent || "");
        var storeUrl = isApple ? fallbackIosUrl : fallbackAndroidUrl;
        if (storeUrl) {
          window.open(storeUrl, "_blank", "noopener,noreferrer");
        }
      }

      document.getElementById("cta-btn").addEventListener("click", function () {
        userInteracted = true;
        onInstallClick(
          "https://apps.apple.com/app/id000000000",
          "https://play.google.com/store/apps/details?id=com.example.game"
        );
      });
    })();
  </script>
</body>
</html>
```

---

## 5. 创意内容与交互投放准则

- **针对 Snapchat 全屏竖版上下 UI 留足安全区**：
  - Snapchat 容器顶部带有品牌头像名称、Sponsored 标识与退出关闭控件，底部刘海/Home Indicator 区域及原生唤起过渡区容易与贴底按钮冲突。建议核心可拖拽元素与自定义 CTA 按钮距顶部至少留出 **56px ~ 72px**、距底部留出 **64px ~ 80px** 安全边距。
- **首屏直入核心玩法 & 首交互前静音**：
  - 用户从前置 Top Snap 视频已经看过前戏，进入 Playable 后应 0 等待直接开始第一次滑动/点击操作；首次触摸前必须保持静音。
- **严禁自定义关闭按钮 & 严禁自动触发跳店**：
  - 不得绘制任何伪造的关闭（`X`）或跳过按钮；不得在未经用户点击的情况下由定时器或结算逻辑自动调用 `ScPlayableAd.onCTAClick()`。

---

## 6. 数据上报与事件埋点

- **官方报表核心指标（官方已核实）**：Snapchat Ads Manager 原生追踪并展示 **CTA Clicks（试玩内行动号召点击数）** 与 **Playables Playtime（试玩互动时长）**，结合 App 端归因统计应用安装与内购。
- **无创意内自定义埋点 JS 接口**：Snapchat 未开放供 HTML5 内部主动上报子关卡进度的 JS 函数，且严禁在包内请求外部统计域名。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 历史错配大坑警示（`mraid` / `orientation: 0` 纠偏记录！）
> **Playcools -> Adseed 关键演进与纠偏**：
> 在早期 Playcools（2026-03）旧版 Cocos 导出管线中，曾出现过两处历史遗留错配：(1) 误给 Snapchat 注入了通用 `mraidJs` 脚本并把检测器临时改成了查 `mraid.open`；(2) 与 Bigo Ads 共用逻辑时把 `config.json` 写成了 `{ "orientation": 0 }`。
> **权威结论**：对照 Snapchat Business Help 官方文档核实，Snapchat App Playables **明确禁止依赖 `mraid.js`**，唯一正确的协议组合是 **`ScPlayableAd.onCTAClick()` + 根目录 `config.json`（`{"orientation": 1}`）+ 扁平根目录 `.zip`**！Adseed 新一代导出管线已彻底按此官方标准实现。任何新建的渠道包预检产品请务必以 **`ScPlayableAd.onCTAClick` + `orientation === 1`** 为唯一正确准绳，切勿沿用旧版 MRAID 错误规则！

### 7.2 自动化预检器（Validator）实现清单
1. **包体与扁平目录校验**：确认文件后缀为 `.zip`，字节数 `<= 5,242,880`；检查所有文件 Entry 的相对路径不含 `/`（即不存在任何子目录，同时拦截 macOS `zip` 命令默认塞入的 `__MACOSX/` 目录）。
2. **`config.json` 精确校验**：读取根级 `config.json` 并执行 `JSON.parse`，断言 `config.orientation === 1`（若缺失文件、JSON 语法非法或值为 `0`/`2` 直接判 Error）。
3. **入口 HTML 与 CTA 关键字扫描**：读取根级 `index.html`（及同级 `.js` 文件，如有），断言包含明文 `ScPlayableAd.onCTAClick`；若命中 `mraid.js`、`mraid.open`、外部 `http(s)://` 资源或 `window.location` 重定向直接判 Error。

### 7.3 官方 Snapcode 真机扫码测试步骤
1. 登录 [Snapchat Ads Manager](https://ads.snapchat.com/)，点击左上角菜单进入 **Creative Library**（或在 **Create Ads -> App Promotion** 广告层级的 *Playable Asset* 处点击 **Upload**）上传 `.zip` 文件。
2. 等待系统完成静态校验与处理后，在 **Creative Library** 点击该创意进入详情页，找到系统自动生成的专属 **Snapcode**（注意：新上传创意的 Snapcode 通常需要等待几分钟激活，且默认有效期为 **7 天**）。
3. 在测试手机上打开并登录 **Snapchat App**，将相机直接对准电脑屏幕上的 Snapcode 图案并**长按屏幕**完成识别，即可在真实 Snapchat 客户端容器内拉起该试玩广告，实测竖屏适配、音效启停与 `ScPlayableAd.onCTAClick()` 唤起应用商店全链路。

### 7.4 提审自检 Checklist
- [ ] 已使用竖屏（`9:16`）版式完成设计与验证，非纯横屏硬塞。
- [ ] `unzip -l snapchat.zip` 输出中只有一级根文件（含 `index.html` 与 `config.json`），无子目录、无 `__MACOSX`。
- [ ] `config.json` 内容精确为 `{"orientation": 1}`。
- [ ] 代码未混淆 `ScPlayableAd.onCTAClick`，且不含 `mraid.js` 与任何外部网络请求。
- [ ] 广告后台已准备好配套的竖屏 Top Snap 前置视频/图片素材。

---

## 8. 待确认边界与官方参考资料

- **三层证据边界说明**：
  - **已从官方公开文档核实（Grade A）**：App Promotion 目标与 Single Image or Video / Story / AR 挂载方式、`.zip` 交付格式、5 MB 压缩包上限、一级根目录包含 `index.html` 与 `config.json`、仅支持竖屏 `orientation: 1`、`ScPlayableAd.onCTAClick()` 跳转协议、禁 `mraid.js` / 禁 JS 重定向 / 禁外部 HTTP 请求、Creative Library Snapcode 扫码真机预览机制、后台统计 CTA Clicks 与 Playables Playtime。
  - **已由 Adseed / Playcools 生产实践验证**：单 HTML 全内联配合 `config.json` 的双文件扁平 ZIP 布局兼容性最佳；完成从历史错误 MRAID / `orientation: 0` 配置向官方原生 `ScPlayableAd` + `orientation: 1` 的全面纠偏。
  - **待与 Snapchat AM 或投放后台持续核对项**：
    1. 不同广告格式（如 Story Ads vs Single Video Ads vs AR Ads）对前置 Top Snap 视频的具体时长与码率上限以当期 Snapchat Ads Manager Ad Specifications 页面为准；
    2. 除压缩包 `<= 5 MB` 外，Snapchat 容器对内联 Base64 媒体解码后的运行时内存上限未公开明确数值，建议重度视频/大图创意必走 **Snapcode 真机扫码** 在中低端机型上实测。
- **官方参考资料**：
  - [Snapchat Business Help Center — App Playables](https://businesshelp.snapchat.com/s/article/app-playables?language=en_US)
  - [Snapchat Business Help Center — Ad Specifications](https://businesshelp.snapchat.com/s/topic/0TO0y000000YVdPGAW/ad-specifications)
  - [Snapchat Business Help Center — Preview Creatives in Ads Manager](https://businesshelp.snapchat.com/s/article/preview-ad?language=en_US)
