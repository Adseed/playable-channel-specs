---
channelId: bigoads
displayName: "Bigo Ads"
vendor: "BIGO (Bigo Ads)"
status: active
protocolFamily: bigo-mraid
campaignContext:
  placementTypes: ["rewarded-video-iec", "interstitial-playable", "in-feed-playable"]
  companionAssets:
    leadInVideoRequired: required
    thumbnailSidecarRequired: false
    notes: "账号需先联系 BIGO Ads AM 或销售经理开通 Playable Ads 白名单；试玩 .zip 包在 Library -> Creative -> Playable Ads 上传，ZIP 内无需缩略图附属文件。官方操作指南（id=144 Step 4）明确说明：目前仅视频创意（Horizontal & Square Video 或 Vertical Video）支持挂载展示试玩广告，创建广告时需按视频表单填写主视频、视频封面图、Logo、标题、文案与 CTA，并在 Playable Ads 栏从素材库或本地添加 .zip；若部分白名单账户已开放无视频独立试玩，需与 AM 确认。"
  testingTools:
    - name: "BIGO Ads Playable Ads Test Demo (Android APK)"
      url: "http://gdl.news-cdn.site/as/web-source/4h8/2MX9uq.apk"
      usage: "官方帮助中心（id=144）与技术文档提供的 Android 测试包（约 1.80 MB，实测 HTTP 200）。安装后打开 Playable Ads Test Demo，填入试玩链接（URL）、下载链接（DWL）与可选深度链接（DPL），选择 VERTICAL 或 HORIZON 在真实容器内检验画布适配、BGY_MRAID.gameReady()/gameEnd() 及 BGY_MRAID.open() 跳店。"
    - name: "BIGO Ads Console — Creative Library Playable Upload"
      url: "https://www.bigoads.com/help/detail?id=144"
      usage: "向 BIGO Ads AM/销售申请开通账户 Playable Ads 白名单后，登录投放后台进入 Library -> Creative -> Playable Ads 上传小于 5 MB 的 .zip 包并在素材库预览审核。"
    - name: "BIGO Ads Playable Transformer (Mintegral / Luna 转换与预检工具)"
      url: "https://docs.google.com/document/d/1Am8r56E17eMhmUT-YvH05LnuwPMmE4skPRO_cpP_YU0/edit?usp=sharing"
      usage: "需先向 AM 申请转换器白名单；登录后进入 Tools -> Playable Transformer 上传小于 5 MB 的 Mintegral 或 Luna 试玩 .zip 包，自动转换为 BIGO 格式并在右侧预览区交互触发事件完成预检后同步至 BIGO Ads 广告账户。"
delivery:
  artifactFormat: zip
  zipLayout: single-html
  entryFile: "index.html"
  requiredFiles: ["index.html", "config.json"]
  headMeta: []
  headHostScripts: []
  rootConfigJson:
    orientation: 0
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
  allowedExternalUrls: ["https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js"]
runtimeContract:
  adseedAdapterId: bigoads
  sdkDependencyMode: remote-loaded
  remoteSdkUrl: "https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js"
  expectedGlobals: ["BGY_MRAID"]
  ctaMethod: "window.BGY_MRAID.open()"
  storeUrlSource: platform-backend
  lifecycleSignals:
    ready: "window.BGY_MRAID.gameReady()"
    started: null
    complete: "window.BGY_MRAID.gameEnd()"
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
  tutorialHandPolicy: unknown
validatorRules:
  requiredCodePatterns:
    - "static-web\\.likeevideo\\.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk\\.js"
    - "\\bBGY_MRAID\\b"
    - "\\.open\\b"
    - "\\bgameEnd\\b"
  forbiddenCodePatterns:
    - "test\\.bgdsp\\.com"
    - "bigoads_playable_sdk\\.js"
    - "mraid\\.js"
    - "(?:window\\.)?location\\s*(?:\\.href\\s*=|=[^=]|\\.(?:replace|assign)\\s*\\()"
  notes: "静态预检重点核验：① 必须交付扁平根目录 .zip，第一层直接包含 index.html 与 config.json，压缩后体积严格小于 5 MB（5,242,880 bytes）；② index.html 必须包含完整 html/head/body 标签并声明 UTF-8，按官方技术指南在 <body> 内业务脚本之前静态引入正式 bgy-mraid-sdk.js；③ 代码必须同时接入 BGY_MRAID.open()（无参 CTA）与 BGY_MRAID.gameEnd()（官方明确要求），推荐接入 BGY_MRAID.gameReady()；④ 阻断已停用的 test.bgdsp.com / bigoads_playable_sdk.js、通用 mraid.js 格式、JS 跳转重定向及外部 HTTP 请求。包内与 ZIP 文件名建议使用纯 ASCII 安全字符（工程卫生建议，官方文档未明确设为硬性红线）。"
reviewRedLines:
  - "错误交付单文件 .html 而非 .zip，或 .zip 解压第一层根目录缺少 index.html 或 config.json（禁止多套一层外层目录）"
  - "压缩后 .zip 文件体积达到或超过 5 MB（官方硬性要求压缩后 < 5 MB，即 < 5,242,880 bytes）"
  - "缺失官方正式 SDK（https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js），或残留已彻底停止解析（DNS NXDOMAIN）的旧域名 test.bgdsp.com/banner/playable/bigoads_playable_sdk.js"
  - "未同时集成 window.BGY_MRAID.open()（无参 CTA）与 window.BGY_MRAID.gameEnd()（官方技术指南明确两者均须集成），或向 BGY_MRAID.open() 误传商店 URL 字符串"
  - "以 mraid.js 格式打包（例如引入 mraid.js），或在 HTML5 素材中包含 JS 跳转重定向"
  - "动态拼接依赖资源路径，或运行时发起除官方 bgy-mraid-sdk.js 外的任何 HTTP/HTTPS 网络请求"
  - "手动自绘关闭按钮（官方明确关闭按钮由 JS-SDK 自动添加），或无交互自动跳店、调用 alert/confirm/prompt、渲染白屏或纯色屏触发 SDK 异常上报"
evidence:
  grade: A
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "BIGO Ads Help Center — Playable ads Operation Guide (id=144)"
      url: "https://www.bigoads.com/help/detail?id=144"
    - title: "BIGO Ads — Playable Creatives Technical Guide"
      url: "https://docs.qq.com/doc/DRENxS3F0SUhHWnJD"
    - title: "BIGO Ads — Playable Creative Transformer Function Guide"
      url: "https://docs.google.com/document/d/1Am8r56E17eMhmUT-YvH05LnuwPMmE4skPRO_cpP_YU0/edit?usp=sharing"
    - title: "BIGO Ads Official Production Playable SDK (bgy-mraid-sdk.js v3.3.0)"
      url: "https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js"
---

# Bigo Ads 渠道投放规范与工程实践（`bigoads`）

## 1. 渠道定位与投放版位

`bigoads` 面向 BIGO Technology 旗下的商业化广告平台 **BIGO Ads**，核心流量覆盖自有短视频社区 **Likee**、即时通讯应用 **imo** 及全球开发者流量联盟 **BIGO Audience Network**。

### 账号前置条件与投放挂载方式

根据 BIGO Ads 官方《Playable ads Operation Guide》（`id=144`）实测核验：

1. **账号白名单前置**：Playable Ads 功能默认不对所有广告账户自动开放，上传前必须先联系 BIGO Ads **AM 或 Sales Manager** 为广告账户开通试玩广告白名单（使用官方 Playable Transformer 工具也需单独申请白名单）。
2. **素材库上传**：白名单开通后，在广告后台进入 **`Library -> Creative -> Playable Ads`** 上传单个 `.zip` 试玩素材包；每个试玩创意必须对应一个独立 `.zip` 文件。
3. **当前仅视频创意支持挂载试玩广告**：官方操作指南 Step 4(2) 明确说明：
   > *"When you are creating ads, choose 'Horizontal & Square Video' or 'Vertical Video'. So far, only video creative could support displaying playable creatives."*

| 投放步骤 / 配套元素 | 官方后台要求 | 说明 |
| --- | --- | --- |
| **广告类型选择** | 仅 **`Horizontal & Square Video`** 或 **`Vertical Video`** | 在视频广告创建表单底部 `Playable Ads` 栏通过 `Add from Library` 或 `Add From Computer` 挂载试玩 `.zip` |
| **视频广告必填配套素材** | 主视频、Video thumbnails（`jpg/jpeg/png/webp`）、LOGO（`jpg/jpeg/png/webp`）、Headline（`≤ 18` 字符）、Primary text（`≤ 40` 字符）、Call to Action Language、Call to Action | 均在广告创建表单中独立提交，**无需**打包进试玩 `.zip` 内部 |
| **运行版位特征** | 覆盖激励视频尾卡、视频插屏与信息流视频等视频版位 | 宿主容器会在 WebView 上叠加原生关闭按钮（SDK 自动添加），试玩需适配多类移动设备及横竖屏 |

> **⚠️ 协议纠偏：严禁以标准 `mraid.js` 格式交付，必须使用官方 `bgy-mraid-sdk.js`（`window.BGY_MRAID`）**
> 尽管官方 SDK 文件名包含 `mraid`（且线上 `bgy-mraid-sdk.js` 内部在宿主容器存在 `window.mraid` 时会代为桥接 `mraid.open` / `setOrientationProperties`），但官方操作指南与技术指南均明确规定：**Playable ad must not be in `mraid.js` format**。创意代码严禁自行引入 `<script src="mraid.js">` 或直接调用裸 `window.mraid.open()`，而应统一通过 `window.BGY_MRAID` 接入。

---

## 2. 交付包规格与大小口径

根据官方《Playable ads Operation Guide》（`id=144` Section 3）与《Playable Creatives Technical Guide》（Section 1 & Section 6），交付包硬性规范如下：

- **交付形态**：**`.zip` 压缩归档**（每个试玩创意独立打包为一个 `.zip` 文件，不可直接上传裸 `.html`）。
- **根目录硬性结构（严禁外层文件夹嵌套）**：
  ```text
  bigoads-playable.zip
  ├── index.html          # [必需] 第一层根目录主入口 HTML（UTF-8 编码，含 html/head/body 标签）
  └── config.json         # [必需] 第一层根目录屏幕方向配置文件
  ```
- **单 HTML 内联 vs 多文件 ZIP 口径**：
  - 官方要求：**避免动态加载资源（不要包含动态拼接的依赖 URL/路径）**；
  - 官方明确建议：**若无法避免动态路径依赖，请将除 `config.json` 外的所有资源（JS、CSS、图片、音频等）全部内联打包进单个 `index.html`，使最终 `.zip` 解压后仅包含 `index.html` 与 `config.json` 两个文件**。这也是 Adseed 生产交付采用 `single-html` 布局的原因，既满足官方推荐，也彻底规避相对路径解析与资源加载失败风险。
- **大小计算口径**：
  - 官方硬性上限：**压缩后的 `.zip` 文件大小严格小于 5 MB（`< 5,242,880 bytes`）**；
  - 工程推荐目标：**≤ 5,000,000 bytes**（为不同压缩实现与元数据留出安全余量）。
- **HTML 基础结构要求**：
  - 官方技术指南 Section 1 明确规定：`index.html` **必须包含完整的 `<html>`、`<head>`、`<body>` 标签，并使用 `utf-8` 编码（`<meta charset="utf-8">`）**。
- **网络与重定向禁令**：
  - **严禁包含任何 JS 重定向**（`window.location = ...`、`location.href = ...`、`location.replace(...)`、`location.assign(...)`）；
  - **严禁发起任何运行时 HTTP/HTTPS 网络请求**（唯一允许的外部静态脚本即官方 `bgy-mraid-sdk.js`）。
- **文件命名说明**：
  - 官方明确强制的文件名仅限第一层根目录的 `index.html` 与 `config.json`；
  - 官方文档并未明文规定 `.zip` 包名或内部资源仅限纯 ASCII 字母数字（官方帮助中心后台截图本身即展示了 `HolicMacaron_bigo(2)(1).zip`）。但作为跨平台工程卫生实践，仍建议包名与内部文件名避免中文、空格及特殊字符，防止不同解压端编码差异。

---

## 3. 方向、视口与附属文件

### 3.1 根目录 `config.json` 规范

第一层根目录必须包含 `config.json`，声明试玩广告的屏幕方向适配能力。官方《Playable Creatives Technical Guide》Section 6 与实测线上 SDK（`bgy-mraid-sdk.js` v3.3.0 中 `so()` 读取宿主注入的 `window.CUS_MRAID_CONFIG.orientation`）完全一致，格式如下：

```json
{
  "orientation": 0
}
```

| `orientation` 取值 | 官方语义 | 线上 SDK v3.3.0 实测行为 |
| --- | --- | --- |
| **`0`（推荐默认）** | **横竖屏自适应（Horizontal or Vertical）** | 保持自由旋转（不锁定方向），由创意页面自行完成横竖屏布局适配 |
| `1` | **仅竖屏（Vertical only）** | 调用宿主 `mraid.setOrientationProperties({ allowOrientationChange: false, forceOrientation: "portrait" })` |
| `2` | **仅横屏（Horizontal only）** | 调用宿主 `mraid.setOrientationProperties({ allowOrientationChange: false, forceOrientation: "landscape" })` |

### 3.2 多设备与视口响应要求

- 官方技术指南 Section 6 & 7 明确要求：
  1. 试玩广告必须支持多种移动设备形态；
  2. 当 `orientation` 为 `0`（同时支持横竖屏）时，**开发者需自行做好横屏与竖屏的自适应排版**。
- `BGY_MRAID` 不提供专门的视口尺寸查询 API，创意应直接基于标准 `window.innerWidth` / `window.innerHeight` 与 `resize` 事件实时自适应画布尺寸，避免出现与容器尺寸严重不匹配（线上 SDK v3.3.0 会自动执行 `sizeMismatch` 渲染异常检测并上报 `RENDER_ERROR`）。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 官方正式 SDK 地址、引入位置与真实导出面（实测 `v3.3.0`）

- **唯一正式 SDK 地址**（已于 `2026-12-09` 直接抓取验证 HTTP 200，包名 `@bigo-ads/playable-sdk`，版本 `v3.3.0`，Last-Modified `2026-12-01`）：
  ```html
  <script src="https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js"></script>
  ```
- **官方规定的 `<script>` 放置位置**：
  官方《Playable Creatives Technical Guide》Section 1 & 2 明确要求将该 `<script>` 标签**放在 `<body>` 元素内，且位于开发者自身业务 JS 代码之前**：
  ```html
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <!-- Developer's original head tags / styles -->
  </head>
  <body>
    <script src="https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js"></script>
    <!-- Developer's original DOM & JS codes -->
  </body>
  </html>
  ```
  *(实测注：检查 `bgy-mraid-sdk.js` v3.3.0 源码可知，其初始化时将辅助容器 `#bgy_assist_parent` 挂在 `document.documentElement` 上，放在 `<head>` 中不会同步抛错；但严格按官方指南放在 `<body>` 内开发者脚本之前，不仅符合文档规范与静态校验预期，也能确保 `init()` 扫描 `<body>` 节点等逻辑完整生效。)*

> **🚨 已失效旧域名黑名单（实测 DNS `NXDOMAIN`）**：
> 早期第三方文章和旧版导出插件曾引用 `https://test.bgdsp.com/banner/playable/bigoads_playable_sdk.js`。经 `2026-12-09` 实测，`test.bgdsp.com` 已完全无法解析（`Could not resolve host`）。静态预检器必须阻断任何残留该域名或文件名的素材包。

#### 实测 `window.BGY_MRAID` 公开接口与源码行为核验

对线上 `bgy-mraid-sdk.js` v3.3.0 完整源码逐一核验，导出实例 `window.BGY_MRAID` 上供试玩创意调用的真实公开方法**仅有以下 3 个**（不存在 `openAppStore`、`gameEnded`、`gameStart`、`gameRetry`、`gameClose` 等方法）：

| 方法 | 官方要求级别 | 参数规范 | 线上 SDK v3.3.0 实测真实行为 |
| --- | --- | --- | --- |
| **`window.BGY_MRAID.open()`** | **必需（CTA）** | **必须无参调用！**（严禁传入商店 URL 字符串） | 取消后台下发的 `js_click` 倒计时（如有）；上报 `CTA_CLICKED` 打点；优先通过宿主 `window.mraid.open(landUrl \|\| deeplink)` 跳店，若无 `mraid` 或调用失败则回退发送 `dspTrackerClicks` 并通过 H5 跳转后台配置的 `deeplink` / `landUrl`。**注意**：源码签名 `open(e)` 会将参数 `e` 以 `Object.assign({}, base, e)` 合并进打点对象，且完全不用于跳转目标 URL；若误传 URL 字符串会导致字符被拆成 `"0":"h","1":"t"...` 污染打点！ |
| **`window.BGY_MRAID.gameEnd()`** | **必需（Call to End）** | 无参 | **高危副作用预警**：除上报 `GAME_ENDED` 与原生桥 `BGN_PLAYABLE.gameEnd("")` / iOS `bigoad_doAction({event:"gameend"})` 外，**会立刻调用 `this.showEndcard()`，将 SDK 预置的全屏透明蒙层 `#bgy_endcard`（挂载在 `z-index: 99999999` 的 `#bgy_assist_parent` 下）移除 `hidden` 并绑定 `onclick = () => this.open()`**！这意味着一旦调用 `gameEnd()`，屏幕任意位置的下一次点击都会被截获并直接跳店。 |
| **`window.BGY_MRAID.gameReady()`** | **可选（官方标为 optional，工程强推荐）** | 无参 | 标记可玩就绪，将内部状态置为 `GAME_START ("4")`，上报 `GAME_START` 统计打点，并通知宿主原生桥（Android `BGN_PLAYABLE.onGameStart()` / iOS `bigoad_doAction({event:"onGameStart"})`）。 |

*(注：实例上还存在 `version` 只读属性、`getPlayableStatus()` 诊断查询以及内部方法 `init` / `mraidOpen` / `h5Open` / `addEndcard` / `showEndcard`，均属 SDK 内部机制，创意代码不应调用。)*

---

### 4.2 引擎无关的最小标准接入范例（原生 HTML + JS）

**目录结构**：
```text
bigoads-playable.zip
├── index.html
└── config.json
```

**`config.json`**：
```json
{
  "orientation": 0
}
```

**`index.html`**（严格遵循官方《Playable Creatives Technical Guide》的 UTF-8 结构、`<body>` 内业务脚本前引入 SDK、`BGY_MRAID.gameReady()`、`BGY_MRAID.gameEnd()`、`BGY_MRAID.open()` 无参调用）：
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover" />
  <title>Playable Ad</title>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #0f172a;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
    }
    #app {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 16px;
    }
    .btn {
      padding: 14px 32px;
      font-size: 18px;
      font-weight: 700;
      color: #ffffff;
      background: #00d2ff;
      border: none;
      border-radius: 999px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <!-- 1. 按官方技术指南，在 <body> 内、所有业务脚本之前引入正式 BIGO Ads SDK -->
  <script src="https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js"></script>

  <div id="app">
    <button id="finish-btn" class="btn" type="button">Finish Playable</button>
    <button id="cta-btn" class="btn" type="button">Download Now</button>
  </div>

  <script>
    (function () {
      var readySent = false;
      var endSent = false;

      // 2. 初始化完成、首帧可交互渲染上屏后调用 gameReady()（官方标为 optional，强烈推荐调用）
      function notifyGameReady() {
        if (readySent) return;
        readySent = true;
        if (window.BGY_MRAID && typeof window.BGY_MRAID.gameReady === 'function') {
          window.BGY_MRAID.gameReady();
        }
      }

      // 3. 试玩终态结算时调用 gameEnd()（官方必选）
      // 注意：在线上 SDK v3.3.0 中调用后全屏将覆盖 #bgy_endcard 透明点击蒙层，
      // 任意点击都会触发 BGY_MRAID.open()；若结算页仍需用户点击 Replay，切勿提前调用！
      function notifyGameEnd() {
        if (endSent) return;
        endSent = true;
        if (window.BGY_MRAID && typeof window.BGY_MRAID.gameEnd === 'function') {
          window.BGY_MRAID.gameEnd();
        }
      }

      // 4. 用户点击 CTA 按钮时无参调用 BGY_MRAID.open()（官方必选；严禁传入 URL 字符串）
      function handleInstallClick() {
        if (window.BGY_MRAID && typeof window.BGY_MRAID.open === 'function') {
          window.BGY_MRAID.open();
        }
      }

      // 5. 首次真实交互后再解锁音频；页面隐藏时暂停音效与主循环
      window.addEventListener('pointerdown', function () {
        // 解锁 Web Audio / 音效播放
      }, { once: true });

      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          // 切入后台立即静音并挂起主循环
        }
      });

      document.getElementById('finish-btn').addEventListener('click', notifyGameEnd);
      document.getElementById('cta-btn').addEventListener('click', handleInstallClick);

      requestAnimationFrame(notifyGameReady);
    })();
  </script>
</body>
</html>
```

---

## 5. 创意内容与交互投放准则

- **禁止自绘关闭按钮**：官方《Playable Creatives Technical Guide》Section 7 明确声明：
  > *"JS-SDK adds the Close button automatically, no manual operations required."*
  创意严禁自行绘制关闭或跳过按钮；作为工程实践建议，屏幕顶部角落预留一定视觉安全区，避免关键 CTA 或 HUD 被宿主原生关闭/倒计时控件遮挡（官方未公布精确像素值）。
- **禁止无交互自动跳转与 JS 重定向**：官方明确规定点击下载按钮时才触发 `BGY_MRAID.open()`，且严禁在素材中使用任何 JS 重定向。线上 SDK 源码显示，若广告计划配置了倒计时自动跳店（`ADS_MRAID_CONFIG.js_click`），完全由 BIGO 投放系统侧控制并由 SDK 统一调度，创意代码不得擅自实现自动强跳。
- **音频策略与 SDK 媒体拦截**：官方公开帮助中心未单独刊载音频细则，但线上 `bgy-mraid-sdk.js` v3.3.0 内置了 `BIGO_MEDIA_BLOCK_CONFIG` 与 `sound_block_url` 机制（当 `sound_block_flag` 开启时对媒体与声音做拦截），叠加移动 WebView 自动播放限制，工程上必须保证**首次真实手势交互前保持静音**，且监听 `document.visibilitychange` 在页面不可见时立即静音并暂停循环。
- **禁止系统原生弹窗与文件选择器**：线上 SDK v3.3.0 在 `init()` 中会主动覆写屏蔽 `window.alert`、`window.confirm`、`window.prompt`，并拦截 `input[type="file"]` 的点击事件同时上报日志，创意不得依赖此类原生交互。
- **避免白屏、纯色屏与尺寸错配**：线上 SDK v3.3.0 在页面可见后 `500 ms`（以及 `1000 ms` 后重试一次）自动执行白屏检测、非白纯色屏检测与画布尺寸匹配检测，也会在加载后检测空 DOM 崩溃（`body` 内元素过少）；首帧务必快速渲染具备明确视觉内容的自适应画布。

---

## 6. 数据上报与事件埋点

- **创意侧上报节点**：
  - `window.BGY_MRAID.gameReady()` → 触发 SDK `GAME_START` 打点与 Android/iOS 原生 `onGameStart` 回调（官方标为 optional，工程建议统一调用）；
  - `window.BGY_MRAID.gameEnd()` → 触发 SDK `GAME_ENDED` 打点与 Android/iOS 原生 `gameEnd` 回调（官方明确要求必须集成）；
  - `window.BGY_MRAID.open()` → 触发 SDK `CTA_CLICKED` 打点与商店跳转（官方明确要求必须集成）。
- **SDK 自动采集节点（无需创意重复实现）**：实测 `bgy-mraid-sdk.js` v3.3.0 自动采集 `REAL_INIT`、`DOM_LOADED`、`PAGE_LOADED`、`PAGE_VIEWABLE`、`FIRST_INTERACTION`、`CLICK`、`SCROLL`、`PAGE_HIDE`、`OPEN_DURATION_TIME`、`WHITE_SCREEN`、`RENDER_ERROR`、`RESOURCE_ERROR`、`RUNTIME_ERROR` 等内部事件。
- **自定义埋点边界**：官方未向试玩开发者开放自定义关卡埋点 API，且明文禁止试玩素材自行发起任何 HTTP 请求，**严禁在包内接入第三方统计 SDK 或自定义打点上报接口**。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 官方测试与转换工具

1. **BIGO Ads Playable Ads Test Demo（Android APK）**：
   - 官方直链：`http://gdl.news-cdn.site/as/web-source/4h8/2MX9uq.apk`（已在 `id=144` 与技术指南中公布，实测 HTTP 200，大小 `1,803,247 bytes`）。
   - 用法：安装后打开 `Playable Ads Test Demo`，依次输入 `URL`（试玩托管地址）、`DWL`（应用商店下载链接）与可选 `DPL`（深度链接），点击 `VERTICAL` 或 `HORIZON` 进行真机容器实测。
2. **BIGO Ads Console 素材库上传验收**：
   - 先由 AM / 销售经理为账户开通白名单，再在 `Library -> Creative -> Playable Ads` 上传 `.zip` 完成平台校验与预览。
3. **BIGO Ads Playable Transformer（官方转换器）**：
   - 官方文档：`https://docs.google.com/document/d/1Am8r56E17eMhmUT-YvH05LnuwPMmE4skPRO_cpP_YU0/edit?usp=sharing`。
   - 适用于已有 **Mintegral** 或 **Luna** 试玩 `.zip`（`< 5 MB`）的团队：先申请白名单，进入 `Tools -> Playable Transformer` 上传自动转换，在右侧预览区**必须手动交互触发事件通过预检**，方可同步至 BIGO Ads 广告账户。

### 7.2 经典工程踩坑总结

1. **`BGY_MRAID.gameEnd()` 全屏透明蒙层陷阱（源自线上 SDK v3.3.0 源码）**：
   - `gameEnd()` 会立即显示 `z-index: 99999999` 下的全屏透明蒙层 `#bgy_endcard`，将整屏任意点击直接绑定到 `BGY_MRAID.open()`。
   - **避坑**：仅在试玩真正进入**终态结算页**（此时玩家点哪里都应跳店）时再调用 `gameEnd()`；若结算页设计了“再玩一次（Replay）”按钮且希望允许重试，切勿在点击 Replay 之前触发 `gameEnd()`。
2. **向 `BGY_MRAID.open()` 传入 URL 字符串污染打点**：
   - `BGY_MRAID.open()` 的落地页永远来自 BIGO 广告后台下发的 `ADS_MRAID_CONFIG.landUrl / deeplink`，方法入参实际被当作打点附加对象做 `Object.assign`。必须严格**无参调用 `BGY_MRAID.open()`**。
3. **旧测试域名 `test.bgdsp.com` 彻底失效**：
   - 任何遗留的 `https://test.bgdsp.com/banner/playable/bigoads_playable_sdk.js` 均已 DNS `NXDOMAIN`，必须全部替换为 `https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js`。
4. **单 HTML 误提审、套壳目录与误用 `mraid.js`**：
   - 后台只收扁平根目录含 `index.html` + `config.json` 的 `.zip`，严禁裸 `.html`、严禁套外层文件夹、严禁以 `mraid.js` 格式打包。
5. **只集成了 `open()` 漏接 `gameEnd()`**：
   - 帮助中心摘要（`id=144`）仅写了 CTA 要求，但官方《Playable Creatives Technical Guide》Section 6 第 4 条明确写明 *"The call to action and call to end must be integrated"*，两者均需集成。

### 7.3 提审前自检 Checklist（Pre-flight Checklist）

- [ ] 广告账户已联系 BIGO Ads AM / Sales Manager 开通 Playable Ads 白名单；
- [ ] 交付物为扁平根目录 `.zip`，且压缩后大小 **严格小于 5 MB（`< 5,242,880 bytes`）**；
- [ ] 解压第一层直接存在 `index.html` 与 `config.json`（推荐所有资源内联进 `index.html`，无外层嵌套文件夹、无动态拼接路径）；
- [ ] `index.html` 包含 `html`/`head`/`body` 标签与 `<meta charset="utf-8">`，并在 `<body>` 内开发者业务 JS 之前静态引入 `https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js`；
- [ ] `config.json` 使用合法 `{"orientation": 0 | 1 | 2}`，选择 `0` 时已完成横竖屏响应式适配；
- [ ] 已正确集成无参 `BGY_MRAID.open()` 与终态 `BGY_MRAID.gameEnd()`（及推荐的 `BGY_MRAID.gameReady()`），并确认 `gameEnd()` 不会误拦截 Replay 交互；
- [ ] 零 `test.bgdsp.com` / `bigoads_playable_sdk.js` / `mraid.js` 残留，零 JS 重定向，零外部 HTTP/HTTPS 请求，无自绘关闭按钮，首交互前静音；
- [ ] 已使用官方 Android `Playable Ads Test Demo` APK 或后台 `Library -> Creative -> Playable Ads` 完成实机验收，并在创建视频广告（Horizontal & Square Video / Vertical Video）时正确挂载。

---

## 8. 待确认边界与官方参考资料

- **已验证覆盖范围（证据等级 `A`）**：
  - 交付格式、`< 5 MB` 压缩体积上限、扁平根目录 `index.html` + `config.json`、`orientation: 0 | 1 | 2`、UTF-8 HTML 结构、`<body>` 内业务 JS 前引入 `bgy-mraid-sdk.js`、`BGY_MRAID.open()` / `gameEnd()` / `gameReady()` 合同、禁止 `mraid.js` / JS 重定向 / HTTP 请求 / 动态路径、关闭按钮由 SDK 自动添加、视频广告挂载流程、官方 Android 测试 APK 与 Playable Transformer 转换工具均已通过一手文档与线上 SDK v3.3.0 源码直接核验。
- **仍需结合账户状态向 AM 确认的运营边界**：
  - **独立无视频试玩投放（Standalone Playable）**：官方帮助中心（`id=144`，最后更新 `2024-11-28`）明确说明仅视频创意支持挂载试玩广告；若当前投放需要不依赖前置视频的独立试玩广告形态，需向对接 AM 确认账户是否已开放新版能力。
  - **特殊白名单账户规则**：例如 `config.json` 是否存在特定代理账户扩展字段、或是否存在更新版本的 Android/iOS 测试工具。
- **官方一手参考资料（均已于 `2026-12-09` 直接抓取核验）**：
  - [BIGO Ads Help Center — Playable ads Operation Guide (`id=144`)](https://www.bigoads.com/help/detail?id=144)
  - [BIGO Ads — Playable Creatives Technical Guide](https://docs.qq.com/doc/DRENxS3F0SUhHWnJD)
  - [BIGO Ads — Playable Creative Transformer Function Guide](https://docs.google.com/document/d/1Am8r56E17eMhmUT-YvH05LnuwPMmE4skPRO_cpP_YU0/edit?usp=sharing)
  - [BIGO Ads Official Production Playable SDK (`bgy-mraid-sdk.js` v3.3.0)](https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js)
