---
channelId: kwai
displayName: "Kwai"
vendor: "Kuaishou (Kwai for Business)"
status: active
protocolFamily: kwai-playable
campaignContext:
  placementTypes: ["in-feed-playable"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: true
    notes: "Kwai 是全部 21 个主流渠道中唯一在官方规范里强制要求在 .zip 内与 index.html 同级附带 1:1 方形封面缩略图（PNG/JPG/JPEG、最低 720×720 px、≤ 300 KB、命名格式 thumbnail_<name>.<ext> 且仅含字母/数字/下划线）并在同级 config.json 的 thumbnailName 字段声明的渠道。官方《Kwai Playable Ads 试玩广告》文档展示了信息流试玩（In-Feed Playable）的两种前置视频过渡样式（单按钮 Floating Style 与双按钮 Double Button Style），通常需配套信息流视频素材（9:16 MP4、5s–10min、≤ 100 MB）。官方《Product Manual of Rewarded Ads Delivery》明确记载激励广告当时暂不支持试玩创意展示（计划后续优化），其他版位（激励/联盟插屏）当前是否开放试玩须向 Kwai AM 确认。"
  testingTools:
    - name: "Kwai for Business Ads Manager — Playable Ads Upload & Interactive Preview"
      url: "https://ads.kwai.com/"
      usage: "登录 Kwai for Business Ads Manager（需广告主账号），进入 Assets -> Playable Ads 点击 Upload 上传 .zip 压缩包（默认使用压缩包文件名作为创意名）；上传后进入 Preview and Test Playable Ads 交互预览窗口（支持 Rotate Screen 旋转与 Refresh 刷新），必须在预览框内模拟用户点击与试玩，触发全部 3 项回调检测（Playable impression callback method success / StartPlay callback method success / CTA download button callback method success；PC 预览环境下由官方 SDK 通过 window.parent.postMessage 向父窗口上报 AD_PLAYABLE_EXPOSUREPAGE / AD_PLAYABLE_STARTPLAY / AD_PLAYABLE_OPENAPPSTORE），任一接口未调用均无法保存。"
delivery:
  artifactFormat: zip
  zipLayout: single-html
  entryFile: "index.html"
  requiredFiles: ["index.html", "config.json", "thumbnail_*.{jpg|jpeg|png}"]
  headMeta: []
  headHostScripts: []
  rootConfigJson:
    name: "Playable"
    version: "0.1.0"
    thumbnailName: "thumbnail_kwai.jpg"
  requiredInputs:
    - role: "thumbnail"
      fileNamePattern: "thumbnail_*.{jpg|jpeg|png}"
      mediaTypes: ["image/jpeg", "image/png"]
      minWidth: 720
      minHeight: 720
      square: true
      maxBytes: 307200
  accessModes:
    - id: "single-root-folder-zip"
      default: true
      experimental: false
      description: "遵循官方《Kwai Playable Ads 试玩广告》打包要求：将 index.html、config.json、thumbnail_*.{jpg|jpeg|png} 与试玩资源放入单一文件夹（如 Content/）后直接压缩该文件夹生成同名 <FolderName>.zip，且生成后严禁重命名 .zip 文件"
    - id: "flat-root-zip"
      default: false
      experimental: true
      description: "将 index.html、config.json 与 thumbnail_* 直接置于 .zip 第一层根目录（无外层包裹目录）；官方公开文档未声明兼容扁平结构，投放前须在 Kwai Ads Manager 实际上传验收或向 AM 确认"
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
  expectedGlobals: ["ks_playable_exposurePage", "ks_playable_startPlay", "ks_playable_openAppStore"]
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
  tutorialHandPolicy: unknown
validatorRules:
  requiredCodePatterns:
    - "https://s1\\.kwai\\.net/kos/s101/nlav11187/playable/kwai-playable-sdk\\.js"
    - "ks_playable_exposurePage"
    - "ks_playable_startPlay"
    - "ks_playable_openAppStore"
  forbiddenCodePatterns:
    - "mraid\\.js"
    - "h5-js\\.kuaishou\\.com"
    - "window\\.location"
    - "location\\.href"
    - "location\\.replace"
    - "location\\.assign"
  notes: "静态预检器应逐项核验：① 归档为 .zip 且压缩后总体积 < 5 MB（≤ 5,242,880 bytes，含缩略图本身）；② 按官方打包要求将 index.html、config.json、thumbnail_* 与其余资源置于单一文件夹内直接压缩为同名 .zip 且不改名（若使用扁平根目录结构须先在 Ads Manager 实测确认）；③ 解析封面图真实二进制格式（JPEG/PNG）与像素尺寸，强制校验严格 1:1 正方形、宽和高均 ≥ 720 px、单文件 ≤ 307,200 bytes（300 KB）、文件名以 thumbnail_ 开头且仅含字母/数字/下划线与扩展名，并与 config.json 中 thumbnailName 逐字符一致，同时 config.json 须包含 name 与 version；④ HTML 在业务 JS 之前静态加载海外 s1.kwai.net 官方 SDK（拦截误用国内快手 h5-js.kuaishou.com），且代码中调用 ks_playable_exposurePage、ks_playable_startPlay 与 ks_playable_openAppStore；⑤ 不含 mraid.js、不含 JS 重定向与外部内容链接。"
reviewRedLines:
  - "压缩后 .zip 总体积超过 5 MB（官方《Kwai Playable Ads 试玩广告》要求 < 5 MB，物料规范要求 ≤ 5 MB，缩略图计入总包大小）"
  - "ZIP 目录结构或文件名不合规：官方要求将全部试玩文件置于单一文件夹内直接压缩且生成的 .zip 不允许重命名；文件命名含非法字符（官方物料规范仅允许字母、数字和下划线，试玩对接文档说明一般文件名可含中划线，封面图仅支持字母、数字、下划线且必须以 thumbnail_ 开头）"
  - "缺少与 index.html 同级的封面缩略图，或封面不满足 PNG/JPG/JPEG、1:1 正方形、≥ 720×720 px、≤ 300 KB，或缺少同级 config.json（必填 name、version 并配置与封面实际文件名一致的 thumbnailName）"
  - "未加载海外 Kwai 官方 SDK（https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js），或遗漏调用 ks_playable_exposurePage()、ks_playable_startPlay()、ks_playable_openAppStore()（Ads Manager 预览框内三项回调检测任一未触发均无法保存）"
  - "试玩全流程未提供可随时显示的下载/安装 CTA 按钮并经由 ks_playable_openAppStore() 跳转应用商店，或自行添加外层落地页包装"
  - "采用 mraid.js 格式、包含 JavaScript 重定向或外部内容链接，或未适配多机型及横竖屏自由旋转"
evidence:
  grade: A
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Kwai for Business — Kwai Playable Ads 试玩广告（官方对接文档）"
      url: "https://docs.qingque.cn/d/home/eZQDuUN8tyPc5aOUpyugvAZJE?identityId=1oE4GTTVnRk"
    - title: "Kwai for Business Manual: Ads Material Specification (Playable Ads Section)"
      url: "https://docs.qingque.cn/d/home/eZQBtk9V_ed5z4D6mPy513NId?identityId=1oEElSWqQi3"
    - title: "Kwai Overseas Playable SDK (Live Production Script nlav11187)"
      url: "https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js"
    - title: "Kwai for Business — Product Manual of Rewarded Ads Delivery"
      url: "https://docs.qingque.cn/d/home/eZQDoU-Kbu_UtmLdlrB0s2uJe?identityId=1oEFnqoS88a"
---

# Kwai（快手海外商业化）渠道投放规范与工程实践（`kwai`）

## 1. 渠道定位与投放版位

`kwai` 面向 **Kwai for Business（快手国际化商业平台，同时覆盖 Kwai 与 SnackVideo 海外市场）**。快手海外商业化官方入口为 [Kwai Ads Manager](https://ads.kwai.com/)、[Kwai Business Center](https://business.kwai.com/)、[Kwai Creative Portal](https://creative.kwai.com/portal) 与 [Kwai Marketing API 文档中心](https://developers.kwai.com/documentation)，其中完整产品手册通过官方轻雀文档库（Advertising Library）对外分发。

在全部 21 个主流出海试玩渠道中，`kwai` 有两项鲜明的一手规范特征：
1. **强制包内 1:1 方形封面缩略图 + `config.json`**：要求与 `index.html` 同级附带 `thumbnail_<name>.<ext>` 方形封面图，并在 `config.json` 中声明 `name`、`version` 与 `thumbnailName`；
2. **后台上传交互式三回调门禁**：上传至 Ads Manager 后，必须在「Preview and Test Playable Ads」弹窗内实际交互并触发曝光、开玩、跳店 3 个 SDK 回调，否则无法保存素材。

### 投放版位与配套素材（基于一手文档核实）

| 投放版位 | 一手文档验证状态 | 展示形式与配套素材说明 |
| --- | --- | --- |
| **信息流试玩广告（In-Feed Playable）** | **已验证（官方主版位）** | 官方《Ads Material Specification》将试玩归类在 `Performance Ads -> Playable Ads ｜ 信息流试玩广告`。官方《Kwai Playable Ads 试玩广告》给出两种前置视频引导样式：① **单按钮样式（Floating Style）**：试玩按钮（3s）→ 下载按钮出现（5s）→ 试玩加载（8s），5s 后自动进入试玩；② **双按钮样式（Double Button Style）**：试玩与下载按钮同时出现（3s）→ 试玩加载（9s）→ 5s 后进入试玩。信息流视频素材规格为 MP4（H.264/HEVC/MPEG-4）、9:16、5s–10min、≤ 100 MB、≥ 500p（推荐 720×1080）、≥ 516 kbps、≥ 20 fps、AAC 有声 ≥ 64 kbps。 |
| **激励广告（Rewarded Ads）** | **公开手册标注不支持（须向 AM 核实最新状态）** | 官方《Product Manual of Rewarded Ads Delivery》Q3/A3 明确写道：*"The current Rewarded Ads do not support the display of playable ads, interactive styles and other ad creatives. Optimization will be made later to support them."* |
| **联盟 / 插屏试玩（Audience Network / Interstitial）** | **未在公开一手试玩文档中记录** | 公开的 Kwai 试玩技术文档与物料规范均未记载联盟插屏/激励尾卡试玩接入说明；如账户开通此类版位，须向 Kwai AM 确认具体素材与 SDK 要求。 |
| **Marketing API 资产能力** | **已验证（仅支持查询）** | 官方 [Kwai for Business Marketing API](https://developers.kwai.com/documentation) 明确注明：「视频素材支持上传和查询；人群、头像、试玩、互动素材只能查询」，因此试玩包须通过 Ads Manager 网页后台上传并通过预览门禁。 |

> **⚠️ 区分海外 Kwai for Business 与中国大陆快手磁力引擎 / 快手小游戏**：
> - **海外 `kwai`（本规范）**：面向海外 Kwai / SnackVideo 商业化（SDK 源码标记 `env: "oversea"`、`source: "kwai-i18n-ad-playable-sdk"`），静态加载海外 CDN `https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js`，调用 `window.ks_playable_exposurePage`、`window.ks_playable_startPlay`、`window.ks_playable_openAppStore`；
> - **国内快手体系**：国内快手广告或快手小游戏试玩分包（`meta.type='playable'`）属于独立生态，请勿在海外试玩包中混入国内域名脚本（如历史 `h5-js.kuaishou.com`）。

---

## 2. 交付包规格与大小口径

### 2.1 交付形态与目录结构（⚠️ 注意官方单目录压缩与禁止改名规则）

- **交付形态**：**`.zip` 压缩归档**。
- **官方《Kwai Playable Ads 试玩广告》明确规定的打包结构**：
  ```text
  Content.zip                 # 直接压缩 Content 文件夹生成，生成后严禁重命名 .zip！
  └── Content/                # 单一外层根目录（文件夹名可自定义，但须与 .zip 同名）
      ├── index.html          # [必需] 一级目录主 HTML 入口
      ├── config.json         # [必需] 声明 name、version 与 thumbnailName
      ├── thumbnail_kwai.jpg  # [必需] 1:1 方形封面图（与 index.html 同级，支持 PNG/JPG/JPEG）
      └── ...                 # [可选] 官方结构树标注 `- xxx`，允许拆分的本地静态资源；也可将脚本与资源内联进 index.html
  ```
  官方中文文档原文要求：
  > 「一级目录中的主 `.html` 文件应命名为 `index.html`，另外**直接将根目录 `Content`（可任意名称）进行压缩（所有的试玩资源处于一个文件夹中，对这个文件夹进行压缩），生成 zip 包，进行使用，生成的 zip 不允许再修改名称，否则后续上传使用会出现异常**。」
- **关于扁平根目录 `.zip`（无外层文件夹）的说明**：
  - 官方英文版表述 *"The main .html file in the first-level directory should be named index.html"* 配合结构示例 `- Content // ✅`，实质是将 `Content/` 作为试玩内容一级目录。若工程工具链默认输出无外层文件夹的扁平 `.zip`（直接把 `index.html`、`config.json`、`thumbnail_*` 放在归档根目录），**公开文档并未声明后台是否兼容扁平结构**，上线前务必在 Kwai Ads Manager 实测上传，或直接按官方要求打成「同名单一目录包裹 + 不改名」的 `.zip`。

### 2.2 包体大小口径

- **官方硬性上限**：
  - 《Ads Material Specification》：`≤ 5MB (After compression)`；
  - 《Kwai Playable Ads 试玩广告》：`< 5MB after compression`（中文原文：`文件压缩后必须小于5MB`）。
  - 按严格边界应控制在 **< 5,242,880 bytes（5 MB，压缩后 `.zip` 总大小，含封面缩略图本身）**；
- **工程推荐目标**：**≤ 5,000,000 bytes**；
- **预算核算提示**：由于封面缩略图最高允许 `300 KB`（且 JPEG/PNG 几乎无法在 ZIP 内二次压缩），游戏主体资源压缩后应尽量控制在 **4.7 MB 以内**，避免加上缩略图后总 `.zip` 超限。

### 2.3 命名字符集与网络限制

- **文件名字符集（两份官方文档略有差异，建议取交集）**：
  - 《Ads Material Specification》规定：`File Name: Only contain letters, numbers, and underscores`（仅限英文字母、数字、下划线）；
  - 《Kwai Playable Ads 试玩广告》规定：一般文件名允许字母、数字、下划线/中划线（`letters, numbers, and underscores/midcores`），但**封面缩略图仅允许字母、数字和下划线**且必须以 `thumbnail_` 开头；
  - **最佳实践**：包内所有目录、文件与 `.zip` 文件名统一仅使用 **ASCII 英文字母、数字、下划线（`_`）与扩展名点号（`.`）**（禁用空格、中文及特殊符号），可同时满足两份官方文档的最严口径。
  - 上传后后台默认以 `.zip` 文件名作为创意名称（`Creative Name: The default is the file name`）。
- **外部链接与格式禁令（两份官方文档一致明确）**：
  - **严禁 JavaScript 重定向**（`Playable creatives cannot contain any JavaScript redirects`）；
  - **严禁包含指向外部内容的链接**（`Do not include links to external content in your ads`）——除官方 `kwai-playable-sdk.js` 脚本外，不发起任何外部资源加载或网络请求；
  - **严禁使用 `mraid.js` 格式**（`Playable creatives should not be in mraid.js format`）。

---

## 3. 方向、视口与附属文件

### 3.1 必填方形封面缩略图（Playable Cover / Thumbnail）

两份官方一手文档（《Ads Material Specification》与《Kwai Playable Ads 试玩广告》）完全一致地规定了以下硬性准入条件：

| 校验维度 | 官方硬性要求 | 常见失败/拒收原因 |
| --- | --- | --- |
| **存放位置与命名** | 独立添加，与 `index.html` 处于同级目录；必须采用 `thumbnail_<图片名>.<扩展名>` 格式（文档示例 `thumbnail_*****.JPG`，仅支持字母、数字、下划线） | 放进子目录、未以 `thumbnail_` 开头、或包含中划线/空格/中文 |
| **图片格式与魔数** | 仅支持 **PNG / JPG / JPEG**，文件内容魔数须与扩展名一致 | 将 `.webp` 改后缀伪装为 `.jpg`，导致平台解码报错 |
| **宽高比与最低分辨率** | 严格 **1:1** 比例，最小 **720 × 720 px** | 上传竖图（如 720×1280）、宽高差 1 px、或低于 720×720 |
| **单文件体积上限** | 最大 **300 KB（307,200 bytes）** | 高分辨率 PNG 轻易超过 300 KB，直接触发超限拦截 |

> **命名工程建议**：官方仅要求前缀为 `thumbnail_` 且仅含 `[A-Za-z0-9_]`（并未限定必须叫 `thumbnail_kwai`）；在自动化打包中可按实际图片格式统一命名为 `thumbnail_kwai.jpg` 或 `thumbnail_kwai.png`，并与 `config.json` 中的 `thumbnailName` 保持逐字符（含大小写）完全一致。

### 3.2 同级 `config.json` 规范

官方《Kwai Playable Ads 试玩广告》规定在试玩一级目录（与 `index.html` 同级）放置 `.json` 格式的 `config.json`，包含必填字段 `name`、`version` 以及封面映射字段 `thumbnailName`：

```json
{
  "name": "Playable",
  "version": "0.1.0",
  "thumbnailName": "thumbnail_*****.JPG"
}
```

- **动态扩展名一致性**：若封面图实际为 PNG（如 `thumbnail_kwai.png`）或小写 JPG（`thumbnail_kwai.jpg`），`thumbnailName` 必须与实际文件名逐字符一致。
- **无官方 `orientation` 字段**：与 TikTok（`playable_orientation`）或 Bigo（`orientation`）不同，Kwai 官方两份试玩文档**均未**在 `config.json` 中定义方向字段，请勿将其他渠道的 `config.json` 字段照搬至 Kwai。

### 3.3 多机型与横竖屏自由旋转适配

两份官方文档均明确要求：
> `Playable creative need to support several types of device model. Must can be adapted to both landscape and portrait mode, and supported for free rotate.`（必须适配多种机型，同时支持横屏与竖屏模式并支持自由旋转。）

Ads Manager 的交互预览框顶部直接提供 **Rotate Screen** 按钮用于人工验证横竖屏切换，创意应监听 `window.resize` 动态重构画布与 UI，不可锁死单一方向或固定像素分辨率。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 远程加载官方 SDK

- **官方验证线上 URL**（`2026-12-09` 实测 `HTTP 200 OK`，`Content-Type: application/javascript`，`Content-Length: 221,250 bytes`，`Last-Modified: Mon, 27 Feb 2023 08:31:01 GMT`，`Access-Control-Allow-Origin: *`）：
  ```html
  <script src="https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js"></script>
  ```
- **放置位置说明**：官方《Kwai Playable Ads 试玩广告》2.1 节正文写的是 *"Place the following code at the bottom of the body and before the developer's own JS."*，但紧随其后的 2.1 代码示例与文末完整 Demo 均将其置于 `<head>` 中。工程上只要保证该 `<script>` 在开发者自身业务 JS **之前**同步加载执行（放 `<head>` 或 `<body>` 底部业务脚本前均可，推荐放 `<head>`），即可确保 `window.ks_playable_*` 全局方法在业务代码初始化前就绪。

### 4.2 官方必接三大全局回调与实测 SDK 行为

审阅官方《Kwai Playable Ads 试玩广告》文档及实测拉取的 `kwai-playable-sdk.js` 源码（内部版本标记 `log_flag_2023_02_27`，`source: "kwai-i18n-ad-playable-sdk"`），确认三个必接全局方法及其底层桥接行为如下：

| 生命周期 / 动作 | 全局方法签名 | 官方文档触发时机 | 实测 SDK 底层行为（Mobile / PC 预览 / Preload） |
| --- | --- | --- | --- |
| **1. 页面曝光（`ready`）** | `window.ks_playable_exposurePage()` | 试玩内容页面呈现曝光时调用 1 次（官方文档注明宿主会自动加载试玩落地页，请勿自行套外层落地页） | 返回 **Promise**。移动端非预加载调用 Yoda 桥 `callPlayableBridge.kwai_ad_exposurePage`；PC 预览页向父窗口 `postMessage({ params: { type: "AD_PLAYABLE_EXPOSUREPAGE" }, source: "kwai-i18n-ad-playable-sdk" }, "*")`；URL 含 `type=preload` 或 `kwai_type=preload` 时走预加载空回调。 |
| **2. 开始试玩（`started`）** | `window.ks_playable_startPlay()` | 用户首次点击试玩内容第一帧开始互动时调用 1 次 | 返回 **Promise**。移动端调用 `callPlayableBridge.kwai_ad_startPlay`；PC 预览页 `postMessage` 上报 `AD_PLAYABLE_STARTPLAY`；预加载模式走空回调。 |
| **3. 商店跳转（`openStore` / CTA）** | `window.ks_playable_openAppStore()` | 用户点击试玩内任意下载/安装 CTA 按钮时调用（**无参数**，目标 Google Play / App Store 链接由广告后台配置） | 返回 **Promise**。移动端调用 `callPlayableBridge.kwai_ad_openAppStore`；PC 预览页 `postMessage` 上报 `AD_PLAYABLE_OPENAPPSTORE`；预加载模式走空回调。 |

### 4.3 实测 SDK 源码中的关键工程细节（未写入公开文档但已在真实脚本核实）

直接解析 `https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js` 源码还揭示了 4 个重要事实：
1. **全局属性不可覆写（`writable: false` + `Object.freeze`）**：SDK 会将 `ks_playable_exposurePage`、`ks_playable_startPlay`、`ks_playable_openAppStore`、`ks_playable_getAdvertiseData`、`ks_playable_getAdData`、`ks_playableSDK` 以及兼容别名 `playableSDK` 全部以 `writable: false` 定义在 `window` 上并冻结。创意代码**切勿**声明同名的全局 `var` / 赋值覆盖 `window.playableSDK` 或 `window.ks_playable_*`，否则在严格模式下会直接抛出 `TypeError`。
2. **三个回调均返回 Promise**：在移动端原生桥调用失败时 Promise 会 `reject`。除同步 `try / catch` 外，建议对返回值执行 `Promise.resolve(...).catch(...)` 兜底，避免产生未处理的 `unhandledrejection`。
3. **内置预加载与调试参数**：当 URL 查询串含 `type=preload` 或 `kwai_type=preload` 时，SDK 自动进入预加载模式（所有上报方法转为 no-op，不触发真实上报）；查询串含 `debug=true` 时，SDK 会向控制台输出详细桥接调试日志。
4. **未公开辅助方法与兼容层**：
   - `window.ks_playable_getAdvertiseData()` / `window.ks_playable_getAdData()` 供 SDK 内部拉取 `creativeId` / `playableId` / `pageId` 上报雷达监控，未在公开文档向广告主开放；
   - `window.playableSDK` 为兼容国内灵鹿（`linglu`）调用风格的内部包装对象（仅把 `sendEvent(711)` 转发给 `ks_playable_exposurePage()`、`sendEvent(723)` 转发给 `ks_playable_startPlay()`、`openAppStore()` 转发给 `ks_playable_openAppStore()`，其他事件类型为空操作；`lifecycleListener` 仅同步触发 `ready()`）。海外投放应**直接调用官方公开文档要求的 `window.ks_playable_*` 三件套**。
   - **宿主生命周期事件缺失**：实测完整 SDK 源码确认其**不提供**音量变化、可见性暂停/恢复或视口变更回调事件；暂停与布局适配应依靠浏览器标准 `document.visibilitychange` 与 `window.resize`。

### 4.4 引擎无关的标准接入范例（原生 HTML + JS）

**官方推荐目录结构（直接压缩 `Content` 文件夹生成 `Content.zip`，生成后不改名）**：
```text
Content.zip
└── Content/
    ├── config.json
    ├── index.html
    └── thumbnail_kwai.jpg      # 1:1, >= 720x720 px, <= 300 KB, JPEG/PNG
```

**`config.json`**：
```json
{
  "name": "Playable",
  "version": "0.1.0",
  "thumbnailName": "thumbnail_kwai.jpg"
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
  <!-- 1. 在业务 JS 之前静态加载海外 Kwai 官方 Playable SDK -->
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
    <!-- 官方 2.2 节要求试玩全流程保持可见且可点击的下载按钮 -->
    <button id="cta-button" type="button">Download</button>
  </div>

  <script>
    (function () {
      var hasReportedExposure = false;
      var hasReportedStartPlay = false;

      function invokeKwaiCallback(fnName) {
        try {
          var fn = window[fnName];
          if (typeof fn === 'function') {
            Promise.resolve(fn()).catch(function () {});
          }
        } catch (err) {
          console.log(err);
        }
      }

      // 2. 首帧展示后上报一次页面曝光
      function reportExposureOnce() {
        if (hasReportedExposure) return;
        hasReportedExposure = true;
        invokeKwaiCallback('ks_playable_exposurePage');
      }

      // 3. 用户首次点击试玩内容时上报一次开始试玩，并在此解锁音频
      function onFirstUserInteraction() {
        if (hasReportedStartPlay) return;
        hasReportedStartPlay = true;
        invokeKwaiCallback('ks_playable_startPlay');
        // 在用户手势内安全解锁 WebAudio
      }

      // 4. 点击下载 CTA 调用官方无参商店跳转方法
      function handleCtaClick() {
        onFirstUserInteraction(); // 若首下直接点击下载，先补报 startPlay 确保预览三项全部通过
        invokeKwaiCallback('ks_playable_openAppStore');
      }

      // 5. 监听标准可见性与横竖屏自由旋转
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          // 不可见时暂停音频与游戏循环
        }
      });

      window.addEventListener('resize', function () {
        var width = window.innerWidth;
        var height = window.innerHeight;
        // 适配横屏与竖屏自由旋转布局
      });

      window.addEventListener('pointerdown', onFirstUserInteraction, { once: true });
      document.getElementById('cta-button').addEventListener('click', handleCtaClick);

      requestAnimationFrame(function () {
        reportExposureOnce();
      });
    })();
  </script>
</body>
</html>
```

---

## 5. 创意内容与交互投放准则

### 已获一手官方文档明确的准则
- **全流程常驻下载按钮（CTA）**：官方《Kwai Playable Ads 试玩广告》2.2 节明确要求，试玩整个过程都需要提供一个跳转 Google Play / App Store 的「Download」按钮，确保玩家在试玩任意阶段都可直接点击下载，且所有跳店动作必须经由 `window.ks_playable_openAppStore()` 执行。
- **禁止自建外层落地页**：官方 2.3 节明确提示平台会自动加载试玩落地页，广告主请勿自行额外添加落地页外壳，并在试玩主画面展示时调用 `window.ks_playable_exposurePage()`。
- **禁止 JS 重定向与外链**：两份官方文档均严禁包含 JavaScript 重定向或指向外部内容的链接。
- **多机型与横竖屏自由旋转**：必须适配多款终端屏幕，同时支持横屏与竖屏自由旋转。

### 通用移动端工程建议（官方试玩公开文档未单独明文规定，具体审核细则待向 AM 确认）
- **首交互前静音**：Kwai 公开试玩文档未单列音频策略条款，但移动浏览器 / WebView 自动播放策略要求在用户首次手势后再解锁 WebAudio 并播放声音；切换后台时通过 `visibilitychange` 静音暂停。
- **关闭按钮与安全区避让**：Kwai 试玩 SDK 不提供自定义关闭按钮 API，关闭与退出由宿主容器管理（参考官方 2024 版物料规范对互动大图卡的说明：宿主右上角保留关闭按钮区域，广告主无需自绘关闭按钮）；**试玩全屏容器精确安全区像素坐标未在公开试玩文档中给出**，建议将关键交互与 CTA 留足四角边距并向 AM 确认现行模板安全区。
- **新兴市场中低端机性能**：Kwai / SnackVideo 主力市场（拉美、东南亚等）中低端 Android 机型占比较高，控制贴图解码内存与首屏体积可加快加载并降低首帧流失（SDK 内部雷达亦以 `15s` 作为 `sdkLoadTime` / `fmp` 超时告警阈值）。

---

## 6. 数据上报与事件埋点

- **官方标准三段式漏斗埋点**：
  1. `window.ks_playable_exposurePage()`：试玩主页面曝光；
  2. `window.ks_playable_startPlay()`：用户首次点击互动开始试玩；
  3. `window.ks_playable_openAppStore()`：用户点击 CTA 跳转应用商店。
- **SDK 内部遥测切勿私自调用**：
  - 实测 `kwai-playable-sdk.js` 源码可见其在移动端非预加载场景会自动通过 `Weblog` / 雷达向 `https://web-trace.ksapisrv.com/ktrace/collect`（`env: "oversea"`）上报 `entry_page`、`sdkLoadTime`、`pageLoadedTime`、`fmpTime` 及各接口调用状态，并在 Android（`appver > 7.0.20`）内部调用 `callPlayableBridge.kwai_ad_reportTime`。`ks_playable_reportTime` 未挂载到 `window`，也不存在面向广告主的自定义关卡/进度上报 API，业务代码只需如实调用上述三个公开方法。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 官方上传验收流程（Kwai Ads Manager）

根据官方《Kwai Playable Ads 试玩广告》图文指引，在 [Kwai Ads Manager](https://ads.kwai.com/) 的 `Assets -> Playable Ads` 提交流程如下：
1. 点击 `Upload` 选择合规 `.zip` 压缩包（默认以文件名作为 Creative Name）；
2. 进入 `Preview and Test Playable Ads` 交互预览弹窗，使用顶部的 **Rotate Screen** 与 **Refresh** 检查横竖屏自由旋转与重加载表现；
3. 在预览画布内真实点击试玩与下载按钮，确认弹窗下方 3 个回调状态指示项全部变绿：
   - `CTA download button callback method success`
   - `Playable impression callback method success`
   - `StartPlay callback method success`
4. **若任一接口未触发，保存/上传按钮将无法完成保存**（`若接口没有调用，则无法保存 / If the interface is not called, it cannot be saved`）。

### 7.2 经典工程踩坑总结

1. **压缩后重命名 `.zip` 或外层目录名不匹配**：
   - 官方中文文档特别警告：直接压缩单一文件夹（如 `Content/`）生成 `Content.zip` 后**不允许再修改 `.zip` 文件名**，否则上传/使用异常。如果打包流水线需要重命名最终产物，应先将待压缩目录改为目标名称（且仅含合规字符），再压缩该目录，而不是先压 `dist.zip` 再重命名为 `game_v1.zip`。
2. **缩略图格式与 `config.json` 后缀错配**：
   - 若将 PNG 封面写死为 `"thumbnailName": "thumbnail_kwai.jpg"`，或把 WebP 改后缀为 `.jpg`，平台解码封面会直接报错。正确做法是先校验真实图片魔数（JPEG / PNG）与像素尺寸（1:1、≥ 720×720、≤ 300 KB），按真实格式落盘 `thumbnail_<name>.jpg` 或 `.png` 并同步写入 `config.json`。
3. **总包 5 MB 漏算缩略图体积**：
   - 封面图最高占 `300 KB` 且无法进一步被 ZIP 压缩，须将其原始字节纳入 `< 5 MB` 压缩包总预算。
4. **未处理 Promise 拒绝或覆写 `window.playableSDK`**：
   - `ks_playable_*` 三个方法在真实 SDK 中返回 Promise，且 `window.ks_playable_*`、`window.ks_playableSDK`、`window.playableSDK` 均被定义为 `writable: false`；创意代码应处理返回 Promise 的 rejection 且禁止覆盖这些全局属性。
5. **本地离线环境或防火墙拦截导致 SDK 缺失**：
   - 由于 `kwai-playable-sdk.js` 从 `https://s1.kwai.net/...` 远程加载，本地预览沙盒与测试网络需放行 `s1.kwai.net`；如需观察 SDK 详细桥接日志，可在本地预览 URL 附加 `?debug=true`。

### 7.3 提审前自检 Checklist（Pre-flight Checklist）

- [ ] 最终 `.zip` 压缩后总体积（含缩略图）**< 5,242,880 bytes（< 5 MB）**；
- [ ] 按官方结构将 `index.html`、`config.json`、`thumbnail_*` 及静态资源置于单一目录后直接压缩，且生成后未重命名 `.zip`（若用扁平结构已先在 Ads Manager 实测验证）；
- [ ] 封面缩略图与 `index.html` 同级，真实格式为 PNG/JPG/JPEG，严格 **1:1**、**≥ 720 × 720 px**、**≤ 300 KB（307,200 bytes）**，命名以 `thumbnail_` 开头且仅含字母/数字/下划线，与 `config.json` 的 `thumbnailName` 完全一致，且 `config.json` 包含 `name` 与 `version`；
- [ ] 包内所有文件名仅含 ASCII 字母、数字、下划线与点号（无空格、中文及特殊字符）；
- [ ] 在业务 JS 之前加载 `https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js`；
- [ ] 正确调用 `ks_playable_exposurePage()`、`ks_playable_startPlay()` 与 `ks_playable_openAppStore()`，全流程存在可点击下载按钮，且在 Ads Manager 预览窗三项回调检测全部变绿；
- [ ] 支持横竖屏自由旋转与多机型适配，无 `mraid.js`，无 JS 重定向，无外部内容链接。

---

## 8. 待确认边界与官方参考资料

### 待向 Kwai AM / 现行 Ads Manager 后台进一步确认的边界

- **文档时效说明**：Kwai Creative Portal 现行官方 Advertising Library 仍直接链接 2022-07-25 版英文《Ads Material Specification》及其内链的 2021-11-04 版《Kwai Playable Ads 试玩广告》，线上 SDK（`nlav11187`）实测最后修改于 `2023-02-27`；但 2024-11-09 更新的中文版《快手海外商业手册：广告物料规范》已不再列出试玩广告小节。大推前建议向对接 AM 确认：
  1. **ZIP 根目录结构兼容性**：当前 Ads Manager 是否仍严格要求「单一外层文件夹压缩且禁止重命名 `.zip`」，还是已同时兼容无外层目录的扁平 `.zip`；
  2. **SDK 版本路径**：现行投放是否仍统一使用 `https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js`，或是否有新版 CDN 路径；
  3. **非信息流版位支持**：激励广告（Rewarded Ads，公开手册曾标注暂不支持试玩）及联盟插屏版位当前是否已开放试玩投放；
  4. **创意细则与安全区**：试玩全屏容器的精确四角安全区像素、音量/自动静音审查口径、引导手势（Tutorial Hand）及自动跳转倒计时等未写入公开文档的审核细则。

### 官方参考资料（均已于 2026-12-09 直接抓取核验）

- [Kwai for Business — Kwai Playable Ads 试玩广告（官方对接文档）](https://docs.qingque.cn/d/home/eZQDuUN8tyPc5aOUpyugvAZJE?identityId=1oE4GTTVnRk)
- [Kwai for Business Manual: Ads Material Specification (Playable Ads Section)](https://docs.qingque.cn/d/home/eZQBtk9V_ed5z4D6mPy513NId?identityId=1oEElSWqQi3)
- [Kwai Overseas Playable SDK (`nlav11187`, Live Script)](https://s1.kwai.net/kos/s101/nlav11187/playable/kwai-playable-sdk.js)
- [Kwai for Business — Product Manual of Rewarded Ads Delivery](https://docs.qingque.cn/d/home/eZQDoU-Kbu_UtmLdlrB0s2uJe?identityId=1oEFnqoS88a)
