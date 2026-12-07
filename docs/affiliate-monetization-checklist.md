# 16 平台 Affiliate 变现与热更新配置指南

> 适用版本：CreatorFeeCalc v2.0（生产提交 `4735987`）
> 相关文件：[`public/tracking.json`](../public/tracking.json)、[`src/lib/analytics.tsx`](../src/lib/analytics.tsx)
> 原则：**只填入真实申请到的返佣链接，绝不填虚构 / 占位返佣码**。不确定的佣金信息一律以对应平台后台条款为准。

---

## 1. 工作原理（读一次就够）

`src/lib/analytics.tsx` 中的 `<AnalyticsAndAffiliates />` 挂在根 `layout.tsx` 上，每次页面加载时：

1. 以 `cache: "no-store"` 请求 `/tracking.json?t=<时间戳>`（绕过浏览器与 CDN 缓存），结果存到 `window.__cfcTracking`。
2. 按 `analytics` 字段注入 GA4 / GTM（`gaMeasurementId` / `gtmContainerId`）与 Microsoft Clarity（`clarityProjectId`）。
3. 调用 `applyAffiliateRewrites()`：扫描页面中所有 `a[target="_blank"]` 链接，按 **原始 href 的域名** 识别平台：

   | 域名包含 | 槽位 key | 域名包含 | 槽位 key |
   | --- | --- | --- | --- |
   | `creem.io` | `creem` | `payhip.com` | `payhip` |
   | `dodopayments.com` | `dodo` | `whop.com` | `whop` |
   | `paddle.com` | `paddle` | `buymeacoffee.com` | `buymeacoffee` |
   | `polar.sh` | `polar` | `ko-fi.com` | `kofi` |
   | `lemonsqueezy.com` | `lemon-squeezy` | `patreon.com` | `patreon` |
   | `gumroad.com` | `gumroad` | `substack.com` | `substack` |
   | `stan.store` | `stan-store` | `stripe.com` | `stripe` |
   | `paypal.com` | `paypal` | `wise.com` / `partnerize.com` | `wise` |

   - 槽位值是以 `http://` 或 `https://` 开头的非空字符串 → `href` 替换为返佣链接，`rel="noopener noreferrer sponsored"`，并加 `data-affiliate="1"`。
   - 槽位为空 `""` 或格式非法 → 保持官方原链接，`rel="noopener noreferrer"`（不带 `sponsored`）。
   - 原始链接保存在 `data-orig-href`，所以把槽位清空后再刷新即可回退到官方链接。
4. `MutationObserver` 监听 DOM 变化（切换平台、展开对比表等），新渲染出的链接会自动被同样改写；客户端路由切换时也会重新执行。
5. 全局 `click` 捕获监听：点击任何识别到平台的外链时发送 `outbound_click` 事件，参数 `plat=<槽位 key>`、`aff=1|0`（是否走了返佣链接），同时转发给 GA4（`gtag('event','outbound_click',…)`）、Clarity（`clarity('event',…)` + `set last_partner_click`）以及第一方 Beacon（默认 `/api/event`，`navigator.sendBeacon`，无 Cookie、不含用户输入的金额）。

> [!NOTE]
> 15 个计算器平台 + Wise，共 16 个槽位。Wise 链接只在 Hub 比较器里选择 **非 USD 收款币种** 时出现（FX 提示条 “Wise Business”）。
> `public/rates.json` 里可覆盖各平台 `officialUrl`；只要覆盖后的链接仍在上表域名下，返佣替换照常生效。

---

## 2. 优先申请：Top 4 高佣金渠道

| 优先级 | 平台（槽位） | 计划 / 入口 | 佣金（申请时以后台条款为准） | 备注 |
| --- | --- | --- | --- | --- |
| 1 | Payhip（`payhip`） | Payhip Partner Program：<https://payhip.com/partner-program> | **50% 终身持续分佣**（按 Payhip 从被推荐卖家处获得的收入计） | 无需自己开店即可加入；公开资料显示 PayPal 月结、$50 起付 |
| 2 | Whop（`whop`） | Whop Partners（Whop 后台 → Affiliates / Partners） | **约 25%~30% 平台毛利**（Whop 从被推荐商家处获得的收入） | 注意区分「推广 Whop 平台」与「推广某个具体 whop 商品」两套规则，我们要的是前者 |
| 3 | Stan Store（`stan-store`） | Stan Referral（Stan 后台 → Referrals） | **20% 持续分佣**（被推荐创作者的订阅费） | 公开资料显示禁止付费广告投放，仅允许自然内容推广 |
| 4 | Wise（`wise`） | Wise Affiliate Program（Partnerize 网络） | **个人账户约 £10 / 商业账户约 £50**（按新开户计，实际以 Partnerize 合同为准） | 生成的 Partnerize 追踪链接域名 `partnerize.com` 或 `wise.com` 均会被识别为 `wise` |

---

## 3. 其余 12 个平台现状备注

> 以下为截至本文撰写时的调研状态，**未核实的佣金比例一律不写数字**。申请前请到官网确认，确认后可回来更新本表。

| 平台（槽位） | 现状 | 建议 |
| --- | --- | --- |
| Creem（`creem`） | 后台有面向商家的 Affiliate Hub（用于商家自己的商品）；是否有推荐 Creem 平台本身的分佣计划 **未确认** | 联系 Creem 官方询问平台推荐计划 |
| Dodo Payments（`dodo`） | 官网提到合作伙伴 / Partner 计划；佣金结构 **未确认** | 申请后按合同填写 |
| Paddle（`paddle`） | 官方 Partner Program 主要面向代理商 / 投资机构 / 技术集成方；面向个人站长的现金返佣 **未确认** | 低优先级 |
| Polar（`polar`） | 未发现官方平台级推荐返佣计划（商家侧通常接第三方联盟工具） | 暂留空 |
| Lemon Squeezy（`lemon-squeezy`） | 商家侧内置联盟功能；平台级推荐计划现状 **未确认**；站内已标注其业务收缩（sunset）风险 | 暂留空，不建议主推 |
| Gumroad（`gumroad`） | 联盟功能为「创作者给自己商品设置分佣」；推荐 Gumroad 平台本身的返佣 **未确认** | 暂留空 |
| Buy Me a Coffee（`buymeacoffee`） | 后台有 “Refer a Creator” 推荐链接；奖励形式与金额 **未确认** | 可先拿到推荐链接，确认奖励后再上线 |
| Ko-fi（`kofi`） | 公开信息为 Ambassador（大使）社区计划，非常规现金分佣 | 暂留空 |
| Patreon（`patreon`） | 当前是否开放推荐返佣 **未确认** | 暂留空 |
| Substack（`substack`） | 未发现面向第三方站点的平台级现金返佣计划 | 暂留空 |
| Stripe（`stripe`） | Stripe Partner Program 面向服务商 / 集成商，非常规站长返佣；现金佣金 **未确认** | 暂留空 |
| PayPal（`paypal`） | 未发现公开的个人站长平台返佣计划 | 暂留空 |

---

## 4. 拿到返佣链接 / 开通 Pro 结账或 Waitlist 后：0 构建热生效

1. **只改 `public/tracking.json`** 中对应槽位，例如：

   ```json
   {
     "version": "v1.3",
     "updatedAt": "2026-12-06",
     "waitlistEndpoint": "",
     "proCheckoutUrl": "",
     "affiliateUrls": {
       "payhip": "https://payhip.com/<你在 Payhip 后台拿到的真实推荐链接>",
       "whop": ""
     }
   }
   ```

   - **返佣链接（`affiliateUrls` 16 槽位）**：必须是完整的 `https://` 链接；未填槽位保持 `""`，页面静态输出默认仅带 `rel="noopener noreferrer"`（不提前加 `sponsored`），填入有效返佣链接后才自动打上 `rel="noopener noreferrer sponsored"` 与 `data-affiliate="1"`。
   - **Pro 报告直连结账（`proCheckoutUrl`）**：留空时点击「$9 年度税费与汇损报告」弹出早鸟登记弹窗；一旦在 Stripe / Creem / Paddle / Lemon Squeezy 建好 `$9` 结账页，把完整 `https://` 结账链接填进 `proCheckoutUrl`，点击按钮即直接跳转真实结账页并记录事件。
   - **早鸟留资接口（`waitlistEndpoint`）**：默认留空即自动 `POST /api/waitlist`（配合 `deploy/nginx/creatorfeecalc.conf` 在腾讯服务器零 Node 进程直接落盘 `/var/log/nginx/creatorfeecalc-waitlist.log` 返回 `204`）；也可随时改为任意外部 Form/Webhook URL（需返回 `2xx` 且允许 CORS）。
   - 保持 JSON 合法（可用 `node -e "JSON.parse(require('fs').readFileSync('public/tracking.json','utf8'))"` 校验），顺手把 `updatedAt` 改为当天 ISO 日期。
2. **同步到线上**：把同一份文件覆盖到服务器 `/var/www/creatorfeecalc/tracking.json`（静态站根目录）。前端每次加载都以 `no-store` + 时间戳请求该文件，**无需 `npm run build`、无需重新部署、无需清 CDN**，刷新页面即生效。
3. **提交 Git**：把 `public/tracking.json` 的改动走 PR 合入，保证仓库与线上一致（否则下次完整部署会被旧文件覆盖）。
4. **回滚**：把槽位改回 `""` 并同步线上即可，页面会自动恢复官方链接、去掉 `sponsored`。

> [!CAUTION]
> `tracking.json` 是公开静态文件，任何人都能访问。只能放公开的返佣链接和前端衡量 ID（GA4 / Clarity / GTM），**严禁放任何 API Key、Token、密码或后台凭据**。

---

## 5. 验收清单（DevTools / 第一方日志）

在线上（或本地 `npm run build` 后用任一静态服务器托管 `out/`）打开任一平台详情页，例如 `/payhip-fee-calculator`：

1. **配置已加载**：DevTools → Network 过滤 `tracking.json`，应看到 `200`；Console 执行 `window.__cfcTracking.affiliateUrls.payhip` 返回你填的链接。
2. **链接已替换**：Elements 中选中 Payhip 的官方链接按钮，确认：
   - `href` = 返佣链接；`data-orig-href` = 原官方链接；
   - `rel="noopener noreferrer sponsored"`；`data-affiliate="1"`；`data-partner="payhip"`。
   - Console 快速检查：`[...document.querySelectorAll('a[data-partner]')].map(a => [a.dataset.partner, a.rel, a.href])`
3. **未填槽位不受影响**：其他平台链接 `rel="noopener noreferrer"`，无 `data-affiliate`。
4. **出站点击埋点**：点击该链接（新标签页打开），Network 中应出现：
   - `/api/event?ev=outbound_click&p=…&lang=…&plat=payhip&aff=1`（类型 `ping` / `beacon`）；
   - 若 GA4 已加载：`google-analytics.com/g/collect…en=outbound_click`，或 GA4 → 实时报告 / DebugView 中看到 `outbound_click`，参数 `platform_id=payhip`、`is_affiliate=1`；
   - Clarity：会话中出现 `outbound_click` 智能事件及 `last_partner_click=payhip` 标签。
5. **第一方日志**：在服务器 Nginx access log 中搜索 `GET /api/event?ev=outbound_click`，按 `plat=` / `aff=` 统计点击量（具体日志路径以服务器 Nginx 配置为准）。
6. **移动端**：DevTools 切到 360px 宽度重复第 2、4 步，确认无横向滚动、链接可点。

---

## 6. 变更规范

- 不改动 `src/lib/fees.ts` 费率公式与 UI；返佣接入只动 `tracking.json`。
- 每次新增 / 修改返佣链接都在本文第 2、3 节更新状态与确认日期。
- 页脚已有「非官方关联 / 排名披露」文案（`footerNotAffiliated`、`footerRankingDisclosure`），上线返佣后无需额外改代码，但请确认隐私政策中的披露仍准确。
