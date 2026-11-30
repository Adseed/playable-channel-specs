---
channelId: bigoads
displayName: "Bigo Ads"
vendor: "BIGO (Bigo Ads)"
status: active
protocolFamily: bigo-mraid
campaignContext:
  placementTypes: ["rewarded-video-iec", "interstitial-playable", "in-feed-playable", "standalone-playable"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "试玩 .zip 包需先在 Bigo Ads 后台素材库（Library -> Creative -> Playable Ads）独立上传过审，ZIP 内无需内置缩略图。创建广告组时，激励视频与 Likee 短视频信息流版位通常将 Playable 与前置主视频组合投放（视频结束后唤起互动尾卡）；BIGO Audience Network 部分插屏与独立试玩版位支持直接展示 Playable。"
  testingTools:
    - name: "BIGO Ads Playable Ads Test Demo (Android APK)"
      url: "https://www.bigoads.com/help/detail?id=144"
      usage: "从 Bigo Ads 官方帮助中心获取 Android 端测试工具（Playable Ads Test Demo APK）安装至测试机，填入托管试玩链接与目标应用商店地址，在真实 Bigo WebView 容器内检验 config.json 横竖屏旋转、BGY_MRAID.gameReady()/gameEnd() 生命周期及 BGY_MRAID.open() 商店唤起。"
    - name: "BIGO Ads Console — Creative Library Playable Upload & Preview"
      url: "https://www.bigoads.com/"
      usage: "登录 Bigo Ads 投放控制台，进入 Library -> Creative -> Playable Ads 上传 .zip 归档，通过平台目录结构与包体静态检验后使用后台在线/扫码预览核对实机交互表现。"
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
  tutorialHandPolicy: allowed
validatorRules:
  requiredCodePatterns:
    - "static-web\\.likeevideo\\.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk\\.js"
    - "\\bBGY_MRAID\\b"
    - "\\.open\\s*\\("
  forbiddenCodePatterns:
    - "test\\.bgdsp\\.com"
    - "bigoads_playable_sdk\\.js"
    - "mraid\\.js"
    - "(?:window\\.)?location\\.(?:href|replace)"
  notes: "静态预检器必须重点拦截三类高危错误：① 误导出为单个 .html 而非扁平根目录 .zip（第一层必须直接包含 index.html 与 config.json，总压缩体积 < 5,242,880 bytes）；② 残留早已停止 DNS 解析的历史废弃域名 test.bgdsp.com/banner/playable/bigoads_playable_sdk.js，必须强制核验正式 Likee CDN 的 bgy-mraid-sdk.js；③ 误把 Bigo 当作标准 IAB MRAID 渠道而引入 mraid.js 或仅调用 window.mraid.open。同时检查代码中包含明文 BGY_MRAID 与 open 调用，且包内文件名仅含拉丁字母、数字、下划线与连字符。"
reviewRedLines:
  - "错误交付单文件 .html 而非 .zip，或 .zip 解压第一层根目录缺少 index.html 或 config.json（切勿多套一层外层目录）"
  - "压缩后 .zip 文件体积达到或超过 5 MB（5,242,880 bytes）"
  - "代码中仍引用已彻底失效（DNS NXDOMAIN）的旧测试域名 https://test.bgdsp.com/banner/playable/bigoads_playable_sdk.js，未使用正式 bgy-mraid-sdk.js"
  - "误当成通用 IAB MRAID 接入而包含 mraid.js，或未使用 window.BGY_MRAID.open() 触发商店跳转"
  - "运行时发起除官方 bgy-mraid-sdk.js 外的任何外部 HTTP/HTTPS 请求、动态拼接脚本依赖路径，或使用 window.location 重定向"
  - "首次用户真实交互前自动播放音频，或自绘关闭/跳过按钮，或包内文件名包含中文、空格及特殊字符"
evidence:
  grade: B
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "BIGO Ads Help Center — Playable Ads Operation & Technical Guide"
      url: "https://www.bigoads.com/help/detail?id=144"
    - title: "BIGO Ads Official Production Playable SDK (bgy-mraid-sdk.js)"
      url: "https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js"
---

# Bigo Ads 渠道投放规范与工程实践（`bigoads`）

## 1. 渠道定位与投放版位

`bigoads` 面向欢聚集团（BIGO Technology）旗下的全球商业化广告平台 **BIGO Ads**，流量版图横跨中东（MENA）、南亚、俄语及独联体地区（CIS）、东南亚与拉美市场，核心涵盖三大流量阵地：

1. **Likee（自有短视频社区）**：竖屏短视频信息流互动广告；
2. **imo（自有高频即时通讯工具）**：应用内原生与全屏插屏流量；
3. **BIGO Audience Network（全球程序化开发者流量联盟）**：海量第三方休闲/中重度手游与工具 App 内的激励视频与全屏插屏版位。

### 投放版位与后台配套素材（Companion Assets）

| 版位类型 | 广告后台上传与组合方式 | 宿主展示环境特征 |
| --- | --- | --- |
| **激励视频尾卡（Rewarded Video IEC）** | 先在 `Library -> Creative -> Playable Ads` 独立上传过审 `.zip` 资产包；创建广告时与主视频素材绑定，视频播完后无缝切入试玩尾卡 | BIGO Audience Network 主力转化版位，横屏与竖屏流量兼有，顶部带原生关闭与静音控件 |
| **全屏插屏 / 独立试玩（Interstitial / Standalone）** | 直接选用素材库中已过审的 Playable 资产包投放（视具体推广目标与子版位决定是否需配图/视频兜底） | 全屏 WebView 呈现，依赖 `config.json` 方向声明与页面自适应布局 |
| **Likee 信息流试玩（In-Feed Playable）** | 常与竖版导视视频配合投放 | 竖屏为主，底部与侧边存在信息流原生 UI 控件，核心交互宜居中布局 |

> **⚠️ 协议认知纠偏：`BGY_MRAID` 不是标准 IAB `window.mraid`！**
> 尽管 Bigo 官方 SDK 文件名（`bgy-mraid-sdk.js`）与全局命名空间（`window.BGY_MRAID`）带有 `MRAID` 字样，但 BIGO Ads 官方规范**明确禁止使用通用 `mraid.js` 格式打包**，其容器桥接协议为独立的 `BGY_MRAID` 专有接口，必须走专属 `bigoads` 适配逻辑，绝不能直接拿通用 MRAID 单 HTML 去投 Bigo Ads！

---

## 2. 交付包规格与大小口径

- **交付形态**：**`.zip` 压缩归档**（历史上有第三方工具误将 Bigo 归类为单 HTML 渠道，上传 Bigo Ads 控制台会被直接拒收，务必交付 `.zip`）。
- **根目录硬性结构（严禁外层文件夹嵌套）**：
  ```text
  bigoads-playable.zip
  ├── index.html          # [必需] 第一层根目录唯一主入口 HTML（推荐全内联单 HTML）
  └── config.json         # [必需] 第一层根目录屏幕方向配置文件
  ```
- **大小计算口径**：
  - 官方硬性上限：**压缩后的 `.zip` 文件大小 < 5 MB（5,242,880 bytes）**；
  - 工程推荐目标：**≤ 5,000,000 bytes（约 4.76 MiB）**；
  - 资源组织建议：官方技术指南明确要求**避免在运行时通过动态拼接路径加载零散外部依赖**，推荐将 CSS、JS、图片、音频全部内联进单个 `index.html` 后与 `config.json` 一起打成扁平 `.zip` 包。
- **文件命名与网络禁令**：
  - `.zip` 包名及内部所有文件名仅限使用 **拉丁字母、数字、下划线（`_`）与连字符（`-`）**，严禁包含中文、西里尔/阿拉伯字符或空格；
  - 除 `<head>` 静态引入的唯一官方 `bgy-mraid-sdk.js` 外，**严禁发起任何运行时 HTTP/HTTPS 网络请求**，严禁包含通用 `mraid.js`，严禁使用 JS `window.location` 重定向。

---

## 3. 方向、视口与附属文件

### 3.1 根目录 `config.json` 规范

在 `.zip` 第一层根目录放置 `config.json` 声明屏幕方向支持能力。Adseed 生产交付验证的标准配置如下：

```json
{
  "orientation": 0
}
```

| 取值 | 方向语义 | 投放建议 |
| --- | --- | --- |
| **`0`（推荐默认）** | **横竖屏自适应（Both / Adaptive）** | 同时适配竖屏（Likee / imo / 竖版游戏）与横屏（联盟横版手游），流量覆盖最广 |
| `1` | 仅竖屏（Vertical / Portrait only） | 仅在玩法完全无法横屏排布时使用 |
| `2` | 仅横屏（Horizontal / Landscape only） | 仅在纯横屏重度玩法无法竖屏展示时使用 |

> *注*：部分跨平台第三方聚合制作工具文档中也曾出现写入 `"playable_orientation": 0` 或同时写入两个字段的变体；Adseed 与 Playcools 生产渠道定义统一输出 `{"orientation": 0}`。若针对特定代理账户有定制校验要求，可在提审前通过 BIGO Ads Console 上传器快速验证。

### 3.2 视口响应要求

- 创意不通过 `BGY_MRAID` 读取屏幕尺寸，而是直接监听浏览器标准 `window.innerWidth`、`window.innerHeight` 与 `resize` 事件实时自适应画布比例，确保在手机全面屏（20:9 / 19.5:9）、标准屏（16:9）及平板（4:3）横竖切换时无裁切穿帮。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 官方正式 SDK 地址（彻底清退已失效旧域名！）

必须在 `index.html` 的 `<head>`（所有业务脚本之前）静态引入部署在 BIGO / Likee 官方全球静态 CDN 上的正式 SDK：

```html
<script src="https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js"></script>
```

> **🚨 极高危历史踩坑预警（`test.bgdsp.com` 已彻底死亡）**：
> 互联网上大量旧版教程、早期开源导出插件甚至部分历史仓库曾引用过 `https://test.bgdsp.com/banner/playable/bigoads_playable_sdk.js`。经实测核验，**`test.bgdsp.com` 域名现已停止解析（DNS `NXDOMAIN`）**！一旦包内残留该旧地址，在任何网络环境下都会发生脚本加载失败并导致 `BGY_MRAID` 未定义、无法跳店。静态预检器必须将 `test.bgdsp.com` 列为一级阻断黑名单！

### 4.2 `window.BGY_MRAID` 生命周期与 CTA 接口映射

`bgy-mraid-sdk.js` 加载后会在全局注入 `window.BGY_MRAID` 对象，核心方法映射如下：

| 引擎语义 / 阶段 | Bigo SDK 调用方式 | 时机与工程说明 |
| --- | --- | --- |
| **资源与首帧就绪（`ready`）** | `window.BGY_MRAID?.gameReady?.()` | 核心资源解码完成、首帧可交互画面渲染上屏后调用 1 次，通知宿主容器揭开加载遮罩并记入可玩就绪 |
| **本局试玩结束（`complete`）** | `window.BGY_MRAID?.gameEnd?.()` | 玩家达成通关胜利或挑战失败进入结算态时调用（注意它只通知试玩阶段结束，**不代替点击跳店**） |
| **点击下载跳店（`openStore` / CTA）** | `window.BGY_MRAID?.open?.()` | 玩家点击下载/安装按钮时调用（无参数，真实商店地址由 Bigo Ads 广告后台配置决定） |

### 4.3 引擎无关的最小标准接入范例（原生 HTML + JS）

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

**`index.html`**：
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover" />
  <title>Playable Ad</title>
  <!-- 1. 静态引入 BIGO Ads 正式生产环境 SDK（严禁使用已失效的 test.bgdsp.com） -->
  <script src="https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js"></script>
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
  <div id="app">
    <button id="finish-btn" class="btn" type="button">Win Stage</button>
    <button id="cta-btn" class="btn" type="button">Download Now</button>
  </div>

  <script>
    (function () {
      var readySent = false;
      var endSent = false;

      // 2. 首帧渲染就绪后通知宿主容器 gameReady
      function notifyGameReady() {
        if (readySent) return;
        readySent = true;
        if (window.BGY_MRAID && typeof window.BGY_MRAID.gameReady === 'function') {
          window.BGY_MRAID.gameReady();
        }
      }

      // 3. 玩法分出胜负进入结算卡时通知宿主容器 gameEnd
      function notifyGameEnd() {
        if (endSent) return;
        endSent = true;
        if (window.BGY_MRAID && typeof window.BGY_MRAID.gameEnd === 'function') {
          window.BGY_MRAID.gameEnd();
        }
      }

      // 4. 玩家点击 CTA 按钮触发 BGY_MRAID.open() 跳往应用商店
      function handleInstallClick() {
        if (window.BGY_MRAID && typeof window.BGY_MRAID.open === 'function') {
          window.BGY_MRAID.open();
        }
      }

      // 5. 首交互解锁音频 & 监听页面可见性暂停音频
      window.addEventListener('pointerdown', function () {
        // 首次真实手势后方可开启音效/BGM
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

### 4.4 Adseed 生产适配与本地回退策略

- 在 Adseed 的 `bigoads-entry.ts` 中，使用 `createCallbackIntegration` 将 `ready` 信号映射至 `window.BGY_MRAID?.gameReady?.()`，将 `complete` 信号映射至 `window.BGY_MRAID?.gameEnd?.()`（注意上一代工程曾踩过“声明了结束回调但引擎未主动触发”的坑，现已由引擎 `complete` 信号统一保障触发）。
- 当调用 `openStore` 时，若 `typeof window.BGY_MRAID?.open === 'function'` 则执行 `open.call(window.BGY_MRAID)`（保持 `this` 绑定安全）；若在离线无 SDK 的本地调试环境下未定义 `BGY_MRAID.open`，则优雅回退至导出快照中的 `storeDestination` 预览链接。

---

## 5. 创意内容与交互投放准则

- **首交互前严格静音**：在用户产生首次真实触摸前严禁自动播放任何音频；宿主切至后台（`document.hidden`）时必须立即静音。
- **顶部安全区与禁止自绘关闭按钮**：Bigo Ads 容器会在屏幕顶部角落覆盖原生倒计时、静音按钮和关闭按钮（`X`），创意严禁伪造关闭或跳过按钮，且顶部 `64 ~ 80 px` 区域避免放置关键可点击 UI。
- **禁止无交互自动跳店**：所有 `BGY_MRAID.open()` 调用应由玩家真实点击下载按钮或结算页按钮触发，严禁开局自动强跳或定时器强跳。

---

## 6. 数据上报与事件埋点

- **核心生命周期上报**：当前接入 `BGY_MRAID.gameReady()`（可玩就绪）、`BGY_MRAID.gameEnd()`（试玩完播/结算）与 `BGY_MRAID.open()`（CTA 点击跳店）三个标准宿主节点。
- **自定义关卡埋点现状**：BIGO Ads 公开帮助中心指南未披露面向第三方 HTML5 作者的细粒度自定义关卡埋点合同，且明确禁止创意自行向外部统计服务器发起 HTTP 请求，因此不应在包内私接第三方埋点上报脚本。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 经典工程踩坑总结

1. **旧测试域名 `test.bgdsp.com` 导致线上全军覆没**：
   - 这是 Bigo 渠道头号历史巨坑。任何老项目迁移或外部定制包提审前，第一件事就是全局检索脚本 tag，确保 100% 替换为 `https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js`。
2. **`gameEnd` vs `gameEnded` 防御性调用**：
   - 在历史不同时期的 Cocos 导出模板中曾混见过 `gameEnd` 与 `gameEnded` 命名差异；调用时务必采用可选链或函数存在性判断（`typeof window.BGY_MRAID?.gameEnd === 'function'`）并保持 `this` 指向 `window.BGY_MRAID`，防止因方法不存在抛未捕获异常阻断后续 CTA 点击。
3. **单 HTML 误提审与嵌套文件夹**：
   - Bigo 后台只收根目录直接含 `index.html` + `config.json` 的 `.zip`，不收裸 `.html`，也不收套了一层父文件夹的 `.zip`。

### 7.2 提审前自检 Checklist（Pre-flight Checklist）

- [ ] 交付物为扁平根目录 `.zip`，且压缩后大小 **< 5,242,880 bytes（5 MB）**；
- [ ] 解压第一层直接存在 `index.html` 与 `config.json`，文件名仅含英文字母、数字、`-`、`_`；
- [ ] `config.json` 包含合法方向声明（如 `{"orientation": 0}`），且画面支持横竖屏响应式切换；
- [ ] `index.html` 静态加载 `https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js`（**绝无 `test.bgdsp.com` 或 `mraid.js`**）；
- [ ] 正确绑定 `BGY_MRAID.gameReady()`、`BGY_MRAID.gameEnd()` 与 `BGY_MRAID.open()`，且保持 `BGY_MRAID` 关键字未加密混淆；
- [ ] 零外部运行时 HTTP/HTTPS 请求，零 `window.location` 重定向，首交互前静音，无自绘关闭按钮；
- [ ] 已使用 BIGO Ads Android 测试工具（Playable Ads Test Demo APK）或后台 Creative Library 预览完成真机跳店验收。

---

## 8. 待确认边界与官方参考资料

- **待与 AM / 投放后台进一步确认的边界**：
  - BIGO Ads 帮助中心公开页面外链的详细腾讯文档对部分外部访客存在访问权限限制（因此本渠道证据等级定为 `B`）；大规模投放前建议向对接 AM 确认当前账户下 `config.json` 是否对 `orientation` 之外的可选扩展字段有新版支持，以及是否有新版 Android 测试 Demo APK。
- **官方参考资料**：
  - [BIGO Ads Help Center — Playable Ads Guide (`id=144`)](https://www.bigoads.com/help/detail?id=144)
  - [BIGO Ads Official Production SDK (`bgy-mraid-sdk.js`)](https://static-web.likeevideo.com/as/common-static/big-data/dsp-public/bgy-mraid-sdk.js)
