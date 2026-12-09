---
channelId: tapjoy
displayName: Tapjoy
vendor: "Unity (Unity Offerwall / formerly Tapjoy)"
status: legacy-compat
protocolFamily: mraid
campaignContext:
  placementTypes: ["interstitial-playable", "rewarded-video-iec"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "一手官方文档核验结论：Tapjoy 并入 Unity 后已更名为 Unity Offerwall，其视频与聚合广告网络已退市（Tapjoy SDK 13.2.0 废弃视频与聚合回调、LevelPlay 8.0.0 移除 Tapjoy、Tapjoy SDK 14.0.0 移除聚合/竞价接口）。现行活跃的 Unity Offerwall 后台仅支持 CPE 积分墙非试玩创意——Offer headline、App icon（默认商店图标 / 256x256 jpg|png / 两组 57x57 与 114x114 gif <=300KB <100帧）、16:9 Hero image、Offer instructions（纯文本 / 最多 4 张 750x750 jpg|png 图集 / 750x422 mp4 <=100MB <=15s），不接收 HTML5 Playable。若需在 Unity 生态投放 Playable，应改投 unity（Unity Ads）或 Unity Exchange；仅历史托管/遗留 MRAID 交付需向对应 AM 核实前置视频与配套素材要求。"
  testingTools: []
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
  officialMaxBytes: null
  recommendedTargetBytes: 2097152
  sizeAccountingBasis: unverified
  maxFileCount: null
  maxInlineScriptBytes: null
  allowedZipExtensions: null
  externalNetworkAllowed: false
  allowedExternalUrls: []
runtimeContract:
  adseedAdapterId: mraid
  sdkDependencyMode: host-provided
  remoteSdkUrl: null
  expectedGlobals: ["mraid"]
  ctaMethod: "mraid.open(storeUrl)"
  storeUrlSource: bundle-store-destination
  lifecycleSignals:
    ready: null
    started: null
    complete: null
    retry: null
    progress: null
    endCardShown: null
  hostEvents:
    visibility: "mraid viewableChange / exposureChange / stateChange"
    audioVolume: "mraid audioVolumeChange"
    viewport: "window resize + host container bounds"
creativeGuidelines:
  orientations: ["portrait", "landscape"]
  audioDefaultMutedUntilInteraction: true
  autoRedirectPolicy: unknown
  customCloseButtonAllowed: false
  tutorialHandPolicy: unknown
validatorRules:
  requiredCodePatterns:
    - "\\bmraid\\b"
    - "\\bmraid\\.open\\b"
  forbiddenCodePatterns: []
  notes: "当前无任何公开的 Tapjoy Playable 一手技术规范，且现行 Unity Offerwall（原 Tapjoy）不支持上传 HTML5 Playable。此处仅保留通用 MRAID 兼容基线模式用于历史兼容提示（建议按 Warning / 人工确认处理，不对未公开的体积上限或禁用语法施加 Tapjoy 专属阻断 Error）；如确有历史托管或特定 AM 需求，交付格式、体积上限、是否需 <script src=\"mraid.js\"> 及关闭按钮规则须向 AM 书面确认。"
reviewRedLines:
  - "误将 HTML5 Playable 提交至现行 Unity Offerwall（原 Tapjoy）CPE 后台：官方文档明确 Offerwall 创意仅含 Offer headline、App icon（静态 256x256 或双动图 GIF）、16:9 Hero image 与 Offer instructions（纯文本 / 750x750 图集 / 750x422 <=15s MP4），不支持 HTML5 试玩；Unity 体系 Playable 应改投 Unity Ads（unity 渠道）或 Unity Exchange"
  - "若实际投放的是 Unity Offerwall CPE 活动，Offer instructions 违反官方审核红线：严禁出现 \"install\" 或 \"download\"（须用 \"open\" / \"play\" / \"engage\"）、严禁促销营销话术、严禁引导应用内购买（IAP）、严禁在静态说明页写入进度条文案，且韩国/日本/台湾市场须使用当地语言"
  - "未经 AM 书面确认直接套用非官方流传的旧版 Tapjoy Playable 规则：Tapjoy 视频与聚合网络已退市，公开站无任何 Playable 包体上限、入口文件名或容器协议文档；历史兼容交付前必须与接收方核对当期容器规格，并遵循通用 MRAID 离线自包含与用户主动点击触发 mraid.open 的安全基线"
evidence:
  grade: C
  lastVerified: "2026-12-09"
  officialDocs:
    - title: "Unity Offerwall (formerly Tapjoy) — Introduction to Offerwall Creatives (CPE Only; No HTML5 Playable Format)"
      url: "https://docs.unity.com/en-us/grow/offerwall/user-acquisition/creatives/introduction-to-offerwall-creatives"
    - title: "Unity Offerwall (formerly Tapjoy) — Requirements for CPE Offer Text Instructions"
      url: "https://docs.unity.com/en-us/grow/offerwall/user-acquisition/creatives/requirements-for-cpe-offer-text-instructions"
    - title: "Unity Offerwall (Tapjoy) Android SDK Changelog — Video & Mediation Deprecated in 13.2.0 / Removed in 14.0.0"
      url: "https://docs.unity.com/en-us/grow/offerwall/android/introduction/changelog"
    - title: "Unity Offerwall (Tapjoy) iOS SDK Changelog — Video & Mediation Deprecated in 13.2.0 / Removed in 14.0.0"
      url: "https://docs.unity.com/en-us/grow/offerwall/ios/introduction/changelog"
    - title: "Unity LevelPlay Unity SDK Changelog — Tapjoy Removed from Network Manager in 8.0.0"
      url: "https://docs.unity.com/en-us/grow/levelplay/sdk/unity/changelog"
---

# Tapjoy（现 Unity Offerwall / 历史试玩渠道兼容）规范与核验记录（`tapjoy`）

## 1. 渠道定位与投放版位

### 1.1 平台并购与退市现状（一手官方文档核验）

**Tapjoy** 于 2022 年被 ironSource 收购并随后随 ironSource 并入 **Unity**，现已整合更名为 Unity Grow 旗下的 **Unity Offerwall（Tapjoy Offerwall）**。经直接抓取验证：

- **旧站全量重定向**：原开发者门户 `https://dev.tapjoy.com/`（含 `/en/docs` 等路径）已全站 `301` 重定向至 `https://docs.unity.com/en-us/grow/offerwall`；`https://support.tapjoy.com/` 与 `https://www.tapjoy.com/` 经 `https://www.is.com/tapjoy/` `301` 重定向至 `https://unity.com/products/tapjoy`。
- **视频 / 插屏 / 聚合广告网络退市时间线**：
  - **Tapjoy Android / iOS SDK `13.2.0`（2023-09-27）** 官方 Changelog 明确记录：`Deprecated mediation & video methods/callbacks.`（Unity SDK `13.2.0` 同期废弃视频方法与回调）。
  - **Unity LevelPlay Unity SDK `8.0.0`（2024-04-08）** 官方 Changelog 明确记录：`Removed Tapjoy from the Network Manager`。
  - **Tapjoy Android / iOS SDK `14.0.0`（2024-07-01）** 官方 Changelog 明确记录：`Removed deprecated Mediation/Auction date interface.`。
  - 外部主流聚合平台（Google AdMob / Google Ad Manager 官方文档已标注 `Deprecated: Tapjoy is now deprecated`；Chartboost Mediation 与 AppLovin MAX 亦已废弃/移除 Tapjoy 聚合源）同步下线了 Tapjoy 聚合。
  - Unity 自家 Playable 导出平台 **Unity Playworks（Luna Labs）** 当前支持的 25+ 个广告网络清单（`https://docs.lunalabs.io/docs/playable/ad-networks/overview/`）中**已无 Tapjoy**。

### 1.2 现行活跃产品线 vs 历史试玩渠道的清晰区分

1. **现行活跃的 Unity Offerwall（原 Tapjoy）不支持 HTML5 Playable Ads**：
   - 根据官方最新文档 `Introduction to Unity Offerwall creatives` 与 `CPE campaign requirements`，Unity Offerwall 买量（Tapjoy User Acquisition / Promote Dashboard）仅投放 **CPE（Cost Per Engagement，单奖 / 多阶梯奖励 / 每日奖励）** 积分墙任务。
   - 后台支持的创意素材**仅限** Offer headline、App icon（静态或动图 GIF）、16:9 Hero image 与 Offer instructions（纯文本 / 静态图集 / 15 秒内 MP4 介绍视频），**没有 HTML5 Playable 或 MRAID Interactive End Card 上传能力**。
2. **Unity 生态当前投放 Playable 的正确目标渠道**：
   - 如需在 Unity 广告体系投放互动试玩或视频试玩结束卡，应改用 **`unity`（Unity Ads）**（官方一手规范：`https://docs.unity.com/en-us/grow/acquire/creatives/playable/specifications`）或 **Unity Exchange**（`https://docs.unity.com/en-us/grow/programmatic/unity-exchange/playable-ads`），二者文档均独立维护且不再关联 Tapjoy。
3. **本规范 `status: legacy-compat` 的适用范围**：
   - 本文件保留 `tapjoy` 渠道标识，仅用于兼容历史上曾面向 Tapjoy 视频/插屏网络（`interstitial-playable` / `rewarded-video-iec`）建立的渠道映射，或极少数由客户经理（AM）/ 代理商单独要求按通用 MRAID 交付的遗留场景。由于**无任何公开一手 Tapjoy Playable 技术规范**，证据等级诚实标为 **`C`**。

---

## 2. 交付包规格与大小口径

### 2.1 Playable 交付规格（未公开 / 历史兼容基线）

- **一手核验结论**：Tapjoy 与 Unity 当前**均未公开**任何 Tapjoy Playable Ads 的交付包形态、体积上限、计算口径、文件数上限、入口文件名或字符集规则。因此在机器可读元数据中：
  - `packageLimits.officialMaxBytes: null`
  - `packageLimits.sizeAccountingBasis: unverified`
  - `packageLimits.maxFileCount: null`
- **历史兼容交付基线（未验证，出包前须向 AM 确认）**：
  - **交付形态**：按行业通用 MRAID 兼容习惯默认输出单个自包含 `.html` 文件（`standalone-html`），将脚本、样式与静态资源全部内联、避免运行时外部网络请求；如接收方要求 ZIP 结构，须向 AM 确认目录层级与允许扩展名。
  - **体积参考**：第三方制作工具历史上对 Tapjoy 流传过互不一致的非官方体积说法（如 1.9 MB、2 MB、5 MB 等），均无现行 Tapjoy 一手文档佐证。本规范仅在 `recommendedTargetBytes` 给出 **`2,097,152 bytes`（2 MB）** 作为偏保守的通用移动 WebView 工程参考值，**不可当作 Tapjoy 官方硬上限**。
  - **文件名建议**：未查到 Tapjoy 官方命名限制；按通用跨平台保守原则建议使用纯 ASCII 字母/数字/连字符（如 `index.html` 或 `<name>.html`，不含中文、空格或特殊符号）。

### 2.2 现行 Unity Offerwall CPE 创意资产规格（一手已验证）

若实际投放目标是现行 **Unity Offerwall（Tapjoy）CPE 积分墙活动**，不应提交 HTML5 试玩包，而应按官方 `Introduction to Unity Offerwall creatives` 准备以下资产：

| 素材项 | 官方规格（一手已验证） |
| --- | --- |
| **Offer headline** | 简短标题，直述玩家完成何种行为获取奖励（如 `Play Galaxy Gems and Earn Multiple Rewards`） |
| **App icon — 默认 / 自定义静态图** | 可直接沿用商店默认图标；自定义静态图标须为 `.jpg` 或 `.png`，**`256×256 px`**，**`1:1`** |
| **App icon — 动图 GIF（可选）** | 若启用需同时上传两份 `.gif`：第一份 **`57×57 px`**、第二份 **`114×114 px`**，各自 **`≤ 300 KB`** 且 **`< 100` 帧** |
| **Hero image** | 横版 **`16:9`** 实机核心玩法截图或渲染图（展示于 Play 标签页顶部等推荐位） |
| **Offer instructions — 纯文本 / 图集 / 视频** | 三选一：① **Text only**；② **Gallery**：文本 + 最多 4 张 **`.jpg`/`.png`**，**`750×750 px`**；③ **Video**：文本 + **`.mp4`**（可配可选图片），**`750×422 px`**、**`≤ 100 MB`**、**`≤ 15 s`** |

---

## 3. 方向、视口与附属文件

- **一手核验结论**：无公开的 Tapjoy Playable 视口、`<head>` Meta、`mraid.js` 声明或附属文件规范。
- **是否需要 `<script src="mraid.js"></script>`（待 AM 确认）**：
  - 不同历史 MRAID 容器实现存在差异：部分传统 MRAID 2.0 WebView 要求 `<head>` 声明相对路径 `<script src="mraid.js"></script>` 触发容器拦截注入，而较新的自动注入容器则不需要该标签。
  - 本规范默认保持 `headHostScripts: []`（不凭猜测硬塞外部脚本标签），也严禁在 HTML 内自写 mock `window.mraid`。若遗留容器或 AM 明确要求 `<script src="mraid.js"></script>`，应在确认后按需开启。
- **视口与方向兼容（通用 MRAID 工程基线）**：
  - 建议同时适配竖屏（Portrait）与横屏（Landscape），监听 `window.resize` 动态布局，声明标准 `viewport` Meta 并预留 `env(safe-area-inset-*)` 安全区。
  - 无已证实的 `config.json` 或缩略图附属文件要求。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 历史 MRAID 兼容基线（无一手 Tapjoy 专属 Playable SDK 合同）

- Tapjoy / Unity 当前**未公开**任何 Tapjoy 专属的 Playable JS SDK 接口或方法清单。
- 以下协议仅代表基于通用 **IAB MRAID 2.0 / 3.0** 的兼容基线（对应 Adseed `mraid` Adapter）：
  1. **容器就绪握手**：检测 `window.mraid`；若 `mraid.getState() === 'loading'`，等待 `ready` 事件后再初始化玩法逻辑。
  2. **可见性与音量监听**：同时监听 `viewableChange`、`exposureChange`、`stateChange` 与 `audioVolumeChange`；在不可见或 `state === 'hidden'` 时挂起主循环与音频。
  3. **商店跳转（CTA）**：由用户主动点击 CTA 时调用 `mraid.open(storeUrl)`（本地桌面预览无 `window.mraid` 时回退 `window.open`）；不要使用无用户交互的自动跳转。
- 若实际目标为 **Unity Ads**，请直接遵循 `channels/unity.md` 及 Unity Ads 官方文档 `https://docs.unity.com/en-us/grow/acquire/creatives/playable/specifications`，切勿混用本历史兼容模板代替 Unity Ads 的一手要求。

### 4.2 引擎无关：标准原生 HTML / JS 最小接入代码（通用 MRAID 历史兼容参考）

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"
  />
  <title>Legacy MRAID Playable Template (Tapjoy Compat — Unverified)</title>
  <!-- 注意：Tapjoy 无公开一手 Playable 规范；若特定遗留容器/AM 要求显式脚本拦截标签，确认后再加入 <script src="mraid.js"></script> -->
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #0f172a;
      touch-action: none;
    }
    #stage {
      position: relative;
      width: 100%;
      height: 100%;
    }
    #cta-button {
      position: absolute;
      left: 50%;
      bottom: max(20px, env(safe-area-inset-bottom, 20px));
      transform: translateX(-50%);
      min-height: 48px;
      padding: 0 32px;
      font: 700 16px/48px system-ui, -apple-system, sans-serif;
      color: #ffffff;
      background: #2563eb;
      border: 0;
      border-radius: 24px;
      white-space: nowrap;
    }
  </style>
</head>
<body>
  <div id="stage">
    <button id="cta-button" type="button">PLAY NOW</button>
  </div>

  <script>
    (function () {
      var STORE_DESTINATION = {
        iosUrl: 'https://apps.apple.com/app/id0000000000',
        androidUrl: 'https://play.google.com/store/apps/details?id=com.example.game'
      };

      function resolveTargetUrl() {
        return /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent || '')
          ? STORE_DESTINATION.iosUrl
          : STORE_DESTINATION.androidUrl;
      }

      var hasInteracted = false;
      var isViewable = false;
      var hostVolume = 1;

      function syncAppState() {
        if (isViewable) {
          // 恢复游戏主循环（重置帧间隔基准）
        } else {
          // 挂起游戏主循环与全部音频
        }
        var gain = (isViewable && hasInteracted) ? hostVolume : 0;
        void gain;
      }

      window.addEventListener('pointerdown', function () {
        hasInteracted = true;
        syncAppState();
      }, { once: true, passive: true });

      var m = (window.mraid && typeof window.mraid.getState === 'function') ? window.mraid : null;
      if (m) {
        var bindEvents = function () {
          var updateView = function (v) {
            isViewable = Boolean(v) && m.getState() !== 'hidden';
            syncAppState();
          };
          m.addEventListener('viewableChange', function (v) { updateView(v === true); });
          m.addEventListener('exposureChange', function (pct) {
            updateView(typeof pct === 'number' && pct > 0);
          });
          m.addEventListener('stateChange', function () { updateView(m.isViewable()); });
          m.addEventListener('audioVolumeChange', function (vol) {
            hostVolume = typeof vol === 'number' ? Math.max(0, Math.min(1, vol / 100)) : 1;
            syncAppState();
          });
          updateView(m.isViewable());
        };

        var readyDone = false;
        var onReady = function () {
          if (readyDone) return;
          readyDone = true;
          try { m.removeEventListener('ready', onReady); } catch (_) {}
          bindEvents();
        };

        if (m.getState() === 'loading') {
          m.addEventListener('ready', onReady);
          if (m.getState() !== 'loading') onReady();
        } else {
          onReady();
        }
      } else {
        isViewable = document.visibilityState !== 'hidden';
        document.addEventListener('visibilitychange', function () {
          isViewable = document.visibilityState !== 'hidden';
          syncAppState();
        });
        syncAppState();
      }

      document.getElementById('cta-button').addEventListener('click', function () {
        var url = resolveTargetUrl();
        if (window.mraid && typeof window.mraid.open === 'function') {
          window.mraid.open(url);
        } else {
          var w = window.open(url, '_blank', 'noopener,noreferrer');
          if (w) w.opener = null;
        }
      });
    })();
  </script>
</body>
</html>
```

---

## 5. 创意内容与交互投放准则

### 5.1 已验证一手规范：现行 Unity Offerwall（原 Tapjoy）CPE 创意与审核红线

以下要求直接核验自 Unity Offerwall 官方文档（`Requirements for CPE offer text instructions`、`Offerwall creative best practices`），适用于所有在 Tapjoy User Acquisition 后台投放的 CPE 活动：

- **Offer text instructions 必含项**：
  - 准确说明触发发奖的具体动作，特别是关卡类事件必须明确区分 **`reach`（到达该关即发奖）** 与 **`complete`（通关该关进入下一关才发奖）**；
  - 使用简洁平实的分步指令，明确写清资格与限制（如仅限新用户、须保持联网、完成事件后发奖可能延迟最多 24 小时），且仅包含有奖行为；
  - **本地化语言硬要求**：定向 **韩国、日本、台湾** 市场的广告集，指令文本必须分别使用 **韩语、日语、繁体中文**。
- **Offer text instructions 禁止项（违反即拒审）**：
  - **禁止出现 `"install"` 与 `"download"`**：官方明确要求改用 **`"open"`、`"play"` 或 `"engage"`**；
  - **禁止销售/营销/劝说性话术**（Sales and marketing jargon）；
  - **禁止引导应用内购买（IAP）** 的说明；
  - **禁止写入任务完成进度**（说明页为静态页面，不会动态更新进度）。
- **Hero image 官方最佳实践**：
  - `16:9` 横版聚焦单一核心玩法瞬间，**左上角避免放置关键内容**（促销活动时该区域会被倒计时角标遮挡）；
  - **避免在 Hero image 内绘制按钮形态**（防止用户误以为可点击），文字面积控制在画面 **20% 以下**。
- **审核后锁定机制**：广告集审核通过并激活后，广告主无法在后台自行新增或修改创意，后续修改必须联系 Account Manager。

### 5.2 未公开 / 通用 MRAID 试玩安全基线（历史兼容参考）

Tapjoy 官方**未公开** Playable Ads 的自动跳店、引导手势、关闭按钮净空区或音量控制政策（因此 `autoRedirectPolicy: unknown`、`tutorialHandPolicy: unknown`）。如确需输出历史兼容 MRAID HTML5 包，建议默认遵循以下通用工程保守做法，并在交付前向 AM 确认：

- 首次真实用户交互前保持静音；容器不可见或关闭时立即停止全部音频与主循环。
- 仅在用户主动点击 CTA 时调用 `mraid.open(storeUrl)`，不做无交互自动跳店。
- 不自绘假关闭按钮，顶部左右角落预留原生关闭控件安全区，不调用 `mraid.useCustomClose(true)`。

---

## 6. 数据上报与事件埋点

- **现行 Unity Offerwall（一手已验证）**：CPE 活动（Single / Multi / Daily Rewards）的点击与深度事件归因完全通过 **MMP（AppsFlyer / Adjust / Singular）** 与 Tapjoy App Engagement ID 的服务端 Postback 完成（官方建议归因窗口设为 **30~60 天**）；不涉及任何试玩 HTML 内 JS 埋点接口。
- **历史兼容 MRAID Playable**：无任何公开的 Tapjoy 专属 Playable 生命周期或关卡事件上报 JS API（`lifecycleSignals` 全部为 `null`）。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检器（Channel Validator）实现建议

1. **优先发出渠道退市 / 改投预警（Warning）**：
   - 当用户选择 `tapjoy` 导出 HTML5 Playable 时，工具应显式提示：**Tapjoy 视频与聚合广告网络已退市，现行 Unity Offerwall（原 Tapjoy）仅支持 CPE 静态/动图/视频创意而不接收 HTML5 Playable；若目标为 Unity 流量，建议改选 `unity`（Unity Ads）。**
2. **不对未验证规则施加 Tapjoy 专属硬拦截（Error）**：
   - 因无公开一手 Tapjoy Playable 规范，预检器**不应**将未经证实的 5 MB 硬上限或自定义禁止代码清单作为 Tapjoy 专属阻断 Error；仅建议检查通用 MRAID 入口模式（`\bmraid\b`、`\bmraid\.open\b`）与离线外链提示，并以 AM 书面规格为准。

### 7.2 官方测试工具核验结果

- **Tapjoy 无官方 Playable Ads 校验器或试玩测试 App**（`testingTools: []`）。
- 此前旧文档列出的两个链接经核实均不适用：
  - `https://dev.tapjoy.com/` 已 301 重定向至 Unity Offerwall 文档根目录，且 Tapjoy 官方 Test Devices 文档（`https://docs.unity.com/en-us/grow/offerwall/android/testing/test-devices`、`https://docs.unity.com/en-us/grow/offerwall/ios/testing/test-devices`）**仅用于流量主在宿主 App 内预览 Offerwall Content Cards**，不能加载或检验 HTML5 Playable；
  - 旧文档中指向 Unity Ads 测试工具的 `https://docs.unity.com/grow/en-us/ads/creatives/playable-ads` 已返回 **HTTP 404**；现行 **Ad Testing for Unity Ads** 应用文档位于 `https://docs.unity.com/en-us/grow/acquire/creatives/creative-packs/test`，它隶属于 **Unity Ads（`unity` 渠道）**，而非 Tapjoy。

### 7.3 工程踩坑与交付前自检 Checklist

- **最常见误区：混淆 Unity Offerwall（Tapjoy）与 Unity Ads**：投放同学口头说“投 Unity / Tapjoy 试玩”时，先确认账户后台是 **Unity Ads User Acquisition**（支持 5 MB 单 HTML Playable，走 `unity` 渠道）还是 **Tapjoy Offerwall Promote Dashboard**（仅支持 CPE 图标/Hero 图/文案/15 秒说明视频，不支持 Playable）。
- **交付前自检**：
  - [ ] 已与投放/AM 确认本次活动是否应直接改投 **`unity`（Unity Ads）** 或按 **Unity Offerwall CPE** 准备非试玩素材。
  - [ ] 如确属遗留/托管 MRAID 兼容交付：已向 AM 书面确认当期要求的交付格式（单 HTML / ZIP）、体积上限与是否需 `<script src="mraid.js"></script>`。
  - [ ] 若按通用 MRAID 交付：离线无外部网络请求、CTA 仅在用户点击后调用 `mraid.open(storeUrl)`、首次交互前静音且不可见时停止音频。
  - [ ] 如投递 Unity Offerwall CPE 活动：已核对文案不含 `"install"`/`"download"`、区分 `reach`/`complete`、目标韩/日/台市场已本地化，且 Hero image 左上角已避让倒计时角标。

---

## 8. 待确认边界与官方参考资料

### 8.1 未公开 / 待向 AM 确认项（证据等级 `C`）

- **Tapjoy Playable 业务存续性**：除极少数未公开的私下托管/历史代理渠道外，Tapjoy 公开体系已不再支持视频/插屏/聚合试玩投放，所有新项目应先向 Unity / Tapjoy AM 确认是否直接迁移至 **Unity Ads** 或 **Unity Exchange**。
- **全部历史兼容 Playable 参数均无一手公开规范**：包括但不限于交付形态（单 HTML vs ZIP）、确切字节上限与计算口径、入口文件名及 ASCII 字符集约束、`<head>` 是否要求 `<script src="mraid.js"></script>`、商店 URL 来源与参数透传、自动跳店与关闭按钮细则——若确需交付，须全部以当期 AM 书面 Spec Sheet 为准。

### 8.2 直接抓取验证的一手官方文档（均实测 HTTP 200）

- **现行 Unity Offerwall（原 Tapjoy）创意规格与 CPE 文案红线**：
  - [Unity Offerwall — Introduction to Offerwall creatives](https://docs.unity.com/en-us/grow/offerwall/user-acquisition/creatives/introduction-to-offerwall-creatives)（确认仅支持 Headline、App icon、16:9 Hero image 与 Text/Gallery/15s MP4 Instructions，无 HTML5 Playable）
  - [Unity Offerwall — Requirements for CPE offer text instructions](https://docs.unity.com/en-us/grow/offerwall/user-acquisition/creatives/requirements-for-cpe-offer-text-instructions)（确认 `reach` vs `complete`、禁用 `"install"`/`"download"`、韩/日/台语言要求等审核红线）
  - [Unity Offerwall — Offerwall creative best practices](https://docs.unity.com/en-us/grow/offerwall/user-acquisition/creatives/creative-best-practices)（确认激活后需找 AM 改图、Hero image 左上角净空与 `<20%` 文字建议）
- **Tapjoy 视频 / 聚合广告网络废弃与移除记录**：
  - [Unity Offerwall (Tapjoy) Android SDK Changelog](https://docs.unity.com/en-us/grow/offerwall/android/introduction/changelog)（`13.2.0` 废弃 mediation & video 回调；`14.0.0` 移除 Mediation/Auction 接口）
  - [Unity Offerwall (Tapjoy) iOS SDK Changelog](https://docs.unity.com/en-us/grow/offerwall/ios/introduction/changelog)（同步确认 `13.2.0` 废弃与 `14.0.0` 移除）
  - [Unity LevelPlay Unity SDK Changelog](https://docs.unity.com/en-us/grow/levelplay/sdk/unity/changelog)（`8.0.0` 从 Network Manager 移除 Tapjoy）
- **生态交叉核验与替代渠道参考（非 Tapjoy 规范）**：
  - [Google AdMob — Tapjoy with mediation (Deprecated)](https://developers.google.com/admob/android/mediation/tapjoy)（Google 确认 Tapjoy 聚合已废弃）
  - [Unity Playworks (Luna Labs) — Supported Ad Networks Overview](https://docs.lunalabs.io/docs/playable/ad-networks/overview/)（Unity 自家 Playable 导出工具支持列表已不含 Tapjoy）
  - [Unity Ads — Playable asset specifications](https://docs.unity.com/en-us/grow/acquire/creatives/playable/specifications)（Unity 生态当前活跃 Playable 规范，对应 `unity` 渠道）
  - [Unity Exchange — Playable ads](https://docs.unity.com/en-us/grow/programmatic/unity-exchange/playable-ads)（Unity 程序化交易市场 Playable 规范）
