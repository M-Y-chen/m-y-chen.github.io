# LearnHarness 非官方二创版 · 官网

`https://m-y-chen.github.io/` 的公开静态站点源码。纯 HTML / CSS / 原生 JS，无构建步骤，无外部 CDN、字体、分析或追踪脚本；账号区直接连接现有 Supabase 项目的公开客户端接口。

> **非官方声明**：**LearnHarness 非官方二创版** 是基于 [Amos Blomqvist 的 LearnHarness](https://github.com/amosblomqvist/learnharness)（AGPL-3.0）的独立衍生作品：**非官方**，与上游项目没有隶属关系，也未获得其背书。上游的 LearnHarness 名称、螺旋图标与官方发布归其作者所有；本作不是官方版，官方发布请以上游仓库为准。此前以「轻学 / Qingxue」命名的测试发布已撤下，本二创版不以它作为产品名；页面与 FAQ 仅解释为兼容而保留的技术标识。

- 桌面端仓库：<https://github.com/M-Y-chen/learnharness>（Windows v0.11.0-unofficial.1）
- Android 仓库：<https://github.com/M-Y-chen/learnharness-android>（Android v2.0.0-preview 预览版；稳定版 1.3.0 仍在 Releases）
- 上游仓库：<https://github.com/amosblomqvist/learnharness>
- 许可：GNU AGPL-3.0（见 [LICENSE](LICENSE)）

---

## 页面内容

| 区块 | 说明 |
| --- | --- |
| 首屏 Hero | 品牌「LearnHarness + 非官方二创版」、双语 tagline/简介、Windows/Android/GitHub CTA、桌面 + Android 实拍主图 |
| 非官方声明 | 上游署名、AGPL-3.0、无隶属关系/未获背书；显眼但友好 |
| 项目事实条 | 19 张界面实拍、2 个平台、0 个追踪/分析脚本、AGPL-3.0 |
| 功能一览 | 8 张功能卡：默认免费体验（智谱 GLM-4.5-Flash，经发布者代理、每日限额）；自适应教学；题卡/要点/知识图谱；自带模型与插件；语音（本地优先）；可选账号与云同步；Windows + Android；出题设置与 FSRS-6 复习提醒；以及三条边界说明（本地优先 ≠ 离线、数据与 Key、开源可审查） |
| 界面预览 | 桌面 6 张 + Android 13 张（新增 2.0.0 三层知识云图实拍；其余含复习中心、自评、通知等；Android 首页为 1.3.0 全新安装并显示免费体验提示），Tab 分组、懒加载、点击打开原生 `<dialog>` Lightbox（键盘 ← → / Home / End / Esc、焦点回收、打开原图） |
| 下载 | 三个下载卡（Windows 安装包 / Windows 便携版 / Android APK 预览版），版本、大小、系统要求、GitHub Release 资产直链、「查看 Release」、可折叠完整 SHA-256 + 复制按钮、6 条安装/校验说明；Android 卡带「预览版」徽标 |
| 账号 | 真实可用的注册 / 登录 / 退出；已登录卡片显示头像首字母、昵称、邮箱、状态与 App 互通声明；所有安全边界与隐私说明 |
| 开源仓库 | 桌面端 / Android / 上游仓库、README、docs、Releases、许可链接、AGPL-3.0 说明 |
| FAQ | 11 个中英双语问答：官方身份、Qingxue 技术标识、账号 vs 同步口令、平台与数据、免费/开源、已知限制、截图与测试数据、网站数据与账号删除、下载校验、网页账号与 App 的关系、默认免费体验（代理/限额/隐私/无需登录或 Key） |
| 隐私与条款 | 隐私与数据说明（新增 App 默认免费体验的数据边界）、使用条款（新增免费体验条款）、演示/测试数据说明、最后更新日期（2026-12-29） |
| 页脚 | 非官方声明、上游署名、版权、GitHub/Releases/docs/许可/反馈、语言切换、回到顶部 |
| 404 | GitHub Pages 404 页，中英双语 + 返回首页 / GitHub；使用根绝对路径引用资源 |
| 其他 | `robots.txt`、`sitemap.xml`、`favicon.ico`、`site.webmanifest`、`.nojekyll`、OG 社交分享封面图 |

下载内容与当前 Release 严格对应（Windows v0.11.0-unofficial.1 / Android v2.0.0-preview 预览版，2027-01-02 核对）：

| 平台 | 文件 | 版本 | 大小 | SHA-256 |
| --- | --- | --- | --- | --- |
| Windows 安装包 | `LearnHarness-unofficial-0.11.0-x64-setup.exe` | 0.11.0-unofficial.1 | 183,424,712 字节（约 174.93 MB） | `582C4DD1E40FAE35738AB438AB2D0E5BFDCC7B93354B71576211450399518950` |
| Windows 便携版 | `LearnHarness-unofficial-0.11.0-win-x64-portable.zip` | 0.11.0-unofficial.1 | 239,968,606 字节（约 228.85 MB） | `14D27A49B05FA85B95BD9B46398CA76F8CE23F2601F3B37D9D1059D0E07FE472` |
| Android APK（预览版） | `Lijie-2.0.0-preview.apk` | 2.0.0-preview | 91,362,063 字节（约 87.13 MB） | `D8890338D75D52B3ABF9657AB396345CA1939F16EC78CB180625D4C2BFAB4F00` |
| 题库工作区（独立资产，App 不读取） | `Lijie-question-bank-v1-2027-01-01-2.0.0.zip` | —（独立内容归档，2.0.0 刷新） | 61,024,026 字节（约 58.20 MB） | `DBED2A6C308578DCFC91BE357462003448E0795586A4189A2E6B741CAB8CD842` |

系统要求：Windows 10 / 11 x64；Android 8.0+（minSdk 26）。Windows 未签名，Android 需允许安装未知来源；旧版（Android v1.0.0、更早的桌面中文版 v0.9.3-zh.1）数据不会自动迁移。Android 2.0.0-preview 与 1.3.0 及 1.4–1.9.6 预览版使用同一 applicationId 与发布签名，可覆盖安装；已有笔记、收藏、设置与云图记录保留。2.0.0 会迁移旧学习方向（职教旧 6 大类→16 方向；旧大学物理/经济方向展开），旧大学 32 个经典点改为仅发现卡、不进入云图；本地 SenseVoice 模型为可选下载（约 229 MB）；升级前请核对 SHA-256 并备份。稳定版 1.3.0 仍在 Releases 中。只有新安装或从未保存过模型设置才默认启用免费体验。

> **Android 2.0.0-preview 预览版说明**：官网 Android 下载卡现已指向 GitHub 预发布 `v2.0.0-preview`（APK `Lijie-2.0.0-preview.apk`，91,362,063 字节，约 87.13 MB；预发布 Release 页面 <https://github.com/M-Y-chen/learnharness-android/releases/tag/v2.0.0-preview>）。2.0.0 把内置知识库从 128 个种子点扩到 **3,173 个云图可见知识点**（初中 1,173 / 高中 602 / 大学 957 / 职教 441；另有 32 个旧大学经典点仅保留发现卡），按 **63 个学科/方向、416 个分组**组织为三层云图「分类 → 分组（锚点/模块/课程/岗位族）→ 知识点」；分组名取代旧星座主题名，同层标签自动避让；**单指拖动平移**（空白或星点均可），保留双指捏合缩放、双指同向平移、单指点按与右上角重置；详情直接展示题库范围、要点、课标、公式、误区、岗位画像等，新点可「学习这个知识点」即时建立学习起点；旧学习档案自动迁移，旧 128 张发现卡沿用。**本版只画树形归属连线（jfine→锚点 1,004、gks→gext 421，共 1,425 条），不展示未复核的语义关系边；关系图 v2 与原创学科书封视觉后置**；职教 `expansion/` 未纳入。题库存档另以 `Lijie-question-bank-v1-2027-01-01-2.0.0.zip` 随 Release 附上（2.0.0 刷新；App 不读取）。免费模型可能 30–60 秒或偶发 429，请保持前台；AI 内容仅供参考。稳定版仍为 Android 1.3.0（Releases 中保留）；**只有 2.0.0-preview 及以后包含本版改动**。页面保留「预览版」徽标与「2.0.0-preview 是预览版」安装说明（共 6 条安装说明）；新增一张 2.0.0 云图实拍截图（共 19 张：桌面 6 + Android 13），其余截图与功能卡仍为 1.3.0 时期内容。详见仓库 `docs/PREVIEW_2.0.0.md` 与 GitHub Release 说明。

---

## 目录结构

```text
learnharness-site/
├─ index.html                     主页面（中文为源文案，含所有语义结构与 ARIA）
├─ 404.html                       双语 404 页面（根绝对路径资源，适用于任意缺失路径）
├─ README.md                      本文件
├─ LICENSE                        GNU AGPL-3.0（自桌面仓库原样复制）
├─ robots.txt / sitemap.xml       搜索引擎配置（canonical: https://m-y-chen.github.io/）
├─ favicon.ico / site.webmanifest 图标与 Web App Manifest
├─ .nojekyll                      让 GitHub Pages 原样发布（不经过 Jekyll）
└─ assets/
   ├─ css/styles.css              全部样式（深色主题、响应式、焦点可见、reduced-motion）
   ├─ js/config.js                公开客户端配置：仅 Supabase URL + publishable key
   ├─ js/i18n.js                  英文文案 + JS 动态字符串（中英）；中文静态文案来自 index.html
   ├─ js/app.js                   语言切换、移动菜单、截图 Tab、Lightbox、SHA 复制、Header 状态
   ├─ js/auth.js                  账号：注册/登录/会话刷新/退出/资料回退/校验/错误映射
   └─ img/
      ├─ learnharness-mark.svg    上游螺旋图标（来自桌面仓库 build/icon-flat.svg）
      ├─ icon-512.png / icon-192.png / icon-32.png / apple-touch-icon.png
      ├─ og-cover.jpg             1200×630 社交分享封面
      └─ screenshots/             桌面 6 张 + Android 13 张原始 PNG（共约 4.65 MB）
```

页面所有站内资源均为相对路径（`assets/...`、`favicon.ico`），因此可部署在用户站根路径，也可在本地静态服务器 / 未来自定义域名下直接运行。`404.html` 使用 `/assets/...` 与 `/` 根路径，以便 GitHub Pages 在任意子路径返回 404 时仍能加载样式和返回首页。`canonical`、`og:url`、`og:image`、`hreflang`、`sitemap.xml`、`robots.txt` 当前固定为用户站 `https://m-y-chen.github.io/`；若绑定自定义域名，请全局替换这些绝对 URL（见「部署」）。

站点图片总大小约 4.65 MB（19 张界面截图 + 图标与 OG 封面；原始 PNG 保留清晰度，未做有损压缩）；总目录约 5.22 MB（2.0.0 新增云图实拍后超过早先 4 MB 目标，仍无外部 CDN）。

---

## 本地预览

无需安装依赖或构建。任选一个静态服务器：

```powershell
# Windows 示例（Python 3）
python -m http.server 4173 --directory F:\Study\learnharness-site

# 或 Node（如已安装 serve / http-server）
npx serve F:\Study\learnharness-site -l 4173
```

打开 <http://127.0.0.1:4173/>。请使用 `http://127.0.0.1`/`http://localhost` 而不是 `file://`：账号请求需要真实来源，且 `crypto`/Clipboard 等浏览器 API 依赖安全上下文（localhost 属于安全上下文）。

语言：默认简体中文；点击导航/页脚 `中文 / EN` 切换，偏好写入 `localStorage` 的 `lh.unofficial.lang`；也支持直接访问带 `?lang=en`（或 `?lang=zh`）的链接，便于分享英文版。切换会更新 `<html lang>`、`document.title`、description、OG/Twitter 文案与 `og:locale`，并保留当前滚动与表单状态。`/sitemap.xml` 与 `<link rel="alternate" hreflang>` 已声明 `?lang=en` 英文版本。

---

## 部署到 GitHub Pages

目标：用户站仓库 `M-Y-chen/m-y-chen.github.io`，对外地址 `https://m-y-chen.github.io/`（站点位于根路径 `/`）。

1. 确认仓库 Settings → Pages：Source 为 `Deploy from a branch`，分支 `main`（或实际默认分支）、目录 `/ (root)`；如用 GitHub Actions 部署，请按你们的工作流配置调整。
2. 将本目录**除 README 维护说明中提到的内部验收文件外的全部站点文件**提交到仓库根目录，至少包括：`index.html`、`404.html`、`.nojekyll`、`favicon.ico`、`site.webmanifest`、`robots.txt`、`sitemap.xml`、`LICENSE`、`assets/`。`README.md` 可选择性保留（会作为仓库首页展示，不影响站点）。
3. 等待 Pages 构建完成，访问 `https://m-y-chen.github.io/`，核对：
   - `/` 返回 200，CSS/JS/图片均 200，无控制台错误；
   - `https://m-y-chen.github.io/任意不存在路径` 返回 404 且显示站点 404 页面（样式正常、返回首页可用）；
   - `/?lang=en` 显示英文并设置 `lang="en"`；刷新后保持；
   - 账号注册/登录/退出在 HTTPS 生产域名下工作（见下节 CORS 说明）。
4. 确认 Pages 使用 HTTPS（默认开启）；Supabase 项目从未配置过“只允许某来源”时，无需额外操作即可从 `https://m-y-chen.github.io` 访问。首次生产验证建议用测试账号走一遍真实注册/登录/退出，再清理。

**注意**

- `.nojekyll` 必须保留：仓库里没有以下划线开头的目录，但保留它可避免 Jekyll 处理带来的意外，并确保资源按原样发布。
- 不要提交任何测试账号文件、密码、token、API Key、同步口令、service_role / secret key。当前仓库使用的 Supabase 配置只有 Project URL 与 publishable key（`config.js`），它们是设计上公开的客户端配置；**上线后 `config.js` 可被任何人查看，这是预期行为**。
- 若绑定自定义域名（例如 `learnharness.example.com`）：需将 `index.html` 中 `canonical`、`hreflang`、`og:url`、`og:image`、`twitter:image`，`404.html` 中的根路径引用（如自定义域名继续部署在根路径可保持不变），以及 `robots.txt`、`sitemap.xml` 中的绝对 URL 统一替换；并更新 `assets/js/config.js` 外的 CSP `connect-src` 无需变更（仍为 Supabase）。GitHub Pages 会自动签发 HTTPS 证书。
- 没有 SPA 路由，所有页面为静态文件；站内锚点使用 `#id`，不依赖 `history.pushState` 路由。语言切换会通过 `history.replaceState` 更新 `?lang=`（失败时忽略，不影响切换）。

### CORS / Supabase 设置说明

- 网页在浏览器中直接调用 Supabase 的 Auth 与 REST（PostgREST）公共端点，因此 Supabase 项目必须允许来自站点来源的跨域请求。当前项目在本地测试来源 `http://127.0.0.1:4173` 下实测通过（登录、注册、刷新、退出、profiles 读取）；Supabase 托管 API 默认对浏览器来源返回 `Access-Control-Allow-Origin`，通常无需在白名单中配置 GitHub Pages 来源。若项目使用了自定义域名/反向代理或额外 CORS 限制，请把 `https://m-y-chen.github.io` 加入允许来源，并同时允许请求头 `apikey`、`authorization`、`content-type`、`accept`。
- 使用的端点（均由 `assets/js/auth.js` 调用）：
  - `POST {SUPABASE_URL}/auth/v1/signup` → `{ email, password, data: { display_name } }`
  - `POST {SUPABASE_URL}/auth/v1/token?grant_type=password` → `{ email, password }`
  - `POST {SUPABASE_URL}/auth/v1/token?grant_type=refresh_token` → `{ refresh_token }`
  - `POST {SUPABASE_URL}/auth/v1/logout`（带 access token；尽力而为，失败也会清本地会话）
  - `GET {SUPABASE_URL}/rest/v1/profiles?id=eq.<user.id>&select=id,email,display_name`（`apikey` + `Authorization: Bearer <access_token>`）
  - 如本地会话缺少 user id，会调用 `GET /auth/v1/user` 补取一次。
- 请求头携带 `apikey: <publishable key>`、`Accept: application/json`，写请求带 `Content-Type: application/json`；`credentials: 'omit'`，不依赖 Cookie，不发送 `Authorization: Bearer <publishable key>`（仅用户 access token 用于用户态接口）。超时时间：Auth 12s、profiles 8s、logout 8s。
- CSP（`index.html` `<meta http-equiv="Content-Security-Policy">`）：`default-src 'none'; base-uri 'self'; form-action 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://*.supabase.co; manifest-src 'self'`。如果以后把 Supabase 换到非 `*.supabase.co` 的自定义域名，请同步修改 `connect-src`；页面无内联脚本、无内联样式，若新增内联脚本/样式需要相应调整 CSP（不建议）。
- 项目设置前提（写于 2026-12-28）：**Confirm email 已关闭**，邮箱 + 密码注册会直接返回 session，页面注册后立即登录；`profiles` 表存在且对已登录用户按 RLS 可读（注册触发器应在 `auth.users` 插入时创建 profiles 行）。若未来开启 Confirm email：
  - 注册响应可能没有 session，页面会切换回登录表单并显示「账号已创建。请查收邮件验证后登录。」（英文对应），不会当作错误；
  - 邮件里的验证/回调链接不由本站处理（本站没有 `/auth/callback` 之类路由，也未配置 `emailRedirectTo`）；如要完整支持邮件确认跳转，需要额外开发，或由管理员在 Supabase 后台确认后让用户直接登录；
  - 验证完成前登录会收到“邮箱尚未验证”的友好提示。
- 账号目前**没有**邮箱验证、自助找回密码、修改密码、注销/删除的自助入口；这些操作由项目管理员在 Supabase 后台处理。页面上的“联系项目管理员”指向桌面仓库 Issues。
- 若在 Supabase 后台更改密码策略（例如要求更长密码/复杂度），前端最小校验（≥6 位）不会阻止服务端拒绝；服务端错误会映射为“密码强度不足”等友好提示。
- 限流（429 / `over_*_rate_limit`）会映射为“操作太频繁，请稍等片刻后再试”。前端有提交锁与按钮 loading 防重复提交；没有 CAPTCHA（保留隐藏 honeypot 字段）。

---

## Supabase 公共配置

配置在 `assets/js/config.js`，由构建/验收时从 `F:\Study\qingxue-work\supabase.env.json` 读取后写入，**仅有**两个值：

```js
window.LH_SITE_CONFIG = Object.freeze({
  supabaseUrl: 'https://<project-ref>.supabase.co',
  supabasePublishableKey: 'sb_publishable_...'
});
```

- 这两个值会随页面公开下发，属于公开客户端配置；请勿在此文件写入任何 **service_role / secret key、数据库密码、SMTP 密码、测试账号密码、API Key 或同步口令**。
- 如需更换 Supabase 项目：更新 `config.js` 中两项（保持 `supabaseUrl` 为 `https://<host>`、不要尾随斜杠），确认新项目已关闭 Confirm email、存在 `profiles` 表/RLS 与相应触发器、CORS 可用；然后按「测试方式」重新验证注册、登录、退出。站点不依赖 Supabase 的 Site URL 设置（未实现邮件回调），但如果未来启用 Confirm email，需要在 Supabase Auth 的 URL Configuration 中设置站点地址/重定向白名单（同时要扩展前端逻辑）。
- 当前配置是发布者的项目；项目面向自己与少数朋友，不承诺 SLA；页面已如实说明。不要在公开 Issue 中粘贴 token、密码或 API Key。

---

## 账号行为与安全边界

### 用户可见行为

- **注册**：昵称（1–60 个字符，按 Unicode 码点计数并 trim）+ 邮箱 + 密码（≥6 位）+ 确认密码 + 同意隐私/条款；隐藏 honeypot。前端校验失败时在字段下方显示双语错误、顶部 `role="alert"` 汇总，并把焦点移到第一个错误字段。成功后若返回 session：自动登录并显示已登录卡片 + “注册成功，已自动登录。账号与 App 互通。”；若未返回 session（未来开启邮箱确认）：显示“请查收邮件验证后登录”并切回登录表单（邮箱已预填），不报错。
- **登录**：邮箱 + 密码。成功后调用 profiles 读取昵称；卡片显示头像首字母、昵称、邮箱、「已登录 · 与 App 账号互通」、退出按钮；有成功提示。失败时映射为友好错误，不展示服务端原始信息。
- **昵称回退链**：`profiles.display_name` → `user.user_metadata.display_name` → 缓存的用户显示名 → `profiles.email` / `user.email` / 缓存邮箱 → `—`。profiles 读取失败或网络错误不会阻止登录，不会弹出内部错误；邮箱同理回退。
- **刷新保持**：页面加载时读取 `localStorage` 会话；若 access token 已过期或将在 60 秒内过期，先用 refresh token 刷新，再读取 profiles 并显示已登录卡片。已登录期间会在到期前约 90 秒自动刷新一次（失败会重试；若 refresh token 已失效则清除本地会话并显示“登录状态已过期，请重新登录。”）。
- **退出**：禁用按钮并显示“正在退出…”，调用 `/auth/v1/logout`（最多等 8 秒，失败/超时忽略），随后**无条件**清除本地会话、重置表单并回到登录表单，显示“已退出登录，本地会话已清除。”，焦点回到登录 Tab。退出后刷新不会恢复登录。
- **错误映射**：已注册、密码错误、密码太弱、邮箱格式错误、邮箱未验证、频率限制、注册关闭、网络失败、服务不可用、请求无效、服务未配置、通用失败；全部中英双语，不包含服务端原始堆栈/内部细节。HTTP 4xx 的错误响应不会把原始 body 渲染进页面。
- **状态**：使用 `role="alert"`（错误）、`role="status"` / `aria-live="polite"`（通知、成功、复制反馈）；按钮有 `disabled`、`data-loading`、`aria-busy`；表单有 `aria-busy`；字段错误通过 `aria-describedby` 关联并设置 `aria-invalid`；Tab 支持 ←/→/↑/↓/Home/End 与 roving tabindex，提交期间 `aria-disabled` 并禁止切换，避免请求返回后渲染错面板。

### 本地存储与网络边界

- `localStorage`：
  - `lh.unofficial.session.v1`：`{ access_token, refresh_token, expires_at, user: { id, email, display_name } }`；`expires_at` 为 Unix 秒；`user` 为显示/回退用的最小缓存。**不含密码、API Key、同步口令、手机号或学习数据**。
  - `lh.unofficial.lang`：`zh` / `en`。
- 会话不会写入 Cookie；页面未加载任何第三方脚本/字体/图片，因此不会向 GitHub 以外的第三方站点发起资源请求（账号相关请求仅在你使用账号区时发往配置的 Supabase 项目；纯浏览页面时不发账号请求）。
- 密码只由表单输入直接提交给 Supabase Auth（`/auth/v1/signup` 或 `/auth/v1/token`），`auth.js` 不把密码写入任何存储、URL、控制台或 DOM 属性；登录成功后表单会被 `reset()`。没有向站点自身服务器发送密码的代码路径（本站为纯静态）。
- 服务端返回的昵称/邮箱只通过 `textContent` 写入 DOM；只有本站自己的静态 i18n 字典通过 `innerHTML` 注入（`data-i18n-html` 块与 FAQ 文案），其中不含用户输入。避免未来将用户数据拼接进 `data-i18n-html`。
- Access/refresh token 只用于：`Authorization: Bearer` 请求 `/rest/v1/profiles`、`/auth/v1/user`、`/auth/v1/logout`，以及刷新。站点不打印/记录 token；验收脚本也只读取 localStorage 的**键名**，不输出值。
- 站点**不**提供：API Key 收集、同步口令设置、云同步开关、学习数据上传、账号删除/改密自助入口、分析/广告。App 内云同步、同步口令与 API Key 保险库是独立功能，需要到 App 内设置；网页注册/登录不会自动上传本机学习数据。
- 数据由发布者的 Supabase 项目保存（Auth + `profiles`，受 RLS 保护）；找回密码、修改邮箱、删除账号请联系项目管理员（桌面仓库 Issues），不要在公开 Issue 里发密码/token/API Key。
- 无 CAPTCHA。隐藏 honeypot 字段 `signup-website`（屏幕阅读器隐藏、不可 Tab 聚焦）；若被填写，不发送注册请求并显示通用失败。它只减少简单机器人，不替代服务端限流或验证；如公开后遭到滥用，应在 Supabase 侧开启 CAPTCHA/限流或改用其他方案。
- localStorage 不可用（如隐私模式限制）时会降级为内存会话（本次页面仍可登录），不会抛错或阻塞 UI；刷新后不再保持。依赖 `localStorage` 的测试需用普通浏览器上下文。

### 会话边界（异常路径）

| 情况 | 行为 |
| --- | --- |
| 无本地会话 | 直接显示登录表单 |
| 本地会话未过期 | 读取 profiles → 显示已登录卡片；不调用 refresh |
| 本地会话已过期/即将过期，refresh 成功 | 写入新 token 与过期时间 → profiles → 已登录卡片 |
| refresh 返回 4xx（refresh token 无效/已撤销） | 清除本地会话 → 登录表单 + “登录状态已过期，请重新登录。” |
| refresh 时网络失败/超时/5xx/429 | 不清除 token；显示登录表单 + “暂时无法验证登录状态…”；下次刷新页面时自动重试（若用户此时重新登录，会覆盖旧会话） |
| 本地缺少 user id | 用 access token 请求 `/auth/v1/user`；401 视为失效并清除，网络失败按上一行处理 |
| profiles 请求失败（任意原因） | 回退到 user_metadata / 缓存显示名与邮箱，仍显示已登录卡片 |
| 退出时 logout 请求失败 | 仍清除本地会话并显示已退出（已知：服务器端 refresh token 可能直到自然过期前仍有效；如担心，可在 Supabase 后台撤销会话） |
| 已登录期间 refresh 失效 | 自动回到登录表单 + 过期提示；不丢失正在填写的其他表单（会重置账号表单） |

会话刷新是单次触发的；多标签页同时刷新同一 refresh token 可能触发 Supabase 的 token 轮换冲突（另一个标签页会回到登录表单）。README 不承诺多标签页会话共享；需要时请重新登录。

---

## 双语实现与覆盖方式

- **中文为源语言**：所有中文静态文案直接写在 `index.html` 的 `data-i18n` / `data-i18n-html` / `data-i18n-attr` / `data-i18n-content` 元素上；`app.js` 启动时快照这些默认值，作为切回中文的还原依据以及 `t()` 的后备。
- **英文在 `assets/js/i18n.js`**：`window.LH_I18N.en` 包含全部英文静态文案；`LH_I18N.zh` 只包含 JS 动态生成的文案（错误、通知、busy 标签、复制反馈、Lightbox 分组名），静态中文不重复存一份。新增/修改中文静态文案时，只需同步维护 `i18n.js` 中对应的英文键；新增/修改 JS 动态文案时，中英两份都要更新。
- **动态文案**：`app.js` 的 `t(key)` 供 Lightbox、复制按钮、账号模块使用；`window.LHSite.t/getLang/setLanguage` 是唯一入口。`LHAuth.refreshLanguage()` 在切换语言时重绘表单错误、提示、loading/busy 标签、密码显示按钮 aria-label；Lightbox 打开时会重绘标题/描述/alt；复制按钮会重绘状态标签。切换语言不会重新提交请求或清空输入。
- **DOM 属性**：`alt`、`placeholder`、`aria-label`（导航、菜单、语言组、Tab 组、Lightbox 按钮、图片放大提示等）通过 `data-i18n-attr="attr:key;attr:key"` 切换；meta 的 `content`（description、OG、Twitter、locale）通过 `data-i18n-content` 切换；`<title>` 用 `data-i18n="meta.title"`。`<html lang>`、`data-lang`、语言按钮 `aria-pressed` 由 `applyLanguage()` 更新。
- **URL 与持久化**：见「本地预览」。`?lang=en` 会写入偏好；中文切换回 `/`（移除 `lang` 参数，保留其它 query 和 hash）。`history.replaceState` 异常时静默降级。
- **覆盖范围**：导航、移动菜单、首屏、声明、事实条、功能卡、截图说明与 alt、下载卡全部字段与安装提示、账号区全部静态/动态文案、仓库/许可/文档链接、FAQ 10 问、隐私与条款、页脚、404 静态双语块、所有 `aria-label`/`placeholder`/`alt`/meta。截图画面内的中文/英文属于应用原图（演示数据），不随网页语言切换——这是预期行为。
- **允许保留的中文**：语言按钮上的「中文」标签（即使英文界面也保留，便于识别）；截图图片内的 UI；`<noscript>` 中英双语说明。验收脚本的 CJK 审计允许这些。英文界面下可见 DOM 中不应出现其它中文；`i18n.js` 的英文值不应含中文。

---

## 更新下载数据 / 版本

更新发布时请同步以下位置（建议用全局搜索旧版本号 / 旧 SHA / 旧文件名）：

1. **`index.html` — Hero**
   - `hero.ctaWin`（Windows 直链）、`hero.ctaAndroid`（Android APK 直链）的 `href`；
   - `hero.versions` 文案（中英：`assets/js/i18n.js` 的 `hero.versions`）；`download.versionLine`；`.version-chip`；
   - 若版本号进入标题/描述或 OG 文案（`meta.*`），同步更新 `i18n.js`。
2. **`index.html` — 下载区**（注释标记 `Keep versions, sizes, SHA-256 values...`）
   - 三张 `.download-card` 内的 `.dl-file` 文件名、`<dl class="dl-meta">` 的版本/大小/系统要求（大小文案在 `download.installer.size`、`download.portable.size`、`download.android.size` 中英两处）；
   - 下载按钮 `href`：`https://github.com/M-Y-chen/learnharness/releases/download/<tag>/<asset>` 与 Android 仓库对应链接；
   - 「查看 Release」链接：`.../releases/tag/<tag>`；
   - `details.checksum` 里的 `.hash` 文本、复制按钮的 `data-copy`（必须与哈希一致，大写十六进制）、`id` 可保留；
   - 安装注意事项若策略变化（签名、旧数据迁移等）改 `download.note*`。
3. **下载区系统要求**：`download.installer.req`、`download.portable.req`、`download.android.req`。
4. **仓库与文档**：`opensource` 区（仓库链接、Release 链接、README/docs 链接）与 `footer` 的 `footer.release*`；若版本 tag 变化，同步更新 `screenshot` 说明中的演示版本描述（如有）与 `faq`。
5. **`README.md`**：上方下载表格、版本号、测试记录；`sitemap.xml` 的 `lastmod`；`robots.txt` 不必改。
6. **截图**：将新截图覆盖 `assets/img/screenshots/` 同名文件；若界面/功能变化，同步更新 `i18n.js` 的 `shot.*.title/desc/alt`（中英）和图片 `alt` 的 `data-i18n-attr`。保留 `loading="lazy"`、`width`/`height`（更新实际尺寸，避免 CLS）。如更换图片比例，检查 CSS 中的 `aspect-ratio`（`1802 / 1030`、`1080 / 2400`）。
7. **OG 封面**：`assets/img/og-cover.jpg` 1200×630；若改品牌/文案请重做并保持 <150 KB 左右。`og:image` 为绝对 URL `https://m-y-chen.github.io/assets/img/og-cover.jpg`。
8. **图标**：`favicon.ico`、`icon-32.png`、`icon-192.png`、`icon-512.png`、`apple-touch-icon.png`、`learnharness-mark.svg`；更换时保留「上游螺旋 + 非官方角标」以及非官方声明。
9. **验证**：更新后运行「测试方式」中的链接核对（至少 `curl -I` 或浏览器检查新的 Release 资产与 Release 页不 404、SHA 与 GitHub Release 页面一致），再检查中英两种语言与移动端。

> SHA-256 以 GitHub Release 页面与下载后的实际文件为准；本站数据必须与之逐字一致。不要在页面中添加未在 Release 中实际存在的资产链接。

---

## 测试方式

### 手工 / 自动化验收建议

1. **静态服务器**：`python -m http.server 4173 --bind 127.0.0.1 --directory <站点目录>`；不要用 `file://`。
2. **桌面 1440×900 与手机 390×844**（另建议 768、1024、1920）：
   - 页面加载结束后 DevTools Console 无 error / warning；Network 无 4xx/5xx 本地资源、无外部第三方请求；
   - 页面无横向滚动（`document.documentElement.scrollWidth === clientWidth`）；
   - 所有图片懒加载后完整显示、`naturalWidth > 0`；键盘 Tab 焦点始终可见；`prefers-reduced-motion: reduce` 下无入场/滚动动画且内容可见。
3. **语言**：默认中文 → 点击 `EN` → 检查导航、Hero、功能、截图说明、下载卡、账号表单/错误、FAQ、隐私、页脚与 `aria-label`/alt/placeholder 全部切为英文；`html lang="en"`、`title`、description、`og:locale`、`og:title` 更新；刷新保持；点击页脚语言按钮同步；切回中文正常；`?lang=en` 与 `?lang=zh` 生效。可在控制台扫描可见文本（排除 `中文` 按钮与截图）是否残留中文。
4. **下载**：
   - 核对 3 个资产链接、3 个 Release 链接、2 个仓库、上游仓库、docs/README 链接、许可链接；
   - 展开每个 `SHA-256 校验值`，核对哈希值，点击“复制”后读取剪贴板应为对应大写哈希，按钮变“已复制/ Copied”，`#copy-status` 有可读反馈；2.4 秒后恢复；切换语言后反馈标签正确；
   - 用 `curl -I -L <asset-url>` 或浏览器确认 Release 资产/Release 页不 404（GitHub 资产会 302 到 `objects.githubusercontent.com`，最终 200）。
5. **交互**：Tab 键盘 ←/→/Home/End 切换桌面/Android；Lightbox 点击打开、← → 切换、Esc 关闭、焦点回到触发卡片、body 滚动锁解除、背景点击关闭、打开原图；FAQ `<details>` 可开合（键盘 Enter/Space）；移动菜单开合、Esc 返回焦点、点链接自动关闭、外部点击关闭、语言切换后仍正常；`?lang=en` 刷新保持。可用无头 Chrome 或 Playwright/Puppeteer 完成。
6. **账号（真实 Supabase；仅用测试账号，最多注册 1 个）**：
   - 用已有测试账号（如 C）登录 → 显示昵称/邮箱 → 刷新保持 → 解析 profiles 返回 → 过期前 refresh → 退出 → 登录态清除、刷新不再恢复；
   - 用一次性邮箱注册（如 `qx-web-<random>@example.com`）→ 自动登录 → 显示昵称/邮箱 → 刷新保持 → 退出 → 用同邮箱登录 → 刷新保持；将实际测试账号写入站点目录之外的 `web-test-account.json`，**不要**写进站点或提交；
   - 错误分支：错误密码（中/英）、已注册邮箱、弱密码、格式错误、两次密码不一致、未勾选条款、昵称超长/为空、限流（若可触发）、断网/500；确认不泄露内部细节且未登录；切换语言后已显示的错误要更新为对应语言；
   - 边界：篡改 `expires_at` 触发 refresh；篡改 refresh token 触发过期与本地清除；模拟 logout 请求失败仍清本地；检查 `localStorage` 中只有会话字段与语言键、不含密码；页面无 console error；按钮 loading/disabled、ARIA、焦点符合预期；
   - 注册测试账号用完后由维护者在 Supabase 后台清理（站点没有删除接口）。
7. **404**：访问不存在的路径（GitHub Pages 上）或直接打开 `/404.html`，确认样式/图标加载、中英双语、返回首页与 GitHub 按钮可用；本地 Python `http.server` 不会自动使用 `404.html`，这是服务器行为差异。
8. **链接巡检**：用脚本提取所有 `http(s)` 外链并 HEAD/GET 验证；GitHub 资产 URL 用 GET + Range 或 HEAD 跟随重定向验证最终 200（避免只看首个 302）。

### 本次验收记录（2027-01-02，Android v2.0.0-preview 上架：3,173 个知识点三层云图、单指拖动平移、新点详情与学习入口）

- **本次变更**：官网 Android 下载从 1.9.6-preview 切换为 **2.0.0-preview**：
  - 首屏 Android CTA、下载区版本行、Android 下载卡（文件名/版本/大小/系统要求/资产直链/Release 链接/SHA-256 与复制按钮）全部指向 `v2.0.0-preview` 的 `Lijie-2.0.0-preview.apk`（**91,362,063 字节，约 87.13 MB**；SHA-256 `D8890338D75D52B3ABF9657AB396345CA1939F16EC78CB180625D4C2BFAB4F00`）；
  - 中英双语更新：Android 简介（2.0.0：3,173 个知识点 / 63 个学科方向 / 416 个分组 / 三层云图 / 单指拖动平移 / 新点详情与学习入口 / 旧学习档案迁移 / 只画树形归属连线、关系图 v2 后置）、版本行与首屏版本、预览版安装说明（2.0.0 改动 + 免费模型 429 与保持前台）、旧数据说明（2.0.0 与 1.3.0 及 1.4–1.9.6 同签名；旧方向迁移；旧大学 32 点仅发现卡）、OSS 与页脚 Android Release 链接；
  - 新增 Android 云图截图卡片 `androidMapV4`（`assets/img/screenshots/android-map-v4.png`，1,241,899 字节，来自 2.0.0 最终构建模拟器实拍）；截图由 18 → **19 张**（桌面 6 + Android 13），事实条、Android 标签计数同步为 19 / 13；
  - Windows 下载卡与版本（v0.11.0-unofficial.1）、功能卡（8）、FAQ（11）、`sitemap.xml` 本次未改；下载仍为 GitHub 预发布，GitHub latest 仍为稳定版 v1.3.0。
- **GitHub 预发布**：`v2.0.0-preview`（release id `506647535`，`draft=false`、`prerelease=true`、`make_latest=false`，target `eb5428a5173085723f7642926fcbd8b83ae8164d`，published_at `2027-01-01T16:11:57Z`，即北京时间 2027-01-02 00:11:57）；资产：
  - `Lijie-2.0.0-preview.apk`（91,362,063 字节；GitHub digest `sha256:d8890338d75d52b3abf9657ab396345ca1939f16ec78cb180625d4c2bfab4f00`）
  - `Lijie-question-bank-v1-2027-01-01-2.0.0.zip`（61,024,026 字节，约 58.20 MB；GitHub digest `sha256:dbed2a6c308578dcfc91be357462003448e0795586a4189a2e6b741cab8cd842`；题库存档 2.0.0 刷新，App 不读取）
  - `SHA256SUMS.txt`（**200 字节**；APK + 题库 ZIP 两行；GitHub digest `sha256:74af4679f91c38a5d86a9ed855b6ca22edefee07d6a74441ddbe8775763cc4d9`）；Release 说明与文档中误写的 194 字节已更正为 200 字节。
- **线上浏览器复验（2027-01-02，发布后）**：`https://m-y-chen.github.io/` 实测 **36/36 检查通过**（`site-review-v0200/live/verify.json`；Chrome 无头，桌面 1440×900 + 移动 390×844，中英双语）：
  - 中文/English 首屏版本均显示 Android `2.0.0-preview`（预览版/preview）；Android CTA 与下载按钮 href 均指向 `v2.0.0-preview/Lijie-2.0.0-preview.apk`；
  - Android 卡徽标（预览版/Preview）、文件名、版本、大小（约 87.13 MB / 91,362,063 字节）、系统要求、SHA-256 与复制按钮 `data-copy` 一致；三张下载卡与 Windows 文件名/大小不变；
  - 安装说明 6 条（含 2.0.0-preview 预览版说明、免费体验默认、旧数据提示）；功能卡 8 张、FAQ 11 条未回退；页面无旧 1.9.6 APK/Release 链接；
  - 新云图截图卡（标题/说明/图片）在中英双语下加载成功；事实条 19 张截图、Android 标签 13 张；1440 桌面与 390 移动端无横向溢出；无 page/console error、无失败请求、无意外 4xx/5xx；线上自定义 404 正常；
  - 资产直链 Range 请求：APK `206`、`Content-Range: bytes 0-0/91362063`；题库 ZIP `206`、`bytes 0-0/61024026`；`SHA256SUMS.txt` `206`、`bytes 0-0/200`；
  - 证据：`site-review-v0200/live/verify.json`、6 张截图（desktop-zh/en-download/hero、mobile-zh-hero/download）；运行日志 `site-review-v0200-live.log`。
- **发布提交**：页面内容以 GitHub Git Data API 直接推送到 `M-Y-chen/m-y-chen.github.io` 远端 `main`（本地站点工作树保留 `index.html` / `assets/js/i18n.js` 修改与新增截图；未做本地提交）：首版 `b9a5ab0555e4ff83130cf5d48c35c34695e06a6f`（父 `1b2ea67705094f5459679cf775aba5c2c24bd768`，树 `c8cc3b23832f0e4584f579e819c51a129b972c2c`，3 文件：`index.html`、`assets/js/i18n.js`、`assets/img/screenshots/android-map-v4.png`）；最终修正 `9ecfa205d574775df41dc6776ad47462e5f529b9`（父 `b9a5ab05…`，树 `e5e8b2bc5049f77844243208bbd331eb1458753f`，2 文件：`index.html` 补 19/13 计数、`assets/js/i18n.js` 补英文「保持前台」提示；最终 `index.html` 127,004 字节、`i18n.js` 53,080 字节）。线上复验使用最终提交 `9ecfa205…`，GitHub Pages 已生效；本 README 验收记录的后续提交不改变页面内容。
- **题库归档与盘点**：Android 仓库 `tools/question-bank-v1/` **4,371 个文件** / 原始 **155,183,055 字节（147.99 MiB）**；Release ZIP **61,024,026 字节**（4,863 个条目）；归档校验 2,019 个 JSON、0 坏 JSON、0 空文件、0 可疑文件、0 高风险内容；归档含源快照（含关系图第一阶段候选稿与职教独立 QA FAIL、职教 `expansion/`）仅作追溯，不构成 2.0.0 验收声明；App 不读取归档。App 内置内容 v4 冻结于 2027-01-01 23:25（7,390,272 字节，SHA-256 `4d966bfa27b91730485c21c62bef4be8025985411451da8e3ca2a3fcc9e648a7`），归档快照为 23:59，二者不是逐字节对应。
- **未在本次验收中覆盖 / 注意**：2.0.0 实现、测试（106 suites / 1,105 tests / 0 failures / 2 skipped）、模拟器云图专项 17/17 与最终 APK 见 Android 仓库 `README.md`、`docs/PREVIEW_2.0.0.md`、`docs/SEED_CONTENT_2.0.0.md`；模拟器为软件 GPU，性能数字仅参考，未上实体机；大图同层标签在空间不足时会暂时隐藏；2.0.0 只画树形归属连线，关系图 v1 语义边不交付（职教独立 QA 为 FAIL），关系图 v2 与原创学科书封视觉后置；职教 `expansion/` 未纳入；本次未改账号代码/config，未重新执行真实注册/登录流程；Windows 下载未变；官网功能卡与其余 18 张截图的品牌仍为 1.3.0 / LearnHarness 时期内容。

### 本次验收记录（2027-01-01，Android v1.9.6-preview 上架：云图固定 2.5D（取消旋转）、通用易错点标题只留知识要点库）

- **本次变更**：官网 Android 下载从 1.9.5-preview 切换为 **1.9.6-preview**：
  - 首屏 Android CTA、下载区版本行、Android 下载卡（文件名/版本/大小/系统要求/资产直链/Release 链接/SHA-256 与复制按钮）全部指向 `v1.9.6-preview` 的 `Lijie-1.9.6-preview.apk`（**89,707,221 字节，约 85.55 MB**；SHA-256 `0545598C7B9B95E1CADB6AF370613E54A88B309E018A1268D18123DBD507958C`）；APK 字节数与 1.9.5 相同但哈希不同，网站与说明均以 SHA-256 为准；
  - 中英双语更新：Android 简介（1.9.6 固定 2.5D、取消旋转、双指缩放/平移、单指点按、重置缩放与位置；通用栏目标题只留知识要点库；保留 1.9.5 语音三来源、公式、内容 v3；题库存档 ZIP 1.9.6 刷新）、版本行/首屏版本、预览版安装说明（1.9.6 改动 + 免费模型 429 提示）、旧数据说明（1.9.6 与 1.3.0 及 1.4–1.9.5 同签名；通用标题从云图隐去但保留记录；本地 SenseVoice 约 229 MB 可选）、OSS 与页脚 Android Release 链接；
  - Windows 下载卡与版本（v0.11.0-unofficial.1）、功能卡（8）、截图（桌面 6 + Android 12，仍为 1.3.0 时期）、FAQ（11）、`sitemap.xml` 本次未改；下载仍为 GitHub 预发布，GitHub latest 仍为稳定版 v1.3.0。
- **GitHub 预发布**：`v1.9.6-preview`（release id `506413698`，`draft=false`、`prerelease=true`、`make_latest=false`，target `9fc8eec4702028e1ef2efd62b1b17b01e8546ee6`）；资产：
  - `Lijie-1.9.6-preview.apk`（89,707,221 字节；GitHub digest `sha256:0545598c7b9b95e1cadb6af370613e54a88b309e018a1268d18123dbd507958c`）
  - `Lijie-question-bank-v1-2027-01-01.zip`（56,134,294 字节，约 53.53 MB；GitHub digest `sha256:9bb61e5c1aeda0c1bb18292ff9c1bec16eed5fdd1ee4de88ff7e2ff7d61b4a59`；题库存档 1.9.6 刷新，App 不读取）
  - `SHA256SUMS.txt`（194 字节；APK + 题库 ZIP 两行；sha256 `560d714174dbc2c9a1a6733a334af356608787a132fcea6595dac87623799ba5`）
- **线上浏览器复验（2027-01-01，发布后）**：`https://m-y-chen.github.io/` 实测 **31/31 检查通过**（`site-review-v0196/live/verify.json`；Chrome 无头，桌面 1440×900 + 移动 390×844，中英双语）：
  - 中文/English 首屏版本均显示 Android `1.9.6-preview`（预览版）；Android CTA 与下载按钮 href 均指向 `v1.9.6-preview/Lijie-1.9.6-preview.apk`；
  - Android 卡徽标（预览版/Preview）、文件名、版本、大小（约 85.55 MB / 89,707,221 字节）、系统要求、SHA-256 与复制按钮 `data-copy` 一致；三张下载卡与 Windows 文件名/大小不变；
  - 安装说明 6 条（含 1.9.6-preview 预览版说明、免费体验默认、旧数据提示）；功能卡 8 张、FAQ 11 条未回退；页面无旧 1.9.5 APK/Release 链接；
  - 1440 桌面与 390 移动端无横向溢出；无 page/console error、无失败请求、无意外 4xx/5xx；线上自定义 404 正常；
  - 资产直链 Range 请求：APK `206`、`Content-Range: bytes 0-0/89707221`；题库 ZIP `206`、`bytes 0-0/56134294`；`SHA256SUMS.txt` `206`、`bytes 0-0/194`；
  - 证据：`site-review-v0196/live/verify.json`、6 张截图（desktop-zh/en-download/hero、mobile-zh-hero/download）；运行日志 `site-review-v0196-live.log`。
- **发布提交**：页面提交本地 `4db802acd31aeff65f68e773cc532a1c37372d9c` → 远端 `23ffebd6caa4a40415ecedb3cfdb248cbb62494c`（树 `a89e609d5f62de7456d80f993f522e1303ee6acc`，与本地一致；API 推送，2 个文件变更：`index.html`、`assets/js/i18n.js`；Pages 构建成功）；本 README 验收记录的后续提交不改变页面内容。
- **题库归档与盘点**：Android 仓库 `tools/question-bank-v1/` **4,119 个文件** / 原始 **137,430,971 字节（131.06 MiB）**；Release ZIP **56,134,294 字节**；归档与源一致；App/APK 不读取。大学重构关系图 949 点 / 1,530 边；初/高/职教只有方案与 `relation-types.json`，关系边由其它对话按 `RELATION-GRAPH-HANDOFF.md` 分工补全（本版只盘点与交付规范）。
- **未在本次验收中覆盖 / 注意**：1.9.6 实现、测试、模拟器与最终 APK 见 Android 仓库 `README.md`、`docs/PREVIEW_1.9.6.md`；官网功能卡、截图与品牌仍为 1.3.0 / LearnHarness 旧品牌时期内容，本次未重拍 Android 12 张截图；本次未改账号代码/config，未重新执行真实注册/登录流程；Windows 下载未变。

### 本次验收记录（2027-01-01，Android v1.9.5-preview 上架：统一 3D 星座星图、自学记录归入分野、语音三来源与本地离线识别）

- **本次变更**：官网 Android 下载从 1.9.4-preview 切换为 **1.9.5-preview**：
  - 首屏 Android CTA、下载区版本行、Android 下载卡（文件名/版本/大小/系统要求/资产直链/Release 链接/SHA-256 与复制按钮）全部指向 `v1.9.5-preview` 的 `Lijie-1.9.5-preview.apk`（**89,707,221 字节，约 85.55 MB**；SHA-256 `B3DB629DD28B05A84435A358DEF640122ACD8A639AB5799964A229DB922B12B8`）；
  - 中英双语更新：Android 简介（1.9.5 统一 3D 星座星图、仅画布浅/深星云、自学记录按内容归入相近学科、语音三来源/本地离线 SenseVoice、公式修复、删除框图、题库存档另附 ZIP）、版本行/首屏版本、预览版安装说明（1.9.5 改动、免费模型 429 提示）、旧数据说明（1.9.5 与 1.3.0 及 1.4–1.9.4 同签名；自学记录归入不删除数据；本地 SenseVoice 约 229 MB 可选）、OSS 与页脚 Android Release 链接；
  - Windows 下载卡与版本（v0.11.0-unofficial.1）、功能卡（8）、截图（桌面 6 + Android 12，仍为 1.3.0 时期）、FAQ（11）、`sitemap.xml` 本次未改；下载仍为 GitHub 预发布，GitHub latest 仍为稳定版 v1.3.0。
- **GitHub 预发布**：`v1.9.5-preview`（release id `506277166`，`draft=false`、`prerelease=true`、`make_latest=false`，target `f223beb64509a5430512b2f8a5439680e8087611`）；资产：
  - `Lijie-1.9.5-preview.apk`（89,707,221 字节；GitHub digest `sha256:b3db629dd28b05a84435a358def640122acd8a639ab5799964a229db922b12b8`）
  - `Lijie-question-bank-v1-2027-01-01.zip`（56,114,279 字节，约 53.51 MB；GitHub digest `sha256:484181ba81de9c368e5da5ee485742f212bb0439b159c05f1991152b04b3a14c`；题库存档，App 不读取）
  - `SHA256SUMS.txt`（194 字节；含 APK + 题库 ZIP 两行）
- **线上浏览器复验（2027-01-01，发布后）**：`https://m-y-chen.github.io/` 实测 **31/31 检查通过**（`site-review-v0195/live/verify.json`；Chrome 无头，桌面 1440×900 + 移动 390×844，中英双语）：
  - 中文/English 首屏版本均显示 Android `1.9.5-preview`（预览版）；Android CTA 与下载按钮 href 均指向 `v1.9.5-preview/Lijie-1.9.5-preview.apk`；
  - Android 卡徽标（预览版/Preview）、文件名、版本、大小（约 85.55 MB / 89,707,221 字节）、系统要求、SHA-256 与复制按钮 `data-copy` 一致；三张下载卡与 Windows 文件名/大小不变；
  - 安装说明 6 条（含 1.9.5-preview 预览版说明、免费体验默认、旧数据提示）；功能卡 8 张、FAQ 11 条未回退；页面无旧 1.9.4 APK/Release 链接；
  - 1440 桌面与 390 移动端无横向溢出；无 page/console error、无失败请求、无意外 4xx/5xx；线上自定义 404 正常；
  - 资产直链 Range 请求：APK `206`、`Content-Range: bytes 0-0/89707221`；题库 ZIP `206`、`bytes 0-0/56114279`；`SHA256SUMS.txt` `206`、`bytes 0-0/194`；
  - 证据：`site-review-v0195/live/verify.json`、`live-verify.log` 与 6 张截图（desktop-zh/en-download/hero、mobile-zh-hero/download）；本地预检 **30/30** 在 `site-review-v0195/local/`（本地不含 404 检查）。
- **发布提交**：页面提交本地 `585c78e4f449c5e306367db6112f861698b5a4ef` → 远端 `b0b1253adce4ea43c11f02e01016d72abb34e40e`（树 `73c1891375f6b72cd66d29bef4a436c1f81613a9`，与本地一致；API 推送，2 个文件变更）；本 README 验收记录的后续提交不改变页面内容。
- **题库归档**：Android 仓库 `tools/question-bank-v1/` 4,118 个文件 / 原始约 131.0 MB；Release ZIP 56,114,279 字节；App/APK 不读取，数据库化与按需拉取安排到后续版本；归档说明见 `ARCHIVE-NOTE.md`。
- **未在本次验收中覆盖 / 注意**：1.9.5 实现、测试、模拟器与最终 APK 见 Android 仓库 `README.md`、`docs/PREVIEW_1.9.5.md` 与 `F:\Study\qingxue-work\1.9.5\PREVIEW-1.9.5-NOTES.md`；官网功能卡、截图与品牌仍为 1.3.0 / LearnHarness 旧品牌时期内容，本次未重拍 1.9 截图；本次未改账号代码/config，未重新执行真实注册/登录流程；Windows 下载未变。

### 本次验收记录（2027-01-01，Android v1.9.4-preview 上架：预置种子内容库、首次选择、知识星系 v2）

- **本次变更**：官网 Android 下载从 1.9.3-preview 切换为 **1.9.4-preview**：
  - 首屏 Android CTA、下载区版本行、Android 下载卡（文件名/版本/大小/系统要求/资产直链/Release 链接/SHA-256 与复制按钮）全部指向 `v1.9.4-preview` 的 `Lijie-1.9.4-preview.apk`（10,449,039 字节，约 9.96 MB；SHA-256 `019F23DDE16CEA94546D9E9DDC60BCC6A9EB6661B20237F83EDB14C432D95281`）；
  - 中英双语更新：Android 简介（内置种子内容库、首次选择、无记录零 AI、有记录恢复 Pro/免费按需、星图 v2 关联小簇/固定随机/无标题、框图保留标题、每聚类缩放）、版本行/首屏版本、预览版安装说明（1.9.4 改动、免费模型 429 提示）、旧数据说明（1.9.4 与 1.3.0 及 1.4–1.9.3 同签名；无学习档案设备首次启动进入引导页且不删数据）、OSS 与页脚 Android Release 链接；
  - Windows 下载卡与版本（v0.11.0-unofficial.1）、功能卡（8）、截图（桌面 6 + Android 12，仍为 1.3.0 时期）、FAQ（11）、`sitemap.xml` 本次未改；下载仍为 GitHub 预发布，GitHub latest 仍为稳定版 v1.3.0。
- **GitHub 预发布**：`v1.9.4-preview`（release id `506012044`，`draft=false`、`prerelease=true`、`make_latest=false`，target `3c6c6d324028679e42879750c628b5c368c958df`）；资产 `Lijie-1.9.4-preview.apk`（10,449,039 字节；GitHub digest `sha256:019f23dde16cea94546d9e9ddc60bcc6a9eb6661b20237f83edb14c432d95281`）与 `SHA256SUMS.txt`（91 字节；digest `sha256:8a188ade12c90d1c7ee2b639c567d2fc2144a96681e042c977ce7113c22aa712`）；公网完整下载核对 APK 字节/哈希一致、Range `206`（`bytes 0-0/10449039`）、`SHA256SUMS.txt` 内容一致；`releases/latest` 仍为 `v1.3.0`。
- **线上浏览器复验（2027-01-01，发布后）**：`https://m-y-chen.github.io/` 实测 **29/29 检查通过**（`site-review-v0194/live/verify.json`；Chrome 无头，桌面 1440×900 + 移动 390×844，中英双语）：
  - 中文/English 首屏版本均显示 Android `1.9.4-preview`（预览版）；Android CTA 与下载按钮 href 均指向 `v1.9.4-preview/Lijie-1.9.4-preview.apk`；
  - Android 卡徽标（预览版/Preview）、文件名、版本、大小（约 9.96 MB / 10,449,039 字节）、系统要求、SHA-256 与复制按钮 `data-copy` 一致；三张下载卡与 Windows 文件名/大小不变；
  - 安装说明 6 条（含 1.9.4-preview 预览版说明、免费体验默认、旧数据与首次引导提示）；功能卡 8 张、FAQ 11 条未回退；
  - 1440 桌面与 390 移动端无横向溢出；无 page/console error、无失败请求、无意外 4xx/5xx；线上自定义 404 正常；
  - 资产直链 Range 请求：APK `206`、`Content-Range: bytes 0-0/10449039`；`SHA256SUMS.txt` `206`、`bytes 0-0/91`；
  - 证据：`site-review-v0194/live/verify.json`、`verify.log` 与 6 张截图（desktop-zh/en-download/hero、mobile-zh-hero/download）；本地预检 **28/28** 在 `site-review-v0194/local/`（本地不含 404 检查）；首次 live 运行 `SHA256SUMS.txt` 一次 Node fetch 失败，重跑 `attempt=2` 通过、29/29。
- **发布提交**：页面提交本地 `6279fb22c64e51708459cb1e818faaa36bb5e689` → 远端 `807e2774502a58ce7b4debc2a1fe1a4ac35a2045`（树 `f80ae2550e01edfd4c912a1b3b4a26a544312b12`，与本地一致；API 推送，2 个文件变更）；本 README 验收记录的后续提交不改变页面内容。
- **未在本次验收中覆盖 / 注意**：1.9.4 实现、内容 v2 与真机浅/深验收见 Android 仓库 `docs/PREVIEW_1.9.4.md` 与 `F:\Study\qingxue-work\seed-1.9.4\PREVIEW-1.9.4-NOTES.md`；官网功能卡、截图与品牌仍为 1.3.0 / LearnHarness 旧品牌时期内容，本次未重拍 1.9 截图；Android 1.9.4 的星图真实触摸、Pro 浅/深真机流程、内容 v2 真实拉取见 Android 说明；APK 仍托管在 GitHub Releases（预发布），公网完整下载与 SHA-256 已核对。

### 本次验收记录（2026-12-30，Android v1.9.3-preview 上架：桌面版风格视觉改版、去 AI 强调、云图缩放）

- **本次变更**：官网 Android 下载从 1.9.2-preview 切换为 **1.9.3-preview**：
  - 首屏 Android CTA、下载区版本行、Android 下载卡（文件名/版本/大小/系统要求/资产直链/Release 链接/SHA-256 与复制按钮）全部指向 `v1.9.3-preview` 的 `Lijie-1.9.3-preview.apk`（10,297,611 字节，约 9.82 MB；SHA-256 `0CB2ADE46EA55545A722AC076B6D6677F63166B8BFFED2EDA07CB232F70ECF90`）；
  - 中英双语更新：Android 简介（桌面版风格 Ivory/Default、衬线标题、自绘图标与底栏、单列发现「推荐/基础卡/收藏」、学习这张卡与分享图、云图缩放、不强调 AI）、版本行/首屏版本、预览版安装说明（1.9.3 改动 + 1.9.1 等待/429 提示）、旧版数据说明（1.9.3 与 1.3.0 及 1.4–1.9.2 预览版同签名、旧本机发布标记自动清理）、OSS 与页脚 Android Release 链接；
  - Windows 下载卡与版本（v0.11.0-unofficial.1）、功能卡（8）、截图（桌面 6 + Android 12，仍为 1.3.0 时期）、FAQ（11）本次未改；`sitemap.xml` lastmod 保持 2026-12-30；下载仍为 GitHub 预发布，GitHub latest 仍为稳定版 v1.3.0。
- **GitHub 预发布**：`v1.9.3-preview`（release id `503885646`，`draft=false`、`prerelease=true`、`make_latest=false`，target `23f372cb0896709c74ce8d9406026a7ddc52816c`）；资产 `Lijie-1.9.3-preview.apk`（10,297,611 字节；GitHub digest `sha256:0cb2ade46ea55545a722ac076b6d6677f63166b8bffed2eda07cb232f70ecf90`）与 `SHA256SUMS.txt`（91 字节；digest `sha256:7494beb0a2820d51b528d1950315302a975c8d72c57668ff09bcf4b00fd4d455`）；公开下载完整实测字节/SHA 一致；Android 发布提交 `23f372cb…`（树 `2f1eb1b9…`）。
- **线上浏览器复验（2026-12-30，发布后）**：`https://m-y-chen.github.io/` 实测 **29/29 检查通过**（`site-review/verify-v0193.mjs`；Chrome 无头，桌面 1440×900 + 移动 390×844，中英双语）：
  - 中文/English 首屏版本均显示 Android `1.9.3-preview`（预览版）；Android CTA 与下载按钮 href 均指向 `v1.9.3-preview/Lijie-1.9.3-preview.apk`；
  - Android 卡徽标（预览版/Preview）、文件名、版本、大小（约 9.82 MB / 10,297,611）、系统要求、SHA-256 与复制按钮 `data-copy` 一致；三张下载卡与 Windows 文件名/大小不变；
  - 安装说明 6 条（含 1.9.3-preview 预览版说明、免费体验默认、旧版数据提示）；功能卡 8 张、FAQ 11 条未回退；
  - 1440 桌面与 390 移动端无横向溢出；无 page/console error、无失败请求、无意外 4xx/5xx；线上自定义 404 正常；
  - 资产直链 Range 请求：APK `206`、`Content-Range: bytes 0-0/10297611`；`SHA256SUMS.txt` `206`、`bytes 0-0/91`；
  - 证据与截图：`site-review-v0193/live/verify.json`、`verify.log`、`desktop-zh-hero.png`、`desktop-zh-download.png`、`desktop-en-hero.png`、`desktop-en-download.png`、`mobile-zh-hero.png`、`mobile-zh-download.png`；本地检查 26/28 在 `site-review-v0193/local/`（两项失败均为 Node 对 GitHub 资产的偶发连接，线上 Range 206 通过）。
- **发布提交**：站点页面提交 `82cf967dee15f2886deee708b9f3881fbce63631` → 远程 `890b1ef109407325390283d79489a018d6fa7afc`（树 `fd0a8d68bb4c5bf83da76b880b44b8f232f62227`，与本地一致；API 推送，共 2 个文件变更）；本 README 验收记录的后续提交不改变页面内容。
- **未在本次验收中覆盖 / 注意**：视觉改版/去 AI/云图缩放的实机细节与截图见 Android 仓库 `docs/PREVIEW_1.9.3.md` 与 `F:\Study\qingxue-work\free-llm\PREVIEW-1.9.3-NOTES.md`；官网功能卡、截图与品牌仍为 1.3.0 / LearnHarness 旧品牌时期内容；未重拍 1.9 截图；未在微信/小红书等第三方 App 内实测分享接收（系统分享面板与 Ivory 分享 PNG 已在模拟器验证）；云图双指缩放由 Robolectric 手势测试覆盖，模拟器未注入多点触控；APK 仍托管在 GitHub Releases（预发布），未把 10MB APK 提交到 Pages 仓库。

### 历史验收记录（2026-12-30，Android v1.9.2-preview 上架：卡片学习、按需 AI、图片分享、顶栏精简）

- 发布 `v1.9.2-preview`（release id `503782095`，target `e59e70b6565f5d3ea0ac78376c05ec74f697172a`；APK 10,248,459 字节；SHA-256 `7D6F238B08836948975B6A4382B46C34138AA1E8FE2A9CB11A276C930A147F3F`）；页面提交 `6a31344c700ecd40d9d2a314a691d080fe224377`；线上复验 29/29（`site-review-v0192/live/`）；本地 27/28（GitHub 资产偶发连接）；Android 说明见 `docs/PREVIEW_1.9.2.md`。
### 历史验收记录（2026-12-30，Android v1.9.1-preview 免费 GLM 发现卡修复）

- **本次变更**：官网 Android 下载从 1.9.0-preview 切换为 **1.9.1-preview**（修复免费 GLM 生成发现卡慢/失败）：
  - 首屏 Android CTA、下载区版本行、Android 下载卡（文件名/版本/大小/系统要求/资产直链/Release 链接/SHA-256 与复制按钮）全部指向 `v1.9.1-preview` 的 `Lijie-1.9.1-preview.apk`（10,232,075 字节，约 9.76 MB；SHA-256 `29DE0E47F5AB6C9E35C632443E427314E0897A1DA0F2D84C4C0E85C645A14525`）；
  - 中英双语更新：Android 简介（加入 1.9.1 免费 GLM 修复）、版本行/首屏版本、预览版安装说明（免费体验约 30–60 秒、Pro 约 45–60 秒、可能排队/偶发 429、失败保留旧卡可重试、只有 1.9.1+ 含修复）、旧版数据说明（1.9.1 与 1.3.0 及 1.4–1.9 预览版同签名）、OSS 与页脚 Android Release 链接；
  - Windows 下载卡与版本（v0.11.0-unofficial.1）、功能卡（8）、截图（桌面 6 + Android 12，仍为 1.3.0 时期）、FAQ（11）本次未改；`sitemap.xml` lastmod 保持 2026-12-30；下载仍为 GitHub 预发布，GitHub latest 仍为稳定版 v1.3.0。
- **GitHub 预发布**：`v1.9.1-preview`（release id `503549670`，`draft=false`、`prerelease=true`、`make_latest=false`，target `4f1819af6798b8d1c12ff05b09b1adc3caa71928`）；资产 `Lijie-1.9.1-preview.apk`（10,232,075 字节；GitHub digest `sha256:29de0e47f5ab6c9e35c632443e427314e0897a1da0f2d84c4c0e85c645a14525`）与 `SHA256SUMS.txt`（91 字节）；公开下载完整实测字节/摘要一致；Android 文档同步推送（远程 main `4f1819af…`，树 `dd85d3e0…`，与本地 0 差异）。
- **线上浏览器复验（2026-12-30，发布后）**：`https://m-y-chen.github.io/` 实测 **29/29 检查通过**（`site-review/verify-v0191.mjs`；Chrome 无头，桌面 1440×900 + 移动 390×844，中英双语）：
  - 中文/English 首屏版本均显示 Android `1.9.1-preview`（预览版）；Android CTA 与下载按钮 href 均指向 `v1.9.1-preview/Lijie-1.9.1-preview.apk`；
  - Android 卡徽标（预览版/Preview）、文件名、版本、大小（约 9.76 MB / 10,232,075）、系统要求、SHA-256 与复制按钮 `data-copy` 一致；三张下载卡与 Windows 文件名/大小不变；
  - 安装说明 6 条（含 1.9.1-preview 预览版说明、免费体验默认、旧版数据提示）；功能卡 8 张、FAQ 11 条未回退；
  - 1440 桌面与 390 移动端无横向溢出；无 page/console error、无失败请求、无意外 4xx/5xx；线上自定义 404 正常；
  - 资产直链 Range 请求：APK `206`、`Content-Range: bytes 0-0/10232075`；`SHA256SUMS.txt` `206`、`bytes 0-0/91`；
  - 证据与截图：`site-review-v0191/live/verify.json`、`desktop-zh-hero.png`、`desktop-zh-download.png`、`desktop-en-hero.png`、`desktop-en-download.png`、`mobile-zh-hero.png`、`mobile-zh-download.png`；本地检查 28/28 在 `site-review-v0191/local/`（本地不含 404 检查）。
- **发布提交**：站点页面提交 `0e5406b3fb72ee8e4d355762195edd23c94582be` → 远程 `0fdef01c1cba683ffca7e8ac820ed1d85881d2e8`（树 `81e547545c0cfe123589982a2777cb53ed59b136`，与本地一致；API 推送，共 2 个文件变更）；本 README 验收记录的后续提交不改变页面内容。
- **未在本次验收中覆盖 / 注意**：官网功能卡、截图与品牌仍为 1.3.0 / LearnHarness 旧品牌时期内容（本次只更新 Android 下载与 1.9.1 修复说明）；未重拍 1.9 截图；免费 GLM 的速度/429/格式异常属上游限制（App 1.9.1 已关闭思考并加容错）；APK 仍托管在 GitHub Releases（预发布），未把 10MB APK 提交到 Pages 仓库。

### 历史验收记录（2026-12-30，Android v1.9.0-preview 首次上架）

- **本次变更**：官网 Android 下载从稳定版 1.3.0 切换为 **1.9.0-preview 预览版**，并新增「预览版」徽标与安装说明：
  - 首屏 Android CTA、下载区版本行、Android 下载卡（文件名/版本/大小/系统要求/资产直链/Release 链接/SHA-256 与复制按钮）全部指向 `v1.9.0-preview` 的 `Lijie-1.9.0-preview.apk`（10,232,075 字节，约 9.76 MB；SHA-256 `6FC5BC693B38D7764E6CD91439CD2CA23B1CD10DB8E8049451EC248D3FE1FB35`）；
  - 中英双语更新：`hero.ctaAndroid`、`hero.versions`、`download.versionLine`、`download.android.desc`、`download.android.size`、`download.android.cta`、`download.noteOld.body`、`oss.docAndroidRelease`，新增 `download.preview`、`download.notePreview.title/body`；
  - Android 卡简介更新为 1.9 功能（AI 根据知识云图生成发现卡、知识云图/框图、三主入口，保留题卡/要点/语音/免费体验）；安装说明由 5 条增至 **6 条**（新增「1.9.0-preview 是预览版」：说明 AI 自动生成/换一批会消耗当前老师 1 次请求、Pro 一批约 45–60 秒需保持前台、AI 内容仅供参考、失败保留旧卡/基础卡、稳定版 1.3.0 仍在 Releases）；
  - `oss` 与页脚 Android Release 链接更新为 `v1.9.0-preview`；旧版数据说明更新为「1.9.0-preview 与 1.3.0 及 1.4–1.8 预览版同一 applicationId/签名可覆盖安装，升级前核对 SHA 并备份；稳定版 1.3.0 仍在 Releases」；
  - Windows 下载卡与版本（v0.11.0-unofficial.1）不变；功能卡（8 张）、截图（桌面 6 + Android 12，仍为 1.3.0 时期画面）、FAQ（11 条）本次未改；`sitemap.xml` lastmod → 2026-12-30；下载改为 GitHub **预发布**（prerelease；GitHub 的 latest 仍指向稳定版 v1.3.0）。
- **GitHub 预发布**：`v1.9.0-preview`（release id `503498139`，`draft=false`、`prerelease=true`、`make_latest=false`，target `072c4a1e70cbbf139f7abe660d9d9a97903c5320`）；资产 `Lijie-1.9.0-preview.apk`（10,232,075 字节；GitHub digest `sha256:6fc5bc693b38d7764e6cd91439cd2ca23b1cd10db8e8049451ec248d3fe1fb35`）与 `SHA256SUMS.txt`（91 字节，内容 `6FC5BC…FB35 *Lijie-1.9.0-preview.apk`）；Release 说明见仓库外 `RELEASE_NOTES-android-1.9.0-preview.md`。公开直链下载实测：HTTP 200、10,232,075 字节、SHA-256 与页面/资产摘要逐字一致；`releases/latest` 仍为 v1.3.0。
- **线上浏览器复验（2026-12-30，发布后）**：`https://m-y-chen.github.io/` 实测 **29/29 检查通过**（`site-review/verify-v019.mjs`；Chrome 无头，桌面 1440×900 + 移动 390×844，中英双语）：
  - 中文/English 首屏版本均显示 Android `1.9.0-preview`（预览版）；Android CTA 与下载按钮 href 均指向 `v1.9.0-preview/Lijie-1.9.0-preview.apk`；
  - Android 卡徽标（预览版/Preview）、文件名、版本、大小（约 9.76 MB / 10,232,075）、系统要求、SHA-256 与复制按钮 `data-copy` 一致；三张下载卡与 Windows 文件名/大小不变；
  - 安装说明 6 条（含 1.9.0-preview 预览版说明、免费体验默认、旧版数据提示）；功能卡 8 张、FAQ 11 条未回退；
  - 1440 桌面与 390 移动端无横向溢出；无 page/console error、无失败请求、无意外 4xx/5xx；线上自定义 404 正常；
  - 资产直链 Range 请求：APK `206`、`Content-Range: bytes 0-0/10232075`；`SHA256SUMS.txt` `206`、`bytes 0-0/91`；
  - 证据与截图：`site-review-v019/live/verify.json`、`desktop-zh-hero.png`、`desktop-zh-download.png`、`desktop-en-hero.png`、`desktop-en-download.png`、`mobile-zh-hero.png`、`mobile-zh-download.png`；本地检查截图/证据在 `site-review-v019/local/`（本地页面检查通过；Node 对 GitHub APK 的 Range 探测在本地运行时偶发 fetch 失败，部署后线上复验通过，另以 PowerShell 完整下载校验 SHA-256 通过）。
- **发布提交**：站点页面提交 `fb681246d0c30af03b0adcebd8c83818ed6fc591` → 远程 `146d90e723780364cb9e8b3dbf687478803e7f9c`（树 `c487d2e5fdf29c7004bfee63a1caa3518bdef66c`，与本地一致；API 推送，共 4 个文件变更）；本 README 验收记录的后续提交不改变页面内容。
- **未在本次验收中覆盖 / 注意**：站点功能卡、截图与大部分功能/FAQ 文案仍是 1.3.0 时期的内容（本次只上架 APK/下载/预览说明与版本信息）；未重拍 1.9 AI 发现/云图截图；未做登录/注册真实账号流程（未改账号脚本/表单）；APK 仍托管在 GitHub Releases（预发布），未把 10MB APK 直接提交到 Pages 仓库；`SHA256SUMS.txt` 是 GitHub 资产，不是页面直链。

### 历史验收记录（2026-12-29，v0.11.0-unofficial.1 / v1.3.0）

- **本次变更**：默认免费体验上线——功能一览新增「默认免费体验，无需 Key」卡片，功能卡由 7 张增至 **8 张**；Android 首页截图换为 1.3.0 全新安装实拍（顶部免费体验提示）；下载区更新为 Windows v0.11.0-unofficial.1 与 Android v1.3.0（新大小/SHA-256/直链）；新增安装说明「免费体验（默认，发布者代理）」；FAQ 新增第 11 问（免费体验是什么、限额、隐私与无需登录/Key）；Hero、meta、特性、FAQ q4/q5/q6、隐私说明（p6 免费体验数据边界）、使用条款（t6）、页脚/OSS Release 链接同步；保留「已有自己的 Key/订阅/自定义端点不会被切换」与「云端会话只读」等既有口径。
- **本地自动化**（`site-review/accept-ui-v011.mjs`，静态服务 `127.0.0.1:4173`，Chrome 无头，真实浏览器）：**277 项检查全部通过（0 fail）**。覆盖中英双语 i18n、8 张功能卡、18 张截图与懒加载、Tab 计数（Desktop 6 / Android 12）、5 条安装说明、11 条 FAQ、下载文件名/字节数/SHA-256/复制按钮、三个 Release 直链与发布链接、Lightbox（当前组 1/12、1/6，键盘 ← → / Home / End / Esc、焦点回收、原图链接）、CSP、无横向溢出、移动端 390×844、隐私/条款、404、减少动画等；新增免费体验专项检查（中英 feature/hero/meta/FAQ/隐私/安装说明/截图标题/Android 首页加载）。证据：`site-review-v011/ui-acceptance.json` 与截图。
- **Release 资产核对**：GitHub Release API 与页面一致——Windows `v0.11.0-unofficial.1`：`LearnHarness-unofficial-0.11.0-x64-setup.exe`（183,424,712 字节；SHA-256 `582C4DD1E40FAE35738AB438AB2D0E5BFDCC7B93354B71576211450399518950`，GitHub digest 一致）、`LearnHarness-unofficial-0.11.0-win-x64-portable.zip`（239,968,606 字节；`14D27A49B05FA85B95BD9B46398CA76F8CE23F2601F3B37D9D1059D0E07FE472`）、`SHA256SUMS.txt`（229 字节）；Android `v1.3.0`：`LearnHarness-unofficial-1.3.0-release.apk`（9,583,512 字节；`460C1B6E6EBE324C23CD52F046CBB4D4E1B0D8C2A6F79743B2C9F32886AC3F99`）、`SHA256SUMS.txt`（108 字节）。全部 `state=uploaded`，大小/SHA-256 与页面、README、发布说明一致。
- **外链巡检**：页面全部 16 个外链（仓库、README、docs、Releases、三个资产直链、上游仓库、Issue、free-tier 文档）最终 **16/16 通过**（三个 Release 资产 GET Range 0-0 返回 206，`Content-Range` 总字节数 183,424,712 / 239,968,606 / 9,583,512 与页面一致）；证据 `site-review-v011/link-check.json`。检查中 GitHub 对 `docs/free-tier.md` 页面短暂返回 429，重试后 200。
- **线上复验（2026-12-29，发布后）**：`https://m-y-chen.github.io/` 实测 **31/31 检查通过**（`site-review/live-verify-v011.mjs`）：当前版本 `Windows 0.11.0-unofficial.1 · Android 1.3.0`、8 张功能卡（01「默认免费体验，无需 Key」）、11 条 FAQ（第 11 问免费体验）、5 条安装说明（含免费体验默认/发布者代理）、下载区文件名/大小/SHA-256 与 `SHA256SUMS.txt` 一致、Android 首页新截图（免费体验提示）加载正常、中/English 双语文案（hero/meta/feature/FAQ/隐私/条款）、移动端 390×844 无横向溢出、404 正常、控制台 0 error、无失败请求/4xx/5xx；三个资产直链 Range 请求返回 206 且总字节数正确（183,424,712 / 239,968,606 / 9,583,512）。截图与 JSON 证据在 `site-review-v011/live/`。
- **发布提交**：站点页面提交 `99122d172fa991fb27022f3dc8bd52c24bdb00d4`（线上复验所用；本 README 验收记录的后续提交不改变页面内容）；发布说明与资产见 GitHub Releases `v0.11.0-unofficial.1` / `v1.3.0`。
- **未在本次浏览器验收中覆盖**：登录/注册真实账号流程（未改账号脚本/表单）、第三方字体/外部 CDN（站点无）、真实邮件与删除账号接口（站点无）。

### 历史验收记录（2026-12-29，v0.10.0-unofficial.1 / v1.2.0）

- **本次变更**：功能一览新增「出题设置与 FSRS-6 复习提醒」卡片；界面预览增加桌面复习中心 1 张与 Android 复习中心/复习会话/自评/通知 4 张，共 **18 张实拍（桌面 6 + Android 12）**；下载区更新为 Windows v0.10.0-unofficial.1 与 Android v1.2.0；功能/FAQ 文案补充复习计划、自评记录与设置跨端同步，并保留“云端会话只读”的准确表述。
- **本地自动化**（`site-review/accept-ui-v010.mjs`，静态服务 `127.0.0.1:4173`，Chrome 无头，真实浏览器）：**253 项检查全部通过（0 fail）**。覆盖中英双语 i18n、7 张功能卡、18 张截图与懒加载、Tab 计数（Desktop 6 / Android 12）、下载文件名/字节数/SHA-256/复制按钮、三个 Release 直链与发布链接、Lightbox（当前组 1/12、1/6，键盘 ← → / Home / End / Esc、焦点回收、原图链接）、CSP、无横向溢出、移动端 390×844、FAQ、隐私、无未翻译中文与 console error 等；证据与截图在仓库外 `site-review-v010/`（`ui-acceptance.json` 等）。
- **Release 资产核对**：GitHub Release API 与页面一致——Windows `v0.10.0-unofficial.1`：`LearnHarness-unofficial-0.10.0-x64-setup.exe`（183,128,836 字节；SHA-256 `765B13486A19C233CBAF79B1E55EF3074EFB619838616AE603288306832091B2`）、`LearnHarness-unofficial-0.10.0-win-x64-portable.zip`（239,631,429 字节；`88EC31AA2A14EB56F35CA23C69907BBEA80F9957D1EFD7DDEFA36F372CFD22C0`）；Android `v1.2.0`：`LearnHarness-unofficial-1.2.0-release.apk`（9,604,191 字节；`509AD7CB0B44A15172088340C88AA91E3888992AFF3190F5C88EC0C72489F79F`）。三个资产直链 Range 探测均为 HTTP 206，`Content-Range` 字节总数与上述一致，SHA256SUMS.txt 已随 Release 上传。
- **外链巡检**：页面全部 15 个外链（仓库、README、docs、Releases、三个资产直链、上游仓库、Issue）HTTP 200/206，**15/15 通过**；证据 `site-review-v010/link-check.json`。
- **截图数据说明**：桌面复习中心与 Android 复习/自评/通知截图使用测试账号 D（`Qx Review D`）与本地 mock 模型（非真实模型）的一次性测试数据；Android 通知截图为系统通知栏实拍并裁切为应用通知卡片；真实邮箱在 Android 截图中已裁切/未显示。
- **线上复验（2026-12-29，发布后）**：`https://m-y-chen.github.io/` 实测显示当前版本 `Windows 0.10.0-unofficial.1 · Android 1.2.0`、7 张功能卡、18 张截图标题、下载区 3 组文件名/大小/SHA-256 与 `tab-count` 6/12 正确；中文/English 切换后 feature7 文案正常；桌面截图加载正常、Android 标签可切换且复习/自评/通知新截图渲染正常；页面无横向溢出，控制台 0 error、无 4xx/5xx 资源、无外部请求。截图与 JSON 证据在 `site-review-v010/live/`。
- **未在本次浏览器验收中覆盖**：登录/注册真实账号流程（沿用 2026-12-28 验收与现有 Supabase 配置，本次未改账号脚本/表单）、第三方字体/外部 CDN（站点无）、真实邮件与删除账号接口（站点无）。

### 上次验收记录（2026-12-28，v0.9.3-unofficial.1 / v1.1.0）

- 环境：本地 `python -m http.server 4173 --bind 127.0.0.1`；Windows Chrome（Puppeteer `puppeteer-core` 无头）；真实 Supabase 项目。
- **自动化检查：UI / 双语 / 可访问性 / 交互 / 响应式 / 404 共 253 项，全部通过；账号与错误分支共 70 项，全部通过。**
- 桌面 1440×900 / 移动 390×844：无 console error/warning、无本地资源 404、无外部请求、无横向溢出；320 / 768 / 1024 / 1920 宽度亦无溢出；截图见维护者验收目录（不随站点发布）。
- 中英切换与持久化、title/html lang/meta、错误提示切换、移动菜单、Tab、Lightbox、FAQ、复制 SHA、下载链接核对、外部链接巡检均通过；英文界面可见文本与 `aria-label`/`alt`/`placeholder` 无未翻译中文（仅保留语言按钮的「中文」标签；截图原图与 `<noscript>` 双语块除外）。
- 真实账号（真实 Supabase 项目）：
  - 账号 C：错误密码（中/英）→ 友好错误且不登录；正确登录 → 显示 Supabase profiles 返回的昵称/邮箱 → 刷新保持 → 通过缩短 `expires_at` 触发 refresh token 刷新并保持登录 → 模拟 logout 请求失败时仍清除本地会话并显示已退出；退出后刷新保持未登录。
  - 新注册测试账号（记录在站点之外的维护者 `web-test-account.json`，不写入站点/仓库；实际注册只执行 1 次）：注册 → 自动登录并显示昵称/邮箱（截图与证据保留在验收目录）→ 退出 → 同邮箱登录 → 刷新保持 → 再次退出；另在独立浏览器上下文通过篡改 refresh token 验证过期清理：refresh 返回 4xx、本地会话清除、显示“登录状态已过期，请重新登录。”并回到未登录。未批量注册、未创建第二个测试账号。
  - 前端校验：昵称 1–60、邮箱格式、密码 ≥6、两次一致、同意条款、honeypot（不发送请求）、Tab 键盘切换、密码显示/隐藏；均为真实浏览器操作。
  - 错误映射（模拟响应，无真实垃圾请求）：已注册、弱密码、注册关闭、邮箱未验证、频率限制、503、网络失败均显示对应双语提示；“未来开启 Confirm email”的无 session 注册响应显示“账号已创建。请查收邮件验证后登录。”并切回登录表单（非错误）。
  - 说明：负向真实测试（错误密码、无效 refresh）会让 Chrome 自动在控制台记录对应的 `Failed to load resource: ... 400` 网络日志；这是浏览器对预期 4xx 的网络日志，不是站点脚本错误。正向流程与模拟分支均零 console error / warning / pageerror。账号验收报告把这类预期网络日志单独归类并保留。
- 下载资产/Release/仓库/文档/许可等外链：15/15 通过（`link-check.json`）。页面链接均 200；三个 Release 资产直链返回 206（Range 0-0），`Content-Range` 字节总数分别为 182,372,158 / 239,499,556 / 9,337,761，与页面一致。GitHub 页面可能因限流暂时返回 429，本验收时均成功。
- 维护者的自动化验收脚本（`accept-registration.mjs`、`accept-ui.mjs`、`accept-auth.mjs`）与截图/JSON 证据保留在站点目录之外（`site-review`）；站点目录本身不含测试凭据、测试账号或内部脚本。

> 维护者注意：验收脚本读取本地 `e2e-accounts.json` / `web-test-account.json` 时，不要把密码、token 输出到日志；测试结束后在 Supabase 后台清理一次性账号。上线后请用新的测试账号在 `https://m-y-chen.github.io/` 上复测一次生产 CORS/HTTPS。

---

## 已知限制

- Windows 构建未签名，可能触发 SmartScreen；macOS / Linux 未提供构建。Android APK 需允许未知来源；Android 不内置本地语音模型，真实 DeepSeek 云端 ASR 与真机录音尚未在真实环境验证（见应用 README 与页面 FAQ）。
- 账号：无邮箱验证、无自助找回密码、无修改密码、无注销/删除；跨端云端会话只读，复习计划/自评记录/复习设置可在 Windows 与 Android 间同步；无多标签页会话同步；`profiles` 读取失败时回退显示缓存昵称。
- 后端面向发布者自己与少数朋友：不承诺 SLA、容量、长期保留；请勿存放敏感或必须长期保存的资料。页面已明确告知。
- 旧版 Android v1.0.0 / 更早桌面中文版数据不自动迁移；Windows 安装包与便携版功能相同但路径不同。
- 默认免费体验由发布者自费提供（非上游官方服务、不承诺 SLA）；当前经发布者 Supabase 代理转发给智谱 GLM-4.5-Flash，按设备/IP/全局每日限额（50/150/1000 次模型请求，北京时间）；代理不保存对话正文，但上游会收到完整上下文。额度用尽可等次日或改用自带 Key；已有自己 Key/订阅/自定义端点不会被切换；同账号设备同步可能共享同一安装 ID 的设备限额。
- 截图来自测试构建的一次性测试账号与演示数据（保险库为假 Key），真实邮箱已在 Android 截图中裁切；不代表生产用户数据。
- 站点是纯静态双语页，SEO 只有单一 URL；英文通过 `?lang=en` 参数 + JS 切换提供，`hreflang` 已声明，但部分搜索引擎可能只索引默认中文内容。需要严格双语独立 URL 时应拆分为 `/en/` 页面（本次未做）。
- 未设置自定义 HTTP 安全响应头（GitHub Pages 不支持为静态站点自定义响应头）；已通过 `<meta>` 设置 CSP 与 referrer policy；如未来托管到可配置 header 的平台，建议补充 `X-Content-Type-Options: nosniff`、`Referrer-Policy`、`Permissions-Policy`、HSTS 等。
- 无 Service Worker / 离线缓存；无 PWA 安装提示（仅 webmanifest）。
- 语言切换依赖 JS；禁用 JS 时页面显示默认中文静态内容（账号功能不可用并由 `<noscript>` 提示）。
- 站点不收集 API Key、同步口令、手机号或学习数据；App 默认免费体验的代理/上游处理发生在 App 与发布者 Supabase 项目之间，页面 FAQ 第 11 问与隐私说明已披露；若未来产品需求引入新的数据收集，需重新做隐私评估与页面更新，不可直接复用当前文案。

---

## 许可与署名

- **许可证**：[GNU AGPL-3.0](LICENSE)（AGPL-3.0-only；`LICENSE` 原样复制自桌面仓库）。桌面端与 Android 端均以 AGPL-3.0 发布；本二创版的修改与新增内容同样遵循 AGPL-3.0。分发修改版本时须履行相应义务（包括向网络用户提供对应源代码等）。
- **上游致谢**：教学理念、产品结构与原始代码来自 **Amos Blomqvist** 的开源项目 [LearnHarness](https://github.com/amosblomqvist/learnharness)。**LearnHarness 非官方二创版** 是基于 LearnHarness（AGPL-3.0）的独立衍生作品，**非官方，不受上游项目背书**；上游名称、螺旋图标与官方发布归其作者所有，本作不声称与其存在关联。
- **品牌资产**：图标为恢复的上游原版 LearnHarness 螺旋，并叠加琥珀色「非官方」角标；README banner 来自上游仓库（本页未直接使用 banner，采用应用实拍与自绘 OG 封面）。旧「打开的书 + 星」图标已废弃。
- **第三方组件**：桌面端/Android 端及其插件、模型、语音组件等的第三方许可声明见对应仓库的 `docs/licenses/` 等文档；上游保留的版权与许可声明继续有效。
- 本网站用于介绍本二创版；上游名称、螺旋图标及截图中的第三方组件归其各自权利人所有。
- 问题反馈：请在本二创版桌面仓库的 [Issues](https://github.com/M-Y-chen/learnharness/issues) 提交；上游的官方支持渠道请前往上游项目。

---

## 维护清单（发布前）

- [x] 站点文件已推送至 `M-Y-chen/m-y-chen.github.io` `main`（2026-12-28；GitHub Pages 已启用：branch `main`、`/` root、legacy build、HTTPS enforced），未带入任何测试凭据/内部文件；`.nojekyll` 存在。
- [x] 页面三组 SHA、大小、版本、文件名与最新 GitHub Release 一致；15/15 外链通过；三个资产直链 Range 校验字节数一致。
- [x] 生产域名验证（2026-12-28，lead）：`https://m-y-chen.github.io/` 真实浏览器 **32/32** 项通过——中文默认/EN 切换/`?lang=en`、三个下载直链、三仓库与上游链接、移动端 390 无横向溢出、自定义 404、控制台/资源零错误；账号 C 登录（profiles 昵称/邮箱）→ 刷新保持 → 退出；用本地真实注册的一次性账号 `Qx Web e62c` 在线上登录成功并显示 profiles 昵称 → 退出。真实注册请求在本地 `http://127.0.0.1:4173` 对同一项目执行（200、自动登录、profiles 昵称/邮箱、退出/重登/刷新保持）；为避免产生额外垃圾账号，未在生产域名再次 POST /auth/v1/signup（登录/退出/refresh/profiles 已在线上验证，同一 CORS 与 Supabase 端点）。证据：`F:\Study\qingxue-work\site-review\live\live-verify.json`。
- [x] 中英两种语言、1440 桌面与 390 手机（另测 320）、404 页面、`?lang=en` 均正常；生产与本地控制台/资源零错误（本地 UI 253/253、auth 70/70）。
- [x] 当前版本/截图/文案/OG 图已与 2026-12-28 发布同步；后续更新按本清单执行。
- [x] 当前 Supabase 配置仅含 Project URL + publishable key（`config.js` 两项公开值）；CORS/Confirm email（关闭）/profiles RLS/触发器已由真实注册与线上登录验证；未写入任何 privilege key。
- [ ] 清理验收测试账号：`qx-web-e62c5d55@example.com`（昵称 `Qx Web e62c`，见仓库外 `web-test-account.json`，未入库），以及既有 `qx-e2e-*` / `qx-ui-*` / `qx-cross-*` 测试账号；需项目管理员在 Supabase Dashboard → Authentication → Users 手动删除（无 service_role），完成后可勾选。

最后更新：2027-01-02（Android 2.0.0-preview 发布并完成生产验证；此前 1.9.6、1.9.5 与 2026-12-28 记录保留）
