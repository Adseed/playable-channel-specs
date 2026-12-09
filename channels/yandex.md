---
channelId: yandex
displayName: "Yandex"
vendor: "Yandex (Yandex Direct / Yandex Advertising Network)"
status: active
protocolFamily: yandex-html5
campaignContext:
  placementTypes: ["standalone-playable", "interstitial-playable", "display-html5-banner"]
  companionAssets:
    leadInVideoRequired: not-required
    thumbnailSidecarRequired: false
    notes: "Yandex Direct 的 Playable Ads（动态交互 HTML5 试玩广告）已全面纳入统一效果广告系列（Unified Performance Campaign，UPC / ЕПК；应用推广自 9 月 29 日起仅支持通过 UPC 新建，同时网站推广 UPC 的 Image Ads 也支持上传 Playable Ads），主要覆盖 Yandex Advertising Network（YAN / РСЯ）移动应用与网站流量。单个广告仅上传 1 个 HTML5 ZIP 创意（独立广告单元，不要求配套前置视频，ZIP 内亦无需缩略图），单个广告组最多可创建 50 条广告（含最多 1 条商品广告、最多 3 条组合广告，其余可为 Playable Ads 与图片广告）。应用推广 UPC 支持 App Store、Google Play（含 GetApps / AppGallery 备选商店）及 RuStore，点击追踪链接、延迟深度链接（Deferred Deeplink）、深度链接（Deeplink）及商店自定义页面均在广告后台独立配置，并由宿主动态注入 yandexHTML5BannerApi.getClickURLNum(1)。注意：Yandex 旗下发行商广告服务器 Adfox 属于独立产品，采用完全不同的 adfox_HTML5.js / %banner.reference_mrc_user1% 协议与 65,000 字节 HTML 限制，请勿与 Yandex Direct 混用。"
  testingTools:
    - name: "Yandex Direct Campaign Console — HTML5 / Playable Upload Validation & Moderation"
      url: "https://direct.yandex.com/"
      usage: "Yandex 官方未单独提供公开免登录的独立 HTML5 校验网页；在 Yandex Direct 广告后台（UPC 应用推广 / 网站图片广告 / CPM 展示广告）上传 .zip 包时，平台会即时执行归档体积（Playable Ads <= 3 MB；标准展示/图片 HTML5 <= 512 KB）、压缩后 index.html 体积（俄文官方文档与主规范 < 150 KB，英文帮助页 < 500 KB）、文件数（<= 20）、拉丁文件名字符集 [-._~A-Za-z0-9]、扩展名白名单、ad.size 元标签与 yandexHTML5BannerApi.getClickURLNum(1) 校验，并在提交审核后由审核系统与人工（通常数小时内）检验无音视频、无混淆及 CPU 占用达标。"
    - name: "Yandex Direct Official Sample HTML5 Banner Archive"
      url: "https://doc-static.yandex.net/src/support/direct/ru/files/products-cpm-campaign/html5-banner-3%E2%80%A6_600.zip"
      usage: "Yandex Direct 官方文档直接提供的参考 ZIP 包（已实测 HTTP 200），包含根级 index.html、独立 JS/CSS（gsap.min.js、script.js、style.css）与相对路径图片目录（images/bg.jpg、images/logo.svg），示范了 <meta name=\"ad.size\">、yandexHTML5BannerApi.getClickURLNum(1) 以及俄语合规免责声明与年龄分级标识（0+）写法。"
    - name: "Local yandexHTML5BannerApi Mock Harness"
      url: null
      usage: "本地浏览器与移动端 WebView 验收时，在测试壳注入模拟对象 window.yandexHTML5BannerApi = { getClickURLNum: function(n) { return 'https://example.com/?click=' + n; } }，实测相对路径加载、固定 ad.size 尺寸下无裁剪、同步左键点击新窗口打开不被弹窗拦截器阻断、零非 Yandex 外部请求及零音视频播放。"
delivery:
  artifactFormat: zip
  zipLayout: split-scripts
  entryFile: "index.html"
  requiredFiles: ["index.html"]
  headMeta:
    - name: "ad.size"
      content: "width=320,height=480"
  headHostScripts: []
  rootConfigJson: null
  requiredInputs: []
  accessModes: []
packageLimits:
  officialMaxBytes: 3145728
  recommendedTargetBytes: 3000000
  sizeAccountingBasis: compressed-zip-bytes
  maxFileCount: 20
  maxInlineScriptBytes: null
  allowedZipExtensions: ["css", "gif", "html", "jpeg", "jpg", "js", "json", "png", "svg"]
  externalNetworkAllowed: false
  allowedExternalUrls: ["https://yastatic.net/"]
runtimeContract:
  adseedAdapterId: yandex
  sdkDependencyMode: host-provided
  remoteSdkUrl: null
  expectedGlobals: ["yandexHTML5BannerApi"]
  ctaMethod: "yandexHTML5BannerApi.getClickURLNum(1) (via <a target=\"_blank\"> or synchronous window.open(..., '_blank'))"
  storeUrlSource: platform-backend
  lifecycleSignals:
    ready: null
    started: null
    complete: null
    retry: null
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "document visibilitychange (no Yandex-specific lifecycle hook documented)"
    audioVolume: null
    viewport: "window resize + fixed <meta name=\"ad.size\"> ad unit dimensions"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: allowed
validatorRules:
  requiredCodePatterns:
    - "\\byandexHTML5BannerApi\\b"
    - "\\bgetClickURLNum\\b"
    - "name\\s*=\\s*[\"']ad\\.size[\"']"
  forbiddenCodePatterns:
    - "mraid\\.js"
    - "adfox_HTML5\\.js"
    - "<(?:video|audio)\\b"
    - "\\blocation\\.replace\\s*\\("
    - "\\b(?:window\\.|top\\.|parent\\.)?location(?:\\.href)?\\s*=(?!=)"
    - "<object\\b|<embed\\b"
  notes: "Yandex Direct 官方区分两档核心压缩包上限，但共享其余技术硬约束：① 总归档体积：UPC Playable Ads（应用推广与网站图片广告中的互动 HTML5）官方上限为 3 MB（3,145,728 bytes，建议目标 <= 3,000,000 bytes）；标准 CPM Display HTML5 横幅与 Image Ads 静态/常规 HTML5 档上限为 512 KB（524,288 bytes）；ya.ru 桌面搜索栏下方/Yandex 浏览器新标签页（1456x180）上限为 1 MB（1,048,576 bytes）。② 极易踩坑的压缩后 index.html 体积上限：所有俄文版 Yandex Direct 文档与英文总规范 yandex.com/adv/requirements/html5 明确规定压缩后 index.html 必须 < 150 KB（153,600 bytes），英文版 Yandex Direct 帮助页写为 < 500 KB（512,000 bytes）；因此超过 150 KB 的 Playable Ads 必须采用 split-scripts 多文件布局，将 JS/CSS/精灵图拆为独立相对路径文件（总文件数 <= 20），严禁把数 MB 游戏整包内联进单个 index.html！③ 全版位共性硬性规则：根目录必须含唯一 .html 文件 index.html；文件与目录名仅允许拉丁字母、数字及 -._~（正则 ^[-._~A-Za-z0-9]+$，禁空格/西里尔/中文）；扩展名白名单仅限 [css, gif, html, jpeg, jpg, js, json, png, svg]；<head> 必须声明合法的 <meta name=\"ad.size\" content=\"width=...,height=...\">（必须命中 15 个标准尺寸或 1456x180）；明文调用 yandexHTML5BannerApi.getClickURLNum(1) 且所有事件处理器写在 <script> 内；禁止音视频片段（<audio>/<video> 及音频播放）、浏览器插件、代码混淆、统计像素及除 Yandex 托管 JS 库（yastatic.net）外的任何外部网络请求。"
reviewRedLines:
  - "混淆体积档位或单文件撑爆 index.html 上限：Yandex Direct 官方 Playable Ads 上限为 3 MB（并非网传 5 MB），标准展示 HTML5 横幅为 512 KB；且俄文官方文档与主规范硬性要求压缩后 index.html < 150 KB（英文帮助页 < 500 KB），直接用 single-html 把数百 KB 至数 MB 资产全内联进 index.html 会直接拒收"
  - "缺少精确匹配的 <meta name=\"ad.size\" content=\"width=...,height=...\">：Yandex Direct 官方要求连 Playable Ads 也必须显式声明合法固定尺寸（15 个标准尺寸之一，移动竖屏推荐 320x480、横屏 480x320），不声明或声明非白名单尺寸将无法通过上传校验"
  - "ZIP 内超过 20 个文件、包含白名单（css/gif/html/jpeg/jpg/js/json/png/svg）以外的文件（如 .mp3/.mp4/.webp/.woff2/.glb），或文件/目录名含空格、西里尔俄文、中文等非 [-._~A-Za-z0-9] 字符"
  - "在 HTML5 / Playable 中包含任何音频或视频片段（官方明确禁止 audio/video clips）、浏览器插件（Flash/<object>/<embed>）、二维码（QR code）、代码混淆（妨碍审核分析）、统计像素/三方追踪请求或除 Yandex 官方 JS 库托管外的外部网络请求"
  - "CTA 未调用未混淆的 yandexHTML5BannerApi.getClickURLNum(1)，或未在用户左键点击后以新窗口打开目标页（严禁同窗 location 跳转、自动弹窗、异步延时触发 window.open 被拦截，或误将 Adfox 的 adfox_HTML5.js / %banner.reference_mrc_user1% 混入 Yandex Direct）"
  - "违反 Yandex Direct 审核与性能红线：背景透明、包含误导性假关闭/假播放按钮或仿 Yandex 界面、帧切换频率超过每 2 秒 1 次/闪烁背景、缺少俄语区法定免责声明与年龄分级标识（且严禁放在横幅顶部），或在基准测试机上 CPU 持续占用 > 50% / 峰值 > 70%"
evidence:
  grade: A
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Yandex Direct Help — App Promotion: Technical Requirements for Playable Ads (EN)"
      url: "https://yandex.com/support/direct/en/products-mobile-apps-ads/recommendations#technical-pla"
    - title: "Yandex Direct Help — Технические требования к Playable Ads (RU)"
      url: "https://yandex.ru/support/direct/ru/products-mobile-apps-ads/recommendations#technical-pla"
    - title: "Yandex Direct Help — Unified Performance Campaign: Creating an Image Ad / Playable Ads (EN)"
      url: "https://yandex.com/support/direct/en/unified-performance-campaign/create-image"
    - title: "Yandex Direct Help — App Promotion in UPC: Step 3. Create Ads (EN)"
      url: "https://yandex.com/support/direct/en/products-mobile-apps-ads/upc/create-ads"
    - title: "Yandex Direct Help — Display Campaign HTML5 Banner Requirements (EN)"
      url: "https://yandex.com/support/direct/en/products-cpm-campaign/requirements"
    - title: "Yandex Direct Help — Banner Under the Search Bar Requirements (EN)"
      url: "https://yandex.com/support/direct/en/products-cpm-campaign-frontpage/requirements"
    - title: "Yandex Direct Help — Technical Limitations: HTML5 Banners (EN)"
      url: "https://yandex.com/support/direct/en/moderation/technical-restrictions#html5"
    - title: "Yandex Direct Help — Ad Layout & Moderation Rules: Image Ads and HTML5 Banners (EN)"
      url: "https://yandex.com/support/direct/en/moderation/ad-rules#image-ads"
    - title: "Yandex Advertising Requirements — Technical Requirements for HTML5 Banners (EN)"
      url: "https://yandex.com/adv/requirements/html5"
    - title: "Yandex Legal — Advertising Requirements for Banner Ads (RU)"
      url: "https://yandex.ru/legal/banner_adv_rules/ru/"
    - title: "Yandex Advertising News — Launch Playable Ads and Image Ads for App Promotion in UPC (RU)"
      url: "https://b2b.yandex.ru/adv/news/playable-ads-i-graficheskie-obyavleniya-dlya-reklamy-prilozhenij-v-epk"
    - title: "Yandex Direct Official Sample HTML5 Banner ZIP"
      url: "https://doc-static.yandex.net/src/support/direct/ru/files/products-cpm-campaign/html5-banner-3%E2%80%A6_600.zip"
    - title: "Yandex Adfox Help — Banner HTML5 Specifications (Separate Publisher Ad Server)"
      url: "https://yandex.com/support/adfox/en/banners/specs/banner-html5"
    - title: "Yandex Adfox Help — Fullscreen HTML5 Specifications (Separate Publisher Ad Server)"
      url: "https://yandex.com/support/adfox/en/banners/specs/fullscreen-html5"
---

# Yandex 渠道投放规范与工程实践（`yandex`）

## 1. 渠道定位与投放版位

`yandex` 面向俄语区（俄罗斯、白俄罗斯、哈萨克斯坦等独联体及周边市场）核心数字广告平台 **Yandex Direct** 及其覆盖数万站点与移动 App 的 **Yandex Advertising Network（YAN / РСЯ）**。

在 Yandex Direct 中，交互式试玩与 HTML5 创意统一基于 **HTML5 Banner（ZIP 归档）** 与宿主容器注入的 **`yandexHTML5BannerApi.getClickURLNum(1)`** 协议，但**不同广告产品线的体积上限存在明确官方分档**；同时，Yandex 生态内面向媒体发行商的广告服务器 **Adfox** 属于完全独立的协议体系，切勿混为一谈：

| 维度 | Yandex Direct — **Playable Ads**（UPC 应用推广 / 网站图片广告互动版位，本规范主基准） | Yandex Direct — **标准展示 HTML5 横幅**（CPM Display / Image Ads） | Yandex Direct — **首页搜索栏下方 / 浏览器新标签页**（ya.ru 桌面端） | Yandex **Adfox**（发行商广告服务器，独立产品，非本适配器协议） |
| --- | --- | --- | --- | --- |
| **官方依据** | `products-mobile-apps-ads/recommendations#technical-pla`、`unified-performance-campaign/create-image` | `products-cpm-campaign/requirements`、`moderation/technical-restrictions` | `products-cpm-campaign-frontpage/requirements` | `adfox/en/banners/specs/banner-html5`、`fullscreen-html5` |
| **总 ZIP 体积上限** | **≤ 3 MB**（**官方明确为 3 MB，非网传 5 MB**） | **≤ 512 KB**（524,288 bytes） | **≤ 1 MB**（仅桌面端；ya.ru 移动版不支持 HTML5） | 单文件 ≤ 10 MB（视频 ≤ 1 MB），不限整包 512 KB |
| **主 HTML 体积上限** | **俄文官方文档与主规范 `< 150 KB`**；英文 Direct 帮助页 `< 500 KB`（压缩后 `index.html`） | 同左（俄文 `< 150 KB` / 英文 `< 500 KB`） | 同左（俄文 `< 150 KB` / 英文 `< 500 KB`） | HTML 文件 **≤ 65,000 bytes** |
| **ZIP 文件数上限** | **≤ 20 个文件** | **≤ 20 个文件** | **≤ 20 个文件** | **≤ 50 个文件** |
| **尺寸与 `ad.size`** | **强制填写 `<meta name="ad.size">`**，须命中 15 个允许固定尺寸（移动端单尺寸优先 `320×480`） | 同左（15 个标准尺寸） | **固定 `1456×180`**（`<meta name="ad.size" content="width=1456,height=180">`） | 支持像素或百分比容器尺寸，Fullscreen HTML5 支持全屏自适应 |
| **点击协议** | `yandexHTML5BannerApi.getClickURLNum(1)` | `yandexHTML5BannerApi.getClickURLNum(1)` | `yandexHTML5BannerApi.getClickURLNum(1)` | `//banners.adfox.ru/files/adfox_HTML5.js`（`callClick()`）或 `%banner.reference_mrc_user1%` + `%banner.target%` |

- **投放入口变化（官方公告）**：Yandex Direct 应用推广自 9 月 29 日起已全面转向 **统一效果广告系列（Unified Performance Campaign，UPC / ЕПК）**，取代旧 Campaign Wizard；UPC 支持同时管理组合广告、图片广告、Playable Ads 与商品广告（单广告组上限 50 条广告，支持 App Store、Google Play 含 GetApps/AppGallery、RuStore，并支持 Deep Link、Deferred Deeplink 与自定义商店页）。
- **重要纠偏**：此前行业二手资料常将 Yandex 移动 Playable 误标为 5 MB 且不要求 `ad.size`。经核对 Yandex Direct 中英俄三方第一手技术文档，**官方 Playable Ads 上限明确为 3 MB，且同样要求声明 `<meta name="ad.size">` 与遵守 20 文件、无音视频等全部 HTML5 技术规范**。

---

## 2. 交付包规格与大小口径

- **交付形态**：**`.zip` 压缩归档**，包含**唯一一个 HTML 入口文件 `index.html`** 及配套相对路径资源文件。
- **推荐目录布局（`split-scripts` 多文件扁平/浅层布局）**：
  ```text
  yandex-playable.zip
  ├── index.html          # [必填] 精简入口壳；压缩后必须 < 150 KB（兼容俄/英全部文档口径）
  ├── style.css           # 可选独立样式（体积小时可内联进 index.html）
  ├── game.js             # 独立脚本与引擎运行时（与 index.html 拆分以突破 150 KB 限制、用满 3 MB 预算）
  └── images/
      └── atlas.png       # 建议合并位图为少量精灵图（Sprite Atlas），保证全包总文件数 <= 20
  ```
  > **为什么 Playable Ads 必须用 `split-scripts` 而不是把整包塞进 `single-html`？**
  > Yandex 官方文档虽然建议“将轻量 JS/CSS/SVG 内联进 HTML 并将位图合并为单个精灵图”，但**同时强制限制压缩后的 `index.html` 体积必须 `< 150 KB`（俄文全部 Direct 文档及英文总规范 `yandex.com/adv/requirements/html5`）或 `< 500 KB`（英文 Direct 帮助页）**。Yandex 官方提供的样例包（`html5-banner-3…_600.zip`）也同样将 `gsap.min.js`、`script.js`、`style.css` 与 `images/` 独立存放于 `index.html` 之外。只有总压缩体积 `< 150 KB` 的极轻微互动横幅才能采用单文件 `single-html`；常规 500 KB ~ 3 MB 的 Playable Ads **必须把重体积 JS 与图集拆为独立文件**，确保 `index.html` 压缩后远低于 150 KB！
- **大小口径与文件数硬限制**：
  - **Playable Ads 总归档体积**：压缩后 `.zip` **≤ 3 MB（3,145,728 bytes，建议按 ≤ 3,000,000 bytes 留足余量）**；
  - **标准 Display / Image Ads HTML5 总归档体积**：压缩后 `.zip` **≤ 512 KB（524,288 bytes）**（桌面首页搜索栏下方/新标签页 `1456×180` 为 **≤ 1 MB**）；
  - **压缩后 `index.html` 体积**：**强烈建议按 `< 150 KB`（153,600 bytes）控制**——俄文全部 Yandex Direct 官方技术文档（含 Playable Ads、CPM Banner、Technical Limitations）及英文总规范 `yandex.com/adv/requirements/html5` 均明确写为 `< 150 KB`，而英文版 Yandex Direct 帮助页写为 `< 500 KB`（二者存在官方跨语种文档差异，按较严的 `< 150 KB` 打包可 100% 规避线上上传校验器按 150 KB 拦截的风险）；
  - **最大文件数**：ZIP 内总计 **≤ 20 个文件**。系统会自动忽略 `__MACOSX` 文件夹以及 `.DS_Store`、`Thumbs.db`，但打包流水线仍应在压缩前主动剔除。
- **允许的文件扩展名白名单**：
  - 仅允许 **`.html`、`.js`、`.json`、`.css`、`.jpeg`、`.jpg`、`.gif`、`.png`、`.svg`**（且只能有 **1 个 `.html` 文件**）。
  - 严禁在 ZIP 中放置 `.mp3`、`.wav`、`.ogg`、`.mp4`、`.webm`、`.webp`、`.woff2`、`.ttf`、`.glb` 等白名单以外的文件（且音视频片段本身被 Yandex Direct 明令禁止）。
- **文件名与路径规则**：
  - 所有文件与目录名**只允许使用拉丁字母（`A-Z`、`a-z`）、数字（`0-9`）及 `-`、`.`、`_`、`~` 四个符号**（正则：`^[-._~A-Za-z0-9]+$`）；
  - 严禁空格、西里尔字母（俄文）、中文或其他特殊字符；
  - 包内所有资源引用必须为**相对路径**，且只能指向同一 ZIP 归档内的文件。
  - （注：若使用独立产品 **Adfox**，其文件名更严格，仅允许 `[A-Za-z0-9_]`，连 `-`、`.`、`~` 均不可用于文件名主体。）
- **外部网络与白名单 CDN 规则**：
  - 广告展示时**禁止发起外部网络请求**，禁止在展示广告内嵌第三方统计像素/计数器（可在后台配置 Yandex Audience 像素、Adfox 计数器或 UTM 参数）。
  - **唯一官方例外**：允许外部调用托管在 Yandex 服务器上的 JavaScript 库（文档指向 `https://tech.yandex.ru/jslibs/` → `https://yandex.ru/dev/jslibs`，由 **`https://yastatic.net/`** 提供静态分发）；若使用任何其他第三方库，必须将其源码直接打入 ZIP 包内。为确保离网与跨地区最高稳定性，**工程上仍推荐 100% 本地打包零外部请求**。

---

## 3. 方向、视口与附属文件

- **无 `config.json`、无缩略图附属文件**：Yandex Direct 不读取 `config.json`，也不要求在 ZIP 内附加封面缩略图。
- **强制必填 `<meta name="ad.size">` 与官方允许尺寸清单**：
  - **无论是 Playable Ads 还是标准展示 HTML5 横幅**，Yandex Direct 官方技术文档均明确要求在 `index.html` 的 `<head>` 中声明精确匹配的 `<meta name="ad.size">`，且宽高必须与所投广告位像素完全一致（保存广告后，如需替换创意也只能替换为相同尺寸的创意）：
    ```html
    <meta name="ad.size" content="width=320,height=480">
    ```
  - **官方允许的 15 个标准尺寸（Playable Ads 与 Display HTML5 通用）**：
    - **移动端常用全屏/插屏与横幅尺寸**：**`320×480`**（竖屏移动插屏，Yandex 官方推荐若只做一个移动试玩尺寸优先制作 `320×480`）、**`480×320`**（横屏移动插屏）、`320×50`、`320×100`；
    - **通用矩形与竖幅尺寸**：`240×400`、`300×250`、`300×300`、`300×500`、`300×600`、`336×280`、`160×600`、`240×600`；
    - **桌面宽幅尺寸**：`728×90`、`970×250`、`1000×120`；
    - **特殊版位（ya.ru 桌面端搜索栏下方 / Yandex 浏览器新标签页）**：`1456×180`。
  - **官方多尺寸建议**：Yandex 官方说明 Playable Ads 会按原始尺寸完整展示且不裁切（无自动裁剪），建议为覆盖更多版位制作多个允许尺寸版本（移动游戏投放至少覆盖 `320×480` 与 `480×320`，视需求补齐 `300×250` / `240×400`）；内部 Canvas/DOM 仍应基于容器 `width: 100%; height: 100%` 与 `resize` 自适应渲染，以便同一套代码仅切换 `<meta name="ad.size">` 即可导出多尺寸归档。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 宿主注入的 `yandexHTML5BannerApi.getClickURLNum(1)`

Yandex Direct 宿主环境自动注入全局对象 **`yandexHTML5BannerApi`**（无需在 `<head>` 引入任何外部 SDK `<script>`），不提供 `gameReady` / `gameEnd` 等游戏生命周期接口。其唯一且强制的核心点击协议是调用：

```javascript
var clickUrl = yandexHTML5BannerApi.getClickURLNum(1);
```

- 参数 `1` 对应 Yandex Direct 广告配置中的主目标链接（网站推广为 Link to site，应用推广为 Tracking link + Deep Link / Deferred Deeplink / 商店页，点击后若已安装 App 会直接唤起应用，未安装则跳往 App Store / Google Play / RuStore 对应页面）。
- **必须满足的硬性代码规范**（来源：`moderation/technical-restrictions#html5`）：
  1. **不得硬编码外部落地页/商店链接**，且链接长度（UTF-8 编码）不得超过 **1024 字符**；
  2. **所有事件处理器必须显式写在 `<script>` 标签（或外部 JS 文件）内**，不得使用内联 HTML 属性事件（如 `<button onclick="...">`、`onload="..."`）；
  3. **代码不得混淆（no obfuscation）**：官方明确规定源码不得被混淆以致难以审核分析，必须保留清晰可读的 `yandexHTML5BannerApi.getClickURLNum(1)` 调用；
  4. **必须在新窗口打开，且仅在用户左键点击（或移动端主动轻触点击）后触发**：严禁加载自动跳转、悬停跳转或使用 `window.location.href` / `location.replace` 在当前 iframe 内跳转。

### 4.2 同步手势栈约束（Canvas / WebGL 互动游戏必读）

Yandex 官方基础示例使用 `<a id="click_area" href="#" target="_blank">` 并在初始化脚本中赋值 `href = yandexHTML5BannerApi.getClickURLNum(1)`，对静态/轻量 DOM 广告天然兼容浏览器弹窗策略。

对于 Canvas / WebGL 型 Playable Ads，若通过 JS 调用 `window.open(clickUrl, '_blank')` 跳店，必须遵守浏览器瞬时用户激活（Transient User Activation）铁律：
- **`window.open(clickUrl, '_blank')` 必须严格位于用户真实 `click` / `pointerup` 事件的同步调用栈内**，并立即将返回句柄的 `opener` 置空（`opened.opener = null`）；
- **严禁**在玩家点击下载按钮后先经过 `setTimeout`、`Promise.then` 或动画结束回调再调 `window.open`，否则 iOS Safari / Android Chrome WebView 会拦截弹窗并返回 `null`！
- 若想彻底规避部分 WebView 对 `window.open` 的拦截风险，也可在 End Card / CTA 按钮层直接叠加真实透明或实体 `<a id="click_area" href="#" target="_blank" rel="noopener">`，在脚本初始化时同步绑定 `yandexHTML5BannerApi.getClickURLNum(1)`。

### 4.3 引擎无关的标准接入范例（原生 HTML + 拆分脚本）

#### 场景一：Playable Ads 互动试玩（`split-scripts` 架构，满足 `< 150 KB` `index.html` 与 `≤ 3 MB` ZIP）

`index.html`（精简入口壳，仅约 1 KB）：

```html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
  <!-- 必填：必须精确匹配 Yandex Direct 允许的 15 个标准尺寸之一（移动竖屏推荐 320x480，横屏推荐 480x320） -->
  <meta name="ad.size" content="width=320,height=480" />
  <title>Playable Ad</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div id="stage">
    <canvas id="game-canvas"></canvas>
    <button id="cta-btn" type="button">Установить</button>
    <!-- 可选：Yandex 明确允许提供“重玩 / 再看一次”按钮 -->
    <button id="replay-btn" type="button">Посмотреть ещё раз</button>
    <!-- 俄语区法定年龄分级与必要免责声明：不可放在横幅顶部 -->
    <div id="legal-footer">0+</div>
  </div>
  <!-- 所有事件绑定与游戏逻辑放入独立相对路径脚本，确保压缩后 index.html 远小于 150 KB -->
  <script src="game.js"></script>
</body>
</html>
```

`game.js`（未混淆，事件处理器全部位于脚本内，同步手势调用官方 API）：

```javascript
(function () {
  'use strict';

  function getYandexClickUrl() {
    if (
      typeof window.yandexHTML5BannerApi !== 'undefined' &&
      window.yandexHTML5BannerApi !== null &&
      typeof window.yandexHTML5BannerApi.getClickURLNum === 'function'
    ) {
      var url = window.yandexHTML5BannerApi.getClickURLNum(1);
      if (typeof url === 'string' && url.length > 0) {
        return url;
      }
    }
    return '';
  }

  // 必须在真实左键/点击事件的同步调用栈内直接触发，严禁包裹在 setTimeout / Promise 中
  function handleCtaClick(event) {
    if (event && typeof event.button === 'number' && event.button !== 0) {
      return;
    }
    var clickUrl = getYandexClickUrl();
    if (!clickUrl) {
      return;
    }
    var opened = window.open(clickUrl, '_blank');
    if (opened) {
      opened.opener = null;
    }
  }

  function handleReplayClick() {
    // 重置试玩关卡状态
  }

  function init() {
    var ctaBtn = document.getElementById('cta-btn');
    var replayBtn = document.getElementById('replay-btn');
    if (ctaBtn) {
      ctaBtn.addEventListener('click', handleCtaClick);
    }
    if (replayBtn) {
      replayBtn.addEventListener('click', handleReplayClick);
    }
  }

  document.addEventListener('DOMContentLoaded', init);

  // 切后台时暂停动画循环以降低 CPU 占用（注意：Yandex HTML5 禁止包含音视频片段）
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      // 暂停 requestAnimationFrame 与高频逻辑循环
    }
  });
})();
```

#### 场景二：Yandex Direct 官方文档原生 `<a target="_blank">` 绑定范例（适用于轻交互横幅与 DOM CTA 按钮）

```html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="ad.size" content="width=300,height=250" />
  <title>HTML5 Banner</title>
</head>
<body>
  <a id="click_area" href="#" target="_blank" rel="noopener">Установить</a>
  <script>
    if (window.yandexHTML5BannerApi && typeof window.yandexHTML5BannerApi.getClickURLNum === 'function') {
      document.getElementById('click_area').href = yandexHTML5BannerApi.getClickURLNum(1);
    }
  </script>
</body>
</html>
```

> **本地调试说明**：切勿在正式交付包内硬编码外部商店 URL；本地浏览器调试时请在外部预览页注入 `window.yandexHTML5BannerApi = { getClickURLNum: function () { return 'https://example.com'; } }`。

---

## 5. 创意内容与交互投放准则

- **严禁音视频片段与浏览器插件**：
  - Yandex Direct 在 Playable Ads 与展示 HTML5 规范中均明确规定：**“In HTML5, you can't use video or audio clips, script behavior that is annoying or malicious (e.g. pop-ups, IP spoofing), browser extensions or plugins (Adobe Flash, etc.).”**
  - 交付 Yandex Direct 的 HTML5 / Playable 创意**不应嵌入 `<audio>`、`<video>`、背景音乐或音效片段**，避免审核驳回。
- **禁止代码混淆**：
  - 官方明文规定源码不得混淆（`should not be obfuscated, meaning it should not be difficult to analyze`）。常规变量压缩需保持基本结构与 `yandexHTML5BannerApi.getClickURLNum(1)` 清晰可审计，严禁使用字符串加密/控制流平坦化等强混淆器。
- **动效频率、定格帧与 CPU 占用硬指标**：
  - **帧切换频率**：严禁剧烈移动、闪烁元素、闪烁背景或催眠特效；帧切换频率**不得高于每 2 秒 1 次**，且每帧停留时间须足以完整阅读文案；**定格帧（Freeze frame / стоп-кадр）必须展示核心广告信息**；
  - **允许重玩按钮**：官方明确允许添加“再看一次 / 重玩（View again）”控制按钮以重启场景；
  - **CPU 占用基准测试**：Yandex 在基准环境（Intel Core 2 Duo P9600 2.53 GHz、2 GB RAM、64–800 MB 显存、Windows 7 64-bit）单页加载测试创意时，要求 **持续 CPU 占用 ≤ 50%，任意瞬时峰值 ≤ 70%**；
  - **浏览器兼容性**：官方要求在 Yandex Browser 14+、Chrome 14+、Firefox 14+、Opera 14+、IE 9+ 及 Edge 下一致运行（移动 Playable 重点验证主流移动 WebView 与 Safari / Chrome）。
- **视觉、背景、边框与交互控件合规**：
  - **背景不得透明**（`The image background must not be transparent`）；
  - **边框规则按版位区分**：Yandex 通用法律条款（`banner_adv_rules`）要求传统展示横幅有与背景区分的可见边框，但明确**不适用于图片/图形广告（Графические объявления）**；Yandex Direct 审核指南（`ad-rules#pics`）明确**不建议给图片使用高对比度边框**；而 ya.ru 首页搜索栏下方/新标签页横幅**严禁添加边框（`can't have a frame or border`）**；
  - **严禁误导性 UI 与二维码**：禁止伪造关闭按钮、假视频播放按钮、仿 Yandex 搜索框/按钮等误导元素；**禁止在创意中放置 QR 二维码**；
  - **语言、法律声明与年龄分级（俄语区审核重点）**：投放俄罗斯须使用俄语（外语需附完整俄语翻译），哈萨克斯坦/白俄罗斯/土耳其等须匹配目标国语言规则；须按法律要求展示清晰的免责声明与年龄分级标识（如 `0+`、`6+`、`12+`、`16+`、`18+`），且**严禁将免责声明或年龄分级放在横幅顶部（must not be located in the upper part of the banner）**；ERIR 在线广告统一登记标识（Token）由 Yandex Direct 在广告创建环节自动处理。

---

## 6. 数据上报与事件埋点

- `window.yandexHTML5BannerApi` 仅提供 `getClickURLNum(index)` 点击 URL 获取能力，**不提供试玩开始、关卡进度、通关完成等创意内 JS 埋点接口**。
- **严禁在 HTML5 创意包内自行嵌入第三方统计像素或发包计数器**：官方技术限制文档明确规定展示广告 HTML5 横幅内不得使用统计工具（pixels, tags）。
- 曝光归因、点击统计、应用安装与内购事件回传均在 Yandex Direct 广告层配置（AppMetrica 或已对接 MMP 追踪链接、Impression Attribution 曝光归因链接、Yandex Audience 像素、Adfox 计数器及 UTM 参数）。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 经典工程踩坑总结

1. **`index.html` 压缩体积 `< 150 KB`（RU）vs `< 500 KB`（EN）导致 `single-html` 整包拒收**：
   - 这是 Yandex Playable 交付最致命的暗坑！即使走 **3 MB Playable Ads** 通道，Yandex 俄文全部官方页面与英文总规范（`yandex.com/adv/requirements/html5`）依然把**压缩后 `index.html` 上限卡在 `< 150 KB`**（英文 Direct 帮助页写为 `< 500 KB`）。若直接把游戏引擎和 Base64 图集全内联进 `index.html`，哪怕 ZIP 总大小只有 800 KB（远低于 3 MB），也会因为 `index.html` 超限在上传阶段直接报错！**解法**：采用 `split-scripts`，保持 `index.html` 为几 KB 的纯外壳，将 JS 与合并后的精灵图拆为独立文件（总文件数 ≤ 20）。
2. **误把网传 5 MB 当成 Yandex Playable 上限，或忘记声明 `<meta name="ad.size">`**:
   - Yandex Direct 官方 Playable Ads 上限是 **3 MB**（而非 5 MB），标准展示 HTML5 横幅是 **512 KB**；且官方在 Playable Ads 专节（`#technical-pla`）同样列出 15 个允许固定尺寸并要求填写 `<meta name="ad.size" content="width=...,height=...">`。未写 `ad.size` 或包体在 3~5 MB 之间将直接被 Yandex Direct 上传校验器拒绝。
3. **误混用 Adfox 协议，或异步调用 `window.open` 导致弹窗拦截**：
   - Adfox 使用 `adfox_HTML5.js` / `callClick()` / `%banner.reference_mrc_user1%` 且 HTML 上限仅 65,000 bytes，与 Yandex Direct 的 `yandexHTML5BannerApi.getClickURLNum(1)` 完全不互通；
   - 在 Yandex Direct 中，点击后必须同步触发 `<a target="_blank">` 或在 `click` 事件同步栈中调用 `window.open(url, '_blank')`，若在按钮缩放动画 `setTimeout` / `Promise` 回调中延迟打开，移动端 WebView 会立即拦截（`popup-blocked`）。
4. **内嵌音频、使用非白名单扩展名或俄文文件名**：
   - 带背景音/点击音效的常规试玩直接送审 Yandex Direct 易因“HTML5 禁止使用音视频片段”被拒；ZIP 中出现未剥离的 `.mp3`/`.webp`/`.woff2` 文件，或俄语设计师命名带西里尔字母/空格的文件名，均会被静态上传校验立即拦截。

### 7.2 提审前自检 Checklist（Pre-flight Checklist）

- [ ] **已核对目标版位档位与总体积**：UPC Playable Ads 压缩后 `.zip` **≤ 3 MB**（建议 ≤ 3,000,000 bytes）；标准 CPM Display / Image Ads HTML5 **≤ 512 KB**（桌面 ya.ru 搜索栏下方 `1456×180` ≤ 1 MB）；
- [ ] **已核对压缩后 `index.html` 体积**：已拆分重体积 JS 与精灵图，确保压缩后 `index.html` **< 150 KB**（同时满足俄文 `< 150 KB` 与英文 `< 500 KB` 双口径）；
- [ ] **已声明精确 `<meta name="ad.size">`**: `<head>` 包含 `width=...,height=...` 且精确命中 15 个官方标准尺寸之一（如移动竖屏 `320×480`、横屏 `480×320`）；
- [ ] `.zip` 根目录含唯一入口 `index.html`，总文件数 **≤ 20 个**，且不含 `__MACOSX`、`.DS_Store`、`Thumbs.db`；
- [ ] 所有文件与目录名 100% 仅使用 `[-._~A-Za-z0-9]`，所有资源链接均为指向包内的相对路径，扩展名全部落在 `css/gif/html/jpeg/jpg/js/json/png/svg` 白名单内；
- [ ] 代码**未混淆**，所有事件处理器均写在 `<script>` / 外链 JS 中（无内联 HTML 事件属性），明文调用 `yandexHTML5BannerApi.getClickURLNum(1)`，且仅在用户左键点击后于同步调用栈内新窗口打开；
- [ ] **无音频/视频片段**、无 Flash/插件、无 QR 二维码、无第三方统计像素、无非 `yastatic.net` 外部网络请求；
- [ ] 背景不透明、无假关闭/假播放按钮、动效切换不过频且定格帧包含主诉求、必要俄语免责声明与年龄分级未放在顶部，CPU 占用平稳（持续 ≤ 50% / 峰值 ≤ 70%）。

---

## 8. 待确认边界与官方参考资料

- **官方跨语种文档差异与待实测/向 AM 确认项**：
  1. **压缩后 `index.html` 上限跨语种差异（`< 150 KB` vs `< 500 KB`）**：截至 2026-12-09 实测，俄文版 Yandex Direct 全部 HTML5/Playable 文档及英文主规范 `yandex.com/adv/requirements/html5` 均写明压缩后 `index.html < 150 KB`，而英文版 Yandex Direct 帮助页（`en/products-mobile-apps-ads/recommendations` 等）写为 `< 500 KB`。上传校验器实际阈值建议以当前账户后台实测为准，工程默认严守 `< 150 KB`。
  2. **上传校验器对 `yandexHTML5BannerApi.getClickURLNum(1)` 静态匹配严格度**：官方文档示例采用 `yandexHTML5BannerApi.getClickURLNum(1)` 直接成员调用；若经打包工具间接拆成 `fn.call(api, 1)`，建议在目标 Yandex Direct 账户首次上传时实测是否通过静态检测，保守做法是在代码中保留字面调用 `window.yandexHTML5BannerApi.getClickURLNum(1)`。
  3. **移动端全屏响应式容器是否免填固定 `ad.size`**：公开官方文档在 Playable Ads 专节明确要求固定 15 尺寸 + `<meta name="ad.size">`，未公开任何“无 `ad.size` 自适应 5 MB 移动全屏专席”文档；如广告主通过大客代理、私有 PMP 或 Adfox 投放自定义全屏 Playable，须以对应客户经理（AM）提供的专属规范为准。
- **官方参考资料（均已直接访问验证 HTTP 200）**：
  - [Yandex Direct Help — App Promotion: Technical Requirements for Playable Ads (EN)](https://yandex.com/support/direct/en/products-mobile-apps-ads/recommendations#technical-pla)
  - [Yandex Direct Help — Технические требования к Playable Ads (RU)](https://yandex.ru/support/direct/ru/products-mobile-apps-ads/recommendations#technical-pla)
  - [Yandex Direct Help — Unified Performance Campaign: Creating an Image Ad / Playable Ads (EN)](https://yandex.com/support/direct/en/unified-performance-campaign/create-image)
  - [Yandex Direct Help — App Promotion in UPC: Step 3. Create Ads (EN)](https://yandex.com/support/direct/en/products-mobile-apps-ads/upc/create-ads)
  - [Yandex Direct Help — Display Campaign HTML5 Banner Requirements (EN)](https://yandex.com/support/direct/en/products-cpm-campaign/requirements)
  - [Yandex Direct Help — Banner Under the Search Bar Requirements (EN)](https://yandex.com/support/direct/en/products-cpm-campaign-frontpage/requirements)
  - [Yandex Direct Help — Technical Limitations: HTML5 Banners (EN)](https://yandex.com/support/direct/en/moderation/technical-restrictions#html5)
  - [Yandex Direct Help — Ad Layout & Moderation Rules: Image Ads and HTML5 Banners (EN)](https://yandex.com/support/direct/en/moderation/ad-rules#image-ads)
  - [Yandex Advertising Requirements — Technical Requirements for HTML5 Banners (EN)](https://yandex.com/adv/requirements/html5)
  - [Yandex Legal — Advertising Requirements for Banner Ads (RU)](https://yandex.ru/legal/banner_adv_rules/ru/)
  - [Yandex Advertising News — Launch Playable Ads and Image Ads for App Promotion in UPC (RU)](https://b2b.yandex.ru/adv/news/playable-ads-i-graficheskie-obyavleniya-dlya-reklamy-prilozhenij-v-epk)
  - [Yandex Direct Official Sample HTML5 Banner ZIP](https://doc-static.yandex.net/src/support/direct/ru/files/products-cpm-campaign/html5-banner-3%E2%80%A6_600.zip)
  - [Yandex Adfox Help — Banner HTML5 Specifications (Separate Publisher Ad Server)](https://yandex.com/support/adfox/en/banners/specs/banner-html5)
  - [Yandex Adfox Help — Fullscreen HTML5 Specifications (Separate Publisher Ad Server)](https://yandex.com/support/adfox/en/banners/specs/fullscreen-html5)
