import type { LocaleDataBundle } from "./types.ts";

export const JA_DATA: LocaleDataBundle = {
  locale: "ja",
  platforms: {
    creem: {
      category: "MoR（税務代行一体型）",
      headlineRate: "一律 3.9% + $0.40 オールイン (MoR)",
      seoTitle: "Creem 手数料計算機：3.9% + $0.40 MoR 手取り・出金コスト試算",
      seoDescription:
        "Creem.io の一律 3.9% + $0.40 MoR 手数料（海外カード・サブスク追加料なし）と銀行出金（1%、最低 $7）・Polygon USDC（2%）を差し引いた手取り額を正確に表示。",
      heroSummary:
        "海外カードやサブスクリプションの追加手数料がない一律 3.9% + $0.40 の MoR。銀行出金（1%、最低 $7）や USDC（2%）を含めた試算にも対応します。",
      feeHighlights: [
        "標準 MoR 料金は成約あたり一律 3.9% + $0.40、月額固定費 $0 で世界中の VAT・売上税を代行します。",
        "単発購入・継続サブスク・米国外カードのすべてが 3.9% + $0.40 のまま追加課金されません。",
        "出金コストに注意：銀行出金は 1%（最低 $7、毎月1日/15日払い）、Polygon USDC 出金は 2% かかります。",
      ],
      formulaSummary: [
        "決済手数料（全カード・サブスク・海外共通）= 価格 × 3.9% + $0.40",
        "銀行出金込み = 決済手数料 + max($7, 純額 × 1.0%)",
        "USDC 出金込み (Polygon) = 決済手数料 + 純額 × 2.0%",
      ],
      hiddenFeeWarnings: [
        "決済時点では Paddle (5%) より割安ですが、1%（最低 $7）の銀行出金手数料を加味すると月商 $700 未満では差が縮みます。",
        "任意機能を有効にすると追加料率がかかります：アフィリエイト +2%、収益分配 +2%、カゴ落ち回収成約 +5%。",
      ],
      bestFor:
        "Paddle の 5% より低い手数料と迅速な審査、または USDC 決済を求めるインディー SaaS・AI アプリ開発者。",
      faqs: [
        {
          question: "Creem の正確な手数料はいくらですか？",
          answer:
            "月額 $0 で決済ごとに一律 3.9% + $0.40（MoR 税務代行込み）です。銀行出金は別途 1%（最低 $7）、USDC 出金は 2% かかります。",
        },
        {
          question: "出金手数料を含めても Creem は Paddle より安いですか？",
          answer:
            "月間の出金額が約 $700 を超えれば通常は Creem の方が安くなります（銀行出金 1% 込みで実質約 4.86% + $0.40 vs Paddle 5% + $0.50）。",
        },
        {
          question: "Creem は海外カードやサブスクで追加料金を取りますか？",
          answer:
            "いいえ。世界中のカード決済や継続課金サブスクリプションでも一律 3.9% + $0.40 のままです。",
        },
      ],
    },
    dodo: {
      category: "MoR（税務代行一体型）",
      headlineRate: "4.0% + $0.40（+ 海外 / サブスク / PayPal）",
      seoTitle: "Dodo Payments 手数料計算機：4% + $0.40 MoR と追加料金試算",
      seoDescription:
        "Dodo Payments の基本 MoR 料金 4% + $0.40 に加え、海外カード (+1.5%)・サブスク (+0.5%)・PayPal/BNPL (+3%) を合算した実質手取りを計算。",
      heroSummary:
        "従量制 4% + $0.40 の MoR 基本料金と、海外決済 (+1.5%)・サブスク (+0.5%)・PayPal/後払い (+3%) を組み合わせた実質コストを試算できます。",
      feeHighlights: [
        "月額固定費 $0、米国カード・ウォレットの基本 MoR 料率は 4.0% + $0.40 で各国の VAT・売上税を自動処理。",
        "利用条件により加算：海外決済 +1.5%、サブスク・従量課金 +0.5%、PayPal または BNPL +3.0%。",
        "$1,000 以上の通常出金は無料（$1,000 未満は $5、米国外銀行への USD SWIFT 送金は $25）。",
      ],
      formulaSummary: [
        "米国カード単発購入 = 価格 × 4.0% + $0.40",
        "海外カード・サブスク = 価格 × (4.0% + 1.5% + 0.5%) + $0.40 = 6.0% + $0.40",
        "PayPal / BNPL 決済 = 基本料 + 3.0% 追加手数料",
      ],
      hiddenFeeWarnings: [
        "「海外カード＋サブスクリプション」では合計 6.0% + $0.40 となり、一律料金の Paddle（5% + $0.50）を上回ります。",
        "PayPal 決済は +3.0% 加算され、返金1件ごとに $1.00 の処理費（チャージバック $30）が発生します。",
      ],
      bestFor:
        "米国カードや現地決済比率が高く、買い切り販売が多い米国以外のインディー SaaS・AI 開発者。",
      faqs: [
        {
          question: "Dodo Payments の実際の手数料はいくらですか？",
          answer:
            "米国カード単発は 4% + $0.40、海外決済は +1.5%、サブスクは +0.5%、PayPal/BNPL は +3.0% が加算されます（月額固定費なし）。",
        },
        {
          question: "Dodo Payments は Lemon Squeezy より安いですか？",
          answer:
            "カード決済では Dodo（4% + $0.40）が Lemon Squeezy（5% + $0.50）より一律 1% + $0.10 安くなります。一方 PayPal 利用時は Lemon Squeezy（+1.5%）が Dodo（+3.0%）より有利です。",
        },
        {
          question: "Dodo Payments の出金手数料は？",
          answer:
            "$1,000 以上の通常出金は無料、$1,000 未満は $5、米国外銀行への USD SWIFT 送金は $25 です。",
        },
      ],
    },
    paddle: {
      category: "MoR（税務代行一体型）",
      headlineRate: "一律 5% + $0.50 オールイン (MoR)",
      seoTitle: "Paddle 手数料計算機：MoR 一律手取りと非USD出金為替試算",
      seoDescription:
        "海外カードや PayPal でも追加料金なしの Paddle 一律 5% + $0.50 MoR 手取り額と、非USD出金時の為替スプレッドを正確に計算します。",
      heroSummary:
        "海外カード・PayPal・サブスクすべて追加料なしの 5% + $0.50 一律 MoR。唯一の注意点である非 USD 出金時の為替コストも試算できます。",
      feeHighlights: [
        "米国内・海外カード・PayPal・継続課金すべてを一律 5% + $0.50 の明朗な MoR 料率で処理します。",
        "チェックアウト時の追加手数料がないため、欧州など海外比率が高い B2B SaaS でも利益予測が容易です。",
        "主な隠れコストは非 USD 通貨での出金時に発生する約 1.5%〜3% の為替スプレッドです。",
      ],
      formulaSummary: [
        "USD 受取（全カード / PayPal / サブスク）= 価格 × 5% + $0.50",
        "非 USD 通貨での出金試算 = 価格 × 5% + $0.50 + 約 2.0% 為替差",
      ],
      hiddenFeeWarnings: [
        "Wise Business や Mercury などの USD 口座を受け取り先に設定し、1.5%〜3% の自動両替コストを回避しましょう。",
        "$10 未満の少額商品では、1件 $0.50 の固定費により実質手数料率が 10% を超えます。",
      ],
      bestFor:
        "欧州やアジアなど世界中のユーザーを抱え、PayPal 決済や B2B サブスクが多い SaaS 企業。",
      faqs: [
        {
          question: "Paddle は海外カードや PayPal で追加料金を取りますか？",
          answer:
            "いいえ。5% + $0.50 の中に海外カード・PayPal・Apple Pay・サブスク更新手数料がすべて含まれています。",
        },
        {
          question: "Paddle の為替換算コストを避ける方法は？",
          answer:
            "出金通貨を USD に設定し、Wise Business や Mercury などの米ドル口座へ直接出金してください。",
        },
        {
          question: "Paddle は EU の VAT や米国の売上税も代行してくれますか？",
          answer:
            "はい。Merchant of Record として世界各国の VAT・GST・州売上税の計算・徴収・申告・納付をすべて代行します。",
        },
      ],
    },
    polar: {
      category: "MoR（税務代行一体型）",
      headlineRate: "5%+$0.50 〜 最安 3.4%+$0.30（段階制）",
      seoTitle: "Polar.sh 手数料計算機：新段階プランと損益分岐点自動計算",
      seoDescription:
        "Polar.sh の4プラン（Starter $0 / Pro $20 / Growth $100 / Scale $400）の手取りを比較し、月商に応じた最適プランを自動判定します。",
      heroSummary:
        "Polar.sh の4段階 MoR プラン（Starter〜Scale）を比較し、現在の月商でどのプランへ上げると最も得かを自動算出します。",
      feeHighlights: [
        "公開4プラン：Starter（$0/月, 5%+$0.50）、Pro（$20/月, 3.8%+$0.40）、Growth（$100/月, 3.6%+$0.35）、Scale（$400/月, 3.4%+$0.30）。",
        "全プランでサブスクリプションの追加手数料が 0% になりました。",
        "米国外カードは +1.5% 加算され、出金時は Stripe Connect の送金手数料が実費適用されます。",
      ],
      formulaSummary: [
        "Starter ($0/月) = 価格 × 5.0% + $0.50",
        "Pro ($20/月) = $20/月 + 価格 × 3.8% + $0.40（月商約 $1,379 超で逆転）",
        "Growth ($100/月) = $100/月 + 価格 × 3.6% + $0.35（月商約 $5,634 超で逆転）",
        "Scale ($400/月) = $400/月 + 価格 × 3.4% + $0.30（月商約 $19,048 超で逆転）",
      ],
      hiddenFeeWarnings: [
        "Polar.sh でも海外カードには +1.5% が加算されます。海外顧客が多い場合は比較時に必ず海外カード条件をオンにしてください。",
        "出金時に Stripe 転送費（稼働月 $2 + 0.25% + $0.25）が別途かかります。",
      ],
      bestFor:
        "月商 $1,500 以上で米国ユーザー比率が高い開発者ツール、AI SaaS、オープンソース収益化プロジェクト。",
      faqs: [
        {
          question: "Polar.sh Pro（$20/月）はいつから Starter（$0）より安くなりますか？",
          answer:
            "料率が 5%+$0.50 から 3.8%+$0.40 へ下がるため、平均単価にもよりますが月商約 $1,379〜$1,650 を超えると Pro の方がお得になります。",
        },
        {
          question: "Polar.sh にサブスク追加手数料はありますか？",
          answer: "いいえ。現在の段階料金ではサブスク追加手数料は 0% です。",
        },
        {
          question: "Polar.sh と Paddle はどちらが安いですか？",
          answer:
            "米国カード中心で月商 $1,500 超なら Polar Pro が Paddle（5%+$0.50）より有利です。一方、海外カードが大半なら Paddle が優位になる場面が多くなります。",
        },
      ],
    },
    "lemon-squeezy": {
      category: "MoR（税務代行一体型）",
      headlineRate: "5% + $0.50（最大 +3.5% 加算）",
      seoTitle: "Lemon Squeezy 手数料計算機：2027年3月サービス終了・移行コスト比較",
      seoDescription:
        "2027年3月31日にサービス終了する Lemon Squeezy の現行料率（基本 5%+$0.50、海外・PayPal・サブスク込み最大 8.5%+$0.50）を基準に、Paddle・Dodo・Polar・Creem・Payhip・Gumroad への移行後手取りを比較。",
      heroSummary:
        "Lemon Squeezy は 2027年3月31日に終了——既存ストアの現行料率（5%〜8.5% + $0.50）を基準に、Paddle・Dodo・Polar・Creem・Payhip・Gumroad・Stripe への移行コストを試算できます。",
      feeHighlights: [
        "現行の MoR 基本料率は 5% + $0.50。2027年3月31日の提供終了に向けた既存ストアの移行比較ベンチマークとして計算モデルを維持しています。",
        "米国外カード +1.5%、PayPal +1.5%、継続サブスク +0.5% が個別加算され、最大 8.5% + $0.50 に達します。",
        "2026年11月16日に新規ユーザー・新規ストア登録を終了、2026年12月2日に Stripe Managed Payments 移行ツール（対象地域・事業限定）を公開。新規開設ではなく移行先の比較にご利用ください。",
      ],
      formulaSummary: [
        "米国カード単発 = 価格 × 5% + $0.50",
        "海外カード・サブスク = 価格 × (5% + 1.5% + 0.5%) + $0.50 = 7.0% + $0.50",
        "海外 PayPal サブスク = 価格 × (5% + 1.5% + 1.5% + 0.5%) + $0.50 = 8.5% + $0.50",
      ],
      hiddenFeeWarnings: [
        "公式終了スケジュール：2027年3月31日をもって既存サブスク更新を含む全決済が延長なしで停止されます（移行に約8週間かかるため公式は 2027年1月中旬までの着手を推奨）。",
        "グローバル向けサブスク SaaS の現行実質料率は 7.0%〜8.5% + $0.50。Paddle や Creem へ移行すると総売上の 2%〜3.5% ほど手取りが改善するケースが多いです。",
      ],
      bestFor:
        "2027年3月31日のサービス終了前に移行先コストを試算する既存 Lemon Squeezy ストア向け（2026年11月16日に新規登録終了済みのため、新規ストアは稼働中の MoR / 決済サービスを選択してください）。",
      faqs: [
        {
          question: "Lemon Squeezy はいつ決済処理と既存サブスクリプションの更新を停止しますか？",
          answer:
            "公式移行ガイド（docs.lemonsqueezy.com/migration）によると、2026年11月16日に新規ユーザー・新規ストア登録を停止し、2026年12月2日に Stripe Managed Payments への移行ツール（対象地域・事業限定）を公開しました。完全移行に約8週間を要するため公式は 2027年1月中旬までの着手開始を推奨しており、2027年3月31日をもって既存サブスク更新を含むすべての取引処理が延長なしで停止されます。",
        },
        {
          question: "2027年3月31日前に既存ストアを Paddle・Dodo・Payhip・Gumroad へ移行すると手数料はいくら変わりますか？",
          answer:
            "Lemon Squeezy の現行料率（基本 5%+$0.50、海外カード＋サブスクで 7.0%+$0.50、PayPal 込み最大 8.5%+$0.50）と比べると、Paddle（USD 一律 5%+$0.50）への移行は海外サブスクで総売上の 2%〜3.5% を節約、Dodo Payments（4%+$0.40〜）はカード決済で 1%+$0.10 節約、Creem（3.9%+$0.40＋出金料）はさらに決済料を抑えられます。一方、Gumroad 直販（10%+$0.50＋カード料）へ移すと約 5.9%〜7.9% 手数料が増えるため、自社集客中心なら Payhip（Free 5%＋カード / Plus $29+2%＋カード）や Paddle・Dodo との比較が有効です。",
        },
        {
          question: "なぜ現行の Lemon Squeezy 手数料は 5% + $0.50 より高くなるのですか？",
          answer:
            "米国外カード (+1.5%)、PayPal (+1.5%)、サブスク更新 (+0.5%) がそれぞれ上乗せされるため、条件が重なると 8.5% + $0.50 になります。",
        },
        {
          question: "既存ストアは公式の Stripe Managed Payments 移行ツールと Paddle のどちらを選ぶべきですか？",
          answer:
            "事業・居住国が Stripe Managed Payments（app.lemonsqueezy.com/migration）の対象であれば既存サブスクを引き継ぎやすいのが利点です。対象外の場合や、海外カード・PayPal・サブスク追加料なしの独立 MoR（一律 5%+$0.50）を重視する場合は Paddle が有力な移行先になります。",
        },
        {
          question: "これから新しくストアを開く場合、Lemon Squeezy はまだ利用できますか？",
          answer:
            "利用できません。2026年11月16日に新規登録が終了し、2027年3月31日にサービス自体が終了します。新規立ち上げは Paddle・Dodo Payments・Polar.sh・Creem・Payhip・Gumroad・Stripe など稼働中のサービスから選んでください。",
        },
      ],
    },
    gumroad: {
      category: "MoR（税務代行一体型）",
      headlineRate: "直販 10% + $0.50 (+カード料) / Discover 30%",
      seoTitle: "Gumroad 手数料計算機：直販 12.9%+$0.80 vs Discover 30%・価格逆算",
      seoDescription:
        "Gumroad 直販の 10% + $0.50（別途カード/PayPal手数料）、月商 $20k 超で 5% への割引、Discover 30% 手数料を差し引いた正確な手取り額を計算。",
      heroSummary:
        "Gumroad 直販の実質料率（米国カードで 12.9% + $0.80）、Discover の一律 30%、月商 $20,000 超過分の 5% 割引まで正確に試算します。",
      feeHighlights: [
        "直販は 10% + $0.50 のプラットフォーム手数料に加え、カード（2.9% + $0.30）または PayPal（3.49% + $0.49）手数料が別途かかります。",
        "同じ暦月内の直販売上が $20,000 を超えると、超過分のプラットフォーム手数料が 5% + $0.50 へ下がります。",
        "Gumroad Discover マーケットプレイス経由の注文は手数料込みで一律 30% が差し引かれます。",
      ],
      formulaSummary: [
        "直販（米国カード）= 価格 × 10% + $0.50 + 価格 × 2.9% + $0.30 = 12.9% + $0.80",
        "直販（PayPal）= 価格 × 10% + $0.50 + 価格 × 3.49% + $0.49 = 13.49% + $0.99",
        "Gumroad Discover = 価格 × 30%（決済費込み）",
      ],
      hiddenFeeWarnings: [
        "「10%」という表記には決済処理費が含まれておらず、実際の米国直販は 12.9% + $0.80 からスタートします。",
        "$9 の低価格電子書籍では固定費 $0.80 だけで 8.9% を占め、実質負担が 21.7% を超えます。",
      ],
      bestFor:
        "月額固定費ゼロで最初のデジタル商品をテスト販売したい方や、Discover の集客力を活用したいクリエイター。",
      faqs: [
        {
          question: "Gumroad は実際合計でいくら差し引きますか？",
          answer:
            "月商 $20,000 までの直販（米国カード）は 10% + $0.50 と決済費 2.9% + $0.30 で合計 12.9% + $0.80 です。$29 の商品なら手数料 $4.54 で手取り $24.46 になります。",
        },
        {
          question: "Gumroad Discover は今でも 30% かかりますか？",
          answer:
            "はい。Discover 経由の注文は決済手数料込みで一律 30% です。自社集客のみなら設定で Discover をオフにできます。",
        },
        {
          question: "Gumroad の手数料が 10% から 5% に下がるのはいつですか？",
          answer:
            "暦月内の直販売上が $20,000 を超えた超過分が 5% + $0.50 に下がります（カード・PayPal 手数料は別途発生）。",
        },
        {
          question: "Gumroad は EU の VAT や米国の売上税に対応していますか？",
          answer:
            "はい。Gumroad は MoR として世界の VAT・GST・対象地域の米国売上税を自動徴収・納付します。",
        },
      ],
    },
    "stan-store": {
      category: "クリエイターストア",
      headlineRate: "手数料 0%（月額 $29〜$299 + 決済料）",
      seoTitle: "Stan Store 手数料計算機：販売手数料 0% + Stripe と分岐点比較",
      seoDescription:
        "Stan Store の Creator ($29/月)・Pro ($99/月)・Max ($299/月) の手取り額（手数料 0% + Stripe/PayPal）と Gumroad との分岐点を計算。",
      heroSummary:
        "全プランで販売手数料 0% — 月額固定費（$29〜$299）と Stripe（2.9%+$0.30）または PayPal 手数料のみで運用。Gumroad より得になる分岐点も即判定。",
      feeHighlights: [
        "Stan Store は全プランでプラットフォーム販売手数料が 0%：Creator ($29/月)、Pro ($99/月)、Max ($299/月)。",
        "外部決済手数料は発生：Stripe（米国カード 2.9% + $0.30、海外 +1.5%）または PayPal（3.49% + $0.49）。",
        "Gumroad 直販（追加 10% + $0.50）と比べると、月商約 $250〜$290 を超えたあたりから Stan の方が安くなります。",
      ],
      formulaSummary: [
        "Creator ($29/月) = $29/月 + Stan 0% + Stripe (2.9% + $0.30)",
        "Creator Pro ($99/月) = $99/月 + Stan 0% + Stripe (2.9% + $0.30)",
        "Stripe 銀行出金 = 出金ごとに 0.25% + $0.25（最低 $1.00）",
      ],
      hiddenFeeWarnings: [
        "月商約 $290 未満のうちは月額 $29 の固定費が重く、Payhip Free や Gumroad の方が手取りが多くなります。",
        "Stan Store は MoR ではないため、各国の VAT・売上税申告は自己対応が必要です。",
      ],
      bestFor:
        "TikTok・Instagram・YouTube からプロフ欄リンクで月商 $500 以上のデジタル教材やコーチングを売るクリエイター。",
      faqs: [
        {
          question: "Stan Store は本当に販売手数料 0% ですか？",
          answer:
            "はい、Stan 自体の販売手数料は 0% です。ただし Stripe（2.9% + $0.30）や PayPal（3.49% + $0.49）の決済手数料は通常通り差し引かれます。",
        },
        {
          question: "Stan Store（$29/月）が Gumroad より安くなるのはいくらからですか？",
          answer:
            "Gumroad の 10% + $0.50 がなくなるため、月間総売上が約 $250〜$290 を超えると Stan Creator の方が得になります。",
        },
        {
          question: "Stan Creator ($29) と Creator Pro ($99) の違いは？",
          answer:
            "どちらも手数料 0% ですが、Pro にはメールマーケティング、アップセル、分割払い、Klarna/Afterpay、アフィリエイト機能が含まれます。",
        },
      ],
    },
    payhip: {
      category: "クリエイターストア",
      headlineRate: "Free 5% / Plus 2% / Pro 0% (+決済料)",
      seoTitle: "Payhip 手数料計算機：Free / Plus / Pro 手取りと最適プラン判定",
      seoDescription:
        "Payhip の Free (5%)・Plus ($29/月+2%)・Pro ($99/月+0%) と Stripe/PayPal 手数料を計算し、月商に応じた最安プランを自動判定します。",
      heroSummary:
        "Payhip の販売手数料＋決済手数料を正確に算出し、現在の月商で Free・Plus（$29/月）・Pro（$99/月）のどれが最安かを自動表示します。",
      feeHighlights: [
        "3プランすべてでストア機能は同一。売上規模に応じて手数料率を下げる目的だけでアップグレードできます。",
        "明確な損益分岐点：月商 $967 超で Plus ($29/月, 2%)、$3,500 超で Pro ($99/月, 0%) が最安になります。",
        "どのプランでも Stripe（2.9% + $0.30）または PayPal（3.49% + $0.49）の手数料が別途かかります。",
      ],
      formulaSummary: [
        "Free Forever = 価格 × 5% + Stripe (2.9% + $0.30) = 7.9% + $0.30",
        "Plus ($29/月) = $29/月 + 価格 × 2% + Stripe (2.9% + $0.30)",
        "Pro ($99/月) = $99/月 + Payhip 0% + Stripe (2.9% + $0.30)",
      ],
      hiddenFeeWarnings: [
        "月商 $1,000 を超えて Free プランのままにするのは損です。Plus ($29/月) に切り替えるだけで即利益が増えます。",
        "Payhip Pro（プラットフォーム手数料 0%）でも Stripe/PayPal の決済手数料（~2.9% + $0.30）は発生します。",
      ],
      bestFor:
        "Gumroad（12.9%+）から乗り換えて手数料を 3%〜7.9% 台まで一気に下げたい電子書籍・講座・テンプレート販売者。",
      faqs: [
        {
          question: "Payhip Free から Plus や Pro に上げるベストなタイミングは？",
          answer:
            "月商 $967 を超えたら Plus（$29/月）、$3,500 を超えたら Pro（$99/月）へ上げると確実に手数料総額が下がります。",
        },
        {
          question: "Payhip は Gumroad よりどれくらい安いですか？",
          answer:
            "無料プラン同士でも Payhip（7.9% + $0.30）は Gumroad 直販（12.9% + $0.80）より 5% + $0.50 安く、月商 $2,000 なら年間 $1,900 以上差が出ます。",
        },
        {
          question: "Payhip は EU・英国の VAT に対応していますか？",
          answer:
            "はい。ご自身の Stripe・PayPal に直接入金しつつ、デジタル商品の EU/英国 VAT 徴収と納税処理を自動化できます。",
        },
      ],
    },
    whop: {
      category: "クリエイターストア",
      headlineRate: "2.7% + $0.30（+ 任意アドオン）",
      seoTitle: "Whop 手数料計算機：基本 2.7% + $0.30 と各種オプション費用試算",
      seoDescription:
        "Whop の基本 2.7% + $0.30 に Radar/3DS・海外カード・継続課金 (+0.5%)・税務代行 (+2%)・コミュニティアプリ (+3%) を加味した実質手取りを計算。",
      heroSummary:
        "基本 2.7% + $0.30 から始まりますが、Radar/3DS・継続課金・税務代行・限定コミュニティ連携などで料率が積み上がるため、オプション別に切り替え試算できます。",
      feeHighlights: [
        "月額固定費 $0、米国内カード決済の基本手数料は 2.7% + $0.30 からスタート。",
        "よく追加される費用：Radar $0.07 + 3DS $0.03、海外カード +1.5%、為替換算 +1%、Billing +0.5%、任意税務代行 +2%。",
        "旧仕様または任意のサードパーティ連携アプリ（Discord / Telegram / TradingView 等）を有効化している場合は +3% が加算されることがあります。",
      ],
      formulaSummary: [
        "基本直接カード = 価格 × 2.7% + $0.30 (+ $0.10 Radar/3DS)",
        "Billing + 税務代行込み = 価格 × (2.7% + 0.5% + 2.0%) + $0.40 = 5.2% + $0.40",
        "コミュニティアプリ + 海外 = さらに +3.0%（アプリ）+ 1.5%（海外）加算",
      ],
      hiddenFeeWarnings: [
        "Stripe や Paddle と比較する前に、自分のストアが Billing (+0.5%)、税務 (+2%)、アプリ連携 (+3%) の対象か必ず確認してください。",
        "チャージバック発生時は1件あたり $15 の手数料がかかります。",
      ],
      bestFor:
        "Discord / Telegram ベースの有料コミュニティ、オンラインサロン、情報コンテンツ販売者。",
      faqs: [
        {
          question: "Whop の実際の手数料率はどのくらいになりますか？",
          answer:
            "米国内単発カードは 2.7% + $0.30（＋Radar/3DS 約 $0.10）ですが、継続課金 (0.5%)・税務 (2%)・海外カード (1.5%) を合わせると 6.7% + $0.40 になります。",
        },
        {
          question: "Whop は Merchant of Record ですか？",
          answer:
            "任意の +2%「Tax & Remittance」オプションを有効にすることで米国・EU・英国の税務処理代行を利用できます（オフにしてコストを抑えることも可能）。",
        },
      ],
    },
    buymeacoffee: {
      category: "ニュースレター・会員制",
      headlineRate: "5% + Stripe（実質米国 8.4% + $0.30）",
      seoTitle: "Buy Me a Coffee 手数料計算機：実質 8.4% + $0.30 と支援者負担設定",
      seoDescription:
        "Buy Me a Coffee の 5% 手数料＋Stripe 2.9%+$0.30＋出金 0.5%（計 8.4%+$0.30）と海外 +1%、支援者負担トグルによる手取り額を計算します。",
      heroSummary:
        "実質 8.4% + $0.30（5% プラットフォーム + Stripe + 0.5% 出金手数料）、海外購入者 +1%、支援者手数料負担オプションを精密にモデル化します。",
      feeHighlights: [
        "月額固定費 $0、単発チップ・メンバーシップ・ショップすべてプラットフォーム手数料一律 5%。",
        "Stripe でカード手数料 2.9% + $0.30 と出金処理費 0.5%（米国外 +1.0%、継続課金 +0.5%）が加わり、米国内標準は 8.4% + $0.30。",
        "PayPal 出金は非対応のため、すべての取引が Stripe 経由で決済されます。",
      ],
      formulaSummary: [
        "米国単発チップ・販売 = 5% (BMAC) + 2.9% + $0.30 (Stripe) + 0.5% (出金) = 8.4% + $0.30",
        "海外メンバーシップ = 8.4% + 1.0% (海外) + 0.5% (継続) + $0.30 = 9.9% + $0.30",
        "支援者カード手数料負担 ON = クリエイター負担は一律 5.0% のみ",
      ],
      hiddenFeeWarnings: [
        "出金 0.5% と海外 +1.0% があるため、$5 の海外チップでは支援者負担をオンにしないと 15% 以上差し引かれます。",
        "設定の「Cover credit card fee」をオフにすると Stripe 手数料を支援者側が支払い、95% をそのまま受け取れます。",
      ],
      bestFor:
        "Stripe 連携で手軽にチップやメンバーシップを受け付けたいクリエイター・ブロガー・OSS 開発者。",
      faqs: [
        {
          question: "Buy Me a Coffee は実際いくら引かれますか？",
          answer:
            "米国内単発チップの標準設定では合計 8.4% + $0.30（5% + Stripe 2.9%+$0.30 + 出金 0.5%）です。$5 で約 $4.28、$25 で約 $22.60 が手元に残ります。",
        },
        {
          question: "Buy Me a Coffee は PayPal に対応していますか？",
          answer:
            "いいえ。PayPal 出金は終了しており Stripe のみ対応です。PayPal を受け付けたい場合は Ko-fi や Patreon をご検討ください。",
        },
        {
          question: "支援者にカード手数料を負担してもらうことはできますか？",
          answer:
            "はい。管理設定でクリエイター負担をオフにすると、決済時に支援者が Stripe 手数料を上乗せして支払い、あなたは 5% のみの負担で済みます。",
        },
      ],
    },
    kofi: {
      category: "ニュースレター・会員制",
      headlineRate: "0%〜5% (+カード料) / $12 Gold",
      seoTitle: "Ko-fi 手数料計算機：5% 標準設定の罠と Gold ($240) 損益分岐点",
      seoDescription:
        "Ko-fi の Standard (5%)、無料モード（チップ 0% / ショップ 5%）、Ko-fi Gold ($12/月・手数料 0%) の手取り額と分岐点を比較試算。",
      heroSummary:
        "新規アカウントで既定オンの 5% Standard モードを回避しつつ、Ko-fi Gold（$12/月）が最もお得になる月商 $240 ラインを一目で確認できます。",
      feeHighlights: [
        "新規アカウントは支払い設定でオフにするまで全取引 5% の「Standard/Contributor」モードが既定で有効になっています。",
        "Standard オフ時は単発チップ手数料が 0%（決済料のみ）になり、ショップ・コミッション・会員制のみ 5% かかります。",
        "Ko-fi Gold（$12/月）にすると全販売のプラットフォーム手数料が 0% になり、月商 $240 でちょうど元が取れます。",
      ],
      formulaSummary: [
        "無料モード単発チップ = Ko-fi 0% + Stripe (2.9% + $0.30)",
        "Standard またはショップ/会員制 = Ko-fi 5% + Stripe (2.9% + $0.30) = 7.9% + $0.30",
        "Ko-fi Gold = $12/月 + Ko-fi 0% + Stripe (2.9% + $0.30)",
      ],
      hiddenFeeWarnings: [
        "Ko-fi Gold へアップグレードしても、それ以前に契約された既存の Stripe サブスクには 5% が残り続けます。",
        "単発チップしか受け取らない場合は、月額 $12 の Gold に入るより設定から Standard モードをオフにする方がお得です。",
      ],
      bestFor:
        "チップ・コミッション・PayPal や Stripe でのデジタル販売を行うイラストレーター、開発者、配信者。",
      faqs: [
        {
          question: "Ko-fi Gold（$12/月）に入る価値があるのはいくらからですか？",
          answer:
            "ショップ・コミッション・会員売上が月間 $240 を超える（$240 × 5% = $12）と、Gold にした方が毎月確実に手取りが増えます。",
        },
        {
          question: "なぜ単発の寄付なのに Ko-fi が 5% 取るのですか？",
          answer:
            "新規アカウントでは全取引に 5% かかる Standard/Contributor モードが標準オンになっているためです。設定画面でオフにすれば単発寄付は 0% になります。",
        },
      ],
    },
    patreon: {
      category: "ニュースレター・会員制",
      headlineRate: "Standard 10% (+ 2.9% + $0.30)",
      seoTitle: "Patreon 手数料計算機：新 10% Standard・旧プラン・iOS 課金試算",
      seoDescription:
        "Patreon の新 10% Standard プラン、既存の Legacy 5%/8%/11% プラン、少額課金 ($3以下)、Apple iOS 手数料を差し引いたクリエイター手取り額を計算。",
      heroSummary:
        "Patreon の新 10% Standard プラン（および $3 以下の少額料率を含む Legacy 5%/8%/11%）、Apple iOS 課金を含めた手取りを試算できます。",
      feeHighlights: [
        "2025年8月4日以降に公開した新規クリエイターは一律 10% の Standard プランが適用されます。",
        "それ以前から継続公開している既存アカウントは Legacy（Founders 5% / Pro 8% / Pro+Merch 11%）を維持できます。",
        "旧 Legacy プラン限定：$3 以下の支援は 5% + $0.10 が適用されます。新 10% Standard プランは $3 以下でも通常の 2.9% + $0.30 となります。",
      ],
      formulaSummary: [
        "Standard プラン (>$3, 米国カード) = 価格 × 10% + 価格 × 2.9% + $0.30 = 12.9% + $0.30",
        "Standard (≤$3) = 12.9% + $0.30 ・ 旧 Legacy 少額 (≤$3) = 旧料率 + 5% + $0.10",
      ],
      hiddenFeeWarnings: [
        "iOS アプリ内からのメンバーシップ登録は、価格自動調整を有効にするか Web 誘導しない限り Apple に 30% 引かれます。",
        "PayPal・Payoneer・海外送金など出金時の手数料は国や受取方法により別途発生します。",
      ],
      bestFor:
        "ポッドキャスト、動画クリエイター、イラストレーターなど複数プランの会員コミュニティ運営。",
      faqs: [
        {
          question: "新規クリエイターに対する Patreon の手数料率は？",
          answer:
            "10% Standard プランでは金額に関わらず標準決済手数料（2.9% + $0.30）が適用されます。$3 以下の 5% + $0.10 は旧 Legacy プランのみ対象です。",
        },
        {
          question: "昔の Patreon アカウントは今も 5% や 8% ですか？",
          answer:
            "はい。2025年8月4日より前から継続公開されている場合は Legacy Founders (5%)、Pro (8%)、Pro+Merch (11%) が引き継がれます。",
        },
        {
          question: "Patreon は Substack より安いですか？",
          answer:
            "Web カード決済では Patreon Standard（12.9% + $0.30）が Substack（13.6% + $0.30）より 0.7% 安くなります（Substack は Stripe Billing 0.7% を転嫁するため）。",
        },
      ],
    },
    substack: {
      category: "ニュースレター・会員制",
      headlineRate: "Web 13.6% + $0.30 / iOS 最大 40%",
      seoTitle: "Substack 手数料計算機：Web 13.6% + $0.30 と iOS アプリ内課金比較",
      seoDescription:
        "Substack の 10%＋Stripe 2.9%+$0.30＋Stripe Billing 0.7%（計 13.6%+$0.30）と Apple iOS 15%〜30% を含めた実収入を月払い・年払いで比較。",
      heroSummary:
        "見落とされがちな Stripe Billing (0.7%) を含む Web 実質料率 13.6% + $0.30 と、年額プラン化・iOS アプリ内課金の手取り差を比較できます。",
      feeHighlights: [
        "Web 決済は Substack 10% + Stripe カード 2.9%+$0.30 + Stripe Billing 0.7% で合計 13.6% + $0.30（米国カード）。",
        "iOS アプリ内から購入された場合は Apple 手数料 15%（小規模事業者）または 30% が追加されます。",
        "月 $5 プランの読者を年額 $50 プランへ誘導すると、毎回の $0.30 固定費負担を 12分の1 に減らせます。",
      ],
      formulaSummary: [
        "米国 Web カード定期購読 = 価格 × (10% + 2.9% + 0.7%) + $0.30 = 13.6% + $0.30",
        "海外 Web カード = 15.1% + $0.30",
        "Apple iOS アプリ内課金 = Apple 手数料 (15% または 30%) + Substack 10%",
      ],
      hiddenFeeWarnings: [
        "多くの執筆者が Stripe Billing の 0.7% を見落としており、実際は 12.9% ではなく 13.6% + $0.30 が差し引かれます。",
        "$5/月の低単価では固定費 $0.30 だけで 6%（合計 19.6%）奪われるため、年額プランの訴求が不可欠です。",
      ],
      bestFor:
        "Notes や推薦機能を活用して最初の有料読者 1,000 人を獲得したいニュースレター運営者。",
      faqs: [
        {
          question: "Substack の正確な手数料割合はいくらですか？",
          answer:
            "米国 Web カード決済の場合、Substack 10% + Stripe 2.9%+$0.30 + Stripe Billing 0.7% の合計 13.6% + $0.30 です。",
        },
        {
          question: "月 $5 の有料読者1人あたり手元に残るのはいくらですか？",
          answer:
            "$5 プランでは手数料 $0.98（19.6%）が引かれ $4.02 が残ります。年額 $50 なら年手数料 $7.10（14.2%）となり、年間 $4.66 手取りが増えます。",
        },
        {
          question: "無料ニュースレターにも Substack の手数料はかかりますか？",
          answer: "いいえ。読者数無制限で完全無料です。",
        },
      ],
    },
    stripe: {
      category: "決済代行ゲートウェイ",
      headlineRate: "2.9% + $0.30 (+ Billing / Tax / 海外)",
      seoTitle: "Stripe 手数料計算機：国内・海外カード・Billing・目標手取り逆算",
      seoDescription:
        "Stripe の基本 2.9% + $0.30 に加え、海外カード (+1.5%)・通貨換算 (+1%)・Stripe Billing (+0.7%)・Stripe Tax (+0.5%) と逆算価格を計算します。",
      heroSummary:
        "基本 2.9% + $0.30 の直接 Stripe 決済をベースに、海外カード・為替換算・Stripe Billing・Stripe Tax・米国 ACH まで正確に積み上げ計算します。",
      feeHighlights: [
        "米国内オンラインカード標準料率は月額固定費 $0 の 2.9% + $0.30。",
        "任意オプション：海外カード +1.5%、通貨換算 +1.0%、Stripe Billing +0.7%、Stripe Tax Basic +0.5%。",
        "直接 Stripe は MoR ではないため、各国の売上税・VAT の登録と申告は自社で行う必要があります。",
      ],
      formulaSummary: [
        "米国国内カード = 価格 × 2.9% + $0.30",
        "海外向けサブスク SaaS (Billing + Tax) = 価格 × (2.9% + 1.5% + 0.7% + 0.5%) + $0.30 = 5.6% + $0.30",
      ],
      hiddenFeeWarnings: [
        "海外 (+1.5%) + 為替 (+1.0%) + Billing (+0.7%) + Tax (+0.5%) をすべて載せると 6.6% + $0.30 になり、税務代行なしで Paddle や Creem より割高になります。",
        "不審請求（チャージバック）には1件 $15 の手数料が発生します。",
      ],
      bestFor:
        "すでに法人・税務申告体制が整っており、米国国内カードの最安料率を活かしたい成熟 SaaS 企業。",
      faqs: [
        {
          question: "海外ユーザー向け SaaS サブスクで Stripe は実質いくらかかりますか？",
          answer:
            "基本 2.9% + $0.30 に海外カード +1.5% と Billing +0.7% を加えると 5.1% + $0.30 になります（通貨換算があればさらに +1.0%）。",
        },
        {
          question: "Stripe で手取り $100 を得るにはいくらに設定すべきですか？",
          answer:
            "米国国内カード（2.9% + $0.30）の場合、$103.30 を請求すると手数料 $3.30 差引後にちょうど $100.00 が手元に残ります。",
        },
        {
          question: "Stripe は Paddle のように EU VAT や米国売上税を納付してくれますか？",
          answer:
            "いいえ。標準の Stripe は MoR ではありません。Stripe Tax（+0.5%）は税額計算までで、登録・申告義務は販売者に残ります。",
        },
      ],
    },
    paypal: {
      category: "決済代行ゲートウェイ",
      headlineRate: "3.49% + $0.49 (Checkout) / 2.89%+$0.29",
      seoTitle: "PayPal 手数料計算機：商用・カード決済・越境手数料・価格逆算",
      seoDescription:
        "PayPal 米国商用手数料を Checkout (3.49%+$0.49)・標準カード (2.99%+$0.49)・Advanced (2.89%+$0.29) と越境 +1.5%・為替含め精密試算。",
      heroSummary:
        "PayPal Checkout (3.49% + $0.49)、標準カード (2.99% + $0.49)、Advanced Card (2.89% + $0.29) の違いと越境 +1.5%・為替コストを比較できます。",
      feeHighlights: [
        "米国商用 PayPal Checkout は 3.49% + $0.49、標準クレジットカード決済は 2.99% + $0.49。",
        "審査通過済みのビジネスアカウントなら PayPal Advanced Card Checkout で 2.89% + $0.29 の低料率が適用されます。",
        "越境商用決済は +1.50%、通貨換算には通常 3%〜4% 程度の為替スプレッドが上乗せされます。",
      ],
      formulaSummary: [
        "PayPal Checkout（米国内）= 価格 × 3.49% + $0.49",
        "海外 PayPal Checkout = 価格 × (3.49% + 1.50%) + $0.49 = 4.99% + $0.49",
        "Advanced Card Checkout（米国内）= 価格 × 2.89% + $0.29",
      ],
      hiddenFeeWarnings: [
        "PayPal の通貨換算スプレッド（市場レートに対し 3%〜4%）は越境決済で最も重い隠れコストの一つです。",
        "返金を行っても元の決済手数料は返還されず、チャージバック紛争時は $15 かかります。",
      ],
      bestFor:
        "PayPal 残高や Pay Later での支払いを希望する顧客が多いフリーランス、制作会社、国際 EC ショップ。",
      faqs: [
        {
          question: "PayPal の商用決済で $100 受け取ると手数料はいくらですか？",
          answer:
            "米国内の PayPal Checkout（3.49% + $0.49）なら手数料 $3.98 で手取り $96.02、海外購入者（+1.5%）の場合は手数料 $5.48 になります。",
        },
        {
          question: "PayPal の安い料率 2.89% + $0.29 を使うには？",
          answer:
            "PayPal ビジネスアカウントから Advanced Credit and Debit Card Payments に申し込むと、米国カード料率が Stripe 標準（2.9%+$0.30）を下回ります。",
        },
        {
          question: "PayPal で手取り $100 を残すための請求額は？",
          answer:
            "米国内商用 PayPal Checkout（3.49% + $0.49）の場合、$104.13 を請求すれば手数料引かれ後ちょうど $100.00 が残ります。",
        },
      ],
    },
  },
  comparisons: {
    "creem-vs-paddle": {
      title: "Creem vs Paddle 手数料比較",
      seoTitle: "Creem vs Paddle 手数料比較：3.9% vs 5% MoR 年間手取り差",
      seoDescription:
        "Creem（3.9% + $0.40 + 出金料）と Paddle（5% + $0.50 オールイン）を並べて比較し、年間純利益が多い MoR を特定します。",
      heroSummary:
        "どちらも海外カード・サブスク追加料なしの一律 MoR。Creem の 3.9% + $0.40（+出金料）と Paddle の 5% + $0.50 を同じ売上で比較します。",
      verdictSummary:
        "決済時は Creem（3.9% + $0.40）が Paddle（5% + $0.50）より 1.1% + $0.10 安く、1%（最低 $7）の銀行出金手数料を含めても月商 $700 超から Creem がやや優勢です。一方、B2B 請求や PayPal 対応では Paddle に強みがあります。",
      keyDifferences: [
        { topic: "MoR 基本決済料率", left: "3.9% + $0.40 オールイン", right: "5.0% + $0.50 オールイン" },
        { topic: "海外カード / サブスク加算", left: "$0 追加（込み）", right: "$0 追加（込み）" },
        { topic: "銀行出金手数料", left: "1%（最低 $7）", right: "USD 送金無料（非USD両替 1.5–3%）" },
        { topic: "仮想通貨 / USDC 出金", left: "対応（Polygon USDC 2%）", right: "非対応" },
        { topic: "世界税務・VAT (MoR)", left: "込み", right: "込み" },
      ],
      whenToPickLeft: [
        "インディー SaaS・AI アプリで、審査が早く 5% 未満の一律 MoR（3.9% + $0.40）を使いたい。",
        "USDC 出金や内蔵アフィリエイト・レベニューシェア機能を活用したい。",
      ],
      whenToPickRight: [
        "B2B SaaS で PayPal 決済や企業向け請求書（Invoicing）、実績あるグローバル税務基盤が必要。",
        "Wise / Mercury 等の USD 口座へ銀行出金手数料ゼロで着金させたい。",
      ],
      faqs: [
        {
          question: "1% の出金手数料を払っても Creem は Paddle より安いですか？",
          answer:
            "月間売上 $700 超なら概ね Creem が安価です。実質約 4.86% + $0.40 となり、Paddle の 5.0% + $0.50 をわずかに下回ります。",
        },
        {
          question: "どちらも完全な Merchant of Record ですか？",
          answer: "はい。両社とも EU VAT・英国 VAT・GST・米国売上税の徴収と納付を代行します。",
        },
      ],
    },
    "dodo-payments-vs-lemon-squeezy": {
      title: "Dodo Payments vs Lemon Squeezy 手数料比較",
      seoTitle: "Dodo Payments vs Lemon Squeezy 比較：2027年3月終了・移行節約額",
      seoDescription:
        "2027年3月31日に終了する Lemon Squeezy (5%+$0.50〜) から Dodo Payments (4%+$0.40〜) へ移行した際のカード・海外・サブスク・PayPal 手数料差を試算。",
      heroSummary:
        "Lemon Squeezy は 2027年3月31日に終了——既存ストアの現行 5%+$0.50（各種加算含む）を基準に、Dodo Payments（4%+$0.40〜）への移行で浮く年間手取りを試算できます。",
      verdictSummary:
        "Lemon Squeezy は 2026年11月16日に新規登録を停止し、2027年3月31日に全決済と既存サブスク更新を終了（延長なし）します。既存ストアの移行先として比較すると、カード決済（米国・海外とも）は Dodo Payments（4%+$0.40〜）が 1件あたり 1% + $0.10 割安です。一方 PayPal 比率が高い場合は Dodo の +3.0% 加算に注意し、Paddle（一律 5%+$0.50）とも比較してください。",
      keyDifferences: [
        { topic: "提供状況（2027年）", left: "稼働中 MoR（移行受入中）", right: "新規停止済・2027-03-31 終了" },
        { topic: "MoR 基本料率（米国カード）", left: "4.0% + $0.40", right: "5.0% + $0.50（移行前基準）" },
        { topic: "海外カード加算", left: "+1.5%（計 5.5% + $0.40）", right: "+1.5%（計 6.5% + $0.50）" },
        { topic: "サブスク加算", left: "+0.5%", right: "+0.5%" },
        { topic: "PayPal 加算", left: "+3.0%", right: "+1.5%" },
        { topic: "出金手数料", left: "$1,000以上無料（未満 $5）", right: "通貨により変動（FX約1.5%）" },
      ],
      whenToPickLeft: [
        "2027年3月31日の終了前に既存 Lemon Squeezy ストアを移行し、カード・Apple/Google Pay 決済で 1件あたり 1% + $0.10 節約したい。",
        "米国外の開発者として稼働中の MoR へ迅速に移行し、インド UPI 等のローカル決済も活用したい。",
      ],
      whenToPickRight: [
        "2026年11月16日に新規ストア受付を終了しており、2027年3月31日に全決済・サブスク更新が延長なしで停止されます。",
        "新規利用は推奨していません。Dodo Payments・Paddle・Polar・Creem・Stripe Managed Payments へ移行する際の現行コスト基準としてご覧ください。",
      ],
      faqs: [
        {
          question: "Lemon Squeezy はいつ決済処理とサブスク更新を終了しますか？",
          answer:
            "公式移行ドキュメント（docs.lemonsqueezy.com/migration）の通り、2026年11月16日に新規登録を停止、2026年12月2日に Stripe Managed Payments 移行ツールを公開し、公式推奨の着手期限は 2027年1月中旬（約8週間）、2027年3月31日に既存サブスク更新を含む全決済が延長なしで終了します。",
        },
        {
          question: "2027年3月31日前に Lemon Squeezy から Dodo Payments へ移行すると年間いくら節約できますか？",
          answer:
            "$29 サブスク月100件（月商 $2,900）のカード決済では、国内外を問わず毎月 $39（年間 $468）節約できます。PayPal 決済が多い場合は Dodo の +3.0% 加算が発生するため Paddle（一律 5%+$0.50）も併せて試算してください。",
        },
        {
          question: "PayPal 決済は Dodo Payments の方が高くなりますか？",
          answer:
            "はい。Dodo Payments は PayPal に +3.0%（計 7.0%+$0.40）を加算するため、旧 Lemon Squeezy の +1.5%（6.5%+$0.50）より高くなります。PayPal 比率が高い移行ストアは Paddle（一律 5%+$0.50）の方が有利なケースが多いです。",
        },
        {
          question: "新規 SaaS で今から Lemon Squeezy を選ぶことはできますか？",
          answer:
            "できません。2026年11月16日に新規登録が終了済みのため、Dodo Payments・Paddle・Polar.sh・Creem など稼働中の MoR を比較してください。",
        },
      ],
    },
    "lemon-squeezy-vs-paddle": {
      title: "Lemon Squeezy vs Paddle 手数料比較",
      seoTitle: "Lemon Squeezy vs Paddle 手数料比較：2027年3月終了・移行節約額",
      seoDescription:
        "2027年3月31日にサービス終了する Lemon Squeezy から Paddle（一律 5%+$0.50）へ移行した際の海外カード・PayPal・サブスク手数料差を正確に試算。",
      heroSummary:
        "Lemon Squeezy は 2027年3月31日に全決済・サブスク更新を終了——既存ストアの現行料率（最大 8.5%+$0.50）と Paddle の一律 5%+$0.50 を並べ、移行で増える年間手取りを試算できます。",
      verdictSummary:
        "Lemon Squeezy は 2026年11月16日に新規ユーザー・新規ストア登録を停止し、2027年3月31日をもって既存サブスク更新を含む全取引を延長なしで終了します。既存ストアが Paddle へ移行した場合、米国単発カードは同率（5%+$0.50）ですが、海外カード・PayPal・継続サブスクでは Lemon Squeezy の追加手数料（+1.5%〜+3.5%）が消えるため、総売上の 2%〜3.5% を毎年節約できます。",
      keyDifferences: [
        { topic: "提供状況（2027年）", left: "新規停止済・2027-03-31 終了", right: "稼働中 MoR（移行受入中）" },
        { topic: "基本 MoR 料率", left: "5% + $0.50（移行前基準）", right: "5% + $0.50" },
        { topic: "海外カード手数料", left: "+1.5% 加算", right: "$0 追加（込み）" },
        { topic: "PayPal 決済手数料", left: "+1.5% 加算", right: "$0 追加（込み）" },
        { topic: "サブスク更新手数料", left: "+0.5% 加算", right: "$0 追加（込み）" },
        { topic: "非USD出金 FX", left: "変動（約 1.5%）", right: "非USD時 1.5%–3%" },
        { topic: "世界税務・VAT (MoR)", left: "2027-03-31 まで", right: "込み（継続対応）" },
      ],
      whenToPickLeft: [
        "2026年11月16日に新規登録を終了済みで、2027年3月31日に全決済・既存サブスク更新が延長なしで停止されます。",
        "新規導入は不可。2027年1月中旬の推奨着手期限までに、Paddle または Stripe Managed Payments へ移行する際の現行コスト基準としてお使いください。",
      ],
      whenToPickRight: [
        "2027年3月31日の終了前に既存 Lemon Squeezy ストアの継続課金・海外顧客・PayPal 決済を安全に移行したい。",
        "海外カードやサブスク更新の追加料がない一律 5% + $0.50（USD 精算）の稼働中 MoR で手取りを改善したい。",
      ],
      faqs: [
        {
          question: "Lemon Squeezy はいつ取引処理と既存サブスク更新を停止しますか？",
          answer:
            "公式移行ガイド（docs.lemonsqueezy.com/migration）によると、2026年11月16日に新規登録を停止し、2026年12月2日に Stripe Managed Payments への公式移行ツールを公開しました。完全移行には約8週間かかるため 2027年1月中旬までの着手が推奨されており、2027年3月31日に既存サブスク更新を含むすべての取引が延長なしで停止されます。",
        },
        {
          question: "2027年3月31日前に Lemon Squeezy から Paddle へ移行すると手数料はいくら安くなりますか？",
          answer:
            "米国カード単発は同率（5%+$0.50）ですが、海外カード継続課金は Lemon Squeezy の 7.0%+$0.50 から Paddle の一律 5%+$0.50 に下がり総売上の 2.0% を節約できます（月商 $5,000 で年間 $1,200 改善）。海外 PayPal 継続課金（8.5%+$0.50 → 5%+$0.50）では 3.5% の削減になります。",
        },
        {
          question: "Paddle へ移行しても EU VAT や日本の消費税など MoR の税務代行は維持されますか？",
          answer:
            "はい。Paddle も完全な Merchant of Record（MoR）として EU VAT・英国 VAT・GST・米国売上税などの徴収と納付を代行します。2027年3月31日で終了する Lemon Squeezy から MoR 体制を途切れさせずに移行できます。",
        },
        {
          question: "公式の Stripe Managed Payments 移行ツールと Paddle、どちらを選ぶべきですか？",
          answer:
            "app.lemonsqueezy.com/migration の Stripe Managed Payments 移行ツールは対象地域・事業に限定されます。日本法人・個人事業主など対象外となるケースや、PayPal 込み一律 5%+$0.50・B2B 請求書対応を重視する場合は Paddle が有力な移行先です。",
        },
      ],
    },
    "polar-vs-paddle": {
      title: "Polar.sh vs Paddle 手数料比較",
      seoTitle: "Polar.sh vs Paddle 比較：段階料金と損益分岐点",
      seoDescription:
        "Polar.sh の段階 MoR プラン（Starter〜Scale）と Paddle の一律 5% + $0.50 を米国・海外ユーザー比率別に比較します。",
      heroSummary:
        "Polar.sh の段階割引 MoR と Paddle の一律 5% + $0.50 を、海外カード加算や月額固定費の分岐点も含めて比較できます。",
      verdictSummary:
        "米国カード中心で月商約 $1,500 を超える SaaS なら Polar Pro（$20/月 + 3.8% + $0.40）が Paddle（5% + $0.50）より割安になります。一方、海外カードが大半なら Paddle が堅実です。",
      keyDifferences: [
        { topic: "無料プラン基本料率", left: "5.0% + $0.50 (Starter)", right: "5.0% + $0.50" },
        { topic: "有料ボリューム割引", left: "Pro 3.8% · Growth 3.6% · Scale 3.4%", right: "個別エンタープライズ相談" },
        { topic: "海外カード手数料", left: "+1.5% 加算", right: "$0 追加（込み）" },
        { topic: "サブスク追加手数料", left: "0%（全プラン込み）", right: "0%（込み）" },
        { topic: "Merchant of Record", left: "完全 MoR", right: "完全 MoR" },
      ],
      whenToPickLeft: [
        "開発者ツール・AI SaaS・OSS を米国顧客中心で展開し、月商 $1,500 を超えている。",
        "営業交渉なしで公開プランだけで 3.4% + $0.30 まで下げたい。",
      ],
      whenToPickRight: [
        "米国外ユーザーや PayPal 利用者が多い。",
        "海外カード加算なしの分かりやすい 5% + $0.50 一律体系を好む。",
      ],
      faqs: [
        {
          question: "月商いくらで Polar Pro が Paddle より安くなりますか？",
          answer:
            "米国国内カード中心の場合、月間総売上約 $1,379〜$1,650 以上で Polar Pro（$20/月 + 3.8% + $0.40）が逆転します。",
        },
        {
          question: "Polar は海外購入者に追加手数料を取りますか？",
          answer:
            "はい、米国外カードには +1.5% が加算されます。Paddle は海外カードも 5% + $0.50 に含みます。",
        },
      ],
    },
    "gumroad-vs-lemon-squeezy": {
      title: "Gumroad vs Lemon Squeezy 手数料比較",
      seoTitle: "Gumroad vs Lemon Squeezy 比較：2027年3月終了・移行コスト試算",
      seoDescription:
        "2027年3月31日に終了する Lemon Squeezy (5%+$0.50〜) から Gumroad（直販 12.9%+$0.80 / Discover 30%）へ移る際の年間手数料差を試算。",
      heroSummary:
        "Lemon Squeezy は 2027年3月31日に終了——既存ストアを Gumroad へ移行した場合の手数料増加額と、低料率な代替サービスとの差を算出します。",
      verdictSummary:
        "従来は自社集客なら Lemon Squeezy が Gumroad 直販より約 5.9%〜7.9% 安い構造でしたが、Lemon Squeezy は 2026年11月16日に新規登録を停止し 2027年3月31日に全取引・更新を終了（延長なし）します。既存ストアが Gumroad 直販へ移ると手数料負担が大きく増えるため、Discover 集客が不要なら Paddle・Dodo Payments・Payhip・Creem・Polar も比較してください。",
      keyDifferences: [
        { topic: "提供状況（2027年）", left: "稼働中 MoR ストア", right: "新規停止済・2027-03-31 終了" },
        { topic: "米国カード直販", left: "12.9% + $0.80 (10%+$0.50+決済)", right: "5.0% + $0.50（移行前基準）" },
        { topic: "海外カード販売", left: "~14.4% + $0.80", right: "6.5% + $0.50" },
        { topic: "マーケットプレイス集客", left: "Discover 内蔵 (手数料30%)", right: "なし（自社集客）" },
        { topic: "ボリューム割引", left: "月商 $20k 超で 5%+$0.50", right: "2027-03-31 に提供終了" },
        { topic: "税務・VAT 代行 (MoR)", left: "込み（継続対応）", right: "2027-03-31 まで" },
      ],
      whenToPickLeft: [
        "最小工数で稼働中の MoR ストアへ移し、Gumroad Discover の自然流入も活用したい。",
        "小規模なデジタル商品を素早く移設したい（ただし直販手数料は高くなる点に注意）。",
      ],
      whenToPickRight: [
        "2026年11月16日に新規受付を終了、2027年3月31日に全決済・更新を終了（延長なし）するため新規開設不可。",
        "既存ストアの移行前ベンチマーク専用です。手数料を抑えて移行するなら Paddle・Dodo・Payhip・Creem・Polar を比較してください。",
      ],
      faqs: [
        {
          question: "Lemon Squeezy はいつ決済処理とサブスク更新を停止しますか？",
          answer:
            "docs.lemonsqueezy.com/migration の通り、2026年11月16日に新規登録停止、2026年12月2日に Stripe Managed Payments 移行ツール公開、公式推奨着手期限は 2027年1月中旬（約8週間）、2027年3月31日に既存サブスク更新を含む全決済が延長なしで終了します。",
        },
        {
          question: "既存 Lemon Squeezy ストアを Gumroad へ移行すると手数料はいくら増えますか？",
          answer:
            "$29 商品を月70件（$2,030）米国直販した場合、旧 Lemon Squeezy 基準は $136.50/月ですが Gumroad 直販では $317.87/月となり、毎月 $181.37（年間 $2,176）負担が増えます。コストを抑えるなら Paddle（5%+$0.50）、Dodo（4%+$0.40）、Payhip（Free 5%＋カード / Plus $29+2%＋カード）も比較してください。",
        },
        {
          question: "今から Gumroad から Lemon Squeezy へ乗り換えることはできますか？",
          answer:
            "できません。Lemon Squeezy は 2026年11月16日に新規登録を停止しており、2027年3月31日に終了します。Gumroad からのコスト削減先は Payhip・Paddle・Dodo Payments・Polar.sh・Creem が候補になります。",
        },
        {
          question: "どちらも EU VAT などの税務を自動処理しますか？",
          answer:
            "両社とも Merchant of Record ですが、Lemon Squeezy は 2027年3月31日で終了します。継続利用するなら Gumroad、または低料率な Paddle・Dodo Payments・Polar.sh・Creem を検討してください。",
        },
      ],
    },
    "stan-store-vs-gumroad": {
      title: "Stan Store vs Gumroad 手数料比較",
      seoTitle: "Stan Store vs Gumroad 比較：$29/月プランの損益分岐点計算",
      seoDescription:
        "Stan Store（$29/月 + 0% + Stripe）と Gumroad（$0/月 + 10% + $0.50 + Stripe）を比較し、Stan が有利になる売上ラインを特定します。",
      heroSummary:
        "月額 $29 + 手数料 0% 対 月額 $0 + 10% + $0.50 の対決。あなたの単価と月販数での正確な分岐点と年間差額を表示します。",
      verdictSummary:
        "月商約 $250〜$290 未満では月額 $0 の Gumroad が得ですが、月商 $300 を超えると販売手数料 0% の Stan Store が一気にリードし、月商 $1,200 規模で年間 $1,100 以上手取りが増えます。",
      keyDifferences: [
        { topic: "月額固定費", left: "$29/月 Creator ($99 Pro)", right: "$0/月" },
        { topic: "プラットフォーム手数料", left: "全プラン 0%", right: "直販 10% + $0.50 (Discover 30%)" },
        { topic: "決済手数料", left: "Stripe 2.9%+$0.30 / PayPal", right: "カード 2.9%+$0.30 / PayPal" },
        { topic: "税務代行 (MoR)", left: "自己管理", right: "込み (MoR)" },
        { topic: "得意チャネル", left: "TikTok / IG リンクインバイオ", right: "初期費用ゼロ＋Discover" },
      ],
      whenToPickLeft: [
        "SNS 集客ですでに月商 $300 以上売れており、10% の中抜きをゼロにしたい。",
        "モバイル最適化されたチェックアウト、予約カレンダー、アップセルを一体化したい。",
      ],
      whenToPickRight: [
        "月商 $250 未満のテスト段階で、固定費ゼロを保ちたい。",
        "EU VAT や米国売上税の面倒を MoR に丸投げしたい。",
      ],
      faqs: [
        {
          question: "月商いくらで Stan Store は Gumroad より安くなりますか？",
          answer:
            "おおよそ月商 $250〜$290 です。例えば $29 の商品が月10件（$290）売れると、Gumroad の追加手数料 10%+$0.50 は $34 となり、Stan の $29/月を上回ります。",
        },
        {
          question: "Stan Store も Gumroad のように税務処理を代行してくれますか？",
          answer:
            "いいえ。Gumroad は MoR として自動納付しますが、Stan Store は個人の Stripe/PayPal と直結するため税務申告は自身で行います。",
        },
      ],
    },
    "gumroad-vs-payhip": {
      title: "Gumroad vs Payhip 手数料比較",
      seoTitle: "Gumroad vs Payhip 手数料比較：Free / Plus / Pro 差額試算",
      seoDescription:
        "Gumroad と Payhip Free (5%)・Plus ($29/月+2%)・Pro ($99/月+0%) + Stripe/PayPal を比較し、最も手取りの多い販売先を見つけます。",
      heroSummary:
        "自社集客のまま Gumroad 直販から Payhip Free・Plus・Pro へ切り替えた場合の手取り増加額をひと目で確認できます。",
      verdictSummary:
        "自社集客できる販売者であれば、どの売上規模でも Payhip の圧勝です。無料プランのままでも初日から毎回 5% + $0.50 安く、月商 $967 超で Plus ($29/月) に上げるとさらに差が広がります。",
      keyDifferences: [
        { topic: "無料プラン実質率（米国カード）", left: "12.9% + $0.80", right: "7.9% + $0.30 (5% + Stripe)" },
        { topic: "手数料削減プラン", left: "なし（$20k/月で自動割引）", right: "Plus $29/月 (2%) · Pro $99/月 (0%)" },
        { topic: "入金スピード", left: "週次 / 定期払い", right: "Stripe/PayPal 経由で即時" },
        { topic: "マーケットプレイス", left: "Gumroad Discover (30%)", right: "なし" },
      ],
      whenToPickLeft: [
        "Gumroad Discover から安定した自然流入の売上がある。",
        "Stripe や PayPal を自分で繋ぐ手間を省き MoR を使いたい。",
      ],
      whenToPickRight: [
        "自力で集客しており、即時入金と圧倒的に低い手数料を取りたい。",
        "月商 $1,000 以上で Plus や Pro により利益率を極限まで高めたい。",
      ],
      faqs: [
        {
          question: "Payhip は無料プランでも本当に Gumroad より安いですか？",
          answer:
            "はい。Payhip Free（5% + Stripe 2.9%+$0.30 = 7.9%+$0.30）に対し、Gumroad 直販は 10%+$0.50 + Stripe = 12.9%+$0.80 かかります。",
        },
        {
          question: "Payhip を使うには Stripe または PayPal アカウントが必要ですか？",
          answer:
            "はい。Gumroad とは異なり、自身の Stripe または PayPal を連携して代金が直接振り込まれます。",
        },
      ],
    },
    "buy-me-a-coffee-vs-kofi": {
      title: "Buy Me a Coffee vs Ko-fi 手数料比較",
      seoTitle: "Buy Me a Coffee vs Ko-fi 比較：チップ・Gold・PayPal 違い",
      seoDescription:
        "Buy Me a Coffee（5%+Stripe+0.5%出金・PayPal不可）と Ko-fi（チップ0%・ショップ5%・$12 Gold・PayPal対応）の手取りを比較。",
      heroSummary:
        "Stripe のみで計 8.4% + $0.30 かかる Buy Me a Coffee と、単発チップ 0%・PayPal 対応・月額 $12 上限の Ko-fi を比べます。",
      verdictSummary:
        "ほぼすべてのケースで Ko-fi が有利です。単発チップ 0%（Standard オフ時）、月商 $240 超で有効な $12 Gold 上限、さらに PayPal 対応まで備えています。BMAC が並ぶのは「支援者にカード手数料を負担させる」場合のみです。",
      keyDifferences: [
        { topic: "単発チップ手数料", left: "一律 5%", right: "0%（Standard オフ時）" },
        { topic: "ショップ / 会員手数料", left: "一律 5%", right: "Free 5% · Gold 0% ($12/月)" },
        { topic: "Stripe 出金追加料", left: "+0.5% 出金手数料", right: "$0 追加なし" },
        { topic: "PayPal 対応", left: "非対応（Stripe のみ）", right: "対応（Stripe + PayPal）" },
        { topic: "支援者の手数料負担", left: "標準機能あり", right: "標準機能なし" },
      ],
      whenToPickLeft: [
        "極力シンプルな画面を好み、カード手数料を支援者負担に設定するつもりだ。",
        "支援者が Apple Pay / カード決済中心で PayPal は不要。",
      ],
      whenToPickRight: [
        "単発寄付を 0% で受け取りたい、または会員・ショップ売上が月 $240 を超える。",
        "支援者が PayPal を好む、あるいは自国で Stripe が利用できない。",
      ],
      faqs: [
        {
          question: "なぜ標準設定では Ko-fi が Buy Me a Coffee より得なのですか？",
          answer:
            "BMAC は 5% + 2.9%+$0.30 Stripe + 0.5% 出金で 8.4%+$0.30 かかります。Ko-fi は単発寄付 0%（2.9%+$0.30 のみ）で、他も Gold ($12/月) で上限化できるためです。",
        },
        {
          question: "PayPal に対応しているのはどちらですか？",
          answer: "Ko-fi のみ PayPal に対応しています。Buy Me a Coffee は Stripe 専用です。",
        },
      ],
    },
    "substack-vs-patreon": {
      title: "Substack vs Patreon 手数料比較",
      seoTitle: "Substack vs Patreon 比較：Web 13.6% vs 12.9%・iOS 手数料",
      seoDescription:
        "Substack（Web 13.6% + $0.30）と Patreon（Standard 12.9% + $0.30 または Legacy 5%〜8%）を月額・年額・iOS 経由で徹底比較。",
      heroSummary:
        "新規はどちらもプラットフォーム 10% ですが、Stripe Billing (+0.7%)・Patreon 旧プラン・iOS 手数料が最終手取りを大きく左右します。",
      verdictSummary:
        "新規クリエイターの Web カード決済では、Stripe Billing の 0.7% を課す Substack（13.6% + $0.30）より Patreon Standard（12.9% + $0.30）が 0.7% 安く済みます。Patreon 旧プラン（5%〜8%）ならさらに大幅にお得です。",
      keyDifferences: [
        { topic: "プラットフォーム料率（新規）", left: "10%", right: "10% Standard (2025年8月以降)" },
        { topic: "Web カード決済料", left: "2.9% + $0.30 + 0.7% Billing", right: "2.9% + $0.30 (Legacy のみ ≤$3で5%+$0.10)" },
        { topic: "米国 Web 合計実質率", left: "13.6% + $0.30", right: "12.9% + $0.30" },
        { topic: "集客の強み", left: "Notes とニュースレター推薦網", right: "複数ティア特典・音声・コミュニティ" },
      ],
      whenToPickLeft: [
        "記事ニュースレターが主軸で、Substack 内蔵の読者紹介ネットワークで伸ばしたい。",
        "メール配信と有料購読を最初から1つで完結させたい。",
      ],
      whenToPickRight: [
        "ポッドキャスト・YouTube・アート等、複数ランクの会員特典を展開したい。",
        "5% や 8% の Legacy Patreon アカウントを保持している。",
      ],
      faqs: [
        {
          question: "なぜ Web カード決済で Substack は Patreon より 0.7% 高いのですか？",
          answer:
            "Substack は通常のカード手数料（2.9% + $0.30）に加えて Stripe Billing の継続課金手数料 0.7% もクリエイター負担としているためです。",
        },
        {
          question: "Substack と Patreon の両方で手数料を抑えるコツは？",
          answer:
            "年額プラン（年間11回分の固定費 $0.30 を削減）を推し、iOS アプリ内ではなく Web ブラウザから申し込んでもらうことです。",
        },
      ],
    },
    "stripe-vs-paypal": {
      title: "Stripe vs PayPal 手数料比較",
      seoTitle: "Stripe vs PayPal 比較：カード・越境・為替手数料シミュレーター",
      seoDescription:
        "Stripe（2.9%+$0.30・ACH 上限 $5）と PayPal（Checkout 3.49%+$0.49・Advanced 2.89%+$0.29）を国内・海外・為替コストまで比較。",
      heroSummary:
        "Stripe の基本 2.9%+$0.30・ACH 上限 $5 と、PayPal Checkout（3.49%+$0.49）・Advanced Card（2.89%+$0.29）・為替スプレッドを並べて比較します。",
      verdictSummary:
        "標準決済では Stripe（2.9%+$0.30）が PayPal Checkout（3.49%+$0.49）より1件あたり 0.59%+$0.19 安く、通貨換算も Stripe 約1%に対し PayPal は 3%〜4%と大差がつきます。PayPal が有利になるのは米国国内カードで Advanced Card（2.89%+$0.29）を使う場合や、PayPal 残高払いの購入者が多い場合です。",
      keyDifferences: [
        { topic: "米国標準オンライン料率", left: "2.9% + $0.30（カード）", right: "3.49% + $0.49（PayPal Checkout）" },
        { topic: "直接カード決済", left: "2.9% + $0.30", right: "標準 2.99%+$0.49 / Advanced 2.89%+$0.29" },
        { topic: "海外・越境加算", left: "+1.5% 海外カード", right: "+1.5% 越境商用決済" },
        { topic: "通貨換算（為替 FX）", left: "+1.0% 通貨換算", right: "約 3.0%〜4.0% 為替スプレッド" },
        { topic: "米国銀行口座振替（ACH）", left: "0.8%（上限 $5.00）", right: "標準商用チェックアウト非対応" },
      ],
      whenToPickLeft: [
        "クレジットカード・Apple Pay・米国 ACH が中心で、固定費と為替コストを低く抑えたい。",
        "SaaS サブスクや高額請求書（ACH 上限 $5 が大きく効く）を扱う。",
      ],
      whenToPickRight: [
        "購入者が PayPal 残高や分割払い（Pay Later）を強く希望している。",
        "米国法人で PayPal Advanced Card（2.89%+$0.29）の承認を受け USD 決済が中心。",
      ],
      faqs: [
        {
          question: "米国内 $50 の決済で Stripe は PayPal よりいくら安いですか？",
          answer:
            "Stripe は $1.75（2.9%+$0.30）、PayPal Checkout は $2.24（3.49%+$0.49）となり、1件あたり $0.49（月50件なら年間 $294）Stripe がお得です。",
        },
        {
          question: "PayPal の方が Stripe より安くなるケースはありますか？",
          answer:
            "PayPal Advanced Credit and Debit Card Payments（2.89%+$0.29）を米国国内カード・通貨換算なしで利用する場合、Stripe（2.9%+$0.30）をわずかに下回ります。",
        },
      ],
    },
    "stripe-vs-paddle": {
      title: "Stripe vs Paddle 手数料比較",
      seoTitle: "Stripe vs Paddle 比較：直接決済の積み上げ vs MoR 一律 5%",
      seoDescription:
        "Stripe（2.9%+$0.30 に海外・Billing・Tax を加算）と Paddle（5%+$0.50 税務込み MoR）の年間手取りと VAT 対応コストを比較。",
      heroSummary:
        "Stripe は基本 2.9%+$0.30 と低めですが、海外カード・Billing（+0.7%）・Tax（+0.5%）を重ねると差が縮まります。Paddle 5%+$0.50 の損益分岐を検証。",
      verdictSummary:
        "米国内の単発カード決済なら Stripe（2.9%+$0.30）が Paddle（5%+$0.50）より約 2.1%+$0.20 手取りが多くなります。しかし海外向け SaaS サブスクで Stripe Billing（+0.7%）と Stripe Tax（+0.5%）を併用すると 5.6%+$0.30（為替込み 6.6%）に達し、税務申告を代行する Paddle より割高になります。",
      keyDifferences: [
        { topic: "米国国内カード基本料率", left: "2.9% + $0.30", right: "5.0% + $0.50 一律込み" },
        { topic: "海外＋サブスク＋税機能", left: "5.6%+$0.30（+1.5%海外/+0.7%Billing/+0.5%Tax）", right: "5.0% + $0.50 一律込み" },
        { topic: "海外 VAT・売上税の申告納税", left: "販売者が登録・申告（Stripe Tax は計算のみ）", right: "込み（フル MoR として代行）" },
        { topic: "PayPal チェックアウト", left: "標準非対応（別途連携が必要）", right: "標準内蔵・追加料率なし" },
        { topic: "非 USD 出金時の為替", left: "+1.0% 通貨換算", right: "USD 受取無料（非 USD は約 1.5%〜3%）" },
      ],
      whenToPickLeft: [
        "売上の7割以上が米国国内カードまたは高額 ACH（上限 $5）で、社内に税務申告体制がある。",
        "独自課金ロジックや Stripe Connect の分配など高度な決済制御が必要。",
      ],
      whenToPickRight: [
        "グローバル向け SaaS を展開し、EU VAT・英国 VAT・GST・米国売上税の申告納税を Paddle に任せたい。",
        "海外カードや PayPal 比率が高く、Stripe の合算料率が 5%+$0.50 に近づくまたは上回る。",
      ],
      faqs: [
        {
          question: "直接 Stripe の方が Paddle より高くなることはありますか？",
          answer:
            "はい。海外カード（+1.5%）、Stripe Billing（+0.7%）、Stripe Tax（+0.5%）を重ねると 5.6%+$0.30（為替 +1% 込みで 6.6%）となり、USD 受取の Paddle（5%+$0.50）を上回ります。",
        },
        {
          question: "Stripe Tax を入れれば Paddle と同じ MoR になりますか？",
          answer:
            "なりません。Stripe Tax（+0.5%）は税額計算としきい値管理のみで、各国の税務登録と申告納税の責任は引き続き販売者に残ります。",
        },
      ],
    },
    "whop-vs-gumroad": {
      title: "Whop vs Gumroad 手数料比較",
      seoTitle: "Whop vs Gumroad 比較：基本 2.7% vs 直販 12.9% の手取り差",
      seoDescription:
        "Whop（基本 2.7%+$0.30＋任意アドオン）と Gumroad（直販 12.9%+$0.80 / Discover 30%）のデジタル商品手取りを精密比較。",
      heroSummary:
        "Whop の低い基本料率（2.7%+$0.30＋任意アドオン）と、Gumroad の直販 10%+$0.50（＋カード料）および Discover 30% の収益差を比較します。",
      verdictSummary:
        "自社集客では Whop が大きく有利です。Radar/3DS（$0.10）・Billing（+0.5%）・税務代行（+2.0%）をすべて有効にしても合計 5.2%+$0.40 に収まり、Gumroad 直販（12.9%+$0.80）より1件あたり 7.7%+$0.40 以上安く済みます。",
      keyDifferences: [
        { topic: "米国直販カード料率", left: "2.7% + $0.30（+$0.10 Radar/3DS）", right: "12.9% + $0.80（10%+$0.50＋カード）" },
        { topic: "任意機能アドオン", left: "+0.5% Billing・+2% 税代行・+3% 旧アプリ", right: "10%+$0.50 に含まれる" },
        { topic: "マーケットプレイス集客", left: "Whop Marketplace（任意）", right: "Gumroad Discover（一律 30%）" },
        { topic: "グローバル税務対応", left: "任意の +2% 税務納付アドオン", right: "標準 MoR として自動対応" },
        { topic: "PayPal / ACH 対応", left: "米国 ACH（0.8% 上限 $5）・PayPal 非対応", right: "PayPal 対応・ACH 非対応" },
      ],
      whenToPickLeft: [
        "自社集客で講座・有料コミュニティ・デジタル商品を販売し、2.7%+$0.30 から手数料を抑えたい。",
        "Discord/Telegram 会員制や継続コミュニティを運営し、Gumroad の 12.9% 負担を減らしたい。",
      ],
      whenToPickRight: [
        "軽量なデジタルコンテンツを手間なく出し、最初から完全 MoR で各国の VAT・売上税を任せたい。",
        "PayPal 決済を受け付けたい、または Gumroad Discover の自然流入を活用したい。",
      ],
      faqs: [
        {
          question: "月商 $2,000 で Gumroad から Whop へ移ると年間いくら節約できますか？",
          answer:
            "$29 商品を月70件（$2,030/月）販売する場合、Gumroad 直販の手数料は月 $317.87、Whop（Radar/3DS 込み）は月 $82.81 で年間 $2,820 の差になります。+2% 税代行と +0.5% Billing を足しても年間 $2,200 以上お得です。",
        },
        {
          question: "Whop は Gumroad のように PayPal に対応していますか？",
          answer:
            "いいえ。Whop はカード・Apple/Google Pay・米国 ACH に対応しており、PayPal は非対応です。",
        },
      ],
    },
    "whop-vs-stan-store": {
      title: "Whop vs Stan Store 手数料比較",
      seoTitle: "Whop vs Stan Store 比較：月額 $0 vs 月額 $29 ストアの手取り差",
      seoDescription:
        "Whop（月額 $0＋2.7%+$0.30〜）と Stan Store（月額 $29〜$299＋手数料 0%＋Stripe 2.9%+$0.30）の損益分岐と年間利益を比較。",
      heroSummary:
        "月額固定費 $0＋選択式アドオンの Whop と、月額 $29〜$299＋プラットフォーム料 0%＋Stripe の Stan Store を売上規模別に比較します。",
      verdictSummary:
        "基本決済のみ（2.7%+$0.40・Radar/3DS 込み）で比較すると、月額固定費がなく料率も低い Whop がほぼ全売上帯で Stan Store Creator（$29/月＋2.9%+$0.30）を上回ります。Stan Store が逆転するのは、高売上で Whop の +2% 税代行や +3% アプリを有効にする場合や、SNS リンク集・PayPal が必須な場合です。",
      keyDifferences: [
        { topic: "月額固定プラン", left: "$0/月", right: "$29/月 Creator・$99 Pro・$299 Max" },
        { topic: "米国カード基本料率", left: "2.7%+$0.30（+$0.10 Radar/3DS）", right: "Stan 0%＋Stripe 2.9%+$0.30" },
        { topic: "拡張機能コスト", left: "+0.5% Billing・+2% 税代行・+3% 旧アプリ", right: "ファネル・アップセルは $99 Pro に込み" },
        { topic: "PayPal 決済", left: "非対応（カード＋米国 ACH）", right: "対応（3.49%+$0.49）" },
        { topic: "得意な販売チャネル", left: "有料コミュニティ・講座・デジタル商品", right: "TikTok/Instagram のプロフィール直販・予約" },
      ],
      whenToPickLeft: [
        "月額固定費 $0 で商品検証や有料コミュニティ運営を始めたい。",
        "高額コーチングを米国 ACH（0.8%・上限 $5）で受け取りたく、PayPal は不要。",
      ],
      whenToPickRight: [
        "TikTok や Instagram のプロフィール導線でスマホ完結の決済・予約・メール配信を一体化したい。",
        "PayPal 決済が必要、または Whop の +2%/+3% アドオンより月額 $29 固定が安くなる売上規模がある。",
      ],
      faqs: [
        {
          question: "Whop と Stan Store はどちらが安いですか？",
          answer:
            "追加オプションなしの米国カード販売では Whop（$0/月＋2.7%+$0.40）が月額 $29 と 0.2% 分の両方を節約できます。Whop で +2% 税代行や +3% アプリを使う場合は月商 $1,000〜$1,500 付近で Stan Store が逆転します。",
        },
        {
          question: "Whop と Stan Store はどちらも MoR ですか？",
          answer:
            "どちらも標準では MoR ではありません。Stan Store は販売者自身が税務対応を行い、Whop は任意の +2% 税務納付アドオンを提供しています。",
        },
      ],
    },
  },
};
