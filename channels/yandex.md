---
channelId: yandex
displayName: "Yandex"
vendor: "Yandex (Yandex Direct / Yandex Advertising Network)"
status: active
protocolFamily: yandex-html5
campaignContext:
  placementTypes: ["display-html5-banner", "interstitial-playable", "rewarded-video-iec"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "Yandex 投放生态存在极其关键的『双轨版位分化』：① Yandex Direct 标准 HTML5 横幅（Display / App 标准展示横幅）作为独立单元投放，无需前置视频，但受 512 KB ZIP 上限与固定尺寸 <meta name=\"ad.size\"> 硬性约束；② Yandex 移动应用推广（App Campaigns / YAN 应用内全屏插屏与激励互动席位）通常与广告组内的应用图标、文案、截图及视频组合竞价优选，ZIP 包内无需内置缩略图。"
  testingTools:
    - name: "Yandex Direct — HTML5 Creative Upload Validator & Live Sandbox"
      url: "https://direct.yandex.com/"
      usage: "在 Yandex Direct 创建展示横幅或移动应用广告时直接上传 .zip 包，平台上传校验器会立即对压缩体积（标准版位 ≤ 512 KB）、index.html 体积（< 500 KB）、文件数（≤ 20）、拉丁文件名字符集、扩展名白名单、ad.size 元标签及 yandexHTML5BannerApi.getClickURLNum(1) 点击调用做静态与沙盒检查，并在预览窗中实测新窗口跳转。"
    - name: "Adfox / Yandex Mobile Ads Container Verification"
      url: "https://yandex.com/support/direct/en/efficiency/html5-banners"
      usage: "若通过 Adfox 或移动 SSP/DSP 专席投放应用内全屏富媒体/Playable，需在对应席位预览器中验证全屏自适应缩放及同步手势栈下的 window.open 未被移动 WebView 弹窗拦截器阻断。"
delivery:
  artifactFormat: zip
  zipLayout: single-html
  entryFile: "index.html"
  requiredFiles: ["index.html"]
  headMeta: []
  headHostScripts: []
  rootConfigJson: null
  requiredInputs: []
  accessModes: []
packageLimits:
  officialMaxBytes: 524288
  recommendedTargetBytes: 512000
  sizeAccountingBasis: compressed-zip-bytes
  maxFileCount: 20
  maxInlineScriptBytes: null
  allowedZipExtensions: ["css", "gif", "html", "jpeg", "jpg", "js", "json", "png", "svg"]
  externalNetworkAllowed: false
  allowedExternalUrls: []
runtimeContract:
  adseedAdapterId: yandex
  sdkDependencyMode: host-provided
  remoteSdkUrl: null
  expectedGlobals: ["yandexHTML5BannerApi"]
  ctaMethod: "window.open(yandexHTML5BannerApi.getClickURLNum(1), '_blank')"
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
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: allowed
validatorRules:
  requiredCodePatterns:
    - "yandexHTML5BannerApi"
    - "getClickURLNum"
  forbiddenCodePatterns:
    - "mraid.js"
    - "window.location.href"
    - "location.replace"
  notes: "下游渠道预检器针对 Yandex 强烈建议设计『双轨分档校验』：① 全版位硬性共性规则：必须为扁平 .zip 且内部有效文件数 ≤ 20；所有文件名仅含拉丁字符集 [-._~A-Za-z0-9]（严禁空格、西里尔俄文字母、中文字符）；所有文件扩展名必须落在 [css, gif, html, jpeg, jpg, js, json, png, svg] 白名单内（裸 .mp3/.mp4/.webp/.woff2 必须内联进 HTML）；代码明文包含 yandexHTML5BannerApi.getClickURLNum(1) 且零外部网络请求；② 分档体积与尺寸规则：『Yandex Direct 标准 HTML5 横幅档』强制校验 .zip ≤ 524,288 bytes（512 KB）、index.html < 512,000 bytes（500 KB）且 <head> 含合法固定尺寸 <meta name=\"ad.size\" content=\"width=...,height=...\">；『Yandex 移动应用内全屏 Playable 专席档』按 ≤ 5,242,880 bytes（5 MB）放行并允许响应式无固定 ad.size。"
reviewRedLines:
  - "未先确认目标投放版位就盲目交付：Yandex Direct 标准 HTML5 横幅硬性限制 .zip ≤ 512 KB（524,288 bytes）且 index.html < 500 KB，常规数 MB 的重度游戏包直接上传标准横幅位会 100% 报错超限！"
  - "ZIP 内文件总数超过 20 个，或包含白名单以外的独立媒体文件（如未内联的 .mp4、.mp3、.webp、.woff2），或文件名含空格、俄文西里尔字母、中文等非 [-._~A-Za-z0-9] 字符"
  - "CTA 未调用 yandexHTML5BannerApi.getClickURLNum(1) 动态获取点击归因 URL，或在异步定时器（setTimeout / Promise 动画回调）中延迟调用 window.open 导致被移动端浏览器拦截弹窗（popup-blocked）"
  - "投放 Yandex Direct 固定尺寸展示版位（如 320×480、480×320、300×250）时，<head> 缺少精确匹配的 <meta name=\"ad.size\" content=\"width=...,height=...\">"
  - "发起任何非包内的外部网络请求、未经点击自动弹窗跳转、首次交互前自动播放音频，或浅色背景横幅缺少与网页区分的可见浅边框"
evidence:
  grade: A
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Yandex Direct Help — Technical Requirements for HTML5 Banners"
      url: "https://yandex.com/support/direct/en/efficiency/html5-banners"
    - title: "Yandex Direct Help — Ads for Mobile Apps"
      url: "https://yandex.com/support/direct/en/campaigns/mobile-apps-ads"
---

# Yandex 渠道投放规范与工程实践（`yandex`）

## 1. 渠道定位与投放版位

`yandex` 面向俄语区（俄罗斯、白俄罗斯、哈萨克斯坦等独联体及周边国家）第一大数字广告平台 **Yandex Direct** 与 **Yandex Advertising Network（YAN，Yandex 广告联盟，覆盖数万移动 App 与网站）**。其交互式 HTML5 创意统一通过宿主容器注入的 **`window.yandexHTML5BannerApi`** 读取动态归因与商店跳转链接（支持 OneLink / AppMetrica 深度链接唤起已安装应用或跳往 Google Play / App Store / RuStore）。

### ⚠️ 核心前提：必须分清 Yandex 的“双轨版位体系”

在买量投放与渠道预检产品设计中，**Yandex 是最容易因“版位概念错位”引发交付事故的渠道**——Yandex Direct 标准自助 HTML5 横幅与移动 In-App Playable 专席在包体上限和尺寸声明上相差近 **10 倍**：

| 维度 | 轨道 A：Yandex Direct 标准 HTML5 横幅（Display / App 标准位） | 轨道 B：移动应用内全屏 Playable 专席（YAN In-App / Adfox / 代理 DSP 席位） |
| --- | --- | --- |
| **典型版位** | 固定尺寸展示/插屏位（`320×480`、`480×320`、`300×250`、`300×600`、`240×400`、`728×90`、`320×50`、`320×100` 等） | 移动游戏/工具 App 内全屏插屏试玩、激励视频互动尾卡（Rewarded IEC） |
| **ZIP 总大小上限** | **≤ 512 KB（524,288 bytes，极其严苛！）** | 实战与 Playcools 渠道检测标准通常按 **≤ 5 MB**（Adfox 多文件归档另有单资产 ≤ 300 KB / 视频 ≤ 1 MB / ≤ 50 文件规则） |
| **`index.html` 上限** | **< 500 KB**（部分特殊首页展位甚至要求 ≤ 150 KB） | 随总压缩包上限放宽 |
| **`<meta name="ad.size">`** | **强制必填**，且宽高必须与所投版位像素严格一致（如 `width=320,height=480`） | 全屏自适应版位按窗口视口动态铺满（Adseed 当前通用 `yandex` 导出未写死固定 `ad.size`） |
| **适用创意复杂度** | 仅适合极轻量原生 DOM/Canvas 2D 微交互或高压缩矢量/雪碧图交互卡片 | 适合包含完整 2D/WebGL 游戏引擎、多张压缩贴图与音效的标准试玩游戏 |

> **给下游买量/预检产品的关键设计建议**：在 Yandex 预检面板中应明确提供 **「标准 HTML5 横幅（512 KB + 固定 `ad.size`）」** 与 **「移动全屏 Playable（5 MB + 响应式）」** 两档切换提示，避免投手拿着 3.5 MB 的常规重度试玩包去传 Yandex Direct 标准 512 KB 横幅入口！

---

## 2. 交付包规格与大小口径

- **交付形态**：**`.zip` 压缩归档**，第一层根目录包含唯一入口 `index.html`。
  ```text
  yandex-playable.zip
  └── index.html          # [推荐] single-html 全内联布局，仅 1 个文件，天然满足 ≤ 20 文件与扩展名限制
  ```
- **文件数量与大小口径（以官方公开最严标准为 Frontmatter 基准）**：
  - **官方标准 HTML5 归档上限**：压缩后 `.zip` **≤ 512 KB（524,288 bytes）**，且解压后的 `index.html` **< 500 KB**；
  - **ZIP 内最大文件数**：**≤ 20 个文件**（系统会自动忽略 `__MACOSX`、`.DS_Store`、`Thumbs.db`，但正式打包管线应直接剔除它们）；
  - **多文件模式下的扩展名严格白名单**：仅允许 **`.html`、`.js`、`.json`、`.css`、`.jpeg`、`.jpg`、`.gif`、`.png`、`.svg`**。若项目含有 `.webp`、`.mp3`、`.mp4`、`.woff2` 等格式，**绝对不能作为独立文件裸放在 ZIP 中**，必须作为 Data URI / Base64 内联进 `index.html` 或脚本内！
- **严苛的文件名字符集约束**：
  - 归档名及包内所有文件/目录路径**只允许包含拉丁字母（`A-Z`、`a-z`）、数字（`0-9`）以及连字符 `-`、点号 `.`、下划线 `_`、波浪号 `~`**（正则：`^[-._~A-Za-z0-9]+$`）；
  - **严禁出现空格、俄文西里尔字母（Кириллица）、中文字符或百分号编码符号**。
- **零外部网络请求**：
  - 创意必须 100% 包内自包含，运行时严禁请求任何外部 CDN 脚本、远程字体、统计像素或外部图片音视频（`yandexHTML5BannerApi` 由 Yandex 容器环境在宿主侧直接提供，无需远程 `<script>` 引入）。

---

## 3. 方向、视口与附属文件

- **无 `config.json`、无缩略图附属文件**：Yandex 不读取根目录 `config.json`。
- **`<meta name="ad.size">` 的取舍规则**：
  - **当投放固定尺寸 HTML5 横幅版位时**：必须在 `<head>` 中显式声明目标槽位尺寸，例如竖屏全屏插屏槽 `320×480` 或横屏槽 `480×320`：
    ```html
    <meta name="ad.size" content="width=320,height=480">
    ```
    （注：历史 Playcools 导出模板曾默认写入 `width=480,height=320` 以通过固定横幅校验器。）
  - **当投放全屏响应式移动 Playable 版位时**：通过 `window.innerWidth` / `window.innerHeight` 与 `resize` 事件同时适配竖屏（Portrait）与横屏（Landscape）（Adseed 当前 `yandex` 导出采用该全屏响应式方案，不硬编码单一固定像素宽高）。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 `window.yandexHTML5BannerApi` 点击地址协议

Yandex 容器不提供 `ready` / `complete` 等游戏生命周期回调，其唯一且强制的核心接口是读取动态归因点击地址：

```javascript
var clickUrl = window.yandexHTML5BannerApi.getClickURLNum(1);
```

- 参数 `1` 代表 Yandex Direct 广告后台配置的第 1 号主推广链接（对于移动应用广告系列，Yandex 会将 AppMetrica / 归因追踪链接或应用商店跳转链接注入该槽位，自动处理 Deep Link 唤起已装 App 或回落应用商店）。
- **严禁在上线包中把点击跳转写死成固定商店 URL**：若未通过 `yandexHTML5BannerApi.getClickURLNum(1)` 获取地址，Yandex Direct 审核器会判定点击追踪缺失并直接拒审，且投放将丢失全部点击归因！

### 4.2 关键工程铁律：必须在用户同步点击手势栈中打开窗口！

与 MRAID `mraid.open()` 或 TikTok `openAppStore()` 由客户端 Native 拦截不同，Yandex HTML5 创意拿到 `getClickURLNum(1)` 返回的 URL 字符串后，**需要创意自身通过新窗口（`target="_blank"` 或 `window.open(url, '_blank')`）打开它**！

这带来了一条极其关键的浏览器安全约束：
- **`window.open(url, '_blank')` 必须严格位于用户真实 `click` / `pointerup` 事件的同步调用栈内！**
- **绝对禁止**在玩家点击下载按钮后，先执行 `setTimeout(..., 300)`、`await playButtonBounceAnimation()` 或 `requestAnimationFrame` 再调用跳店方法——一旦脱离浏览器瞬时用户激活（Transient User Activation），iOS Safari 与 Android Chrome WebView 会立即将其拦截并返回 `null`（在 Adseed 运行时中会如实结算为 `rejected: popup-blocked`）！

### 4.3 引擎无关的最小标准接入范例（原生 HTML + JS）

下面给出两种场景的标准参考实现：

#### 场景一：Canvas / WebGL 游戏型 Playable（同步手势调用 `window.open` + 安全置空 `opener`）

```html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover" />
  <!-- 若投放 Yandex Direct 固定尺寸版位（如 320x480），请取消下一行注释并填写精确槽位宽高 -->
  <!-- <meta name="ad.size" content="width=320,height=480" /> -->
  <title>Playable Ad</title>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #1e293b;
      box-sizing: border-box;
      /* Yandex 视觉合规建议：为创意保留 1px 清晰边框，防止与浅色宿主页面边界混淆 */
      border: 1px solid rgba(148, 163, 184, 0.4);
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
    }
    #stage {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    #cta-btn {
      padding: 14px 30px;
      font-family: sans-serif;
      font-size: 18px;
      font-weight: 700;
      color: #111827;
      background: #ffcc00;
      border: none;
      border-radius: 12px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div id="stage">
    <button id="cta-btn" type="button">Скачать</button>
  </div>

  <script>
    (function () {
      // 本地普通浏览器预览回退链接（线上宿主存在 yandexHTML5BannerApi 时永远优先走官方 API）
      var FALLBACK_STORE_URL = 'https://play.google.com/store/apps/details?id=com.example.game';

      function openUrlSafely(url) {
        var opened = window.open(url, '_blank');
        if (opened) {
          opened.opener = null;
          return true;
        }
        return false;
      }

      // 必须在真实 click 事件同步调用栈内直接执行，严禁包裹在 setTimeout / Promise 中！
      function handleCtaClick() {
        if (
          window.yandexHTML5BannerApi &&
          typeof window.yandexHTML5BannerApi.getClickURLNum === 'function'
        ) {
          var clickUrl = window.yandexHTML5BannerApi.getClickURLNum(1);
          if (typeof clickUrl === 'string' && clickUrl.length > 0) {
            openUrlSafely(clickUrl);
          }
          return;
        }
        // 仅在无 Yandex 容器的本地调试环境回退
        openUrlSafely(FALLBACK_STORE_URL);
      }

      document.getElementById('cta-btn').addEventListener('click', handleCtaClick);

      // 监听页面可见性：切后台时静音并暂停动画
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          // 暂停所有音频与高频渲染循环
        }
      });
    })();
  </script>
</body>
</html>
```

#### 场景二：Yandex Direct 标准轻量 DOM 横幅（官方推荐 `<a target="_blank">` 静态绑定写法）

若制作 ≤ 512 KB 的标准固定尺寸 HTML5 横幅，也可直接使用原生 `<a>` 标签在初始化时绑定 `href`，完全免疫浏览器弹窗拦截：

```html
<meta name="ad.size" content="width=300,height=250" />
<!-- 省略样式 -->
<a id="click_area" href="#" target="_blank" rel="noopener">Установить</a>
<script>
  if (window.yandexHTML5BannerApi && typeof window.yandexHTML5BannerApi.getClickURLNum === 'function') {
    document.getElementById('click_area').href = window.yandexHTML5BannerApi.getClickURLNum(1);
  }
</script>
```

---

## 5. 创意内容与交互投放准则

- **同步点击跳转与禁止自动弹窗**：只有用户主动点击行为才能打开目标页，严禁加载时、鼠标悬停时或倒计时结束时自动弹窗。
- **俄语区视觉与法律合规细节（Yandex 人工审核重点）**：
  - **可见外边框（Visible Frame）**：Yandex Direct 严格要求背景为白色、透明或浅色的 HTML5 横幅**必须带有清晰的 1px 闭合边框**，不得与宿主网页背景融为一体误导点击；
  - **禁止高频闪烁与惊悚干扰元素**：不得模仿 Windows/iOS 系统报错弹窗、不得包含剧烈频闪动画；
  - **本地化与年龄分级标识**：面向俄语市场投放移动游戏时，广告文案语言须与目标地区匹配（如俄语），并按应用类别合规展示必要的年龄分级标识（如 `0+`、`6+`、`12+`、`16+`、`18+`）。
- **音频与CPU占用合规**：首次用户真实交互前必须保持静音；Yandex 沙盒会对导致页面卡顿的极端高 CPU 死循环脚本直接拒审。

---

## 6. 数据上报与事件埋点

- `window.yandexHTML5BannerApi` 仅提供 `getClickURLNum(index)` 点击目标获取能力，**不提供创意内关卡进度、开始试玩或通关结束的 JS 上报接口**。
- 广告展示量、点击量、CTR 及后续激活/付费归因均由 Yandex Direct 与 AppMetrica（或已对接的三方 MMP）在点击与安装链路自动统计；由于禁止外部网络请求，不得在包内自行发送第三方 HTTP 埋点。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 经典工程踩坑总结

1. **512 KB 标准入口 vs 5 MB Playable 席位撞墙**：
   - 包含完整 WebGL 游戏引擎运行时（通常仅引擎 JS 压缩后即占 150~300 KB）的富媒体试玩包，几乎不可能在带丰富位图和音效的前提下压进 `512 KB`。若客户明确告知要传 **Yandex Direct 标准自助 HTML5 Banner 位**，必须改用极简原生 Canvas/DOM + SVG/高压缩图集方案，并在 `<head>` 补齐 `<meta name="ad.size">`；只有投放 **Yandex 移动全屏 Playable 专席** 时才适用数 MB 的重度游戏包。
2. **按钮缩放动画延迟导致跳店失败（`popup-blocked`）**：
   - 不少游戏把“点击按钮 → 播放 200ms Q 弹缩放动画 → 动画 `onComplete` 回调里调 `openStore`”写成通用组件。这在 Mintegral / TikTok 原生桥里也许能侥幸通过，但在 Yandex 的 `window.open(getClickURLNum(1), '_blank')` 机制下会 **100% 触发移动端弹窗拦截**！务必在指针按下/抬起的同步瞬间立即触发跳店。
3. **俄文文件名导致归档直接拒收**：
   - 俄语区设计师常将导出的归档或内部图片命名为俄文（如 `баннер_игра.zip`），Yandex 静态校验器只接受 `[-._~A-Za-z0-9]`，遇到非拉丁字符会直接报错。

### 7.2 提审前自检 Checklist（Pre-flight Checklist）

- [ ] **已确认版位轨道**：标准 HTML5 横幅确认 `.zip` **≤ 512 KB**、`index.html` **< 500 KB** 且含精确 `<meta name="ad.size" content="width=...,height=...">`；移动应用内 Playable 专席确认符合对应席位 MB 上限且支持全屏自适应；
- [ ] `.zip` 内总文件数 **≤ 20 个**，无 `__MACOSX`、`.DS_Store`、`Thumbs.db`；
- [ ] 包名及包内所有路径 100% 仅使用 `[-._~A-Za-z0-9]` 拉丁字符，无空格、无俄文、无中文；
- [ ] 包内无白名单（`css/gif/html/jpeg/jpg/js/json/png/svg`）以外的裸文件；
- [ ] 代码明文包含 `yandexHTML5BannerApi.getClickURLNum(1)`，且 `window.open(..., '_blank')` 在真实点击同步栈内执行（并设置 `openedWindow.opener = null`）；
- [ ] 零外部网络请求，首交互前静音，无自动弹窗，浅色背景已加清晰边框。

---

## 8. 待确认边界与官方参考资料

- **待与 AM / 投放后台进一步确认的边界**：
  - 每次对接新 Yandex 广告主账户前，务必核实其买量团队走的是 **Yandex Direct 自助标准 HTML5 Banner 流程（512 KB + `ad.size` 硬门槛）**，还是 **Yandex App Campaign / YAN / Adfox 移动应用内全屏 Playable 席位（多 MB 限额）**，必要时按目标槽位导出专用尺寸声明包。
- **官方参考资料**：
  - [Yandex Direct Help — Technical Requirements for HTML5 Banners](https://yandex.com/support/direct/en/efficiency/html5-banners)
  - [Yandex Direct Help — Ads for Mobile Apps](https://yandex.com/support/direct/en/campaigns/mobile-apps-ads)
