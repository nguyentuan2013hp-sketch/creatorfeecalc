import type { Locale } from "@/lib/locales";
import type { UiCopyShape } from "@/data/locales/ui";

export type ShellCopyKey =
  | "brandSub"
  | "navAll"
  | "navComparisons"
  | "navMethodology"
  | "navCta"
  | "displayCurrencyAria"
  | "langSwitcherAria"
  | "footerDesc"
  | "footerVerified"
  | "footerCalcHead"
  | "footerFeeSuffix"
  | "footerCompHead"
  | "footerCompareSuffix"
  | "footerTrustHead"
  | "footerMethodology"
  | "footerAbout"
  | "footerContact"
  | "footerPrivacy"
  | "footerTerms"
  | "footerDisclaimer"
  | "footerNotAffiliated"
  | "footerRankingDisclosure";

export type ShellCopySlice = Pick<UiCopyShape, ShellCopyKey>;

export const SHELL_COPY: Record<Locale, ShellCopySlice> = {
  "en": {
    "brandSub": "Fee Intelligence · 15 Platforms",
    "navAll": "15-Platform Hub",
    "navComparisons": "Comparisons",
    "navMethodology": "Formulas",
    "navCta": "Compare Now",
    "displayCurrencyAria": "Display currency",
    "langSwitcherAria": "Language switcher",
    "footerDesc": "Independent fee & payout calculators for indie SaaS founders, digital sellers, and creators. 100% browser-side — no sign-up, zero tracking of your revenue.",
    "footerVerified": "Official schedules continuously verified · 15 platforms",
    "footerCalcHead": "Platform Calculators",
    "footerFeeSuffix": "Fees",
    "footerCompHead": "Head-to-Head Comparisons",
    "footerCompareSuffix": "",
    "footerTrustHead": "Transparency & Docs",
    "footerMethodology": "Fee Formulas & Audit Log",
    "footerAbout": "About CreatorFeeCalc",
    "footerContact": "Report a Fee Update",
    "footerPrivacy": "Privacy Policy",
    "footerTerms": "Terms of Use",
    "footerDisclaimer": "© CreatorFeeCalc. Figures are planning estimates; confirm final settlement terms with your payment provider.",
    "footerNotAffiliated": "Independent tool — not affiliated with any listed payment processor or creator platform.",
    "footerRankingDisclosure": "Rankings are 100% formula-driven; select partner links may earn a referral commission at zero extra cost to you."
  },
  "zh": {
    "brandSub": "15 大创作者与 SaaS 收款费率工作台",
    "navAll": "15 平台总榜",
    "navComparisons": "两两对决",
    "navMethodology": "计算公式",
    "navCta": "开始测算",
    "displayCurrencyAria": "显示币种",
    "langSwitcherAria": "语言切换",
    "footerDesc": "面向独立开发者、SaaS 创始人与数字创作者的真实费率工作台。100% 浏览器本地计算——免登录、不留存任何营收数据。",
    "footerVerified": "官方费率持续核验 · 共 15 个平台",
    "footerCalcHead": "单平台费率计算器",
    "footerFeeSuffix": "费率",
    "footerCompHead": "热门平台两两对决",
    "footerCompareSuffix": "对比",
    "footerTrustHead": "透明说明与文档",
    "footerMethodology": "费率公式与核验清单",
    "footerAbout": "关于 CreatorFeeCalc",
    "footerContact": "反馈费率变动",
    "footerPrivacy": "隐私政策",
    "footerTerms": "使用条款",
    "footerDisclaimer": "© CreatorFeeCalc。测算结果仅作定价与选型参考，最终结算请以各支付平台官方账单为准。",
    "footerNotAffiliated": "独立第三方工具，与文中任何支付通道或创作者平台均无隶属关系。",
    "footerRankingDisclosure": "排名 100% 由公开公式驱动；部分合作链接可能产生推荐佣金，不增加您的任何费用。"
  },
  "es": {
    "brandSub": "Inteligencia de Tarifas · 15 Plataformas",
    "navAll": "Hub 15 Plataformas",
    "navComparisons": "Comparativas",
    "navMethodology": "Fórmulas",
    "navCta": "Comparar ahora",
    "displayCurrencyAria": "Moneda de visualización",
    "langSwitcherAria": "Selector de idioma",
    "footerDesc": "Calculadoras independientes de comisiones y pagos netos para fundadores SaaS, vendedores digitales y creadores. 100% en tu navegador — sin registro ni rastreo de ingresos.",
    "footerVerified": "Tarifas oficiales verificadas continuamente · 15 plataformas",
    "footerCalcHead": "Calculadoras por Plataforma",
    "footerFeeSuffix": "Tarifas",
    "footerCompHead": "Comparativas Cara a Cara",
    "footerCompareSuffix": "",
    "footerTrustHead": "Transparencia y Docs",
    "footerMethodology": "Fórmulas y Auditoría",
    "footerAbout": "Sobre CreatorFeeCalc",
    "footerContact": "Reportar Cambio de Tarifa",
    "footerPrivacy": "Política de Privacidad",
    "footerTerms": "Términos de Uso",
    "footerDisclaimer": "© CreatorFeeCalc. Cifras estimadas para planificación; confirma los términos finales con tu procesador de pagos.",
    "footerNotAffiliated": "Herramienta independiente — sin afiliación con ninguna pasarela o plataforma listada.",
    "footerRankingDisclosure": "Los rankings se calculan 100% por fórmula; algunos enlaces pueden generar comisión sin costo adicional para ti."
  },
  "ja": {
    "brandSub": "手数料シミュレーション · 15プラットフォーム",
    "navAll": "15社一覧",
    "navComparisons": "2社比較",
    "navMethodology": "計算式",
    "navCta": "今すぐ計算",
    "displayCurrencyAria": "表示通貨",
    "langSwitcherAria": "言語切り替え",
    "footerDesc": "個人開発者・SaaS創業者・デジタルクリエイター向けの実質手数料＆手取り計算ツール。100%ブラウザ上で動作し、登録不要・売上データの保存は一切ありません。",
    "footerVerified": "公式料金表を継続検証 · 全15プラットフォーム",
    "footerCalcHead": "プラットフォーム別計算機",
    "footerFeeSuffix": "手数料",
    "footerCompHead": "主要サービス直接比較",
    "footerCompareSuffix": "比較",
    "footerTrustHead": "透明性・ドキュメント",
    "footerMethodology": "計算式と検証基準",
    "footerAbout": "CreatorFeeCalcについて",
    "footerContact": "料金改定を報告",
    "footerPrivacy": "プライバシーポリシー",
    "footerTerms": "利用規約",
    "footerDisclaimer": "© CreatorFeeCalc。試算結果は価格設定・比較の参考値です。最終的な精算条件は各決済サービスの公式明細をご確認ください。",
    "footerNotAffiliated": "独立系ツールであり、掲載されたいかなる決済代行会社・クリエイタープラットフォームとも提携・所属関係はありません。",
    "footerRankingDisclosure": "順位は100%公開計算式で算出されます。一部の提携リンクから紹介料を得る場合がありますが、利用者の負担は増えません。"
  },
  "de": {
    "brandSub": "Gebühren-Analyse · 15 Plattformen",
    "navAll": "15-Plattform-Hub",
    "navComparisons": "Vergleiche",
    "navMethodology": "Formeln",
    "navCta": "Jetzt vergleichen",
    "displayCurrencyAria": "Anzeigewährung",
    "langSwitcherAria": "Sprachauswahl",
    "footerDesc": "Unabhängige Gebühren- und Auszahlungsrechner für Indie-SaaS-Gründer, digitale Verkäufer und Creator. 100 % im Browser — ohne Anmeldung, ohne Umsatz-Tracking.",
    "footerVerified": "Offizielle Gebühren laufend geprüft · 15 Plattformen",
    "footerCalcHead": "Plattform-Rechner",
    "footerFeeSuffix": "Gebühren",
    "footerCompHead": "Direkte Vergleiche",
    "footerCompareSuffix": "",
    "footerTrustHead": "Transparenz & Doku",
    "footerMethodology": "Rechenformeln & Methodik",
    "footerAbout": "Über CreatorFeeCalc",
    "footerContact": "Gebührenänderung melden",
    "footerPrivacy": "Datenschutz",
    "footerTerms": "Nutzungsbedingungen",
    "footerDisclaimer": "© CreatorFeeCalc. Ergebnisse sind Planungswerte; endgültige Konditionen bitte direkt beim Zahlungsanbieter prüfen.",
    "footerNotAffiliated": "Unabhängiges Tool — keine Verbindung zu den gelisteten Zahlungsdienstleistern oder Plattformen.",
    "footerRankingDisclosure": "Rankings basieren zu 100 % auf öffentlichen Formeln; ausgewählte Partnerlinks können eine Provision ohne Mehrkosten für Sie erzielen."
  },
  "fr": {
    "brandSub": "Analyse des Frais · 15 Plateformes",
    "navAll": "Hub 15 Plateformes",
    "navComparisons": "Comparatifs",
    "navMethodology": "Formules",
    "navCta": "Comparer",
    "displayCurrencyAria": "Devise d'affichage",
    "langSwitcherAria": "Sélecteur de langue",
    "footerDesc": "Calculateurs indépendants de frais et revenus nets pour fondateurs SaaS, vendeurs digitaux et créateurs. 100 % côté navigateur — sans inscription ni suivi de vos revenus.",
    "footerVerified": "Grilles officielles vérifiées en continu · 15 plateformes",
    "footerCalcHead": "Calculateurs par Plateforme",
    "footerFeeSuffix": "Frais",
    "footerCompHead": "Comparatifs Face-à-Face",
    "footerCompareSuffix": "",
    "footerTrustHead": "Transparence & Docs",
    "footerMethodology": "Formules & Audit",
    "footerAbout": "À propos",
    "footerContact": "Signaler un Changement",
    "footerPrivacy": "Confidentialité",
    "footerTerms": "Conditions d'Utilisation",
    "footerDisclaimer": "© CreatorFeeCalc. Estimations à titre indicatif ; confirmez les conditions finales auprès de votre prestataire.",
    "footerNotAffiliated": "Outil indépendant — aucune affiliation avec les processeurs de paiement ou plateformes listés.",
    "footerRankingDisclosure": "Classements 100 % calculés par formule ; certains liens partenaires peuvent générer une commission sans surcoût pour vous."
  },
  "pt": {
    "brandSub": "Inteligência de Taxas · 15 Plataformas",
    "navAll": "Hub 15 Plataformas",
    "navComparisons": "Comparativos",
    "navMethodology": "Fórmulas",
    "navCta": "Comparar agora",
    "displayCurrencyAria": "Moeda de exibição",
    "langSwitcherAria": "Seletor de idioma",
    "footerDesc": "Calculadoras independentes de taxas e repasse líquido para fundadores de SaaS, vendedores digitais e criadores. 100% no navegador — sem cadastro e sem rastreamento da sua receita.",
    "footerVerified": "Tabelas oficiais verificadas continuamente · 15 plataformas",
    "footerCalcHead": "Calculadoras por Plataforma",
    "footerFeeSuffix": "Taxas",
    "footerCompHead": "Comparativos Lado a Lado",
    "footerCompareSuffix": "",
    "footerTrustHead": "Transparência & Docs",
    "footerMethodology": "Fórmulas e Auditoria",
    "footerAbout": "Sobre o CreatorFeeCalc",
    "footerContact": "Reportar Alteração de Taxa",
    "footerPrivacy": "Política de Privacidade",
    "footerTerms": "Termos de Uso",
    "footerDisclaimer": "© CreatorFeeCalc. Valores estimados para planejamento; confirme as condições finais diretamente com seu provedor.",
    "footerNotAffiliated": "Ferramenta independente — sem vínculo com nenhuma plataforma ou processador listado.",
    "footerRankingDisclosure": "Rankings são 100% baseados em fórmulas públicas; links de parceiros podem gerar comissão sem custo extra para você."
  }
};
