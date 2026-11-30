---
channelId: kwai
displayName: "Kwai"
vendor: "Kuaishou (Kwai for Business)"
status: active
protocolFamily: kwai-playable
campaignContext:
  placementTypes: ["in-feed-playable", "rewarded-video-iec", "interstitial-playable"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: true
    notes: "Kwai 是全部 21 个主流渠道中唯一强制要求在 .zip 根目录内置一张独立方形封面缩略图（1:1 比例、宽高 ≥ 720×720 px、大小 ≤ 300 KB、JPG 或 PNG 格式）并在 config.json 的 thumbnailName 字段中精确绑定的渠道。在投放后台层面，Kwai / SnackVideo 短视频信息流版位通常需配套前置导视视频（Lead-in Video）吸引点击或滑入试玩；Kwai Audience Network 联盟激励视频与插屏版位支持视频后挂接试玩尾卡或独立展示。"
  testingTools:
    - name: "Kwai for Business Ads Manager — Creative Center Playable Preview"
      url: "https://www.kwaiforbusiness.com/"
      usage: "登录 Kwai for Business 投放后台，在素材库（Asset Library / Creative Center）上传包含 index.html、config.json 与 thumbnail_* 缩略图的 .zip 包；系统先校验封面图尺寸/体积与 config.json 映射，通过后生成预览二维码或测试入口，使用安装海外版 Kwai 或 SnackVideo 客户端的 Android/iOS 真机扫码核验曝光（exposurePage）、开始试玩（startPlay）及商店跳转（openAppStore）。"
delivery:
  artifactFormat: zip
  zipLayout: single-html
  entryFile: "index.html"
  requiredFiles: ["index.html", "config.json", "thumbnail_kwai.jpg|png"]
  headMeta: []
  headHostScripts: []
  rootConfigJson:
    name: "Playable"
    thumbnailName: "thumbnail_kwai.jpg"
    version: "0.1.0"
  requiredInputs:
    - role: "thumbnail"
      fileNamePattern: "thumbnail_kwai.{jpg|png}"
      mediaTypes: ["image/jpeg", "image/png"]
      minWidth: 720
      minHeight: 720
      square: true
      maxBytes: 307200
  accessModes: []
packageLimits:
  officialMaxBytes: 5242880
  recommendedTargetBytes: 5000000
  sizeAccountingBasis: compressed-zip-bytes
  maxFileCount: null
  maxInlineScriptBytes: null
  allowedZipExtensions: null
  externalNetworkAllowed: false
  allowedExternalUrls: ["https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js"]
runtimeContract:
  adseedAdapterId: kwai
  sdkDependencyMode: remote-loaded
  remoteSdkUrl: "https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js"
  expectedGlobals: ["ks_playable_exposurePage", "ks_playable_openAppStore", "ks_playable_startPlay"]
  ctaMethod: "window.ks_playable_openAppStore()"
  storeUrlSource: platform-backend
  lifecycleSignals:
    ready: "window.ks_playable_exposurePage()"
    started: "window.ks_playable_startPlay()"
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
    - "https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js"
    - "ks_playable_exposurePage"
    - "ks_playable_startPlay"
    - "ks_playable_openAppStore"
  forbiddenCodePatterns:
    - "mraid.js"
    - "h5-js.kuaishou.com"
    - "window.location"
    - "location.href"
    - "location.replace"
  notes: "静态预检器必须逐项核验：① 归档为扁平根目录 .zip 且压缩后总字节 ≤ 5,242,880 bytes（5 MB，含缩略图本身）；② 根目录同时存在 index.html、config.json 与符合 thumbnail_* 命名规则（仅含字母、数字、下划线与扩展名）的封面文件；③ 解析封面图片二进制魔数（JPEG FF D8 FF 或 PNG 89 50 4E 47）与真实像素尺寸，强制校验严格 1:1 正方形（width === height）、宽高均 ≥ 720 px、文件字节 ≤ 307,200 bytes（300 KB），且实际后缀与 config.json 的 thumbnailName 逐字符一致；④ HTML 静态加载海外 s1.kwai.net 官方 SDK（拦截误用国内快手 h5-js.kuaishou.com 的脚本），且代码中明文调用 ks_playable_exposurePage、ks_playable_startPlay 与 ks_playable_openAppStore；⑤ 无 mraid.js、无未授权外部请求、无 JS location 强跳。"
reviewRedLines:
  - "ZIP 根目录缺少方形缩略图，或缩略图不满足 1:1 正方形、宽高 ≥ 720×720 px、≤ 300 KB（307,200 bytes）、真实 JPG/PNG 字节签名要求，或实际文件名与 config.json 中的 thumbnailName 不匹配"
  - "压缩后 .zip 总体积超过 5 MB（5,242,880 bytes，注意缩略图体积计入该 5 MB 总额度），或外层多套一层文件夹"
  - "未加载海外 Kwai 官方 SDK（s1.kwai.net/.../kwai-playable-sdk.js），或遗漏调用 ks_playable_exposurePage()、ks_playable_startPlay()、ks_playable_openAppStore() 任一必接方法"
  - "误用中国大陆快手磁力引擎国内 SDK（如 h5-js.kuaishou.com），或包内文件名含空格、连字符（建议仅用字母、数字、下划线）及中文字符"
  - "包含 mraid.js、发起除官方 SDK 外的任何外部网络请求，或使用 window.location 强跳"
  - "未实现横竖屏自由旋转响应式适配，或在首次触摸前自动播放音频、自绘关闭按钮"
evidence:
  grade: B
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Kwai for Business Official Portal"
      url: "https://www.kwaiforbusiness.com/"
    - title: "Kwai Overseas Playable SDK (Verified First-Party Script nlav11187)"
      url: "https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js"
---

# Kwai（快手海外商业化）渠道投放规范与工程实践（`kwai`）

## 1. 渠道定位与投放版位

`kwai` 面向 **Kwai for Business（快手国际化商业平台）**，核心覆盖拉丁美洲（尤其是巴西主力市场）、东南亚（印尼等市场以 **SnackVideo** 品牌运营）以及中东/北非高增长新兴市场。

在全部 21 个主流出海试玩渠道中，`kwai` 具有一个独一无二的硬性工程特征：**它是唯一强制要求在导出打包阶段额外收集一张独立 1:1 方形封面缩略图（Thumbnail Sidecar），直接打入 `.zip` 第一层根目录并在 `config.json` 中显式绑定的渠道**。

### 投放版位与后台配套素材（Companion Assets）

| 流量范围 | 核心版位类型 | 配套素材要求 | 容器环境与人群特征 |
| --- | --- | --- | --- |
| **Kwai / SnackVideo 主端** | 短视频信息流试玩（In-Feed Playable） | **ZIP 内必带 1:1 缩略图**；广告组创建时通常需搭配前置导视短视频（Lead-in Video，推荐 9:16 竖版）与推广文案引导用户点击/滑入试玩 | 强 Android 设备占比（中低端安卓机型集中），竖屏短视频流右侧与底部有原生社交互动按钮与下载条浮层 |
| **Kwai Audience Network（联盟流量）** | 激励视频尾卡（Rewarded Video IEC）、全屏插屏试玩（Interstitial Playable） | **ZIP 内必带 1:1 缩略图**；激励视频版位与主视频组合，在视频结束后拉起互动试玩 | 覆盖合作游戏与工具 App，同时存在竖屏与横屏展示场景，要求试玩支持横竖屏自由旋转适配 |

> **⚠️ 严禁混淆海外 Kwai for Business 与国内快手磁力引擎**：
> - **海外 `kwai`（本规范）**：面向海外 Kwai / SnackVideo 商业化后台，静态加载海外 CDN `https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js`，暴露 `window.ks_playable_exposurePage`、`window.ks_playable_startPlay`、`window.ks_playable_openAppStore` 三个全局函数；
> - **国内快手磁力引擎**：面向中国大陆快手主站与快手联盟，历史模板曾使用 `h5-js.kuaishou.com` 等国内域名脚本与国内审核体系，**切勿在海外包中混入国内域名脚本**。

---

## 2. 交付包规格与大小口径

- **交付形态**：**`.zip` 压缩归档**。
- **根目录“三件套”硬性结构（严禁嵌套外层目录）**：
  ```text
  kwai-playable.zip
  ├── index.html            # [必需] 唯一入口 HTML（内联全部业务脚本、样式与游戏媒体）
  ├── config.json           # [必需] 声明试玩名称、版本号及缩略图精确文件名
  └── thumbnail_kwai.jpg    # [必需] 1:1 方形封面图（或 thumbnail_kwai.png，后缀须与实际格式一致）
  ```
- **大小计算口径（含缩略图总包预算）**：
  - 官方硬性上限：**压缩后的 `.zip` 总大小 ≤ 5 MB（5,242,880 bytes）**；
  - 工程推荐目标：**≤ 5,000,000 bytes**；
  - **预算核算提示**：由于缩略图文件最高可达 `300 KB`（且 JPEG/PNG 在 ZIP 内几乎无法二次压缩），为游戏本体 `index.html` 预留的压缩后体积实际上需要控制在 **4.7 MB 以内**，否则拼装缩略图后总 `.zip` 极易突破 5 MB 红线！
- **命名字符集与网络限制**：
  - 包内文件名与目录名建议严格仅使用 **英文字母、数字、下划线（`_`）与扩展名点号（`.`）**（避免空格、中文、特殊符号甚至连字符，部分 Kwai 解析脚本对文件名正则匹配严格，封面必须以 `thumbnail_` 开头）；
  - 除 `<head>` 中静态引入的唯一官方 `kwai-playable-sdk.js` 外，**严禁发起任何外部 HTTP/HTTPS 网络请求**，严禁引入 `mraid.js`，严禁使用 JS `window.location` 强跳。

---

## 3. 方向、视口与附属文件

### 3.1 必填方形缩略图（Thumbnail Sidecar）准入规格

下游创意制作或渠道预检产品必须在打包/上传前对缩略图执行严格的二进制级校验：

| 校验维度 | 硬性要求 | 常见拒审/解析失败原因 |
| --- | --- | --- |
| **存放位置与命名** | 位于 `.zip` 第一层根目录（与 `index.html` 同级），符合 `thumbnail_*****.{jpg\|png}` 规则（Adseed 统一生成 `thumbnail_kwai.jpg` 或 `thumbnail_kwai.png`） | 放进 `assets/` 子目录，或未以 `thumbnail_` 开头 |
| **图片格式与魔数** | 仅限标准 **`image/jpeg`（`.jpg`）** 或 **`image/png`（`.png`）**，文件头字节签名必须与扩展名一致 | 把 `.webp` 图片直接手动改后缀名为 `.jpg`，导致后台解码封面直接报错 |
| **宽高比与最低分辨率** | 严格 **1:1 正方形（`width === height`）**，且宽、高均 **≥ 720 px**（即最低 `720 × 720 px`，推荐 `720×720` 或 `1080×1080`） | 上传 `720×1280` 竖图、差 1 像素（如 `720×719`）或低于 `720×720` |
| **单文件体积上限** | **≤ 300 KB（307,200 bytes）** | 未压缩的 `1080×1080` PNG 极易达到 800 KB ~ 1.5 MB，直接触发超限拦截 |

### 3.2 根目录 `config.json` 规范

Adseed 与生产验证通过的标准 `config.json` 结构如下：

```json
{
  "name": "Playable",
  "thumbnailName": "thumbnail_kwai.jpg",
  "version": "0.1.0"
}
```

- **动态扩展名绑定不变量**：若用户提供的是 PNG 格式封面，包内文件必须命名为 `thumbnail_kwai.png`，同时 `config.json` 中的 `thumbnailName` **必须同步写为 `"thumbnail_kwai.png"`**，两者逐字符（含大小写）严格对齐。
- **横竖屏自由旋转适配**：Kwai 官方要求试玩创意支持多机型屏幕比例与横竖屏自由旋转切换，通过监听 `window.resize` 实时重算视口布局，不依赖锁死单一分辨率。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 远程加载官方 SDK

在 `index.html` 的 `<head>`（位于业务代码之前）静态加载海外 Kwai Playable SDK：

```html
<script src="https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js"></script>
```

### 4.2 三个必接全局方法与调用时机

与 TikTok 仅需调用跳店函数不同，Kwai 海外 SDK 要求创意显式主动上报**页面曝光就绪**与**首次交互开玩**两个生命周期节点，并通过专属方法触发跳店：

| 生命周期 / 动作 | 全局方法签名 | 触发时机与去重合同 |
| --- | --- | --- |
| **1. 首屏曝光就绪（`ready`）** | `window.ks_playable_exposurePage()` | 初始核心资源加载完毕、首帧可交互画面成功渲染上屏后**立即调用且仅调用 1 次** |
| **2. 开始试玩交互（`started`）** | `window.ks_playable_startPlay()` | 玩家产生**首次真实触摸/点击输入**（`pointerdown` / `touchstart`）开始游玩时**立即调用且仅调用 1 次** |
| **3. 商店跳转（`openStore` / CTA）** | `window.ks_playable_openAppStore()` | 玩家点击试玩内下载/安装按钮（CTA）时调用（无参数，真实商店落地页由 Kwai 广告组后台配置决定） |

### 4.3 引擎无关的最小标准接入范例（原生 HTML + JS）

**目录结构**：
```text
kwai-playable.zip
├── index.html
├── config.json
└── thumbnail_kwai.jpg      # 720×720 px, <= 300 KB, JPEG
```

**`config.json`**：
```json
{
  "name": "Playable",
  "thumbnailName": "thumbnail_kwai.jpg",
  "version": "0.1.0"
}
```

**`index.html`**：
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover" />
  <title>Playable</title>
  <!-- 1. 静态引入海外 Kwai 官方 Playable SDK -->
  <script src="https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js"></script>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #18181b;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
    }
    #game-root {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 20px;
    }
    #cta-button {
      padding: 14px 32px;
      font-size: 18px;
      font-weight: 700;
      color: #ffffff;
      background: #ff4906;
      border: none;
      border-radius: 999px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div id="game-root">
    <button id="cta-button" type="button">Install Now</button>
  </div>

  <script>
    (function () {
      var hasReportedExposure = false;
      var hasReportedStartPlay = false;
      var isPaused = document.hidden;

      // 2. 首帧渲染完成后上报一次页面曝光就绪
      function reportExposureOnce() {
        if (hasReportedExposure) return;
        hasReportedExposure = true;
        if (typeof window.ks_playable_exposurePage === 'function') {
          window.ks_playable_exposurePage();
        }
      }

      // 3. 首次真实用户触摸时上报一次开始游玩，并在此解锁音频
      function onFirstUserInteraction() {
        if (hasReportedStartPlay) return;
        hasReportedStartPlay = true;
        if (typeof window.ks_playable_startPlay === 'function') {
          window.ks_playable_startPlay();
        }
        // 在此处安全解锁 WebAudio 并播放交互音效
      }

      // 4. 点击 CTA 调用 Kwai 官方无参商店跳转方法
      function handleCtaClick() {
        onFirstUserInteraction(); // 若首下直接点 CTA，确保先完成 startPlay 上报
        if (typeof window.ks_playable_openAppStore === 'function') {
          window.ks_playable_openAppStore();
        }
      }

      // 5. 监听宿主可见性与横竖屏旋转
      document.addEventListener('visibilitychange', function () {
        isPaused = document.hidden;
        // 不可见时暂停全部音频与计时器
      });

      window.addEventListener('resize', function () {
        var width = window.innerWidth;
        var height = window.innerHeight;
        // 适配竖屏 (9:16) 与横屏 (16:9) 自由旋转布局
      });

      window.addEventListener('pointerdown', onFirstUserInteraction, { once: true });
      document.getElementById('cta-button').addEventListener('click', handleCtaClick);

      // 等待首帧挂载后触发曝光上报
      requestAnimationFrame(function () {
        reportExposureOnce();
      });
    })();
  </script>
</body>
</html>
```

### 4.4 Adseed 运行时门禁实践

- 在 Adseed 的 `KwaiIntegration` 实现中，启动时会严格校验 `window.ks_playable_exposurePage`、`window.ks_playable_startPlay`、`window.ks_playable_openAppStore` 三个函数全部就绪；若因断网、代理拦截或 CSP 导致远程 `kwai-playable-sdk.js` 未能加载，直接抛出结构化错误 `adapter_capability_missing`，拒绝以残缺漏斗状态静默运行。
- 引擎 `HostInteractionCoordinator` 自动将一次性 `ready` 映射至 `ks_playable_exposurePage()`，将一次性 `started`（首次被接受的用户输入）映射至 `ks_playable_startPlay()`，将 `openStore` 映射至 `ks_playable_openAppStore()` 并用 `try / catch` 隔离宿主桥异常。

---

## 5. 创意内容与交互投放准则

- **短视频信息流浮层避让**：在 Kwai / SnackVideo 主站信息流中，屏幕右侧存在点赞/评论/分享图标栈，底部存在广告主头像、推广语和原生行动号召横条，核心玩法交互点与自定义 CTA 应布局在中上部安全区，避免贴近底边与右下角。
- **新兴市场中低端 Android 性能优化**：拉美（巴西）与东南亚（印尼）流量中 2~4 GB RAM 的中低端 Android WebView 占比极高，应控制并发解码的大尺寸未压缩贴图数量与高开销粒子滤镜，确保首屏快速触发 `ks_playable_exposurePage()`，降低首帧流失率。
- **合规红线**：
  - **首交互前严格静音**：未触发首次触摸前严禁自动出声；
  - **禁止自绘关闭按钮 & 禁止自动强跳**：关闭与退出由 Kwai 容器接管，禁止无点击自动触发 `ks_playable_openAppStore()`。

---

## 6. 数据上报与事件埋点

- **标准试玩漏斗埋点（必接宿主生命周期）**：
  - `ks_playable_exposurePage()`（试玩加载完成有效曝光）→ `ks_playable_startPlay()`（有效互动开玩）→ `ks_playable_openAppStore()`（点击转化跳店）构成 Kwai 试玩广告核心三段式报表指标，务必保证前两者单次不漏报、不重报。
- **内部方法切勿滥用**：
  - 审阅 `kwai-playable-sdk.js` 源码可见其内部还包含桥接 `kwai_ad_reportTime` 的 `reportTime` 辅助逻辑，这属于 SDK 内部时长遥测，**并非面向广告主开放的自定义关卡埋点接口**，业务代码不得私自调用或伪造参数。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 经典工程踩坑总结

1. **缩略图格式与 `config.json` 后缀错配坑（最高频故障）**：
   - 早期导出脚本曾写死生成 `"thumbnailName": "thumbnail_kwai.jpg"`，一旦设计师上传了 `.png` 封面（甚至将字节直接命名为 `.jpg` 但内部实为 PNG 魔数），Kwai 后台解析封面就会失败拒收。正确工程做法是：**不重编码篡改原图，先校验真实文件头魔数（JPEG / PNG），再按真实 MIME 动态落盘为 `thumbnail_kwai.jpg` 或 `thumbnail_kwai.png` 并同步写入 `config.json`**。
2. **总包 5 MB 漏算缩略图体积**：
   - 游戏 `index.html` 压缩后 `4.85 MB` 看似未超 5 MB，但加上一张 `280 KB` 的 `thumbnail_kwai.png` 后，最终 `.zip` 变成 `5.12 MB` 直接超限。体积预估器必须把缩略图原始字节一并纳入总包上限计算。
3. **本地离线测试报 SDK 缺失**：
   - 因为 `kwai-playable-sdk.js` 通过 `https://s1.kwai.net/...` 远程加载，本地无外网或防火墙拦截 `kwai.net` 时全局 `ks_playable_*` 不存在，预检沙盒应放行该白名单域名。

### 7.2 提审前自检 Checklist（Pre-flight Checklist）

- [ ] 最终 `.zip` 压缩后总体积（含缩略图）**≤ 5,242,880 bytes（5 MB）**；
- [ ] 解压 `.zip` 第一层根目录同时存在 `index.html`、`config.json` 与 `thumbnail_kwai.jpg`（或 `.png`），无外层包裹目录；
- [ ] 缩略图真实像素宽高相等（**1:1**）、**≥ 720 × 720 px**、单文件 **≤ 307,200 bytes（300 KB）**，真实二进制格式与文件后缀及 `config.json` 的 `thumbnailName` 完全一致；
- [ ] 包内所有文件名仅包含英文字母、数字、下划线与点号；
- [ ] `index.html` 静态引入 `https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js`；
- [ ] 正确接入并按序触发 `ks_playable_exposurePage()`（首帧一次）、`ks_playable_startPlay()`（首触一次）与 `ks_playable_openAppStore()`（CTA 点击）；
- [ ] 首交互前静音、支持横竖屏自由旋转、无 `mraid.js`、无外部运行时网络请求、无自绘关闭按钮。

---

## 8. 待确认边界与官方参考资料

- **待与 AM / 投放后台进一步确认的边界**：
  - Kwai for Business 详细技术规范多由区域 AM 通过在线协作文档（清雀/飞书文档）定向分发（故本渠道证据等级标为 `B`）；大推前建议与对接 AM 确认当前账户版位是否仍统一使用 `nlav11187` 路径版本的 `kwai-playable-sdk.js`，以及部分子版位是否在 `config.json` 中额外读取方向提示字段。
- **官方参考资料**：
  - [Kwai for Business Official Portal](https://www.kwaiforbusiness.com/)
  - [Kwai Overseas Playable SDK (`nlav11187`)](https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js)
