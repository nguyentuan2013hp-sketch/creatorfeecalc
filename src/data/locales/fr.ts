import type { LocaleDataBundle } from "./types.ts";

export const FR_DATA: LocaleDataBundle = {
  locale: "fr",
  platforms: {
    creem: {
      category: "Merchant of Record",
      headlineRate: "3,9 % + 0,40 $ tout compris (MoR)",
      seoTitle: "Calculateur de Frais Creem : 3,9 % + 0,40 $ MoR et Retraits",
      seoDescription:
        "Calculez vos revenus nets Creem.io avec son tarif fixe MoR de 3,9 % + 0,40 $, zéro supplément international ou abonnement, plus retraits bancaires et USDC.",
      heroSummary:
        "Tarif MoR fixe à 3,9 % + 0,40 $ sans supplément international ni abonnement — avec modélisation des frais de virement (1 %, min. 7 $) et USDC (2 %).",
      feeHighlights: [
        "Tarification standard Merchant of Record à 3,9 % + 0,40 $ par commande, 0 $/mois et TVA mondiale gérée.",
        "Achats uniques, abonnements et cartes internationales restent à 3,9 % + 0,40 $ sans majoration.",
        "Surveillez les retraits : virement bancaire 1 % (min. 7 $, versé les 1er et 15) et USDC Polygon 2 %.",
      ],
      formulaSummary: [
        "Frais de paiement (toute carte / abo / global) = Prix × 3,9 % + 0,40 $",
        "Avec virement bancaire = Frais checkout + max(7 $, Net × 1,0 %)",
        "Avec retrait USDC (Polygon) = Frais checkout + Net × 2,0 %",
      ],
      hiddenFeeWarnings: [
        "Moins cher que Paddle au paiement (3,9 % vs 5 %), mais le retrait bancaire de 1 % (min. 7 $) réduit l'écart sous 700 $/mois.",
        "Les outils optionnels ajoutent un % : Affiliation (+2 %), Partage de revenus (+2 %) et Paniers abandonnés (+5 %).",
      ],
      bestFor:
        "SaaS indépendants, apps IA et créateurs mondiaux recherchant un MoR rapide sous les 5 % de Paddle.",
      faqs: [
        {
          question: "Quel est le tarif exact de Creem ?",
          answer:
            "3,9 % + 0,40 $ par transaction sans abonnement mensuel, TVA mondiale incluse en MoR. Le retrait ajoute 1 % par virement (min. 7 $) ou 2 % en USDC.",
        },
        {
          question: "Creem reste-t-il moins cher que Paddle après retrait ?",
          answer:
            "Oui au-delà d'environ 700 $/mois (~4,86 % + 0,40 $ effectif contre 5 % + 0,50 $ chez Paddle).",
        },
        {
          question: "Creem facture-t-il un supplément pour cartes étrangères ou abonnements ?",
          answer:
            "Non, 3,9 % + 0,40 $ s'applique uniformément aux cartes internationales et abonnements.",
        },
      ],
    },
    dodo: {
      category: "Merchant of Record",
      headlineRate: "4,0 % + 0,40 $ (+ intl / abo / PayPal)",
      seoTitle: "Calculateur Dodo Payments : Tarif MoR 4 % + 0,40 $ et Suppléments",
      seoDescription:
        "Calculez votre revenu net réel sur Dodo Payments après le tarif de base MoR 4 % + 0,40 $, +1,5 % international, +0,5 % abonnement et +3 % PayPal.",
      heroSummary:
        "Simulez la base MoR à la carte de Dodo Payments (4 % + 0,40 $) avec cartes internationales (+1,5 %), abonnements (+0,5 %) et PayPal/BNPL (+3 %).",
      feeHighlights: [
        "MoR sans forfait mensuel dès 4,0 % + 0,40 $ (cartes US) incluant la conformité TVA et taxes mondiales.",
        "Les majorations s'additionnent : +1,5 % international, +0,5 % abonnement/usage, +3,0 % PayPal ou BNPL.",
        "Virements standard ≥ 1 000 $ gratuits (5 $ en dessous ; 25 $ en SWIFT USD hors US).",
      ],
      formulaSummary: [
        "Achat unique carte US = Prix × 4,0 % + 0,40 $",
        "Abonnement carte internationale = Prix × (4,0 % + 1,5 % + 0,5 %) + 0,40 $ = 6,0 % + 0,40 $",
        "Paiement PayPal / BNPL = Base + 3,0 % de majoration",
      ],
      hiddenFeeWarnings: [
        "Sur un abonnement international, le cumul monte à 6,0 % + 0,40 $, soit plus que le forfait fixe de Paddle (5 % + 0,50 $).",
        "PayPal ajoute +3,0 %, et chaque remboursement coûte 1,00 $ (30 $ par litige).",
      ],
      bestFor:
        "Équipes SaaS mondiales et créateurs d'IA hors États-Unis vendant surtout par carte bancaire.",
      faqs: [
        {
          question: "Combien facture réellement Dodo Payments ?",
          answer:
            "Base 4 % + 0,40 $ en carte US unique, +1,5 % à l'international, +0,5 % en abonnement et +3,0 % sur PayPal/BNPL.",
        },
        {
          question: "Dodo Payments est-il moins cher que Lemon Squeezy ?",
          answer:
            "Par carte oui (1 % + 0,10 $ d'économie partout). En revanche sur PayPal, Lemon Squeezy (+1,5 %) bat Dodo (+3,0 %).",
        },
        {
          question: "Dodo Payments facture-t-il les virements ?",
          answer:
            "Gratuit à partir de 1 000 $, 5 $ en dessous et 25 $ pour un SWIFT USD hors US.",
        },
      ],
    },
    paddle: {
      category: "Merchant of Record",
      headlineRate: "5 % + 0,50 $ tout compris (MoR)",
      seoTitle: "Calculateur de Frais Paddle : Revenu Net MoR & Marge de Change",
      seoDescription:
        "Calculez votre revenu net exact Paddle avec son tarif tout compris 5 % + 0,50 $ MoR sans majoration internationale ni PayPal, plus estimation FX.",
      heroSummary:
        "Tarif MoR unique de 5 % + 0,50 $ sans supplément sur cartes internationales, PayPal ou abonnements — surveillez simplement le change hors USD.",
      feeHighlights: [
        "Paddle maintient 5 % + 0,50 $ tout compris pour cartes locales, internationales, PayPal et abonnements.",
        "L'absence de majorations cachées offre une grande visibilité aux SaaS B2B internationaux.",
        "Coût principal à surveiller : recevoir ses fonds hors USD entraîne 1,5 % à 3 % de marge de change.",
      ],
      formulaSummary: [
        "Règlement en USD (toute carte / PayPal / abo) = Prix × 5 % + 0,50 $",
        "Virement hors USD (estimé) = Prix × 5 % + 0,50 $ + ~2,0 % FX",
      ],
      hiddenFeeWarnings: [
        "Réglez la devise de paiement sur USD (ex. Wise Business ou Mercury) pour éviter 1,5 %–3 % de frais de conversion.",
        "Sous 10 $, la part fixe de 0,50 $ propulse le taux effectif au-delà de 10 %.",
      ],
      bestFor:
        "SaaS B2B internationaux et logiciels par abonnement avec forte proportion de clients européens et PayPal.",
      faqs: [
        {
          question: "Paddle majore-t-il les cartes internationales ou PayPal ?",
          answer:
            "Non. 5 % + 0,50 $ inclut déjà cartes étrangères, PayPal, Apple Pay et renouvellements.",
        },
        {
          question: "Comment éviter la marge de change sur Paddle ?",
          answer:
            "Choisissez USD comme devise de virement vers un compte en dollars (Wise Business ou Mercury).",
        },
        {
          question: "Paddle gère-t-il la TVA européenne et la Sales Tax US ?",
          answer:
            "Oui. En tant que Merchant of Record, Paddle calcule, collecte, déclare et reverse la TVA mondiale pour vous.",
        },
      ],
    },
    polar: {
      category: "Merchant of Record",
      headlineRate: "De 5 %+0,50 $ jusqu'à 3,4 %+0,30 $",
      seoTitle: "Calculateur Polar.sh : Paliers Dégressifs et Seuil de Rentabilité",
      seoDescription:
        "Calculez votre revenu net Polar.sh sur Starter (0 $), Pro (20 $), Growth (100 $) et Scale (400 $) et trouvez le seuil exact de changement de palier.",
      heroSummary:
        "Comparez les 4 paliers MoR de Polar.sh (Starter à Scale) et identifiez automatiquement à quel chiffre d'affaires passer au niveau supérieur.",
      feeHighlights: [
        "Quatre paliers publics : Starter (0 $/mois, 5 %+0,50 $), Pro (20 $/mois, 3,8 %+0,40 $), Growth (100 $/mois, 3,6 %+0,35 $), Scale (400 $/mois, 3,4 %+0,30 $).",
        "0 % de majoration supplémentaire sur les abonnements sur tous les plans.",
        "Les cartes non-US ajoutent +1,5 % et les frais de virement Stripe Connect sont répercutés.",
      ],
      formulaSummary: [
        "Starter (0 $/mois) = Prix × 5,0 % + 0,50 $",
        "Pro (20 $/mois) = 20 $/mois + Prix × 3,8 % + 0,40 $ (rentable dès ~1 379 $/mois)",
        "Growth (100 $/mois) = 100 $/mois + Prix × 3,6 % + 0,35 $ (rentable dès ~5 634 $/mois)",
        "Scale (400 $/mois) = 400 $/mois + Prix × 3,4 % + 0,30 $ (rentable dès ~19 048 $/mois)",
      ],
      hiddenFeeWarnings: [
        "Les cartes internationales ajoutent +1,5 % sur Polar.sh : cochez l'option internationale pour comparer avec Paddle ou Creem.",
        "Les virements répercutent Stripe Connect (2 $/mois actif + 0,25 % + 0,25 $).",
      ],
      bestFor:
        "Outils développeurs, SaaS IA et projets open-source dépassant 1 500 $/mois surtout payés par cartes US.",
      faqs: [
        {
          question: "Quand Polar.sh Pro (20 $/mois) devient-il moins cher que Starter (0 $) ?",
          answer:
            "En passant de 5 %+0,50 $ à 3,8 %+0,40 $, Pro est rentable autour de 1 379 $–1 650 $/mois selon le panier moyen.",
        },
        {
          question: "Polar.sh ajoute-t-il un supplément sur les abonnements ?",
          answer: "Non, le supplément de 0,5 % sur les abonnements a été supprimé.",
        },
        {
          question: "Polar.sh est-il plus avantageux que Paddle ?",
          answer:
            "Au-dessus de ~1 500 $/mois sur des ventes majoritairement US, oui. Avec une majorité de cartes non-US, Paddle reste souvent compétitif.",
        },
      ],
    },
    "lemon-squeezy": {
      category: "Merchant of Record",
      headlineRate: "5 % + 0,50 $ (+ jusqu'à 3,5 % d'ajouts)",
      seoTitle: "Calculateur Lemon Squeezy : Fermeture Mars 2027 & Coût de Migration",
      seoDescription:
        "Évaluez vos frais Lemon Squeezy actuels (5 % + 0,50 $ jusqu'à 8,5 % + 0,50 $) avant la fermeture du 31 mars 2027 face à Paddle, Dodo, Polar, Creem, Payhip et Gumroad.",
      heroSummary:
        "Lemon Squeezy ferme le 31/03/2027 : gardez votre taux actuel (5 %–8,5 % + 0,50 $) comme repère pour chiffrer votre migration vers une alternative active.",
      feeHighlights: [
        "La base MoR de 5 % + 0,50 $ est conservée ici uniquement comme repère de sortie avant la fermeture définitive du 31/03/2027.",
        "Majorations cumulatives : +1,5 % cartes hors US, +1,5 % PayPal et +0,5 % abonnements (jusqu'à 8,5 % + 0,50 $).",
        "Les nouvelles inscriptions ont fermé le 16/11/2026 et l'outil vers Stripe Managed Payments est sorti le 02/12/2026 (selon éligibilité) ; comparez aussi Paddle, Dodo Payments, Polar.sh, Creem, Payhip et Gumroad.",
      ],
      formulaSummary: [
        "Achat unique carte US = Prix × 5 % + 0,50 $",
        "Abonnement carte internationale = Prix × (5 % + 1,5 % + 0,5 %) + 0,50 $ = 7,0 % + 0,50 $",
        "Abonnement PayPal international = Prix × (5 % + 1,5 % + 1,5 % + 0,5 %) + 0,50 $ = 8,5 % + 0,50 $",
      ],
      hiddenFeeWarnings: [
        "Échéance officielle : le 31/03/2027, Lemon Squeezy arrête toutes les transactions et renouvellements d'abonnements sans report (démarrage conseillé au plus tard mi-janvier 2027, ~8 semaines).",
        "Pour un SaaS mondial par abonnement, votre taux actuel est de 7,0 %–8,5 % + 0,50 $ ; migrer vers Paddle ou Creem récupère souvent 2 % à 3,5 % du brut.",
      ],
      bestFor:
        "Boutiques Lemon Squeezy existantes chiffrant leur coût de sortie avant la fermeture du 31/03/2027 (fermé aux nouvelles inscriptions depuis le 16/11/2026).",
      faqs: [
        {
          question: "Quand Lemon Squeezy arrête-t-il les paiements et renouvellements d'abonnements ?",
          answer:
            "Selon docs.lemonsqueezy.com/migration, Lemon Squeezy a fermé les nouveaux utilisateurs et boutiques le 16/11/2026, lancé l'outil de migration Stripe Managed Payments le 02/12/2026, recommande de démarrer au plus tard mi-janvier 2027 (~8 semaines) et cessera tout paiement et renouvellement le 31/03/2027 sans aucun report.",
        },
        {
          question: "Quel est l'écart de frais en migrant depuis Lemon Squeezy avant le 31/03/2027 ?",
          answer:
            "Par rapport au 5 % + 0,50 $ de base (7,0 %–8,5 % + 0,50 $ avec majorations) : Paddle (5 % + 0,50 $ fixe USD) économise 2 %–3,5 % sur les abonnements mondiaux ; Dodo Payments (4 % + 0,40 $ base) économise 1 % + 0,10 $ par carte ; Creem (3,9 % + 0,40 $ + retrait) baisse encore le checkout ; Payhip (Free 5 % + carte / Plus 29 $ + 2 % + carte) coûte moins cher en vente directe hors MoR global ; Gumroad direct (10 % + 0,50 $ + carte) coûte ~5,9 %–7,9 % de plus.",
        },
        {
          question: "Pourquoi Lemon Squeezy prélevait-il plus de 5 % + 0,50 $ ?",
          answer:
            "Parce que +1,5 % (non-US), +1,5 % (PayPal) et +0,5 % (renouvellements) s'ajoutent, pouvant atteindre 8,5 % + 0,50 $.",
        },
        {
          question: "Migrer via Stripe Managed Payments ou passer chez Paddle ?",
          answer:
            "Si votre région et votre activité sont éligibles à Stripe Managed Payments (app.lemonsqueezy.com/migration), l'outil officiel facilite la reprise des abonnements. Sinon — ou pour profiter du forfait MoR 5 % + 0,50 $ sans supplément international ni PayPal — Paddle est une excellente alternative directe.",
        },
        {
          question: "Peut-on encore ouvrir une nouvelle boutique Lemon Squeezy ?",
          answer:
            "Non. Les inscriptions sont fermées depuis le 16/11/2026 et la plateforme ferme le 31/03/2027. Choisissez une plateforme active : Paddle, Dodo Payments, Polar.sh, Creem, Payhip, Gumroad ou Stripe.",
        },
      ],
    },
    gumroad: {
      category: "Merchant of Record",
      headlineRate: "10 % + 0,50 $ (+ carte) / 30 % Discover",
      seoTitle: "Calculateur Gumroad : Direct vs Discover & Prix Inversé",
      seoDescription:
        "Calculez votre paiement net Gumroad après 10 % + 0,50 $ direct plus carte/PayPal, le palier à 5 % au-delà de 20 k$ ou les 30 % de Discover.",
      heroSummary:
        "Simulez les ventes directes Gumroad (12,9 % + 0,80 $ réel aux US), les commandes Discover à 30 % et le passage automatique à 5 % au-dessus de 20 000 $/mois.",
      feeHighlights: [
        "Ventes directes : 10 % + 0,50 $ de plateforme plus traitement carte (2,9 % + 0,30 $) ou PayPal (3,49 % + 0,49 $).",
        "Au-delà de 20 000 $/mois de ventes directes sur un mois civil, la part Gumroad tombe à 5 % + 0,50 $.",
        "Les ventes via la place de marché Discover coûtent 30 % tout compris.",
      ],
      formulaSummary: [
        "Vente directe carte US = Prix × 10 % + 0,50 $ + Prix × 2,9 % + 0,30 $ = 12,9 % + 0,80 $",
        "Vente directe PayPal = Prix × 10 % + 0,50 $ + Prix × 3,49 % + 0,49 $ = 13,49 % + 0,99 $",
        "Gumroad Discover = Prix × 30 % (tout compris)",
      ],
      hiddenFeeWarnings: [
        "Le traitement bancaire n'est PAS inclus dans les 10 % annoncés : vous commencez réellement à 12,9 % + 0,80 $.",
        "Sur un ebook à 9 $, les 0,80 $ fixes mangent déjà 8,9 %, portant le taux total au-delà de 21,7 %.",
      ],
      bestFor:
        "Créateurs lançant un premier produit numérique sans frais fixes mensuels ou testant le trafic Discover.",
      faqs: [
        {
          question: "Combien prend réellement Gumroad sur une vente ?",
          answer:
            "En vente directe US sous 20 000 $/mois : 10 % + 0,50 $ plus 2,9 % + 0,30 $, soit 12,9 % + 0,80 $. Sur 29 $, vous gardez 24,46 $.",
        },
        {
          question: "Gumroad prélève-t-il toujours 30 % via Discover ?",
          answer:
            "Oui, toute vente attribuée à Discover subit 30 % tout inclus. Vous pouvez désactiver Discover si vous amenez 100 % du trafic.",
        },
        {
          question: "Quand Gumroad passe-t-il de 10 % à 5 % ?",
          answer:
            "Sur la tranche de ventes directes dépassant 20 000 $ au cours d'un mois civil (frais carte/PayPal en sus).",
        },
        {
          question: "Gumroad gère-t-il la TVA UE et les taxes US ?",
          answer:
            "Oui, Gumroad agit comme Merchant of Record et reverse automatiquement TVA, GST et taxes d'État.",
        },
      ],
    },
    "stan-store": {
      category: "Boutique Créateur",
      headlineRate: "0 % commission (29–299 $/mois + carte)",
      seoTitle: "Calculateur Stan Store : 0 % Commission + Stripe & Rentabilité",
      seoDescription:
        "Calculez votre net Stan Store sur Creator (29 $/mois), Pro (99 $/mois) et Max (299 $/mois) avec 0 % de commission plus Stripe/PayPal.",
      heroSummary:
        "Zéro commission plateforme sur chaque offre — juste l'abonnement (29–299 $/mois) plus Stripe ou PayPal. Découvrez exactement quand il bat Gumroad.",
      feeHighlights: [
        "0 % de frais de transaction sur tous les forfaits : Creator (29 $/mois), Pro (99 $/mois), Max (299 $/mois).",
        "Les frais prestataires restent dus : Stripe (2,9 % + 0,30 $ US, +1,5 % intl) ou PayPal (3,49 % + 0,49 $).",
        "Face à Gumroad Direct (10 % + 0,50 $), Creator (29 $/mois) devient rentable dès ~250–290 $/mois.",
      ],
      formulaSummary: [
        "Creator (29 $/mois) = 29 $/mois + 0 % Stan + Stripe (2,9 % + 0,30 $)",
        "Creator Pro (99 $/mois) = 99 $/mois + 0 % Stan + Stripe (2,9 % + 0,30 $)",
        "Virement bancaire Stripe = 0,25 % + 0,25 $ (min. 1,00 $)",
      ],
      hiddenFeeWarnings: [
        "Sous ~290 $/mois de ventes, l'abonnement de 29 $ coûte plus cher qu'une offre gratuite comme Payhip Free ou Gumroad.",
        "Stan Store n'est pas MoR : la gestion de la TVA reste à la charge du créateur.",
      ],
      bestFor:
        "Créateurs TikTok, Instagram et YouTube vendant guides, coachings et formations au-delà de 500 $/mois.",
      faqs: [
        {
          question: "Stan Store prend-il vraiment 0 % de commission ?",
          answer:
            "Oui, 0 % côté Stan sur tous les plans. Seuls Stripe (2,9 % + 0,30 $) ou PayPal (3,49 % + 0,49 $) s'appliquent.",
        },
        {
          question: "Quand Stan Store (29 $/mois) devient-il plus économique que Gumroad ?",
          answer:
            "En économisant les 10 % + 0,50 $ de Gumroad, Stan Creator est amorti dès ~250–290 $/mois de ventes.",
        },
        {
          question: "Différence entre Stan Creator (29 $) et Creator Pro (99 $) ?",
          answer:
            "Les deux prélèvent 0 %. Pro ajoute l'e-mail marketing, les upsells, order bumps, paiements échelonnés, Klarna/Afterpay et l'affiliation.",
        },
      ],
    },
    payhip: {
      category: "Boutique Créateur",
      headlineRate: "5 % Free / 2 % Plus / 0 % Pro (+ carte)",
      seoTitle: "Calculateur Payhip : Seuil de Rentabilité Free vs Plus vs Pro",
      seoDescription:
        "Calculez votre revenu net Payhip avec Free (5 %), Plus (29 $/mois + 2 %) et Pro (99 $/mois + 0 %) plus Stripe/PayPal et optimisez votre forfait.",
      heroSummary:
        "Simulez vos gains nets sur Payhip après frais plateforme + Stripe/PayPal et identifiez automatiquement le meilleur palier entre Free, Plus et Pro.",
      feeHighlights: [
        "Les 3 offres débloquent les mêmes fonctionnalités — vous changez de palier uniquement pour baisser la commission.",
        "Seuils exacts : Plus (29 $/mois, 2 %) bat Free (5 %) dès 967 $/mois ; Pro (99 $/mois, 0 %) bat Plus dès 3 500 $/mois.",
        "Les frais Stripe (2,9 % + 0,30 $) ou PayPal (3,49 % + 0,49 $) s'ajoutent sur tous les plans.",
      ],
      formulaSummary: [
        "Free Forever = Prix × 5 % + Stripe (2,9 % + 0,30 $) = 7,9 % + 0,30 $",
        "Plus (29 $/mois) = 29 $/mois + Prix × 2 % + Stripe (2,9 % + 0,30 $)",
        "Pro (99 $/mois) = 99 $/mois + 0 % Payhip + Stripe (2,9 % + 0,30 $)",
      ],
      hiddenFeeWarnings: [
        "Ne restez jamais en offre Free au-delà de 1 000 $/mois : passer à Plus (29 $/mois) augmente immédiatement votre marge.",
        "Même sur Payhip Pro (0 %), le traitement Stripe/PayPal (~2,9 % + 0,30 $) reste facturé.",
      ],
      bestFor:
        "Vendeurs d'ebooks, formations et templates quittant Gumroad pour descendre de 12,9 % à 3 %–7,9 %.",
      faqs: [
        {
          question: "Quand passer de Payhip Free à Plus ou Pro ?",
          answer:
            "Passez à Plus (29 $/mois) au-delà de 967 $/mois (3 % d'économie) et à Pro (99 $/mois) au-delà de 3 500 $/mois.",
        },
        {
          question: "Combien économise-t-on sur Payhip par rapport à Gumroad ?",
          answer:
            "Même sur Payhip Free (7,9 % + 0,30 $), vous économisez 5 % + 0,50 $ par vente face à Gumroad Direct (12,9 % + 0,80 $).",
        },
        {
          question: "Payhip gère-t-il la TVA européenne et britannique ?",
          answer:
            "Oui, Payhip automatise la TVA numérique UE/UK tout en encaissant directement sur votre Stripe ou PayPal.",
        },
      ],
    },
    whop: {
      category: "Boutique Créateur",
      headlineRate: "2,7 % + 0,30 $ (+ options)",
      seoTitle: "Calculateur Whop : Base 2,7 % + 0,30 $ et Options Cachées",
      seoDescription:
        "Calculez votre revenu net réel Whop incluant 2,7 % + 0,30 $, Radar/3DS, cartes étrangères, Billing (+0,5 %), Tax (+2 %) et apps (+3 %).",
      heroSummary:
        "Whop démarre à 2,7 % + 0,30 $, mais Radar/3DS, facturation récurrente, remise fiscale et apps communautaires font vite monter la note. Testez chaque option.",
      feeHighlights: [
        "Traitement carte US de base dès 2,7 % + 0,30 $ avec 0 $/mois fixe.",
        "Ajouts courants : 0,07 $ Radar + 0,03 $ 3DS, +1,5 % carte internationale, +1 % change, +0,5 % Billing et +2 % gestion fiscale.",
        "Les intégrations communautaires optionnelles ou héritées (Discord, Telegram, TradingView) peuvent encore ajouter 3 % si activées.",
      ],
      formulaSummary: [
        "Carte directe de base = Prix × 2,7 % + 0,30 $ (+ 0,10 $ Radar/3DS)",
        "Avec Billing + Taxe = Prix × (2,7 % + 0,5 % + 2,0 %) + 0,40 $ = 5,2 % + 0,40 $",
        "Avec App + International = +3,0 % (app) + 1,5 % (intl)",
      ],
      hiddenFeeWarnings: [
        "Vérifiez si vous activez Billing (+0,5 %), Tax (+2 %) ou apps (+3 %) avant de comparer Whop à Stripe ou Paddle.",
        "Chaque litige / chargeback coûte 15 $.",
      ],
      bestFor:
        "Communautés payantes Discord/Telegram, cohortes de coaching et vendeurs d'infoproduits.",
      faqs: [
        {
          question: "Quel est le coût réel de Whop ?",
          answer:
            "Une vente carte US simple coûte 2,7 % + 0,30 $ (+ ~0,10 $ Radar/3DS). Avec Billing (0,5 %), Tax (2 %) et international (1,5 %), on atteint 6,7 % + 0,40 $.",
        },
        {
          question: "Whop est-il Merchant of Record ?",
          answer:
            "Whop propose une option Tax & Remittance à +2 % pour gérer les taxes US/UE/UK, ou vous laisse gérer seul à moindre coût.",
        },
      ],
    },
    buymeacoffee: {
      category: "Newsletters & Adhésions",
      headlineRate: "5 % + Stripe (8,4 % + 0,30 $ réel US)",
      seoTitle: "Calculateur Buy Me a Coffee : 8,4 % + 0,30 $ & Option Soutien",
      seoDescription:
        "Calculez votre net Buy Me a Coffee après 5 % plateforme, Stripe 2,9 % + 0,30 $, 0,5 % virement, +1 % international et option frais payés par le fan.",
      heroSummary:
        "Modélisez les 8,4 % + 0,30 $ réels de Buy Me a Coffee (5 % + Stripe + 0,5 % virement), le supplément international (+1 %) et le report des frais carte.",
      feeHighlights: [
        "0 $/mois fixe et 5 % de commission plateforme sur dons, abonnements et boutique.",
        "Stripe ajoute 2,9 % + 0,30 $ et 0,5 % de virement (+1,0 % hors US, +0,5 % abonnement), soit 8,4 % + 0,30 $ aux US.",
        "PayPal n'est PAS pris en charge — tous les paiements passent exclusivement par Stripe.",
      ],
      formulaSummary: [
        "Don / vente unique US = 5 % (BMAC) + 2,9 % + 0,30 $ (Stripe) + 0,5 % (Virement) = 8,4 % + 0,30 $",
        "Adhésion internationale = 8,4 % + 1,0 % (Intl) + 0,5 % (Abo) + 0,30 $ = 9,9 % + 0,30 $",
        "Frais couverts par le fan ACTIVÉ = 5,0 % net pour le créateur",
      ],
      hiddenFeeWarnings: [
        "Entre 0,5 % de virement et +1 % international, un don de 5 $ perd plus de 15 % si le donateur ne paie pas les frais carte.",
        "Désactiver « Cover credit card fee » transfère les frais Stripe à l'acheteur pour conserver 95 %.",
      ],
      bestFor:
        "Créateurs, blogueurs et mainteneurs open-source voulant une page de dons minimaliste via Stripe.",
      faqs: [
        {
          question: "Combien prélève vraiment Buy Me a Coffee ?",
          answer:
            "Par défaut aux US : 8,4 % + 0,30 $. Sur un don de 5 $, vous gardez ~4,28 $ ; sur 25 $, ~22,60 $.",
        },
        {
          question: "Buy Me a Coffee accepte-t-il PayPal ?",
          answer:
            "Non, les paiements PayPal ont été arrêtés au profit exclusif de Stripe. Préférez Ko-fi ou Patreon si vous voulez PayPal.",
        },
        {
          question: "Les fans peuvent-ils payer les frais de carte ?",
          answer:
            "Oui, dans vos réglages vous pouvez faire payer les frais Stripe au donateur et ne supporter que les 5 % de plateforme.",
        },
      ],
    },
    kofi: {
      category: "Newsletters & Adhésions",
      headlineRate: "0 %–5 % (+ carte) / 12 $ Gold",
      seoTitle: "Calculateur Ko-fi : Piège des 5 % Standard et Seuil Gold (240 $)",
      seoDescription:
        "Calculez votre net Ko-fi entre mode Standard (5 %), mode gratuit (0 % dons / 5 % boutique) et Ko-fi Gold (12 $/mois, 0 %) plus Stripe/PayPal.",
      heroSummary:
        "Évitez le piège du mode Standard 5 % activé par défaut et repérez le seuil exact de 240 $/mois où Ko-fi Gold (12 $/mois) devient rentable.",
      feeHighlights: [
        "Les nouveaux comptes activent par défaut le mode Standard/Contributor (5 % partout) tant que vous ne le désactivez pas.",
        "Standard désactivé : 0 % Ko-fi sur les dons ponctuels, 5 % sur boutique, commissions et abonnements.",
        "Ko-fi Gold (12 $/mois) supprime les 5 % sur toute la plateforme — rentable dès 240 $/mois.",
      ],
      formulaSummary: [
        "Don ponctuel (Mode Free) = 0 % Ko-fi + Stripe (2,9 % + 0,30 $)",
        "Mode Standard ou Boutique/Abo = 5 % Ko-fi + Stripe (2,9 % + 0,30 $) = 7,9 % + 0,30 $",
        "Ko-fi Gold = 12 $/mois + 0 % Ko-fi + Stripe (2,9 % + 0,30 $)",
      ],
      hiddenFeeWarnings: [
        "Passer à Ko-fi Gold ne supprime pas rétroactivement les 5 % sur d'anciens abonnements Stripe.",
        "Si vous ne recevez que des dons ponctuels, coupez simplement le mode Standard au lieu de payer 12 $/mois.",
      ],
      bestFor:
        "Artistes, développeurs indépendants, auteurs et streamers encaissant par Stripe et PayPal.",
      faqs: [
        {
          question: "Quand Ko-fi Gold (12 $/mois) vaut-il le coup ?",
          answer:
            "Dès que vos ventes soumises aux 5 % (boutique, commandes, abonnements) dépassent 240 $/mois (240 $ × 5 % = 12 $).",
        },
        {
          question: "Pourquoi Ko-fi prend-il 5 % sur mes dons ponctuels ?",
          answer:
            "Le mode Standard/Contributor est actif par défaut sur les nouveaux comptes : désactivez-le dans les paramètres de paiement pour retrouver le 0 %.",
        },
      ],
    },
    patreon: {
      category: "Newsletters & Adhésions",
      headlineRate: "10 % Standard (+ 2,9 % + 0,30 $)",
      seoTitle: "Calculateur Patreon : Standard 10 %, Anciens Plans & Frais iOS",
      seoDescription:
        "Calculez vos revenus Patreon avec l'offre Standard 10 %, les anciens plans Legacy (5 %/8 %/11 %), micropaiements (≤3 $) et commission Apple iOS.",
      heroSummary:
        "Estimez vos versements nets sous l'offre Standard 10 % de Patreon (ou plans Legacy 5 %/8 %/11 % avec micropaiement ≤3 $) et achats iOS.",
      feeHighlights: [
        "Les créateurs lancés après le 4 août 2025 relèvent de l'offre unique Standard à 10 %.",
        "Les comptes historiques publiés en continu conservent leurs anciens taux (Founders 5 %, Pro 8 %, Pro + Merch 11 %).",
        "Plans Legacy uniquement : les soutiens ≤ 3 $ utilisent le tarif micropaiement (5 % + 0,10 $) ; le forfait Standard 10 % reste à 2,9 % + 0,30 $ même ≤ 3 $.",
      ],
      formulaSummary: [
        "Plan Standard (>3 $, carte US) = Prix × 10 % + Prix × 2,9 % + 0,30 $ = 12,9 % + 0,30 $",
        "Standard (≤3 $) = 12,9 % + 0,30 $ · Micropaiement Legacy (≤3 $) = % Legacy + 5 % + 0,10 $",
      ],
      hiddenFeeWarnings: [
        "Les abonnements intégrés iOS perdent 30 % pour Apple sauf ajustement de prix iOS ou redirection vers le web.",
        "Les frais de retrait (PayPal, Payoneer, virement) s'ajoutent selon le pays.",
      ],
      bestFor:
        "Podcasteurs, vidéastes, illustrateurs et communautés de fans à plusieurs niveaux.",
      faqs: [
        {
          question: "Quelle est la commission Patreon pour un nouveau créateur ?",
          answer:
            "En forfait Standard 10 %, les frais web standard s'appliquent (2,9 % + 0,30 $) quel que soit le montant ; le tarif 5 % + 0,10 $ ≤3 $ est réservé aux plans Legacy.",
        },
        {
          question: "Les anciens comptes paient-ils toujours 5 % ou 8 % ?",
          answer:
            "Oui, s'ils sont restés publiés en continu avant le 4 août 2025 (Founders 5 %, Pro 8 %, Pro + Merch 11 %).",
        },
        {
          question: "Patreon est-il moins cher que Substack ?",
          answer:
            "Sur carte web, Patreon Standard (12,9 % + 0,30 $) coûte 0,7 % de moins que Substack (13,6 % + 0,30 $).",
        },
      ],
    },
    substack: {
      category: "Newsletters & Adhésions",
      headlineRate: "13,6 % + 0,30 $ (web) / jusqu'à 40 % iOS",
      seoTitle: "Calculateur Substack : Frais Web 13,6 % + 0,30 $ et App iOS",
      seoDescription:
        "Calculez vos revenus nets Substack après 10 % Substack, Stripe 2,9 % + 0,30 $, Stripe Billing 0,7 % et la commission iOS Apple (15 %–30 %).",
      heroSummary:
        "Découvrez la retenue réelle web de Substack (13,6 % + 0,30 $ avec Stripe Billing) et comparez mensuel, annuel et achats in-app iOS.",
      feeHighlights: [
        "Sur le web : 10 % (Substack) + 2,9 % + 0,30 $ (Stripe) + 0,7 % (Stripe Billing) = 13,6 % + 0,30 $ en carte US.",
        "Les achats dans l'app iOS ajoutent 15 % ou 30 % d'Apple sauf souscription sur le navigateur web.",
        "Convertir un lecteur de 5 $/mois à 50 $/an divise par 12 le coût fixe de 0,30 $ par prélèvement.",
      ],
      formulaSummary: [
        "Abonnement Web US = Prix × (10 % + 2,9 % + 0,7 %) + 0,30 $ = 13,6 % + 0,30 $",
        "Web international = 15,1 % + 0,30 $",
        "Achat intégré Apple iOS = Part Apple (15 % ou 30 %) + 10 % Substack",
      ],
      hiddenFeeWarnings: [
        "Beaucoup oublient les 0,7 % de Stripe Billing : le coût réel web est 13,6 % + 0,30 $, non 12,9 % + 0,30 $.",
        "Sur un plan à 5 $/mois, 0,30 $ fixe prend à lui seul 6 % (19,6 % total). Mettez l'abonnement annuel en avant.",
      ],
      bestFor:
        "Auteurs de newsletters exploitant Substack Notes et les recommandations pour atteindre 1 000 abonnés payants.",
      faqs: [
        {
          question: "Quel est le pourcentage exact prélevé par Substack ?",
          answer:
            "Sur carte web US : 13,6 % + 0,30 $ (10 % Substack + 2,9 % + 0,30 $ Stripe + 0,7 % Stripe Billing).",
        },
        {
          question: "Combien me reste-t-il sur un abonnement Substack à 5 $/mois ?",
          answer:
            "Sur 5 $ web US, 0,98 $ (19,6 %) sont déduits et vous gardez 4,02 $. À 50 $/an, les frais tombent à 7,10 $ (14,2 %), soit +4,66 $/an conservés.",
        },
        {
          question: "Substack facture-t-il les newsletters gratuites ?",
          answer: "Non, l'envoi gratuit est 100 % gratuit sans limite d'abonnés.",
        },
      ],
    },
    stripe: {
      category: "Processeur de Paiement",
      headlineRate: "2,9 % + 0,30 $ (+ Billing / Tax / Intl)",
      seoTitle: "Calculateur de Frais Stripe : National, Intl, Billing & Prix Inversé",
      seoDescription:
        "Calculez paiements nets et prix inversés Stripe incluant 2,9 % + 0,30 $, +1,5 % international, +1,0 % change, +0,7 % Billing et +0,5 % Tax.",
      heroSummary:
        "La référence de paiement direct dès 2,9 % + 0,30 $, avec options cartes internationales, change FX, Stripe Billing, Stripe Tax et ACH US.",
      feeHighlights: [
        "Traitement standard carte US en ligne à 2,9 % + 0,30 $ sans abonnement mensuel.",
        "Options cumulatives : +1,5 % cartes internationales, +1,0 % conversion devise, +0,7 % Stripe Billing et +0,5 % Stripe Tax Basic.",
        "Stripe direct n'est PAS Merchant of Record : immatriculation et déclarations de TVA restent à votre charge.",
      ],
      formulaSummary: [
        "Carte US locale = Prix × 2,9 % + 0,30 $",
        "SaaS international (Billing + Tax) = Prix × (2,9 % + 1,5 % + 0,7 % + 0,5 %) + 0,30 $ = 5,6 % + 0,30 $",
      ],
      hiddenFeeWarnings: [
        "En cumulant international (+1,5 %), change (+1,0 %), Billing (+0,7 %) et Tax (+0,5 %), Stripe monte à 6,6 % + 0,30 $ — plus cher que Paddle ou Creem sans remise MoR.",
        "Les litiges entraînent 15 $ de frais de contestation.",
      ],
      bestFor:
        "Équipes SaaS structurées disposant déjà d'une entité juridique et d'un suivi fiscal interne.",
      faqs: [
        {
          question: "Quel est le vrai coût de Stripe pour un SaaS international ?",
          answer:
            "En combinant 2,9 % + 0,30 $, +1,5 % international et +0,7 % Billing, on atteint 5,1 % + 0,30 $ (+1,0 % si conversion de devise).",
        },
        {
          question: "Combien facturer sur Stripe pour recevoir 100 $ net ?",
          answer:
            "Sur carte locale US (2,9 % + 0,30 $), facturez 103,30 $ pour toucher exactement 100,00 $ net.",
        },
        {
          question: "Stripe gère-t-il la TVA européenne comme Paddle ?",
          answer:
            "Non en standard. Stripe Tax (+0,5 %) calcule la taxe, mais vous restez responsable des déclarations.",
        },
      ],
    },
    paypal: {
      category: "Processeur de Paiement",
      headlineRate: "3,49 % + 0,49 $ (Checkout) / 2,89 %+0,29 $",
      seoTitle: "Calculateur de Frais PayPal : Commercial, Carte, Intl & Prix Inversé",
      seoDescription:
        "Calculez les frais commerciaux PayPal Checkout (3,49 % + 0,49 $), Carte standard (2,99 % + 0,49 $), Advanced (2,89 % + 0,29 $), +1,5 % transfrontalier et FX.",
      heroSummary:
        "Calculez les frais marchands PayPal entre Checkout (3,49 % + 0,49 $), Carte standard (2,99 % + 0,49 $) et Advanced (2,89 % + 0,29 $), plus +1,5 % transfrontalier.",
      feeHighlights: [
        "PayPal Checkout US est à 3,49 % + 0,49 $ ; carte standard à 2,99 % + 0,49 $.",
        "Les comptes éligibles à PayPal Advanced Card Checkout descendent à 2,89 % + 0,29 $ aux US.",
        "Les paiements commerciaux transfrontaliers ajoutent +1,50 %, et les conversions appliquent 3 %–4 % de marge FX.",
      ],
      formulaSummary: [
        "PayPal Checkout (US) = Prix × 3,49 % + 0,49 $",
        "PayPal Checkout international = Prix × (3,49 % + 1,50 %) + 0,49 $ = 4,99 % + 0,49 $",
        "Advanced Card Checkout (US) = Prix × 2,89 % + 0,29 $",
      ],
      hiddenFeeWarnings: [
        "La marge de change PayPal (3 %–4 %) est l'un des frais cachés les plus lourds des paiements internationaux.",
        "Les frais initiaux ne sont pas remboursés en cas de remboursement client, et un litige coûte 15 $.",
      ],
      bestFor:
        "Freelances, agences et boutiques internationales dont la clientèle préfère payer via solde PayPal.",
      faqs: [
        {
          question: "Combien prend PayPal sur un paiement commercial de 100 $ ?",
          answer:
            "En Checkout US domestique (3,49 % + 0,49 $), PayPal prend 3,98 $ et vous gardez 96,02 $ (5,48 $ à l'international).",
        },
        {
          question: "Comment obtenir le tarif réduit de 2,89 % + 0,29 $ chez PayPal ?",
          answer:
            "Activez PayPal Advanced Credit and Debit Card Payments dans votre compte Business — inférieur aux 2,9 % + 0,30 $ de Stripe.",
        },
        {
          question: "Combien facturer sur PayPal pour recevoir 100 $ net ?",
          answer:
            "En PayPal Checkout US (3,49 % + 0,49 $), demandez 104,13 $ pour conserver 100,00 $ net.",
        },
      ],
    },
  },
  comparisons: {
    "creem-vs-paddle": {
      title: "Comparatif Creem vs Paddle",
      seoTitle: "Creem vs Paddle : Calculateur MoR (3,9 % vs 5 %) & Gain Net",
      seoDescription:
        "Comparez Creem (3,9 % + 0,40 $ + retrait) et Paddle (5 % + 0,50 $ tout compris) pour voir quel Merchant of Record maximise votre bénéfice annuel.",
      heroSummary:
        "Tous deux offrent un tarif MoR tout compris sans supplément international ni abonnement : comparez 3,9 % + 0,40 $ (+ retrait) vs 5 % + 0,50 $.",
      verdictSummary:
        "Au paiement, Creem (3,9 % + 0,40 $) bat Paddle (5 % + 0,50 $) de 1,1 % + 0,10 $. Même avec 1 % (min. 7 $) de retrait bancaire, Creem garde un léger avantage dès ~700 $/mois, tandis que Paddle reste référence en facturation B2B et PayPal.",
      keyDifferences: [
        { topic: "Tarif de Base MoR", left: "3,9 % + 0,40 $ tout compris", right: "5,0 % + 0,50 $ tout compris" },
        { topic: "Supplément Intl / Abo", left: "0 $ extra (inclus)", right: "0 $ extra (inclus)" },
        { topic: "Frais Virement Bancaire", left: "1 % (min. 7 $)", right: "USD gratuit (FX 1,5–3 % hors USD)" },
        { topic: "Retraits Crypto / USDC", left: "Oui (2 % Polygon USDC)", right: "Non" },
        { topic: "TVA / Taxes (MoR)", left: "Inclus", right: "Inclus" },
      ],
      whenToPickLeft: [
        "SaaS indie ou app IA cherchant le tarif MoR fixe le plus bas (3,9 % + 0,40 $).",
        "Besoin de retraits USDC ou de fonctions natives d'affiliation.",
      ],
      whenToPickRight: [
        "SaaS B2B exigeant PayPal, facturation entreprise et conformité établie.",
        "Versement vers un compte USD (Wise/Mercury) sans frais de virement.",
      ],
      faqs: [
        {
          question: "Creem est-il vraiment moins cher que Paddle après les 1 % de retrait ?",
          answer:
            "Oui au-dessus de ~700 $/mois (~4,86 % + 0,40 $ contre 5,0 % + 0,50 $ chez Paddle).",
        },
        {
          question: "Les deux sont-ils de vrais Merchants of Record ?",
          answer: "Oui, tous deux gèrent TVA UE/UK, GST et Sales Tax US.",
        },
      ],
    },
    "dodo-payments-vs-lemon-squeezy": {
      title: "Comparatif Dodo Payments vs Lemon Squeezy",
      seoTitle: "Dodo Payments vs Lemon Squeezy : Économies de Migration avant Mars 2027",
      seoDescription:
        "Comparez Dodo Payments (4 % + 0,40 $) face à Lemon Squeezy (fermeture 31 mars 2027, 5 % + 0,50 $ base) sur cartes, international, abonnements et PayPal.",
      heroSummary:
        "Lemon Squeezy ferme le 31/03/2027 : comparez votre base actuelle (5 % + 0,50 $) au passage vers Dodo Payments (4 % + 0,40 $).",
      verdictSummary:
        "Lemon Squeezy ayant fermé les inscriptions le 16/11/2026 et cessant tout paiement et renouvellement le 31/03/2027 sans report, ce comparatif aide les boutiques existantes à chiffrer un départ vers Dodo Payments : par carte, Dodo économise 1 % + 0,10 $ par vente ; seul PayPal est plus élevé chez Dodo (+3,0 % vs +1,5 % auparavant).",
      keyDifferences: [
        { topic: "Statut (2027)", left: "MoR actif (ouvert à la migration)", right: "Fermé aux nouveaux · Arrêt 2027-03-31" },
        { topic: "Base MoR (Carte US)", left: "4,0 % + 0,40 $", right: "5,0 % + 0,50 $ (repère de sortie)" },
        { topic: "Carte Internationale", left: "+1,5 % (5,5 % + 0,40 $)", right: "+1,5 % (6,5 % + 0,50 $)" },
        { topic: "Abonnement", left: "+0,5 %", right: "+0,5 %" },
        { topic: "PayPal", left: "+3,0 %", right: "+1,5 %" },
        { topic: "Frais de Retrait", left: "Gratuit ≥ 1 000 $ (5 $ en dessous)", right: "Variable (~1,5 % FX)" },
      ],
      whenToPickLeft: [
        "Vous migrez une boutique Lemon Squeezy avant le 31/03/2027 et voulez économiser 1 % + 0,10 $ par vente par carte.",
        "Vous cherchez un MoR actif avec onboarding rapide et méthodes locales.",
      ],
      whenToPickRight: [
        "Fermé aux nouvelles boutiques depuis le 16/11/2026 ; tous les paiements et renouvellements s'arrêtent le 31/03/2027 sans report.",
        "Conservé uniquement comme repère avant de migrer vers Dodo Payments, Paddle, Polar, Creem ou Stripe Managed Payments.",
      ],
      faqs: [
        {
          question: "Quand Lemon Squeezy arrête-t-il les paiements et renouvellements ?",
          answer:
            "Selon docs.lemonsqueezy.com/migration, les inscriptions ont fermé le 16/11/2026, l'outil Stripe Managed Payments a été lancé le 02/12/2026, le démarrage est conseillé mi-janvier 2027 (~8 semaines) et tout s'arrête le 31/03/2027 sans prolongation.",
        },
        {
          question: "Combien économiser en migrant de Lemon Squeezy à Dodo Payments avant le 31/03/2027 ?",
          answer:
            "Sur 100 abonnements carte à 29 $/mois (2 900 $/mois), Dodo économise 39 $/mois (468 $/an) sur cartes US et internationales. Si PayPal pèse lourd, comparez aussi Paddle (5 % + 0,50 $ tout compris).",
        },
        {
          question: "PayPal est-il plus cher chez Dodo Payments qu'avant chez Lemon Squeezy ?",
          answer: "Oui, Dodo ajoute +3,0 % (7,0 % + 0,40 $) contre +1,5 % auparavant ; Paddle (5 % + 0,50 $ fixe) est souvent meilleur si PayPal domine.",
        },
        {
          question: "Une nouvelle boutique peut-elle encore choisir Lemon Squeezy ?",
          answer: "Non, les inscriptions sont closes depuis le 16/11/2026. Comparez Dodo Payments, Paddle, Polar.sh ou Creem.",
        },
      ],
    },
    "lemon-squeezy-vs-paddle": {
      title: "Comparatif Lemon Squeezy vs Paddle",
      seoTitle: "Lemon Squeezy vs Paddle : Économies de Migration avant Mars 2027",
      seoDescription:
        "Comparez Lemon Squeezy (fermeture 31 mars 2027) au forfait fixe 5 % + 0,50 $ de Paddle sur cartes internationales, PayPal et abonnements.",
      heroSummary:
        "Lemon Squeezy ferme le 31/03/2027 : chiffrez vos économies annuelles en migrant vers le forfait MoR 5 % + 0,50 $ de Paddle.",
      verdictSummary:
        "Lemon Squeezy a fermé les inscriptions le 16/11/2026 et arrête toute transaction et renouvellement le 31/03/2027 sans report. En migrant vers Paddle, les achats uniques par carte US restent à 5 % + 0,50 $, tandis que l'international, PayPal et les abonnements économisent typiquement 2 % à 3,5 % du brut.",
      keyDifferences: [
        { topic: "Statut (2027)", left: "Fermé aux nouveaux · Arrêt 2027-03-31", right: "MoR actif (ouvert à la migration)" },
        { topic: "Base MoR", left: "5 % + 0,50 $ (repère de sortie)", right: "5 % + 0,50 $" },
        { topic: "Carte Internationale", left: "+1,5 % supplément", right: "0 $ extra (inclus)" },
        { topic: "Checkout PayPal", left: "+1,5 % supplément", right: "0 $ extra (inclus)" },
        { topic: "Renouvellement Abo", left: "+0,5 % supplément", right: "0 $ extra (inclus)" },
        { topic: "Change Hors USD", left: "Variable (~1,5 %)", right: "1,5 %–3 % hors USD" },
        { topic: "TVA Globale (MoR)", left: "Jusqu'au 2027-03-31 uniquement", right: "Inclus (actif)" },
      ],
      whenToPickLeft: [
        "Fermé aux nouvelles inscriptions depuis le 16/11/2026 ; tous les paiements et abonnements s'arrêtent le 31/03/2027 sans report.",
        "Repère de coût actuel uniquement avant de migrer (démarrage conseillé mi-janvier 2027) vers Paddle ou Stripe Managed Payments.",
      ],
      whenToPickRight: [
        "Vous migrez une boutique Lemon Squeezy avant le 31/03/2027 avec abonnements, clients hors US ou PayPal.",
        "Vous voulez un MoR actif à 5 % + 0,50 $ fixe en USD sans aucune majoration internationale ni d'abonnement.",
      ],
      faqs: [
        {
          question: "Quand Lemon Squeezy arrête-t-il les transactions et abonnements ?",
          answer:
            "Selon docs.lemonsqueezy.com/migration, les nouvelles inscriptions ont cessé le 16/11/2026, l'outil Stripe Managed Payments est sorti le 02/12/2026, le lancement est conseillé mi-janvier 2027 (~8 semaines) et tout s'arrête le 31/03/2027 sans prolongation.",
        },
        {
          question: "Combien économise la migration de Lemon Squeezy vers Paddle avant le 31/03/2027 ?",
          answer:
            "Sur achat unique US c'est identique (5 % + 0,50 $). Sur abonnements internationaux par carte, vous passez de 7,0 % + 0,50 $ à 5 % + 0,50 $ (2 % d'économie, soit 1 200 $/an à 5 000 $/mois), et jusqu'à 3,5 % sur PayPal international.",
        },
        {
          question: "Paddle maintient-il la gestion complète de la TVA (MoR) ?",
          answer: "Oui, Paddle gère en continu TVA UE/UK, GST et taxes US après la fermeture de Lemon Squeezy le 31/03/2027.",
        },
        {
          question: "Choisir Paddle ou l'outil officiel Stripe Managed Payments ?",
          answer:
            "Stripe Managed Payments (app.lemonsqueezy.com/migration) est réservé aux régions et activités éligibles. Si vous n'êtes pas éligible ou souhaitez le 5 % + 0,50 $ tout compris avec PayPal et facturation B2B, Paddle est un choix direct de premier plan.",
        },
      ],
    },
    "polar-vs-paddle": {
      title: "Comparatif Polar.sh vs Paddle",
      seoTitle: "Polar.sh vs Paddle : Paliers MoR & Seuil de Rentabilité",
      seoDescription:
        "Comparez les offres échelonnées Polar.sh (Starter, Pro, Growth, Scale) au forfait fixe Paddle 5 % + 0,50 $.",
      heroSummary:
        "Comparez les paliers Polar.sh au forfait tout compris 5 % + 0,50 $ de Paddle en tenant compte des cartes internationales.",
      verdictSummary:
        "Pour un SaaS axé US dépassant ~1 500 $/mois, Polar Pro (20 $/mois + 3,8 % + 0,40 $) bat Paddle (5 % + 0,50 $). Avec une majorité de cartes non-US (+1,5 % chez Polar), Paddle garde l'avantage.",
      keyDifferences: [
        { topic: "Tarif d'entrée (0 $)", left: "5,0 % + 0,50 $ (Starter)", right: "5,0 % + 0,50 $" },
        { topic: "Paliers Payants", left: "Pro 3,8 % · Growth 3,6 % · Scale 3,4 %", right: "Devis entreprise" },
        { topic: "Carte Internationale", left: "+1,5 % supplément", right: "0 $ extra (inclus)" },
        { topic: "Supplément Abo", left: "0 % (inclus)", right: "0 % (inclus)" },
        { topic: "Merchant of Record", left: "MoR complet", right: "MoR complet" },
      ],
      whenToPickLeft: [
        "DevTools, apps IA ou open-source majoritairement US au-dessus de 1 500 $/mois.",
        "Tarifs publics jusqu'à 3,4 % + 0,30 $ sans négociation commerciale.",
      ],
      whenToPickRight: [
        "Forte part de clients internationaux ou PayPal.",
        "Tarif unique prévisible à 5 % + 0,50 $ sans majoration étrangère.",
      ],
      faqs: [
        {
          question: "À quel chiffre d'affaires Polar Pro bat-il Paddle ?",
          answer: "Sur cartes US, dès environ 1 379 $–1 650 $/mois.",
        },
        {
          question: "Polar majore-t-il les acheteurs internationaux ?",
          answer: "Oui, +1,5 % hors US, tandis que Paddle l'inclut dans le 5 % + 0,50 $.",
        },
      ],
    },
    "gumroad-vs-lemon-squeezy": {
      title: "Comparatif Gumroad vs Lemon Squeezy",
      seoTitle: "Gumroad vs Lemon Squeezy : Coût de Migration avant Mars 2027",
      seoDescription:
        "Comparez Gumroad (12,9 % + 0,80 $ direct / 30 % Discover) à Lemon Squeezy (fermeture 31 mars 2027) et chiffrez l'impact de la migration.",
      heroSummary:
        "Lemon Squeezy ferme le 31/03/2027 : mesurez le surcoût d'un départ vers Gumroad par rapport à des alternatives actives moins chères.",
      verdictSummary:
        "Si Lemon Squeezy coûtait historiquement 5,9 % à 7,9 % de moins que Gumroad direct, les inscriptions sont closes depuis le 16/11/2026 et le service ferme le 31/03/2027 sans report. Migrer vers Gumroad augmente nettement les frais directs sauf si Discover vous rapporte des ventes ; comparez aussi Paddle, Dodo Payments, Payhip, Creem et Polar.",
      keyDifferences: [
        { topic: "Statut (2027)", left: "Boutique MoR active", right: "Fermé aux nouveaux · Arrêt 2027-03-31" },
        { topic: "Vente Directe Carte US", left: "12,9 % + 0,80 $", right: "5,0 % + 0,50 $ (repère de sortie)" },
        { topic: "Carte Internationale", left: "~14,4 % + 0,80 $", right: "6,5 % + 0,50 $" },
        { topic: "Trafic Place de Marché", left: "Discover intégré (30 %)", right: "Aucun (trafic propre)" },
        { topic: "Remise Volume", left: "5 %+0,50 $ dès 20 k$/mois", right: "Service arrêté le 2027-03-31" },
        { topic: "TVA / Taxes (MoR)", left: "Inclus (actif)", right: "Jusqu'au 2027-03-31 uniquement" },
      ],
      whenToPickLeft: [
        "Vous voulez une boutique MoR active immédiatement et profiter du trafic organique Gumroad Discover.",
        "Vous transférez un petit catalogue en privilégiant la simplicité sur les frais minimums.",
      ],
      whenToPickRight: [
        "Fermé aux nouvelles boutiques depuis le 16/11/2026 ; tous les paiements et renouvellements s'arrêtent le 31/03/2027 sans report.",
        "Repère de sortie uniquement — pour payer moins cher que Gumroad, comparez Paddle, Dodo, Payhip, Creem ou Polar.",
      ],
      faqs: [
        {
          question: "Quand Lemon Squeezy arrête-t-il les paiements et abonnements ?",
          answer:
            "Selon docs.lemonsqueezy.com/migration, les inscriptions ont fermé le 16/11/2026, l'outil Stripe Managed Payments est sorti le 02/12/2026, le démarrage est conseillé mi-janvier 2027 (~8 semaines) et tout s'arrête le 31/03/2027 sans prolongation.",
        },
        {
          question: "Combien coûte en plus le passage de Lemon Squeezy à Gumroad ?",
          answer:
            "Sur 70 ventes directes à 29 $ (2 030 $/mois), Gumroad prélève 317,87 $ contre 136,50 $ sur la base Lemon Squeezy : 181,37 $/mois (2 176 $/an) en plus. Comparez Paddle (5 % + 0,50 $), Dodo (4 % + 0,40 $) ou Payhip (Free 5 % + carte / Plus 29 $ + 2 % + carte).",
        },
        {
          question: "Peut-on encore quitter Gumroad pour Lemon Squeezy ?",
          answer: "Non, Lemon Squeezy n'accepte plus de boutiques depuis le 16/11/2026 et ferme le 31/03/2027. Comparez Payhip, Paddle, Dodo Payments, Polar.sh ou Creem.",
        },
        {
          question: "Les deux gèrent-ils la TVA européenne automatiquement ?",
          answer: "Les deux sont MoR, mais Lemon Squeezy ferme le 31/03/2027 ; Gumroad reste actif tandis que Paddle, Dodo, Polar et Creem assurent le MoR à tarif réduit.",
        },
      ],
    },
    "stan-store-vs-gumroad": {
      title: "Comparatif Stan Store vs Gumroad",
      seoTitle: "Stan Store vs Gumroad : Seuil de Rentabilité (29 $/mois)",
      seoDescription:
        "Comparez Stan Store (29 $/mois + 0 % + Stripe) face à Gumroad (10 % + 0,50 $ + Stripe) pour trouver le volume où Stan devient plus rentable.",
      heroSummary:
        "Forfait fixe 29 $/mois + 0 % commission contre 0 $/mois + 10 % + 0,50 $ par vente : calculez votre point d'équilibre.",
      verdictSummary:
        "Sous ~250–290 $/mois, l'absence de forfait mensuel de Gumroad gagne. Dès ~300 $/mois, les 0 % de commission de Stan Store creusent vite l'écart (plus de 1 100 $/an à 1 200 $/mois).",
      keyDifferences: [
        { topic: "Forfait Mensuel Fixe", left: "29 $/mois Creator (99 $ Pro)", right: "0 $/mois" },
        { topic: "Commission Plateforme", left: "0 % sur tous les plans", right: "10 % + 0,50 $ (30 % Discover)" },
        { topic: "Frais de Paiement", left: "Stripe 2,9 % + 0,30 $ / PayPal", right: "Carte 2,9 % + 0,30 $ / PayPal" },
        { topic: "Taxes (MoR)", left: "Auto-gérées", right: "Incluses (MoR)" },
        { topic: "Canal Optimal", left: "Lien bio TikTok / IG + tunnels", right: "Lancement sans coût fixe + Discover" },
      ],
      whenToPickLeft: [
        "Plus de 300 $/mois via Instagram, TikTok ou YouTube en voulant 0 % de commission.",
        "Checkout mobile, prise de rendez-vous et upsells réunis.",
      ],
      whenToPickRight: [
        "Validation sous 250 $/mois sans aucun abonnement fixe.",
        "Gestion automatique de la TVA mondiale souhaitée.",
      ],
      faqs: [
        {
          question: "À partir de quel revenu mensuel Stan Store bat-il Gumroad ?",
          answer:
            "Autour de 250–290 $/mois. Sur dix ventes à 29 $ (290 $), les 10 % + 0,50 $ de Gumroad coûtent 34 $, déjà plus que les 29 $ de Stan.",
        },
        {
          question: "Stan Store gère-t-il la TVA comme Gumroad ?",
          answer:
            "Non, Stan se connecte à votre Stripe/PayPal et vous laisse responsable de la TVA.",
        },
      ],
    },
    "gumroad-vs-payhip": {
      title: "Comparatif Gumroad vs Payhip",
      seoTitle: "Gumroad vs Payhip : Calculateur Free vs Plus vs Pro",
      seoDescription:
        "Comparez Gumroad à Payhip Free (5 %), Plus (29 $/mois + 2 %) et Pro (99 $/mois + 0 %) plus Stripe/PayPal.",
      heroSummary:
        "Mesurez immédiatement le gain net en quittant Gumroad Direct pour Payhip Free, Plus (29 $/mois) ou Pro (99 $/mois).",
      verdictSummary:
        "À chaque palier de chiffre d'affaires, Payhip gagne avec votre propre trafic : Payhip Free économise 5 % + 0,50 $ dès le 1er jour, et Plus (29 $/mois) accentue l'écart dès 967 $/mois.",
      keyDifferences: [
        { topic: "Offre Gratuite (Carte US)", left: "12,9 % + 0,80 $", right: "7,9 % + 0,30 $ (5 % + Stripe)" },
        { topic: "Plans Payants", left: "Aucun (remise à 20 k$)", right: "Plus 29 $ (2 %) · Pro 99 $ (0 %)" },
        { topic: "Délai de Paiement", left: "Hebdomadaire / planifié", right: "Instantané via Stripe/PayPal" },
        { topic: "Place de Marché", left: "Gumroad Discover (30 %)", right: "Aucune" },
      ],
      whenToPickLeft: [
        "Ventes organiques régulières issues de Gumroad Discover.",
        "Couverture MoR complète sans compte Stripe/PayPal propre.",
      ],
      whenToPickRight: [
        "Trafic propre avec versements immédiats et frais bien plus bas.",
        "Plus de 1 000 $/mois avec un forfait prévisible Plus ou Pro.",
      ],
      faqs: [
        {
          question: "Payhip est-il moins cher que Gumroad même gratuitement ?",
          answer:
            "Oui : Payhip Free (7,9 % + 0,30 $) contre Gumroad Direct (12,9 % + 0,80 $).",
        },
        {
          question: "Faut-il un compte Stripe ou PayPal pour Payhip ?",
          answer:
            "Oui, les fonds arrivent directement sur votre propre Stripe ou PayPal.",
        },
      ],
    },
    "buy-me-a-coffee-vs-kofi": {
      title: "Comparatif Buy Me a Coffee vs Ko-fi",
      seoTitle: "Buy Me a Coffee vs Ko-fi : Dons, Gold et PayPal",
      seoDescription:
        "Comparez Buy Me a Coffee (5 % + Stripe + 0,5 %, sans PayPal) et Ko-fi (0 % dons, 5 % boutique, 12 $ Gold, Stripe & PayPal).",
      heroSummary:
        "Comparez les 8,4 % + 0,30 $ (Stripe uniquement) de Buy Me a Coffee aux dons à 0 %, au support PayPal et au plafond Gold 12 $/mois de Ko-fi.",
      verdictSummary:
        "Ko-fi l'emporte presque toujours : 0 % de commission sur dons ponctuels (Standard coupé), plafond Gold de 12 $/mois au-delà de 240 $/mois, et prise en charge de PayPal.",
      keyDifferences: [
        { topic: "Commission Dons Ponctuels", left: "5 % fixe", right: "0 % (Standard DÉSACTIVÉ)" },
        { topic: "Boutique / Adhésions", left: "5 % fixe", right: "5 % Free · 0 % Gold (12 $)" },
        { topic: "Frais Virement Stripe", left: "+0,5 % virement", right: "0 $ extra" },
        { topic: "Support PayPal", left: "Non supporté", right: "Supporté (Stripe + PayPal)" },
        { topic: "Frais payés par le fan", left: "Option intégrée", right: "Non intégrée" },
      ],
      whenToPickLeft: [
        "Page minimaliste et souhait de reporter les frais carte sur les donateurs.",
        "Audience payant par Apple Pay / carte sans besoin de PayPal.",
      ],
      whenToPickRight: [
        "0 % de commission sur dons ou plus de 240 $/mois en boutique/adhésions.",
        "Communauté utilisant PayPal ou pays hors couverture Stripe.",
      ],
      faqs: [
        {
          question: "Pourquoi Ko-fi bat-il Buy Me a Coffee sur les frais par défaut ?",
          answer:
            "BMAC prélève 8,4 % + 0,30 $, alors que Ko-fi prélève 0 % sur les dons ponctuels et plafonne le reste à 12 $/mois avec Gold.",
        },
        {
          question: "Lequel accepte PayPal ?",
          answer: "Seul Ko-fi gère PayPal ; Buy Me a Coffee fonctionne uniquement via Stripe.",
        },
      ],
    },
    "substack-vs-patreon": {
      title: "Comparatif Substack vs Patreon",
      seoTitle: "Substack vs Patreon : Revenus Nets (13,6 % vs 12,9 %) & iOS",
      seoDescription:
        "Comparez Substack (13,6 % + 0,30 $ web) face à Patreon (12,9 % + 0,30 $ Standard ou 5 %–8 % Legacy) sur mensuel, annuel et iOS.",
      heroSummary:
        "Tous deux prélèvent 10 % aux nouveaux créateurs — voyez comment Stripe Billing (+0,7 %), les anciens plans Patreon et iOS modifient votre net.",
      verdictSummary:
        "Sur carte web pour un nouveau créateur, Patreon Standard (12,9 % + 0,30 $) économise 0,7 % face à Substack (13,6 % + 0,30 $) qui répercute Stripe Billing. Les anciens comptes Patreon (5 %–8 %) gardent une avance nette.",
      keyDifferences: [
        { topic: "Commission Plateforme (Nouveaux)", left: "10 %", right: "10 % Standard (post-août 2025)" },
        { topic: "Frais Carte Web", left: "2,9 % + 0,30 $ + 0,7 % Billing", right: "2,9 % + 0,30 $ (Legacy 5 %+0,10 $ ≤3 $)" },
        { topic: "Taux Total Web US", left: "13,6 % + 0,30 $", right: "12,9 % + 0,30 $" },
        { topic: "Levier de Croissance", left: "Notes & recommandations", right: "Paliers, podcasts & communauté" },
      ],
      whenToPickLeft: [
        "Votre cœur est une newsletter écrite et vous misez sur les recommandations Substack.",
        "Envoi d'e-mails et paiements réunis sans configuration.",
      ],
      whenToPickRight: [
        "Podcast, chaîne YouTube ou communauté artistique multi-paliers.",
        "Vous possédez un compte Patreon Legacy à 5 % ou 8 %.",
      ],
      faqs: [
        {
          question: "Pourquoi Substack coûte-t-il 0,7 % de plus que Patreon sur le web ?",
          answer:
            "Substack répercute les 0,7 % de Stripe Billing en plus de 2,9 % + 0,30 $ (13,6 % contre 12,9 %).",
        },
        {
          question: "Comment réduire les frais sur Substack et Patreon ?",
          answer:
            "Mettez en avant les abonnements annuels (11 fois 0,30 $ économisés) et orientez vers le checkout web hors app iOS.",
        },
      ],
    },
    "stripe-vs-paypal": {
      title: "Comparatif Stripe vs PayPal",
      seoTitle: "Stripe vs PayPal : Calculateur Frais Carte, Transfrontalier & FX",
      seoDescription:
        "Comparez Stripe (2,9 % + 0,30 $ et ACH 0,8 % plafonné à 5 $) face à PayPal (3,49 % + 0,49 $ Checkout ou 2,89 % + 0,29 $ Advanced) sur ventes locales et FX.",
      heroSummary:
        "Comparez le socle Stripe (2,9 % + 0,30 $ et ACH plafonné à 5 $) face à PayPal Checkout (3,49 % + 0,49 $), PayPal Advanced Card (2,89 % + 0,29 $) et leurs marges de change.",
      verdictSummary:
        "Sur un paiement standard, Stripe (2,9 % + 0,30 $) économise 0,59 % + 0,19 $ par commande face à PayPal Checkout (3,49 % + 0,49 $), avec ~1 % de change contre 3 %–4 % chez PayPal. Seul PayPal Advanced Card (2,89 % + 0,29 $) passe légèrement devant sur les cartes domestiques US sans conversion.",
      keyDifferences: [
        { topic: "Tarif Standard en Ligne US", left: "2,9 % + 0,30 $ (Cartes)", right: "3,49 % + 0,49 $ (PayPal Checkout)" },
        { topic: "Paiement Direct par Carte", left: "2,9 % + 0,30 $", right: "2,99 % + 0,49 $ Standard / 2,89 % + 0,29 $ Advanced" },
        { topic: "Surcharge Internationale", left: "+1,5 % carte internationale", right: "+1,5 % commercial transfrontalier" },
        { topic: "Conversion de Devise (FX)", left: "+1,0 % conversion", right: "~3,0 %–4,0 % marge de change" },
        { topic: "Virement Bancaire US (ACH)", left: "0,8 % plafonné à 5,00 $", right: "Non standard en checkout marchand" },
      ],
      whenToPickLeft: [
        "Vos clients paient par carte, Apple Pay ou ACH US et vous voulez limiter les frais fixes et le FX à 1 %.",
        "Vous facturez des abonnements SaaS ou de gros montants où le plafond ACH de 5 $ fait une nette différence.",
      ],
      whenToPickRight: [
        "Vos acheteurs privilégient le solde PayPal, le paiement fractionné ou l'achat sans carte.",
        "Votre compte pro US bénéficie de PayPal Advanced Card (2,89 % + 0,29 $) en USD domestique.",
      ],
      faqs: [
        {
          question: "Combien Stripe économise-t-il face à PayPal sur une vente US de 50 $ ?",
          answer:
            "Sur 50 $ aux États-Unis, Stripe prélève 1,75 $ (2,9 % + 0,30 $) contre 2,24 $ sur PayPal Checkout (3,49 % + 0,49 $), soit 0,49 $ économisés par vente (294 $/an pour 50 ventes/mois).",
        },
        {
          question: "Quand PayPal devient-il moins cher que Stripe ?",
          answer:
            "Avec PayPal Advanced Credit and Debit Card Payments approuvé (2,89 % + 0,29 $), le tarif sur cartes US domestiques sans change passe juste sous les 2,9 % + 0,30 $ de Stripe.",
        },
      ],
    },
    "stripe-vs-paddle": {
      title: "Comparatif Stripe vs Paddle",
      seoTitle: "Stripe vs Paddle : Processeur Direct vs Merchant of Record Tout Compris",
      seoDescription:
        "Comparez Stripe (2,9 % + 0,30 $ plus options international, Billing et Tax) face à Paddle (5 % + 0,50 $ MoR tout compris) en net annuel et gestion TVA.",
      heroSummary:
        "Stripe démarre plus bas à 2,9 % + 0,30 $, mais empiler cartes internationales, Billing (+0,7 %) et Tax (+0,5 %) réduit l'écart : mesurez quand le 5 % + 0,50 $ de Paddle l'emporte.",
      verdictSummary:
        "Sur des paiements uniques domestiques US, Stripe direct (2,9 % + 0,30 $) conserve environ 2,1 % + 0,20 $ de plus que Paddle (5 % + 0,50 $). En revanche, sur un SaaS international avec Stripe Billing (+0,7 %) et Stripe Tax (+0,5 %), Stripe monte à 5,6 % + 0,30 $ (6,6 % avec FX) — plus cher que Paddle tout en vous laissant déclarer la TVA.",
      keyDifferences: [
        { topic: "Carte Domestique US", left: "2,9 % + 0,30 $", right: "5,0 % + 0,50 $ tout compris" },
        { topic: "Intl + Abonnement + Taxe", left: "5,6 % + 0,30 $ (+1,5 % intl, +0,7 % Billing, +0,5 % Tax)", right: "5,0 % + 0,50 $ tout compris" },
        { topic: "Déclarations TVA / Sales Tax", left: "À votre charge (Stripe Tax calcule seulement)", right: "Inclus — Merchant of Record complet" },
        { topic: "Checkout PayPal", left: "Non natif (intégration dédiée)", right: "Intégré à 5 % + 0,50 $ sans surcoût" },
        { topic: "Change sur Virements", left: "+1,0 % conversion", right: "Virement USD gratuit (~1,5 %–3 % hors USD)" },
      ],
      whenToPickLeft: [
        "Plus de 70 % de vos ventes proviennent de cartes US ou d'ACH plafonné à 5 $ avec une comptabilité fiscale déjà en place.",
        "Vous exigez une logique de facturation sur mesure, du partage Connect ou un contrôle complet du processeur.",
      ],
      whenToPickRight: [
        "Vous vendez un SaaS à l'international et souhaitez déléguer TVA UE, UK VAT, GST et taxes US à Paddle.",
        "La part de cartes internationales et PayPal pousse vos frais Stripe cumulés au niveau ou au-dessus de 5 % + 0,50 $.",
      ],
      faqs: [
        {
          question: "Stripe direct peut-il coûter plus cher que Paddle ?",
          answer:
            "Oui. Sur un abonnement SaaS international avec Stripe Billing (+0,7 %) et Stripe Tax (+0,5 %), Stripe atteint 5,6 % + 0,30 $ (6,6 % avec 1 % de FX), au-dessus des 5 % + 0,50 $ de Paddle en USD, hors frais de comptable TVA.",
        },
        {
          question: "Stripe Tax transforme-t-il Stripe en Merchant of Record comme Paddle ?",
          answer:
            "Non. Stripe Tax (+0,5 %) calcule les taxes et suit les seuils, mais l'immatriculation, les déclarations et le reversement restent sous votre responsabilité légale.",
        },
      ],
    },
    "whop-vs-gumroad": {
      title: "Comparatif Whop vs Gumroad",
      seoTitle: "Whop vs Gumroad : 2,7 % de Base Face aux 12,9 % Directs",
      seoDescription:
        "Comparez Whop (2,7 % + 0,30 $ base plus modules optionnels Radar, Billing et Tax) face à Gumroad (12,9 % + 0,80 $ direct / 30 % Discover).",
      heroSummary:
        "Comparez le taux de départ de Whop (2,7 % + 0,30 $ + modules optionnels) face au 10 % + 0,50 $ (+ carte) direct de Gumroad et aux 30 % de Discover.",
      verdictSummary:
        "Avec votre propre trafic, Whop domine nettement Gumroad Direct : même avec Radar/3DS (0,10 $), Billing (+0,5 %) et Tax Remittance (+2,0 %) activés (5,2 % + 0,40 $ au total), Whop économise plus de 7,7 % + 0,40 $ par commande face aux 12,9 % + 0,80 $ de Gumroad.",
      keyDifferences: [
        { topic: "Carte Directe US", left: "2,7 % + 0,30 $ (+ 0,10 $ Radar/3DS)", right: "12,9 % + 0,80 $ (10 %+0,50 $ + carte)" },
        { topic: "Modules Optionnels", left: "+0,5 % Billing · +2 % Tax · +3 % app legacy", right: "Inclus dans la part 10 %+0,50 $" },
        { topic: "Trafic Marketplace", left: "Whop Marketplace (optionnel)", right: "Gumroad Discover (30 % tout compris)" },
        { topic: "Conformité Fiscale Globale", left: "Option de reversement fiscal +2 %", right: "Merchant of Record intégré" },
        { topic: "PayPal & ACH", left: "ACH US (0,8 % max 5 $), sans PayPal", right: "PayPal supporté, sans ACH" },
      ],
      whenToPickLeft: [
        "Vous apportez vos acheteurs sur des cours, communautés payantes ou logiciels et visez des frais dès 2,7 % + 0,30 $.",
        "Vous gérez des accès Discord/Telegram ou cohortes sans vouloir céder 12,9 %+ à Gumroad.",
      ],
      whenToPickRight: [
        "Vous vendez des téléchargements simples avec gestion automatique de la TVA/sales tax en MoR dès la première vente.",
        "Vous encaissez via PayPal ou comptez sur la visibilité organique de Gumroad Discover.",
      ],
      faqs: [
        {
          question: "Combien économise-t-on en passant de Gumroad à Whop à 2 000 $/mois ?",
          answer:
            "Sur 70 ventes US à 29 $ (2 030 $/mois), Gumroad Direct prélève 317,87 $/mois contre 82,81 $/mois sur Whop avec Radar/3DS — soit 235 $/mois (2 820 $/an) d'économie, et encore plus de 2 200 $/an avec +2 % Tax et +0,5 % Billing.",
        },
        {
          question: "Whop accepte-t-il PayPal comme Gumroad ?",
          answer:
            "Non. Whop traite les cartes, Apple/Google Pay et les virements ACH US, tandis que Gumroad accepte cartes et PayPal.",
        },
      ],
    },
    "whop-vs-stan-store": {
      title: "Comparatif Whop vs Stan Store",
      seoTitle: "Whop vs Stan Store : 0 $/mois Face à 29 $/mois pour Créateurs",
      seoDescription:
        "Comparez Whop (0 $/mois + 2,7 % + 0,30 $ base + options) face à Stan Store (29–299 $/mois + 0 % commission + Stripe 2,9 % + 0,30 $).",
      heroSummary:
        "Abonnement 0 $/mois avec options à la carte chez Whop contre 29–299 $/mois à 0 % de commission + Stripe chez Stan Store : identifiez le meilleur net.",
      verdictSummary:
        "Sur le checkout de base (2,7 % + 0,40 $ avec Radar/3DS), Whop bat Stan Store Creator (29 $/mois + 2,9 % + 0,30 $) à presque tous les volumes en évitant l'abonnement mensuel et en économisant 0,2 % par vente. Stan Store reprend l'avantage si vous activez les modules +2 % Tax ou +3 % app sur Whop à fort volume, ou si vous misez sur PayPal et le link-in-bio.",
      keyDifferences: [
        { topic: "Abonnement Mensuel Fixe", left: "0 $/mois", right: "29 $/mois Creator · 99 $ Pro · 299 $ Max" },
        { topic: "Tarif Carte US de Base", left: "2,7 % + 0,30 $ (+ 0,10 $ Radar/3DS)", right: "0 % Stan + Stripe 2,9 % + 0,30 $" },
        { topic: "Options Avancées", left: "+0,5 % Billing · +2 % Tax · +3 % app legacy", right: "Tunnels & upsells inclus dans 99 $ Pro" },
        { topic: "Checkout PayPal", left: "Non supporté (Cartes + ACH US)", right: "Supporté (3,49 % + 0,49 $)" },
        { topic: "Canal Principal", left: "Communautés payantes, cohortes & produits", right: "Link-in-bio mobile TikTok/IG & rendez-vous" },
      ],
      whenToPickLeft: [
        "Vous voulez 0 $ de frais fixes mensuels pour tester vos offres ou animer une communauté payante.",
        "Vous vendez du coaching haut de gamme par ACH US (0,8 % plafonné à 5 $) sans besoin de PayPal.",
      ],
      whenToPickRight: [
        "Vous convertissez depuis votre bio TikTok/Instagram avec checkout mobile en un clic, calendrier et séquences e-mail.",
        "Vos clients utilisent PayPal ou votre chiffre rend le forfait fixe 29 $/mois moins cher que les options +2 %/+3 % de Whop.",
      ],
      faqs: [
        {
          question: "Whop est-il moins cher que Stan Store ?",
          answer:
            "Sur des ventes par carte US sans option additionnelle, oui : Whop (0 $/mois + 2,7 % + 0,40 $) économise l'abonnement de 29 $/mois et 0,2 % par vente face à Stan Store (29 $/mois + 2,9 % + 0,30 $). Avec les options +2 % Tax ou +3 % app sur Whop, Stan Store devient rentable autour de 1 000–1 500 $/mois.",
        },
        {
          question: "Whop ou Stan Store agit-il comme Merchant of Record complet ?",
          answer:
            "Aucun des deux par défaut. Stan Store laisse la gestion fiscale au créateur, tandis que Whop propose un module fiscal optionnel à +2 %.",
        },
      ],
    },
  },
};
