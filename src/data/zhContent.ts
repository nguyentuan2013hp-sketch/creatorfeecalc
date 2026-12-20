import type { PlatformId, FeeResult } from "@/lib/fees";
import type { Locale } from "@/lib/i18n";

export interface PlatformZhContent {
  category: string;
  headlineRate: string;
  heroSummary: string;
  feeHighlights: string[];
  formulaSummary: string[];
  hiddenFeeWarnings: string[];
  bestFor: string;
  faqs: { question: string; answer: string }[];
}

export const PLATFORMS_ZH: Record<PlatformId, PlatformZhContent> = {
  creem: {
    category: "MoR 包税平台",
    headlineRate: "3.9% + $0.40 全包一口价（MoR）",
    heroSummary:
      "独立开发者热门 MoR：结账端统一 3.9% + $0.40，无国际卡或订阅附加费；内置银行提现（1% 最低 $7）与 Polygon USDC（2%）提现成本测算。",
    feeHighlights: [
      "标准 MoR 交易费一口价 3.9% + $0.40，0 月费，全球 VAT / 销售税由平台代收代报。",
      "一次性购买、周期订阅与非美卡支付均不叠加额外结账附加费。",
      "需注意提现成本：银行提现收 1%（单笔最低 $7，每月 1 日/15 日打款），Polygon USDC 提现收 2%。",
    ],
    formulaSummary: [
      "结账端总扣费（全球卡 / 订阅通用）= 标价 × 3.9% + $0.40",
      "含银行提现 = 结账费 + max($7, 净额 × 1.0%)",
      "含 USDC 提现（Polygon）= 结账费 + 净额 × 2.0%",
    ],
    hiddenFeeWarnings: [
      "结账端费率比 Paddle 低 1.1%，但加上 1%（最低 $7）银行提现费后，月提现低于 $700 时优势会明显收窄。",
      "开启可选增长工具会另加比例：分销联盟 +2%、分成协作 +2%、弃单挽回成交单 +5%。",
    ],
    bestFor: "追求低费率、快速入驻或需要 USDC 结算的独立 SaaS、AI 应用与独立开发者。",
    faqs: [
      {
        question: "Creem 实际扣费是多少？",
        answer:
          "结账端固定 3.9% + $0.40（0 月费、含 MoR 全球包税），无国际卡和订阅附加费；提现到银行另收 1%（最低 $7），提现 USDC 收 2%。",
      },
      {
        question: "算上提现费后，Creem 还比 Paddle 便宜吗？",
        answer:
          "月营收超过约 $700 后通常仍然更便宜。3.9% + $0.40 加上 1% 银行提现约合 4.86% + $0.40，略低于 Paddle 的 5% + $0.50。",
      },
      {
        question: "Creem 对非美卡或订阅额外收费吗？",
        answer: "不额外收费，全球银行卡和订阅续费均保持 3.9% + $0.40。",
      },
    ],
  },

  dodo: {
    category: "MoR 包税平台",
    headlineRate: "4.0% + $0.40（+ 国际 / 订阅 / PayPal）",
    heroSummary:
      "精准测算 Dodo Payments 4.0% + $0.40 基础 MoR 费率，以及非美卡 (+1.5%)、订阅 (+0.5%) 与 PayPal/BNPL (+3.0%) 叠加后的真实成本。",
    feeHighlights: [
      "按量计费 0 月费，美国本地卡/电子钱包基础 MoR 费率 4.0% + $0.40，自动处理全球 VAT / GST 与销售税。",
      "附加费逐项叠加：非美卡 +1.5%、订阅/按量计费 +0.5%、PayPal 或先买后付（BNPL）+3.0%。",
      "单次提现满 $1,000 免手续费（不满 $1,000 收 $5，非美银行美元 SWIFT 电汇收 $25）；ACH/SEPA 仅 1.5% 且封顶 $15/€15。",
    ],
    formulaSummary: [
      "美国本地一次性卡 = 标价 × 4.0% + $0.40",
      "国际卡订阅订单 = 标价 × (4.0% + 1.5% + 0.5%) + $0.40 = 6.0% + $0.40",
      "PayPal / BNPL 结账 = 基础费 + 3.0% 附加费",
    ],
    hiddenFeeWarnings: [
      "遇到「国际非美卡 + 订阅」时，叠加后总费率达到 6.0% + $0.40，会高于 Paddle 一口价（5% + $0.50）。",
      "PayPal 附加费高达 +3.0%，且每笔退款另收 $1.00 退款处理费（拒付争议费 $30）。",
    ],
    bestFor: "跨国团队以及以刷卡一次性购买或美国本地卡为主的 SaaS 与 AI 开发者。",
    faqs: [
      {
        question: "Dodo Payments 真实费率怎么算？",
        answer:
          "美区一次性刷卡 4% + $0.40，非美卡 +1.5%，订阅 +0.5%，PayPal/BNPL +3.0%，无固定月费。",
      },
      {
        question: "Dodo Payments 比 Lemon Squeezy 便宜吗？",
        answer:
          "刷卡场景全面便宜 1% + $0.10（4%+$0.40 vs 5%+$0.50）；但若买家常用 PayPal，Lemon Squeezy（+1.5%）比 Dodo（+3.0%）更划算。",
      },
      {
        question: "Dodo Payments 提现收费吗？",
        answer: "标准提现满 $1,000 免费，低于 $1,000 收 $5，非美银行美元 SWIFT 电汇收 $25。",
      },
    ],
  },

  paddle: {
    category: "MoR 包税平台",
    headlineRate: "5% + $0.50 全包一口价（MoR）",
    heroSummary:
      "一口价 5% + $0.50 全包全球包税——国际卡、PayPal 与订阅续费均零额外加价，支持勾选估算非美元提现汇损。",
    feeHighlights: [
      "结账端稳定维持 5% + $0.50 全包一口价，覆盖美卡、国际卡、PayPal 与周期订阅。",
      "作为全球 Merchant of Record，全权负责欧盟 VAT、英国 VAT、GST 与美国州销售税代收代报。",
      "唯一常见隐形成本是非美元币种提现：自动换汇通常存在 1.5%–3% 点差。",
    ],
    formulaSummary: [
      "美元结算（任意卡 / PayPal / 订阅）= 标价 × 5% + $0.50",
      "非美元币种提现估算 = 标价 × 5% + $0.50 + 约 2.0% 汇损",
    ],
    hiddenFeeWarnings: [
      "强烈建议将结算币种设为 USD 并提现到美元账户（如 Wise / Mercury），避开 1.5%–3% 换汇点差。",
      "客单价低于 $10 时，$0.50 固定笔数费会把综合费率推高到 10% 以上。",
    ],
    bestFor: "欧美亚买家分散、PayPal 或订阅占比高的全球 B2B SaaS 与成熟工具软件。",
    faqs: [
      {
        question: "Paddle 对国际卡或 PayPal 额外加价吗？",
        answer: "不加价。5% + $0.50 已涵盖国际卡、PayPal、Apple Pay 和周期订阅的全部结账费用。",
      },
      {
        question: "怎样避开 Paddle 的提现汇损？",
        answer: "后台结算币种选 USD，直接打入 Wise Business 或 Mercury 美元账户，避免平台自动换汇。",
      },
      {
        question: "Paddle 负责全球税务合规吗？",
        answer: "是的，Paddle 作为 MoR 负责全球 VAT、GST 与销售税的计算、代收与申报。",
      },
    ],
  },

  polar: {
    category: "MoR 包税平台",
    headlineRate: "Starter 5%+$0.50 起，最高档低至 3.4%+$0.30",
    heroSummary:
      "支持 Polar.sh 四档阶梯 MoR 套餐（Starter 至 Scale），自动算清当前月流水该升哪一档最省钱。",
    feeHighlights: [
      "公开四档阶梯价：Starter ($0/月, 5%+$0.50)、Pro ($20/月, 3.8%+$0.40)、Growth ($100/月, 3.6%+$0.35)、Scale ($400/月, 3.4%+$0.30)。",
      "新版全档位取消了 0.5% 订阅附加费，对订阅制 SaaS 非常友好。",
      "非美卡仍收 +1.5% 国际卡费，提现时透传 Stripe 提现转账费。",
    ],
    formulaSummary: [
      "Starter ($0/月) = 标价 × 5.0% + $0.50",
      "Pro ($20/月) = $20/月 + 标价 × 3.8% + $0.40（月销约 $1,379 起回本）",
      "Growth ($100/月) = $100/月 + 标价 × 3.6% + $0.35（月销约 $5,634 起回本）",
      "Scale ($400/月) = $400/月 + 标价 × 3.4% + $0.30（月销约 $19,048 起回本）",
    ],
    hiddenFeeWarnings: [
      "国际卡仍需加收 +1.5%，如果欧洲/亚洲买家占比高，与 Paddle 或 Creem 比价时务必勾选国际卡。",
      "提现会透传 Stripe Connect 提现费（活跃月 $2 + 0.25% + $0.25）。",
    ],
    bestFor: "月流水过 $1,500、美区开发者与 AI 用户为主的独立 SaaS 和开源商业化项目。",
    faqs: [
      {
        question: "什么时候升 Polar Pro ($20/月) 比 Starter 更省？",
        answer: "Pro 把费率从 5%+$0.50 降至 3.8%+$0.40，月毛收入超过约 $1,379–$1,650 即可回本省钱。",
      },
      {
        question: "Polar.sh 还收订阅附加费吗？",
        answer: "不收了，现行阶梯价已把订阅附加费降为 0%。",
      },
      {
        question: "Polar.sh 和 Paddle 怎么选？",
        answer:
          "美卡为主且月销超 $1,500 选 Polar Pro 更省；非美卡占比极高时 Paddle 一口价 5%+$0.50 往往更有优势。",
      },
    ],
  },

  "lemon-squeezy": {
    category: "MoR 包税平台",
    headlineRate: "5% + $0.50（附加费最高再加 3.5%）",
    heroSummary:
      "Lemon Squeezy 将于 2027-03-31 停服——保留其 5%–8.5% + $0.50 现有费率模型，供存量店铺测算迁往 Paddle、Dodo、Polar、Creem、Payhip、Gumroad 或 Stripe 的成本差额。",
    feeHighlights: [
      "现有 MoR 基础费率 5% + $0.50，保留于此作为 2027-03-31 停服前的存量迁出对照基准。",
      "附加费逐项累加：非美卡 +1.5%、PayPal +1.5%、周期订阅 +0.5%，三项叠加可达 8.5% + $0.50。",
      "已于 2026-11-16 停止新用户与新店铺注册，2026-12-02 推出迁往 Stripe Managed Payments 的迁移工具；存量店铺请对比 Paddle、Dodo Payments、Polar.sh、Creem、Payhip 或 Gumroad。",
    ],
    formulaSummary: [
      "美国本地一次性刷卡 = 标价 × 5% + $0.50",
      "国际卡订阅订单 = 标价 × (5% + 1.5% + 0.5%) + $0.50 = 7.0% + $0.50",
      "国际 PayPal 订阅 = 标价 × (5% + 1.5% + 1.5% + 0.5%) + $0.50 = 8.5% + $0.50",
    ],
    hiddenFeeWarnings: [
      "官方停服节点：2027-03-31 起停止所有交易及存量订阅续费且不提供延期，官方建议最晚 2027 年 1 月中旬启动迁移（约需 8 周）。",
      "全球订阅 SaaS 在 Lemon Squeezy 的真实费率达 7.0%–8.5% + $0.50，迁往 Paddle 或 Creem 通常每年可多留 2%–3.5% 毛营收。",
    ],
    bestFor: "仅用于存量 Lemon Squeezy 店铺在 2027-03-31 停服前测算迁出成本对照（已于 2026-11-16 关闭新店注册，新项目请直接选在营替代平台）。",
    faqs: [
      {
        question: "Lemon Squeezy 什么时候停止处理交易和存量订阅续费？",
        answer:
          "据官方迁移文档（docs.lemonsqueezy.com/migration），Lemon Squeezy 已于 2026-11-16 停止新用户与新店铺注册，2026-12-02 上线迁往 Stripe Managed Payments 的迁移工具（限符合资格地区/业务），官方建议最晚 2027 年 1 月中旬启动迁移（全程约需 8 周），并将于 2027-03-31 正式停止处理所有交易（包括存量订阅续费），且不提供延期。",
      },
      {
        question: "存量店铺在 2027-03-31 前迁往 Paddle / Dodo / Payhip / Gumroad 的实际手续费差多少？",
        answer:
          "对照 Lemon Squeezy 现有的 5% + $0.50 起（叠加国际卡/订阅/PayPal 后 7.0%–8.5% + $0.50）：迁往 Paddle（美元一口价 5% + $0.50）在全球订阅与 PayPal 场景可省 2%–3.5%；迁往 Dodo Payments（4% + $0.40 起）刷卡每单省 1% + $0.10；迁往 Creem（3.9% + $0.40 另加提现费）结账费更低；迁往 Payhip（Free 5% + 卡费 / Plus $29/月 + 2% + 卡费）适合自带流量的直客；迁往 Gumroad 直客（10% + $0.50 + 卡费）则约贵 5.9%–7.9%。",
      },
      {
        question: "为什么 Lemon Squeezy 现有扣费会高于 5% + $0.50？",
        answer: "因为非美卡 +1.5%、PayPal +1.5%、订阅续费 +0.5% 会叠加收取，最高可达 8.5% + $0.50。",
      },
      {
        question: "存量店铺该用官方 Stripe Managed Payments 迁移工具还是迁去 Paddle？",
        answer:
          "若你的主体与地区符合 Stripe Managed Payments 资格（app.lemonsqueezy.com/migration），官方迁移工具可更平滑地承接存量订阅；若不符合资格或希望保留美元一口价 5% + $0.50 且免国际卡/PayPal/订阅加收，Paddle 是主流直接替代方案。",
      },
      {
        question: "现在新项目还能注册 Lemon Squeezy 吗？",
        answer:
          "不能。Lemon Squeezy 已于 2026-11-16 停止新用户与新店铺注册并将于 2027-03-31 停服，新项目应直接选用 Paddle、Dodo Payments、Polar.sh、Creem、Payhip、Gumroad 或 Stripe。",
      },
    ],
  },

  gumroad: {
    category: "MoR 包税平台",
    headlineRate: "直客 10% + $0.50（另加卡费）/ Discover 30%",
    heroSummary:
      "精准拆解 Gumroad 直客真实费率（12.9% + $0.80 起步）、30% Discover 市场单，以及月销超 $20,000 自动降至 5% 的阶梯折扣。",
    feeHighlights: [
      "直客订单收 10% + $0.50 平台费，并另收信用卡（2.9% + $0.30）或 PayPal（3.49% + $0.49）通道费。",
      "单自然月直客销售额超过 $20,000 后，超出部分平台抽成降至 5% + $0.50。",
      "通过 Gumroad Discover 市场带来的订单按 30% 一口价全包抽成。",
    ],
    formulaSummary: [
      "直客美卡 = 标价 × 10% + $0.50（平台）+ 标价 × 2.9% + $0.30（卡费）= 12.9% + $0.80",
      "直客 PayPal = 标价 × 10% + $0.50 + 标价 × 3.49% + $0.49 = 13.49% + $0.99",
      "Discover 市场单 = 标价 × 30%（全包）",
    ],
    hiddenFeeWarnings: [
      "官网醒目的 10% 不含卡通道费——美卡直客真实起步就是 12.9% + $0.80。",
      "卖 $9 低价电子书时，$0.80 固定笔数费单独就占 8.9%，真实总费率超过 21.7%。",
    ],
    bestFor: "首次验证数字产品、零固定月费冷启动，或希望蹭 Discover 市场自然流量的创作者。",
    faqs: [
      {
        question: "Gumroad 实际一共扣多少？",
        answer: "月销 $20,000 内美卡直客合计 12.9% + $0.80。卖 $29 商品扣 $4.54，实收 $24.46。",
      },
      {
        question: "Gumroad Discover 还是抽 30% 吗？",
        answer: "是的，Discover 归因单固定抽 30%（含卡费）。若全靠自有流量，建议在后台关闭 Discover。",
      },
      {
        question: "什么时候 Gumroad 从 10% 降到 5%？",
        answer: "单自然月直客营收超过 $20,000 的超出部分自动降至 5% + $0.50（通道费另计）。",
      },
      {
        question: "Gumroad 帮我报欧盟 VAT 和美国销售税吗？",
        answer: "是的，Gumroad 作为 MoR 自动处理全球 VAT/GST 和适用的美国州销售税。",
      },
    ],
  },

  "stan-store": {
    category: "创作者商店",
    headlineRate: "0% 平台抽成（$29–$299/月 + 通道费）",
    heroSummary:
      "全套餐 0% 平台抽成——只需固定月费（Creator $29 / Pro $99 / Max $299）加 Stripe 或 PayPal 通道费，一键算出何时完胜 Gumroad。",
    feeHighlights: [
      "Stan Store 所有档位均收 0% 平台佣金：Creator $29/月、Creator Pro $99/月、Creator Max $299/月。",
      "第三方支付通道费照常扣除：Stripe（2.9% + $0.30 美卡，+1.5% 国际卡）或 PayPal（3.49% + $0.49）。",
      "对比 Gumroad 直客（额外 10% + $0.50），月销超过约 $250–$290 时 Stan Store 就开始更省钱。",
    ],
    formulaSummary: [
      "Creator ($29/月) = $29/月 + 0% 平台费 + Stripe (2.9% + $0.30)",
      "Creator Pro ($99/月) = $99/月 + 0% 平台费 + Stripe (2.9% + $0.30)",
      "银行提现 = 0.25% + $0.25 / 次（最低 $1.00）",
    ],
    hiddenFeeWarnings: [
      "月销低于 $290 时，$29 固定月费反而不如 Payhip 免费档或 Gumroad 划算。",
      "Stan Store 非 MoR 包税平台，跨境 VAT 与销售税合规需卖家自行处理。",
    ],
    bestFor: "在 TikTok、Instagram、YouTube 引流、月销超 $500 的知识付费、课程与 1v1 咨询博主。",
    faqs: [
      {
        question: "Stan Store 真的 0% 抽成吗？",
        answer: "平台本身 0% 抽成，但每单仍会扣除 Stripe（2.9%+$0.30，国际卡 +1.5%）或 PayPal（3.49%+$0.49）通道费。",
      },
      {
        question: "月销多少时 Stan Store 比 Gumroad 省钱？",
        answer: "大约 $250–$290/月即可回本。比如卖 10 单 $29（$290/月），Gumroad 额外平台费就达 $34，已高于 Stan 的 $29 月费。",
      },
      {
        question: "Creator ($29) 和 Creator Pro ($99) 差在哪？",
        answer: "两档都是 0% 抽成；Pro 版多了邮件自动化营销、加购升单漏斗（Upsell/Order Bump）、分期付款与分销追踪。",
      },
    ],
  },

  payhip: {
    category: "创作者商店",
    headlineRate: "Free 5% / Plus 2% / Pro 0%（+ 通道费）",
    heroSummary:
      "算清 Payhip 三档套餐叠加 Stripe/PayPal 后的真实净收入，自动提示选 Free、Plus ($29) 还是 Pro ($99) 最划算。",
    feeHighlights: [
      "三档店铺功能完全一致，升级套餐纯粹是为了把平台抽成从 5% 降到 2% 或 0%。",
      "精准回本线：月销过 $967 选 Plus（$29/月+2%）最省；月销过 $3,500 选 Pro（$99/月+0%）最省。",
      "所有套餐均直连你自己的 Stripe（2.9%+$0.30）或 PayPal（3.49%+$0.49），实时到账。",
    ],
    formulaSummary: [
      "Free 免费档 = 标价 × 5% + Stripe (2.9% + $0.30) = 7.9% + $0.30",
      "Plus ($29/月) = $29/月 + 标价 × 2% + Stripe (2.9% + $0.30)",
      "Pro ($99/月) = $99/月 + 0% 平台费 + Stripe (2.9% + $0.30)",
    ],
    hiddenFeeWarnings: [
      "月销过 $1,000 切忌停在免费档，立刻升 Plus（$29/月）当月就能省出差价。",
      "Pro 档虽然 0% 平台抽成，依然要付 Stripe/PayPal 支付通道费。",
    ],
    bestFor: "自有流量、从 Gumroad 迁移出来把费率压低至 3%–7.9% 的模板、课程与电子书卖家。",
    faqs: [
      {
        question: "Payhip 什么时候升 Plus 或 Pro 最划算？",
        answer: "月销超过 $967 升 Plus（省 3% 抵消 $29 月费）；月销超过 $3,500 升 Pro（省 2% 抵消 $70 差价）。",
      },
      {
        question: "Payhip 比 Gumroad 省多少？",
        answer: "哪怕免费档（7.9%+$0.30）每单也比 Gumroad（12.9%+$0.80）省 5%+$0.50；月销 $2,000 时用 Plus 一年多留 $1,900+。",
      },
      {
        question: "Payhip 自动处理欧盟/英国 VAT 吗？",
        answer: "支持自动处理欧盟与英国数字产品 VAT，但需要绑定自己的 Stripe 或 PayPal 收款账号。",
      },
    ],
  },

  whop: {
    category: "创作者商店",
    headlineRate: "基础 2.7% + $0.30（可叠加多项附加费）",
    heroSummary:
      "基础费率 2.7% + $0.30 极具吸引力，但风控、订阅计费、代报税与 Discord/Telegram 门禁应用费会层层叠加——逐项勾选实测。",
    feeHighlights: [
      "美卡基础支付 2.7% + $0.30，0 固定月费。",
      "可叠加项：Radar 风控 $0.07 + 3DS $0.03、国际卡 +1.5%、换汇 +1%、Billing +0.5%、代报税 +2%。",
      "仅在启用旧版或可选第三方社群门禁插件（Discord、Telegram、TradingView 等）时才可能加收 3% 应用费。",
    ],
    formulaSummary: [
      "基础卡支付 = 标价 × 2.7% + $0.30（+ $0.10 风控/3DS）",
      "含订阅 + 代报税 = 标价 × (2.7% + 0.5% + 2.0%) + $0.40 = 5.2% + $0.40",
      "含门禁应用 + 国际卡 = 再叠加 +3.0%（应用）+ 1.5%（国际卡）",
    ],
    hiddenFeeWarnings: [
      "拿 Whop 与 Stripe 或 Paddle 比价前，务必先勾选实际启用的订阅、代报税与门禁应用费。",
      "每笔拒付争议会产生 $15 Chargeback 费用。",
    ],
    bestFor: "付费社群、Discord/Telegram 会员圈、线上训练营与数字信息产品创作者。",
    faqs: [
      {
        question: "Whop 真实费率大概多少？",
        answer: "纯美卡直购约 2.7%+$0.30（加风控 $0.40）；开订阅（0.5%）+ 代报税（2%）+ 国际卡（1.5%）则达到 6.7%+$0.40。",
      },
      {
        question: "Whop 算 MoR 包税平台吗？",
        answer: "可选配 +2% 的代报税附加服务覆盖全球 VAT 与销售税，也可关闭自行报税以压低费率。",
      },
    ],
  },

  buymeacoffee: {
    category: "专栏与会员订阅",
    headlineRate: "5% + Stripe（美区实扣 8.4% + $0.30）",
    heroSummary:
      "还原 Buy Me a Coffee 真实 8.4% + $0.30 扣费（5% 平台 + Stripe 卡费 + 0.5% 提现费），支持模拟「让粉丝承担卡费」开关。",
    feeHighlights: [
      "0 固定月费，所有打赏、会员订阅和商店订单统一收 5% 平台费。",
      "Stripe 另扣 2.9% + $0.30 卡费 + 0.5% 提现处理费（非美买家 +1.0%、周期会员 +0.5%），美区一次性打赏实际共 8.4% + $0.30。",
      "目前不支持 PayPal 提现，全部通过 Stripe 结算（支持银行卡、Apple Pay、Google Pay）。",
    ],
    formulaSummary: [
      "美区一次性打赏 = 5% (平台) + 2.9% + $0.30 (Stripe) + 0.5% (提现) = 8.4% + $0.30",
      "国际会员订阅 = 8.4% + 1.0% (国际) + 0.5% (订阅) + $0.30 = 9.9% + $0.30",
      "开启「粉丝承担卡费」= 创作者仅付 5.0% 平台费",
    ],
    hiddenFeeWarnings: [
      "小额 $5 国际打赏因叠加 $0.30 固定费和 0.5% 提现费，默认损耗超 15%。",
      "在后台关闭「Cover credit card fee」即可让支持者承担刷卡通道费，你净留 95%。",
    ],
    bestFor: "追求极简打赏页、开源赞助页，且支持 Stripe 收款的创作者。",
    faqs: [
      {
        question: "Buy Me a Coffee 实际一共扣多少？",
        answer: "默认由创作者承担卡费时，美区一次性打赏共扣 8.4% + $0.30（5% 平台 + 2.9%+$0.30 Stripe + 0.5% 提现）。$5 打赏实收约 $4.28，$25 实收约 $22.60。",
      },
      {
        question: "Buy Me a Coffee 现在支持 PayPal 提现吗？",
        answer: "不支持。官方仅支持 Stripe 提现；如需 PayPal 收款，可优先考虑 Ko-fi 或 Patreon。",
      },
      {
        question: "可以让粉丝承担刷卡手续费吗？",
        answer: "可以，在后台设置中关闭「Cover credit card fee」即可把 Stripe 通道费转给结账端，你只扣 5%。",
      },
    ],
  },

  kofi: {
    category: "专栏与会员订阅",
    headlineRate: "0%–5%（+ 通道费）/ Gold $12/月",
    heroSummary:
      "避开 Ko-fi 新号默认 5% Standard 收费陷阱，支持 Stripe/PayPal，一键算清月销 $240 升级 Gold ($12/月) 的回本线。",
    feeHighlights: [
      "新账号默认启用 5% Standard/Contributor 模式（连一次性打赏都扣 5%），需去支付设置手动关闭。",
      "关闭 Standard 后：一次性打赏享 0% 平台费，商店、约稿与会员订阅收 5%。",
      "Ko-fi Gold（$12/月）全单 0% 平台费，需抽成的订单月销超过 $240 立即回本。",
    ],
    formulaSummary: [
      "Free 模式一次性打赏 = 0% Ko-fi + Stripe (2.9% + $0.30)",
      "Standard 或商店/会员 = 5% Ko-fi + Stripe (2.9% + $0.30) = 7.9% + $0.30",
      "Ko-fi Gold = $12/月 + 0% Ko-fi + Stripe (2.9% + $0.30)",
    ],
    hiddenFeeWarnings: [
      "升级 Gold 不会追溯取消升级前已创建的旧 Stripe 会员 5% 抽成。",
      "如果只收一次性打赏，关掉 Standard 模式就是 0% 平台费，不必花 $12/月买 Gold。",
    ],
    bestFor: "独立画师、开源作者、主播及需要同时支持 PayPal 与 Stripe 打赏/小店的创作者。",
    faqs: [
      {
        question: "什么时候买 Ko-fi Gold（$12/月）划算？",
        answer: "商店、约稿或会员月销超过 $240（$240 × 5% = $12）时，买 Gold 每个月都能净省钱。",
      },
      {
        question: "为什么一次性打赏也被 Ko-fi 扣了 5%？",
        answer: "新号默认开启了 5% Standard 模式，进收款设置关闭即可恢复一次性打赏 0% 平台费。",
      },
    ],
  },

  patreon: {
    category: "专栏与会员订阅",
    headlineRate: "新账号统一 10%（+ 2.9% + $0.30）",
    heroSummary:
      "支持 Patreon 2025 年 8 月后新号统一 10% Standard 费率、老号 5%/8%/11% 祖传档位（含 ≤$3 微额卡费）及 iOS 抽成测算。",
    feeHighlights: [
      "2025 年 8 月 4 日之后上线的新创作者统一适用 10% Standard 平台费。",
      "持续发布的老创作者保留原档位（Founders 5% / Pro 8% / Pro+Merch 11%）。",
      "仅祖传老档对 ≤$3 赞助适用微额通道费（5% + $0.10）；10% Standard 新档无论金额均按标准 2.9% + $0.30 扣费。",
    ],
    formulaSummary: [
      "新号 Standard（>$3，美卡）= 标价 × 10% + 2.9% + $0.30 = 12.9% + $0.30",
      "Standard 新档（≤$3）= 12.9% + $0.30 · 祖传老档微额（≤$3）= 老档% + 5% + $0.10",
    ],
    hiddenFeeWarnings: [
      "粉丝在 iOS App 内加入会员会被苹果抽 30%，建议开启 iOS 自动提价或引导网页加入。",
      "跨国提现（PayPal / Payoneer / 电汇）还会产生额外提现费与汇损。",
    ],
    bestFor: "播客主、YouTube 博主、插画师与多档权益型粉丝会员社群。",
    faqs: [
      {
        question: "新注册 Patreon 的抽成是多少？",
        answer: "新号 Standard 固定 10% 平台费加标准通道费（2.9% + $0.30）；只有老号 Legacy 档位的 ≤$3 赞助才享有 5% + $0.10 微额费率。",
      },
      {
        question: "老账号还能保留 5% 或 8% 吗？",
        answer: "可以，只要在 2025 年 8 月 4 日前持续发布且未下架切换，仍沿用原祖传费率。",
      },
      {
        question: "Patreon 和 Substack 哪个更便宜？",
        answer: "网页刷卡场景下，Patreon Standard（12.9%+$0.30）比 Substack（13.6%+$0.30）便宜 0.7%。",
      },
    ],
  },

  substack: {
    category: "专栏与会员订阅",
    headlineRate: "网页端 13.6% + $0.30 / iOS 端最高 40%",
    heroSummary:
      "真实还原 Substack 10% + Stripe 2.9% + $0.30 + Stripe Billing 0.7% 订阅费，以及 Apple iOS 15%–30% 内购抽成。",
    feeHighlights: [
      "网页端付费订阅共扣 10%（Substack）+ 2.9%+$0.30（Stripe）+ 0.7%（Stripe Billing）= 13.6% + $0.30。",
      "iOS App 内购订阅会叠加苹果 15%（中小企业）或 30% 抽成，建议引导读者走网页付费。",
      "将 $5/月月付转为 $50/年年付，可把 $0.30 固定笔数费摊薄 12 倍。",
    ],
    formulaSummary: [
      "美国网页卡订阅 = 标价 × (10% + 2.9% + 0.7%) + $0.30 = 13.6% + $0.30",
      "国际网页卡订阅 = 15.1% + $0.30",
      "Apple iOS 内购 = 苹果抽成（15% 或 30%）+ Substack 10%",
    ],
    hiddenFeeWarnings: [
      "多数作者漏算 0.7% Stripe Billing 费——网页端实扣是 13.6% + $0.30，而非 12.9% + $0.30。",
      "$5/月专栏光 $0.30 固定费就吃掉 6%（总扣 19.6%），主推年付能立刻拉高净利。",
    ],
    bestFor: "借助 Substack Notes 与专栏互推网络从 0 做到 1,000 付费读者的独立专栏作者。",
    faqs: [
      {
        question: "Substack 网页端真实费率是多少？",
        answer: "美卡网页订阅合计 13.6% + $0.30（Substack 10% + Stripe 2.9%+$0.30 + Stripe Billing 0.7%）。",
      },
      {
        question: "$5/月 Substack 订阅我实际到手多少？",
        answer: "美卡网页端每单扣 $0.98（19.6%），净到手 $4.02；若读者买 $50 年付，总扣 $7.10（14.2%），每人每年多留 $4.66。",
      },
      {
        question: "免费发 Substack 邮件收费吗？",
        answer: "完全免费，不限免费订阅者数量。",
      },
    ],
  },

  stripe: {
    category: "直连支付通道",
    headlineRate: "2.9% + $0.30（+ 国际 / 订阅 / 计税）",
    heroSummary:
      "直连支付基准线：美卡 2.9% + $0.30 起步，支持逐项勾选国际卡 (+1.5%)、换汇 (+1.0%)、Stripe Billing (+0.7%) 与 Stripe Tax (+0.5%)。",
    feeHighlights: [
      "美国本地在线卡基础费率维持 2.9% + $0.30，0 固定月费。",
      "常见附加项逐项叠加：非美卡 +1.5%、换汇 +1.0%、Stripe Billing +0.7%、Stripe Tax Basic +0.5%。",
      "直连 Stripe 不是 MoR 包税平台，全球 VAT/销售税注册与申报需卖家自行负责。",
    ],
    formulaSummary: [
      "美国本地刷卡 = 标价 × 2.9% + $0.30",
      "国际 SaaS（含 Billing + Tax）= 标价 × (2.9% + 1.5% + 0.7% + 0.5%) + $0.30 = 5.6% + $0.30",
    ],
    hiddenFeeWarnings: [
      "一旦同时叠加国际卡 (+1.5%)、换汇 (+1.0%)、Billing (+0.7%) 与 Tax (+0.5%)，直连 Stripe 总费率会升至 6.6% + $0.30，反而高于 Paddle 或 Creem 且不代报税。",
      "每笔争议拒付（Chargeback）需支付 $15 处理费。",
    ],
    bestFor: "已有成熟企业主体与财税合规流程、追求极低本地刷卡费率的 SaaS 与电商。",
    faqs: [
      {
        question: "做国际订阅 SaaS 时，直连 Stripe 真实费率是多少？",
        answer: "2.9%+$0.30 基础费 + 1.5% 国际卡 + 0.7% Stripe Billing = 5.1% + $0.30（如涉及跨币种换汇另加 1.0%）。",
      },
      {
        question: "用 Stripe 收款想净到手 $100 应该标价多少？",
        answer: "美国本地卡（2.9%+$0.30）下建议标价 $103.30，扣除 $3.30 通道费后正好净收 $100.00。",
      },
      {
        question: "Stripe 像 Paddle 一样帮我代缴欧盟 VAT 吗？",
        answer: "标准直连 Stripe 不是 MoR。Stripe Tax（+0.5%）只帮你算税，注册税号和定期报税仍需企业自行完成。",
      },
    ],
  },

  paypal: {
    category: "直连支付通道",
    headlineRate: "3.49% + $0.49（Checkout）/ 2.89%+$0.29",
    heroSummary:
      "支持 PayPal 商户三档费率：PayPal Checkout (3.49%+$0.49)、标准刷卡 (2.99%+$0.49) 与高级刷卡 (2.89%+$0.29)，含跨境 +1.5% 与换汇点差。",
    feeHighlights: [
      "美国商户 PayPal Checkout / Guest Checkout 保持 3.49% + $0.49；标准借记/信用卡为 2.99% + $0.49。",
      "通过审核的商户启用 PayPal Expanded / Advanced Card Checkout 可享更低的 2.89% + $0.29。",
      "跨境商业交易加收 +1.50%，涉及跨币种换汇通常另含 3%–4% 汇率点差。",
    ],
    formulaSummary: [
      "PayPal Checkout（美国本地）= 标价 × 3.49% + $0.49",
      "跨境 PayPal Checkout = 标价 × (3.49% + 1.50%) + $0.49 = 4.99% + $0.49",
      "Advanced 刷卡通道（美国本地）= 标价 × 2.89% + $0.29",
    ],
    hiddenFeeWarnings: [
      "PayPal 的 3%–4% 跨币种换汇点差是跨境收款最容易被忽略的大头隐形成本。",
      "给买家退款时，原交易手续费通常不退还；标准拒付争议费为 $15。",
    ],
    bestFor: "自由职业者、B2B 服务商、独立电商及买家强烈偏好 PayPal 余额或分期付款的业务。",
    faqs: [
      {
        question: "PayPal 收 $100 商业货款扣多少手续费？",
        answer: "美国本地 PayPal Checkout（3.49%+$0.49）扣 $3.98，实收 $96.02；若买家为跨境账号（+1.5%）则扣 $5.48。",
      },
      {
        question: "怎样拿到 PayPal 更低的 2.89% + $0.29 费率？",
        answer: "在 PayPal Business 后台申请开通 Expanded / Advanced Credit & Debit Card 通道，美国本地刷卡甚至略低于 Stripe。",
      },
      {
        question: "用 PayPal 开票想净收 $100 应该开多少钱？",
        answer: "按美国本地 PayPal Checkout（3.49%+$0.49）倒推，开票 $104.13 扣费后正好净收 $100.00。",
      },
    ],
  },
};

export interface ComparisonZhContent {
  title: string;
  heroSummary: string;
  verdictSummary: string;
  keyDifferences: { topic: string; left: string; right: string }[];
  whenToPickLeft: string[];
  whenToPickRight: string[];
  faqs: { question: string; answer: string }[];
}

export const COMPARISONS_ZH: Record<string, ComparisonZhContent> = {
  "creem-vs-paddle": {
    title: "Creem vs Paddle 费率对比计算器",
    heroSummary:
      "两家都是无国际卡/订阅附加费的一口价 MoR——把 Creem 的 3.9%+$0.40（含提现费）和 Paddle 的 5%+$0.50 放一起算清真实净利。",
    verdictSummary:
      "结账端 Creem（3.9%+$0.40）每单直接比 Paddle（5%+$0.50）便宜 1.1%+$0.10；即便加上 Creem 1%（最低 $7）银行提现费，月销超 $700 后通常依然略省，但 Paddle 在 B2B 发票与 PayPal 结账生态上更成熟。",
    keyDifferences: [
      { topic: "MoR 结账基础费率", left: "3.9% + $0.40 全包", right: "5.0% + $0.50 全包" },
      { topic: "国际卡 / 订阅附加费", left: "$0（已全包）", right: "$0（已全包）" },
      { topic: "银行提现费用", left: "1%（单笔最低 $7）", right: "美元电汇/ACH 免费（非美元换汇 1.5–3%）" },
      { topic: "加密货币 USDC 提现", left: "支持（Polygon USDC 收 2%）", right: "不支持" },
      { topic: "全球 VAT / 销售税（MoR）", left: "全包代报", right: "全包代报" },
    ],
    whenToPickLeft: [
      "做独立 SaaS 或 AI 工具，希望拿低于 5% 的一口价 MoR 且快速上线。",
      "需要 USDC 结算，或希望直接使用内置分销/分成功能。",
    ],
    whenToPickRight: [
      "面向全球 B2B 客户，强依赖 PayPal 结账、规范商业发票与成熟风控合规。",
      "有 Wise / Mercury 美元收款账户，想实现零提现费无损入账。",
    ],
    faqs: [
      {
        question: "加上 Creem 的 1% 提现费后，还比 Paddle 便宜吗？",
        answer: "月流水超过约 $700 后通常依然略便宜（综合约 4.86%+$0.40 vs 5.0%+$0.50），且低客单价产品因固定费少 $0.10 优势更明显。",
      },
      {
        question: "两家都是完整 MoR 包税平台吗？",
        answer: "是的，两家都代收代缴欧盟 VAT、英国 VAT、GST 及美国州销售税。",
      },
    ],
  },
  "dodo-payments-vs-lemon-squeezy": {
    title: "Dodo Payments vs Lemon Squeezy 费率对比",
    heroSummary:
      "Lemon Squeezy 将于 2027-03-31 停服——保留其 5%+$0.50 起基准，对比存量店铺迁往 Dodo Payments（4%+$0.40 起）的真实年度差价。",
    verdictSummary:
      "Lemon Squeezy 已于 2026-11-16 关闭新注册并将于 2027-03-31 停止所有交易与续费（无延期），本页供存量店铺测算迁往 Dodo Payments 的成本变化：刷卡场景（不论美卡或国际卡），Dodo Payments（4%+$0.40 起）每单省 1%+$0.10；仅 PayPal 订单 Dodo 加收较高（+3.0% 对比原 +1.5%）。",
    keyDifferences: [
      { topic: "平台状态（2027）", left: "在营 MoR（支持迁移接入）", right: "已停新注册 · 2027-03-31 停服" },
      { topic: "MoR 基础费率（美卡）", left: "4.0% + $0.40", right: "5.0% + $0.50（迁出对照）" },
      { topic: "国际卡加收", left: "+1.5%（共 5.5% + $0.40）", right: "+1.5%（共 6.5% + $0.50）" },
      { topic: "订阅续费加收", left: "+0.5%", right: "+0.5%" },
      { topic: "PayPal 结账加收", left: "+3.0%", right: "+1.5%" },
      { topic: "提现费用", left: "满 $1,000 免费（不满收 $5）", right: "依币种约 1.5% 汇损" },
    ],
    whenToPickLeft: [
      "存量 Lemon Squeezy 店铺需在 2027-03-31 前迁出，且客户以刷卡 / Apple Pay / Google Pay 为主，每单可立省 1% + $0.10。",
      "希望接入在营 MoR，支持全球快速审核与印度 UPI 等多国本地支付方式。",
    ],
    whenToPickRight: [
      "已于 2026-11-16 停止新店注册，2027-03-31 停止全部交易与续费（无延期），不再推荐新开户。",
      "本列仅作为存量店铺迁往 Dodo Payments、Paddle、Polar、Creem 或 Stripe Managed Payments 时的基准对照。",
    ],
    faqs: [
      {
        question: "Lemon Squeezy 什么时候停止处理交易和续费？",
        answer:
          "按官方迁移文档（docs.lemonsqueezy.com/migration），2026-11-16 起已停新用户与新店铺注册，2026-12-02 推出 Stripe Managed Payments 迁移工具，建议最晚 2027 年 1 月中旬启动迁移（约 8 周），2027-03-31 停止全部交易及存量订阅续费且不延期。",
      },
      {
        question: "2027-03-31 前从 Lemon Squeezy 迁往 Dodo Payments 一年省多少？",
        answer:
          "以每月 100 单 $29 刷卡订阅（$2,900/月）计，迁往 Dodo Payments 每月省 $39、一年多留 $468（美卡与国际卡均省 1%+$0.10）。若 PayPal 订单占比较高，请对照 Paddle（5%+$0.50 全包）测算。",
      },
      {
        question: "PayPal 订单在 Dodo Payments 上会比原 Lemon Squeezy 贵吗？",
        answer:
          "是的，Dodo 对 PayPal 加收 +3.0%（共 7.0%+$0.40），高于原 Lemon Squeezy 的 +1.5%（6.5%+$0.50）；高 PayPal 占比的迁移店铺通常更适合对比 Paddle（5%+$0.50 全包）。",
      },
      {
        question: "新店还能选 Lemon Squeezy 吗？",
        answer: "不能，2026-11-16 起已关闭新注册，新店应直接对比 Dodo Payments、Paddle、Polar.sh 或 Creem。",
      },
    ],
  },
  "lemon-squeezy-vs-paddle": {
    title: "Lemon Squeezy vs Paddle 费率对比计算器",
    heroSummary:
      "Lemon Squeezy 将于 2027-03-31 停止所有交易与续费——对比存量店铺迁往 Paddle 一口价 5% + $0.50 后每年能多留多少净收入。",
    verdictSummary:
      "Lemon Squeezy 已于 2026-11-16 停新注册并将于 2027-03-31 彻底停服（含存量续费，无延期）。存量店铺迁往 Paddle 后，美区一次性刷卡费率持平（5%+$0.50），而国际卡、PayPal 或周期订阅业务因去掉累加附加费，通常每年可多留 2%～3.5% 毛营收。",
    keyDifferences: [
      { topic: "平台状态（2027）", left: "已停新注册 · 2027-03-31 停服", right: "在营全球 MoR（支持迁移接入）" },
      { topic: "MoR 基础费率", left: "5% + $0.50（迁出对照）", right: "5% + $0.50" },
      { topic: "国际（非美）卡加收", left: "+1.5% 附加费", right: "$0（已全包）" },
      { topic: "PayPal 结账加收", left: "+1.5% 附加费", right: "$0（已全包）" },
      { topic: "周期订阅续费加收", left: "+0.5% 附加费", right: "$0（已全包）" },
      { topic: "非美元提现汇损", left: "依提现方式约 1.5%", right: "非美元提现约 1.5%–3%" },
      { topic: "全球 VAT / 销售税（MoR）", left: "仅维持至 2027-03-31", right: "全包代报" },
    ],
    whenToPickLeft: [
      "已于 2026-11-16 关闭新注册，2027-03-31 停止所有交易与存量续费（无延期），不可用于新店开户。",
      "仅用于存量店铺在 2027 年 1 月中旬前对照当前成本，评估迁往 Paddle 或 Stripe Managed Payments。",
    ],
    whenToPickRight: [
      "存量 Lemon Squeezy 店铺需在 2027-03-31 前无缝承接国际买家、PayPal 或周期订阅 SaaS。",
      "想要稳定美元一口价 5% + $0.50、免国际卡与续费附加费，并完整保留全球 MoR 包税合规。",
    ],
    faqs: [
      {
        question: "Lemon Squeezy 什么时候停止处理交易和存量订阅续费？",
        answer:
          "根据官方迁移文档（docs.lemonsqueezy.com/migration），Lemon Squeezy 于 2026-11-16 停新注册、2026-12-02 上线 Stripe Managed Payments 迁移工具、建议最晚 2027 年 1 月中旬启动迁移（约 8 周），并于 2027-03-31 正式停止所有交易与存量订阅续费，不提供延期。",
      },
      {
        question: "存量店铺在 2027-03-31 前迁往 Paddle 能省多少手续费？",
        answer:
          "美区一次性刷卡两家同为 5% + $0.50；但国际卡订阅场景 Lemon Squeezy 实扣 7.0% + $0.50、Paddle 美元结算保持 5% + $0.50（直省 2%，月入 $5,000 一年多留 $1,200）；国际 PayPal 订阅（8.5% vs 5%）更可省 3.5%。",
      },
      {
        question: "两家都是完整 MoR 包税平台吗？",
        answer:
          "两家均为处理欧盟 VAT、英国 VAT、GST 与美国销售税的 MoR，但 Lemon Squeezy 将于 2027-03-31 停服；迁往 Paddle 可延续完整的全球包税合规。",
      },
      {
        question: "存量店铺迁去 Paddle 还是用官方 Stripe Managed Payments 迁移工具？",
        answer:
          "Stripe Managed Payments（app.lemonsqueezy.com/migration）仅限符合资格的地区与业务；若不符合资格，或看重 Paddle 5% + $0.50 全包（含 PayPal 与 B2B 发票），Paddle 是最稳妥的直接迁移方案之一。",
      },
    ],
  },
  "polar-vs-paddle": {
    title: "Polar.sh vs Paddle 费率对比计算器",
    heroSummary:
      "深度对比 Polar.sh 四档阶梯 MoR 定价与 Paddle 一口价 5%+$0.50——含国际卡加价与套餐回本测算。",
    verdictSummary:
      "美卡为主且月流水超 $1,500 时，Polar Pro（$20/月+3.8%+$0.40）比 Paddle 更便宜；若国际非美卡占比极高（Polar 另加 1.5%），Paddle 依然非常抗打。",
    keyDifferences: [
      { topic: "免费入门档费率", left: "5.0% + $0.50（Starter）", right: "5.0% + $0.50" },
      { topic: "大额阶梯降费", left: "Pro 3.8% · Growth 3.6% · Scale 3.4%", right: "需商务定制报价" },
      { topic: "国际卡加收", left: "+1.5% 附加费", right: "$0（已全包）" },
      { topic: "订阅附加费", left: "0%（全档位已取消）", right: "0%（已全包）" },
      { topic: "MoR 全球包税", left: "支持", right: "支持" },
    ],
    whenToPickLeft: [
      "做开发者工具、AI 应用或开源 SaaS，美区客户为主且 MRR 过 $1,500。",
      "喜欢公开透明自助降费档位，最低可到 3.4%+$0.30。",
    ],
    whenToPickRight: [
      "欧美亚全球买家分散，非美卡或 PayPal 支付占比高。",
      "想要简单稳定的一口价 5%+$0.50，无国际卡加价。",
    ],
    faqs: [
      {
        question: "月流水多少时 Polar Pro 比 Paddle 便宜？",
        answer: "美卡订单下，月毛收入超过约 $1,379–$1,650 后，Polar Pro（$20/月+3.8%+$0.40）即开始反超 Paddle。",
      },
      {
        question: "Polar 对国际卡多收费吗？",
        answer: "是的，Polar 对非美卡加收 +1.5%，Paddle 结账端不另收国际卡费。",
      },
    ],
  },
  "gumroad-vs-lemon-squeezy": {
    title: "Gumroad vs Lemon Squeezy 费率对比计算器",
    heroSummary:
      "Lemon Squeezy 将于 2027-03-31 停服——测算存量 Lemon Squeezy 店铺若迁往 Gumroad 会多花多少手续费，再对照更低费率替代方案。",
    verdictSummary:
      "虽然历史上 Lemon Squeezy 比 Gumroad 直客省约 5.9%–7.9%，但 Lemon Squeezy 已于 2026-11-16 停新注册并将于 2027-03-31 停止全部交易与续费（无延期）。存量店铺若迁往 Gumroad 直客，手续费将明显上升（除非依赖 Discover 市场流量），迁移前建议同步对比 Paddle、Dodo Payments、Payhip、Creem 与 Polar。",
    keyDifferences: [
      { topic: "平台状态（2027）", left: "在营 MoR 店铺平台", right: "已停新注册 · 2027-03-31 停服" },
      { topic: "美卡直客费率", left: "12.9% + $0.80（含卡费）", right: "5.0% + $0.50（迁出对照）" },
      { topic: "国际卡直客费率", left: "约 14.4% + $0.80", right: "6.5% + $0.50" },
      { topic: "内置市场流量", left: "支持 Discover（抽 30%）", right: "无市场流量（自带流量）" },
      { topic: "大额阶梯折扣", left: "月销超 $20k 降至 5%+$0.50", right: "2027-03-31 停止服务" },
      { topic: "全球 VAT / 销售税", left: "MoR 全包", right: "仅维持至 2027-03-31" },
    ],
    whenToPickLeft: [
      "需要零门槛开店并借助 Gumroad Discover 获取自然市场流量。",
      "存量小型数字商品希望最快承接迁出，且能接受较高直客抽成。",
    ],
    whenToPickRight: [
      "已于 2026-11-16 停止新店注册，2027-03-31 停止全部交易与续费（无延期），不可用于新开店。",
      "仅保留作现有成本基准——若想在迁出后保持低费率，请对比 Paddle、Dodo Payments、Payhip、Creem 或 Polar。",
    ],
    faqs: [
      {
        question: "Lemon Squeezy 什么时候停止处理交易和续费？",
        answer:
          "按官方迁移文档（docs.lemonsqueezy.com/migration），2026-11-16 停新注册、2026-12-02 上线 Stripe Managed Payments 迁移工具、建议最晚 2027 年 1 月中旬启动迁移（约 8 周），2027-03-31 彻底停止所有交易及存量订阅续费，不延期。",
      },
      {
        question: "存量 Lemon Squeezy 店铺迁往 Gumroad 会多交多少手续费？",
        answer:
          "以 70 单 $29 美卡直客（$2,030/月）计，原 Lemon Squeezy 基准扣 $136.50/月，迁往 Gumroad 直客则扣 $317.87/月，每月多扣 $181.37（一年多花 $2,176）。若想控制费率，建议对比 Paddle（5%+$0.50）、Dodo（4%+$0.40）或 Payhip（Free 5%+卡费 / Plus $29+2%+卡费）。",
      },
      {
        question: "现在还能从 Gumroad 搬到 Lemon Squeezy 省手续费吗？",
        answer:
          "不能。Lemon Squeezy 已于 2026-11-16 关闭新注册并将于 2027-03-31 停服。想从 Gumroad 降本的创作者应改看 Payhip、Paddle、Dodo Payments、Polar.sh 或 Creem。",
      },
      {
        question: "两家都自动处理欧盟 VAT 吗？",
        answer:
          "两家均为处理全球数字税的 Merchant of Record，但 Lemon Squeezy 将于 2027-03-31 停服；Gumroad 继续在营，而 Paddle、Dodo、Polar 与 Creem 也能以更低费率提供完整 MoR 包税。",
      },
    ],
  },
  "stan-store-vs-gumroad": {
    title: "Stan Store vs Gumroad 费率对比计算器",
    heroSummary:
      "$29/月 + 0% 抽成 vs $0/月 + 10%+$0.50 每单——一键算出你的精确回本线和年度省钱差额。",
    verdictSummary:
      "月销低于 ~$290 时 Gumroad（0 月费）更省；一旦月销突破 $300，Stan Store 的 0% 抽成迅速反超，月销 $1,200 时一年多留超 $1,100。",
    keyDifferences: [
      { topic: "固定月费", left: "$29/月 Creator（$99 Pro）", right: "$0/月" },
      { topic: "平台交易抽成", left: "全套餐 0%", right: "直客 10%+$0.50（Discover 30%）" },
      { topic: "支付通道费", left: "Stripe 2.9%+$0.30 / PayPal", right: "卡费 2.9%+$0.30 / PayPal" },
      { topic: "MoR 全球包税", left: "卖家自行处理", right: "全包代报（MoR）" },
      { topic: "核心适用场景", left: "TikTok/IG 简介页一键成交与漏斗", right: "零固定成本试水与 Discover 流量" },
    ],
    whenToPickLeft: [
      "通过 TikTok/IG/YouTube 引流且月销稳定超过 $300，想彻底摆脱 10% 平台抽成。",
      "需要移动端高转化 Link-in-bio 店铺、日程预约与加购漏斗。",
    ],
    whenToPickRight: [
      "月销还在 $250 以下验证阶段，不想背固定月费。",
      "希望平台作为 MoR 全自动代收代报全球 VAT 与销售税。",
    ],
    faqs: [
      {
        question: "月销多少时 Stan Store 比 Gumroad 便宜？",
        answer: "约 $250–$290/月即可回本。比如 10 单 $29（$290/月），Gumroad 额外平台抽成就达 $34，已贵过 Stan 的 $29 月费。",
      },
      {
        question: "Stan Store 像 Gumroad 一样代报税吗？",
        answer: "不代报。Gumroad 是 MoR 包税，而 Stan Store 直连你的 Stripe/PayPal，税务由卖家自理。",
      },
    ],
  },
  "gumroad-vs-payhip": {
    title: "Gumroad vs Payhip 费率对比计算器",
    heroSummary:
      "测算从 Gumroad 直客切换到 Payhip Free（5%）、Plus（$29/月+2%）或 Pro（$99/月+0%）后各营收段的年度省钱额。",
    verdictSummary:
      "只要自己带流量，Payhip 在每个营收阶段都比 Gumroad 省钱：免费档第一天就每单省 5%+$0.50，月销过 $967 升 Plus 更划算。",
    keyDifferences: [
      { topic: "免费档实际费率（美卡）", left: "12.9% + $0.80", right: "7.9% + $0.30（5%+Stripe）" },
      { topic: "付费降费套餐", left: "无（需月销超 $20k 才降）", right: "Plus $29/月 (2%) · Pro $99/月 (0%)" },
      { topic: "打款速度", left: "按周定期结算", right: "直入 Stripe/PayPal 即时到账" },
      { topic: "平台自带流量", left: "Gumroad Discover（30%）", right: "无（自带流量）" },
    ],
    whenToPickLeft: [
      "Discover 市场确实给你带来了可观的自然成交。",
      "没有自己的 Stripe/PayPal，需要 Gumroad 代收代税。",
    ],
    whenToPickRight: [
      "已有 Stripe/PayPal 且自带流量，想要更低费率与即时到账。",
      "月销超 $1,000，希望用固定月费封顶抽成。",
    ],
    faqs: [
      {
        question: "Payhip 免费档真的比 Gumroad 便宜吗？",
        answer: "是的，Payhip Free（7.9%+$0.30）比 Gumroad 直客（12.9%+$0.80）直接少 5%+$0.50。",
      },
      {
        question: "用 Payhip 必须有自己的 Stripe 或 PayPal 吗？",
        answer: "是的，Payhip 直连你的 Stripe 或 PayPal 账号收款。",
      },
    ],
  },
  "buy-me-a-coffee-vs-kofi": {
    title: "Buy Me a Coffee vs Ko-fi 费率对比计算器",
    heroSummary:
      "对比 Buy Me a Coffee 8.4%+$0.30（仅 Stripe）与 Ko-fi 0% 打赏 / $12 Gold 封顶及 PayPal 支持的真实到手差价。",
    verdictSummary:
      "默认费率下 Ko-fi 全面占优：关掉 Standard 后一次性打赏 0% 平台费，月销过 $240 用 Gold 封顶 $12/月，还支持 PayPal；Buy Me a Coffee 仅在开启「由粉丝承担卡费」时能缩小差距。",
    keyDifferences: [
      { topic: "一次性打赏平台费", left: "固定 5%", right: "0%（关闭 Standard 模式）" },
      { topic: "商店 / 会员平台费", left: "固定 5%", right: "免费档 5% · Gold $12/月享 0%" },
      { topic: "Stripe 提现附加费", left: "+0.5% 提现处理费", right: "$0" },
      { topic: "PayPal 提现支持", left: "不支持（仅 Stripe）", right: "支持（Stripe + PayPal）" },
      { topic: "粉丝承担卡费开关", left: "内置支持", right: "未内置" },
    ],
    whenToPickLeft: [
      "喜欢极简打赏页面，并打算开启「由粉丝承担刷卡费」。",
      "所在地支持 Stripe 且不需要 PayPal 收款。",
    ],
    whenToPickRight: [
      "想拿一次性打赏 0% 平台费，或月销超 $240 用 $12 Gold 封顶费用。",
      "所在地区不支持 Stripe，或粉丝习惯用 PayPal 打赏。",
    ],
    faqs: [
      {
        question: "为什么默认设置下 Ko-fi 比 Buy Me a Coffee 更省钱？",
        answer: "Buy Me a Coffee 默认收 5% + Stripe 2.9%+$0.30 + 0.5% 提现 = 8.4%+$0.30；Ko-fi 一次性打赏 0% 平台费（仅 2.9%+$0.30），商店/会员超过 $240/月还有 $12 Gold 封顶。",
      },
      {
        question: "哪一家支持 PayPal 提现？",
        answer: "只有 Ko-fi 支持 PayPal 提现，Buy Me a Coffee 现已仅支持 Stripe。",
      },
    ],
  },
  "substack-vs-patreon": {
    title: "Substack vs Patreon 费率对比计算器",
    heroSummary:
      "新创作者在两家都是 10% 平台费——对比 Stripe Billing 0.7% 附加费、Patreon 老号档位与 iOS 内购对净收入的影响。",
    verdictSummary:
      "新创作者网页端刷卡时，Patreon Standard（12.9%+$0.30）比 Substack（13.6%+$0.30）省 0.7%；持有 5%/8% 老 Patreon 账号则优势更大。",
    keyDifferences: [
      { topic: "新创作者平台费", left: "10%", right: "10% Standard（2025.8 后）" },
      { topic: "网页刷卡处理费", left: "2.9% + $0.30 + 0.7% Stripe Billing", right: "2.9% + $0.30（老号 ≤$3 为 5%+$0.10）" },
      { topic: "美卡网页总费率", left: "13.6% + $0.30", right: "12.9% + $0.30" },
      { topic: "核心增长优势", left: "Notes 广场与专栏互相推荐", right: "多档权益、播客与粉丝社群" },
    ],
    whenToPickLeft: [
      "核心内容是付费邮件专栏，看重 Substack 内部推荐裂变。",
      "想要零配置一体化发信 + 付费墙。",
    ],
    whenToPickRight: [
      "做播客、视频、绘画或社群，需要多档位会员权益。",
      "拥有 5% 或 8% 的老 Patreon 祖传账号。",
    ],
    faqs: [
      {
        question: "为什么 Substack 网页端比 Patreon 贵 0.7%？",
        answer: "因为 Substack 额外透传了 0.7% 的 Stripe Billing 订阅计费费，总计 13.6%+$0.30，而 Patreon 为 12.9%+$0.30。",
      },
      {
        question: "怎么在两家都省下更多手续费？",
        answer: "主推年付套餐（减少 11 次 $0.30 固定笔数费），并引导粉丝通过浏览器网页端而非 iOS App 内付费。",
      },
    ],
  },
  "stripe-vs-paypal": {
    title: "Stripe vs PayPal 费率对比计算器",
    heroSummary:
      "对比 Stripe 美卡 2.9%+$0.30 与 $5 封顶 ACH，以及 PayPal 标准结账（3.49%+$0.49）、高级刷卡（2.89%+$0.29）与跨境汇损。",
    verdictSummary:
      "标准结账场景下，Stripe（2.9%+$0.30）每单比 PayPal Checkout（3.49%+$0.49）省 0.59%+$0.19，且 Stripe 约 1% 换汇远低于 PayPal 的 3%–4% 汇损。仅当开通 PayPal Advanced Card（2.89%+$0.29）且为纯美元国内卡时，PayPal 略微反超。",
    keyDifferences: [
      { topic: "美区标准线上费率", left: "2.9% + $0.30（刷卡）", right: "3.49% + $0.49（PayPal Checkout）" },
      { topic: "直连刷卡结账", left: "2.9% + $0.30", right: "标准 2.99%+$0.49 / 高级 2.89%+$0.29" },
      { topic: "国际卡 / 跨境商业加收", left: "+1.5% 国际卡", right: "+1.5% 跨境商业收款" },
      { topic: "货币转换（FX 汇损）", left: "+1.0% 换汇费", right: "约 3.0%–4.0% 汇率点差" },
      { topic: "美国银行转账（ACH）", left: "0.8%（单笔 $5 封顶）", right: "标准商户结账不支持" },
    ],
    whenToPickLeft: [
      "买家以信用卡、Apple Pay 或美国 ACH 银行转账为主，想压低单笔固定费与换汇成本。",
      "做 SaaS 订阅、API 计费或高客单价大额发票（ACH 封顶 $5 优势巨大）。",
    ],
    whenToPickRight: [
      "客户强依赖 PayPal 余额、分期（Pay Later）或无信用卡支付习惯。",
      "美区企业号获批 PayPal Advanced Card（2.89%+$0.29）且主要收美元。",
    ],
    faqs: [
      {
        question: "一笔 $50 的美国本土订单，Stripe 比 PayPal 省多少？",
        answer: "Stripe 扣 $1.75（2.9%+$0.30），PayPal Checkout 扣 $2.24（3.49%+$0.49），每单省 $0.49；按每月 50 单算一年多留 $294。",
      },
      {
        question: "什么情况下 PayPal 比 Stripe 更便宜？",
        answer: "开通 PayPal Advanced Credit and Debit Card Payments 后，美国国内刷卡降至 2.89%+$0.29，在不涉及换汇时略低于 Stripe 的 2.9%+$0.30。",
      },
    ],
  },
  "stripe-vs-paddle": {
    title: "Stripe vs Paddle 费率对比计算器",
    heroSummary:
      "Stripe 基础费率 2.9%+$0.30 起步更低，但叠加国际卡、Billing（+0.7%）和 Tax（+0.5%）后差距迅速缩小——算清何时选 Paddle 5%+$0.50 全包 MoR。",
    verdictSummary:
      "纯美区一次性刷卡时，直连 Stripe（2.9%+$0.30）比 Paddle（5%+$0.50）多留 2.1%+$0.20。但一旦涉及海外订阅并叠加 Stripe Billing（+0.7%）与 Stripe Tax（+0.5%），Stripe 升至 5.6%+$0.30（含换汇达 6.6%），反超 Paddle 且仍需自己申报全球 VAT/销售税。",
    keyDifferences: [
      { topic: "美区基础刷卡费率", left: "2.9% + $0.30", right: "5.0% + $0.50 全包" },
      { topic: "国际卡 + 订阅 + 税务套件", left: "5.6%+$0.30（+1.5%国际/+0.7%Billing/+0.5%Tax）", right: "5.0% + $0.50 全包" },
      { topic: "全球 VAT / 销售税申报", left: "卖家自报自缴（Stripe Tax 仅算税）", right: "全包（完整 MoR 代报）" },
      { topic: "PayPal 结账支持", left: "非原生内置（需另接）", right: "原生内置，维持 5%+$0.50" },
      { topic: "非美元结算换汇", left: "+1.0% 换汇费", right: "美元入账免费（非美元约 1.5%–3%）" },
    ],
    whenToPickLeft: [
      "超 70% 营收来自美国本土卡或大额 ACH（$5 封顶），且公司已有成熟财税申报体系。",
      "需要深度自定义计费逻辑、Stripe Connect 平台分账或完全掌控支付网关。",
    ],
    whenToPickRight: [
      "面向全球销售 SaaS，希望 Paddle 作为 MoR 彻底接管欧盟 VAT、英国 VAT、GST 与美州税申报。",
      "国际卡与 PayPal 订单占比高，叠加后的 Stripe 成本已逼近甚至超过 Paddle 的 5%+$0.50。",
    ],
    faqs: [
      {
        question: "直连 Stripe 真的可能比 Paddle 更贵吗？",
        answer: "会。国际 SaaS 订阅叠加 Stripe Billing（+0.7%）与 Stripe Tax（+0.5%）后总计 5.6%+$0.30（若含 1% 换汇达 6.6%），不仅贵过 Paddle 美元结算的 5%+$0.50，还另需承担海外报税会计成本。",
      },
      {
        question: "开了 Stripe Tax 就算 MoR 吗？",
        answer: "不算。Stripe Tax（+0.5%）只负责算税与阈值追踪，法律主体和各国税表申报义务仍归商家本人。",
      },
    ],
  },
  "whop-vs-gumroad": {
    title: "Whop vs Gumroad 费率对比计算器",
    heroSummary:
      "对比 Whop 2.7%+$0.30 低门槛起步（可选计费、代税与社群插件）与 Gumroad 直客 12.9%+$0.80 及 Discover 30% 抽成。",
    verdictSummary:
      "自带流量场景下，Whop 显著胜出：即便开启 Radar/3DS（$0.10）、订阅计费（+0.5%）与代报税（+2.0%），合计 5.2%+$0.40 仍比 Gumroad 直客（12.9%+$0.80）每单省 7.7%+$0.40。只有强依赖 Discover 自然流量或不想管全球税时，Gumroad 才具价值。",
    keyDifferences: [
      { topic: "美区直客刷卡费率", left: "2.7% + $0.30（+$0.10 风控/3DS）", right: "12.9% + $0.80（10%+$0.50 + 卡费）" },
      { topic: "可选增值模块费用", left: "+0.5% Billing · +2% 代税 · +3% 社群插件", right: "包含在 10%+$0.50 平台抽成内" },
      { topic: "内置市场流量", left: "Whop Marketplace（可选）", right: "Gumroad Discover（全包 30%）" },
      { topic: "全球税费合规", left: "可选 +2% 代收代缴模块", right: "默认内置 MoR 全球包税" },
      { topic: "PayPal 与 ACH 支持", left: "支持美国 ACH（0.8% $5 封顶），无 PayPal", right: "支持 PayPal，无 ACH" },
    ],
    whenToPickLeft: [
      "自带流量卖课程、付费社群、软件或陪跑，想从 2.7%+$0.30 起步保住利润。",
      "运营 Discord/Telegram 会员或订阅制圈子，不想被 Gumroad 抽走 12.9%+。",
    ],
    whenToPickRight: [
      "销售轻量数字下载品，希望零配置由 MoR 全自动代报欧盟与美国销售税。",
      "买家习惯用 PayPal，或希望借助 Gumroad Discover 市场获取冷启动流量。",
    ],
    faqs: [
      {
        question: "月销 $2,000 从 Gumroad 转到 Whop 一年省多少？",
        answer: "以 70 单 $29 美区直客（$2,030/月）计，Gumroad 扣 $317.87/月，Whop（含 Radar/3DS）仅扣 $82.81/月，一年多留 $2,820；即便加开 +2% 代税与 +0.5% 计费，每年仍多省超 $2,200。",
      },
      {
        question: "Whop 像 Gumroad 一样支持 PayPal 吗？",
        answer: "不支持。Whop 支持银行卡、Apple/Google Pay 与美国 ACH，若必须提供 PayPal 请优先考虑 Gumroad 或 Payhip。",
      },
    ],
  },
  "whop-vs-stan-store": {
    title: "Whop vs Stan Store 费率对比计算器",
    heroSummary:
      "Whop $0 月租 + 模块化插件 vs Stan Store $29–$299/月 + 0% 抽成 + Stripe——一键测算当前月销下哪家创作者店铺更划算。",
    verdictSummary:
      "仅用基础收款（2.7%+$0.40 含风控/3DS）时，Whop 凭借 $0 月租和更低刷卡点位，几乎在所有销量段都比 Stan Store Creator（$29/月+2.9%+$0.30）省钱。只有当你开启 Whop 的 +2% 代税或 +3% 社群插件且月销较高，或需要 Stan 的社媒 Link-in-bio 漏斗与 PayPal 时，Stan Store 才更具性价比。",
    keyDifferences: [
      { topic: "固定月费套餐", left: "$0/月", right: "$29/月 Creator · $99 Pro · $299 Max" },
      { topic: "美区基础刷卡费率", left: "2.7%+$0.30（+$0.10 风控/3DS）", right: "0% Stan + Stripe 2.9%+$0.30" },
      { topic: "进阶功能附加费", left: "+0.5% Billing · +2% 代税 · +3% 社群插件", right: "漏斗与加购包含在 $99 Pro 月费中" },
      { topic: "PayPal 结账支持", left: "不支持（卡 + 美国 ACH）", right: "支持（3.49%+$0.49）" },
      { topic: "核心适用场景", left: "付费社群、训练营与数字产品", right: "TikTok/IG 简介页一键收款与预约" },
    ],
    whenToPickLeft: [
      "希望 $0 固定月费起步，同时经营 Discord/Telegram 社群或数字课程。",
      "卖高客单价陪跑，需要美国 ACH（0.8% $5 封顶）且不依赖 PayPal。",
    ],
    whenToPickRight: [
      "主要在 TikTok/Instagram 靠简介链接转化，需要移动端单页漏斗、日程预约与邮件自动化。",
      "客户常用 PayPal，或高销量下固定 $29/月比开启 Whop +2% 代税/+3% 插件更省钱。",
    ],
    faqs: [
      {
        question: "Whop 比 Stan Store 便宜吗？",
        answer: "基础美卡收款下是的：Whop（$0/月 + 2.7%+$0.40）既省下 $29/月月租又比 Stripe 少 0.2%。但若开启 Whop 的 +2% 代税或 +3% 插件，月销超过 $1,000–$1,500 后 Stan Store 会反超。",
      },
      {
        question: "Whop 和 Stan Store 都是完整 MoR 包税平台吗？",
        answer: "默认都不是。Stan Store 需创作者自行报税；Whop 则提供可选的 +2% 代收代缴税务插件。",
      },
    ],
  },
};

export function localizeBreakdownLabel(label: string, locale: Locale): string {
  if (locale === "en") return label;
  return label
    .replace(/^Creem MoR all-in fee \((.+)\)$/, "Creem MoR 全包费 ($1)")
    .replace("Creem bank payout fee (1%, $7 min)", "Creem 银行提现费 (1%，最低 $7)")
    .replace("Creem bank payout estimate (1%, $7 min)", "Creem 银行提现费估算 (1%，最低 $7)")
    .replace("Creem USDC Polygon payout fee (2.0%)", "Creem USDC (Polygon) 提现费 (2.0%)")
    .replace(/^Dodo Payments base MoR fee \((.+)\)$/, "Dodo Payments 基础 MoR 费 ($1)")
    .replace(/^International payment surcharge \((.+)\)$/, "国际支付附加费 ($1)")
    .replace(/^Subscription & usage billing surcharge \((.+)\)$/, "订阅与按量计费附加费 ($1)")
    .replace(/^PayPal \/ BNPL surcharge \((.+)\)$/, "PayPal / BNPL 结账附加费 ($1)")
    .replace(/^Paddle MoR all-in fee \((.+)\)$/, "Paddle MoR 全包费 ($1)")
    .replace("Estimated non-USD FX payout margin (~2.0%)", "非美元结算汇损估算 (约 2.0%)")
    .replace(/^Lemon Squeezy base MoR fee \((.+)\)$/, "Lemon Squeezy 基础 MoR 费 ($1)")
    .replace("International card surcharge (+1.5%)", "国际（非美）卡附加费 (+1.5%)")
    .replace("PayPal checkout surcharge (+1.5%)", "PayPal 结账附加费 (+1.5%)")
    .replace("Subscription renewal surcharge (+0.5%)", "订阅续费附加费 (+0.5%)")
    .replace("International payout / FX estimate (~1.5%)", "跨国提现 / 汇损估算 (约 1.5%)")
    .replace(/^Polar (\w+) monthly plan$/, "Polar $1 套餐月费")
    .replace(/^Polar (\w+) MoR fee (.+)$/, "Polar $1 MoR 交易费 $2")
    .replace("Gumroad Discover marketplace fee (30% all-in)", "Gumroad Discover 市场抽成 (30% 全包)")
    .replace(/^Gumroad direct platform fee \((.+)\)$/, "Gumroad 直客平台费 ($1)")
    .replace(
      "Gumroad direct tiered fee (10% first $20k, 5% above + $0.50)",
      "Gumroad 阶梯平台费（前 $20k 按 10%，超出按 5% + $0.50）"
    )
    .replace(/^Stan Store (.+) monthly plan$/, "Stan Store $1 套餐月费")
    .replace(/^Buy Me a Coffee platform fee \((.+)\)$/, "Buy Me a Coffee 平台费 ($1)")
    .replace("Stripe payout processing (+0.5%)", "Stripe 提现处理费 (+0.5%)")
    .replace("International buyer fee (+1.0%)", "非美买家国际附加费 (+1.0%)")
    .replace("Recurring membership fee (+0.5%)", "会员周期订阅附加费 (+0.5%)")
    .replace("PayPal processing (3.49% + $0.49)", "PayPal 通道费 (3.49% + $0.49)")
    .replace("Card processing (2.9% + $0.30)", "信用卡通道费 (2.9% + $0.30)")
    .replace("International card fee estimate (+1.5%)", "国际卡附加费估算 (+1.5%)")
    .replace(/^Apple iOS in-app purchase fee (.+)$/, "Apple iOS 应用内购抽成 $1")
    .replace(/^Apple iOS in-app fee (.+)$/, "Apple iOS 应用内购抽成 $1")
    .replace(/^Substack platform fee \((.+)\)$/, "Substack 平台抽成 ($1)")
    .replace("Stripe card processing (2.9% + $0.30)", "Stripe 卡通道费 (2.9% + $0.30)")
    .replace("Stripe Billing recurring fee (0.7%)", "Stripe Billing 订阅费 (0.7%)")
    .replace("Stripe international card surcharge (+1.5%)", "Stripe 国际卡附加费 (+1.5%)")
    .replace(/^Patreon (.+) fee (.+)$/, "Patreon $1 平台费 $2")
    .replace("Legacy micropayment processing (5% + $0.10 for pledges ≤ $3)", "老号微额通道费 (≤$3 按 5% + $0.10)")
    .replace("Payment processing (2.9% + $0.30)", "支付通道费 (2.9% + $0.30)")
    .replace("Cross-border / currency surcharge estimate (+1.5%)", "跨境 / 货币附加费估算 (+1.5%)")
    .replace(/^Payhip (\w+) monthly plan$/, "Payhip $1 套餐月费")
    .replace(/^Payhip (.+) transaction fee (.+)$/, "Payhip $1 平台抽成 $2")
    .replace(/^Whop base card processing \((.+)\)$/, "Whop 基础卡通道费 ($1)")
    .replace("Radar fraud ($0.07) + 3DS ($0.03)", "Radar 防欺诈 ($0.07) + 3DS ($0.03)")
    .replace("Currency conversion fee (+1.0%)", "货币转换费 (+1.0%)")
    .replace("Whop Billing / subscription suite (+0.5%)", "Whop 订阅计费套件 (+0.5%)")
    .replace("Tax & remittance add-on (+2.0%)", "税务代报附加服务 (+2.0%)")
    .replace("Gated community app fee (+3.0%)", "门禁社群应用费 (+3.0%)")
    .replace("Ko-fi Gold monthly plan ($12/mo)", "Ko-fi Gold 套餐月费 ($12/月)")
    .replace("Ko-fi Standard/Contributor fee (5% on all)", "Ko-fi 默认 Standard 抽成 (全单 5%)")
    .replace("Ko-fi Shop / Membership fee (5%)", "Ko-fi 商店 / 会员抽成 (5%)")
    .replace(/^Stripe domestic card fee \((.+)\)$/, "Stripe 美国本地卡费 ($1)")
    .replace("Stripe Billing recurring fee (+0.7%)", "Stripe Billing 订阅费 (+0.7%)")
    .replace("Stripe Tax Basic (+0.5%)", "Stripe Tax 基础计税 (+0.5%)")
    .replace("PayPal Advanced Card Checkout (2.89% + $0.29)", "PayPal 高级刷卡通道 (2.89% + $0.29)")
    .replace("PayPal Standard Card Processing (2.99% + $0.49)", "PayPal 标准刷卡通道 (2.99% + $0.49)")
    .replace(/^PayPal Checkout commercial fee \((.+)\)$/, "PayPal Checkout 商业收款 ($1)")
    .replace("PayPal cross-border surcharge (+1.5%)", "PayPal 跨境附加费 (+1.5%)")
    .replace("PayPal currency conversion spread (~3.5%)", "PayPal 跨币种换汇点差 (约 3.5%)")
    .replace("PayPal currency conversion estimate (~3.0%)", "PayPal 跨币种换汇估算 (约 3.0%)")
    .replace("Non-USD payout FX estimate (+1.0%)", "非美元提现换汇估算 (+1.0%)")
    .replace("Stripe US ACH Direct Debit (0.8%, $5 cap)", "Stripe 美国 ACH 银行扣款 (0.8%，单笔封顶 $5)")
    .replace("Whop US ACH Direct Debit (0.8%, $5 cap)", "Whop 美国 ACH 银行扣款 (0.8%，单笔封顶 $5)")
    .replace(/ \[(\d+)% card\]$/, " [刷卡占 $1%]")
    .replace(/ \[(\d+)% PayPal\]$/, " [PayPal 占 $1%]")
    .replace(
      /^Buyer VAT \/ Sales Tax \(([\d.]+)% incl\., MoR auto-remitted\)$/,
      "买家 VAT / 销售税（含税 $1%，MoR 自动代缴）"
    )
    .replace(
      /^Buyer VAT \/ Sales Tax \(([\d.]+)% incl\., self-remitted\)$/,
      "买家 VAT / 销售税（含税 $1%，需卖家自行申报）"
    );
}

export function localizeNote(note: string, locale: Locale): string {
  if (locale === "en") return note;
  const map: Record<string, string> = {
    "Merchant of Record: 3.9% + $0.40 flat covers global VAT/sales tax, international cards, and subscriptions.":
      "MoR 全包税：3.9% + $0.40 一口价覆盖全球 VAT/销售税、国际卡与周期订阅。",
    "Note: Payouts incur 1% ($7 min) via bank transfer or 2% via USDC (Polygon). Optional add-ons: Affiliate +2%, Cart Recovery +5%.":
      "提示：银行提现收 1%（最低 $7），Polygon USDC 收 2%；可选插件：分销 +2%、弃单挽回 +5%。",
    "Merchant of Record: $0/mo fixed fee; global VAT, GST & sales tax compliance included.":
      "MoR 全包税：0 月费，包含全球 VAT、GST 与销售税合规。",
    "Standard payouts ≥ $1,000 are free ($5 under $1,000; $25 for non-US USD SWIFT wires).":
      "单笔提现满 $1,000 免费（不满 $1,000 收 $5；非美银行美元电汇 $25）。",
    "Merchant of Record: global VAT, GST & US sales tax handled automatically.":
      "MoR 全包税：自动代收代缴全球 VAT、GST 与美国销售税。",
    "No extra checkout surcharge for international cards, PayPal, or subscriptions.":
      "国际卡、PayPal 与周期订阅均无额外结账附加费。",
    "Merchant of Record: global sales tax & VAT handled by Lemon Squeezy.":
      "MoR 全包税：由 Lemon Squeezy 自动处理全球销售税与 VAT。",
    "Note: Surcharges stack up to 8.5% + $0.50 on international PayPal subscriptions.":
      "提示：国际卡 + PayPal + 订阅三项叠加最高可达 8.5% + $0.50。",
    "Tiered pricing: 0% extra subscription surcharge across all plans.":
      "阶梯定价：全档位取消额外订阅附加费（0%）。",
    "Full Merchant of Record; Stripe payout transfer fees ($2/mo active + 0.25% + $0.25) apply on withdrawal.":
      "完整 MoR 包税；提现时另透传 Stripe 提现费（活跃月 $2 + 0.25% + $0.25）。",
    "Discover sales take a flat 30% cut (card processing included).":
      "Discover 市场归因订单统一按 30% 抽成（已含卡费）。",
    "Volume discount applied: direct sales above $20,000/mo drop from 10% to 5%.":
      "已触发阶梯折扣：月直客超 $20,000 部分平台费从 10% 降至 5%。",
    "Gumroad acts as Merchant of Record for global sales tax and VAT.":
      "Gumroad 作为 MoR 自动代收代缴全球销售税与 VAT。",
    "Stan Store takes 0% platform commission across all plans — only Stripe/PayPal processing and your monthly plan apply.":
      "Stan Store 全套餐 0% 平台抽成，仅收固定月费与 Stripe/PayPal 支付通道费。",
    "Stripe bank cashouts add a small payout fee (0.25% + $0.25, $1.00 min); seller handles own tax compliance.":
      "Stripe 提现至银行另收 0.25% + $0.25（最低 $1.00）；非 MoR，需自行报税。",
    "Supporter-paid fees enabled: buyers cover Stripe card processing at checkout so you only pay the 5% platform fee.":
      "已开启「粉丝承担卡费」：结账端由支持者支付 Stripe 通道费，你仅付 5% 平台费。",
    "Important: Buy Me a Coffee discontinued PayPal payouts — all payments process via Stripe (cards, Apple Pay, Google Pay).":
      "注意：Buy Me a Coffee 已停用 PayPal 提现，所有款项仅通过 Stripe 通道结算。",
    "Official rates: 5% platform + Stripe (2.9% + $0.30) + 0.5% payout = 8.4% + $0.30 domestic US.":
      "官方费率：5% 平台 + Stripe (2.9%+$0.30) + 0.5% 提现 = 美区 8.4% + $0.30。",
    "iOS in-app subscriptions incur Apple's 15% (Small Business) or 30% cut unless billed on the web.":
      "iOS 应用内购会被苹果抽 15%（中小企业计划）或 30%，建议引导网页端订阅。",
    "Web paid subscriptions total 13.6% + $0.30 before international card fees.":
      "网页端美卡订阅合计 13.6% + $0.30（未含国际卡附加费）。",
    "Tip: Annual subscriptions dramatically cut the $0.30 per-charge flat fee compared to monthly billing.":
      "省钱技巧：引导读者选年付，可把每笔 $0.30 固定手续费大幅摊薄。",
    "Creators launching after August 4, 2025 are on Patreon's 10% Standard plan.":
      "2025 年 8 月 4 日后上线的新创作者统一适用 10% Standard 费率。",
    "Patreon's 10% Standard plan applies standard processing (2.9% + $0.30 or PayPal) on ≤ $3 pledges; 5% + $0.10 micropayment rates only apply to Legacy plans.":
      "10% Standard 新档对 ≤ $3 赞助同样按标准 2.9% + $0.30（或 PayPal）扣费；5% + $0.10 微额费率仅限祖传 Legacy 老档。",
    "Status notice: Lemon Squeezy closed new sign-ups (Nov 16, 2026) and winds down processing on March 31, 2027 — benchmark migration costs against Paddle, Creem, Dodo, or Polar.":
      "平台状态提示：Lemon Squeezy 已于 2026 年 11 月 16 日关闭新注册，并将于 2027 年 3 月 31 日停止交易处理——建议用本计算器对比迁移至 Paddle、Creem、Dodo 或 Polar 的成本。",
    "Break-even thresholds: Plus ($29/mo) beats Free past ~$967/mo; Pro ($99/mo) beats Plus past $3,500/mo.":
      "回本线：月销超 $967 选 Plus ($29/月) 更省；月销超 $3,500 选 Pro ($99/月) 更省。",
    "Whop starts at 2.7% + $0.30, but optional billing, tax remittance, and community app fees stack quickly.":
      "Whop 起步为 2.7% + $0.30，但勾选订阅、代报税与社群门禁应用后费率会快速叠加。",
    "Free mode (Standard turned OFF): 0% Ko-fi fee on one-time tips.":
      "已关闭 Standard 收费模式：一次性打赏 0% 平台费。",
    "Account tip: New accounts default to 5% Standard mode; switch it off in payment settings for 0% one-time tips.":
      "避坑提醒：新账号默认开启 5% Standard 模式，去支付设置关掉才能享受一次性打赏 0% 平台费。",
    "Direct Stripe is not a Merchant of Record — you remain responsible for sales tax/VAT registration and filing.":
      "直连 Stripe 非包税平台（非 MoR），需自行负责各国 VAT 与销售税申报。",
    "Direct PayPal is not a Merchant of Record; US merchant schedule adds +1.5% cross-border and ~3%–4% FX spread.":
      "直连 PayPal 非包税平台；商户标准另收跨境 +1.5% 及约 3%–4% 换汇点差。",
    "Tip: Qualifying merchants can enable PayPal Expanded/Advanced Checkout (2.89% + $0.29) to beat standard 3.49% + $0.49.":
      "省钱技巧：符合条件的商业账号可开通 PayPal 高级刷卡通道（2.89%+$0.29），远低于标准 3.49%+$0.49。",
  };
  const extraMap: Record<string, string> = {
    "US ACH Direct Debit caps at $5.00 per payment — ideal for $199+ courses, B2B invoices, and annual plans.":
      "美国 ACH 银行直接扣款单笔最高封顶 $5.00，非常适合 $199+ 高客单课程、B2B 发票与年付 SaaS。",
    "Paddle B2B wire / ACH invoicing is included in the flat 5% + $0.50 MoR fee (invoices ≥ $100).":
      "Paddle B2B 电汇 / ACH 发票收款已包含在 5% + $0.50 一口价 MoR 费率内（适用于满 $100 发票）。",
    "Mixed checkout note: this platform does not support PayPal — 100% modeled on card / Apple Pay.":
      "混合支付提示：该平台不支持 PayPal 结账，当前已按 100% 刷卡 / Apple Pay 测算。",
  };
  if (extraMap[note]) return extraMap[note];
  const mixedMatch = note.match(/^Mixed checkout split: (\d+)% Card \/ Apple Pay \+ (\d+)% PayPal weighted average\.$/);
  if (mixedMatch) {
    return `混合支付加权测算：${mixedMatch[1]}% 刷卡 / Apple Pay + ${mixedMatch[2]}% PayPal。`;
  }
  if (map[note]) return map[note];
  const morTax = note.match(
    /^Tax-exclusive checkout: buyer pays (\$[\d,.]+) \(incl\. (\$[\d,.]+) tax at ([\d.]+)%\)\. MoR remits tax automatically; percentage fees apply on the tax-inclusive total\.$/
  );
  if (morTax) {
    return `不含税标价结账：买家实付 ${morTax[1]}（含 ${morTax[3]}% 税额 ${morTax[2]}）。MoR 平台自动代收代缴税款；百分比手续费按含税实付总额计提。`;
  }
  const selfTax = note.match(
    /^Tax-exclusive checkout: buyer pays (\$[\d,.]+) \(incl\. (\$[\d,.]+) tax at ([\d.]+)%\)\. You must file and remit this tax yourself; processing fees apply on the total\.$/
  );
  if (selfTax) {
    return `不含税标价结账：买家实付 ${selfTax[1]}（含 ${selfTax[3]}% 税额 ${selfTax[2]}）。非 MoR 平台，此笔税款需卖家自行申报缴纳；通道费按含税总额计提。`;
  }
  return note;
}

export function localizeUpgradeTip(tip: string | undefined, locale: Locale): string | undefined {
  if (!tip || locale === "en") return tip;
  let m = tip.match(/^Switching to Polar (\w+) \(\$(\d+)\/mo\) saves (\$[\d,.]+)\/mo at your volume\.$/);
  if (m) return `按当前月流水，改用 Polar ${m[1]}（$${m[2]}/月）每月可多省 ${m[3]}。`;
  m = tip.match(/^Payhip (\w+) \(\$(\d+)\/mo\) saves (\$[\d,.]+)\/mo at (\$[\d,]+)\/mo volume\.$/);
  if (m) return `当前月流水 ${m[4]} 下，升级 Payhip ${m[1]}（$${m[2]}/月）每月可多省 ${m[3]}。`;
  m = tip.match(/^Ko-fi Gold \(\$12\/mo, 0% platform fee\) saves (\$[\d,.]+)\/mo once sales pass \$240\/mo\.$/);
  if (m) return `月销已超 $240，升级 Ko-fi Gold（$12/月 享 0% 平台费）每月可多省 ${m[1]}。`;
  if (tip.startsWith("Below $240/mo")) {
    return "当前月销低于 $240，用免费档 5% 抽成比付 $12/月 Gold 套餐更划算。";
  }
  if (tip.startsWith("Below $290/mo")) {
    return "当前月销低于 $290，用 Payhip 免费档或 Gumroad 等 0 月费平台比付 Stan $29/月更省钱。";
  }
  return tip;
}

export function localizeTierLabel(label: string | undefined, locale: Locale): string | undefined {
  if (!label || locale === "en") return label;
  return label
    .replace(/^Auto: (.+) \(\$(\d+)\/mo\)$/, "自动匹配 $1 档 ($$$2/月)")
    .replace("Incl. 1% bank payout", "含 1% 银行提现费")
    .replace("Incl. 2% USDC payout", "含 2% USDC 提现")
    .replace("Incl. $0.10 Radar/3DS", "含 $0.10 风控/3DS");
}

export function localizeFeeResult(res: FeeResult, locale: Locale): FeeResult {
  if (locale === "en") return res;
  return {
    ...res,
    breakdown: res.breakdown.map((b) => ({
      ...b,
      label: localizeBreakdownLabel(b.label, locale),
    })),
    notes: res.notes.map((n) => localizeNote(n, locale)),
    recommendedUpgrade: localizeUpgradeTip(res.recommendedUpgrade, locale),
    appliedTierLabel: localizeTierLabel(res.appliedTierLabel, locale),
  };
}
