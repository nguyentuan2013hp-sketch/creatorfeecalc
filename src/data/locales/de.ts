import type { LocaleDataBundle } from "./types.ts";

export const DE_DATA: LocaleDataBundle = {
  locale: "de",
  platforms: {
    creem: {
      category: "Merchant of Record",
      headlineRate: "3,9 % + $0,40 all-in (MoR)",
      seoTitle: "Creem Gebührenrechner: 3,9 % + $0,40 MoR & Auszahlung",
      seoDescription:
        "Berechnen Sie Ihre exakte Creem.io Nettoauszahlung mit 3,9 % + $0,40 MoR-Pauschale ohne Auslands- oder Abo-Aufschläge plus Bank- und USDC-Auszahlungskosten.",
      heroSummary:
        "Pauschale 3,9 % + $0,40 MoR ohne Auslands- oder Abo-Aufschläge – inklusive optionaler Modellierung für Bankauszahlung (1 %, min. $7) und USDC (2 %).",
      feeHighlights: [
        "Standard-MoR-Preis pauschal 3,9 % + $0,40 pro erfolgreichem Kauf bei $0 Grundgebühr.",
        "Einmalzahlungen, Abos und internationale Karten bleiben bei exakt 3,9 % + $0,40 ohne gestapelte Aufschläge.",
        "Auszahlungskosten beachten: Banküberweisung 1 % (mind. $7, am 1. und 15.), Polygon USDC 2 %.",
      ],
      formulaSummary: [
        "Checkout-Gebühr (alle Karten / Abos / Global) = Preis × 3,9 % + $0,40",
        "Mit Bankauszahlung = Checkout-Gebühr + max($7, Netto × 1,0 %)",
        "Mit USDC-Auszahlung (Polygon) = Checkout-Gebühr + Netto × 2,0 %",
      ],
      hiddenFeeWarnings: [
        "Im Checkout günstiger als Paddle (3,9 % vs. 5 %), aber 1 % (min. $7) Bankauszahlungsgebühr schmälert den Vorteil bei kleinen Monatsauszahlungen.",
        "Optionale Growth-Tools kosten extra: Affiliate (+2 %), Revenue Splits (+2 %) und Cart Recovery (+5 %).",
      ],
      bestFor:
        "Indie-SaaS, KI-Apps und Solo-Gründer mit Wunsch nach schnellem MoR-Onboarding unter Paddles 5 %.",
      faqs: [
        {
          question: "Wie hoch ist die genaue Gebühr bei Creem?",
          answer:
            "Creem berechnet pauschal 3,9 % + $0,40 pro Transaktion bei $0/Monat inkl. globaler VAT/Sales Tax als MoR. Bankauszahlungen kosten 1 % (min. $7), USDC 2 %.",
        },
        {
          question: "Ist Creem auch nach Auszahlungsgebühren günstiger als Paddle?",
          answer:
            "Ab etwa $700 Monatsauszahlung meist ja (~4,86 % + $0,40 effektiv vs. Paddle 5 % + $0,50 bei USD-Auszahlung).",
        },
        {
          question: "Berechnet Creem Aufschläge für Auslandskarten oder Abos?",
          answer:
            "Nein. Creem hält 3,9 % + $0,40 einheitlich über internationale Käufer und wiederkehrende Abos bei.",
        },
      ],
    },
    dodo: {
      category: "Merchant of Record",
      headlineRate: "4,0 % + $0,40 (+ Ausland / Abo / PayPal)",
      seoTitle: "Dodo Payments Gebührenrechner: 4 % + $0,40 MoR & Aufschläge",
      seoDescription:
        "Berechnen Sie Ihre reale Dodo Payments Auszahlung nach 4 % + $0,40 MoR-Basis, +1,5 % Auslandskarten, +0,5 % Abo und +3 % PayPal-Aufschlag.",
      heroSummary:
        "Modellieren Sie Dodo Payments 4 % + $0,40 Basis-MoR zusammen mit +1,5 % Auslandskarten, +0,5 % Abos und +3 % PayPal/BNPL.",
      feeHighlights: [
        "Pay-as-you-go MoR ab 4,0 % + $0,40 für US-Karten bei $0 Fixkosten inkl. globaler VAT/Sales Tax.",
        "Aufschläge addieren sich je Profil: +1,5 % Ausland, +0,5 % Abos/Usage, +3,0 % PayPal oder BNPL.",
        "Auszahlungen ab $1.000 sind kostenlos ($5 darunter; $25 für Nicht-US-USD-SWIFT-Überweisungen).",
      ],
      formulaSummary: [
        "US-Einmalkauf Karte = Preis × 4,0 % + $0,40",
        "Auslandskarten-Abo = Preis × (4,0 % + 1,5 % + 0,5 %) + $0,40 = 6,0 % + $0,40",
        "PayPal / BNPL Checkout = Basis + 3,0 % Aufschlag",
      ],
      hiddenFeeWarnings: [
        "Bei internationalen Abos steigt Dodo auf 6,0 % + $0,40 – 1 Prozentpunkt über Paddles pauschalem 5 % + $0,50.",
        "PayPal kostet +3,0 % Aufschlag; Rückerstattungen kosten $1,00 ($30 pro Chargeback).",
      ],
      bestFor:
        "Globale Indie-SaaS und KI-Entwickler außerhalb der USA mit Schwerpunkt auf Kartenzahlungen oder lokalen Wallets.",
      faqs: [
        {
          question: "Was berechnet Dodo Payments tatsächlich?",
          answer:
            "US-Inlandskarten kosten 4 % + $0,40. Internationale Zahlungen +1,5 %, Abos +0,5 % und PayPal/BNPL +3,0 % ohne Monatsgebühr.",
        },
        {
          question: "Ist Dodo Payments günstiger als Lemon Squeezy?",
          answer:
            "Bei Kartenzahlungen ja (1 % + $0,10 günstiger im In- und Ausland). Bei PayPal ist Lemon Squeezy (+1,5 %) meist günstiger als Dodo (+3,0 %).",
        },
        {
          question: "Kostet die Auszahlung bei Dodo Payments Gebühren?",
          answer:
            "Ab $1.000 kostenlos, darunter $5 und bei Nicht-US-SWIFT in USD $25.",
        },
      ],
    },
    paddle: {
      category: "Merchant of Record",
      headlineRate: "5 % + $0,50 all-in (MoR)",
      seoTitle: "Paddle Gebührenrechner: MoR-Auszahlung & FX-Schätzer",
      seoDescription:
        "Berechnen Sie Ihren exakten Paddle-Nettoertrag mit 5 % + $0,50 MoR-Pauschale ohne Auslands-/PayPal-Aufschlag plus optionaler FX-Marge.",
      heroSummary:
        "Pauschale 5 % + $0,50 MoR ohne Checkout-Aufschläge auf Auslandskarten, PayPal oder Abos – achten Sie nur auf Nicht-USD-FX.",
      feeHighlights: [
        "Ein transparenter 5 % + $0,50 MoR-Tarif für In- und Ausland, PayPal sowie wiederkehrende Abos.",
        "Keine versteckten Checkout-Aufschläge machen Paddle besonders kalkulierbar für B2B-SaaS weltweit.",
        "Wichtigster Kostenfaktor: Auszahlungen in Nicht-USD-Währungen kosten meist 1,5 %–3 % Wechselkursaufschlag.",
      ],
      formulaSummary: [
        "USD-Auszahlung (jede Karte / PayPal / Abo) = Preis × 5 % + $0,50",
        "Nicht-USD-Auszahlung (geschätzt) = Preis × 5 % + $0,50 + ca. 2,0 % FX",
      ],
      hiddenFeeWarnings: [
        "Stellen Sie Ihre Auszahlungswährung auf USD (z. B. Wise Business oder Mercury), um 1,5 %–3 % FX-Verlust zu vermeiden.",
        "Unter $10 Bestellwert treiben die $0,50 Fixgebühr den Effektivsatz über 10 %.",
      ],
      bestFor:
        "Globale B2B-SaaS und Abo-Software mit hohem Anteil internationaler Käufer und PayPal-Kunden.",
      faqs: [
        {
          question: "Berechnet Paddle extra für Auslandskarten oder PayPal?",
          answer:
            "Nein. 5 % + $0,50 decken Auslandskarten, PayPal, Apple Pay und Abos komplett ab.",
        },
        {
          question: "Wie vermeide ich die FX-Marge bei Paddle?",
          answer:
            "Auszahlungswährung auf USD belassen und auf ein USD-Konto (Wise Business oder Mercury) auszahlen.",
        },
        {
          question: "Kümmert sich Paddle um EU-MwSt. und US-Sales-Tax?",
          answer:
            "Ja, als Merchant of Record übernimmt Paddle Berechnung, Einzug, Meldung und Abführung weltweit.",
        },
      ],
    },
    polar: {
      category: "Merchant of Record",
      headlineRate: "Ab 5 %+$0,50 bis 3,4 %+$0,30",
      seoTitle: "Polar.sh Gebührenrechner: Stufentarife & Break-Even-Finder",
      seoDescription:
        "Berechnen Sie Ihren Polar.sh Nettoertrag über Starter ($0), Pro ($20), Growth ($100) und Scale ($400) inklusive exaktem Upgrade-Break-Even.",
      heroSummary:
        "Vergleichen Sie die vier MoR-Stufen von Polar.sh (Starter bis Scale) und finden Sie automatisch das Monatsvolumen, ab dem sich ein Upgrade lohnt.",
      feeHighlights: [
        "Vier öffentliche Tarife: Starter ($0/Monat, 5 %+$0,50), Pro ($20/Monat, 3,8 %+$0,40), Growth ($100/Monat, 3,6 %+$0,35), Scale ($400/Monat, 3,4 %+$0,30).",
        "0 % zusätzlicher Abo-Aufschlag in sämtlichen Tarifen.",
        "Internationale Karten kosten +1,5 % Aufschlag; Stripe-Connect-Auszahlungsgebühren werden weitergereicht.",
      ],
      formulaSummary: [
        "Starter ($0/Monat) = Preis × 5,0 % + $0,50",
        "Pro ($20/Monat) = $20/Monat + Preis × 3,8 % + $0,40 (lohnt ab ~$1.379/Monat)",
        "Growth ($100/Monat) = $100/Monat + Preis × 3,6 % + $0,35 (lohnt ab ~$5.634/Monat)",
        "Scale ($400/Monat) = $400/Monat + Preis × 3,4 % + $0,30 (lohnt ab ~$19.048/Monat)",
      ],
      hiddenFeeWarnings: [
        "Auslandskarten kosten bei Polar.sh weiterhin +1,5 % – beim Vergleich mit Paddle oder Creem unbedingt berücksichtigen.",
        "Bei Auszahlung fallen Stripe-Gebühren ($2/Monat aktiv + 0,25 % + $0,25) an.",
      ],
      bestFor:
        "Developer-Tools, KI-SaaS und Open-Source-Projekte ab $1.500/Monat mit überwiegend US-Karten.",
      faqs: [
        {
          question: "Ab wann lohnt sich Polar.sh Pro ($20/Monat) gegenüber Starter ($0)?",
          answer:
            "Da die Transaktionsgebühr von 5 %+$0,50 auf 3,8 %+$0,40 sinkt, liegt der Break-Even je nach Preis meist bei $1.379–$1.650/Monat.",
        },
        {
          question: "Berechnet Polar.sh Abo-Aufschläge?",
          answer: "Nein, der frühere 0,5-%-Aboaufschlag wurde abgeschafft.",
        },
        {
          question: "Ist Polar.sh günstiger als Paddle?",
          answer:
            "Bei US-lastigem SaaS über ~$1.500/Monat schlägt Polar Pro (3,8 % + $0,40) Paddle (5 % + $0,50). Bei hohem Auslandsanteil bleibt Paddle oft stärker.",
        },
      ],
    },
    "lemon-squeezy": {
      category: "Merchant of Record",
      headlineRate: "5 % + $0,50 (+ bis zu 3,5 % Aufschlag)",
      seoTitle: "Lemon Squeezy Rechner: Auslauf März 2027 & Migrationskosten-Benchmark",
      seoDescription:
        "Vergleichen Sie bestehende Lemon-Squeezy-Gebühren (5 % + $0,50 plus Auslands-, PayPal- & Abo-Aufschläge bis 8,5 % + $0,50) vor dem Aus am 31. März 2027 mit Paddle, Dodo, Polar, Creem, Payhip & Gumroad.",
      heroSummary:
        "Lemon Squeezy schließt am 31.03.2027 – behalten Sie Ihre aktuelle Gebührenbasis (5 %–8,5 % + $0,50) als Benchmark für den Wechsel zu aktiven Alternativen im Blick.",
      feeHighlights: [
        "Die bestehende MoR-Basisrate von 5 % + $0,50 bleibt hier ausschließlich als Migrations-Benchmark vor dem Betriebsstopp am 31.03.2027 erhalten.",
        "Aufschläge addieren sich einzeln: +1,5 % Nicht-US-Karten, +1,5 % PayPal, +0,5 % Abos (bis zu 8,5 % + $0,50).",
        "Neuregistrierungen wurden am 16.11.2026 geschlossen; seit dem 02.12.2026 gibt es das Migrationstool zu Stripe Managed Payments (für berechtigte Regionen). Vergleichen Sie zusätzlich Paddle, Dodo Payments, Polar.sh, Creem, Payhip und Gumroad.",
      ],
      formulaSummary: [
        "US-Inland Einmalkauf = Preis × 5 % + $0,50",
        "Auslandskarten-Abo = Preis × (5 % + 1,5 % + 0,5 %) + $0,50 = 7,0 % + $0,50",
        "Internationales PayPal-Abo = Preis × (5 % + 1,5 % + 1,5 % + 0,5 %) + $0,50 = 8,5 % + $0,50",
      ],
      hiddenFeeWarnings: [
        "Offizieller Stichtag: Ab dem 31.03.2027 stoppt Lemon Squeezy alle Zahlungen und laufenden Abo-Verlängerungen ohne Fristverlängerung (empfohlener Start bis Mitte Januar 2027, ca. 8 Wochen Vorlauf).",
        "Bei globalen SaaS-Abos liegt Ihre bisherige Rate bei 7,0 %–8,5 % + $0,50 – ein Wechsel zu Paddle oder Creem spart oft 2 %–3,5 % vom Bruttoumsatz.",
      ],
      bestFor:
        "Bestandsshops von Lemon Squeezy, die vor dem Betriebsstopp am 31.03.2027 ihre Ausstiegskosten berechnen (seit 16.11.2026 keine neuen Shops; neue Projekte bitte direkt bei aktiven Anbietern starten).",
      faqs: [
        {
          question: "Wann stoppt Lemon Squeezy alle Zahlungen und Abo-Verlängerungen?",
          answer:
            "Laut docs.lemonsqueezy.com/migration wurden neue Nutzer und Shops am 16.11.2026 geschlossen, das Migrationstool zu Stripe Managed Payments startete am 02.12.2026, der empfohlene späteste Migrationsstart ist Mitte Januar 2027 (ca. 8 Wochen Dauer), und am 31.03.2027 enden sämtliche Transaktionen inklusive bestehender Abo-Verlängerungen ohne Verlängerung.",
        },
        {
          question: "Wie stark ändern sich die Gebühren beim Wechsel von Lemon Squeezy vor dem 31.03.2027?",
          answer:
            "Gegenüber 5 % + $0,50 Basis (bis 7,0 %–8,5 % + $0,50 mit Auslands-, Abo- und PayPal-Aufschlag) spart Paddle (pauschal 5 % + $0,50 in USD) 2 %–3,5 % bei globalen Abos; Dodo Payments (4 % + $0,40 Basis) spart 1 % + $0,10 bei Karten; Creem (3,9 % + $0,40 + Auszahlungsgebühr) senkt Checkout-Kosten weiter; Payhip (Free 5 % + Karte / Plus $29 + 2 % + Karte) ist bei Direkttraffic günstiger; Gumroad Direkt (10 % + $0,50 + Karte) kostet ca. 5,9 %–7,9 % mehr.",
        },
        {
          question: "Warum zieht Lemon Squeezy bisher mehr als 5 % + $0,50 ab?",
          answer:
            "Durch +1,5 % auf Nicht-US-Karten, +1,5 % auf PayPal und +0,5 % auf Abos. Kommen alle drei zusammen, entstehen 8,5 % + $0,50.",
        },
        {
          question: "Sollten Bestandsshops zu Stripe Managed Payments oder Paddle wechseln?",
          answer:
            "Falls Ihr Unternehmen für Stripe Managed Payments (app.lemonsqueezy.com/migration) berechtigt ist, erleichtert das offizielle Tool die Abo-Übernahme. Andernfalls – oder wenn Sie pauschale 5 % + $0,50 ohne Auslands- und PayPal-Aufschläge wollen – ist Paddle eine der stärksten aktiven MoR-Optionen.",
        },
        {
          question: "Können neue Shops noch bei Lemon Squeezy starten?",
          answer:
            "Nein. Seit dem 16.11.2026 sind neue Registrierungen geschlossen und am 31.03.2027 schließt die Plattform endgültig. Nutzen Sie aktive Anbieter wie Paddle, Dodo Payments, Polar.sh, Creem, Payhip, Gumroad oder Stripe.",
        },
      ],
    },
    gumroad: {
      category: "Merchant of Record",
      headlineRate: "10 % + $0,50 (+ Karte) / 30 % Discover",
      seoTitle: "Gumroad Gebührenrechner: Direkt vs. Discover & Rückwärtspreis",
      seoDescription:
        "Berechnen Sie Ihre exakte Gumroad-Auszahlung nach 10 % + $0,50 Direktgebühr plus Karten-/PayPal-Gebühr, 5-%-Rabatt ab $20k oder 30 % Discover.",
      heroSummary:
        "Modellieren Sie Gumroad-Direktverkäufe (real 12,9 % + $0,80 US), 30 % Discover-Marktplatzkäufe und die automatische 5-%-Stufe über $20.000/Monat.",
      feeHighlights: [
        "Direktverkäufe kosten 10 % + $0,50 Plattformgebühr plus separate Karten- (2,9 % + $0,30) oder PayPal-Gebühren (3,49 % + $0,49).",
        "Ab $20.000/Monat Direktumsatz sinkt der Plattformanteil auf dem Überschuss auf 5 % + $0,50.",
        "Käufe über den Marktplatz Gumroad Discover kosten pauschal 30 % all-in.",
      ],
      formulaSummary: [
        "Direktverkauf US-Karte = Preis × 10 % + $0,50 + Preis × 2,9 % + $0,30 = 12,9 % + $0,80",
        "Direktverkauf PayPal = Preis × 10 % + $0,50 + Preis × 3,49 % + $0,49 = 13,49 % + $0,99",
        "Gumroad Discover = Preis × 30 % (all-in)",
      ],
      hiddenFeeWarnings: [
        "Kartenabwicklung ist in Gumroads beworbenen 10 % NICHT enthalten – real starten US-Direktkäufe bei 12,9 % + $0,80.",
        "Bei einem $9-E-Book fressen allein $0,80 Fixgebühr 8,9 %, sodass über 21,7 % Abzug entstehen.",
      ],
      bestFor:
        "Einsteiger im Digitalverkauf ohne Monatsfixkosten oder Creator, die Discover-Traffic mitnehmen möchten.",
      faqs: [
        {
          question: "Wie viel zieht Gumroad wirklich ab?",
          answer:
            "Unter $20.000/Monat bei US-Direktkarten 10 % + $0,50 plus 2,9 % + $0,30 = 12,9 % + $0,80. Bei $29 bleiben nach $4,54 Gebühren $24,46 netto.",
        },
        {
          question: "Nimmt Gumroad bei Discover noch 30 %?",
          answer:
            "Ja, Discover-Käufe kosten pauschal 30 % inkl. Kartenabwicklung. Bei reinem Eigen-Traffic lässt sich Discover deaktivieren.",
        },
        {
          question: "Wann fällt die Gumroad-Gebühr von 10 % auf 5 %?",
          answer:
            "Für Direktumsätze oberhalb von $20.000 innerhalb eines Kalendermonats (Zahlungsabwicklung kommt weiter hinzu).",
        },
        {
          question: "Kümmert sich Gumroad um EU-MwSt. und US-Sales-Tax?",
          answer:
            "Ja, als Merchant of Record erhebt und führt Gumroad globale VAT/GST und anfallende US-Steuern automatisch ab.",
        },
      ],
    },
    "stan-store": {
      category: "Creator-Shop",
      headlineRate: "0 % Provision ($29–$299/Monat + Karte)",
      seoTitle: "Stan Store Gebührenrechner: 0 % Provision + Stripe & Break-Even",
      seoDescription:
        "Berechnen Sie Ihre Stan Store Nettoauszahlung in Creator ($29), Creator Pro ($99) und Max ($299) mit 0 % Gebühr plus Stripe/PayPal.",
      heroSummary:
        "Null Plattformprovision auf allen Plänen – nur $29–$299/Monat plus Stripe (2,9 % + $0,30) oder PayPal. Sehen Sie sofort, ab wann Stan Gumroad schlägt.",
      feeHighlights: [
        "0 % Plattform-Transaktionsgebühr auf allen Stufen: Creator ($29), Creator Pro ($99) und Creator Max ($299).",
        "Drittanbieter-Gebühren fallen weiterhin an: Stripe (2,9 % + $0,30 US, +1,5 % Ausland) oder PayPal (3,49 % + $0,49).",
        "Gegenüber Gumroad Direkt (10 % + $0,50 extra) rechnet sich Creator ($29/Monat) ab ca. $250–$290 Monatsumsatz.",
      ],
      formulaSummary: [
        "Creator ($29/Monat) = $29/Monat + 0 % Stan + Stripe (2,9 % + $0,30)",
        "Creator Pro ($99/Monat) = $99/Monat + 0 % Stan + Stripe (2,9 % + $0,30)",
        "Stripe Bankauszahlung = 0,25 % + $0,25 je Auszahlung (min. $1,00)",
      ],
      hiddenFeeWarnings: [
        "Unter ca. $290/Monat kostet das $29-Abo mehr als eine kostenlose Plattform wie Payhip Free oder Gumroad.",
        "Stan Store ist kein MoR – Umsatzsteuer-/VAT-Pflichten verbleiben beim Verkäufer.",
      ],
      bestFor:
        "Social-Creator auf TikTok, Instagram und YouTube, die Guides, Coachings oder Kurse ab $500/Monat verkaufen.",
      faqs: [
        {
          question: "Verlangt Stan Store wirklich 0 % Transaktionsgebühr?",
          answer:
            "Ja, 0 % Plattformgebühr auf allen Paketen. Stripe (2,9 % + $0,30) bzw. PayPal (3,49 % + $0,49) berechnen jedoch reguläre Abwicklungsgebühren.",
        },
        {
          question: "Ab wann ist Stan Store ($29/Monat) günstiger als Gumroad?",
          answer:
            "Da Gumroad 10 % + $0,50 Aufschlag nimmt, lohnt sich Stan Creator ab etwa $250–$290 Monatsumsatz.",
        },
        {
          question: "Was unterscheidet Stan Creator ($29) von Creator Pro ($99)?",
          answer:
            "Beide haben 0 % Provision. Pro ergänzt E-Mail-Funnels, Upsells, Order Bumps, Ratenzahlung, Klarna/Afterpay und Affiliate-Tracking.",
        },
      ],
    },
    payhip: {
      category: "Creator-Shop",
      headlineRate: "5 % Free / 2 % Plus / 0 % Pro (+ Karte)",
      seoTitle: "Payhip Gebührenrechner: Free vs. Plus vs. Pro Break-Even",
      seoDescription:
        "Berechnen Sie Ihren Payhip-Nettoertrag in Free (5 %), Plus ($29/Monat + 2 %) und Pro ($99/Monat + 0 %) inkl. Stripe/PayPal und automatischer Tarifempfehlung.",
      heroSummary:
        "Ermitteln Sie exakte Payhip-Auszahlungen nach Plattform- und Stripe-/PayPal-Gebühren inklusive automatischem Break-Even zwischen Free, Plus und Pro.",
      feeHighlights: [
        "Alle 3 Tarife enthalten identische Shop-Funktionen – Upgrades senken ausschließlich die Verkaufsgebühr.",
        "Exakter Break-Even: Plus ($29/Monat, 2 %) schlägt Free (5 %) ab $967/Monat; Pro ($99/Monat, 0 %) schlägt Plus ab $3.500/Monat.",
        "Stripe (2,9 % + $0,30) oder PayPal (3,49 % + $0,49) kommen in jedem Tarif hinzu.",
      ],
      formulaSummary: [
        "Free Forever = Preis × 5 % + Stripe (2,9 % + $0,30) = 7,9 % + $0,30",
        "Plus ($29/Monat) = $29/Monat + Preis × 2 % + Stripe (2,9 % + $0,30)",
        "Pro ($99/Monat) = $99/Monat + 0 % Payhip + Stripe (2,9 % + $0,30)",
      ],
      hiddenFeeWarnings: [
        "Bleiben Sie über $1.000/Monat niemals im Free-Tarif – Plus ($29/Monat) spart ab Tag 1 Geld.",
        "Auch im 0-%-Pro-Tarif fallen Stripe- bzw. PayPal-Gebühren (~2,9 % + $0,30) an.",
      ],
      bestFor:
        "Verkäufer von E-Books, Kursen und Templates, die von Gumroad (12,9 %) auf 3 %–7,9 % wechseln möchten.",
      faqs: [
        {
          question: "Wann sollte ich von Payhip Free auf Plus oder Pro upgraden?",
          answer:
            "Ab $967/Monat zu Plus ($29/Monat, 3 % Ersparnis) und ab $3.500/Monat zu Pro ($99/Monat, weitere 2 % Ersparnis).",
        },
        {
          question: "Wie viel günstiger ist Payhip als Gumroad?",
          answer:
            "Schon Payhip Free (7,9 % + $0,30) spart 5 % + $0,50 je Kauf gegenüber Gumroad Direkt (12,9 % + $0,80).",
        },
        {
          question: "Übernimmt Payhip EU- und UK-MwSt.?",
          answer:
            "Ja, Payhip automatisiert EU-/UK-VAT für digitale Produkte bei direkter Anbindung an Ihr eigenes Stripe- oder PayPal-Konto.",
        },
      ],
    },
    whop: {
      category: "Creator-Shop",
      headlineRate: "2,7 % + $0,30 (+ optionale Add-ons)",
      seoTitle: "Whop Gebührenrechner: 2,7 % + $0,30 Basis & Versteckte Add-ons",
      seoDescription:
        "Berechnen Sie Ihren realen Whop-Nettoertrag mit 2,7 % + $0,30 Basis, Radar/3DS, Auslandskarten, Billing (+0,5 %), Tax (+2 %) und App-Gebühren (+3 %).",
      heroSummary:
        "Whop startet bei 2,7 % + $0,30, aber Radar/3DS, Abobilling, Steuerabführung und Community-Apps summieren sich rasch. Schalten Sie jedes Add-on live um.",
      feeHighlights: [
        "Basis-Kartengebühr in den USA ab 2,7 % + $0,30 bei $0 Monatsgebühr.",
        "Typische Zusatzkosten: $0,07 Radar + $0,03 3DS, +1,5 % Auslandskarte, +1 % FX, +0,5 % Billing und +2 % optionale Steuerabführung.",
        "Optionale bzw. ältere Community-App-Integrationen (Discord, Telegram, TradingView) können bei Aktivierung +3 % App-Gebühr auslösen.",
      ],
      formulaSummary: [
        "Basis-Direktkarte = Preis × 2,7 % + $0,30 (+ $0,10 Radar/3DS)",
        "Mit Billing + Steuer = Preis × (2,7 % + 0,5 % + 2,0 %) + $0,40 = 5,2 % + $0,40",
        "Mit Community-App + Ausland = +3,0 % (App) + 1,5 % (Ausland)",
      ],
      hiddenFeeWarnings: [
        "Prüfen Sie vor einem Vergleich mit Stripe oder Paddle, ob Billing (+0,5 %), Tax (+2 %) oder Community-Apps (+3 %) aktiv sind.",
        "Rückbuchungen kosten $15 Chargeback-Gebühr.",
      ],
      bestFor:
        "Bezahlte Discord-/Telegram-Communities, Coaching-Kohorten und Infoprodukt-Anbieter.",
      faqs: [
        {
          question: "Wie hoch ist die echte Whop-Gebühr?",
          answer:
            "Einfache US-Kartenkäufe kosten 2,7 % + $0,30 (+ ~$0,10 Radar/3DS). Mit Billing (0,5 %), Steuer (2 %) und Auslandskarte (1,5 %) sind es 6,7 % + $0,40.",
        },
        {
          question: "Agieren Whop als Merchant of Record?",
          answer:
            "Whop bietet für +2 % ein optionales Tax-&-Remittance-Add-on für US/EU/UK-Steuern oder lässt Sie Steuern selbst verwalten.",
        },
      ],
    },
    buymeacoffee: {
      category: "Abos & Spenden",
      headlineRate: "5 % + Stripe (8,4 % + $0,30 US real)",
      seoTitle: "Buy Me a Coffee Rechner: Echte 8,4 % + $0,30 & Gebühren-Schalter",
      seoDescription:
        "Berechnen Sie Ihren Buy Me a Coffee Ertrag nach 5 % Plattformgebühr, Stripe 2,9 % + $0,30, 0,5 % Auszahlung, +1 % Ausland und Unterstützer-Schalter.",
      heroSummary:
        "Modellieren Sie echte 8,4 % + $0,30 bei Buy Me a Coffee (5 % + Stripe + 0,5 % Auszahlung), +1 % Ausland und die Option, Gebühren auf Unterstützer umzulegen.",
      feeHighlights: [
        "$0 Monatsgebühr mit 5 % Plattformanteil auf Trinkgelder, Mitgliedschaften und Shop-Artikel.",
        "Stripe berechnet 2,9 % + $0,30 Karte + 0,5 % Auszahlung (+1,0 % Ausland, +0,5 % Abo), also 8,4 % + $0,30 in den USA.",
        "Keine PayPal-Auszahlungen – alle Zahlungen laufen ausschließlich über Stripe.",
      ],
      formulaSummary: [
        "US-Einzel-Tipp = 5 % (BMAC) + 2,9 % + $0,30 (Stripe) + 0,5 % (Auszahlung) = 8,4 % + $0,30",
        "Internationale Mitgliedschaft = 8,4 % + 1,0 % (Ausland) + 0,5 % (Abo) + $0,30 = 9,9 % + $0,30",
        "Unterstützer zahlt Karte EIN = pauschal 5,0 % für den Creator",
      ],
      hiddenFeeWarnings: [
        "Durch 0,5 % Stripe-Auszahlung und +1 % Auslandsgebühr verliert ein $5-Auslands-Tipp über 15 %, sofern Unterstützer die Gebühr nicht tragen.",
        "In den Einstellungen können Sie die Kartengebühr auf den Unterstützer umlegen, sodass Sie saubere 95 % behalten.",
      ],
      bestFor:
        "Creator, Blogger und Open-Source-Entwickler mit Wunsch nach einer schlanken Tipp-Seite via Stripe.",
      faqs: [
        {
          question: "Wie viel zieht Buy Me a Coffee wirklich ab?",
          answer:
            "Bei US-Einzelzahlungen standardmäßig 8,4 % + $0,30. Von einem $5-Tipp bleiben ca. $4,28, von $25 bleiben ca. $22,60.",
        },
        {
          question: "Unterstützt Buy Me a Coffee PayPal?",
          answer:
            "Nein, PayPal-Auszahlungen wurden eingestellt. Wer PayPal braucht, sollte zu Ko-fi oder Patreon greifen.",
        },
        {
          question: "Können Unterstützer die Kartengebühr übernehmen?",
          answer:
            "Ja, deaktivieren Sie in den Einstellungen 'Cover credit card fee', sodass Sie nur 5 % Plattformgebühr zahlen.",
        },
      ],
    },
    kofi: {
      category: "Abos & Spenden",
      headlineRate: "0 %–5 % (+ Karte) / $12 Gold",
      seoTitle: "Ko-fi Gebührenrechner: 5-%-Falle & $240 Gold Break-Even",
      seoDescription:
        "Berechnen Sie Ihren Ko-fi Ertrag in Standard (5 %), Free-Modus (0 % Tipps / 5 % Shop) und Ko-fi Gold ($12/Monat, 0 %) plus Stripe/PayPal.",
      heroSummary:
        "Umgehen Sie die standardmäßige 5-%-Standard-Einstellung bei Ko-fi und sehen Sie genau am $240-Break-Even, wann sich Ko-fi Gold ($12/Monat) rechnet.",
      feeHighlights: [
        "Neue Konten haben standardmäßig den 5-%-Standard/Contributor-Modus aktiv, bis Sie ihn in den Zahlungseinstellungen ausschalten.",
        "Ohne Standard-Modus: 0 % Ko-fi-Gebühr auf einmalige Trinkgelder, 5 % auf Shop, Aufträge und Mitgliedschaften.",
        "Ko-fi Gold ($12/Monat) senkt alle Plattformgebühren auf 0 % – Break-Even exakt bei $240/Monat.",
      ],
      formulaSummary: [
        "Free-Modus Einzel-Tipp = 0 % Ko-fi + Stripe (2,9 % + $0,30)",
        "Standard oder Shop/Abo = 5 % Ko-fi + Stripe (2,9 % + $0,30) = 7,9 % + $0,30",
        "Ko-fi Gold = $12/Monat + 0 % Ko-fi + Stripe (2,9 % + $0,30)",
      ],
      hiddenFeeWarnings: [
        "Ein Upgrade auf Ko-fi Gold entfernt die 5 % NICHT rückwirkend bei bestehenden älteren Stripe-Abos.",
        "Wenn Sie nur einmalige Trinkgelder erhalten, deaktivieren Sie Standard statt $12/Monat für Gold zu zahlen.",
      ],
      bestFor:
        "Künstler, Indie-Devs, Autoren und Streamer mit Trinkgeldern, Aufträgen und PayPal-/Stripe-Shop.",
      faqs: [
        {
          question: "Ab wann lohnt sich Ko-fi Gold ($12/Monat)?",
          answer:
            "Sobald gebührenpflichtige Verkäufe (Shop, Aufträge, Abos) über $240/Monat liegen ($240 × 5 % = $12), spart Gold jeden Monat bares Geld.",
        },
        {
          question: "Warum berechnet Ko-fi 5 % auf einmalige Spenden?",
          answer:
            "Bei neuen Konten ist der Standard/Contributor-Modus (5 % auf alles) ab Werk aktiviert – einfach in den Zahlungseinstellungen abschalten.",
        },
      ],
    },
    patreon: {
      category: "Abos & Spenden",
      headlineRate: "10 % Standard (+ 2,9 % + $0,30)",
      seoTitle: "Patreon Gebührenrechner: 10 % Standard, Legacy & iOS-Gebühr",
      seoDescription:
        "Berechnen Sie Ihre Patreon-Auszahlung unter 10 % Standard, Legacy-Tarifen (5 %/8 %/11 %), Mikrozahlungen (≤$3) und Apple-iOS-In-App-Abzügen.",
      heroSummary:
        "Berechnen Sie Creator-Auszahlungen mit Patreons 10-%-Standard-Tarif (oder Legacy 5 %/8 %/11 % inkl. ≤$3-Mikrozahlung) und iOS-App-Provisionen.",
      feeHighlights: [
        "Creator seit 4. August 2025 starten automatisch im einheitlichen 10-%-Standard-Tarif.",
        "Durchgängig veröffentlichte Bestandskonten behalten Legacy-Konditionen (Founders 5 %, Pro 8 %, Pro + Merch 11 %).",
        "Nur Legacy-Tarife: Beiträge bis $3 nutzen Mikrozahlung (5 % + $0,10); der 10-%-Standardtarif nutzt auch bei ≤ $3 regulär 2,9 % + $0,30.",
      ],
      formulaSummary: [
        "Standard-Tarif (>$3, US-Karte) = Preis × 10 % + Preis × 2,9 % + $0,30 = 12,9 % + $0,30",
        "Standard (≤$3) = 12,9 % + $0,30 · Legacy-Mikrozahlung (≤$3) = Legacy-% + 5 % + $0,10",
      ],
      hiddenFeeWarnings: [
        "Apple-iOS-In-App-Mitgliedschaften verlieren 30 % an Apple, sofern Sie Fans nicht ins Web leiten oder iOS-Preisanpassung nutzen.",
        "Auszahlungsgebühren (PayPal, Payoneer, Überweisung) variieren zusätzlich je Land.",
      ],
      bestFor:
        "Podcaster, YouTuber, Künstler und Fan-Communities mit mehrstufigen Mitgliedschaften.",
      faqs: [
        {
          question: "Wie hoch ist Patreons Gebühr für neue Creator?",
          answer:
            "Im 10-%-Standardtarif gelten 10 % plus reguläre Abwicklung (2,9 % + $0,30 im US-Web). Nur Legacy-Tarife behalten 5 % + $0,10 bis $3.",
        },
        {
          question: "Zahlen ältere Patreon-Konten weiterhin 5 % oder 8 %?",
          answer:
            "Ja, Konten mit durchgehender Veröffentlichung vor dem 4. August 2025 behalten Legacy Founders (5 %), Pro (8 %) oder Pro + Merch (11 %).",
        },
        {
          question: "Ist Patreon günstiger als Substack?",
          answer:
            "Bei Web-Karten liegt Patreon Standard (12,9 % + $0,30) um 0,7 % unter Substack (13,6 % + $0,30), da Substack Stripe Billing weitergibt.",
        },
      ],
    },
    substack: {
      category: "Abos & Spenden",
      headlineRate: "13,6 % + $0,30 (Web) / bis 40 % iOS",
      seoTitle: "Substack Gebührenrechner: Echte 13,6 % + $0,30 Web & iOS-Abzug",
      seoDescription:
        "Berechnen Sie Ihren Nettoertrag bei Substack nach 10 % Plattform, Stripe 2,9 % + $0,30, Stripe Billing 0,7 % und optionalen 15 %–30 % Apple iOS Gebühren.",
      heroSummary:
        "Decken Sie Substacks reale 13,6 % + $0,30 im Web auf (inkl. 0,7 % Stripe Billing) und vergleichen Sie Monats-, Jahres- und iOS-In-App-Erträge.",
      feeHighlights: [
        "Im Web fallen 10 % (Substack) + 2,9 % + $0,30 (Stripe) + 0,7 % (Stripe Billing) = 13,6 % + $0,30 bei US-Karten an.",
        "iOS-In-App-Abos kosten zusätzlich Apples 15 % (Small Business) bzw. 30 %, falls nicht im Web gebucht wird.",
        "Der Umstieg von $5/Monat auf $50/Jahr reduziert die $0,30 Fixgebühr auf ein Zwölftel.",
      ],
      formulaSummary: [
        "US-Web-Kartenabo = Preis × (10 % + 2,9 % + 0,7 %) + $0,30 = 13,6 % + $0,30",
        "Internationales Web-Abo = 15,1 % + $0,30",
        "Apple iOS In-App = Apple-Anteil (15 % oder 30 %) + 10 % Substack",
      ],
      hiddenFeeWarnings: [
        "Viele Autoren übersehen die 0,7 % für Stripe Billing – im Web zahlen Sie 13,6 % + $0,30 statt 12,9 % + $0,30.",
        "Bei $5/Monat frisst allein die Fixgebühr ($0,30) 6 % (19,6 % gesamt). Jahrespläne steigern die Marge sofort.",
      ],
      bestFor:
        "Newsletter-Autoren, die über Substack Notes und Empfehlungen ihre ersten 1.000 zahlenden Abonnenten gewinnen.",
      faqs: [
        {
          question: "Wie hoch ist der exakte Substack-Gebührensatz?",
          answer:
            "Bei US-Web-Karten insgesamt 13,6 % + $0,30: 10 % Substack + 2,9 % + $0,30 Stripe + 0,7 % Stripe Billing.",
        },
        {
          question: "Wie viel bleibt bei einem $5/Monat-Abo auf Substack übrig?",
          answer:
            "Von $5 bleiben nach $0,98 Gebühr (19,6 %) genau $4,02. Bei $50/Jahr sinkt die Gebühr auf $7,10 (14,2 %) – $4,66 Ersparnis pro Leser/Jahr.",
        },
        {
          question: "Verlangt Substack Gebühren für kostenlose Newsletter?",
          answer: "Nein, kostenlose Newsletter sind komplett gratis bei unbegrenzten Abonnenten.",
        },
      ],
    },
    stripe: {
      category: "Direkt-Anbieter",
      headlineRate: "2,9 % + $0,30 (+ Billing / Tax / Intl)",
      seoTitle: "Stripe Gebührenrechner: Inland, Ausland, Billing & Rückwärtspreis",
      seoDescription:
        "Berechnen Sie exakte Stripe-Auszahlungen und Zielpreise inkl. 2,9 % + $0,30 Basis, +1,5 % Ausland, +1,0 % FX, +0,7 % Billing und +0,5 % Stripe Tax.",
      heroSummary:
        "Die direkte Verarbeitungs-Referenz ab 2,9 % + $0,30 mit Schaltern für Auslandskarten, FX, Stripe Billing, Stripe Tax und US ACH.",
      feeHighlights: [
        "US-Inlandskarten kosten standardmäßig 2,9 % + $0,30 ohne Monatsgebühr.",
        "Add-ons addieren sich: +1,5 % Ausland, +1,0 % Währungsumrechnung, +0,7 % Stripe Billing und +0,5 % Stripe Tax Basic.",
        "Direktes Stripe ist kein MoR – Steuerregistrierung und -meldungen bleiben in Ihrer Hand.",
      ],
      formulaSummary: [
        "US-Inlandskarte = Preis × 2,9 % + $0,30",
        "Internationales SaaS (Billing + Tax) = Preis × (2,9 % + 1,5 % + 0,7 % + 0,5 %) + $0,30 = 5,6 % + $0,30",
      ],
      hiddenFeeWarnings: [
        "Mit Ausland (+1,5 %), FX (+1,0 %), Billing (+0,7 %) und Tax (+0,5 %) steigt Stripe auf 6,6 % + $0,30 – teurer als Paddle/Creem und ohne Steuerabführung.",
        "Streitfälle kosten $15 Chargeback-Gebühr.",
      ],
      bestFor:
        "Etablierte SaaS-Unternehmen mit eigener Gesellschaft und Steuerbuchhaltung, die niedrigste US-Kartenkosten suchen.",
      faqs: [
        {
          question: "Was kostet Stripe real für internationale SaaS-Abos?",
          answer:
            "2,9 % + $0,30 Basis plus +1,5 % Ausland plus +0,7 % Stripe Billing ergeben 5,1 % + $0,30 (ggf. +1,0 % bei Währungsumrechnung).",
        },
        {
          question: "Wie viel muss ich über Stripe berechnen, um $100 netto zu erhalten?",
          answer:
            "Bei US-Inlandskarten (2,9 % + $0,30) genau $103,30, damit nach $3,30 Gebühr exakt $100,00 ankommen.",
        },
        {
          question: "Führt Stripe EU-MwSt. wie Paddle ab?",
          answer:
            "Nein. Stripe Tax (+0,5 %) berechnet nur die Steuer; Registrierung und Abführung bleiben rechtlich bei Ihnen.",
        },
      ],
    },
    paypal: {
      category: "Direkt-Anbieter",
      headlineRate: "3,49 % + $0,49 (Checkout) / 2,89 %+$0,29",
      seoTitle: "PayPal Gebührenrechner: Händler, Karte, Ausland & Zielpreis",
      seoDescription:
        "Berechnen Sie PayPal-Händlergebühren über Checkout (3,49 % + $0,49), Standard-Karte (2,99 % + $0,49) und Advanced (2,89 % + $0,29) inkl. +1,5 % Ausland & FX.",
      heroSummary:
        "Berechnen Sie PayPal-Händlergebühren über Checkout (3,49 % + $0,49), Standard-Karte (2,99 % + $0,49) und Advanced (2,89 % + $0,29) plus Auslandsaufschlag.",
      feeHighlights: [
        "US PayPal Checkout liegt bei 3,49 % + $0,49; Standard-Kredit-/Debitkarte bei 2,99 % + $0,49.",
        "Mit freigeschaltetem PayPal Advanced Card Checkout sinkt der US-Satz auf 2,89 % + $0,29.",
        "Grenzüberschreitende Zahlungen kosten +1,50 % und Währungswechsel meist 3 %–4 % FX-Spanne.",
      ],
      formulaSummary: [
        "PayPal Checkout (US) = Preis × 3,49 % + $0,49",
        "PayPal Checkout International = Preis × (3,49 % + 1,50 %) + $0,49 = 4,99 % + $0,49",
        "Advanced Card Checkout (US) = Preis × 2,89 % + $0,29",
      ],
      hiddenFeeWarnings: [
        "PayPals Währungsspanne (3 %–4 % über Interbank) zählt zu den höchsten versteckten Kosten bei Auslandszahlungen.",
        "Bei Rückerstattungen werden Ursprungsgebühren nicht erstattet; Chargebacks kosten $15.",
      ],
      bestFor:
        "Freelancer, Agenturen und internationale Shops, deren Käufer bevorzugt per PayPal-Guthaben zahlen.",
      faqs: [
        {
          question: "Wie viel behält PayPal bei einer $100-Geschäftszahlung ein?",
          answer:
            "Bei US-PayPal-Checkout (3,49 % + $0,49) $3,98 – Sie erhalten $96,02. Aus dem Ausland (+1,5 %) sind es $5,48.",
        },
        {
          question: "Wie bekomme ich den günstigeren Satz von 2,89 % + $0,29 bei PayPal?",
          answer:
            "Beantragen Sie PayPal Advanced Credit and Debit Card Payments im Business-Konto – günstiger als Stripes 2,9 % + $0,30.",
        },
        {
          question: "Wie viel muss ich über PayPal verlangen für $100 netto?",
          answer:
            "Im US-Standard-Checkout (3,49 % + $0,49) stellen Sie $104,13 in Rechnung, um exakt $100,00 netto zu behalten.",
        },
      ],
    },
  },
  comparisons: {
    "creem-vs-paddle": {
      title: "Creem vs. Paddle Vergleich",
      seoTitle: "Creem vs. Paddle Gebührenrechner: 3,9 % vs. 5 % MoR",
      seoDescription:
        "Vergleichen Sie Creem (3,9 % + $0,40 + Auszahlung) mit Paddle (5 % + $0,50 all-in) für den maximalen jährlichen MoR-Nettogewinn.",
      heroSummary:
        "Beide bieten pauschales MoR-Pricing ohne Auslands- oder Abo-Aufschlag – vergleichen Sie Creems 3,9 % + $0,40 (+ Auszahlung) direkt mit Paddles 5 % + $0,50.",
      verdictSummary:
        "An der Kasse spart Creem (3,9 % + $0,40) pro Order 1,1 % + $0,10 gegenüber Paddle (5 % + $0,50). Selbst mit 1 % Bankauszahlungsgebühr (min. $7) bleibt Creem ab ca. $700/Monat meist vorn, während Paddle bei B2B-Rechnungen und PayPal punktet.",
      keyDifferences: [
        { topic: "MoR-Basisrate", left: "3,9 % + $0,40 all-in", right: "5,0 % + $0,50 all-in" },
        { topic: "Auslands- & Abo-Aufschlag", left: "$0 extra (inklusive)", right: "$0 extra (inklusive)" },
        { topic: "Bankauszahlung", left: "1 % (Minimum $7)", right: "USD gratis (FX 1,5–3 %)" },
        { topic: "Krypto / USDC", left: "2 % Polygon USDC", right: "Nicht unterstützt" },
        { topic: "Globale Steuern (MoR)", left: "Inklusive", right: "Inklusive" },
      ],
      whenToPickLeft: [
        "Indie-SaaS oder KI-App mit Wunsch nach schnell genehmigtem MoR unter 5 %.",
        "USDC-Auszahlungen oder integrierte Affiliate-/Split-Funktionen gewünscht.",
      ],
      whenToPickRight: [
        "B2B-SaaS mit Bedarf an PayPal, Firmenrechnungen und bewährter globaler Compliance.",
        "Direktes USD-Konto (Wise/Mercury) ohne Bankauszahlungsgebühr.",
      ],
      faqs: [
        {
          question: "Ist Creem trotz 1 % Auszahlungsgebühr günstiger als Paddle?",
          answer:
            "Ab über $700/Monat meist ja (~4,86 % + $0,40 effektiv vs. 5,0 % + $0,50 bei Paddle).",
        },
        {
          question: "Sind beide vollwertige Merchants of Record?",
          answer: "Ja, beide übernehmen EU-VAT, UK-VAT, GST und US-Sales-Tax.",
        },
      ],
    },
    "dodo-payments-vs-lemon-squeezy": {
      title: "Dodo Payments vs. Lemon Squeezy Vergleich",
      seoTitle: "Dodo Payments vs. Lemon Squeezy: Migrations-Ersparnis vor März 2027",
      seoDescription:
        "Vergleichen Sie Dodo Payments (4 % + $0,40) mit dem zum 31. März 2027 auslaufenden Lemon Squeezy (5 % + $0,50) bei Karten, Ausland, Abos und PayPal.",
      heroSummary:
        "Lemon Squeezy schließt am 31.03.2027 – vergleichen Sie Ihre bisherige 5-%-+$0,50-Basis direkt mit dem Wechsel zu Dodo Payments (4 % + $0,40).",
      verdictSummary:
        "Da Lemon Squeezy seit dem 16.11.2026 keine neuen Shops mehr annimmt und am 31.03.2027 alle Zahlungen und Abos ohne Verlängerung beendet, dient dieser Vergleich Bestandsshops beim Umstieg auf Dodo Payments: Bei Kartenzahlungen spart Dodo (4 % + $0,40 Basis) 1 % + $0,10 je Verkauf; nur bei PayPal liegt Dodos Aufschlag höher (+3,0 % statt bisher +1,5 %).",
      keyDifferences: [
        { topic: "Plattformstatus (2027)", left: "Aktiver MoR (offen für Migration)", right: "Geschlossen · Auslauf 2027-03-31" },
        { topic: "MoR-Basis (US-Karte)", left: "4,0 % + $0,40", right: "5,0 % + $0,50 (Ausstiegs-Benchmark)" },
        { topic: "Auslandskarten-Aufschlag", left: "+1,5 % (5,5 % + $0,40)", right: "+1,5 % (6,5 % + $0,50)" },
        { topic: "Abo-Aufschlag", left: "+0,5 %", right: "+0,5 %" },
        { topic: "PayPal-Aufschlag", left: "+3,0 %", right: "+1,5 %" },
        { topic: "Auszahlungen", left: "Gratis ab $1.000 ($5 darunter)", right: "Variabel (~1,5 % FX)" },
      ],
      whenToPickLeft: [
        "Sie migrieren vor dem 31.03.2027 von Lemon Squeezy und möchten bei Karten/Apple/Google Pay 1 % + $0,10 je Order sparen.",
        "Sie suchen einen aktiven MoR mit schnellem Onboarding und lokalen Zahlungsmethoden.",
      ],
      whenToPickRight: [
        "Seit 16.11.2026 für neue Shops geschlossen; alle Zahlungen und Abos stoppen am 31.03.2027 ohne Aufschub.",
        "Dient hier rein als Vergleichsbasis für Bestandskunden vor dem Wechsel zu Dodo Payments, Paddle, Polar, Creem oder Stripe Managed Payments.",
      ],
      faqs: [
        {
          question: "Wann beendet Lemon Squeezy Zahlungen und Abo-Verlängerungen?",
          answer:
            "Laut docs.lemonsqueezy.com/migration wurden Neuregistrierungen am 16.11.2026 gestoppt, das Migrationstool zu Stripe Managed Payments erschien am 02.12.2026, empfohlener Start ist Mitte Januar 2027 (~8 Wochen), und am 31.03.2027 stoppen alle Zahlungen und Abos ohne Verlängerung.",
        },
        {
          question: "Wie viel spart der Wechsel von Lemon Squeezy zu Dodo Payments vor dem 31.03.2027?",
          answer:
            "Bei 100 $29-Kartenabos ($2.900/Monat) spart Dodo Payments $39/Monat ($468/Jahr) im In- und Ausland. Bei hohem PayPal-Anteil prüfen Sie zusätzlich Paddle (pauschal 5 % + $0,50).",
        },
        {
          question: "Ist PayPal bei Dodo Payments teurer als bisher bei Lemon Squeezy?",
          answer:
            "Ja, Dodo berechnet +3,0 % für PayPal (7,0 % + $0,40) gegenüber bisher +1,5 % (6,5 % + $0,50). Für PayPal-lastige Shops ist Paddle (5 % + $0,50 all-in) oft günstiger.",
        },
        {
          question: "Können neue SaaS-Shops noch Lemon Squeezy wählen?",
          answer: "Nein, Neuregistrierungen endeten am 16.11.2026. Nutzen Sie aktive Anbieter wie Dodo Payments, Paddle, Polar.sh oder Creem.",
        },
      ],
    },
    "lemon-squeezy-vs-paddle": {
      title: "Lemon Squeezy vs. Paddle Vergleich",
      seoTitle: "Lemon Squeezy vs. Paddle: Migrations-Ersparnis vor März 2027",
      seoDescription:
        "Vergleichen Sie das zum 31. März 2027 auslaufende Lemon Squeezy mit Paddles pauschalen 5 % + $0,50 bei Auslands-, PayPal- und Abo-Umsätzen.",
      heroSummary:
        "Lemon Squeezy beendet am 31.03.2027 alle Zahlungen & Abos – berechnen Sie Ihre Ersparnis beim Wechsel zu Paddles All-in-Rate (5 % + $0,50).",
      verdictSummary:
        "Lemon Squeezy schloss Neuregistrierungen am 16.11.2026 und stoppt alle Transaktionen und Abo-Verlängerungen am 31.03.2027 ohne Fristverlängerung. Bestandsshops zahlen bei Paddle für US-Einmalkäufe denselben Satz (5 % + $0,50) und sparen bei Auslandskarten, PayPal und Abos meist 2 % bis 3,5 % Bruttoumsatz.",
      keyDifferences: [
        { topic: "Plattformstatus (2027)", left: "Geschlossen · Auslauf 2027-03-31", right: "Aktiver MoR (offen für Migration)" },
        { topic: "Basis-MoR-Tarif", left: "5 % + $0,50 (Ausstiegs-Benchmark)", right: "5 % + $0,50" },
        { topic: "Auslandskarte", left: "+1,5 % Aufschlag", right: "$0 extra (inklusive)" },
        { topic: "PayPal Checkout", left: "+1,5 % Aufschlag", right: "$0 extra (inklusive)" },
        { topic: "Abo-Verlängerung", left: "+0,5 % Aufschlag", right: "$0 extra (inklusive)" },
        { topic: "Nicht-USD-FX", left: "Variabel (~1,5 %)", right: "1,5 %–3 % falls nicht USD" },
        { topic: "Globale Steuern (MoR)", left: "Nur bis 2027-03-31", right: "Inklusive (fortlaufend)" },
      ],
      whenToPickLeft: [
        "Seit 16.11.2026 keine neuen Shops mehr; alle Zahlungen und Abos enden am 31.03.2027 ohne Aufschub.",
        "Nur als aktueller Kosten-Benchmark vor dem Umzug (Start bis Mitte Januar 2027 empfohlen) zu Paddle oder Stripe Managed Payments.",
      ],
      whenToPickRight: [
        "Sie migrieren vor dem 31.03.2027 einen bestehenden Lemon-Squeezy-Shop mit Abos, Auslandskarten oder PayPal.",
        "Sie möchten einen aktiven globalen MoR mit pauschalen 5 % + $0,50 (USD) ohne Auslands- oder Abo-Aufschläge.",
      ],
      faqs: [
        {
          question: "Wann stoppt Lemon Squeezy Zahlungen und laufende Abos?",
          answer:
            "Laut docs.lemonsqueezy.com/migration wurden Neuanmeldungen am 16.11.2026 geschlossen, das Stripe-Managed-Payments-Migrationstool erschien am 02.12.2026, empfohlener Start ist Mitte Januar 2027 (~8 Wochen), und am 31.03.2027 enden alle Transaktionen und Abo-Verlängerungen ohne Verlängerung.",
        },
        {
          question: "Wie viel spart die Migration von Lemon Squeezy zu Paddle vor dem 31.03.2027?",
          answer:
            "Bei US-Einmalkäufen bleibt die Gebühr identisch (5 % + $0,50). Bei Auslandsabos sinkt sie von 7,0 % + $0,50 auf 5 % + $0,50 (2 % Ersparnis, z. B. $1.200/Jahr bei $5.000/Monat), bei internationalen PayPal-Abos sogar um 3,5 %.",
        },
        {
          question: "Bleibt der volle MoR-Steuerschutz beim Wechsel zu Paddle erhalten?",
          answer: "Ja, Paddle übernimmt weiterhin EU-MwSt., UK-VAT, GST und US-Sales-Tax als vollwertiger Merchant of Record.",
        },
        {
          question: "Paddle oder das offizielle Stripe-Managed-Payments-Tool wählen?",
          answer:
            "Stripe Managed Payments (app.lemonsqueezy.com/migration) steht nur berechtigten Regionen und Geschäftsmodellen offen. Wenn Sie nicht berechtigt sind oder Paddles All-in-Rate von 5 % + $0,50 inklusive PayPal und B2B-Rechnungen bevorzugen, ist Paddle eine Top-Alternative.",
        },
      ],
    },
    "polar-vs-paddle": {
      title: "Polar.sh vs. Paddle Vergleich",
      seoTitle: "Polar.sh vs. Paddle: Stufentarife & Break-Even im Vergleich",
      seoDescription:
        "Vergleichen Sie Polar.sh (Starter, Pro, Growth, Scale) gegen Paddles 5 % + $0,50 bei US- und internationalen SaaS-Käufern.",
      heroSummary:
        "Vergleichen Sie die Polar.sh-Staffeln mit Paddles pauschalen 5 % + $0,50 inklusive Auslandsaufschlägen und Break-Even-Schwelle.",
      verdictSummary:
        "Bei US-lastigem SaaS ab ~$1.500/Monat ist Polar Pro ($20 + 3,8 % + $0,40) günstiger als Paddle (5 % + $0,50). Überwiegen Nicht-US-Karten (+1,5 % bei Polar), liegt Paddle oft vorn.",
      keyDifferences: [
        { topic: "Einstiegstarif ($0)", left: "5,0 % + $0,50 (Starter)", right: "5,0 % + $0,50" },
        { topic: "Volumenstufen", left: "Pro 3,8 % · Growth 3,6 % · Scale 3,4 %", right: "Enterprise-Verhandlung" },
        { topic: "Auslandskarten", left: "+1,5 % Aufschlag", right: "$0 extra (inklusive)" },
        { topic: "Abo-Aufschlag", left: "0 % (inklusive)", right: "0 % (inklusive)" },
        { topic: "Merchant of Record", left: "Voller MoR", right: "Voller MoR" },
      ],
      whenToPickLeft: [
        "DevTools, KI-Apps oder Open-Source mit vorwiegend US-Karten über $1.500/Monat.",
        "Transparente Self-Serve-Stufen bis 3,4 % + $0,30 gewünscht.",
      ],
      whenToPickRight: [
        "Hoher Nicht-US- oder PayPal-Anteil bei Ihren Käufern.",
        "Ein einziger 5-%-+$0,50-Satz ohne Auslandsaufschlag bevorzugt.",
      ],
      faqs: [
        {
          question: "Ab welchem Umsatz ist Polar Pro günstiger als Paddle?",
          answer:
            "Bei US-Karten ab ca. $1.379–$1.650 Monatsumsatz.",
        },
        {
          question: "Berechnet Polar Aufschläge für internationale Käufer?",
          answer:
            "Ja, +1,5 % auf Nicht-US-Karten; bei Paddle sind Auslandskarten bereits in 5 % + $0,50 enthalten.",
        },
      ],
    },
    "gumroad-vs-lemon-squeezy": {
      title: "Gumroad vs. Lemon Squeezy Vergleich",
      seoTitle: "Gumroad vs. Lemon Squeezy: Migrationskosten vor März 2027 berechnen",
      seoDescription:
        "Vergleichen Sie Gumroad (12,9 % + $0,80 direkt / 30 % Discover) mit dem zum 31. März 2027 auslaufenden Lemon Squeezy (5 % + $0,50) für Ihre Ausstiegskalkulation.",
      heroSummary:
        "Lemon Squeezy schließt am 31.03.2027 – berechnen Sie den Gebührenunterschied vor einem möglichen Wechsel zu Gumroad gegenüber günstigeren Alternativen.",
      verdictSummary:
        "Obwohl Lemon Squeezy historisch 5,9 %–7,9 % günstiger als Gumroad Direkt war, wurden Neuregistrierungen am 16.11.2026 geschlossen und der Betrieb endet am 31.03.2027 ohne Verlängerung. Ein Umzug bestehender Lemon-Squeezy-Shops zu Gumroad erhöht die Gebühren spürbar – vergleichen Sie daher vorab auch Paddle, Dodo Payments, Payhip, Creem und Polar.",
      keyDifferences: [
        { topic: "Plattformstatus (2027)", left: "Aktiver MoR-Storefront", right: "Geschlossen · Auslauf 2027-03-31" },
        { topic: "US-Direktkauf Karte", left: "12,9 % + $0,80", right: "5,0 % + $0,50 (Ausstiegs-Benchmark)" },
        { topic: "Auslandskarte", left: "~14,4 % + $0,80", right: "6,5 % + $0,50" },
        { topic: "Marktplatz-Traffic", left: "Discover integriert (30 %)", right: "Kein Marktplatz" },
        { topic: "Volumenrabatt", left: "5 %+$0,50 ab $20k/Monat", right: "Endet am 2027-03-31" },
        { topic: "Steuern / VAT (MoR)", left: "Inklusive (fortlaufend)", right: "Nur bis 2027-03-31" },
      ],
      whenToPickLeft: [
        "Sie suchen einen aktiven MoR-Shop mit minimalem Setup und organischem Gumroad-Discover-Traffic.",
        "Sie möchten kleine digitale Produkte schnell umziehen und nehmen höhere Direktgebühren in Kauf.",
      ],
      whenToPickRight: [
        "Seit 16.11.2026 keine neuen Shops mehr; alle Zahlungen und Abos enden am 31.03.2027 ohne Aufschub.",
        "Nur noch Vergleichsbasis für Bestandskunden – für niedrigere Gebühren als Gumroad vergleichen Sie Paddle, Dodo, Payhip, Creem oder Polar.",
      ],
      faqs: [
        {
          question: "Wann stoppt Lemon Squeezy Zahlungen und Abo-Verlängerungen?",
          answer:
            "Laut docs.lemonsqueezy.com/migration wurden Neuregistrierungen am 16.11.2026 geschlossen, das Stripe-Managed-Payments-Tool erschien am 02.12.2026, empfohlener Start ist Mitte Januar 2027 (~8 Wochen), und am 31.03.2027 stoppen alle Transaktionen und Abos ohne Verlängerung.",
        },
        {
          question: "Wie viel teurer wird ein Wechsel von Lemon Squeezy zu Gumroad?",
          answer:
            "Bei 70 US-Direktkäufen zu $29 ($2.030/Monat) zieht Gumroad $317,87 statt bisher $136,50 ab – also $181,37/Monat ($2.176/Jahr) mehr. Vergleichen Sie alternativ Paddle (5 % + $0,50), Dodo (4 % + $0,40) oder Payhip (Free 5 % + Karte / Plus $29 + 2 % + Karte).",
        },
        {
          question: "Kann man noch von Gumroad zu Lemon Squeezy wechseln?",
          answer: "Nein, Neuregistrierungen sind seit 16.11.2026 geschlossen. Nutzen Sie stattdessen Payhip, Paddle, Dodo Payments, Polar.sh oder Creem.",
        },
        {
          question: "Erledigen beide die EU-MwSt. automatisch?",
          answer: "Beide agieren als MoR, doch Lemon Squeezy stellt den Betrieb am 31.03.2027 ein; Gumroad, Paddle, Dodo, Polar und Creem bleiben aktiv.",
        },
      ],
    },
    "stan-store-vs-gumroad": {
      title: "Stan Store vs. Gumroad Vergleich",
      seoTitle: "Stan Store vs. Gumroad: $29/Monat Break-Even Rechner",
      seoDescription:
        "Vergleichen Sie Stan Store ($29/Monat + 0 % + Stripe) mit Gumroad ($0 + 10 % + $0,50 + Stripe) und finden Sie den exakten Kipppunkt.",
      heroSummary:
        "$29/Monat Fixpreis + 0 % Provision vs. $0 + 10 % + $0,50 je Verkauf – sehen Sie Ihren genauen Break-Even.",
      verdictSummary:
        "Unter ~$250–$290/Monat gewinnt Gumroad dank $0 Grundgebühr. Darüber zieht Stan Store mit 0 % Provision steil davon und spart über $1.100/Jahr bei $1.200/Monat.",
      keyDifferences: [
        { topic: "Monatlicher Fixpreis", left: "$29/Monat Creator ($99 Pro)", right: "$0/Monat" },
        { topic: "Plattformprovision", left: "0 % in allen Plänen", right: "10 % + $0,50 (30 % Discover)" },
        { topic: "Zahlungsabwicklung", left: "Stripe 2,9 % + $0,30 / PayPal", right: "Karte 2,9 % + $0,30 / PayPal" },
        { topic: "Globale Steuern (MoR)", left: "Selbst verwaltet", right: "Inklusive (MoR)" },
        { topic: "Stärkster Kanal", left: "TikTok / IG Link-in-Bio", right: "Start ohne Fixkosten + Discover" },
      ],
      whenToPickLeft: [
        "Über $300/Monat Umsatz über Instagram, TikTok oder YouTube bei 0 % Provision.",
        "Mobile-Checkout, Kalenderbuchung und Upsells aus einer Hand gewünscht.",
      ],
      whenToPickRight: [
        "Validierung unter $250/Monat ohne laufende Fixkosten.",
        "Automatische EU-MwSt.-Abwicklung via MoR gewünscht.",
      ],
      faqs: [
        {
          question: "Ab welchem Monatsumsatz ist Stan Store günstiger als Gumroad?",
          answer:
            "Ab ca. $250–$290/Monat. Bei zehn $29-Verkäufen ($290) kostet Gumroads Extra-Provision $34 – mehr als Stan Creator ($29/Monat).",
        },
        {
          question: "Kümmert sich Stan Store wie Gumroad um Steuern?",
          answer: "Nein, bei Stan Store läuft die Steuerpflicht über Ihr eigenes Stripe/PayPal.",
        },
      ],
    },
    "gumroad-vs-payhip": {
      title: "Gumroad vs. Payhip Vergleich",
      seoTitle: "Gumroad vs. Payhip Rechner: Free vs. Plus vs. Pro",
      seoDescription:
        "Vergleichen Sie Gumroad mit Payhip Free (5 %), Plus ($29 + 2 %) und Pro ($99 + 0 %) plus Stripe/PayPal.",
      heroSummary:
        "Sehen Sie, wie stark Ihr Netto beim Wechsel von Gumroad Direkt zu Payhip Free, Plus oder Pro sofort steigt.",
      verdictSummary:
        "Bei eigenem Traffic gewinnt Payhip auf jeder Umsatzstufe: Payhip Free spart ab dem ersten Verkauf 5 % + $0,50, und Plus ($29/Monat) senkt die Gebühr ab $967/Monat weiter.",
      keyDifferences: [
        { topic: "Gratis-Tarif (US-Karte)", left: "12,9 % + $0,80", right: "7,9 % + $0,30 (5 % + Stripe)" },
        { topic: "Bezahl-Tarife", left: "Keine (Rabatt ab $20k)", right: "Plus $29 (2 %) · Pro $99 (0 %)" },
        { topic: "Auszahlungstempo", left: "Wöchentlich / geplant", right: "Sofort via Stripe/PayPal" },
        { topic: "Marktplatz-Traffic", left: "Gumroad Discover (30 %)", right: "Kein Marktplatz" },
      ],
      whenToPickLeft: [
        "Sie erzielen regelmäßig organische Käufe über Gumroad Discover.",
        "Volle MoR-Steuerabdeckung ohne eigenes Stripe/PayPal gewünscht.",
      ],
      whenToPickRight: [
        "Sie bringen eigene Käufer und wollen Sofortauszahlung bei viel geringerer Gebühr.",
        "Über $1.000/Monat mit planbarem Plus- oder Pro-Paket.",
      ],
      faqs: [
        {
          question: "Ist Payhip selbst kostenlos günstiger als Gumroad?",
          answer:
            "Ja: Payhip Free (7,9 % + $0,30 mit Stripe) vs. Gumroad Direkt (12,9 % + $0,80).",
        },
        {
          question: "Braucht man für Payhip ein Stripe- oder PayPal-Konto?",
          answer:
            "Ja, Payhip bindet Ihr eigenes Stripe oder PayPal direkt für sofortige Gutschriften an.",
        },
      ],
    },
    "buy-me-a-coffee-vs-kofi": {
      title: "Buy Me a Coffee vs. Ko-fi Vergleich",
      seoTitle: "Buy Me a Coffee vs. Ko-fi: Tipps, Gold & PayPal",
      seoDescription:
        "Vergleichen Sie Buy Me a Coffee (5 % + Stripe + 0,5 %, kein PayPal) mit Ko-fi (0 % Tipps, 5 % Shop, $12 Gold, Stripe & PayPal).",
      heroSummary:
        "Vergleichen Sie Buy Me a Coffees 8,4 % + $0,30 (nur Stripe) gegen Ko-fis 0 % Einzel-Tipps, PayPal-Unterstützung und $12-Gold-Deckel.",
      verdictSummary:
        "Ko-fi gewinnt fast immer: 0 % Plattformgebühr auf Einzel-Tipps (ohne Standard-Modus), $12-Deckel mit Gold ab $240/Monat und PayPal-Support.",
      keyDifferences: [
        { topic: "Plattformgebühr (Tipps)", left: "5 % pauschal", right: "0 % (Standard AUS)" },
        { topic: "Shop / Mitgliedschaften", left: "5 % pauschal", right: "5 % Free · 0 % Gold ($12)" },
        { topic: "Stripe-Auszahlungsgebühr", left: "+0,5 % Aufschlag", right: "$0 extra" },
        { topic: "PayPal-Unterstützung", left: "Nicht unterstützt", right: "Unterstützt (Stripe + PayPal)" },
        { topic: "Unterstützer zahlt Karte", left: "Integrierter Schalter", right: "Nicht integriert" },
      ],
      whenToPickLeft: [
        "Minimalistische Tipp-Seite gewünscht und Unterstützer übernehmen Kartengebühren.",
        "Publikum zahlt per Apple Pay / Karte ohne PayPal-Bedarf.",
      ],
      whenToPickRight: [
        "0 % Plattformgebühr auf Spenden oder über $240/Monat Shop/Abo-Umsatz.",
        "Käufer nutzen PayPal oder Sie befinden sich außerhalb von Stripe-Ländern.",
      ],
      faqs: [
        {
          question: "Warum schlägt Ko-fi Buy Me a Coffee bei den Standardgebühren?",
          answer:
            "BMAC nimmt 8,4 % + $0,30 inkl. 0,5 % Auszahlungsgebühr. Ko-fi nimmt 0 % auf Einzel-Tipps und deckelt alles andere per Gold bei $12/Monat.",
        },
        {
          question: "Wer unterstützt PayPal?",
          answer: "Nur Ko-fi unterstützt PayPal; Buy Me a Coffee läuft ausschließlich über Stripe.",
        },
      ],
    },
    "substack-vs-patreon": {
      title: "Substack vs. Patreon Vergleich",
      seoTitle: "Substack vs. Patreon Rechner: Echter Creator-Ertrag",
      seoDescription:
        "Vergleichen Sie Substack (13,6 % + $0,30 Web) vs. Patreon (12,9 % + $0,30 Standard oder 5 %–8 % Legacy) bei Monats-, Jahres- und iOS-Abos.",
      heroSummary:
        "Beide nehmen 10 % bei neuen Creatorn – sehen Sie, wie 0,7 % Stripe Billing, Legacy-Patreon-Stufen und iOS-Gebühren das Ergebnis verschieben.",
      verdictSummary:
        "Bei Web-Karten spart Patreon Standard (12,9 % + $0,30) gegenüber Substack (13,6 % + $0,30) 0,7 %, da Substack Stripe Billing weitergibt. Legacy-Patreon-Konten (5 %–8 %) sparen noch deutlich mehr.",
      keyDifferences: [
        { topic: "Plattformgebühr (Neu)", left: "10 %", right: "10 % Standard (ab Aug. 2025)" },
        { topic: "Web-Kartenabwicklung", left: "2,9 % + $0,30 + 0,7 % Billing", right: "2,9 % + $0,30 (Legacy 5 %+$0,10 ≤$3)" },
        { topic: "Gesamtsatz US-Web", left: "13,6 % + $0,30", right: "12,9 % + $0,30" },
        { topic: "Wachstumshebel", left: "Notes & Newsletter-Empfehlungen", right: "Stufen-Perks, Podcasts & Community" },
      ],
      whenToPickLeft: [
        "Ihr Kernprodukt ist ein Newsletter und Sie wollen Substacks Empfehlungsnetzwerk nutzen.",
        "E-Mail-Versand und Paywall sollen sofort aus einem Guss laufen.",
      ],
      whenToPickRight: [
        "Podcast, YouTube oder Kunst-Community mit mehreren Mitgliedschaftsstufen.",
        "Sie besitzen ein altes Legacy-Patreon-Konto mit 5 % oder 8 %.",
      ],
      faqs: [
        {
          question: "Warum ist Substack im Web 0,7 % teurer als Patreon?",
          answer:
            "Weil Substack zusätzlich zu 2,9 % + $0,30 noch 0,7 % für Stripe Billing weiterberechnet (13,6 % vs. 12,9 %).",
        },
        {
          question: "Wie senke ich Gebühren auf beiden Plattformen?",
          answer:
            "Jahresabos pushen (spart 11× $0,30 Fixgebühr) und Leser zum Abschluss im Webbrowser statt in der iOS-App leiten.",
        },
      ],
    },
    "stripe-vs-paypal": {
      title: "Stripe vs. PayPal Vergleich",
      seoTitle: "Stripe vs. PayPal Rechner: Karten-, Auslands- & FX-Gebühren",
      seoDescription:
        "Vergleichen Sie Stripe (2,9 % + $0,30 & ACH 0,8 % max. $5) mit PayPal (3,49 % + $0,49 Checkout oder 2,89 % + $0,29 Advanced Card) inkl. Ausland & FX.",
      heroSummary:
        "Vergleichen Sie Stripes 2,9 % + $0,30 Basisrate und $5-ACH-Deckel gegen PayPal Checkout (3,49 % + $0,49), PayPal Advanced Card (2,89 % + $0,29) und Währungsspannen.",
      verdictSummary:
        "Bei Standardzahlungen spart Stripe (2,9 % + $0,30) pro Bestellung 0,59 % + $0,19 gegenüber PayPal Checkout (3,49 % + $0,49) – und ~1 % FX liegt weit unter PayPals 3 %–4 %. Nur mit freigeschaltetem PayPal Advanced Card (2,89 % + $0,29) bei US-Inlandskarten zieht PayPal knapp vorbei.",
      keyDifferences: [
        { topic: "US-Standard-Onlinegebühr", left: "2,9 % + $0,30 (Karten)", right: "3,49 % + $0,49 (PayPal Checkout)" },
        { topic: "Direkte Kartenzahlung", left: "2,9 % + $0,30", right: "2,99 % + $0,49 Standard / 2,89 % + $0,29 Advanced" },
        { topic: "Auslandsaufschlag", left: "+1,5 % Auslandskarte", right: "+1,5 % grenzüberschreitend" },
        { topic: "Währungsumrechnung (FX)", left: "+1,0 % Wechselkursgebühr", right: "~3,0 %–4,0 % FX-Spanne" },
        { topic: "US-Bankeinzug (ACH)", left: "0,8 % gedeckelt bei $5,00", right: "Nicht Standard im Händler-Checkout" },
      ],
      whenToPickLeft: [
        "Käufer zahlen überwiegend per Karte, Apple Pay oder US-ACH und Sie wollen niedrige Fix- und FX-Kosten.",
        "SaaS-Abos oder hohe B2B-Rechnungen, bei denen der $5-ACH-Deckel Hunderte spart.",
      ],
      whenToPickRight: [
        "Ihre Zielgruppe bevorzugt PayPal-Guthaben, Ratenzahlung oder kartenlose Checkouts.",
        "Ihr US-Geschäftskonto nutzt PayPal Advanced Card (2,89 % + $0,29) ohne Währungswechsel.",
      ],
      faqs: [
        {
          question: "Wie viel günstiger ist Stripe als PayPal bei einer $50-US-Bestellung?",
          answer:
            "Bei $50 Inland berechnet Stripe $1,75 (2,9 % + $0,30) und PayPal Checkout $2,24 (3,49 % + $0,49) – $0,49 Ersparnis pro Kauf bzw. $294/Jahr bei 50 Verkäufen/Monat.",
        },
        {
          question: "Wann ist PayPal günstiger als Stripe?",
          answer:
            "Mit genehmigtem PayPal Advanced Card Checkout zahlen US-Händler 2,89 % + $0,29 auf Inlandskarten – minimal unter Stripes 2,9 % + $0,30, solange kein Währungswechsel anfällt.",
        },
      ],
    },
    "stripe-vs-paddle": {
      title: "Stripe vs. Paddle Vergleich",
      seoTitle: "Stripe vs. Paddle Rechner: Direkt-Gateway vs. All-in-MoR",
      seoDescription:
        "Vergleichen Sie Stripe (2,9 % + $0,30 plus Ausland, Billing & Tax) gegen Paddle (5 % + $0,50 All-in-MoR) bei SaaS-Nettoertrag und globaler MwSt.",
      heroSummary:
        "Stripe startet günstiger bei 2,9 % + $0,30, doch mit Auslandskarten, Billing (+0,7 %) und Tax (+0,5 %) schrumpft der Vorsprung – prüfen Sie Paddles 5 % + $0,50 MoR.",
      verdictSummary:
        "Bei reinen US-Einmalzahlungen behält Stripe (2,9 % + $0,30) rund 2,1 % + $0,20 mehr als Paddle (5 % + $0,50). Bei internationalen SaaS-Abos mit Stripe Billing (+0,7 %) und Stripe Tax (+0,5 %) klettert Stripe jedoch auf 5,6 % + $0,30 (6,6 % mit FX) – teurer als Paddle, ohne dass Steuererklärungen übernommen werden.",
      keyDifferences: [
        { topic: "US-Inlandskarte Basis", left: "2,9 % + $0,30", right: "5,0 % + $0,50 All-in" },
        { topic: "Ausland + Abo + Steuer-Add-on", left: "5,6 % + $0,30 (+1,5 % Intl, +0,7 % Billing, +0,5 % Tax)", right: "5,0 % + $0,50 All-in" },
        { topic: "Globale MwSt. & Sales Tax", left: "Eigenregistrierung & Meldung (Stripe Tax rechnet nur)", right: "Inklusive — voller Merchant of Record" },
        { topic: "PayPal-Checkout", left: "Nicht nativ (eigene Anbindung)", right: "Integriert zu 5 % + $0,50 ohne Aufpreis" },
        { topic: "Währungsumrechnung", left: "+1,0 % FX-Gebühr", right: "Gratis USD-Auszahlung (~1,5 %–3 % Nicht-USD)" },
      ],
      whenToPickLeft: [
        "Über 70 % Ihres Umsatzes stammt aus US-Inlandskarten oder hohem ACH ($5-Deckel) bei bestehender Steuerbuchhaltung.",
        "Sie benötigen maßgeschneiderte Billing-Logik, Connect-Splits oder volle Gateway-Kontrolle.",
      ],
      whenToPickRight: [
        "Sie verkaufen global SaaS und möchten EU-MwSt., UK-VAT, GST und US-Sales-Tax komplett an Paddle abgeben.",
        "Hohe Auslands- und PayPal-Anteile treiben gestapelte Stripe-Gebühren an oder über Paddles 5 % + $0,50.",
      ],
      faqs: [
        {
          question: "Kann direktes Stripe wirklich teurer sein als Paddle?",
          answer:
            "Ja. Bei einem internationalen SaaS-Abo mit Stripe Billing (+0,7 %) und Stripe Tax (+0,5 %) landet Stripe bei 5,6 % + $0,30 (6,6 % mit FX) – höher als Paddles 5 % + $0,50 bei USD-Auszahlung, zuzüglich eigener Steuerberaterkosten.",
        },
        {
          question: "Macht Stripe Tax aus Stripe einen Merchant of Record wie Paddle?",
          answer:
            "Nein. Stripe Tax (+0,5 %) berechnet Steuersätze und Schwellenwerte, aber Registrierung, Meldung und Abführung bleiben rechtlich bei Ihnen.",
        },
      ],
    },
    "whop-vs-gumroad": {
      title: "Whop vs. Gumroad Vergleich",
      seoTitle: "Whop vs. Gumroad Rechner: 2,7 % Basis vs. 12,9 % Direktgebühr",
      seoDescription:
        "Vergleichen Sie Whop (2,7 % + $0,30 Basis plus optionale Radar-, Billing- & Tax-Module) mit Gumroad (12,9 % + $0,80 direkt / 30 % Discover).",
      heroSummary:
        "Vergleichen Sie Whops niedrige 2,7 % + $0,30 Einstiegsrate (plus optionale Add-ons) mit Gumroads 10 % + $0,50 (+ Karte) direkt und 30 % Discover.",
      verdictSummary:
        "Bei eigenem Traffic schlägt Whop Gumroad Direct klar: Selbst mit aktiviertem Radar/3DS ($0,10), Billing (+0,5 %) und Steuerabführung (+2,0 %) – insgesamt 5,2 % + $0,40 – spart Whop über 7,7 % + $0,40 pro Bestellung gegenüber Gumroad Direct (12,9 % + $0,80).",
      keyDifferences: [
        { topic: "US-Direktkarte", left: "2,7 % + $0,30 (+ $0,10 Radar/3DS)", right: "12,9 % + $0,80 (10 %+$0,50 + Karte)" },
        { topic: "Optionale Add-ons", left: "+0,5 % Billing · +2 % Tax · +3 % Legacy-App", right: "Im 10 %+$0,50-Anteil enthalten" },
        { topic: "Marktplatz-Traffic", left: "Whop Marketplace (optional)", right: "Gumroad Discover (30 % All-in)" },
        { topic: "Globale Steuern", left: "Optionales +2 % Steuer-Modul", right: "Eingebauter Merchant of Record" },
        { topic: "PayPal & ACH", left: "US-ACH (0,8 % max. $5), kein PayPal", right: "PayPal unterstützt, kein ACH" },
      ],
      whenToPickLeft: [
        "Sie bringen eigene Käufer für Kurse, bezahlte Communities oder Software und wollen Gebühren ab 2,7 % + $0,30.",
        "Sie betreiben Discord-/Telegram-Mitgliedschaften und möchten die 12,9 % bei Gumroad vermeiden.",
      ],
      whenToPickRight: [
        "Sie verkaufen schnelle digitale Downloads und wünschen automatische globale MoR-Steuerabführung ab Verkauf eins.",
        "Käufer nutzen PayPal oder Sie profitieren von organischem Gumroad-Discover-Traffic.",
      ],
      faqs: [
        {
          question: "Wie viel spare ich beim Wechsel von Gumroad zu Whop bei $2.000/Monat?",
          answer:
            "Bei 70 US-Verkäufen à $29 ($2.030/Monat) zieht Gumroad Direct $317,87/Monat ab, Whop mit Radar/3DS nur $82,81/Monat – $235/Monat ($2.820/Jahr) Ersparnis. Selbst mit +2 % Tax und +0,5 % Billing bleiben über $2.200/Jahr extra.",
        },
        {
          question: "Unterstützt Whop PayPal wie Gumroad?",
          answer:
            "Nein. Whop verarbeitet Karten, Apple/Google Pay und US-ACH; für PayPal-Käufer sind Gumroad oder Payhip besser geeignet.",
        },
      ],
    },
    "whop-vs-stan-store": {
      title: "Whop vs. Stan Store Vergleich",
      seoTitle: "Whop vs. Stan Store Rechner: $0/Monat vs. $29/Monat Creator-Shop",
      seoDescription:
        "Vergleichen Sie Whop ($0/Monat + 2,7 % + $0,30 Basis + Add-ons) mit Stan Store ($29–$299/Monat + 0 % Provision + Stripe 2,9 % + $0,30).",
      heroSummary:
        "$0 Fixgebühr mit modularen Add-ons bei Whop gegen $29–$299/Monat mit 0 % Provision + Stripe bei Stan Store – finden Sie den profitableren Shop.",
      verdictSummary:
        "Für den reinen Standard-Checkout (2,7 % + $0,40 inkl. Radar/3DS) ist Whop bei fast jedem Umsatz günstiger als Stan Store Creator ($29/Monat + 2,9 % + $0,30), da sowohl die Grundgebühr entfällt als auch 0,2 % weniger anfallen. Stan Store liegt erst vorn, wenn bei höherem Umsatz Whops +2 % Tax oder +3 % App-Gebühren aktiv sind oder PayPal sowie Bio-Funnels gefragt sind.",
      keyDifferences: [
        { topic: "Monatliche Fixkosten", left: "$0/Monat", right: "$29/Monat Creator · $99 Pro · $299 Max" },
        { topic: "US-Kartenbasis", left: "2,7 % + $0,30 (+ $0,10 Radar/3DS)", right: "0 % Stan + Stripe 2,9 % + $0,30" },
        { topic: "Zusatzfunktionen", left: "+0,5 % Billing · +2 % Tax · +3 % Legacy-App", right: "Funnels & Upsells im $99 Pro enthalten" },
        { topic: "PayPal-Checkout", left: "Nicht unterstützt (Karten + US-ACH)", right: "Unterstützt (3,49 % + $0,49)" },
        { topic: "Stärkster Kanal", left: "Communities, Kohorten & digitale Produkte", right: "TikTok-/IG-Link-in-Bio & Terminbuchungen" },
      ],
      whenToPickLeft: [
        "Sie wollen $0 monatliche Fixkosten beim Start von Kursen, Communities oder digitalen Produkten.",
        "Sie verkaufen hochpreisiges Coaching via US-ACH (0,8 %, max. $5) ohne PayPal-Bedarf.",
      ],
      whenToPickRight: [
        "Sie verkaufen über TikTok-/Instagram-Bio-Links und brauchen mobilen Ein-Klick-Checkout, Kalender und E-Mail-Flows.",
        "Käufer zahlen per PayPal oder Ihr Volumen macht $29/Monat günstiger als Whops +2 %/+3 %-Module.",
      ],
      faqs: [
        {
          question: "Ist Whop günstiger als Stan Store?",
          answer:
            "Bei einfachen US-Kartenverkäufen ohne Add-ons ja: Whop ($0/Monat + 2,7 % + $0,40) spart die $29/Monat Grundgebühr und 0,2 % je Order gegenüber Stan Store ($29/Monat + 2,9 % + $0,30). Mit Whops +2 % Tax oder +3 % App liegt der Break-even etwa bei $1.000–$1.500/Monat.",
        },
        {
          question: "Agieren Whop oder Stan Store standardmäßig als Merchant of Record?",
          answer:
            "Standardmäßig keiner von beiden. Stan Store überlässt Steuern dem Verkäufer, während Whop ein optionales +2 %-Steuermodul anbietet.",
        },
      ],
    },
  },
};
