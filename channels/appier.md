---
channelId: appier
displayName: Appier
vendor: "Appier (CrossX Programmatic DSP)"
status: active
protocolFamily: mraid
campaignContext:
  placementTypes: ["interstitial-playable", "rewarded-video-iec", "standalone-playable", "in-feed-playable"]
  companionAssets:
    leadInVideoRequired: depends-on-placement
    thumbnailSidecarRequired: false
    notes: "Appier CrossX 主要以托管/半托管 AI 程序化全案方式在日韩台及东南亚采买流量：除交付单文件 Playable HTML 外，通常需向 Appier AM 同步提供全尺寸静态 Banner（如 300x250、320x50、1200x628）、应用图标、本地化文案以及 15~30 秒横竖版视频素材，以便 CrossX 算法跨全屏插屏、激励视频 IEC 与原生信息流版位协同竞价。"
  testingTools:
    - name: "Appier AM Managed Sandbox & Target SSP Preview"
      url: null
      usage: "由于 Appier 聚合多家亚太及全球 SSP，正式开投前将渠道包交由 Appier 客户成功（AM）团队导入内部预检台及目标 SSP 沙盒，生成真机测试二维码核验 MMP 归因点击宏透传与展示效果。"
    - name: "AppLovin Playable Preview + Chrome DevTools Locale Emulation"
      url: "https://p.applov.in/playablePreview"
      usage: "出包自检阶段，先在 Chrome DevTools（Sensors -> Locale 切换 ja-JP、ko-KR、zh-TW）逐一核对多语言断行与按钮防溢出，再用真机 MRAID 预览器验证可见性、静音及 mraid.open 调用。"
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
  autoRedirectPolicy: prohibited
  customCloseButtonAllowed: false
  tutorialHandPolicy: allowed
validatorRules:
  requiredCodePatterns:
    - "mraid"
    - "mraid.open"
  forbiddenCodePatterns:
    - "mraid.useCustomClose(true)"
    - "window.location.href"
    - "top.location"
    - "http://"
  notes: "单文件 HTML <= 5,242,880 bytes（若投日本/韩国本地严苛 SSP 席位建议压至 <= 2~3 MB），零外部网络请求；打包与校验器必须原样保留 storeDestination 中的 AppsFlyer OneLink / Adjust 归因链接查询参数与宏占位符，严禁截断或强行校验应用商店域名；必须保留明文 mraid 与 mraid.open。"
reviewRedLines:
  - "单文件 HTML 超过 5 MB 上限（或超过所投日韩本地特定 SSP 席位的 2 MB ~ 3 MB 子上限）以及存在未内联的外部 HTTP/HTTPS 资源请求"
  - "篡改、截断或二次 URL 编码损坏填入 mraid.open(trackingUrl) 的 AppsFlyer / Adjust 归因监测链接参数，导致程序化点击归因丢失"
  - "面向日本（ja）、韩国（ko）、中国台湾（zh-TW）投放时未处理韩文按词断行（word-break: keep-all）与日文促音/长音禁则（line-break: strict），导致文案截断、乱码或撑破 CTA 按钮"
  - "内联数 MB 未子集化的完整中日韩（CJK）字体文件导致包体瞬间超标，或首次交互前自动播放音频、自绘伪造关闭按钮"
evidence:
  grade: C
  lastVerified: "2026-11-30"
  officialDocs:
    - title: "Appier Official Portal — CrossX Advertising Cloud"
      url: "https://www.appier.com/"
    - title: "IAB Tech Lab — MRAID 2.0 / 3.0 Standards"
      url: "https://iabtechlab.com/standards/mraid/"
---

# Appier（CrossX DSP）渠道投放规范与工程实践（`appier`）

## 1. 渠道定位与投放版位

**Appier** 是亚太地区（尤其在**日本、韩国、中国台湾以及东南亚**手游与应用出海中占据重要份额）领先的 AI 驱动程序化买量平台（核心移动买量产品为 **CrossX**）。作为需求方平台（DSP），Appier 本身不拥有单一封闭的客户端 SDK，而是通过 OpenRTB 实时竞价连接全球主流聚合交易市场（如 Unity/iSX、DT Exchange、Chartboost、InMobi）以及日韩本地高价值 SSP 流量池，其应用内 Playable 广告统一运行在 **IAB MRAID 2.0 / 3.0** 容器环境中。

由于 Appier 主要采取托管或半托管客户成功（AM）服务模式，未在公网发布独立的公开开发者技术文档（因此本规范证据等级标定为 **Grade C**，融合了 MRAID 行业基线与 Adseed / Playcools 亚太真实跑量经验）。

### 核心投放版位与后台配套素材
- **全屏插屏与激励视频结束卡（`interstitial-playable` / `rewarded-video-iec` / `standalone-playable`）**：亚太手游买量的主力互动席位。
- **高价值应用内原生/富媒体席位（`in-feed-playable`）**：部分日韩漫画、资讯与工具类本地 SSP 的大尺寸互动位。
- **全案配套素材要求（`companionAssets`）**：向 Appier 团队交付 Campaign 素材包时，除单文件 Playable HTML 外，通常还需同步提供**多尺寸静态图（如 300×250、320×50、1200×628、1080×1920）、应用图标、本地化推广文案及 15~30 秒横竖屏宣传视频**，供 CrossX 机器学习模型跨全版位组合寻优。

---

## 2. 交付包规格与大小口径

- **交付形态**：默认交付**单个自包含 `.html` 文件**（`standalone-html`）。
- **大小计算口径（`single-html-bytes`）**：
  - 通用渠道上限与生产工具链标准为 **5 MB（`5,242,880 bytes`）**，常规导出目标 **≤ 5,000,000 bytes**。
  - **亚太本地 SSP 体积敏感度提醒**：虽然头部全球聚合交易市场普遍支持 5 MB，但日本与韩国部分本土 SSP 席位对富媒体包体上限卡在 **2 MB ~ 3 MB**。若 AM 反馈计划重点覆盖日本本土中长尾媒体席位，建议在压缩设置中将单 HTML 压至 **≤ 2.5 MB** 以最大化竞价覆盖面。
- **严禁内联全量 CJK 字体包 & 零外部请求**：
  - 完整的一套日文或韩文 `.ttf/.woff2` 字体动辄 3~8 MB，经 Base64 内联后会直接撑爆 5 MB 红线；同时也严禁通过 `<link href="https://fonts.googleapis.com/...">` 远程加载 Google Fonts（违反离线零外链要求）。字体解决方案见第 5 节。

---

## 3. 方向、视口与附属文件

- **横竖屏双适配**：同一份单 HTML 需同时支持 **竖屏（Portrait）** 与 **横屏（Landscape）** 响应式重排，覆盖 iPhone（日本 iOS 市占率极高，需重点兼容 iPhone SE 小屏至 Pro Max 灵动岛机型）与主流 Galaxy / Android 机型。
- **附属文件与宿主脚本**：
  - 默认单文件交付，无 `config.json` 与外置缩略图。
  - 默认不注入 `<script src="mraid.js"></script>`（多数 DSP 托管后台在封装 Ad Tag 时会按目标 SSP 自动补齐头部桥接声明；若当期 AM 明确要求创意包自带该标签，详见第 8 节核对清单）。

---

## 4. SDK 接入、生命周期与商店跳转协议

### 4.1 MRAID 2.0 / 3.0 兼容握手
因为 Appier 下游同时对接 MRAID 2.0 与 MRAID 3.0 的数十家 SSP，桥接代码**必须遵循 MRAID 2.0/3.0 最大安全交集**：
- 在 `mraid.getState() === 'loading'` 时等待 `ready` 事件（带二次状态复查防竞态）。
- 同时监听 `viewableChange`（2.0）、`exposureChange`（3.0）与 `stateChange`（`state === 'hidden'` 强制判为不可见），不可见时立即挂起游戏逻辑与音频。
- 监听 `audioVolumeChange` 响应宿主音量状态。

### 4.2 核心实战要点：AppsFlyer / Adjust 归因链接原样透传
在 Appier CrossX 等程序化 DSP 买量中，运营或 AM 填入导出面板“目标链接”栏位的**往往不是裸的 `apps.apple.com` 或 `play.google.com` 商店直链，而是带有渠道参数、广告系列名甚至 DSP 动态点击宏的 MMP 归因监测链接**：
- 典型示例：
  - **AppsFlyer OneLink / 单端追踪链**：`https://app.appsflyer.com/id123456789?pid=appier_int&c=JP_RPG_Playable_Q4&af_click_lookback=7d&clickid={click_id}`
  - **Adjust Tracker URL**：`https://app.adjust.com/abc1234?campaign=KR_Launch&adgroup=playable_v1&creative=hero_battle`
- **工程铁律**：
  1. 导出表单与 URL 校验器**绝不能把合法域名写死为仅限 `apple.com` / `google.com`**，只要是合法的 `https://` URL 都必须放行。
  2. **仅做首尾空白去除（`.trim()`），严禁改写 Query String**：禁止对整条已编码的追踪 URL 再次调用 `encodeURI` / `encodeURIComponent`（会把宏占位符 `{click_id}` 或 `%%CLICK_URL_UNESC%%` 编码成 `%7Bclick_id%7D` 导致 DSP 宏替换失效！），也禁止将路径强制转为小写（Adjust Token 与 OneLink ID 区分大小写）。
  3. 玩家点击 CTA 时，将对应平台（iOS / Android）的追踪 URL 原封不动传给 **`mraid.open(trackingUrl)`**。

### 4.3 引擎无关：支持亚太本地化与归因透传的标准 HTML / JS 模板

```html
<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="utf-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"
  />
  <title>Playable Ad</title>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #12131a;
      touch-action: none;
      /* 零体积系统原生 CJK 无衬线字体回退栈：覆盖 iOS / Android 日、韩、繁中 */
      font-family: "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans JP",
                   "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR",
                   "PingFang TC", "Noto Sans TC", system-ui, -apple-system, sans-serif;
    }
    /* 日韩长文案排版保护 */
    [lang="ja"] {
      line-break: strict; /* 禁止促音(っ)、长音(ー)、句读点出现在行首 */
      word-break: normal;
    }
    [lang="ko"] {
      word-break: keep-all; /* 韩语按空格分词折行，严禁把单个韩文词从中间拆断 */
      overflow-wrap: break-word;
    }
    #cta-btn {
      position: absolute;
      left: 50%;
      bottom: max(24px, env(safe-area-inset-bottom, 24px));
      transform: translateX(-50%);
      max-width: calc(100vw - 32px);
      padding: 14px 28px;
      font-size: clamp(14px, 4.2vw, 18px);
      font-weight: 800;
      line-height: 1.25;
      color: #fff;
      background: #e11d48;
      border: 0;
      border-radius: 999px;
      box-sizing: border-box;
      text-align: center;
    }
  </style>
</head>
<body>
  <button id="cta-btn" type="button">今すぐプレイ</button>

  <script>
    (function () {
      // 1. 原样保留 MMP 归因链接或商店直链（仅 trim 首尾空白，绝不二次编码宏或改写大小写）
      var STORE_DESTINATION = {
        iosUrl: 'https://app.appsflyer.com/id0000000000?pid=appier_int&c=JP_Playable'.trim(),
        androidUrl: 'https://app.appsflyer.com/com.example.game?pid=appier_int&c=JP_Playable'.trim()
      };

      function resolveTrackingOrStoreUrl() {
        return /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent || '')
          ? STORE_DESTINATION.iosUrl
          : STORE_DESTINATION.androidUrl;
      }

      // 2. 自动检测 WebView 系统语言（适配 ja / ko / zh-TW / en）
      var COPY = {
        'ja': '今すぐ無料でプレイ',
        'ko': '지금 무료로 플레이',
        'zh-TW': '立即免費試玩',
        'en': 'PLAY FOR FREE'
      };
      var rawLang = (navigator.language || 'en').toLowerCase();
      var activeLocale = rawLang.indexOf('ja') === 0 ? 'ja'
        : rawLang.indexOf('ko') === 0 ? 'ko'
        : (rawLang.indexOf('zh-tw') === 0 || rawLang.indexOf('zh-hk') === 0 || rawLang.indexOf('zh-hant') === 0) ? 'zh-TW'
        : 'en';

      document.documentElement.lang = activeLocale;
      var ctaEl = document.getElementById('cta-btn');
      ctaEl.textContent = COPY[activeLocale];

      // 3. MRAID 2.0 / 3.0 生命周期与静音控制
      var interacted = false;
      var viewable = false;
      var hostVolume = 1;

      function applyState() {
        if (viewable) {
          // 恢复渲染与玩法计时
        } else {
          // 暂停渲染并静音全部音效
        }
        var gain = (viewable && interacted) ? hostVolume : 0;
        void gain;
      }

      window.addEventListener('pointerdown', function () {
        interacted = true;
        applyState();
      }, { once: true, passive: true });

      var m = (window.mraid && typeof window.mraid.getState === 'function') ? window.mraid : null;
      if (m) {
        var initEvents = function () {
          var sync = function (v) {
            viewable = Boolean(v) && m.getState() !== 'hidden';
            applyState();
          };
          m.addEventListener('viewableChange', function (v) { sync(v === true); });
          m.addEventListener('exposureChange', function (p) { sync(typeof p === 'number' && p > 0); });
          m.addEventListener('stateChange', function () { sync(m.isViewable()); });
          m.addEventListener('audioVolumeChange', function (vol) {
            hostVolume = typeof vol === 'number' ? Math.max(0, Math.min(1, vol / 100)) : 1;
            applyState();
          });
          sync(m.isViewable());
        };
        var settled = false;
        var onReady = function () {
          if (settled) return;
          settled = true;
          try { m.removeEventListener('ready', onReady); } catch (_) {}
          initEvents();
        };
        if (m.getState() === 'loading') {
          m.addEventListener('ready', onReady);
          if (m.getState() !== 'loading') onReady();
        } else {
          onReady();
        }
      } else {
        viewable = document.visibilityState !== 'hidden';
        document.addEventListener('visibilitychange', function () {
          viewable = document.visibilityState !== 'hidden';
          applyState();
        });
        applyState();
      }

      ctaEl.addEventListener('click', function () {
        var targetUrl = resolveTrackingOrStoreUrl();
        if (m && typeof m.open === 'function') {
          m.open(targetUrl);
        } else {
          var win = window.open(targetUrl, '_blank', 'noopener,noreferrer');
          if (win) win.opener = null;
        }
      });
    })();
  </script>
</body>
</html>
```

---

## 5. 创意内容与交互投放准则

### 5.1 日韩台多语言字体与断行排版规范（亚太重点）
Appier 主打的日本、韩国与中国台湾玩家对排版瑕疵与生硬机翻容忍度极低，创意制作必须落实以下四条细则：
1. **字体体积策略**：
   - 正文提示与 UI 按钮优先使用 **iOS / Android 系统内置高品质 CJK 字体回退栈**（iOS 的 `Hiragino Sans` / `Apple SD Gothic Neo` / `PingFang TC`，Android 的 `Noto Sans CJK`），零包体开销且无缺字方块（Tofu `□□□`）。
   - 若标题或伤害飘字必须使用艺术字体，**严禁内联整包 `.ttf`**，应在构建期仅提取文案中实际用到的几十个字符做静态字体子集化（Font Subsetting，通常 < 30 KB）或烘焙为位图字体（BMFont / WebP 图集）。
2. **日文（`ja`）禁则处理**：
   - 日文译文长度通常比中文长 **40% ~ 80%**（例如“立即试玩”4 字变为“今すぐ無料でプレイ”9 字符）。必须启用 `line-break: strict`（防止促音 `っ/ッ`、长音符 `ー`、小假名 `ゃ/ゅ/ょ` 或句号出现在行首），并为按钮设置 `clamp()` 自适应字号或自动缩放文本组件。
3. **韩文（`ko`）分词保护**：
   - 韩语现代书写以空格区分语节（어절），默认 CSS `word-break: break-all` 会把一个完整韩语单词从中间生硬劈成两行，阅读体验极差。韩文文本容器应显式设置 **`word-break: keep-all; overflow-wrap: break-word;`**。
4. **繁体中文（`zh-TW`）本地化用语**：
   - 注意台湾本地游戏惯用词（如“伺服器”、“儲值”、“虛寶”、“立即下載”）而非简转繁字面直译，避免混入简体残字。

### 5.2 通用 MRAID 合规底线
- **首次用户真实交互前强制静音**，切后台或关闭广告立即静音。
- **禁止自绘关闭按钮 & 留足顶部四角 ≥ 56px 净空区**，以适配不同下游 SSP 的原生关闭按钮与广告法标识（如日本常见的 `PR` / `広告` 角标）。
- **禁止无交互自动跳店**。

---

## 6. 数据上报与事件埋点

- 创意运行层遵循标准 MRAID 协议，无 Appier 私有创意内 JS 统计接口。曝光、点击、安装与付费 ROAS 事件全部由外层 OpenRTB 竞价链路与广告主集成的 MMP（AppsFlyer / Adjust）回传闭环。

---

## 7. 预检规则、测试工具与工程踩坑

### 7.1 静态预检器（Channel Validator）实现规则
1. **文件与字节检查**：单文件 `.html`，`bytes <= 5,242,880`（5 MB）；当 `bytes > 3,145,728`（3 MB）时可给出友好提示：“若本次 Appier 投放包含日本/韩国本土严苛 SSP 席位，建议确认是否需压至 2~3 MB 以内”。
2. **MRAID 明文特征**：代码中必含未混淆的 `mraid` 与 `mraid.open`；拦截 `mraid.useCustomClose(true)`、`window.location.href` 及一切外部 `http://` / `https://` 资源请求。
3. **归因链接完整性检查**：验证封入包内的 `iosUrl` / `androidUrl` 为合法 `https://` 绝对路径，且未发生错误的二次百分号转义（例如不应出现 `%25` 双重编码或被转义损坏的 `%7Bclick` 宏）。

### 7.2 工程实践与踩坑总结
1. **在 Adseed 多语言工程中的最佳实践**：
   - 在 Adseed 工作区为项目配置 `ja`、`ko`、`zh-TW`、`en` 多语言目录后，导出的单个 `appier` HTML 会自动封入全量已翻译语言包并在启动瞬间按 WebView `navigator.language` 匹配对应语言。这样无需为同一套玩法拆出 4 个不同语言的 HTML 包，也方便多地区 Campaign 复用审阅，只需在导出前用预览器逐一切换语言检查文本是否溢出按钮边界。
2. **切勿混淆 `mraid.open` 字面量**：
   - 程序化链路中往往串联了“Appier 内部入库扫描 + 下游 SSP 预审扫描”两道静态检测，任何一端扫不到明文 `mraid.open` 都可能拒审。

### 7.3 提审前自检 Checklist
- [ ] 已完成下方第 8.1 节《Appier AM 首投 6 项对接核对清单》。
- [ ] 单文件 `.html` ≤ 5 MB（特定本土席位按需 ≤ 2~3 MB），离线模式零外部请求，未打包未子集化的全量 CJK 字体。
- [ ] `storeDestination` 中的 AppsFlyer / Adjust 追踪链接或双端商店直链大小写与全部 Query 参数原样无损，点击 CTA 正确传入 `mraid.open(url)`。
- [ ] 已在 `ja-JP`、`ko-KR`、`zh-TW`、`en-US` 语言环境及 iPhone SE（紧凑屏）至大屏手机横竖屏下逐一检查文案折行，无假名行首违例、无韩词劈裂、无按钮溢出。
- [ ] 首交互前静音，切后台零残音，四角留足原生关闭按钮与 `広告` 角标安全区。

---

## 8. 待确认边界与官方参考资料

### 8.1 Grade C 必读：与 Appier AM 首投对接的 6 项核对清单
由于 Appier 未公开统一静态规范文档，且不同广告活动采买的亚太下游 SSP 组合不同，首次向 Appier AM 团队交付 Playable 前建议一次性在群内确认以下 6 项：
1. **物理封装格式**：本次 Campaign 直接接收**单个 `.html` 文件**（默认），还是需要外层包一层仅含根目录 `index.html` 的 `.zip` 归档？
2. **`<script src="mraid.js"></script>` 声明**：Appier 投放后台在生成 Ad Tag 时是否会自动注入该标签？是否需要我们在 HTML `<head>` 中显式写上 `<script src="mraid.js"></script>`？
3. **目标流量池字节上限**：本次主投的日/韩/台 SSP 席位接受 **5 MB** 标准上限，还是需要将体积控制在 **2 MB ~ 3 MB** 以内？
4. **点击跳转地址格式**：`mraid.open(url)` 内是直接封装广告主提供的 **AppsFlyer OneLink / Adjust 监测链接**，还是填入 App Store / Google Play 裸链，抑或需要预留特定的 DSP 点击宏（如 `window.clickTag`）？
5. **目标市场语言与兜底语言**：确认主投语种（如 `ja` / `ko` / `zh-TW`）以及当设备语言不匹配时的默认兜底语种（通常为目标地区主语言或 `en`）。
6. **全案配套素材清单**：核对是否需要同步交付 15~30 秒前置视频（用于激励视频 IEC 席位）及指定尺寸的静态 Banner / 原生大图。

### 8.2 官方参考资料
- [Appier Official Portal (CrossX Advertising Cloud)](https://www.appier.com/)
- [IAB Tech Lab — MRAID Standard Portal](https://iabtechlab.com/standards/mraid/)
