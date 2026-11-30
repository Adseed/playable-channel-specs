---
channelId: tiktok
displayName: "TikTok"
vendor: "ByteDance (TikTok For Business / TikTok Ad Network - Pangle)"
status: active
protocolFamily: tiktok-playable
campaignContext:
  placementTypes: ["in-feed-playable", "rewarded-video-iec", "interstitial-playable", "standalone-playable"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "在 TikTok 主站信息流（In-Feed）及 Smart+ App Promotion 广告系列中，试玩 ZIP 通常必须与至少 1 条导视视频（推荐 9:16 竖版视频）及广告文案组合投放，以互动插件卡片或视频播放中/后唤起形式展示；而在 TikTok Ad Network（原海外 Pangle）开发者联盟流量中，既支持激励视频播放完毕后作为互动尾卡（IEC）展示，也支持全屏插屏与独立试玩广告展示。ZIP 包内无需内置封面缩略图。"
  testingTools:
    - name: "TikTok Ads Manager — Playable Asset QR Code Preview"
      url: "https://ads.tiktok.com/"
      usage: "进入 TikTok Ads Manager -> Tools -> Creative Library -> Playable 上传 .zip 包，通过平台自动静态结构与体积校验后点击 Preview 生成预览二维码；使用安装海外版 TikTok App（需登录）的 iOS/Android 真机扫码，在真实客户端 WebView 与 Native Bridge 中实测首屏加载、右侧/底部信息流浮层遮挡及 window.openAppStore() 唤起应用商店卡片。"
    - name: "TikTok Safe Zone Overlay Template (In-Feed 9:16)"
      url: "https://ads.tiktok.com/help/article/playable-ads?lang=en"
      usage: "TikTok 静态校验器不会自动检测 UI 遮挡，投放 TikTok 主站竖屏信息流前需叠加官方 1080×1920 安全区参考层，核验右侧互动栏与底部文案/下载卡是否遮挡核心玩法控件。"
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
  expectedGlobals: ["openAppStore"]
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
    - "https://sf16-muse-va.ibytedtos.com/obj/union-fe-nc-i18n/playable/sdk/playable-sdk.js"
    - "openAppStore"
  forbiddenCodePatterns:
    - "mraid.js"
    - "window.location"
    - "location.href"
    - "location.replace"
    - "play_direction"
  notes: "静态预检器必须核验：① 归档为扁平根目录 .zip，第一层直接存在 index.html 与 config.json（严禁外层多套文件夹或残留 __MACOSX/、.DS_Store）；② 压缩后 .zip 总字节 < 5,242,880 bytes（5 MB）；③ config.json 为合法 JSON 且 playable_orientation 取值属于 {0, 1, 2}（拦截误用国内穿山甲字段 play_direction 的包）；④ HTML 中静态加载全小写官方 playable-sdk.js CDN 地址，且业务脚本明文包含 openAppStore 调用（禁止重度字符串数组混淆）；⑤ 零 mraid.js 引用、零外部运行时 HTTP/HTTPS 请求、零 JS location 重定向。"
reviewRedLines:
  - "ZIP 包根目录缺少 index.html 或 config.json（例如在 macOS Finder 直接压缩外层文件夹导致路径变成 folder/index.html）"
  - "压缩后 .zip 文件体积达到或超过 5 MB（5,242,880 bytes）"
  - "未静态引入全小写官方 playable-sdk.js，或将历史文档中大小写混写的失效 CDN 路径写入代码，或 CTA 未调用 window.openAppStore()"
  - "包内包含或引用 mraid.js、在运行时发起除官方 SDK 外的任何 HTTP/HTTPS/WebSocket 请求，或使用 window.location 强跳"
  - "混淆海外 TikTok / Pangle（本渠道）与中国大陆巨量引擎 / 国内穿山甲（国内使用不同 CDN 域名及 play_direction 配置字段，不可混投）"
  - "在首次用户交互前自动播放音频，或自绘伪造关闭按钮（X），或在 TikTok 主站信息流版位将关键操作区放在右侧/底部宿主浮层遮挡死区内"
evidence:
  grade: A
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "TikTok Ads Help — About Playable Ads"
      url: "https://ads.tiktok.com/help/article/playable-ads?lang=en"
    - title: "TikTok Ads Help — About TikTok Ad Network (Pangle) Playable Ads"
      url: "https://ads.tiktok.com/help/article/about-tiktok-pangle-playable-ads"
    - title: "TikTok Ads Help — How to Create TikTok Pangle Playable Ads"
      url: "https://ads.tiktok.com/help/article/how-to-create-tiktok-pangle-playable-ads"
    - title: "TikTok Ads Help — Specifications for TikTok Pangle Ad Assets"
      url: "https://ads.tiktok.com/help/article/specifications-for-pangle-ad-assets?lang=en"
    - title: "TikTok Ads Help — View Performance Data for Playable Ads"
      url: "https://ads.tiktok.com/help/article/how-to-view-performance-data-for-playable-ads"
---

# TikTok（含海外 Pangle / TikTok Ad Network）渠道投放规范与工程实践（`tiktok`）

## 1. 渠道定位与投放版位

`tiktok` 面向海外字节跳动商业化生态，一套交付包同时通投两大流量池（共用同一套 `.zip` 结构、`config.json` 与 `playable-sdk.js` 协议）：

1. **TikTok 主站信息流（TikTok In-Feed）**：在海外 TikTok 短视频信息流中投放，主要服务 **App Promotion（应用推广）** 及升级版 **Smart+ App Campaigns** 推广目标。
2. **TikTok Ad Network（原海外 Pangle 穿山甲全球开发者联盟）**：覆盖日韩、东南亚、欧美、拉美、中东等海量第三方移动游戏与工具 App 内的激励视频与插屏广告库存。

### 版位形态与后台配套素材（Companion Assets）对照

| 投放流量池 | 核心广告版位 | 后台配套视频 / 图片要求 | 宿主 UI 与展示特征 |
| --- | --- | --- | --- |
| **TikTok 主站** | 信息流试玩（In-Feed Playable / Interactive Add-on） | **通常必配导视视频**：在广告组中需同步上传至少 1 条（Smart+ 建议多条）推荐 `9:16`（≥720×1280）的前置视频与广告文案，系统优选组合展示或点击卡片/滑入试玩 | 竖屏全屏容器，但**右侧有头像/点赞/评论/分享互动列，底部有账号名、文案与原生下载条浮层长期遮挡** |
| **TikTok Ad Network（Pangle）** | 激励视频尾卡（Rewarded Video IEC）、全屏插屏（Interstitial）、独立试玩（Standalone Playable） | **视子版位而定**：`Video + Playable` 组合需要配套视频（横版 16:9 或竖版 9:16）；纯 `Playable` 单元可直接单投试玩包，无需 ZIP 内置封面缩略图 | 第三方 App 全屏 WebView 承载，顶部两侧有宿主原生倒计时、静音开关与关闭按钮，横屏与竖屏流量均占高比重 |

> **⚠️ 严禁混淆海外 TikTok/Pangle 与中国大陆巨量引擎/国内穿山甲**：
> - **海外 `tiktok`（本规范）**：面向海外 TikTok Ads Manager，SDK 托管于海外字节 CDN `sf16-muse-va.ibytedtos.com`，根目录 `config.json` 方向字段名为 **`playable_orientation`**；
> - **中国大陆巨量引擎 / 国内穿山甲**：面向国内抖音与国内穿山甲联盟，使用独立国内域名 SDK 及 `play_direction` 等不同配置字段（抖音小游戏更属于独立源码转换管线），**两套包绝对不能混用**。

---

## 2. 交付包规格与大小口径

- **交付形态**：**`.zip` 压缩归档**。
- **根目录硬性结构（严禁外层嵌套文件夹）**：解压后的第一层根目录下必须**直接存在** `index.html` 与 `config.json`。支持单 HTML 全内联（推荐）或带本地子目录的相对路径多文件结构：
  ```text
  tiktok-playable.zip
  ├── index.html          # [必需] 唯一主入口 HTML（必须在第一层根目录）
  ├── config.json         # [必需] 屏幕方向与可选多语言元数据声明
  └── assets/             # [可选] 若采用多文件拆分，仅限本地相对路径静态资源
  ```
- **大小计算口径**：
  - 官方硬性上限：**压缩后的 `.zip` 文件大小 < 5 MB（5,242,880 bytes）**；
  - 工程推荐目标：**≤ 5,000,000 bytes（约 4.76 MiB）**，预留安全余量；
  - 体积收益说明：由于按压缩后 `.zip` 字节计费考核，Adseed 采用 `single-html` ZIP 布局将所有纹理、音视频与运行时脚本内联进 `index.html`，再经 ZIP Deflate（Level 6+）压缩后，Base64 带来的约 33% 文本膨胀会被重新压回接近原始二进制体积，同时彻底消除了多文件相对路径大小写拼错风险。
- **网络与外部依赖禁令**：
  - **唯一白名单外链**：仅允许静态 `<script>` 引入官方 `playable-sdk.js`；
  - **禁止运行时外部请求**：严禁发起任何运行时 `fetch`、`XMLHttpRequest`、`WebSocket`、外部图片/音视频/字体 CDN 请求或动态拼接远程依赖；
  - **禁止 `mraid.js` 与 JS 重定向**：严禁在包内打包或声明 `<script src="mraid.js">`，严禁使用 `window.location.href` / `location.replace` 执行网页重定向。

---

## 3. 方向、视口与附属文件

### 3.1 根目录 `config.json` 规范

`config.json` 必须使用合法 UTF-8 JSON 格式（无注释、无尾随逗号），核心字段如下：

```json
{
  "playable_orientation": 0
}
```

| 字段名 | 是否必填 | 类型与合法值 | 含义与投放建议 |
| --- | --- | --- | --- |
| `playable_orientation` | **必填** | `0` \| `1` \| `2`（整数） | `0` = 横竖屏自适应（Portrait & Landscape 均通投）；`1` = 仅竖屏（Portrait）；`2` = 仅横屏（Landscape）。**强烈推荐设为 `0`** 并实现响应式布局，以同时吃满 TikTok 主站竖屏流与 Pangle 横竖屏游戏版位 |
| `playable_languages` | 可选 | `string[]`（如 `["en", "ja", "ko"]`） | 部分 Pangle 多语言投放模板用于标记包内支持的语言列表；常规通用导出仅写 `{"playable_orientation": 0}` 即可通过全部版位校验 |

### 3.2 视口与旋转适配要求

- 宿主容器不注入 MRAID 尺寸查询接口，创意必须直接通过标准 Web 视口（`window.innerWidth` / `window.innerHeight`、`visualViewport` 及 `window.addEventListener('resize', ...)`）实时计算画布尺寸与横竖屏布局切换。
- `<head>` 中建议标准配置 `<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">`，防止移动端双击缩放与刘海屏裁切。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 官方 SDK 加载地址（大小写敏感核验）

必须在 `index.html` 的 `<head>`（或 `<body>` 内所有业务脚本之前）**静态声明**官方全小写 SDK 地址：

```html
<script src="https://sf16-muse-va.ibytedtos.com/obj/union-fe-nc-i18n/playable/sdk/playable-sdk.js"></script>
```

> **⚠️ 历史文档大小写踩坑警示**：早期部分区域帮助文档页面在正文中曾把路径展示为含大写字母的变体，但字节海外 CDN 真实有效且长期维护的线上产物为上述**全小写路径**。请逐字符对齐，切勿手敲改写大小写。

### 4.2 生命周期与商店跳转（CTA）映射

- **初始化与可见性**：
  - TikTok `playable-sdk.js` 加载后自动完成与客户端 JSBridge 的握手，无需像 MRAID 那样阻塞等待 `ready` 事件即可启动首帧渲染；
  - 宿主切后台、锁屏或弹出商店半屏页时，创意应监听标准 `document.addEventListener('visibilitychange', ...)`（配合 `window` 的 `blur`/`focus` 或 `pagehide`），在 `document.hidden === true` 时立即暂停音频与游戏计时，恢复可见时继续。
- **商店跳转（唯一合法出口）**：
  - SDK 会在全局挂载 `window.openAppStore`（内部等价桥接至 `window.playableSDK.openAppStore`）；
  - 当玩家点击下载按钮（CTA）时，在用户点击事件中无参调用 **`window.openAppStore()`**；
  - 跳转的真实 App Store / Google Play 链接完全由投手在 TikTok Ads Manager 广告组层级配置的推广应用（App ID / Store URL）决定，包内无需向该函数传参。

### 4.3 引擎无关的最小标准接入范例（原生 HTML + JS）

以下为可直接作为独立预检基准或轻量原生模板参考的最小完整接入代码：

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
  <!-- 1. 必须在业务代码执行前静态引入海外 TikTok 官方 Playable SDK（注意全小写 URL） -->
  <script src="https://sf16-muse-va.ibytedtos.com/obj/union-fe-nc-i18n/playable/sdk/playable-sdk.js"></script>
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
    /* 避开 TikTok 主站右侧（约 180~300px）与底部（约 660px @1920h）浮层遮挡区 */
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

  <script>
    (function () {
      var audioUnlocked = false;
      var isPaused = document.hidden;

      // 2. 首交互前严禁发声：在首次真实指针交互后解锁音频上下文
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

      // 5. CTA 点击触发官方商店跳转接口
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

### 4.4 Adseed 运行时桥接实践与普通浏览器边界

- 在 Adseed 生产导出管线中，`tiktok` 渠道绑定 `tiktok` Adapter（`sdkDependencyMode: 'remote-loaded'`），在 HTML 头部静态注入官方 `playable-sdk.js` 并在根目录生成 `{"playable_orientation": 0}`。
- 当 `window.openAppStore` 为函数时直接调用并返回 `{ status: 'accepted' }`；仅当离线环境脚本完全未加载（`typeof window.openAppStore !== 'function'`）时回退至包内 `storeDestination`。
- **已知工程边界（普通浏览器打开不跳店）**：因为 `playable-sdk.js` 是公网可访问的 CDN 脚本，当客户在电脑 Chrome 或手机 Safari 直接双击打开 `index.html` 时，`window.openAppStore` **依然存在且为函数**，调用后 SDK 尝试向不存在的 TikTok Native Bridge 发消息而静默无动作。切勿为了“网页也能跳”而在调用 `window.openAppStore()` 后盲目追加 `window.open(fallbackUrl)`，否则在真机 TikTok WebView 内会造成原生商店卡与外跳浏览器双弹违规！

---

## 5. 创意内容与交互投放准则

- **TikTok 主站 9:16 信息流安全区（极关键）**：
  - 在 `1080 × 1920 px` 参考画布下，TikTok 主站信息流存在大面积原生 UI 覆盖：
    - **顶部约 `240 px`**：状态栏、搜索图标与频道切换栏；
    - **底部约 `660 px`**（文案展开时更高）：广告主昵称、多行广告描述文案、音乐条与原生底部下载按钮卡片；
    - **右侧偏下宽约 `180 ~ 300 px`（距顶约 `840 px` 起向下）**：头像、点赞、评论、收藏、分享垂直图标列；
    - **左右边缘各约 `120 px`**：窄屏/全面屏设备裁切保护边。
  - 核心交互棋盘、计分板与试玩内自定义 CTA 按钮务必收敛在中央偏左上的安全可视区内，切忌把关键拖拽物或唯一 CTA 按钮贴底或贴右下角放置。
- **Pangle 联盟全屏安全区**：Pangle 激励视频与插屏顶部左右角会渲染原生倒计时胶囊、静音开关与关闭按钮，四角应预留 `64 ~ 88 px`（CSS 像素）内边距。
- **音频合规**：首次真实用户触摸前必须严格静音；切后台或不可见时立即停播一切声音。
- **交互与跳转红线**：
  - **严禁无交互自动跳店**：不得在加载完成、倒计时归零或未经玩家主动点击的情况下自动调用 `openAppStore()`；
  - **严禁自绘关闭按钮**：不得在画面内绘制虚假的 `X`、`Close`、`Skip` 按钮诱导点击；
  - **新手引导手势允许使用**：清晰的手指点击/滑动引导有助于缩短首交互耗时（TikTok 对正常引导手势友好，不同于 Google Ads 的敏感限制）。

---

## 6. 数据上报与事件埋点

- **平台自动采集漏斗（无需手写埋点）**：
  - 只要正确静态引入 `playable-sdk.js` 并接入 `window.openAppStore()`，SDK 会自动向宿主上报页面加载完成、有效展示、首次触摸交互与 CTA 点击转化。广告主可直接在 TikTok Ads Manager 试玩广告报表中查看展现、点击、CTR、互动率与转化指标。
- **关于 SDK 源码内的 `window.playableSDK.sendEvent(name, params)`（证据等级 B，暂不作为公开承诺接入）**：
  - 审阅第一方 `playable-sdk.js` 源码可见其内部导出了带白名单校验的 `sendEvent` 方法（白名单内含 `startPlayPlayable`、`finishPlayPlayable`、`playableEnd`、`clickArea`、`clickResurrection`、`enterSection` 等，传入未知事件名会打印不存在提示）。
  - 但截至核验日，TikTok 公开帮助中心仅将 `openAppStore()` 作为第三方试玩开发者的正式合同，未公开披露上述内部事件的去重口径、参数规范及对应广告主后台报表列。因此工程上**不应向其发送任意自定义关卡事件字符串**，亦不依赖未公开内部事件做核心业务逻辑。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 经典工程踩坑总结

1. **macOS Finder 右键压缩导致的“嵌套文件夹 + `__MACOSX`”秒拒**：
   - 设计师或外包常把包含 `index.html` 和 `config.json` 的文件夹右键“压缩”，生成 `playable/index.html` 与隐藏目录 `__MACOSX/`。TikTok 后台解压第一层找不到 `index.html` 会立即报错拒收。打包工具必须直接从文件流构建根目录扁平 ZIP（或执行 `cd dist && zip -r ../tiktok.zip index.html config.json -x "*.DS_Store" "__MACOSX/*"`）。
2. **代码混淆破坏静态扫描**：
   - Playcools 与 TikTok 素材校验器会扫描脚本中的 SDK 引用与 `openAppStore` 字面量。若开启激进的字符串十六进制/数组旋转混淆把 `openAppStore` 拆碎，会导致静态预检误报“未接入转化按钮”。仅允许常规语法 Minify，保留渠道 API 标识符明文。
3. **误用国内穿山甲模板配置**：
   - 将国内巨量引擎模板的 `{"play_direction": 0}` 直接投海外 TikTok 会导致方向配置不生效或预检报错，海外必须使用 `{"playable_orientation": 0}`。

### 7.2 提审前自检 Checklist（Pre-flight Checklist）

- [ ] `.zip` 压缩后文件体积严格 **< 5,242,880 bytes（5 MB）**；
- [ ] 解压 `.zip` 第一层根目录直接包含 `index.html` 与 `config.json`，无外层父目录、无 `.DS_Store` / `__MACOSX`；
- [ ] `config.json` 合法且包含 `"playable_orientation": 0`（或按实际锁定的 `1` / `2`）；
- [ ] `index.html` 静态包含全小写 `https://sf16-muse-va.ibytedtos.com/obj/union-fe-nc-i18n/playable/sdk/playable-sdk.js`；
- [ ] 包内无 `mraid.js` 引用，无任何运行时外部 HTTP/HTTPS/字体/媒体请求，无 `window.location` 跳转；
- [ ] 所有下载按钮均在用户点击时调用 `window.openAppStore()`，无自动强跳，无自绘关闭按钮；
- [ ] 首次触摸前完全静音，切入后台时音频立即暂停；
- [ ] 已上传 TikTok Ads Manager 生成预览二维码，并用真机 TikTok App 扫码实测竖屏信息流浮层未遮挡核心操作与按钮，且点击 CTA 可正常拉起应用商店页。

---

## 8. 待确认边界与官方参考资料

- **待与 AM / 投放后台进一步确认的边界**：
  - `window.playableSDK.sendEvent` 白名单事件是否针对头部白名单广告主开放了专属自定义报表列，以及在 TikTok 主站与 TikTok Ad Network 之间的统计一致性；
  - 若客户需要“同一份 TikTok 试玩 HTML 既能上传后台投放，又能在纯外部网页打开时点开真实商店链接”，可靠的 TikTok/Pangle WebView Native Bridge 运行时探测标准尚待官方明确合同。
- **官方参考资料**：
  - [TikTok Ads Help — About Playable Ads](https://ads.tiktok.com/help/article/playable-ads?lang=en)
  - [TikTok Ads Help — About TikTok Ad Network (Pangle) Playable Ads](https://ads.tiktok.com/help/article/about-tiktok-pangle-playable-ads)
  - [TikTok Ads Help — How to Create TikTok Pangle Playable Ads](https://ads.tiktok.com/help/article/how-to-create-tiktok-pangle-playable-ads)
  - [TikTok Ads Help — Specifications for TikTok Pangle Ad Assets](https://ads.tiktok.com/help/article/specifications-for-pangle-ad-assets?lang=en)
  - [TikTok Ads Help — View Performance Data for Playable Ads](https://ads.tiktok.com/help/article/how-to-view-performance-data-for-playable-ads)
  - [TikTok Playable SDK (Verified Overseas Production Script)](https://sf16-muse-va.ibytedtos.com/obj/union-fe-nc-i18n/playable/sdk/playable-sdk.js)
