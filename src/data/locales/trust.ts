import type { Locale } from "../../lib/locales.ts";
import type {
  SeoMetaContent,
  TrustFormulaItem,
  TrustPillarItem,
  TrustSectionItem,
} from "./types.ts";

export type TrustTab = "methodology" | "about" | "contact" | "privacy" | "terms";

export interface TrustCopyBundle {
  nav: Record<TrustTab, string>;
  homeCrumb: string;
  backToHub: string;

  methodology: {
    seo: SeoMetaContent;
    badge: string;
    title: string;
    subtitle: (platformCount: number) => string;
    coreHeading: string;
    formulas: TrustFormulaItem[];
    tableHeading: (platformCount: number) => string;
    tableSub: string;
    continuouslyAudited: string;
    colPlatform: string;
    colMonthlyPlan: string;
    colHeadlineRate: string;
    colTaxMor: string;
    colOfficialSource: string;
    fullMor: string;
    sellerOptional: string;
    official: string;
  };

  about: {
    seo: SeoMetaContent;
    badge: string;
    title: (siteName: string) => string;
    subtitle: (siteName: string) => string;
    statPlatforms: string;
    statComparisons: string;
    statPrivate: string;
    statFree: string;
    pillars: TrustPillarItem[];
    ctaTitle: string;
    ctaSub: string;
    ctaMethodology: string;
    ctaContact: string;
  };

  contact: {
    seo: SeoMetaContent;
    badge: string;
    title: string;
    subtitle: string;
    teamTitle: string;
    teamDesc: string;
    teamFooter: string;
    checklistTitle: string;
    checklist: string[];
    copyEmail: string;
    copiedEmail: string;
  };

  privacy: {
    seo: SeoMetaContent;
    badge: string;
    title: string;
    subtitle: string;
    sections: (siteName: string, contactEmail: string) => TrustSectionItem[];
  };

  terms: {
    seo: SeoMetaContent;
    badge: string;
    title: string;
    subtitle: string;
    sections: (siteName: string) => TrustSectionItem[];
    questionsFooter: (contactEmail: string) => string;
  };
}

export const TRUST_COPY: Record<Locale, TrustCopyBundle> = {
  en: {
    nav: {
      methodology: "Methodology",
      about: "About",
      contact: "Contact",
      privacy: "Privacy",
      terms: "Terms",
    },
    homeCrumb: "Home",
    backToHub: "Back to Calculator Hub",
    methodology: {
      seo: {
        title: "Fee Calculation Methodology & Official Sources | CreatorFeeCalc",
        description:
          "How CreatorFeeCalc calculates net payouts, reverse pricing, effective fee rates, international surcharges, and Merchant of Record taxes across 15 platforms.",
      },
      badge: "Transparent Math · Official Schedules",
      title: "Fee Methodology & Verification Standards",
      subtitle: (n) =>
        `Every equation and official pricing schedule powering CreatorFeeCalc's ${n}-platform fee engine and reverse pricing solver.`,
      coreHeading: "Core Accounting Equations",
      formulas: [
        {
          num: "01",
          title: "Monthly Gross Revenue",
          expr: "Monthly Gross = Sale Price × Monthly Orders",
          desc: "Supports both Tax-Exclusive (+tax at checkout) and Tax-Inclusive (tax embedded in price) checkout accounting.",
        },
        {
          num: "02",
          title: "Total Monthly Fees",
          expr: "Total Fees = Platform % + Fixed Fees + Card/PayPal/ACH + Add-Ons + Plan Fee",
          desc: "Explicitly models international cards (+1.5%), PayPal markups, recurring billing, payout FX, iOS cuts, and volume tiers.",
        },
        {
          num: "03",
          title: "Effective Fee Rate (%)",
          expr: "Effective Rate = (Total Monthly Fees ÷ Monthly Gross) × 100",
          desc: "Amortizes per-transaction fixed fees ($0.30–$0.50) and monthly plan subscriptions across your exact monthly order volume.",
        },
        {
          num: "04",
          title: "Reverse List Price Solver",
          expr: "min(List Price) s.t. Net Take-Home ≥ Target Net",
          desc: "Runs binary search over the exact fee schedule (including tax mode, volume tiers, and fixed fees) to return the exact cent-rounded price.",
        },
      ],
      tableHeading: (n) => `Official Pricing Schedule (${n} Platforms)`,
      tableSub:
        "Open any dedicated calculator or verify rates directly on each provider's official pricing page.",
      continuouslyAudited: "Continuously Audited",
      colPlatform: "Platform",
      colMonthlyPlan: "Monthly Plan",
      colHeadlineRate: "Headline Rate",
      colTaxMor: "Tax / MoR",
      colOfficialSource: "Official Source",
      fullMor: "Full MoR",
      sellerOptional: "Seller / Optional",
      official: "Official",
    },
    about: {
      seo: {
        title: "About CreatorFeeCalc — Independent Payout & Fee Tool",
        description:
          "CreatorFeeCalc is a free, zero-signup creator & SaaS payment fee calculator comparing real net payouts across 15 platforms.",
      },
      badge: "Independent Financial Utility",
      title: (site) => `About ${site}`,
      subtitle: (site) =>
        `${site} is an independent financial utility built for indie SaaS founders, newsletter writers, course creators, and digital sellers to model exact net payouts before choosing a payment stack.`,
      statPlatforms: "Platforms Modeled",
      statComparisons: "Head-to-Head Pages",
      statPrivate: "Client-Side Private",
      statFree: "Free · No Sign-Up",
      pillars: [
        {
          title: "No Hidden-Fee Blind Spots",
          body: "Explicitly models international card markups (+1.5%), PayPal checkout fees, Stripe Billing recurring fees (+0.7%), payout FX spreads, iOS cuts, and volume tiers.",
        },
        {
          title: "100% Browser-Side Privacy",
          body: "Every calculation runs locally inside your browser. No account creation, no login wall, and zero server storage of your pricing or revenue figures.",
        },
        {
          title: "Verified Official Schedules",
          body: "Every platform rule is audited against official public pricing pages, paired with one-click live tax & rate sync for regional VAT and sales tax.",
        },
      ],
      ctaTitle: "Inspect the math or suggest a platform",
      ctaSub:
        "Every formula is publicly documented, and we welcome fee schedule updates anytime.",
      ctaMethodology: "View Methodology",
      ctaContact: "Report Fee Update",
    },
    contact: {
      seo: {
        title: "Contact & Fee Corrections | CreatorFeeCalc",
        description:
          "Report a platform fee schedule update, suggest a new SaaS or creator payment provider, or contact the CreatorFeeCalc team.",
      },
      badge: "Fee Updates & Suggestions",
      title: "Contact & Fee Update Requests",
      subtitle:
        "Spotted a new platform tier, regional surcharge, or want us to add another creator or SaaS payment platform? Send us the official pricing link and we will audit and update the calculator.",
      teamTitle: "Direct Editorial & Data Team",
      teamDesc:
        "Send fee schedule updates, new platform requests, or inquiries directly to:",
      teamFooter:
        "Once verified against official documentation, updates go live across the calculator engine and rate registry.",
      checklistTitle: "What Helps Us Audit Faster",
      checklist: [
        "Platform name and specific plan tier (e.g., Pro, Growth, Standard)",
        "Affected buyer region, payment rail (Card / PayPal / ACH), or currency",
        "Direct link to the official pricing documentation or changelog",
      ],
      copyEmail: "Copy email",
      copiedEmail: "Copied",
    },
    privacy: {
      seo: {
        title: "Privacy Policy | CreatorFeeCalc",
        description:
          "CreatorFeeCalc privacy policy: 100% browser-side calculations with no server storage of pricing or revenue inputs, plus analytics and cookie disclosures.",
      },
      badge: "Privacy-First Architecture",
      title: "Privacy Policy",
      subtitle:
        "100% client-side computation — we never collect, upload, or retain your pricing or revenue figures.",
      sections: (site, email) => [
        {
          num: "01",
          title: "Zero Server Storage of Calculator Inputs",
          body: `All calculations performed on ${site} execute entirely inside your web browser using client-side JavaScript. Numbers you enter (such as product prices, sales volumes, or pricing tiers) are never transmitted to or stored on our servers. Preferences such as language, display currency, and tax presets are stored only in your browser's localStorage.`,
        },
        {
          num: "02",
          title: "Analytics & Advertising",
          body: "To improve usability and keep this tool free, we use Google Analytics and Microsoft Clarity to measure anonymous traffic, click heatmaps, and UI interactions (never collecting personal identity, account credentials, or sensitive financial records), and may display third-party ads (such as Google AdSense). These services may use cookies or similar technologies under their respective privacy policies, which you can control via your browser settings.",
        },
        {
          num: "03",
          title: "External Links",
          body: "Our pages include links to official third-party platform pricing pages and optional partner links. We are not responsible for the privacy practices of external sites.",
        },
        {
          num: "04",
          title: "Contact",
          body: `For privacy questions, email ${email}.`,
        },
      ],
    },
    terms: {
      seo: {
        title: "Terms of Use & Disclaimer | CreatorFeeCalc",
        description:
          "Terms of use and financial disclaimer for CreatorFeeCalc payment and platform fee estimators.",
      },
      badge: "Terms & Disclaimer",
      title: "Terms of Use",
      subtitle:
        "Clear scope of our planning estimates, third-party pricing verification, and trademark attribution.",
      sections: (site) => [
        {
          num: "01",
          title: "Informational Estimates Only",
          body: `${site} provides payment and platform fee calculations strictly for informational and business-planning purposes. Calculations do not constitute financial, accounting, tax, or legal advice.`,
        },
        {
          num: "02",
          title: "Third-Party Pricing Changes",
          body: "Payment processors and creator platforms update their fee schedules, promotional tiers, and FX spreads from time to time. While we audit schedules regularly, always verify final rates directly with your payment provider before making pricing or migration commitments.",
        },
        {
          num: "03",
          title: "Trademarks",
          body: "All product and company names referenced on this site are trademarks or registered trademarks of their respective holders. Mention of them does not imply any affiliation or endorsement.",
        },
      ],
      questionsFooter: (email) => `Questions about these terms? Reach us at ${email}.`,
    },
  },

  zh: {
    nav: {
      methodology: "费率公式与标准",
      about: "关于本站",
      contact: "联系与反馈",
      privacy: "隐私政策",
      terms: "使用条款",
    },
    homeCrumb: "首页",
    backToHub: "返回 15 平台工作台",
    methodology: {
      seo: {
        title: "费率计算公式与官方核验标准 | CreatorFeeCalc",
        description:
          "了解 CreatorFeeCalc 如何计算 15 大平台实收净到手、反向定价、综合费率、国际卡附加费与 MoR 税费。",
      },
      badge: "透明公式 · 官方费率核验",
      title: "费率计算公式与核验标准",
      subtitle: (n) =>
        `CreatorFeeCalc 覆盖 ${n} 大支付通道与创作者收款平台，所有计算 100% 在浏览器本地运行，并与各平台官方公开定价页持续核验。`,
      coreHeading: "核心会计计算公式",
      formulas: [
        {
          num: "01",
          title: "月毛收入（Gross Revenue）",
          expr: "月毛收入 = 商品标价 × 月订单数",
          desc: "支持含税标价（Tax-Inclusive）与不含税标价（Tax-Exclusive）两种定价模式，自动折算税前基准收入。",
        },
        {
          num: "02",
          title: "每月总扣费（Total Fees）",
          expr: "总扣费 = 平台抽成 + 单笔固定费 + 支付通道费 + 叠加附加费 + 固定月费",
          desc: "完整计入国际卡 +1.5%、PayPal 加收、订阅计费、提现汇损、iOS 内购抽成及大额阶梯折扣。",
        },
        {
          num: "03",
          title: "真实综合费率（Effective Rate）",
          expr: "真实综合费率 (%) = (每月总扣费 ÷ 月毛收入) × 100",
          desc: "把单笔 $0.30–$0.50 固定费与固定月费分摊到当前销量，消除「名义费率低、小单实际抽成高」的误判。",
        },
        {
          num: "04",
          title: "反向算标价引擎（Reverse Solver）",
          expr: "min(标价) s.t. 实收净到手 ≥ 目标净收入",
          desc: "在各平台完整费率规则（含含税结账、阶梯档位与单笔固定费）上使用二分搜索，精确求解最低分位标价。",
        },
      ],
      tableHeading: (n) => `${n} 大平台官方费率一览表`,
      tableSub: "点击平台名称进入专属计算器，或点击右侧直达各平台官方定价页复核。",
      continuouslyAudited: "官方持续核验",
      colPlatform: "平台",
      colMonthlyPlan: "固定月费",
      colHeadlineRate: "基准费率",
      colTaxMor: "税务处理",
      colOfficialSource: "官方来源",
      fullMor: "MoR 全包税",
      sellerOptional: "卖家自理 / 可选",
      official: "官方定价",
    },
    about: {
      seo: {
        title: "关于 CreatorFeeCalc — 独立创作者与 SaaS 费率测算工作台",
        description:
          "免费、免登录、100% 浏览器本地运行的 15 平台实收净收入与费率对比工具。",
      },
      badge: "独立费率工具",
      title: (site) => `关于 ${site}`,
      subtitle: (site) =>
        `${site} 是专为独立开发者、SaaS 创始人、专栏作家与数字产品创作者打造的独立费率工作台，帮你在定价与选型前一眼算清真实净到手收入。`,
      statPlatforms: "覆盖主流平台",
      statComparisons: "两两深度对比",
      statPrivate: "本地隐私计算",
      statFree: "永久免费免登录",
      pillars: [
        {
          title: "拒绝隐形费率盲区",
          body: "完整建模国际卡加收（+1.5%）、PayPal 附加费、Stripe Billing 订阅计费（+0.7%）、提现费与汇损、苹果 iOS 内购抽成及大额阶梯折扣。",
        },
        {
          title: "100% 浏览器本地隐私计算",
          body: "所有测算均在你的浏览器本地完成，免注册、免登录，绝不上传或留存你的商品单价、订单量或营收数据。",
        },
        {
          title: "定期核对官方费率文档",
          body: "所有平台规则均对照官方公开定价页持续核验更新，并支持一键「刷新最新税率」同步最新地区 VAT 与销售税。",
        },
      ],
      ctaTitle: "查看完整公式或反馈费率更新",
      ctaSub: "透明公开全部计算公式，并欢迎随时提交平台最新定价调整。",
      ctaMethodology: "查看公式标准",
      ctaContact: "反馈费率变动",
    },
    contact: {
      seo: {
        title: "联系我们与费率勘误反馈 | CreatorFeeCalc",
        description: "提交平台费率变更、补充新平台建议或联系 CreatorFeeCalc 团队。",
      },
      badge: "费率反馈与合作",
      title: "联系我们 & 反馈费率变动",
      subtitle:
        "发现某个支付平台调整了套餐费率、地区附加费，或者希望我们新增更多创作者与 SaaS 收款平台？欢迎随时来信告知。",
      teamTitle: "直达编辑与数据团队",
      teamDesc: "所有费率勘误、新平台建议与合作咨询请发送至：",
      teamFooter: "核验官方定价文档后，我们会在第一时间同步更新计算引擎与线上税率配置。",
      checklistTitle: "来信建议附上",
      checklist: [
        "平台名称与涉及的套餐档位（如 Pro / Growth / Standard）",
        "受影响的买家地区、付款方式（刷卡 / PayPal / ACH）或币种",
        "官方定价文档或公告页面链接，便于我们快速核实上线",
      ],
      copyEmail: "复制邮箱",
      copiedEmail: "已复制",
    },
    privacy: {
      seo: {
        title: "隐私政策 | CreatorFeeCalc",
        description: "CreatorFeeCalc 隐私政策：全本地计算、不上传定价与流水数据。",
      },
      badge: "本地隐私优先",
      title: "隐私政策",
      subtitle: "100% 浏览器端本地运算——我们不收集、不上传、不留存你的定价与收入数据。",
      sections: (site, email) => [
        {
          num: "01",
          title: "计算输入零服务器端留存",
          body: `您在 ${site} 上执行的全部费率测算均完全在浏览器本地通过前端 JavaScript 运行。您输入的商品单价、月销量、套餐档位等业务数据不会被传输或存储到任何服务器。语言、币种与税率偏好仅保存在您浏览器的本地存储（localStorage）中。`,
        },
        {
          num: "02",
          title: "访问统计与广告服务",
          body: "为持续改进产品体验并维持本站免费运行，我们使用 Google Analytics 与 Microsoft Clarity 统计匿名页面访问、点击热力图及交互行为（不收集任何个人身份、账号或敏感财务数据），未来亦可能接入第三方展示广告（如 Google AdSense）。相关服务可能依据各自隐私政策使用 Cookie 或同类技术，您可随时在浏览器设置中限制或清除 Cookie。",
        },
        {
          num: "03",
          title: "外部链接",
          body: "本站页面包含指向各支付平台官方定价文档或合作方的外部链接。我们对第三方外部网站的隐私实践不承担责任。",
        },
        {
          num: "04",
          title: "联系方式",
          body: `如对隐私保护有任何疑问，请发送邮件至 ${email}。`,
        },
      ],
    },
    terms: {
      seo: {
        title: "使用条款与免责声明 | CreatorFeeCalc",
        description: "CreatorFeeCalc 支付费率测算工具的使用条款与免责声明。",
      },
      badge: "免责与使用说明",
      title: "使用条款与免责声明",
      subtitle: "透明说明本站费率测算的参考范围、第三方定价核验机制与商标声明。",
      sections: (site) => [
        {
          num: "01",
          title: "仅供测算与规划参考",
          body: `${site} 提供的支付与平台费率测算结果仅供信息参考和商业定价规划使用，不构成任何财务、会计、税务或法律建议。`,
        },
        {
          num: "02",
          title: "第三方平台费率变动",
          body: "各支付通道和创作者平台可能不定期调整费率表、促销档位及汇率点差。尽管我们会定期核验更新，但在做出正式定价或迁移决定前，请务必直接向对应支付平台核实最新结算条款。",
        },
        {
          num: "03",
          title: "商标声明",
          body: "本站提及的所有产品与公司名称均归各自权利人所有，提及上述名称不代表本站与任何平台存在隶属或背书关系。",
        },
      ],
      questionsFooter: (email) => `如有疑问或需反馈条款相关问题，请联系 ${email}。`,
    },
  },

  es: {
    nav: {
      methodology: "Metodología",
      about: "Acerca de",
      contact: "Contacto",
      privacy: "Privacidad",
      terms: "Términos",
    },
    homeCrumb: "Inicio",
    backToHub: "Volver a la tabla de 15 plataformas",
    methodology: {
      seo: {
        title: "Metodología de Cálculo y Fuentes Oficiales | CreatorFeeCalc",
        description:
          "Cómo calcula CreatorFeeCalc pagos netos reales, precios inversos, tasas efectivas, recargos internacionales e impuestos MoR en 15 plataformas.",
      },
      badge: "Fórmulas Transparentes · Tarifas Oficiales",
      title: "Metodología de Tarifas y Estándares de Verificación",
      subtitle: (n) =>
        `Todas las ecuaciones y tarifas oficiales que impulsan el motor de ${n} plataformas y el calculador inverso de CreatorFeeCalc.`,
      coreHeading: "Ecuaciones Contables Principales",
      formulas: [
        {
          num: "01",
          title: "Ingresos Brutos Mensuales",
          expr: "Bruto Mensual = Precio de Venta × Pedidos Mensuales",
          desc: "Admite contabilidad sin impuestos (+impuesto al pagar) e impuestos incluidos en el precio de lista.",
        },
        {
          num: "02",
          title: "Comisiones Totales Mensuales",
          expr: "Comisiones = % Plataforma + Fijo + Tarjeta/PayPal/ACH + Extras + Plan",
          desc: "Modela tarjetas internacionales (+1,5 %), recargos de PayPal, suscripciones, cambio de divisa, iOS y tramos por volumen.",
        },
        {
          num: "03",
          title: "Tasa Efectiva (%)",
          expr: "Tasa Efectiva = (Comisiones Totales ÷ Bruto Mensual) × 100",
          desc: "Prorratea las comisiones fijas ($0,30–$0,50) y planes mensuales según tu volumen real de pedidos.",
        },
        {
          num: "04",
          title: "Calculador de Precio Inverso",
          expr: "min(Precio) tal que Neto ≥ Objetivo Neto",
          desc: "Ejecuta búsqueda binaria sobre toda la estructura tarifaria (incluyendo impuestos, tramos y fijos) con precisión de céntimo.",
        },
      ],
      tableHeading: (n) => `Tarifas Oficiales (${n} Plataformas)`,
      tableSub:
        "Abre cada calculadora dedicada o verifica las tarifas directamente en la página oficial de cada proveedor.",
      continuouslyAudited: "Auditoría Continua",
      colPlatform: "Plataforma",
      colMonthlyPlan: "Plan Mensual",
      colHeadlineRate: "Tarifa Base",
      colTaxMor: "Impuestos / MoR",
      colOfficialSource: "Fuente Oficial",
      fullMor: "MoR Completo",
      sellerOptional: "Vendedor / Opcional",
      official: "Oficial",
    },
    about: {
      seo: {
        title: "Sobre CreatorFeeCalc — Calculadora Independiente de Comisiones",
        description:
          "Herramienta gratuita y sin registro para calcular pagos netos reales en 15 plataformas para creadores y SaaS.",
      },
      badge: "Utilidad Financiera Independiente",
      title: (site) => `Sobre ${site}`,
      subtitle: (site) =>
        `${site} es una herramienta independiente para fundadores indie de SaaS, autores de newsletters y creadores digitales para estimar ingresos netos reales antes de elegir pasarela.`,
      statPlatforms: "Plataformas Modeladas",
      statComparisons: "Comparativas Directas",
      statPrivate: "Privacidad Local",
      statFree: "Gratis · Sin Registro",
      pillars: [
        {
          title: "Sin Puntos Ciegos ni Cargos Ocultos",
          body: "Incluye explícitamente recargos internacionales (+1,5 %), PayPal, Stripe Billing (+0,7 %), conversión FX, comisiones de Apple iOS y descuentos por volumen.",
        },
        {
          title: "100 % Privacidad en el Navegador",
          body: "Cada cálculo se ejecuta localmente en tu navegador. Sin cuentas, sin inicios de sesión y sin almacenar tus precios o ingresos en servidores.",
        },
        {
          title: "Tarifas Oficiales Verificadas",
          body: "Cada regla se revisa contra las páginas oficiales de precios e incluye sincronización de tasas e IVA/impuestos regionales en un clic.",
        },
      ],
      ctaTitle: "Revisa las fórmulas o sugiere una plataforma",
      ctaSub:
        "Cada fórmula está documentada públicamente y aceptamos actualizaciones tarifarias en cualquier momento.",
      ctaMethodology: "Ver Metodología",
      ctaContact: "Reportar Cambio de Tarifa",
    },
    contact: {
      seo: {
        title: "Contacto y Actualizaciones de Tarifas | CreatorFeeCalc",
        description:
          "Reporta un cambio de tarifas, sugiere una nueva plataforma SaaS o de creadores o contacta al equipo de CreatorFeeCalc.",
      },
      badge: "Actualizaciones y Sugerencias",
      title: "Contacto y Reporte de Tarifas",
      subtitle:
        "¿Viste un nuevo plan, recargo regional o quieres que añadamos otra plataforma de cobro? Envíanos el enlace oficial y actualizaremos la calculadora.",
      teamTitle: "Equipo Editorial y de Datos",
      teamDesc:
        "Envía actualizaciones tarifarias, solicitudes de plataformas o consultas directamente a:",
      teamFooter:
        "Tras verificarlo con la documentación oficial, las actualizaciones se publican en el motor y registro de tasas.",
      checklistTitle: "Qué nos ayuda a verificar más rápido",
      checklist: [
        "Nombre de la plataforma y plan específico (ej. Pro, Growth, Standard)",
        "Región del comprador, método de pago (Tarjeta / PayPal / ACH) o divisa afectada",
        "Enlace directo a la documentación oficial o registro de cambios",
      ],
      copyEmail: "Copiar correo",
      copiedEmail: "Copiado",
    },
    privacy: {
      seo: {
        title: "Política de Privacidad | CreatorFeeCalc",
        description:
          "Política de privacidad de CreatorFeeCalc: cálculos 100 % en el navegador sin almacenamiento de ingresos ni precios en servidores.",
      },
      badge: "Arquitectura Centrada en la Privacidad",
      title: "Política de Privacidad",
      subtitle:
        "Cálculo 100 % en cliente: nunca recopilamos, subimos ni guardamos tus precios ni cifras de ingresos.",
      sections: (site, email) => [
        {
          num: "01",
          title: "Cero Almacenamiento en Servidor",
          body: `Todos los cálculos en ${site} se ejecutan íntegramente en tu navegador mediante JavaScript local. Los precios, volúmenes de venta o planes ingresados no se envían ni guardan en nuestros servidores. Tus preferencias de idioma, moneda e impuestos se almacenan solo en localStorage.`,
        },
        {
          num: "02",
          title: "Analítica y Publicidad",
          body: "Para mejorar el producto y mantenerlo gratuito usamos Google Analytics y Microsoft Clarity de forma anónima (sin recopilar identidad ni datos financieros sensibles) y podemos mostrar anuncios de terceros (como Google AdSense). Puedes gestionar o bloquear cookies en la configuración de tu navegador.",
        },
        {
          num: "03",
          title: "Enlaces Externos",
          body: "Nuestras páginas enlazan con tarifas oficiales de terceros y enlaces asociados opcionales. No somos responsables de las políticas de privacidad externas.",
        },
        {
          num: "04",
          title: "Contacto",
          body: `Para dudas sobre privacidad, escribe a ${email}.`,
        },
      ],
    },
    terms: {
      seo: {
        title: "Términos de Uso y Aviso Legal | CreatorFeeCalc",
        description:
          "Términos de uso y descargo de responsabilidad financiera para las calculadoras de CreatorFeeCalc.",
      },
      badge: "Términos y Aviso",
      title: "Términos de Uso",
      subtitle:
        "Alcance de las estimaciones, verificación de tarifas de terceros y titularidad de marcas.",
      sections: (site) => [
        {
          num: "01",
          title: "Solo Estimaciones Informativas",
          body: `${site} ofrece cálculos de comisiones exclusivamente con fines informativos y de planificación comercial. No constituye asesoramiento financiero, contable, fiscal ni legal.`,
        },
        {
          num: "02",
          title: "Cambios en Tarifas de Terceros",
          body: "Las pasarelas de pago y plataformas actualizan sus comisiones y tipos de cambio periódicamente. Verifica siempre los términos finales directamente con tu proveedor antes de fijar precios o migrar.",
        },
        {
          num: "03",
          title: "Marcas Comerciales",
          body: "Todos los nombres de productos y empresas mencionados pertenecen a sus respectivos titulares y su mención no implica afiliación ni respaldo.",
        },
      ],
      questionsFooter: (email) => `¿Dudas sobre estos términos? Escríbenos a ${email}.`,
    },
  },

  ja: {
    nav: {
      methodology: "計算式と検証基準",
      about: "サイトについて",
      contact: "お問い合わせ",
      privacy: "プライバシーポリシー",
      terms: "利用規約",
    },
    homeCrumb: "ホーム",
    backToHub: "15プラットフォーム比較表へ戻る",
    methodology: {
      seo: {
        title: "手数料の計算式と公式ソース | CreatorFeeCalc",
        description:
          "15プラットフォームの手取り額、逆算価格、実質手数料率、海外カード・MoR税務の計算ロジックを公開しています。",
      },
      badge: "透明な数式 · 公式料金ベース",
      title: "手数料の計算ロジックと検証基準",
      subtitle: (n) =>
        `CreatorFeeCalc の ${n} プラットフォーム計算エンジンと目標手取り逆算ソルバーを支える数式と公式料金表です。`,
      coreHeading: "基本会計計算式",
      formulas: [
        {
          num: "01",
          title: "月間総売上（Gross Revenue）",
          expr: "月間総売上 = 販売価格 × 月間注文件数",
          desc: "税抜表示（決済時に税加算）と税込表示（価格に税内包）の両方の会計モデルに対応しています。",
        },
        {
          num: "02",
          title: "月間合計手数料（Total Fees）",
          expr: "合計手数料 = プラットフォーム% + 固定費 + 決済手数料 + 追加料 + 月額プラン費",
          desc: "海外カード（+1.5%）、PayPal上乗せ、サブスク課金、出金為替、iOS手数料、売上ボリューム割引を網羅します。",
        },
        {
          num: "03",
          title: "実質手数料率（Effective Rate %）",
          expr: "実質手数料率 = (月間合計手数料 ÷ 月間総売上) × 100",
          desc: "1件ごとの固定手数料（$0.30〜$0.50）と月額固定費を実際の注文数で按分し、小口決済の隠れ負担を可視化します。",
        },
        {
          num: "04",
          title: "逆算販売価格ソルバー（Reverse Solver）",
          expr: "min(販売価格) s.t. 手取り額 ≥ 目標手取り額",
          desc: "税方式・段階プラン・固定費を含む全手数料ルールに対して二分探索を行い、1セント単位で最適販売価格を算出します。",
        },
      ],
      tableHeading: (n) => `公式料金一覧表（${n}プラットフォーム）`,
      tableSub: "各プラットフォーム名から専用計算ツールへ、右側のリンクから公式料金ページへ直接移動できます。",
      continuouslyAudited: "継続的に検証済み",
      colPlatform: "プラットフォーム",
      colMonthlyPlan: "月額プラン",
      colHeadlineRate: "基本料率",
      colTaxMor: "税務 / MoR",
      colOfficialSource: "公式ソース",
      fullMor: "MoR 税務代行",
      sellerOptional: "自己申告 / 任意",
      official: "公式ページ",
    },
    about: {
      seo: {
        title: "CreatorFeeCalc について — 独立系手数料比較ツール",
        description:
          "登録不要・完全無料のクリエイター＆SaaS向け決済手数料シミュレーター。15社の実質手取り額を比較できます。",
      },
      badge: "独立系フィナンシャルツール",
      title: (site) => `${site} について`,
      subtitle: (site) =>
        `${site} は、インディーSaaS開発者・ニュースレター運営者・デジタルクリエイターが決済基盤を選ぶ前に正確な手取り額を把握できる独立系計算ツールです。`,
      statPlatforms: "対応プラットフォーム",
      statComparisons: "直接比較ページ",
      statPrivate: "ローカル完結計算",
      statFree: "無料 · 登録不要",
      pillars: [
        {
          title: "隠れ手数料を見逃さない",
          body: "海外カード（+1.5%）、PayPal手数料、Stripe Billing（+0.7%）、出金為替スプレッド、Apple iOS手数料、段階別プランをすべて数式化しています。",
        },
        {
          title: "100% ブラウザローカル計算",
          body: "すべての計算はご利用のブラウザ内で完結します。アカウント作成不要で、価格や売上データがサーバーへ送信・保存されることは一切ありません。",
        },
        {
          title: "公式ドキュメント準拠",
          body: "各プラットフォームの公開料金ページを定期確認し、ワンクリックでの最新レート・VAT/消費税率同期にも対応しています。",
        },
      ],
      ctaTitle: "計算式の確認や新プラットフォームのリクエスト",
      ctaSub: "すべての計算式を公開しており、最新の料金改定レポートも随時受け付けています。",
      ctaMethodology: "計算式を見る",
      ctaContact: "料金改定を報告",
    },
    contact: {
      seo: {
        title: "お問い合わせ・料金改定レポート | CreatorFeeCalc",
        description: "決済プラットフォームの料金変更報告や新規プラットフォーム追加リクエストはこちら。",
      },
      badge: "料金アップデート · リクエスト",
      title: "お問い合わせ・料金改定レポート",
      subtitle:
        "プラン改定や地域別の追加手数料、または対応してほしいSaaS・クリエイター向け決済サービスがありましたら公式リンクをお送りください。",
      teamTitle: "データ検証・編集チーム",
      teamDesc: "料金改定のご連絡や追加リクエストは以下のメールアドレスまでお送りください：",
      teamFooter: "公式ドキュメントで確認次第、計算エンジンとオンライン税率データに反映します。",
      checklistTitle: "迅速な確認のためにお知らせいただきたい情報",
      checklist: [
        "プラットフォーム名と該当プラン（例：Pro / Growth / Standard）",
        "対象の購入者地域、決済手段（カード / PayPal / ACH）、または通貨",
        "公式料金ドキュメントまたは改定案内のURL",
      ],
      copyEmail: "メールをコピー",
      copiedEmail: "コピーしました",
    },
    privacy: {
      seo: {
        title: "プライバシーポリシー | CreatorFeeCalc",
        description: "CreatorFeeCalcのプライバシーポリシー：入力データのサーバー保存なし、ローカル計算原則。",
      },
      badge: "プライバシー最優先設計",
      title: "プライバシーポリシー",
      subtitle: "100% クライアント側計算 — 価格や売上データを収集・送信・保存することはありません。",
      sections: (site, email) => [
        {
          num: "01",
          title: "入力データのサーバー非保存",
          body: `${site} のすべての計算はブラウザ内のJavaScriptで実行されます。入力した販売価格・販売件数・プラン設定などが当社サーバーへ送信・保存されることはありません。言語・表示通貨・税率設定のみブラウザの localStorage に保存されます。`,
        },
        {
          num: "02",
          title: "アクセス解析と広告配信",
          body: "使い勝手向上と無料提供維持のため、個人や財務情報を特定しない匿名統計として Google Analytics および Microsoft Clarity を利用しており、Google AdSense 等の第三者広告を掲載する場合があります。Cookie はブラウザ設定でいつでも制限・削除できます。",
        },
        {
          num: "03",
          title: "外部リンク",
          body: "当サイトには各決済サービスの公式料金ページやパートナーリンクが含まれます。外部サイトのプライバシー慣行については責任を負いかねます。",
        },
        {
          num: "04",
          title: "お問い合わせ",
          body: `プライバシーに関するご質問は ${email} までご連絡ください。`,
        },
      ],
    },
    terms: {
      seo: {
        title: "利用規約・免責事項 | CreatorFeeCalc",
        description: "CreatorFeeCalc 決済手数料計算ツールの利用規約と免責事項。",
      },
      badge: "利用規約 · 免責事項",
      title: "利用規約",
      subtitle: "試算結果の位置づけ、第三者料金の改定確認、商標帰属について。",
      sections: (site) => [
        {
          num: "01",
          title: "情報提供・試算目的のみ",
          body: `${site} の計算結果は事業計画・価格設定の参考情報として提供するものであり、財務・会計・税務・法務に関する助言を構成しません。`,
        },
        {
          num: "02",
          title: "第三者プラットフォームの料金変更",
          body: "決済事業者やクリエイター向けプラットフォームは料率や為替スプレッドを随時改定する場合があります。最終的な価格決定や移行前に、必ず各事業者の最新公式条件をご確認ください。",
        },
        {
          num: "03",
          title: "商標について",
          body: "当サイトに記載されている製品名・企業名は各権利者の商標または登録商標であり、提携や推奨を意味するものではありません。",
        },
      ],
      questionsFooter: (email) => `本規約に関するお問い合わせ：${email}`,
    },
  },

  de: {
    nav: {
      methodology: "Methodik",
      about: "Über uns",
      contact: "Kontakt",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen",
    },
    homeCrumb: "Start",
    backToHub: "Zurück zu allen 15 Plattformen",
    methodology: {
      seo: {
        title: "Rechenmethodik & Offizielle Quellen | CreatorFeeCalc",
        description:
          "Wie CreatorFeeCalc Nettoauszahlungen, Rückwärtspreise, Effektivsätze, Auslandsaufschläge und MoR-Steuern für 15 Plattformen berechnet.",
      },
      badge: "Transparente Formeln · Offizielle Tarife",
      title: "Gebührenmethodik & Prüfstandards",
      subtitle: (n) =>
        `Alle Formeln und offiziellen Tarifblätter hinter dem ${n}-Plattform-Gebührenrechner und Zielpreis-Solver von CreatorFeeCalc.`,
      coreHeading: "Zentrale Berechnungsformeln",
      formulas: [
        {
          num: "01",
          title: "Monatlicher Bruttoumsatz",
          expr: "Monatsbrutto = Verkaufspreis × Bestellungen/Monat",
          desc: "Unterstützt Nettopreise (+Steuer im Checkout) sowie Bruttopreise (Steuer im Listenpreis enthalten).",
        },
        {
          num: "02",
          title: "Gesamte Monatsgebühren",
          expr: "Gesamtgebühr = Plattform-% + Fixgebühr + Karte/PayPal/ACH + Add-ons + Paket",
          desc: "Berücksichtigt Auslandskarten (+1,5 %), PayPal-Aufschläge, Abogebühren, FX-Spannen, Apple iOS und Volumenrabatte.",
        },
        {
          num: "03",
          title: "Effektiver Gebührensatz (%)",
          expr: "Effektivsatz = (Monatsgebühren ÷ Monatsbrutto) × 100",
          desc: "Legt Fixkosten ($0,30–$0,50) und Monatsgebühren exakt auf Ihr Bestellvolumen um.",
        },
        {
          num: "04",
          title: "Rückwärts-Preisrechner",
          expr: "min(Listenpreis) mit Netto ≥ Zielnetto",
          desc: "Sucht per binärer Suche über das vollständige Tarifwerk inkl. Steuermodus den exakten Mindestpreis.",
        },
      ],
      tableHeading: (n) => `Offizielle Tarifübersicht (${n} Plattformen)`,
      tableSub:
        "Öffnen Sie den passenden Einzelrechner oder prüfen Sie die Konditionen direkt beim Anbieter.",
      continuouslyAudited: "Laufend geprüft",
      colPlatform: "Plattform",
      colMonthlyPlan: "Monatspaket",
      colHeadlineRate: "Basistarif",
      colTaxMor: "Steuer / MoR",
      colOfficialSource: "Offizielle Quelle",
      fullMor: "Voller MoR",
      sellerOptional: "Selbst / Optional",
      official: "Offiziell",
    },
    about: {
      seo: {
        title: "Über CreatorFeeCalc — Unabhängiger Gebühren- & Auszahlungsrechner",
        description:
          "Kostenloses Tool ohne Anmeldung zum Vergleichen realer Nettoauszahlungen über 15 Creator- und SaaS-Plattformen.",
      },
      badge: "Unabhängiges Finanz-Tool",
      title: (site) => `Über ${site}`,
      subtitle: (site) =>
        `${site} hilft Indie-SaaS-Gründern, Newsletter-Autoren und digitalen Creatorn, vor der Plattformwahl reale Nettoauszahlungen exakt zu kalkulieren.`,
      statPlatforms: "Modellierte Plattformen",
      statComparisons: "Direktvergleiche",
      statPrivate: "Lokal & Privat",
      statFree: "Kostenlos · Ohne Login",
      pillars: [
        {
          title: "Keine versteckten Gebührenfallen",
          body: "Modelliert Auslandskarten (+1,5 %), PayPal-Gebühren, Stripe Billing (+0,7 %), Währungsspannen, iOS-Gebühren und Tarifstufen.",
        },
        {
          title: "100 % Lokal im Browser",
          body: "Alle Berechnungen laufen direkt in Ihrem Browser. Kein Konto, kein Login und keinerlei Speicherung Ihrer Umsatzdaten auf Servern.",
        },
        {
          title: "Geprüfte offizielle Tarife",
          body: "Jede Regel basiert auf offiziellen Preisseiten – ergänzt um Ein-Klick-Synchronisation regionaler Steuersätze.",
        },
      ],
      ctaTitle: "Formeln prüfen oder Plattform vorschlagen",
      ctaSub: "Alle Gleichungen sind offen dokumentiert – Hinweise auf Tarifänderungen sind jederzeit willkommen.",
      ctaMethodology: "Methodik ansehen",
      ctaContact: "Tarifänderung melden",
    },
    contact: {
      seo: {
        title: "Kontakt & Tarifkorrekturen | CreatorFeeCalc",
        description: "Melden Sie geänderte Plattformgebühren oder schlagen Sie neue Zahlungsanbieter vor.",
      },
      badge: "Tarif-Updates & Vorschläge",
      title: "Kontakt & Gebühren-Updates",
      subtitle:
        "Haben Sie eine neue Preisstufe oder einen regionalen Aufschlag entdeckt? Senden Sie uns den offiziellen Link zur Prüfung.",
      teamTitle: "Redaktions- & Datenteam",
      teamDesc: "Senden Sie Tarifkorrekturen, Plattformwünsche oder Anfragen direkt an:",
      teamFooter: "Nach Prüfung anhand offizieller Dokumente übernehmen wir Änderungen direkt in den Rechner.",
      checklistTitle: "Hilfreiche Angaben für schnelle Prüfung",
      checklist: [
        "Plattformname und konkreter Tarif (z. B. Pro, Growth, Standard)",
        "Betroffene Käuferregion, Zahlungsart (Karte / PayPal / ACH) oder Währung",
        "Direktlink zur offiziellen Preisdokumentation",
      ],
      copyEmail: "E-Mail kopieren",
      copiedEmail: "Kopiert",
    },
    privacy: {
      seo: {
        title: "Datenschutzerklärung | CreatorFeeCalc",
        description: "Datenschutz bei CreatorFeeCalc: 100 % lokale Berechnung ohne Serverspeicherung Ihrer Preise oder Umsätze.",
      },
      badge: "Privacy-First Architektur",
      title: "Datenschutzerklärung",
      subtitle: "100 % Berechnung im Browser — wir erfassen oder speichern Ihre Umsatzdaten nicht.",
      sections: (site, email) => [
        {
          num: "01",
          title: "Keine Serverspeicherung von Eingaben",
          body: `Alle Berechnungen auf ${site} erfolgen per lokalem JavaScript in Ihrem Browser. Preise, Bestellmengen und Tarifwahlen werden niemals an unsere Server gesendet. Sprache, Währung und Steuer-Presets liegen ausschließlich in Ihrem localStorage.`,
        },
        {
          num: "02",
          title: "Analyse & Werbung",
          body: "Für Verbesserungen und den kostenlosen Betrieb nutzen wir Google Analytics und Microsoft Clarity anonymisiert sowie ggf. Google AdSense. Cookies können jederzeit in Ihren Browsereinstellungen eingeschränkt werden.",
        },
        {
          num: "03",
          title: "Externe Links",
          body: "Unsere Seiten verlinken auf offizielle Preisseiten Dritter. Für deren Datenschutzpraktiken übernehmen wir keine Verantwortung.",
        },
        {
          num: "04",
          title: "Kontakt",
          body: `Datenschutzanfragen bitte an ${email}.`,
        },
      ],
    },
    terms: {
      seo: {
        title: "Nutzungsbedingungen & Haftungsausschluss | CreatorFeeCalc",
        description: "Nutzungsbedingungen und Hinweise zu den Gebührenrechnern von CreatorFeeCalc.",
      },
      badge: "Bedingungen & Hinweise",
      title: "Nutzungsbedingungen",
      subtitle: "Umfang der Planungsschätzungen, Tarifprüfung bei Drittanbietern und Markenrechte.",
      sections: (site) => [
        {
          num: "01",
          title: "Unverbindliche Planungsschätzungen",
          body: `${site} liefert Gebührenberechnungen ausschließlich zu Informations- und Planungszwecken und ersetzt keine Finanz-, Steuer- oder Rechtsberatung.`,
        },
        {
          num: "02",
          title: "Tarifänderungen Dritter",
          body: "Zahlungsanbieter ändern Gebühren und Wechselkursaufschläge gelegentlich. Prüfen Sie finale Konditionen stets direkt beim jeweiligen Anbieter.",
        },
        {
          num: "03",
          title: "Markenrechte",
          body: "Alle genannten Produkt- und Firmennamen sind Marken ihrer jeweiligen Inhaber und begründen keine Partnerschaft oder Empfehlung.",
        },
      ],
      questionsFooter: (email) => `Fragen zu diesen Bedingungen? Kontakt: ${email}.`,
    },
  },

  fr: {
    nav: {
      methodology: "Méthodologie",
      about: "À propos",
      contact: "Contact",
      privacy: "Confidentialité",
      terms: "Conditions",
    },
    homeCrumb: "Accueil",
    backToHub: "Retour aux 15 plateformes",
    methodology: {
      seo: {
        title: "Méthodologie de Calcul & Sources Officielles | CreatorFeeCalc",
        description:
          "Comment CreatorFeeCalc calcule les revenus nets, les prix inversés, le taux effectif, les frais internationaux et la TVA MoR sur 15 plateformes.",
      },
      badge: "Formules Transparentes · Tarifs Officiels",
      title: "Méthodologie des Frais et Normes de Vérification",
      subtitle: (n) =>
        `Toutes les formules et grilles officielles qui alimentent le moteur de calcul sur ${n} plateformes et le solveur de prix inversé.`,
      coreHeading: "Formules Comptables Principales",
      formulas: [
        {
          num: "01",
          title: "Revenu Brut Mensuel",
          expr: "Brut Mensuel = Prix de Vente × Commandes Mensuelles",
          desc: "Prend en charge les prix HT (+taxe au paiement) et TTC (taxe incluse dans le tarif affiché).",
        },
        {
          num: "02",
          title: "Frais Totaux Mensuels",
          expr: "Frais = % Plateforme + Fixe + Carte/PayPal/ACH + Options + Abonnement",
          desc: "Modélise les cartes internationales (+1,5 %), PayPal, la facturation récurrente, le change, Apple iOS et les paliers.",
        },
        {
          num: "03",
          title: "Taux Effectif (%)",
          expr: "Taux Effectif = (Frais Totaux ÷ Brut Mensuel) × 100",
          desc: "Amortit les frais fixes (0,30 $–0,50 $) et l'abonnement mensuel selon votre volume exact de commandes.",
        },
        {
          num: "04",
          title: "Solveur de Prix Inversé",
          expr: "min(Prix) tel que Net ≥ Objectif Net",
          desc: "Recherche dichotomique sur toute la grille (taxes, paliers et frais fixes) au centime près.",
        },
      ],
      tableHeading: (n) => `Grille Tarifaire Officielle (${n} Plateformes)`,
      tableSub:
        "Ouvrez n'importe quel calculateur dédié ou vérifiez directement les tarifs sur le site officiel du prestataire.",
      continuouslyAudited: "Audit Continu",
      colPlatform: "Plateforme",
      colMonthlyPlan: "Forfait Mensuel",
      colHeadlineRate: "Tarif de Base",
      colTaxMor: "TVA / MoR",
      colOfficialSource: "Source Officielle",
      fullMor: "MoR Complet",
      sellerOptional: "Vendeur / Optionnel",
      official: "Officiel",
    },
    about: {
      seo: {
        title: "À propos de CreatorFeeCalc — Comparateur Indépendant de Frais",
        description:
          "Outil gratuit et sans inscription comparant les revenus nets réels sur 15 plateformes pour créateurs et SaaS.",
      },
      badge: "Outil Financier Indépendant",
      title: (site) => `À propos de ${site}`,
      subtitle: (site) =>
        `${site} aide les fondateurs indie de SaaS, auteurs de newsletters et créateurs numériques à modéliser leurs revenus nets exacts avant de choisir leur solution de paiement.`,
      statPlatforms: "Plateformes Modélisées",
      statComparisons: "Duels Comparatifs",
      statPrivate: "Calcul Local Privé",
      statFree: "Gratuit · Sans Compte",
      pillars: [
        {
          title: "Aucun Frais Caché Oublié",
          body: "Inclut cartes internationales (+1,5 %), PayPal, Stripe Billing (+0,7 %), marges de change FX, Apple iOS et paliers de volume.",
        },
        {
          title: "100 % Côté Navigateur",
          body: "Tout s'exécute localement dans votre navigateur. Aucune inscription ni stockage serveur de vos prix ou revenus.",
        },
        {
          title: "Grilles Officielles Vérifiées",
          body: "Chaque règle est auditée sur les pages officielles et complétée par la synchronisation en un clic des taux de TVA.",
        },
      ],
      ctaTitle: "Consulter les formules ou suggérer une plateforme",
      ctaSub: "Toutes nos formules sont publiques et nous intégrons volontiers vos retours tarifaires.",
      ctaMethodology: "Voir la Méthodologie",
      ctaContact: "Signaler un Tarif",
    },
    contact: {
      seo: {
        title: "Contact & Mise à Jour Tarifaire | CreatorFeeCalc",
        description: "Signalez une évolution de frais ou proposez une nouvelle plateforme SaaS ou créateur.",
      },
      badge: "Mises à Jour & Suggestions",
      title: "Contact & Signalement de Tarifs",
      subtitle:
        "Un nouveau palier, un supplément régional ou une nouvelle plateforme à ajouter ? Envoyez-nous le lien officiel pour audit.",
      teamTitle: "Équipe Éditoriale & Données",
      teamDesc: "Envoyez vos mises à jour tarifaires ou suggestions à :",
      teamFooter: "Après vérification sur la documentation officielle, les mises à jour sont publiées rapidement.",
      checklistTitle: "Informations utiles pour aller plus vite",
      checklist: [
        "Nom de la plateforme et palier concerné (ex. Pro, Growth, Standard)",
        "Région de l'acheteur, moyen de paiement (Carte / PayPal / ACH) ou devise",
        "Lien direct vers la page tarifaire officielle ou les notes de version",
      ],
      copyEmail: "Copier l'e-mail",
      copiedEmail: "Copié",
    },
    privacy: {
      seo: {
        title: "Politique de Confidentialité | CreatorFeeCalc",
        description: "Politique de confidentialité de CreatorFeeCalc : calculs 100 % locaux sans stockage serveur.",
      },
      badge: "Architecture Axée Confidentialité",
      title: "Politique de Confidentialité",
      subtitle: "Calcul 100 % côté client : nous ne collectons ni ne conservons vos chiffres de prix ou revenus.",
      sections: (site, email) => [
        {
          num: "01",
          title: "Zéro Stockage Serveur des Saisies",
          body: `Tous les calculs sur ${site} s'exécutent localement dans votre navigateur en JavaScript. Vos prix, volumes et options restent strictement sur votre appareil (préférences conservées dans localStorage uniquement).`,
        },
        {
          num: "02",
          title: "Mesure d'Audience et Publicité",
          body: "Nous utilisons Google Analytics et Microsoft Clarity de manière anonyme afin d'améliorer l'ergonomie, ainsi que d'éventuelles annonces (ex. Google AdSense). Vous pouvez bloquer ou supprimer les cookies dans votre navigateur.",
        },
        {
          num: "03",
          title: "Liens Externes",
          body: "Nos pages contiennent des liens vers les grilles tarifaires officielles de tiers. Nous ne sommes pas responsables de leurs pratiques.",
        },
        {
          num: "04",
          title: "Contact",
          body: `Pour toute question de confidentialité, écrivez à ${email}.`,
        },
      ],
    },
    terms: {
      seo: {
        title: "Conditions d'Utilisation & Mentions | CreatorFeeCalc",
        description: "Conditions d'utilisation et avertissement des calculateurs de frais CreatorFeeCalc.",
      },
      badge: "Conditions & Mentions",
      title: "Conditions d'Utilisation",
      subtitle: "Portée informative des estimations, vérification auprès des prestataires et marques déposées.",
      sections: (site) => [
        {
          num: "01",
          title: "Estimations Informatives Uniquement",
          body: `${site} fournit des simulations exclusivement à titre informatif et de planification. Elles ne constituent pas un conseil financier, comptable, fiscal ou juridique.`,
        },
        {
          num: "02",
          title: "Évolutions Tarifaires des Tiers",
          body: "Les prestataires ajustent régulièrement leurs tarifs et marges de change. Vérifiez toujours les conditions finales directement auprès de votre prestataire.",
        },
        {
          num: "03",
          title: "Marques Déposées",
          body: "Tous les noms de produits et sociétés cités appartiennent à leurs détenteurs respectifs sans aucune affiliation implicite.",
        },
      ],
      questionsFooter: (email) => `Des questions ? Contactez ${email}.`,
    },
  },

  pt: {
    nav: {
      methodology: "Metodologia",
      about: "Sobre",
      contact: "Contato",
      privacy: "Privacidade",
      terms: "Termos",
    },
    homeCrumb: "Início",
    backToHub: "Voltar às 15 plataformas",
    methodology: {
      seo: {
        title: "Metodologia de Cálculo e Fontes Oficiais | CreatorFeeCalc",
        description:
          "Como a CreatorFeeCalc calcula repasses líquidos reais, preço reverso, taxa efetiva, adicionais internacionais e impostos MoR em 15 plataformas.",
      },
      badge: "Fórmulas Transparentes · Tarifas Oficiais",
      title: "Metodologia de Taxas e Padrões de Verificação",
      subtitle: (n) =>
        `Todas as equações e tabelas oficiais por trás do motor de ${n} plataformas e do calculador de preço reverso da CreatorFeeCalc.`,
      coreHeading: "Equações Contábeis Principais",
      formulas: [
        {
          num: "01",
          title: "Receita Bruta Mensal",
          expr: "Bruto Mensal = Preço de Venda × Pedidos por Mês",
          desc: "Compatível com preços sem imposto (+imposto no checkout) e com imposto embutido no preço exibido.",
        },
        {
          num: "02",
          title: "Taxas Totais Mensais",
          expr: "Taxas = % Plataforma + Fixa + Cartão/PayPal/ACH + Extras + Plano",
          desc: "Modela cartões internacionais (+1,5%), PayPal, assinaturas, câmbio FX, Apple iOS e descontos por volume.",
        },
        {
          num: "03",
          title: "Taxa Efetiva (%)",
          expr: "Taxa Efetiva = (Taxas Totais ÷ Bruto Mensal) × 100",
          desc: "Dilui taxas fixas por venda ($0,30–$0,50) e mensalidades conforme seu volume exato de pedidos.",
        },
        {
          num: "04",
          title: "Calculador de Preço Reverso",
          expr: "min(Preço) tal que Líquido ≥ Meta Líquida",
          desc: "Executa busca binária sobre todas as regras tarifárias (incluindo imposto e faixas) com precisão de centavo.",
        },
      ],
      tableHeading: (n) => `Tabela Oficial de Tarifas (${n} Plataformas)`,
      tableSub:
        "Abra cada calculadora dedicada ou confira diretamente na página oficial de preços de cada provedor.",
      continuouslyAudited: "Auditoria Contínua",
      colPlatform: "Plataforma",
      colMonthlyPlan: "Plano Mensal",
      colHeadlineRate: "Taxa Base",
      colTaxMor: "Imposto / MoR",
      colOfficialSource: "Fonte Oficial",
      fullMor: "MoR Completo",
      sellerOptional: "Vendedor / Opcional",
      official: "Oficial",
    },
    about: {
      seo: {
        title: "Sobre a CreatorFeeCalc — Calculadora Independente de Taxas",
        description:
          "Ferramenta gratuita e sem cadastro para comparar pagamentos líquidos reais em 15 plataformas para criadores e SaaS.",
      },
      badge: "Utilitário Financeiro Independente",
      title: (site) => `Sobre a ${site}`,
      subtitle: (site) =>
        `A ${site} ajuda fundadores indie de SaaS, autores de newsletters e criadores digitais a simular repasses líquidos exatos antes de escolher um meio de pagamento.`,
      statPlatforms: "Plataformas Modeladas",
      statComparisons: "Comparativos Diretos",
      statPrivate: "100% Local e Privado",
      statFree: "Grátis · Sem Cadastro",
      pillars: [
        {
          title: "Sem Pontos Cegos de Taxas Ocultas",
          body: "Modela cartões internacionais (+1,5%), PayPal, Stripe Billing (+0,7%), spread cambial, taxas da Apple iOS e planos por volume.",
        },
        {
          title: "100% Privacidade no Navegador",
          body: "Todo cálculo roda localmente no seu navegador. Sem conta, sem login e sem armazenar preços ou receitas em servidores.",
        },
        {
          title: "Tabelas Oficiais Verificadas",
          body: "Cada regra é conferida nas páginas oficiais, com sincronização em um clique de taxas e alíquotas de IVA/impostos.",
        },
      ],
      ctaTitle: "Confira as fórmulas ou sugira uma plataforma",
      ctaSub: "Todas as fórmulas são documentadas e atualizações tarifárias são sempre bem-vindas.",
      ctaMethodology: "Ver Metodologia",
      ctaContact: "Reportar Mudança de Taxa",
    },
    contact: {
      seo: {
        title: "Contato e Atualizações de Taxas | CreatorFeeCalc",
        description: "Reporte alterações de tarifas, sugira novas plataformas SaaS ou fale com a equipe CreatorFeeCalc.",
      },
      badge: "Atualizações e Sugestões",
      title: "Contato e Envio de Atualizações",
      subtitle:
        "Notou mudança de plano, taxa regional ou quer sugerir outra plataforma? Envie o link oficial de preços para auditar e atualizar.",
      teamTitle: "Equipe Editorial e de Dados",
      teamDesc: "Envie atualizações de taxas, sugestões ou dúvidas diretamente para:",
      teamFooter: "Após conferência na documentação oficial, atualizamos o motor de cálculo e o registro de taxas.",
      checklistTitle: "O que agiliza nossa auditoria",
      checklist: [
        "Nome da plataforma e plano específico (ex.: Pro, Growth, Standard)",
        "Região do comprador, meio de pagamento (Cartão / PayPal / ACH) ou moeda",
        "Link direto para a documentação oficial ou changelog de preços",
      ],
      copyEmail: "Copiar e-mail",
      copiedEmail: "Copiado",
    },
    privacy: {
      seo: {
        title: "Política de Privacidade | CreatorFeeCalc",
        description: "Política de privacidade da CreatorFeeCalc: cálculos 100% no navegador sem armazenamento de receitas.",
      },
      badge: "Arquitetura Focada em Privacidade",
      title: "Política de Privacidade",
      subtitle: "Cálculo 100% no cliente — nunca coletamos, enviamos ou guardamos seus preços ou faturamento.",
      sections: (site, email) => [
        {
          num: "01",
          title: "Zero Armazenamento em Servidor",
          body: `Todos os cálculos na ${site} rodam inteiramente no seu navegador via JavaScript local. Preços, volumes de venda e planos nunca são enviados nem armazenados em nossos servidores. Preferências de idioma, moeda e imposto ficam apenas no localStorage.`,
        },
        {
          num: "02",
          title: "Análises e Anúncios",
          body: "Usamos Google Analytics e Microsoft Clarity de forma anônima para melhorar o site e podemos exibir anúncios de terceiros (como Google AdSense). Você pode limitar ou limpar cookies nas configurações do navegador.",
        },
        {
          num: "03",
          title: "Links Externos",
          body: "Nossas páginas apontam para documentações oficiais de terceiros e links opcionais de parceiros. Não nos responsabilizamos pelas políticas desses sites.",
        },
        {
          num: "04",
          title: "Contato",
          body: `Dúvidas sobre privacidade: escreva para ${email}.`,
        },
      ],
    },
    terms: {
      seo: {
        title: "Termos de Uso e Aviso Legal | CreatorFeeCalc",
        description: "Termos de uso e isenção de responsabilidade financeira das calculadoras CreatorFeeCalc.",
      },
      badge: "Termos e Aviso Legal",
      title: "Termos de Uso",
      subtitle: "Escopo informativo das estimativas, verificação direta com provedores e marcas registradas.",
      sections: (site) => [
        {
          num: "01",
          title: "Apenas Estimativas Informativas",
          body: `A ${site} fornece simulações de taxas estritamente para fins informativos e de planejamento, não constituindo aconselhamento financeiro, contábil, fiscal ou jurídico.`,
        },
        {
          num: "02",
          title: "Alterações de Preços de Terceiros",
          body: "Processadores de pagamento atualizam tabelas e spreads cambiais periodicamente. Confira sempre as condições finais diretamente com seu provedor antes de decidir preços ou migrações.",
        },
        {
          num: "03",
          title: "Marcas Registradas",
          body: "Todos os nomes de produtos e empresas citados pertencem a seus respectivos titulares, sem implicar afiliação ou endosso.",
        },
      ],
      questionsFooter: (email) => `Dúvidas sobre estes termos? Fale conosco em ${email}.`,
    },
  },
};
