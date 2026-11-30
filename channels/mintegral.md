---
channelId: mintegral
displayName: "Mintegral"
vendor: "Mintegral (Mobvista / Mindworks)"
status: active
protocolFamily: mintegral
campaignContext:
  placementTypes:
    - rewarded-video-iec
    - interstitial-playable
    - standalone-playable
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "在 Mintegral AppGrowth 投放后台（User Acquisition -> Manage Creative -> Creative Sets）中，创意按 Creative Set 组合投放：全活动必填应用图标（512x512 px，JPG/PNG，<= 5 MB）；激励视频 + Playable IEC 模式需配套上传视频（推荐同时传 9:16 1080x1920 与 16:9 1920x1080 MP4，<= 200 MB）及静态主图/Endcard（1200x627 px，<= 5 MB）；亦支持独立交互式版位。单 HTML 交付包自身无需内附缩略图或 config.json；目标商店链接在后台 Offer / Campaign 层统一配置。"
  testingTools:
    - name: "Mindworks Playable Review & Testing Tool"
      url: "https://www.mindworks-creative.com/review/doc"
      usage: "Mintegral 旗下创意实验室 Mindworks（Playturbo）提供的官方在线审核预览台（也可从 Mintegral 投放后台内置 playable-test 入口进入）。拖入单文件 .html 或合规 .zip，在桌面/移动端模拟器中完整跑通首屏加载、游玩通关/失败、重玩（如有）与点击下载，确保包体积及 gameReady、gameStart、gameEnd、gameRetry、install、gameClose 全部检测项亮绿灯。"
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
  officialMaxBytes: 5242880
  recommendedTargetBytes: 5000000
  sizeAccountingBasis: single-html-bytes
  maxFileCount: 1
  maxInlineScriptBytes: null
  allowedZipExtensions: null
  externalNetworkAllowed: false
  allowedExternalUrls: []
runtimeContract:
  adseedAdapterId: mintegral
  sdkDependencyMode: host-provided
  remoteSdkUrl: null
  expectedGlobals:
    - "gameReady"
    - "gameEnd"
    - "gameRetry"
    - "install"
  ctaMethod: "window.install()"
  storeUrlSource: platform-backend
  lifecycleSignals:
    ready: "window.gameReady()"
    started: null
    complete: "window.gameEnd()"
    retry: "window.gameRetry()"
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "window.gameStart() / window.gameClose()"
    audioVolume: null
    viewport: "window resize + host container bounds"
creativeGuidelines:
  orientations:
    - portrait
    - landscape
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: discouraged
  customCloseButtonAllowed: false
  tutorialHandPolicy: allowed
validatorRules:
  requiredCodePatterns:
    - "\\bgameReady\\b"
    - "\\bgameStart\\b"
    - "\\bgameEnd\\b"
    - "\\bgameClose\\b"
    - "window\\.install\\s*\\("
  forbiddenCodePatterns:
    - "<script[^>]+src\\s*=\\s*[\"'][^\"']*mraid\\.js[\"']"
    - "<script[^>]+src\\s*=\\s*[\"']https?://"
    - "<link[^>]+href\\s*=\\s*[\"']https?://"
    - "[^a-zA-Z0-9_.]mraid\\.open\\s*\\("
    - "window\\.location\\s*="
  notes: "静态预检器应核验：① 单 HTML 字节数 <= 5,242,880 bytes（若预检工具同时兼容外部团队提交的 Mintegral ZIP 包，还必须校验：ZIP <= 5 MB、包名与目录/文件名仅含字母/数字/下划线 `[A-Za-z0-9_]`，且 `<name>.zip`、外层目录 `<name>/` 与主文件 `<name>.html` 三者严格同名）；② 源码同时具备主动通知调用（gameReady、gameEnd、window.install，含重玩功能时需有 gameRetry）和挂载到 window 的反向回调（window.gameStart、window.gameClose）；③ 禁止混入 mraid.js 或硬编码 location 强跳。"
reviewRedLines:
  - "未在 window 上注册全局函数 window.gameStart 与 window.gameClose，或收到 gameClose() 后未立即关停全部背景音乐与音效（必拒）"
  - "初始资源就绪后未调用 window.gameReady() 通知容器移除原生加载遮罩"
  - "单局试玩结束（无论胜利还是失败）未调用 window.gameEnd()，或误以为 gameEnd() 会自动触发跳店"
  - "画面提供“重玩 / Play Again”按钮但点击重玩时未调用 window.gameRetry()"
  - "CTA 下载按钮未调用 window.install()（或写成 window.location / mraid.open 硬编码跳店）"
  - "仅绑定移动端 touch 事件而未兼容桌面端 mouse / pointer 事件，导致在 Mindworks PC 审核模拟器中无法点击操作"
  - "包体超过 5 MB（5,242,880 bytes）、存在跨域/外部 HTTP 请求，或采用 ZIP 提交时违反“包名/文件夹名/HTML 名三者严格同名且仅限字母数字下划线”规则"
evidence:
  grade: A
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Mintegral Advertiser Docs — Playable Guide"
      url: "https://adv-new.mintegral.com/doc/en/creatives/playable.html"
    - title: "Mindworks Creative — Playable Review & Testing Tool"
      url: "https://www.mindworks-creative.com/review/doc"
---

# Mintegral 渠道投放规范与工程实践（`mintegral`）

## 1. 渠道定位与投放版位

### 1.1 渠道生态定位
- **官方公开事实**：Mintegral（汇量科技 Mobvista 旗下全球程序化买量与变现平台，官方互动创意规范与检测台由旗下创意实验室 **Mindworks / Playturbo** 维护）是全球移动游戏及应用出海买量的第一梯队核心 SDK 渠道。**Mintegral 完全不使用 MRAID 协议**，而是定义了一套双向全局函数协议（`gameReady` / `gameStart` / `gameEnd` / `gameRetry` / `gameClose` / `install`），并将**完整游戏生命周期回调绿灯通过**作为创意过审的硬性门槛。
- **生产适配定位（Adseed / Playcools 实践）**：在生产交付矩阵中，`mintegral` 统一采用免受命名规则折腾的 **`standalone-html` 单文件内联形态**与专属 `mintegral` 运行时 Adapter。

### 1.2 投放版位与后台 Creative Sets 配套素材
在 Mintegral AppGrowth 投放后台（`User Acquisition -> Manage Creative -> Creative -> Upload Creative Set`）中，Playable 素材按 **Creative Set（创意组）** 进行绑定与投放：

1. **主流版位形态**：
   - **激励视频 + 互动尾卡（Rewarded Video + Playable IEC）**：前贴视频播放结束后展示 Playable 互动试玩，是 Mintegral 消耗规模最大的核心版位；
   - **全屏插屏 / 独立试玩（Interstitial Video & Playable / Standalone Interactive）**：插屏流量中直接或配合视频展示全屏可玩创意。
2. **后台广告组配套素材规格（官方公开规范）**：
   - **App Icon（全活动必填）**：`512 × 512 px`，支持 `JPG`/`JPEG`/`PNG`/`GIF`/`BMP`，最大 **5 MB**；
   - **前贴视频（搭配视频组合时必填）**：`MP4` 格式，最大 **200 MB**；官方强烈建议同时上传 **竖屏 9:16（推荐 `1080×1920`，兼容 `720×1280`）** 与 **横屏 16:9（推荐 `1920×1080`，兼容 `1280×720`）** 以吃满双方向库存；
   - **主图 / 静态备用 Endcard（组合要求时上传）**：`1200 × 627 px`（或 `1200 × 628 px`），最大 **5 MB**；
   - **目标商店与归因链接**：统一在 Mintegral 后台创建 Offer / Campaign 时绑定，运行时由宿主 `window.install()` 自动接管跳转，无需向 `install()` 传参。

---

## 2. 交付包规格与大小口径

### 2.1 单 HTML vs 三同名 ZIP：为什么默认推荐单 HTML
- **官方公开规范支持两种物理交付形态（上限均为 5 MB / 5,242,880 bytes）**：
  1. **单个自包含 `.html` 文件（Adseed 标准交付形态）**：所有脚本、样式、图片、音视频通过 Base64 / 文本内联在单个 `.html` 文件中，字节数 **≤ 5 MB**，可直接双击本地打开运行，上传时极少因目录层级或改名出错。
  2. **多文件 `.zip` 压缩包（外部制作工具常见形态，极易踩命名红线）**：
     - 压缩包总大小 **≤ 5 MB**；
     - **严苛的“三同名 + 字符集”铁律**：ZIP 文件名、解压后的顶层文件夹名、以及文件夹内的主入口 HTML 文件名**三者必须完全一致**，且文件名与目录名**只能包含英文字母、数字和下划线 `[A-Za-z0-9_]`**（严禁空格、连字符 `-`、括号或中文）！例如：`merge_puzzle_v1.zip` 解压后必须是 `merge_puzzle_v1/merge_puzzle_v1.html`。一旦运营下载后随手把 ZIP 重命名为 `merge-puzzle (1).zip`，后台上传会立刻报错拒收！
- **网络与本地可运行要求**：
  - 严禁发起跨域或外部 HTTP/HTTPS 动态请求，严禁引用 `mraid.js`；
  - 官方审核要求 HTML 必须支持直接从本地文件系统打开运行而不依赖服务端渲染。

---

## 3. 方向、视口与附属文件

- **横竖屏自适应与桌面端输入双兼容（极关键审核项）**：
  - **横竖屏双适配**：同一份 HTML 必须监听窗口尺寸变化（`window.resize`），在竖屏（Portrait）与横屏（Landscape）任意手机/平板宽高比下完整呈现主玩法与 CTA 按钮，无需 `config.json` 或方向 `<meta>`。
  - **必须同时兼容 Touch 与 PC 鼠标点击/拖拽**：Mindworks 官方在线检测台及人工审核员会在桌面浏览器模拟器中评测 Playable！如果代码只写了 `touchstart` / `touchmove` / `touchend` 而未绑定 `pointerdown` / `mousedown`，在审核台上会出现“点不动”而直接拒审。**务必统一使用 Pointer Events（`pointerdown` / `pointermove` / `pointerup`）或同时兼容 Mouse + Touch**。
- **原生加载遮罩与关闭按钮避让**：
  - **原生 Loading 模板**：Mintegral 容器在拉起 WebView 时会自带原生加载界面，直到创意调用 `window.gameReady()` 后才揭开遮罩；官方建议避免编写冗余的耗时自定义开场 Loading 动画，尽快完成首帧初始化并触发 `gameReady()`。
  - **严禁自绘关闭按钮**：右上角/左上角的关闭按钮与倒计时由 Mintegral SDK 统一接管（通常受 `gameReady` / `gameEnd` 状态及广告位倒计时配置驱动）；创意画面严禁绘制假 `X` 关闭图标，且顶角左右各建议留出至少 `64×64 CSS px` 安全边距。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 双向全局函数契约（6 大接口缺一不可）
Mintegral 协议分为 **Outbound（创意主动通知宿主）** 与 **Inbound（宿主反向控制创意）** 两个方向：

#### A. 创意主动调用宿主（Outbound，调用前均须判空保护）

| 触发时机 | 标准调用语句 | 审核红线与核心语义说明 |
| --- | --- | --- |
| 首屏资源全部就绪、画面可交互 | `window.gameReady && window.gameReady()` | **必调**：通知宿主关闭原生 Loading 遮罩并开始计费曝光 |
| 单局试玩结束（**无论通关胜利还是失败**） | `window.gameEnd && window.gameEnd()` | **必调（最常漏调拒审项）**：通知宿主本局互动已结束（常用于激活结算态容器控件）。**切记：`gameEnd()` 绝不会触发商店跳转！** |
| 玩家在终局后点击“重玩 / 再试一次” | `window.gameRetry && window.gameRetry()` | **条件必调**：只要创意提供重玩入口，每次开启新一局前必须调用；无重玩功能则不调 |
| 玩家点击下载按钮（CTA）请求跳店 | `window.install && window.install()` | **唯一合规跳店出口**：目标商店链接由后台 Offer 决定；本地无宿主浏览器预览时回退 `window.open(storeUrl)` |

#### B. 宿主反向调用创意（Inbound，必须在脚本加载早期挂载到 `window`）

| 全局函数签名 | 调用方与时机 | 创意内强制响应动作 |
| --- | --- | --- |
| `window.gameStart = function () { ... }` | Mintegral SDK 在广告正式展示/恢复前台时自动调用 | 解锁/恢复游戏主循环、倒计时与交互后音频总线（注意：需兼容宿主在 `gameReady()` 前或后调用 `gameStart` 的时序） |
| `window.gameClose = function () { ... }` | Mintegral SDK 在用户关闭广告或切走容器时自动调用 | **生死红线：必须同步、立即关停所有 WebAudio / `<audio>` / `<video>` 声音输出并停止计时器！** 关闭后若残留半秒背景音乐 100% 拒审 |

### 4.2 引擎无关的标准 HTML/JS 最小接入代码范例
以下代码完整覆盖了 Mintegral 6 大双向接口、提前调用时序缓冲、音频门控、PC 鼠标/触屏兼容与本地浏览器预览降级：

```html
<script>
(function () {
  // 仅供本地普通浏览器（无 window.install）双击验收时回退使用
  var FALLBACK_STORE_URLS = {
    ios: "https://apps.apple.com/app/id0000000000",
    android: "https://play.google.com/store/apps/details?id=com.example.game"
  };

  var mtgState = {
    assetsReady: false,
    hostStarted: false,
    hostClosed: false,
    userInteracted: false,
    roundEnded: false
  };

  function getFallbackUrl() {
    var ua = navigator.userAgent || "";
    return /iPad|iPhone|iPod|Macintosh/i.test(ua)
      ? FALLBACK_STORE_URLS.ios
      : FALLBACK_STORE_URLS.android;
  }

  function applyLifecycleState() {
    var isRunning = mtgState.assetsReady && mtgState.hostStarted && !mtgState.hostClosed;
    var allowAudio = isRunning && mtgState.userInteracted;

    window.GameApp && window.GameApp.setPaused(!isRunning);
    window.GameApp && window.GameApp.setMuted(!allowAudio);
  }

  // 1. 立即挂载宿主反向调用入口（Inbound）
  window.gameStart = function () {
    mtgState.hostStarted = true;
    mtgState.hostClosed = false;
    applyLifecycleState();
    window.GameApp && window.GameApp.onHostStart && window.GameApp.onHostStart();
  };

  window.gameClose = function () {
    mtgState.hostClosed = true;
    applyLifecycleState();
    // 确保 WebAudio AudioContext 被强制挂起，彻底杜绝残留背景音
    if (window.GameApp && typeof window.GameApp.suspendAllAudioImmediately === "function") {
      window.GameApp.suspendAllAudioImmediately();
    }
  };

  // 2. 统一监听 Pointer / Touch / Mouse 首次真实交互解锁音频
  function onFirstUserInput() {
    if (mtgState.userInteracted) return;
    mtgState.userInteracted = true;
    applyLifecycleState();
  }
  window.addEventListener("pointerdown", onFirstUserInput, { passive: true });
  window.addEventListener("mousedown", onFirstUserInput, { passive: true });
  window.addEventListener("touchstart", onFirstUserInput, { passive: true });

  // 3. 窗口自适应重排
  window.addEventListener("resize", function () {
    var w = window.innerWidth || document.documentElement.clientWidth;
    var h = window.innerHeight || document.documentElement.clientHeight;
    window.GameApp && window.GameApp.resize && window.GameApp.resize(w, h);
  });

  // 4. 暴露给游戏业务逻辑的标准主动通知桥（Outbound）
  window.MintegralBridge = {
    // 在全部初始资源加载完、首帧渲染就绪后调用一次
    notifyReady: function () {
      if (mtgState.assetsReady) return;
      mtgState.assetsReady = true;
      if (typeof window.gameReady === "function") {
        window.gameReady();
      } else {
        // 若在普通浏览器本地打开（无 Mintegral 容器自动调 gameStart），自动启动试玩
        mtgState.hostStarted = true;
      }
      applyLifecycleState();
    },

    // 单局结束（无论胜利还是失败都必须调用！）
    notifyGameEnd: function () {
      if (mtgState.roundEnded) return;
      mtgState.roundEnded = true;
      if (typeof window.gameEnd === "function") {
        window.gameEnd();
      }
    },

    // 玩家在结算后点击“重玩”按钮开启新一局前调用
    notifyRetry: function () {
      if (!mtgState.roundEnded) return;
      mtgState.roundEnded = false;
      if (typeof window.gameRetry === "function") {
        window.gameRetry();
      }
    },

    // 玩家点击下载按钮（CTA）时调用
    triggerInstall: function () {
      if (typeof window.install === "function") {
        window.install();
      } else {
        window.open(getFallbackUrl(), "_blank");
      }
    }
  };
})();
</script>
```

---

## 5. 创意内容与交互投放准则

- **严格解耦 `gameEnd()` 与 `window.install()`**：
  - 这是跨渠道适配最核心的分水岭：在 Liftoff/Vungle 直投包中发 `complete` 宿主会自动跳店，而在 **Mintegral 中 `window.gameEnd()` 只通知游戏回合结束，绝对不会自动跳转商店**！
  - 游戏进入胜利或失败结算页时必须先调 `window.gameEnd()`，并在结算卡上提供醒目的下载按钮绑定 `window.install()`。
- **不建议无点击自动强跳**：所有跳转必须走 `window.install()`，严禁用 `location.href` 强跳外链；不建议在未发生充分互动时自动触发 `window.install()`。
- **声音零泄漏**：首次交互前静音；当 Mindworks 测试台或真实 SDK 触发 `window.gameClose()` 时，无论是 HTML5 `<audio>` 还是 `AudioContext` 循环音效都必须瞬时切断。

---

## 6. 数据上报与事件埋点

### 6.1 核心生命周期信号（默认全量启用）
- `gameReady`、`gameStart`、`gameEnd`、`gameRetry`、`gameClose`、`install` 既是宿主控制接口，也构成 Mintegral 平台评估试玩加载率、完玩率、重玩率与转化率的核心数据源。

### 6.2 可选 5 点自定义业务埋点（`HttpAPI.sendPoint`，按需启用）
- **官方公开规范（Mindworks 检测手册第 17 项，标记为 Optional）**：
  - Mintegral 支持在试玩内最多上报 **5 个编号交互埋点**（`action` 取值仅限整数 `1`、`2`、`3`、`4`、`5`，不支持任意自定义字符串或复杂 JSON 载荷）：
    ```javascript
    window.HttpAPI && window.HttpAPI.sendPoint("action&action=" + actionNumber); // actionNumber: 1..5
    ```
  - 同时要求在包根目录附带 `action.json` 描述各编号业务含义（例如 `{"action1": "Select weapon", "action2": "Defeat boss"}`）。
- **工程边界说明（Adseed 实践）**：由于 `action.json` 要求切换为多文件三同名 ZIP 交付且需与投放后台报表口径对齐，标准单文件 `mintegral` 导出默认不注入 `sendPoint`，仅在客户与 Mintegral AM 明确约定点位字典时专项开启。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 渠道包静态预检规则（供包体检测工具实现）
> **对比增强说明**：原 Playcools 检测器（`useChannelCheck.ts`）仅用 `patterns.some` 检查了 `gameReady / gameStart / window.install` 任一命中即通过，容易漏放缺少 `gameEnd` 或 `gameClose` 的半成品包！独立预检产品必须将以下 5 个核心符号拆分为**逐项必检（AND 关系）**：

| 检查项 | 级别 | 判定逻辑与正则表达式 |
| --- | --- | --- |
| 文件体积与格式 | `error` | 单 HTML 字节数 `<= 5,242,880`；若输入为 `.zip`，总字节 `<= 5,242,880`，校验包名 `^([A-Za-z0-9_]+)\.zip$`，且内部存在唯一匹配的 `$1/$1.html`（不含 `__MACOSX`） |
| `gameReady` 主动调用 | `error` | 源码必须匹配 `/\bgameReady\b/` |
| `gameStart` 全局挂载 | `error` | 源码必须匹配 `/window\.gameStart\s*=\|\bfunction\s+gameStart\b/` |
| `gameEnd` 终局通知 | `error` | 源码必须匹配 `/\bgameEnd\b/`（Mintegral 高频拒审第 1 名） |
| `gameClose` 销毁静音 | `error` | 源码必须匹配 `/window\.gameClose\s*=\|\bfunction\s+gameClose\b/` |
| `window.install` 跳店 | `error` | 源码必须匹配 `/window\.install\s*\(\|\binstall\s*\(/` |
| `gameRetry` 重玩检测 | `info` / `warning` | 若未匹配 `/\bgameRetry\b/`，提示：“若试玩内含重玩按钮，必须接入 window.gameRetry()，无重玩按钮可忽略” |
| 禁含 MRAID 与外链 | `error` | 拦截 `/mraid\.js/i`、`/mraid\.open\s*\(/` 及任何 `http(s)://` 远程脚本/样式引用 |

### 7.2 官方测试工具（Mindworks Playable Review）验收流程
提审上传至 Mintegral 投放后台前，**100% 必走官方检测台自检**：

1. 打开 **[Mindworks Playable Review & Testing Tool](https://www.mindworks-creative.com/review/doc)**（或登录 Mintegral 后台点击素材管理页的 `playable-test` 工具链接）；
2. 将单文件 `.html`（或符合三同名规范的 `.zip`）拖入页面检测框；
3. **关键操作——必须手动从头玩到尾**：
   - 观察加载完成后 **`gameReady`** 与 **`gameStart`** 是否立刻变绿；
   - 使用鼠标点击/拖拽完整打通一局（最好分别测一次通关和一次失败），确认进入结算页瞬间 **`gameEnd`** 变绿；
   - 若画面有“再玩一次”按钮，点击它确认 **`gameRetry`** 变绿；
   - 点击下载按钮确认 **`install`** 变绿并弹出模拟跳转成功提示；
   - 点击预览器顶部的模拟关闭/静音按钮触发 **`gameClose`**，戴耳机确认背景音乐与音效**瞬间归零**，且切换预览器横竖屏开关无排版错位。

### 7.3 生产工程踩坑总结（Adseed & Playcools 实战）
1. **“有包装函数、无触发点”的死代码历史教训**：上一代 `adseed-next` 管线曾在渠道壳里写好了 `window.gameEnd` 调用包装，但作品编辑器只有“跳转商店”事件、没有“单局结束”事件，导致线上导出的包永远不会执行 `gameEnd()`，在 Mindworks 测试台卡红灯拒审。创作引擎必须将 `complete(success | failure)` 作为独立于 `openStore` 的一等公民事件强制校验。
2. **`gameStart` 时序竞态**：在部分 Mintegral 客户端容器与网页预览器版本中，`window.gameStart()` 可能在 `window.gameReady()` 调用之前或紧随其后同步触发。因此必须把 `window.gameStart` 和 `window.gameClose` 在脚本最顶层同步注册到 `window` 上，并用布尔状态位缓冲，切勿等到异步资源加载完才去挂载 `window.gameStart = ...`（否则会彻底错过宿主的启动回调！）。
3. **禁止混淆全局生命周期名**：打包压缩阶段必须将 `gameReady`、`gameStart`、`gameEnd`、`gameRetry`、`gameClose`、`install`、`HttpAPI`、`sendPoint` 列入保留标识符白名单（mangle reserved），严禁重命名或字符串加密。

---

## 8. 待确认边界与官方参考资料

### 8.1 未公开 / 需向 AM 或投放后台确认项（`unknown`）
- **单文件 HTML 模式下的 `HttpAPI.sendPoint` 支持方式（`unknown`）**：Mindworks 官方 PDF 规范要求使用 `sendPoint` 时在包根目录放置 `action.json`（天然对应 ZIP 结构），且正文中曾混写 `window.HttpAPI()` 与代码示例 `window.HttpAPI.sendPoint(...)`；当前单文件 `.html` 模式能否在后台界面直接录入 5 个点位描述、以及重复触发按单次展示去重还是累计计数，公开文档未予说明，启用前须向 Mintegral AM 索取最新模板核实。
- **原生关闭按钮出现的精确秒数与版位差异（`unknown`）**：关闭按钮与跳过倒计时由 Mintegral SDK 按广告版位（激励视频 IEC vs 插屏）及变现端配置动态控制，公开文档未承诺固定秒数。

### 8.2 官方参考资料
- [Mintegral Advertiser Docs — Playable Guide](https://adv-new.mintegral.com/doc/en/creatives/playable.html)
- [Mindworks Creative — Playable Review & Testing Tool](https://www.mindworks-creative.com/review/doc)
