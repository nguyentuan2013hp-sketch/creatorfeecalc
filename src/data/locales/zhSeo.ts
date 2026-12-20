import type { PlatformId } from "../../lib/fees.ts";
import type { SeoMetaContent } from "./types.ts";

export const ZH_PLATFORM_SEO: Record<PlatformId, SeoMetaContent> = {
  creem: {
    title: "Creem 费率计算器：3.9% + $0.40 MoR 实收与提现测算",
    description:
      "精确计算 Creem.io 的 3.9% + $0.40 全包一口价 MoR 净收入（无国际卡与订阅附加费），并可测算银行（1% 最低 $7）与 Polygon USDC（2%）提现费用。",
  },
  dodo: {
    title: "Dodo Payments 费率计算器：4% + $0.40 MoR 及附加费测算",
    description:
      "模拟 Dodo Payments 基础 4% + $0.40 MoR 费率，以及非美卡（+1.5%）、订阅（+0.5%）与 PayPal/BNPL（+3%）叠加后的真实净到手。",
  },
  paddle: {
    title: "Paddle 费率计算器：5% + $0.50 全包 MoR 净收入与汇损测算",
    description:
      "计算 Paddle 一口价 5% + $0.50 MoR 实收净收入（国际卡、PayPal 与订阅零附加费），支持估算非美元提现换汇点差与反向定价。",
  },
  polar: {
    title: "Polar.sh 费率计算器：Starter 至 Scale 阶梯套餐与回本线测算",
    description:
      "对比 Polar.sh 四档 MoR 套餐（Starter $0 / Pro $20 / Growth $100 / Scale $400），自动找出最省钱的月流水升级回本点。",
  },
  "lemon-squeezy": {
    title: "Lemon Squeezy 费率计算器：2027 年 3 月停服迁出成本基准测算",
    description:
      "测算存量 Lemon Squeezy 店铺现有实收（5%+$0.50 起，叠加国际卡/PayPal/订阅最高 8.5%+$0.50），并在 2027 年 3 月 31 日停服前对比迁往 Paddle、Dodo、Polar、Creem、Payhip 与 Gumroad 的手续费差额。",
  },
  gumroad: {
    title: "Gumroad 费率计算器：直客 12.9%+$0.80 vs Discover 30% 与反向定价",
    description:
      "精确测算 Gumroad 直客（10%+$0.50 另加卡/PayPal 费）、$20k 阶梯降至 5%、Discover 市场 30% 抽成与反向保净价计算。",
  },
  "stan-store": {
    title: "Stan Store 费率计算器：0% 平台抽成 + Stripe 通道与回本对比",
    description:
      "测算 Stan Store Creator（$29/月）、Pro（$99/月）与 Max（$299/月）0% 佣金净收入，并算出何时比 Gumroad 更省钱。",
  },
  payhip: {
    title: "Payhip 费率计算器：Free / Plus / Pro 套餐实收与升级回本线",
    description:
      "计算 Payhip Free（5%）、Plus（$29/月+2%）、Pro（$99/月+0%）加上 Stripe/PayPal 通道后的真实实收，自动推荐最划算档位。",
  },
  whop: {
    title: "Whop 费率计算器：2.7% + $0.30 基础费率与隐藏附加插件测算",
    description:
      "测算 Whop 实收净到手：包含 2.7% + $0.30 基础卡费、Radar/3DS、国际卡、订阅计费（+0.5%）、代报税（+2%）与社群应用（+3%）。",
  },
  buymeacoffee: {
    title: "Buy Me a Coffee 费率计算器：8.4% + $0.30 实收与粉丝代付开关",
    description:
      "计算 Buy Me a Coffee 5% 平台费 + Stripe 2.9%+$0.30 + 0.5% 提现费（合计 8.4%+$0.30），支持非美买家 +1% 与粉丝代付卡费切换。",
  },
  kofi: {
    title: "Ko-fi 费率计算器：避开默认 5% 开关与 Gold $240 回本测算",
    description:
      "对比 Ko-fi 免费模式（一次性打赏 0% / 商店 5%）、Standard 5% 陷阱与 Ko-fi Gold（$12/月 0% 抽成）的真实净收入。",
  },
  patreon: {
    title: "Patreon 费率计算器：10% Standard 与老号 5%–11% / iOS 内购测算",
    description:
      "计算 Patreon 新版 10% Standard 套餐、老号 5%/8%/11% 档位、≤$3 微额支付与苹果 iOS 应用内购 15%/30% 抽成后的净到手。",
  },
  substack: {
    title: "Substack 费率计算器：13.6% + $0.30 网页扣费与 iOS 内购对比",
    description:
      "拆解 Substack 网页订阅真实 13.6% + $0.30 扣费（10% + Stripe + 0.7% Billing），并对比月付、年付及 iOS 15%–30% 抽成。",
  },
  stripe: {
    title: "Stripe 费率计算器：美卡、国际卡、Billing、Tax 与反向定价",
    description:
      "计算 Stripe 2.9% + $0.30 基础卡费及国际卡（+1.5%）、换汇（+1%）、Stripe Billing（+0.7%）、Stripe Tax（+0.5%）与 US ACH 封顶。",
  },
  paypal: {
    title: "PayPal 费率计算器：商业收款、高级刷卡 2.89%+$0.29 与跨境汇损",
    description:
      "对比 PayPal Checkout（3.49%+$0.49）、标准卡（2.99%+$0.49）与高级刷卡（2.89%+$0.29），含 +1.5% 跨境与换汇点差测算。",
  },
};

export const ZH_COMPARISON_SEO: Record<string, SeoMetaContent> = {
  "creem-vs-paddle": {
    title: "Creem vs Paddle 费率对比：3.9% vs 5% MoR 真实年净利测算",
    description:
      "对比 Creem（3.9%+$0.40 另加提现费）与 Paddle（5%+$0.50 全包），算出哪家 MoR 平台让你留住更多年净利润。",
  },
  "dodo-payments-vs-lemon-squeezy": {
    title: "Dodo Payments vs Lemon Squeezy 费率对比：2027 年 3 月停服迁移省钱测算",
    description:
      "对比 Dodo Payments（4%+$0.40 起）与即将于 2027 年 3 月 31 日停服的 Lemon Squeezy（5%+$0.50 起）在美卡、国际卡、订阅与 PayPal 场景下的迁移差价。",
  },
  "lemon-squeezy-vs-paddle": {
    title: "Lemon Squeezy vs Paddle 费率对比：2027 年 3 月停服迁移省多少？",
    description:
      "对比即将于 2027 年 3 月 31 日停服的 Lemon Squeezy（叠加国际卡/PayPal/订阅附加费）与 Paddle 一口价 5%+$0.50 的迁移年度净收入差额。",
  },
  "polar-vs-paddle": {
    title: "Polar.sh vs Paddle 费率对比：阶梯套餐与 $1,500 回本线测算",
    description:
      "对比 Polar.sh 四档阶梯定价（Starter/Pro/Growth/Scale）与 Paddle 5%+$0.50 一口价在美卡与国际买家比例下的净利表现。",
  },
  "gumroad-vs-lemon-squeezy": {
    title: "Gumroad vs Lemon Squeezy 费率对比：2027 年 3 月停服迁移成本测算",
    description:
      "对比 Gumroad 直客（12.9%+$0.80 / 30% Discover）与即将于 2027 年 3 月 31 日停服的 Lemon Squeezy（5%+$0.50 起），测算存量店铺迁出的真实月/年手续费差额。",
  },
  "stan-store-vs-gumroad": {
    title: "Stan Store vs Gumroad 费率对比：$29/月套餐何时回本？",
    description:
      "对比 Stan Store（$29/月 + 0% 抽成 + Stripe）与 Gumroad（$0/月 + 10%+$0.50），精准计算 $250–$290 回本临界点。",
  },
  "gumroad-vs-payhip": {
    title: "Gumroad vs Payhip 费率对比：Free / Plus / Pro 净利差价",
    description:
      "对比 Gumroad 与 Payhip 免费档 (5%)、Plus ($29/月+2%)、Pro ($99/月+0%) 实收差额，零月费阶段也能直接省下 5%。",
  },
  "buy-me-a-coffee-vs-kofi": {
    title: "Buy Me a Coffee vs Ko-fi 费率对比：打赏、Gold 与 PayPal 区别",
    description:
      "对比 Buy Me a Coffee（5% + Stripe + 0.5% 提现，无 PayPal）与 Ko-fi（0% 一次性打赏、$12 Gold 封顶、支持 PayPal）。",
  },
  "substack-vs-patreon": {
    title: "Substack vs Patreon 费率对比：13.6% vs 12.9% 实收与 iOS 抽成",
    description:
      "对比 Substack 网页订阅（13.6%+$0.30）与 Patreon（12.9%+$0.30 Standard 或老号 5%–8%）在月付、年付与 iOS 端的手续费。",
  },
  "stripe-vs-paypal": {
    title: "Stripe vs PayPal 费率对比：刷卡、跨境加收与汇损实收测算",
    description:
      "对比 Stripe（2.9%+$0.30 与 ACH $5 封顶）与 PayPal（3.49%+$0.49 Checkout 或 2.89%+$0.29 高级卡）在美区、跨境及换汇下的净收入。",
  },
  "stripe-vs-paddle": {
    title: "Stripe vs Paddle 费率对比：直连通道叠加 vs 5% 全包 MoR",
    description:
      "对比直连 Stripe（2.9%+$0.30 叠加国际卡、Billing 与 Tax）与 Paddle 一口价 5%+$0.50 MoR 的真实年净利与税务成本。",
  },
  "whop-vs-gumroad": {
    title: "Whop vs Gumroad 费率对比：2.7% 起步 vs 12.9% 直客差价",
    description:
      "对比 Whop（2.7%+$0.30 起加可选计费/代税插件）与 Gumroad（12.9%+$0.80 直客 / 30% Discover）的数字产品净到手收益。",
  },
  "whop-vs-stan-store": {
    title: "Whop vs Stan Store 费率对比：$0 月租 vs $29/月创作者店铺",
    description:
      "对比 Whop（$0 月租 + 2.7%+$0.30 起）与 Stan Store（$29–$299/月 + 0% 抽成 + Stripe），精准算出当前月销下哪家净收入更高。",
  },
};
