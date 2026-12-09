---
channelId: tiktok
displayName: "TikTok"
vendor: "ByteDance (TikTok For Business / TikTok Ad Network - formerly TikTok Pangle)"
status: active
protocolFamily: tiktok-playable
campaignContext:
  placementTypes: ["in-feed-playable", "rewarded-video-iec", "interstitial-playable"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "TikTok 主站信息流与 TikTok Ad Network（原 TikTok Pangle）默认均不允许单独投放试玩包：① TikTok 主站仅在升级版 Smart+ App Promotion（App Install）广告系列中开放，试玩在 For You 信息流中先以导视视频呈现，数秒后弹出 CTA 引导进入试玩，官方建议每组至少搭配 6 条视频素材（推荐 9:16 竖屏 ≥540×960px）与 1 个试玩包；② TikTok Ad Network（激励视频 / 插屏）官方文档明确规定每条广告除试玩包外必须至少搭配 1 个视频、图片或轮播素材（建议视频 10–25 秒、不超过 30 秒），若需独立单投纯试玩包须联系 TikTok 广告销售代表开通。ZIP 包内无需内置封面缩略图。"
  testingTools:
    - name: "TikTok Ads Manager — Creative Library Playable Preview & QR Code"
      url: "https://ads.tiktok.com/resources/help/article/how-to-create-tiktok-pangle-playable-ads?lang=en"
      usage: "进入 TikTok Ads Manager -> Assets -> Creative Library -> Added by you -> Playables 上传 .zip 包（或创建广告时上传），通过平台技术规格自动校验后在右侧抽屉内直接预览，或点击预览链接 / 扫描二维码在真机测试；点击转化区时顶部出现成功提示条即证明商店跳转配置正确（预览态会禁用实际跳店，浏览器预览首屏音视频/动效需先点击屏幕触发）。注意：TikTok 独立的 Ad Preview Tool（standalone-preview）仅支持视频与图片素材，不支持上传试玩 .zip。"
    - name: "TikTok Business API v1.3 — Playable Upload & Validate"
      url: "https://business-api.tiktok.com/portal/docs/check-the-status-of-a-playable-creative/v1.3"
      usage: "用于自动化 CI/CD 预检：调用 POST /open_api/v1.3/playable/upload/ 上传 .zip，再轮询 GET /open_api/v1.3/playable/validate/ 获取 playable_orientation（BOTH/PORTRAIT/LANDSCAPE）、status（VALIDATING/VALIDATE_SUCCESS/VALIDATE_FAIL/AUDIT_SUCCESS/AUDIT_FAIL）与 fail_message。"
    - name: "TikTok Auction In-Feed Safe Zone Overlay Templates (LTR / RTL)"
      url: "https://ads.tiktok.com/resources/help/article/tiktok-auction-in-feed-ads?lang=en"
      usage: "TikTok Ads Manager 仅自动校验技术规格，不检测安全区遮挡与实际可玩性。上线前须在此官方页面下载对应地区（标准 LTR / 阿拉伯语 RTL、普通信息流或带 Anchor 版本）的 720×1280 官方安全区遮罩 .zip 叠加核验。"
delivery:
  artifactFormat: zip
  zipLayout: single-html
  entryFile: "index.html"
  requiredFiles: ["index.html", "config.json"]
  headMeta: []
  headHostScripts: []
  rootConfigJson:
    playable_orientation: 0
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
  allowedExternalUrls: ["https://sf16-muse-va.ibytedtos.com/obj/union-fe-nc-i18n/playable/sdk/playable-sdk.js"]
runtimeContract:
  adseedAdapterId: tiktok
  sdkDependencyMode: remote-loaded
  remoteSdkUrl: "https://sf16-muse-va.ibytedtos.com/obj/union-fe-nc-i18n/playable/sdk/playable-sdk.js"
  expectedGlobals: ["openAppStore", "playableSDK"]
  ctaMethod: "window.openAppStore()"
  storeUrlSource: platform-backend
  lifecycleSignals:
    ready: null
    started: null
    complete: null
    retry: null
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "document visibilitychange"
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
    - "https://sf16-muse-va\\.ibytedtos\\.com/obj/union-fe-nc-i18n/playable/sdk/playable-sdk\\.js"
    - "\\bopenAppStore\\b"
  forbiddenCodePatterns:
    - "mraid\\.js"
    - "Playable/sdk/|Playable-sdk\\.js"
    - "\\blocation\\.replace\\s*\\("
    - "\\blocation\\.assign\\s*\\("
    - "\\b(?:window\\.|top\\.|parent\\.)?location(?:\\.href)?\\s*=(?!=)"
    - "\\bplay_direction\\b"
  notes: "静态预检器必须核验：① 归档为扁平根目录 .zip，第一层直接存在 index.html 与 config.json（严禁外层多套文件夹、残留 __MACOSX/ 或 .DS_Store）；② 压缩后 .zip 总字节 < 5,242,880 bytes（5 MB）；③ ZIP 内所有文件名（不含扩展名分隔点与目录分隔符）仅允许 ASCII 大小写字母、数字、连字符 - 与下划线 _（[A-Za-z0-9_-]，禁止空格、中文或特殊符号），且严禁存在任何 0 字节空文件（TikTok Business API v1.3 明确校验项）；④ config.json 为严格合法 JSON（无尾随逗号），含全小写字段 playable_orientation 且取值属于 {0, 1, 2}（拦截国内穿山甲字段 play_direction 及文档笔误大写 Playable_orientation）；⑤ HTML 静态引入全小写官方 playable-sdk.js（拦截会返回 HTTP 404 的大小写混写变体），且脚本明文包含 openAppStore 调用（禁止拆碎标识符的字符串混淆）；⑥ 零 mraid.js 引用、零外部运行时 HTTP/HTTPS/WebSocket 请求、零动态远程素材加载、零 JS 重定向。"
reviewRedLines:
  - "ZIP 包根目录缺少 index.html 或 config.json（例如 macOS Finder 右键压缩外层文件夹导致路径变成 folder/index.html），或包含任何 0 字节空文件"
  - "ZIP 内存在非 ASCII 字符、空格或特殊符号的文件名（官方 API v1.3 明确限定文件名仅允许大小写字母、数字、- 和 _）"
  - "压缩后 .zip 文件体积达到或超过 5 MB（5,242,880 bytes）"
  - "未静态引入全小写官方 playable-sdk.js（误抄文档正文里的大小写混写 404 路径），或 CTA 未在用户点击事件中同步调用 window.openAppStore()"
  - "包内包含或引用 mraid.js、在运行时发起除官方 SDK 外的任何 HTTP 请求 / 外部动态素材加载，或包含 JS location 重定向"
  - "未经用户真实手势触发自动调用 window.openAppStore()（线上 SDK 内置 500ms 真实点击窗口守卫，无有效点击将拦截跳店并上报 monitorAutoClick / activeTouchError）"
  - "混淆海外 TikTok / TikTok Ad Network（本渠道）与中国大陆巨量引擎 / 国内穿山甲（国内使用独立 SDK 域名与 play_direction 字段，不可混投）"
  - "首次用户点击交互前自动播放音频、自绘伪造关闭按钮或误导性下载提示，或在 TikTok 主站信息流将核心玩法区/CTA 置于官方安全区遮挡范围内"
evidence:
  grade: A
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "TikTok Business Help Center — About TikTok Playable ads"
      url: "https://ads.tiktok.com/resources/help/article/playable-ads?lang=en"
    - title: "TikTok Business Help Center — How to create TikTok Playable ads on TikTok Ads Manager"
      url: "https://ads.tiktok.com/resources/help/article/how-to-create-playable-ads-on-tiktok-ads-manager?lang=en"
    - title: "TikTok Business Help Center — About TikTok Ad Network (formerly TikTok Pangle) playable ads"
      url: "https://ads.tiktok.com/resources/help/article/about-tiktok-pangle-playable-ads?lang=en"
    - title: "TikTok Business Help Center — How to create TikTok Ad Network (formerly TikTok Pangle) Playable Ads in TikTok Ads Manager"
      url: "https://ads.tiktok.com/resources/help/article/how-to-create-tiktok-pangle-playable-ads?lang=en"
    - title: "TikTok Business Help Center — Specifications for TikTok Ad Network (formerly TikTok Pangle) ad assets"
      url: "https://ads.tiktok.com/resources/help/article/specifications-for-pangle-ad-assets?lang=en"
    - title: "TikTok Business Help Center — How to view performance data for Playable Ads"
      url: "https://ads.tiktok.com/resources/help/article/how-to-view-performance-data-for-playable-ads?lang=en"
    - title: "TikTok Business Help Center — TikTok Auction In-Feed Ads (Safe Zone Templates)"
      url: "https://ads.tiktok.com/resources/help/article/tiktok-auction-in-feed-ads?lang=en"
    - title: "TikTok Business API v1.3 — Upload a playable asset"
      url: "https://business-api.tiktok.com/portal/docs/upload-a-playable-creative/v1.3"
    - title: "TikTok Business API v1.3 — Check the status of a playable asset"
      url: "https://business-api.tiktok.com/portal/docs/check-the-status-of-a-playable-creative/v1.3"
    - title: "TikTok Playable JS-SDK (Live Overseas Production Script)"
      url: "https://sf16-muse-va.ibytedtos.com/obj/union-fe-nc-i18n/playable/sdk/playable-sdk.js"
---

# TikTok（含 TikTok Ad Network / 原海外 Pangle）渠道投放规范与工程实践（`tiktok`）

## 1. 渠道定位与投放版位

`tiktok` 面向海外字节跳动商业化生态，官方明确声明 TikTok 主站与 TikTok Ad Network（原 TikTok Pangle）**完全共用同一套 `.zip` 结构、`config.json` 与 `playable-sdk.js` 技术规格**：

1. **TikTok 主站信息流（TikTok In-Feed）**：面向全球 iOS / Android，仅在 **升级版 Smart+（upgraded Smart+）** 体验下的 **App Promotion（App Install）** 目标开放，支持 MAI（Mobile App Install）、AEO（App Event Optimization）与 VBO（Value-Based Optimization，含 Target ROAS / Highest Value）优化目标。
2. **TikTok Ad Network（原海外 Pangle 穿山甲全球开发者联盟）**：覆盖 TikTok Ad Network 开放地区的第三方移动 App 流量，支持 **Rewarded video（激励视频）** 与 **Interstitial video（插屏视频）** 两类版位，同样服务 App Promotion（App Install）目标。
   - 升级版 Smart+ 广告系列默认包含 TikTok Ad Network，单条广告最多可绑定 **5 个**试玩素材；
   - 传统手动广告系列（Manual campaigns，注：TikTok Business API 已公告 2027-01-01 起停止新建非搜索类 Legacy Manual Flow App Promotion 广告系列）需手动仅选 `TikTok Ad Network` 版位，单条广告绑定 **1 个**试玩素材。

### 版位形态与后台配套素材（Companion Assets）对照

| 投放流量池 | 核心广告版位 | 后台配套视频 / 图片要求（官方最新规范） | 宿主 UI 与展示特征 |
| --- | --- | --- | --- |
| **TikTok 主站** | 信息流试玩（In-Feed Playable，仅 Upgraded Smart+） | **必须搭配导视视频**：在 For You 信息流先以视频素材播放数秒，再出现引导试玩的 CTA 按钮；官方建议每组至少配置 **6 条视频素材**（推荐 9:16 竖屏 ≥540×960px）搭配 **1 个**试玩包（因报表按广告组聚合，官方不建议单条广告挂多个试玩包） | 竖屏信息流容器，**顶部、右侧互动列及底部账号/文案/原生下载卡片均存在固定遮挡区**，必须按官方安全区模板布局 |
| **TikTok Ad Network（原 Pangle）** | 激励视频（Rewarded Video）、插屏视频（Interstitial Video） | **不可自助单投试玩包**：官方明确规定每条广告必须至少搭配 **1 个视频、图片或轮播素材**（建议配套视频 10–25 秒、最长 ≤30 秒；一般视频规格支持 1280×720 / 720×1280 / 720×720，≤500 MB）。若需纯试玩独立投放，必须联系 TikTok 广告销售代表开通；ZIP 内无需内置封面缩略图 | 第三方 App 全屏 WebView（支持 720×1280 竖屏与 1280×720 横屏），顶部角落存在宿主原生倒计时、静音与关闭控件 |

> **⚠️ 严禁混淆海外 TikTok / TikTok Ad Network 与中国大陆巨量引擎 / 国内穿山甲**：
> - **海外 `tiktok`（本规范）**：面向海外 TikTok Ads Manager，SDK 托管于海外字节 CDN `sf16-muse-va.ibytedtos.com`，根目录 `config.json` 方向字段名为 **`playable_orientation`**；
> - **中国大陆巨量引擎 / 国内穿山甲**：面向国内抖音与国内穿山甲联盟，使用独立国内域名 SDK 及 `play_direction` 等不同配置字段，**两套交付包不可混用**。

---

## 2. 交付包规格与大小口径

依据 TikTok Help Center（2026 年 9 月更新）与 TikTok Business API v1.3（`POST /open_api/v1.3/playable/upload/`）的 10 条硬性规格要求：

- **交付形态**：**`.zip` 压缩归档**。
- **根目录硬性结构（严禁外层嵌套文件夹）**：解压后的第一层（primary / first-level）根目录下必须**直接存在** `index.html` 与 `config.json`。既支持单 HTML 全内联（`single-html`），也支持携带本地相对路径子目录的多文件拆分结构：
  ```text
  tiktok-playable.zip
  ├── index.html          # [必需] 唯一主入口 HTML（必须在第一层根目录）
  ├── config.json         # [必需] 屏幕方向声明（必须在第一层根目录）
  └── assets/             # [可选] 多文件拆分时的本地静态资源，仅限相对路径
  ```
  - **官方并行下载建议**：TikTok 帮助文档附注 *"It's best to split the playable ad material into smaller pieces, and enable accelerated parallel downloading"*。对于重度多资源包可拆分为本地子文件以加速并行读取；而对于由引擎打包的轻量/中等包，采用 `single-html`（将素材内联进 `index.html` 后经 ZIP Deflate 压缩）同样完全通过审核，且能避免多文件相对路径或文件名规则踩坑。
- **大小计算口径**：
  - 官方硬性上限：**压缩后的 `.zip` 文件大小 < 5 MB（5,242,880 bytes）**（Business API v1.3 写为 `no more than 5 MB`，Help Center 写为 `smaller than 5MB (after compression)`，工程上严格按 `< 5 MB` 管控）；
  - 工程推荐目标：**≤ 5,000,000 bytes（约 4.76 MiB）**，预留安全余量；
  - 文件数与扩展名白名单：官方公开文档与 Business API v1.3 均未公布具体文件总数上限或单条内联脚本上限，亦未公布显式扩展名白名单（`maxFileCount: null`、`allowedZipExtensions: null`）。
- **文件名字符集与非空文件硬规则（Business API v1.3 实测验证）**：
  - **文件名仅允许 ASCII 大小写字母、数字、连字符 `-` 与下划线 `_`**（`"File names only support uppercase and lowercase letters, numbers, minus signs and underscores."`，即扩展名点 `.` 之外严禁出现空格、中文/Unicode、括号或特殊标点）；
  - **严禁包含 0 字节空文件**（`"A file with empty content is not allowed."`）。
- **网络与外部依赖禁令**：
  - **唯一白名单外链**：仅允许静态 `<script>` 引入官方 `playable-sdk.js`；
  - **禁止外部动态加载与 HTTP 请求**：严禁通过外部网络动态加载素材，严禁在运行时发起任何 HTTP/HTTPS/WebSocket 请求；
  - **禁止 `mraid.js` 与 JS 重定向**：严禁包内包含或采用 `mraid.js` 格式，严禁包含任何 JavaScript 跳转重定向代码（如 `window.location.href = ...` / `location.replace(...)` / `location.assign(...)`）。

---

## 3. 方向、视口与附属文件

### 3.1 根目录 `config.json` 规范

`config.json` 必须位于 ZIP 第一层根目录，且必须是**严格合法的 UTF-8 JSON**（无注释、**无尾随逗号**）：

```json
{
  "playable_orientation": 0
}
```

| 字段名 | 是否必填 | 类型与合法值 | 含义与核验说明 |
| --- | --- | --- | --- |
| `playable_orientation` | **必填** | `0` \| `1` \| `2`（整数） | `0` = 横竖屏自适应（`BOTH`，Portrait & Landscape 均通投）；`1` = 仅竖屏（`PORTRAIT`）；`2` = 仅横屏（`LANDSCAPE`）。**强烈推荐设为 `0`** 并做响应式布局，以同时覆盖 TikTok 主站竖屏流与 TikTok Ad Network 横竖屏流量 |
| `playable_languages` | 历史可选（非现行公开必填） | `string[]`（如 `["en", "ja"]`） | 见于 2021 年早期日本区 Pangle 媒介手册与部分第三方打包工具；**2026 年现行全球 TikTok 帮助中心（英/日文）与 Business API v1.3 均未要求或提及此字段**。常规全球投放仅写 `{"playable_orientation": 0}` 即可，除非 AM 明确要求 |

> **⚠️ 警惕 TikTok 官方帮助文档示例中的两处笔误**：
> 1. 截至 2026 年 9 月更新，英文页 `About TikTok Playable ads` 正文仍将键名误印为大写开头的 `{ "Playable_orientation": 0, }`，且与 Pangle 文档及 API 文档一样带有一个**非法的 JSON 尾随逗号**；
> 2. 经核验 `How to create TikTok Ad Network Playable Ads` 与 Business API v1.3 `Upload a playable asset` 字段说明，真实键名为**全小写 `playable_orientation`**，且生产包务必去掉尾随逗号保证 `JSON.parse()` 通过。

### 3.2 视口与多设备适配要求

- 官方明确要求试玩素材必须适配多类移动终端（`"need to support several types of devices"`），TikTok Ad Network 常见参考分辨率为 `720×1280`（竖屏）与 `1280×720`（横屏）。
- 宿主容器不提供 MRAID 尺寸接口，创意直接监听标准 Web 视口（`window.innerWidth` / `window.innerHeight`、`visualViewport` 与 `window.addEventListener('resize', ...)`）动态重排画布与横竖屏 UI。
- `<head>` 建议配置 `<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">`，禁用误触缩放并适配异形屏安全区。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 官方 SDK 加载地址（线上实测核验）

必须在业务脚本执行之前**静态引入**海外官方全小写 JS-SDK 地址：

```html
<script src="https://sf16-muse-va.ibytedtos.com/obj/union-fe-nc-i18n/playable/sdk/playable-sdk.js"></script>
```

- **引入位置**：官方文档与官方代码示例截图建议放在 `<body>` 底部、开发者自身业务 `<script>` 标签之前；实测审阅线上 `playable-sdk.js` 源码确认，SDK 内部涉及 `document.body` 挂载的初始化逻辑均等待 `DOMContentLoaded`，因此静态置于 `<head>` 或 `<body>` 底部（只要早于业务脚本）均可正常运行。
- **⚠️ 大小写敏感与失效域名实测警告**：
  - 截至 2026 年 9 月，`About TikTok Playable ads` 页面正文的展示文本与代码段仍存在 `Playable/sdk/Playable-sdk.js` 大写笔误（虽然该页面自身的超链接 `href` 与官方截图均指向全小写地址）；
  - 实测 `curl` 验证：`Playable/sdk/Playable-sdk.js`、`playable/sdk/Playable-sdk.js`、`Playable/sdk/playable-sdk.js` 均返回 **HTTP 404**，旧新加坡域名 `sf-tb-sg.ibytedtos.com/.../playable-sdk.js` 返回 **HTTP 412**；唯有上述**全小写 `sf16-muse-va.ibytedtos.com` 地址**返回 **HTTP 200**（2026-12-09 核验，产物 `Last-Modified: Mon, 07 Dec 2026`）。

### 4.2 生命周期、实测 SDK 导出与商店跳转（CTA）协议

- **真实导出全局符号（核验自线上 `playable-sdk.js` 源码）**：
  - SDK 加载后同步挂载 `window.playableSDK` 与 **`window.openAppStore = window.playableSDK.openAppStore`**（二者指向同一函数引用）。
  - 官方公开文档与 Business API v1.3 指定的唯一正式 CTA 调用方法为无参 **`window.openAppStore()`**；目标商店链接完全由 TikTok Ads Manager 广告组配置的推广应用决定，包内不得自行拼装商店 URL 或发起页面重定向。
- **⚠️ 线上 SDK 内置 500ms 真实手势防自动跳店守卫（关键实测发现）**：
  - 审阅线上 `playable-sdk.js` 可见，每次真实触摸/点击都会开启一个仅持续 **500 ms** 的有效点击窗口标志；若在无真实点击或超过点击后 500 ms（例如倒计时自动跳店、或按钮点击后先播 800 ms 动画再 `setTimeout` 调接口）才调用 `window.openAppStore()`，SDK 会**直接拦截本次跳店**，并上报 `monitorAutoClick` 与 `activeTouchError` 异常！
  - 因此业务代码必须在 CTA 按钮的 `click` / `pointerup` / `touchend` 事件回调中**同步立即调用** `window.openAppStore()`。
- **可见性与暂停恢复**：
  - 创意无需阻塞等待 MRAID `ready` 即可渲染首帧；
  - 应监听标准 `document.addEventListener('visibilitychange', ...)`（配合 `pagehide` / `blur`），在 `document.hidden === true` 时立即暂停音频与游戏计时，恢复可见时继续；
  - 备注：线上 `playable-sdk.js` 源码内部还存在 `window.playableSDK.addEventListener('visibilityChange' | 'muteChange', cb)`、`isViewable()`、`isMuted()` 等方法，但这些方法**未见于任何 TikTok 公开官方文档**，暂不作为公开承诺合同，详见第 8 节。

### 4.3 引擎无关的最小标准接入范例（原生 HTML + JS）

以下范例按 TikTok 官方示例截图约定将 SDK 置于 `<body>` 底部且早于业务脚本，可直接作为最小预检基准：

**`config.json`**：
```json
{
  "playable_orientation": 0
}
```

**`index.html`**：
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover" />
  <title>Playable Ad</title>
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
    }
    #stage {
      position: relative;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    /* TikTok 主站信息流 9:16 安全区参考（720x1280 基准：顶 160px、底 440px、左 80px、右下互动列 200px） */
    #cta-btn {
      padding: 14px 32px;
      font-size: 18px;
      font-weight: 700;
      color: #ffffff;
      background: #fe2c55;
      border: none;
      border-radius: 999px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div id="stage">
    <button id="cta-btn" type="button">Download Now</button>
  </div>

  <!-- 1. 按官方约定置于 body 底部且早于开发者自身脚本（严格全小写 URL） -->
  <script src="https://sf16-muse-va.ibytedtos.com/obj/union-fe-nc-i18n/playable/sdk/playable-sdk.js"></script>
  <script>
    (function () {
      var audioUnlocked = false;
      var isPaused = document.hidden;

      // 2. 首次用户点击/触摸后才允许解锁并播放音频
      window.addEventListener('pointerdown', function onFirstInteraction() {
        audioUnlocked = true;
        // 在此启动受控音效或 BGM（前提是 !isPaused）
      }, { once: true });

      // 3. 监听可见性变化，切后台或遮挡时挂起音视频与主循环
      document.addEventListener('visibilitychange', function () {
        isPaused = document.hidden;
        // 根据 isPaused 暂停或恢复 WebAudio / 游戏主循环
      });

      // 4. 响应横竖屏与容器视口尺寸变化
      function onResize() {
        var width = window.innerWidth;
        var height = window.innerHeight;
        var isLandscape = width > height;
        // 根据 width / height / isLandscape 重排 UI 与画布缩放
      }
      window.addEventListener('resize', onResize);
      onResize();

      // 5. 在用户点击回调内同步调用官方商店跳转接口（切勿加 >500ms 延迟）
      function triggerInstall() {
        if (typeof window.openAppStore === 'function') {
          window.openAppStore();
        } else if (window.playableSDK && typeof window.playableSDK.openAppStore === 'function') {
          window.playableSDK.openAppStore();
        }
      }

      document.getElementById('cta-btn').addEventListener('click', triggerInstall);
    })();
  </script>
</body>
</html>
```

### 4.4 预览态与普通浏览器边界说明

- **TikTok Ads Manager 预览态行为（官方说明）**：
  - 在 Creative Library 抽屉或扫码预览时，**实际跳转 App Store / Google Play 会被平台禁用**；点击转化区后，抽屉顶部会显示成功横幅确认跳店接入无误，且点击后不再出现后续交互；
  - 若首屏设置了视频、音频或动效，受浏览器自动播放策略限制，通过浏览器预览需先点击屏幕任意处才会启动播放，正式线上投放时按预期运行。
- **普通桌面/移动浏览器直接打开的工程边界**：
  - 由于 `playable-sdk.js` 托管在公网 CDN，在 Chrome/Safari 直接打开 `index.html` 时 `typeof window.openAppStore === 'function'` 仍然为真；调用后因缺少 TikTok / Pangle Native Bridge 及广告元数据而静默无跳转。
  - **严禁**为了“网页直接打开也能跳”而在调用 `window.openAppStore()` 后盲目追加 `window.open(...)`，否则在真机宿主 WebView 中会触发重复跳转违规；仅允许在脚本完全未加载（`typeof window.openAppStore !== 'function'`）的纯离线环境执行兜底回退。

---

## 5. 创意内容与交互投放准则

- **TikTok 主站 9:16 信息流官方安全区（直接测量自官方 `In-Feed-Standard Version LTR.zip`）**：
  - 官方下载模板基准画布为 **`720 × 1280 px`**（导出 PNG 为 4× `2880×5120`；下表同时给出 1.5× 等比换算至 `1080 × 1920 px` 的像素值，方便设计对齐）：
    - **顶部遮挡区**：`160 px` @720×1280（`240 px` @1080×1920）— 状态栏与顶部导航；
    - **底部遮挡区**：`440 px` @720×1280（`660 px` @1080×1920；开启 Anchor / 长文案 / Download Card 时更高）— 账号名、广告文案、音乐条与原生下载卡；
    - **左侧边距**：`80 px` @720×1280（`120 px` @1080×1920）；
    - **右侧上段边距（`y = 160..560 px` @720×1280）**：`80 px` @720×1280（`120 px` @1080×1920）；
    - **右侧下段互动图标列（距底 `720 px` 起向下，即 `y = 560..1280 px` @720×1280 / `y = 840..1920 px` @1080×1920）**：**总宽 `200 px` @720×1280（`300 px` @1080×1920）**— 头像、点赞、评论、收藏、分享列；
    - **阿拉伯语 RTL 地区**：互动列镜像至左侧，须改用官方 `In-Feed - Arabic Version RTL.zip` 模板核验。
  - 核心交互控件与自定义 CTA 必须位于中央偏左上安全可视区内，且需使用官方安全区遮罩进行人工 QA（Ads Manager 不会自动校验遮挡）。
- **TikTok Ad Network（原 Pangle）安全区**：
  - 官方文档未公布 Pangle 固定像素安全区数值；工程经验建议在顶部左右四角预留 `64 ~ 88 CSS px` 边距，避让第三方 App 宿主渲染的倒计时、静音开关与关闭按钮。
- **音频合规**：
  - TikTok Ad Network 官方创意指引明确建议：**在用户首次点击试玩广告之后再播放声音**（`"Play sound after the user has clicked on TikTok Ad Network Playable Ads"`）；切后台或不可见时立即停播全部音视频。
- **交互与转化红线（官方指引）**：
  - **严禁自动强跳与误导提示**：不得未经玩家主动点击自动触发 `openAppStore()`，不得伪装下载提示或制作与实际 App 不符的误导玩法（`"Don't mislead users with gameplay that is inconsistent with your app or disguise download prompts"`）；
  - **严禁自绘关闭按钮**：不得在画面内绘制虚假的 `X`、`Close`、`Skip` 按钮；
  - **鼓励明确新手手势与常驻 CTA**：官方建议在交互前提供清晰文案或动画手指引导（Tap / Swipe / Hold），让用户在 **2 秒内**理解玩法；若用户首次点击后 **10 秒无后续操作**，建议自动推进到下一场景；交互全过程保持下载 CTA 按钮可见可点，并可将游戏 Logo/名称等设为可点击转化区，交互结束页清晰展示游戏图标、名称、标题及醒目下载按钮。

---

## 6. 数据上报与事件埋点

- **平台原生报表（无需手写埋点）**：
  - 正确静态接入 `playable-sdk.js` 并调用 `window.openAppStore()` 后，即可在 TikTok Ads Manager -> Tools -> Creative Library -> Playable 查看每个试玩素材的核心指标：关联广告数、总消耗、CPM、展现量、点击量、转化数、CTR、CVR 与单次结果成本（Cost per results）。
  - 在广告组层级查看（Campaigns -> Ad group -> View data -> Creatives -> Video post），每一行视频素材代表“视频 + 试玩”组合的聚合数据；对于同时包含视频与试玩的 Smart+ 广告系列，官方注明数据在广告组层面聚合，暂不拆出单个试玩创意的独立细分行。
- **关于线上 SDK 源码内未公开的埋点方法（非公开承诺，暂不建议业务依赖）**：
  - 核验 2026-12-07 版线上 `playable-sdk.js` 源码可见，`window.playableSDK` 内部还导出了带白名单校验的 `sendEvent(name, params)`（含 `startPlayPlayable`、`finishPlayPlayable`、`playableEnd`、`loadMainScene`、`clickArea`、`enterSection` 等）与 `sendCustomEvent(name, jsonStringParams)`（白名单仅 `plb_progress`、`plb_end`、`plb_cta_click`）。
  - 但截至核验日，TikTok 所有公开帮助文档与 Business API v1.3 均只将 `window.openAppStore()` 作为第三方试玩开发者的正式合同，未公开披露上述方法的参数格式、去重口径或对应后台报表列。因此工程上**不应向其发送任意自定义事件名**，亦不依赖未公开内部事件实现关键业务。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 经典工程踩坑总结

1. **macOS Finder 压缩导致的“嵌套目录 + 非法文件名”秒拒**：
   - 右键压缩文件夹会生成 `folder/index.html`、`__MACOSX/` 与 `.DS_Store`（且 `.DS_Store` 以 `.` 开头同样违反文件名字符集规则）。打包必须从文件流构建根目录扁平 ZIP，或执行 `cd dist && zip -r ../tiktok.zip index.html config.json -x "*.DS_Store" "__MACOSX/*"`。
2. **文件名含空格/中文或残留 0 字节空文件被 API/后台拒收**：
   - Business API v1.3 明确校验文件名仅允许 `[A-Za-z0-9_-]`（加扩展名点）且禁止 0 字节文件。多文件构建（如 Unity/Cocos/Webpack 产物或设计师导出的带空格贴图名）务必在打包前规范重命名并剔除空占位文件。
3. **照抄 `About TikTok Playable ads` 正文的 404 大写 SDK 路径与非法 JSON 尾随逗号**：
   - 官方该页面文本仍残存 `Playable/sdk/Playable-sdk.js`（实测 HTTP 404）与 `{ "Playable_orientation": 0, }`（大写 `P` + 尾随逗号）。务必使用全小写 `playable/sdk/playable-sdk.js` 与严格 JSON `{"playable_orientation": 0}`。
4. **CTA 点击后加延迟动画导致触发 500ms 防自动跳店拦截**：
   - 线上 `playable-sdk.js` 的有效点击窗口仅 500 ms；若按钮点击后先播放 0.6s 弹窗动画再在 `setTimeout` 里调用 `window.openAppStore()`，真机上会被 SDK 直接拦截。必须在点击事件内同步调用。
5. **代码混淆拆碎 `openAppStore` 字面量**：
   - 平台静态校验器会扫描 SDK 引用与 `openAppStore` 调用。禁止开启字符串数组编码混淆，保持渠道 API 标识明文。
6. **在错误的预览工具或环境下误判**：
   - `https://ads.tiktok.com/standalone-preview/home` 仅支持视频与图片，不支持试玩 ZIP；试玩预检必须走 TikTok Ads Manager 的 Creative Library -> Playables 抽屉或 Business API `/v1.3/playable/upload/` + `/validate/`。
   - 若将其他平台试玩 ZIP 直接上传 Creative Library，后台可能弹出 `Adapt Playable Asset` 窗口提示选择方向进行跨平台转换；自有标准导出应始终直接内置 `config.json` 与 `playable-sdk.js`。

### 7.2 提审前自检 Checklist（Pre-flight Checklist）

- [ ] `.zip` 压缩后文件体积严格 **< 5,242,880 bytes（5 MB）**；
- [ ] 解压 `.zip` 第一层根目录直接包含 `index.html` 与 `config.json`，无外层父目录、无 `.DS_Store` / `__MACOSX`；
- [ ] ZIP 内所有文件名（除扩展名点）仅含 `[A-Za-z0-9_-]`，且不存在任何 0 字节空文件；
- [ ] `config.json` 为严格合法 JSON（无尾随逗号），含全小写 `"playable_orientation": 0`（或 `1` / `2`）；
- [ ] `index.html` 静态包含全小写 `https://sf16-muse-va.ibytedtos.com/obj/union-fe-nc-i18n/playable/sdk/playable-sdk.js` 且早于业务脚本；
- [ ] 包内无 `mraid.js` 引用，无任何运行时 HTTP 请求或外部动态素材加载，无 JS location 重定向；
- [ ] 所有下载按钮均在用户点击事件内同步调用 `window.openAppStore()`（无 >500ms 延迟、无自动强跳、无自绘关闭按钮）；
- [ ] 首次用户点击前完全静音，切入后台时音视频立即暂停；
- [ ] 已叠加官方 `In-Feed` 安全区遮罩核验关键交互与 CTA 未被右侧/底部浮层遮挡；
- [ ] 已上传 TikTok Ads Manager Creative Library（或经 Business API `/v1.3/playable/validate/` 返回 `VALIDATE_SUCCESS`），点击 CTA 出现顶部成功提示条，并用真机扫码实测交互流畅度。

---

## 8. 待确认边界与官方参考资料

- **待与 AM / 官方进一步确认的边界**：
  - 线上 `playable-sdk.js` 源码内可见但未见于公开文档的方法与事件——包括 `window.playableSDK.addEventListener('visibilityChange' | 'muteChange', cb)`、`isViewable()`、`isMuted()`、`sendEvent(...)`、`sendCustomEvent('plb_progress' | 'plb_end' | 'plb_cta_click', ...)` 与 `sendPlayableReward()`——目前均无公开参数合同及报表对应关系，若需用于深度漏斗归因或静音同步需先向 TikTok AM 确认支持范围；
  - 若业务需在 TikTok Ad Network 纯单投试玩包（不配视频/图片/轮播），需由 TikTok 广告销售代表为账户单独开启白名单；
  - 旧版 Pangle 文档曾出现的 `config.json` 可选字段 `playable_languages` 在现行全球文档及 Business API v1.3 中均无提及，多语言包是否仍被部分区域投放后台消费待向 AM 核实；
  - 官方未公布 ZIP 内文件数量上限、允许的文件扩展名清单以及 Pangle 全屏容器的精确安全区像素规范。
- **官方参考资料（均已直接访问核验）**：
  - [TikTok Business Help Center — About TikTok Playable ads](https://ads.tiktok.com/resources/help/article/playable-ads?lang=en)
  - [TikTok Business Help Center — How to create TikTok Playable ads on TikTok Ads Manager](https://ads.tiktok.com/resources/help/article/how-to-create-playable-ads-on-tiktok-ads-manager?lang=en)
  - [TikTok Business Help Center — About TikTok Ad Network (formerly TikTok Pangle) playable ads](https://ads.tiktok.com/resources/help/article/about-tiktok-pangle-playable-ads?lang=en)
  - [TikTok Business Help Center — How to create TikTok Ad Network (formerly TikTok Pangle) Playable Ads in TikTok Ads Manager](https://ads.tiktok.com/resources/help/article/how-to-create-tiktok-pangle-playable-ads?lang=en)
  - [TikTok Business Help Center — Specifications for TikTok Ad Network (formerly TikTok Pangle) ad assets](https://ads.tiktok.com/resources/help/article/specifications-for-pangle-ad-assets?lang=en)
  - [TikTok Business Help Center — How to view performance data for Playable Ads](https://ads.tiktok.com/resources/help/article/how-to-view-performance-data-for-playable-ads?lang=en)
  - [TikTok Business Help Center — TikTok Auction In-Feed Ads (Safe Zone Templates)](https://ads.tiktok.com/resources/help/article/tiktok-auction-in-feed-ads?lang=en)
  - [TikTok Business API v1.3 — Upload a playable asset](https://business-api.tiktok.com/portal/docs/upload-a-playable-creative/v1.3)
  - [TikTok Business API v1.3 — Check the status of a playable asset](https://business-api.tiktok.com/portal/docs/check-the-status-of-a-playable-creative/v1.3)
  - [TikTok Playable JS-SDK (Live Overseas Production Script)](https://sf16-muse-va.ibytedtos.com/obj/union-fe-nc-i18n/playable/sdk/playable-sdk.js)
