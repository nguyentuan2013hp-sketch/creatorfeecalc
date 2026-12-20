import type { LocaleDataBundle } from "./types.ts";

export const ES_DATA: LocaleDataBundle = {
  locale: "es",
  platforms: {
    creem: {
      category: "Merchant of Record",
      headlineRate: "3,9 % + $0,40 todo incluido (MoR)",
      seoTitle: "Calculadora de Comisiones Creem: MoR 3,9 % + $0,40 y Retiros",
      seoDescription:
        "Calcula tu pago neto exacto en Creem.io con su tarifa fija MoR del 3,9 % + $0,40 sin recargos internacionales ni de suscripción, más retiros por banco o USDC.",
      heroSummary:
        "Tarifa MoR fija de 3,9 % + $0,40 sin recargos por tarjeta internacional o suscripción, con modelado opcional de retiro bancario (1 %, mín. $7) y USDC (2 %).",
      feeHighlights: [
        "Tarifa estándar de Merchant of Record fija del 3,9 % + $0,40 por venta sin cuota mensual.",
        "Pagos únicos, suscripciones y tarjetas internacionales mantienen exactamente 3,9 % + $0,40 sin recargos acumulados.",
        "Ten en cuenta los retiros: transferencia bancaria cuesta 1 % (mínimo $7, liquidación días 1 y 15) y retiro en USDC (Polygon) cuesta 2 %.",
      ],
      formulaSummary: [
        "Comisión de cobro (cualquier tarjeta / suscripción / global) = Precio × 3,9 % + $0,40",
        "Con retiro bancario = Comisión cobro + max($7, Neto × 1,0 %)",
        "Con retiro USDC (Polygon) = Comisión cobro + Neto × 2,0 %",
      ],
      hiddenFeeWarnings: [
        "En el checkout es más barato que Paddle (3,9 % vs 5 %), pero la comisión bancaria del 1 % (mín. $7) reduce la ventaja en retiros pequeños.",
        "Las herramientas opcionales de crecimiento suman porcentaje extra: Afiliados (+2 %), Reparto de ingresos (+2 %) y Recuperación de carritos (+5 %).",
      ],
      bestFor:
        "SaaS independientes, apps de IA y creadores globales que buscan un MoR ágil y más económico que el 5 % de Paddle.",
      faqs: [
        {
          question: "¿Cuál es la comisión exacta de Creem?",
          answer:
            "Creem cobra un 3,9 % + $0,40 fijo por transacción sin cuota mensual, cubriendo IVA e impuestos globales como Merchant of Record. Los retiros añaden 1 % por banco (mín. $7) o 2 % en USDC.",
        },
        {
          question: "¿Sigue siendo Creem más barato que Paddle tras pagar el retiro?",
          answer:
            "Sí a partir de unos $700 mensuales retirados. Incluyendo el 1 % bancario (~4,86 % + $0,40 efectivo), supera ligeramente el 5 % + $0,50 de Paddle en USD.",
        },
        {
          question: "¿Cobra Creem extra por tarjetas internacionales o suscripciones?",
          answer:
            "No. Creem mantiene la misma tarifa del 3,9 % + $0,40 tanto para compradores internacionales como para suscripciones recurrentes.",
        },
      ],
    },
    dodo: {
      category: "Merchant of Record",
      headlineRate: "4,0 % + $0,40 (+ intl / suscrip. / PayPal)",
      seoTitle: "Calculadora Dodo Payments: Tarifa MoR 4 % + $0,40 y Recargos",
      seoDescription:
        "Calcula tus ingresos netos reales en Dodo Payments tras su tarifa base MoR de 4 % + $0,40 y los recargos por tarjeta internacional (+1,5 %), suscripción (+0,5 %) y PayPal (+3 %).",
      heroSummary:
        "Modela la tarifa MoR sin cuota mensual de Dodo Payments (4 % + $0,40) junto con los recargos de tarjeta internacional (+1,5 %), suscripción (+0,5 %) y PayPal/BNPL (+3 %).",
      feeHighlights: [
        "MoR de pago por uso desde 4,0 % + $0,40 para tarjetas de EE. UU. sin cuota mensual y con gestión fiscal global incluida.",
        "Los recargos se acumulan según el perfil: +1,5 % internacional, +0,5 % suscripciones o facturación por uso y +3,0 % en PayPal o BNPL.",
        "Retiros estándar desde $1.000 son gratuitos ($5 si es menor; $25 transferencia SWIFT en USD fuera de EE. UU.).",
      ],
      formulaSummary: [
        "Tarjeta local EE. UU. (pago único) = Precio × 4,0 % + $0,40",
        "Suscripción tarjeta internacional = Precio × (4,0 % + 1,5 % + 0,5 %) + $0,40 = 6,0 % + $0,40",
        "Pago con PayPal / BNPL = Tarifa base + 3,0 % de recargo",
      ],
      hiddenFeeWarnings: [
        "En suscripciones con tarjeta internacional los recargos llegan al 6,0 % + $0,40, superando la tarifa fija del 5 % + $0,50 de Paddle.",
        "PayPal suma +3,0 % y cada reembolso conlleva $1,00 de gestión ($30 por contracargo).",
      ],
      bestFor:
        "Fundadores SaaS globales y desarrolladores de IA fuera de EE. UU. que venden principalmente con tarjeta o pagos locales.",
      faqs: [
        {
          question: "¿Cuánto cobra realmente Dodo Payments?",
          answer:
            "La tarifa base es 4 % + $0,40 para compras únicas en EE. UU. Tarjetas internacionales suman +1,5 %, suscripciones +0,5 % y PayPal/BNPL +3 %.",
        },
        {
          question: "¿Es Dodo Payments más barato que Lemon Squeezy?",
          answer:
            "En pagos con tarjeta sí: el 4 % + $0,40 de Dodo ahorra 1 % + $0,10 frente al 5 % + $0,50 de Lemon Squeezy. En PayPal, Lemon Squeezy (+1,5 %) es más económico que Dodo (+3,0 %).",
        },
        {
          question: "¿Cobra Dodo Payments por retirar fondos?",
          answer:
            "Los retiros estándar de $1.000 o más son gratuitos. Por debajo de $1.000 cuestan $5, y las transferencias SWIFT en USD fuera de EE. UU. cuestan $25.",
        },
      ],
    },
    paddle: {
      category: "Merchant of Record",
      headlineRate: "5 % + $0,50 todo incluido (MoR)",
      seoTitle: "Calculadora de Comisiones Paddle: Pago Neto MoR y Cambio FX",
      seoDescription:
        "Calcula tu ingreso neto exacto en Paddle con su tarifa fija MoR de 5 % + $0,50 sin recargos por tarjeta internacional o PayPal, más margen FX opcional.",
      heroSummary:
        "Tarifa plana MoR de 5 % + $0,50 sin recargos en checkout por tarjetas internacionales, PayPal o suscripciones; solo vigila la conversión FX si no retiras en USD.",
      feeHighlights: [
        "Paddle mantiene una tarifa MoR transparente de 5 % + $0,50 todo incluido en compras locales, internacionales, PayPal y suscripciones.",
        "Al no acumular recargos en checkout, ofrece gran previsibilidad para SaaS B2B con compradores europeos o globales.",
        "Principal coste oculto: liquidar retiros en divisas distintas al USD suele añadir un diferencial cambiario de 1,5 %–3 %.",
      ],
      formulaSummary: [
        "Liquidación en USD (cualquier tarjeta / PayPal / suscripción) = Precio × 5 % + $0,50",
        "Retiro fuera de USD (estimado) = Precio × 5 % + $0,50 + ~2,0 % margen FX",
      ],
      hiddenFeeWarnings: [
        "Configura tu divisa de retiro en USD (ej. Wise Business o Mercury) para evitar la conversión automática con 1,5 %–3 % de margen.",
        "En micropagos inferiores a $10, los $0,50 fijos elevan la tasa efectiva por encima del 10 %.",
      ],
      bestFor:
        "SaaS B2B globales y software por suscripción con alto peso de clientes internacionales y pagos vía PayPal.",
      faqs: [
        {
          question: "¿Cobra Paddle extra por tarjetas internacionales o PayPal?",
          answer:
            "No. El 5 % + $0,50 incluye todo en el checkout: tarjetas internacionales, PayPal, Apple Pay y renovaciones recurrentes.",
        },
        {
          question: "¿Cómo evitar el margen de conversión FX en Paddle?",
          answer:
            "Define tu divisa de liquidación en USD y retira a una cuenta multidivisa en dólares (como Wise o Mercury) en lugar de convertir automáticamente a moneda local.",
        },
        {
          question: "¿Gestiona Paddle el IVA europeo y el Sales Tax de EE. UU.?",
          answer:
            "Sí. Como Merchant of Record, Paddle calcula, recauda, presenta y liquida IVA, GST e impuestos de venta globales por ti.",
        },
      ],
    },
    polar: {
      category: "Merchant of Record",
      headlineRate: "Desde 5 %+$0,50 hasta 3,4 %+$0,30",
      seoTitle: "Calculadora Polar.sh: Planes Escalonados y Punto de Equilibrio",
      seoDescription:
        "Calcula tus ingresos netos en Polar.sh en Starter ($0), Pro ($20), Growth ($100) y Scale ($400) y descubre exactamente en qué volumen conviene subir de plan.",
      heroSummary:
        "Compara los cuatro planes MoR por volumen de Polar.sh (Starter a Scale) y detecta automáticamente desde qué facturación mensual ahorras al mejorar de plan.",
      feeHighlights: [
        "Cuatro planes públicos: Starter ($0/mes, 5 % + $0,50), Pro ($20/mes, 3,8 % + $0,40), Growth ($100/mes, 3,6 % + $0,35) y Scale ($400/mes, 3,4 % + $0,30).",
        "Las renovaciones de suscripción tienen 0 % de recargo adicional en todos los planes.",
        "Las tarjetas internacionales (fuera de EE. UU.) añaden +1,5 % y al retirar se trasladan las comisiones de transferencia de Stripe Connect.",
      ],
      formulaSummary: [
        "Starter ($0/mes) = Precio × 5,0 % + $0,50",
        "Pro ($20/mes) = $20/mes + Precio × 3,8 % + $0,40 (supera a Starter desde ~$1.379/mes)",
        "Growth ($100/mes) = $100/mes + Precio × 3,6 % + $0,35 (supera a Pro desde ~$5.634/mes)",
        "Scale ($400/mes) = $400/mes + Precio × 3,4 % + $0,30 (supera a Growth desde ~$19.048/mes)",
      ],
      hiddenFeeWarnings: [
        "Las tarjetas internacionales siguen sumando +1,5 % en Polar.sh; activa el filtro internacional al compararlo con Paddle o Creem.",
        "Polar repercute la comisión de retiro de Stripe ($2/mes activo + 0,25 % + $0,25).",
      ],
      bestFor:
        "Herramientas para desarrolladores, SaaS de IA y productos open-source que superan los $1.500/mes con mayoría de tarjetas en EE. UU.",
      faqs: [
        {
          question: "¿Cuándo conviene pasar de Polar.sh Starter ($0) a Pro ($20/mes)?",
          answer:
            "Al bajar la tasa del 5 %+$0,50 al 3,8 %+$0,40, Pro suele amortizarse a partir de unos $1.379–$1.650 de ventas brutas mensuales.",
        },
        {
          question: "¿Cobra Polar.sh un recargo por suscripciones?",
          answer:
            "No. Polar eliminó su antiguo recargo del 0,5 % en suscripciones dentro de su estructura de planes.",
        },
        {
          question: "¿Es Polar.sh más barato que Paddle?",
          answer:
            "Para SaaS con fuerte peso de tarjetas de EE. UU. por encima de ~$1.500/mes, Polar Pro vence a Paddle (5 % + $0,50). Si la mayoría son internacionales, Paddle suele seguir siendo competitivo.",
        },
      ],
    },
    "lemon-squeezy": {
      category: "Merchant of Record",
      headlineRate: "5 % + $0,50 (+ hasta 3,5 % en recargos)",
      seoTitle: "Calculadora Lemon Squeezy: Cierre Marzo 2027 y Coste de Migración",
      seoDescription:
        "Referencia de comisiones actuales de Lemon Squeezy (5 % + $0,50 más recargos hasta 8,5 % + $0,50) antes del cierre el 31 de marzo de 2027 frente a Paddle, Dodo, Polar, Creem, Payhip y Gumroad.",
      heroSummary:
        "Lemon Squeezy cierra el 31/03/2027: usa tu tasa actual (5 %–8,5 % + $0,50) como referencia para comparar el neto al migrar a alternativas activas.",
      feeHighlights: [
        "Se mantiene la tarifa base MoR de 5 % + $0,50 estrictamente como referencia de salida antes del cierre definitivo del 31/03/2027.",
        "Los recargos se suman por separado: +1,5 % tarjetas fuera de EE. UU., +1,5 % PayPal y +0,5 % suscripciones (hasta 8,5 % + $0,50).",
        "Los nuevos registros cerraron el 16/11/2026 y el 02/12/2026 se lanzó la herramienta hacia Stripe Managed Payments (según elegibilidad); compara también Paddle, Dodo Payments, Polar.sh, Creem, Payhip y Gumroad.",
      ],
      formulaSummary: [
        "Compra única tarjeta EE. UU. = Precio × 5 % + $0,50",
        "Suscripción tarjeta internacional = Precio × (5 % + 1,5 % + 0,5 %) + $0,50 = 7,0 % + $0,50",
        "Suscripción internacional PayPal = Precio × (5 % + 1,5 % + 1,5 % + 0,5 %) + $0,50 = 8,5 % + $0,50",
      ],
      hiddenFeeWarnings: [
        "Fecha límite oficial: el 31/03/2027 Lemon Squeezy dejará de procesar pagos y renovaciones de suscripciones sin prórrogas (inicio recomendado a mediados de enero de 2027, ~8 semanas).",
        "En SaaS global por suscripción tu tasa vigente es 7,0 %–8,5 % + $0,50; migrar a Paddle o Creem suele ahorrar entre un 2 % y un 3,5 % de tus ingresos brutos.",
      ],
      bestFor:
        "Tiendas existentes en Lemon Squeezy que calculan el coste de migración antes del cierre del 31/03/2027 (cerrado a nuevos registros desde el 16/11/2026).",
      faqs: [
        {
          question: "¿Cuándo dejará Lemon Squeezy de procesar pagos y renovaciones de suscripciones?",
          answer:
            "Según docs.lemonsqueezy.com/migration, Lemon Squeezy cerró nuevos usuarios y tiendas el 16/11/2026, lanzó la herramienta oficial hacia Stripe Managed Payments el 02/12/2026, recomienda iniciar la migración a mediados de enero de 2027 (~8 semanas) y detendrá todos los cobros y renovaciones el 31/03/2027 sin prórrogas.",
        },
        {
          question: "¿Cuánto cambian las comisiones al migrar una tienda de Lemon Squeezy antes del 31/03/2027?",
          answer:
            "Frente al 5 % + $0,50 base de Lemon Squeezy (7,0 %–8,5 % + $0,50 con recargos): Paddle (5 % + $0,50 plano USD) ahorra 2 %–3,5 % en suscripciones globales; Dodo Payments (4 % + $0,40 base) ahorra 1 % + $0,10 en tarjetas; Creem (3,9 % + $0,40 + retiro) reduce aún más el checkout; Payhip (Free 5 % + tarjeta / Plus $29 + 2 % + tarjeta) es más bajo en venta directa sin MoR global; Gumroad directo (10 % + $0,50 + tarjeta) cuesta ~5,9 %–7,9 % más.",
        },
        {
          question: "¿Por qué Lemon Squeezy me cobraba más del 5 % + $0,50?",
          answer:
            "Porque añade +1,5 % en tarjetas fuera de EE. UU., +1,5 % si pagan con PayPal y +0,5 % en renovaciones de suscripción, alcanzando hasta 8,5 % + $0,50.",
        },
        {
          question: "¿Conviene migrar con Stripe Managed Payments o pasarse a Paddle?",
          answer:
            "Si tu país y negocio son elegibles para Stripe Managed Payments (app.lemonsqueezy.com/migration), la herramienta oficial facilita trasladar suscripciones. Si no eres elegible o prefieres una tarifa plana MoR del 5 % + $0,50 sin recargos internacionales ni de PayPal, Paddle es una opción directa muy sólida.",
        },
        {
          question: "¿Pueden abrir nuevas tiendas en Lemon Squeezy los creadores nuevos?",
          answer:
            "No. El registro cerró el 16/11/2026 y el servicio finaliza el 31/03/2027. Evalúa plataformas activas como Paddle, Dodo Payments, Polar.sh, Creem, Payhip, Gumroad o Stripe.",
        },
      ],
    },
    gumroad: {
      category: "Merchant of Record",
      headlineRate: "10 % + $0,50 (+ tarjeta) / 30 % Discover",
      seoTitle: "Calculadora de Comisiones Gumroad: Directo vs Discover y Precio Inverso",
      seoDescription:
        "Calcula tu pago neto real en Gumroad tras el 10 % + $0,50 directo más comisión de tarjeta/PayPal, la bajada al 5 % sobre $20k o el 30 % de Discover.",
      heroSummary:
        "Calcula ventas directas en Gumroad (12,9 % + $0,80 real en EE. UU.), pedidos de Discover al 30 % y el descuento automático al 5 % sobre $20.000/mes.",
      feeHighlights: [
        "Las ventas directas cobran 10 % + $0,50 de plataforma más el procesamiento de tarjeta (2,9 % + $0,30) o PayPal (3,49 % + $0,49).",
        "Al superar $20.000 mensuales en ventas directas, la comisión de plataforma baja del 10 % al 5 % + $0,50 en el tramo excedente.",
        "Las ventas generadas desde el marketplace Gumroad Discover aplican un 30 % fijo todo incluido.",
      ],
      formulaSummary: [
        "Venta directa tarjeta EE. UU. = Precio × 10 % + $0,50 + Precio × 2,9 % + $0,30 = 12,9 % + $0,80",
        "Venta directa PayPal = Precio × 10 % + $0,50 + Precio × 3,49 % + $0,49 = 13,49 % + $0,99",
        "Venta Gumroad Discover = Precio × 30 % (todo incluido)",
      ],
      hiddenFeeWarnings: [
        "El 10 % anunciado por Gumroad NO incluye pasarela de pago: tu coste real de partida es 12,9 % + $0,80.",
        "En un ebook de $9, los $0,80 fijos por operación consumen un 8,9 % adicional, elevando la tasa real por encima del 21,7 %.",
      ],
      bestFor:
        "Creadores que lanzan su primer producto digital sin costes mensuales fijos o que aprovechan el tráfico orgánico de Discover.",
      faqs: [
        {
          question: "¿Cuánto quita realmente Gumroad en cada venta?",
          answer:
            "En una venta directa con tarjeta en EE. UU. bajo $20.000/mes cobra 10 % + $0,50 más 2,9 % + $0,30 de tarjeta (12,9 % + $0,80 efectivo). De $29 te quedan $24,46.",
        },
        {
          question: "¿Sigue cobrando Gumroad un 30 % en Discover?",
          answer:
            "Sí. Cualquier venta atribuida a Gumroad Discover tiene una tarifa única del 30 %. Si traes todo tu tráfico propio, puedes desactivar Discover.",
        },
        {
          question: "¿Cuándo baja la comisión de Gumroad del 10 % al 5 %?",
          answer:
            "En el tramo de ventas directas que supere los $20.000 dentro de un mismo mes calendario (las comisiones de tarjeta o PayPal siguen aplicándose aparte).",
        },
        {
          question: "¿Gestiona Gumroad el IVA europeo y el Sales Tax?",
          answer:
            "Sí. Gumroad actúa como Merchant of Record recaudando y remitiendo automáticamente el IVA, GST y los impuestos estatales aplicables.",
        },
      ],
    },
    "stan-store": {
      category: "Tienda para Creadores",
      headlineRate: "0 % comisión ($29–$299/mes + pasarela)",
      seoTitle: "Calculadora Stan Store: 0 % Comisión + Stripe y Punto de Equilibrio",
      seoDescription:
        "Calcula tus ingresos netos en Stan Store en Creator ($29/mes), Pro ($99/mes) y Max ($299/mes) con 0 % de comisión más Stripe/PayPal y compara frente a Gumroad.",
      heroSummary:
        "Cero comisión de plataforma en todos los planes: solo cuota mensual fija ($29–$299/mes) más Stripe (2,9 % + $0,30) o PayPal. Calcula desde qué ventas vence a Gumroad.",
      feeHighlights: [
        "Stan Store aplica 0 % de comisión por transacción en sus tres planes: Creator ($29/mes), Creator Pro ($99/mes) y Creator Max ($299/mes).",
        "Se aplican las comisiones estándar de terceros: Stripe (2,9 % + $0,30 EE. UU., +1,5 % intl) o PayPal (3,49 % + $0,49).",
        "Frente a Gumroad Directo (10 % + $0,50 extra), Creator ($29/mes) empieza a resultar más barato desde ~$250–$290/mes.",
      ],
      formulaSummary: [
        "Creator ($29/mes) = $29/mes + 0 % Stan + Stripe (2,9 % + $0,30)",
        "Creator Pro ($99/mes) = $99/mes + 0 % Stan + Stripe (2,9 % + $0,30)",
        "Retiro bancario Stripe = 0,25 % + $0,25 por transferencia (mín. $1,00)",
      ],
      hiddenFeeWarnings: [
        "Por debajo de ~$290/mes en ventas, la cuota de $29/mes cuesta más que una alternativa sin cuota fija como Payhip Free o Gumroad.",
        "Stan Store no es Merchant of Record: la declaración de IVA e impuestos sigue siendo responsabilidad del creador.",
      ],
      bestFor:
        "Creadores en TikTok, Instagram y YouTube que venden guías, mentorías y cursos por encima de $500/mes desde su enlace en bio.",
      faqs: [
        {
          question: "¿De verdad cobra Stan Store un 0 % por transacción?",
          answer:
            "Sí, Stan cobra 0 % de comisión en todos los planes, pero Stripe (2,9 % + $0,30 en EE. UU., +1,5 % internacional) o PayPal (3,49 % + $0,49) sí cobran su procesamiento habitual.",
        },
        {
          question: "¿Cuándo resulta Stan Store ($29/mes) más barato que Gumroad?",
          answer:
            "Al no tener el 10 % + $0,50 adicional de Gumroad, Stan Store Creator se amortiza aproximadamente al superar $250–$290 en ventas mensuales.",
        },
        {
          question: "¿Qué diferencia hay entre Stan Creator ($29) y Creator Pro ($99)?",
          answer:
            "Ambos tienen 0 % de comisión. Pro añade flujos de email marketing, upsells, order bumps, pagos fraccionados, Klarna/Afterpay y programa de afiliados.",
        },
      ],
    },
    payhip: {
      category: "Tienda para Creadores",
      headlineRate: "5 % Free / 2 % Plus / 0 % Pro (+ pasarela)",
      seoTitle: "Calculadora Payhip: Punto de Equilibrio entre Free, Plus y Pro",
      seoDescription:
        "Calcula tu pago neto en Payhip con Free (5 %), Plus ($29/mes + 2 %) y Pro ($99/mes + 0 %) más Stripe/PayPal y detecta automáticamente el plan más rentable.",
      heroSummary:
        "Calcula tus ganancias en Payhip tras descontar plataforma + Stripe/PayPal y averigua automáticamente si te conviene Free, Plus ($29/mes) o Pro ($99/mes).",
      feeHighlights: [
        "Los 3 planes desbloquean las mismas funciones de tienda: solo mejoras de plan para reducir el porcentaje por venta.",
        "Puntos exactos de equilibrio: Plus ($29/mes, 2 %) vence a Free (5 %) desde $967/mes; Pro ($99/mes, 0 %) vence a Plus desde $3.500/mes.",
        "En todos los planes se suma el procesamiento de Stripe (2,9 % + $0,30) o PayPal (3,49 % + $0,49).",
      ],
      formulaSummary: [
        "Free Forever = Precio × 5 % + Stripe (2,9 % + $0,30) = 7,9 % + $0,30",
        "Plus ($29/mes) = $29/mes + Precio × 2 % + Stripe (2,9 % + $0,30)",
        "Pro ($99/mes) = $99/mes + 0 % Payhip + Stripe (2,9 % + $0,30)",
      ],
      hiddenFeeWarnings: [
        "Nunca permanezcas en el plan Free más allá de $1.000/mes: pasar a Plus ($29/mes) te ahorra dinero de inmediato.",
        "Incluso en Payhip Pro (0 % plataforma), sigues pagando el procesamiento de Stripe o PayPal (~2,9 % + $0,30).",
      ],
      bestFor:
        "Vendedores de ebooks, cursos y plantillas que dejan Gumroad para reducir sus comisiones del 12,9 % al 3 %–7,9 %.",
      faqs: [
        {
          question: "¿Cuándo debo pasar de Payhip Free a Plus o Pro?",
          answer:
            "Pasa a Plus ($29/mes) al superar $967/mes (el 3 % de ahorro cubre los $29). Pasa a Pro ($99/mes) al superar $3.500/mes.",
        },
        {
          question: "¿Cuánto más barato es Payhip frente a Gumroad?",
          answer:
            "Incluso en Payhip Free (7,9 % + $0,30 con Stripe) ahorras un 5 % + $0,50 por venta frente a Gumroad Directo (12,9 % + $0,80).",
        },
        {
          question: "¿Gestiona Payhip el IVA de la UE y Reino Unido?",
          answer:
            "Sí, Payhip automatiza la recaudación y liquidación del IVA digital en la UE y Reino Unido conectándose directamente a tu Stripe o PayPal.",
        },
      ],
    },
    whop: {
      category: "Tienda para Creadores",
      headlineRate: "2,7 % + $0,30 (+ extras opcionales)",
      seoTitle: "Calculadora Whop: Tarifa Base 2,7 % + $0,30 y Cargos Opcionales",
      seoDescription:
        "Calcula tu ingreso neto real en Whop sumando el 2,7 % + $0,30 base, Radar/3DS, tarjetas internacionales, Billing (+0,5 %), Tax (+2 %) y apps comunitarias (+3 %).",
      heroSummary:
        "Whop parte del 2,7 % + $0,30, pero Radar/3DS, facturación recurrente, gestión fiscal y apps comunitarias suben rápido la cuenta. Activa o desactiva cada extra.",
      feeHighlights: [
        "Procesamiento base nacional con tarjeta desde 2,7 % + $0,30 con $0 de cuota mensual.",
        "Cargos habituales: $0,07 Radar + $0,03 3DS, +1,5 % tarjeta internacional, +1 % cambio de divisa, +0,5 % Billing y +2 % remisión fiscal opcional.",
        "Las integraciones heredadas u opcionales de comunidad (Discord, Telegram, TradingView) aún pueden añadir un 3 % si están activas.",
      ],
      formulaSummary: [
        "Tarjeta directa base = Precio × 2,7 % + $0,30 (+ $0,10 Radar/3DS)",
        "Con Billing + Gestión Fiscal = Precio × (2,7 % + 0,5 % + 2,0 %) + $0,40 = 5,2 % + $0,40",
        "Con App comunitaria + Internacional = Suma +3,0 % (app) + 1,5 % (intl)",
      ],
      hiddenFeeWarnings: [
        "Revisa si tu tienda activa Billing (+0,5 %), Tax (+2 %) o bots de comunidad (+3 %) antes de compararlo con Stripe o Paddle.",
        "Cada disputa o contracargo conlleva una penalización de $15.",
      ],
      bestFor:
        "Comunidades de pago en Discord/Telegram, grupos de formación e infoproductores.",
      faqs: [
        {
          question: "¿Cuál es la comisión real de Whop?",
          answer:
            "En ventas simples en EE. UU. son 2,7 % + $0,30 (más ~$0,10 de Radar/3DS). Si sumas Billing (0,5 %), impuestos (2 %) e internacional (1,5 %) llega al 6,7 % + $0,40.",
        },
        {
          question: "¿Actúa Whop como Merchant of Record?",
          answer:
            "Whop ofrece un módulo opcional de Tax & Remittance por +2 % para impuestos en EE. UU./UE/UK, o puedes gestionarlo por tu cuenta pagando menos.",
        },
      ],
    },
    buymeacoffee: {
      category: "Newsletters y Membresías",
      headlineRate: "5 % + Stripe (8,4 % + $0,30 real EE. UU.)",
      seoTitle: "Calculadora Buy Me a Coffee: Tarifa Real 8,4 % + $0,30 y Opción Fan",
      seoDescription:
        "Calcula tu pago neto en Buy Me a Coffee tras el 5 % de plataforma, Stripe 2,9 % + $0,30, 0,5 % de retiro, +1 % internacional y el selector de comisión asumida por el seguidor.",
      heroSummary:
        "Calcula el coste real del 8,4 % + $0,30 en Buy Me a Coffee (5 % plataforma + Stripe + 0,5 % retiro), recargo internacional (+1 %) y si trasladas la tarifa al seguidor.",
      feeHighlights: [
        "$0 de cuota mensual con una comisión fija del 5 % sobre propinas puntuales, membresías y tienda.",
        "Stripe suma 2,9 % + $0,30 por tarjeta más 0,5 % por retiro (+1,0 % fuera de EE. UU. y +0,5 % en membresías recurrentes), dejando un total base de 8,4 % + $0,30.",
        "NO admite retiros por PayPal: todos los cobros pasan exclusivamente por Stripe.",
      ],
      formulaSummary: [
        "Propina/venta única EE. UU. = 5 % (BMAC) + 2,9 % + $0,30 (Stripe) + 0,5 % (Retiro) = 8,4 % + $0,30",
        "Membresía internacional = 8,4 % + 1,0 % (Intl) + 0,5 % (Suscrip.) + $0,30 = 9,9 % + $0,30",
        "Seguidor cubre tarifa tarjeta = 5,0 % neto fijo para el creador",
      ],
      hiddenFeeWarnings: [
        "Con la comisión de retiro del 0,5 % y el +1 % internacional, una propina de $5 pierde más del 15 % salvo que el seguidor cubra la tarifa de tarjeta.",
        "Desactivar 'Cover credit card fee' en ajustes traslada el coste de Stripe al comprador para que conserves un 95 % limpio.",
      ],
      bestFor:
        "Creadores, blogueros y mantenedores open-source que buscan una página minimalista de propinas y membresías con Stripe.",
      faqs: [
        {
          question: "¿Cuánto descuenta realmente Buy Me a Coffee?",
          answer:
            "Por defecto en EE. UU. descuenta 8,4 % + $0,30 (5 % plataforma + 2,9 % + $0,30 Stripe + 0,5 % retiro). En una propina de $5 te llegan ~$4,28; en $25 te llegan ~$22,60.",
        },
        {
          question: "¿Admite PayPal Buy Me a Coffee?",
          answer:
            "No. Buy Me a Coffee retiró los pagos con PayPal y procesa todo mediante Stripe. Si necesitas PayPal, considera Ko-fi o Patreon.",
        },
        {
          question: "¿Pueden los seguidores pagar la comisión de la tarjeta?",
          answer:
            "Sí. En ajustes puedes hacer que el seguidor asuma el coste de Stripe al pagar, dejándote únicamente el 5 % de comisión de plataforma.",
        },
      ],
    },
    kofi: {
      category: "Newsletters y Membresías",
      headlineRate: "0 %–5 % (+ tarjeta) / $12 Gold",
      seoTitle: "Calculadora Ko-fi: Trampa del 5 % Standard y Equilibrio de Gold ($240)",
      seoDescription:
        "Calcula tu neto exacto en Ko-fi entre modo Standard (5 %), modo gratuito (0 % propinas / 5 % tienda) y Ko-fi Gold ($12/mes, 0 % comisiones) más Stripe o PayPal.",
      heroSummary:
        "Evita el modo Standard del 5 % activado por defecto en Ko-fi y calcula el punto exacto de $240/mes donde Ko-fi Gold ($12/mes) empieza a ahorrarte dinero.",
      feeHighlights: [
        "Las cuentas nuevas activan por defecto el modo Standard/Contributor (5 % en todo) hasta que lo desactivas manualmente.",
        "Con Standard desactivado: las propinas puntuales tienen 0 % de comisión Ko-fi, mientras que Tienda, Comisiones y Membresías pagan 5 %.",
        "Ko-fi Gold ($12/mes) elimina el 5 % en toda la tienda: se amortiza exactamente a los $240/mes en ventas.",
      ],
      formulaSummary: [
        "Propina puntual (Modo Free) = 0 % Ko-fi + Stripe (2,9 % + $0,30)",
        "Modo Standard o Tienda/Membresía = 5 % Ko-fi + Stripe (2,9 % + $0,30) = 7,9 % + $0,30",
        "Ko-fi Gold = $12/mes + 0 % Ko-fi + Stripe (2,9 % + $0,30)",
      ],
      hiddenFeeWarnings: [
        "Pasar a Ko-fi Gold no elimina retroactivamente el 5 % en membresías de Stripe creadas antes de actualizar.",
        "Si solo recibes donaciones puntuales, desactiva Standard en ajustes en lugar de pagar $12/mes por Gold.",
      ],
      bestFor:
        "Artistas, devs indie, escritores y streamers que aceptan propinas, encargos o pedidos con Stripe y PayPal.",
      faqs: [
        {
          question: "¿Cuándo merece la pena Ko-fi Gold ($12/mes)?",
          answer:
            "Gold quita el 5 % de tienda, encargos y membresías. En cuanto superas $240/mes en ventas con comisión ($240 × 5 % = $12), Gold te ahorra dinero cada mes.",
        },
        {
          question: "¿Por qué Ko-fi me quita un 5 % en propinas puntuales?",
          answer:
            "Las cuentas nuevas traen activado el modo Standard/Contributor. Entra en los ajustes de pago y desactívalo para recuperar el 0 % en propinas.",
        },
      ],
    },
    patreon: {
      category: "Newsletters y Membresías",
      headlineRate: "10 % Standard (+ 2,9 % + $0,30)",
      seoTitle: "Calculadora de Comisiones Patreon: Plan Standard 10 %, Legacy e iOS",
      seoDescription:
        "Calcula tu pago neto en Patreon con el plan Standard del 10 %, planes Legacy (5 %/8 %/11 %), micropagos (≤$3) y la comisión de la app de Apple iOS.",
      heroSummary:
        "Calcula tus ingresos netos bajo el plan Standard del 10 % de Patreon (o planes Legacy 5 %/8 %/11 % con micropago ≤$3) y compras en iOS.",
      feeHighlights: [
        "Los creadores lanzados después del 4 de agosto de 2025 entran directamente en la tarifa única Standard del 10 %.",
        "Las cuentas antiguas publicadas continuamente conservan sus planes Legacy (Founders 5 %, Pro 8 %, Pro + Merch 11 %).",
        "Solo planes Legacy: aportaciones ≤ $3 aplican micropago (5 % + $0,10); el plan Standard 10 % cobra siempre 2,9 % + $0,30 incluso en ≤ $3.",
      ],
      formulaSummary: [
        "Plan Standard (>$3, tarjeta EE. UU.) = Precio × 10 % + Precio × 2,9 % + $0,30 = 12,9 % + $0,30",
        "Standard (≤$3) = 12,9 % + $0,30 · Micropago Legacy (≤$3) = % Legacy + 5 % + $0,10",
      ],
      hiddenFeeWarnings: [
        "Las altas desde la app de Apple iOS pierden un 30 % frente a Apple salvo que actives el ajuste de precio iOS o redirijas a la web.",
        "Las transferencias de retiro (PayPal, Payoneer o banco) añaden comisiones según tu país.",
      ],
      bestFor:
        "Podcasters, canales de YouTube, artistas y comunidades de fans con múltiples niveles de membresía.",
      faqs: [
        {
          question: "¿Qué comisión cobra Patreon a creadores nuevos?",
          answer:
            "En el plan Standard del 10 % se cobra 10 % más procesamiento estándar (2,9 % + $0,30 en web EE. UU.). Solo los planes Legacy conservan 5 % + $0,10 para ≤ $3.",
        },
        {
          question: "¿Siguen pagando 5 % u 8 % las cuentas antiguas de Patreon?",
          answer:
            "Sí, quienes publicaron de forma continua antes del 4 de agosto de 2025 mantienen sus tarifas Legacy Founders (5 %), Pro (8 %) o Pro + Merch (11 %).",
        },
        {
          question: "¿Es Patreon más barato que Substack?",
          answer:
            "En pagos web con tarjeta, Patreon Standard (12,9 % + $0,30) es un 0,7 % más barato que Substack (13,6 % + $0,30) porque Substack añade Stripe Billing.",
        },
      ],
    },
    substack: {
      category: "Newsletters y Membresías",
      headlineRate: "13,6 % + $0,30 (web) / hasta 40 % iOS",
      seoTitle: "Calculadora Substack: Comisión Real Web 13,6 % + $0,30 y App iOS",
      seoDescription:
        "Calcula tu ingreso neto exacto en Substack tras su 10 %, Stripe (2,9 % + $0,30), Stripe Billing (0,7 %) y la comisión opcional de Apple iOS (15 %–30 %).",
      heroSummary:
        "Descubre la deducción real de Substack en web (13,6 % + $0,30 con Stripe Billing) y compara suscripciones mensuales frente a anuales y altas desde iOS.",
      feeHighlights: [
        "En la web se descuentan 10 % (Substack) + 2,9 % + $0,30 (Stripe) + 0,7 % (Stripe Billing) = 13,6 % + $0,30 en EE. UU.",
        "Las suscripciones dentro de la app iOS añaden la comisión de Apple del 15 % (Small Business) o 30 % si no se suscriben por web.",
        "Pasar lectores de $5/mes a $50/año reduce 12 veces la pérdida fija de $0,30 por cobro.",
      ],
      formulaSummary: [
        "Suscripción web tarjeta EE. UU. = Precio × (10 % + 2,9 % + 0,7 %) + $0,30 = 13,6 % + $0,30",
        "Web internacional = 15,1 % + $0,30",
        "Compra in-app Apple iOS = Comisión Apple (15 % o 30 %) + 10 % Substack",
      ],
      hiddenFeeWarnings: [
        "Casi todos olvidan el 0,7 % de Stripe Billing: el coste real web es 13,6 % + $0,30, no 12,9 % + $0,30.",
        "En planes de $5/mes, los $0,30 fijos consumen un 6 % adicional (19,6 % total). Promocionar el plan anual mejora mucho tu margen.",
      ],
      bestFor:
        "Autores de newsletters que aprovechan Substack Notes y recomendaciones para conseguir sus primeros 1.000 suscriptores de pago.",
      faqs: [
        {
          question: "¿Cuál es el porcentaje exacto que descuenta Substack?",
          answer:
            "En cobros web en EE. UU. asciende al 13,6 % + $0,30 por pago: 10 % de Substack + 2,9 % + $0,30 de Stripe + 0,7 % de Stripe Billing.",
        },
        {
          question: "¿Cuánto gano neto de una suscripción de $5/mes en Substack?",
          answer:
            "En un pago de $5 te descuentan $0,98 (19,6 %) y conservas $4,02. Con un plan anual de $50/año pagas $7,10 (14,2 %), ahorrando $4,66 al año por suscriptor.",
        },
        {
          question: "¿Cobra Substack por newsletters gratuitos?",
          answer: "No. Publicar gratis es 100 % gratuito sin límite de suscriptores.",
        },
      ],
    },
    stripe: {
      category: "Pasarela de Pago",
      headlineRate: "2,9 % + $0,30 (+ Billing / Tax / Intl)",
      seoTitle: "Calculadora de Comisiones Stripe: Nacional, Intl, Billing y Precio Inverso",
      seoDescription:
        "Calcula pagos netos exactos en Stripe y precios inversos con 2,9 % + $0,30 base, +1,5 % internacional, +1,0 % FX, +0,7 % Stripe Billing y +0,5 % Stripe Tax.",
      heroSummary:
        "La referencia en cobros directos desde 2,9 % + $0,30, con controles para tarjetas internacionales, conversión FX, Stripe Billing, Stripe Tax y ACH EE. UU.",
      feeHighlights: [
        "Tarjeta online estándar en EE. UU.: 2,9 % + $0,30 sin cuota mensual fija.",
        "Extras acumulables: +1,5 % tarjeta internacional, +1,0 % conversión de divisa, +0,7 % Stripe Billing y +0,5 % Stripe Tax Basic.",
        "Stripe directo NO es Merchant of Record: el registro y presentación del IVA/impuestos corre por tu cuenta.",
      ],
      formulaSummary: [
        "Tarjeta local EE. UU. = Precio × 2,9 % + $0,30",
        "SaaS Internacional (Billing + Tax) = Precio × (2,9 % + 1,5 % + 0,7 % + 0,5 %) + $0,30 = 5,6 % + $0,30",
      ],
      hiddenFeeWarnings: [
        "Si sumas internacional (+1,5 %), cambio de divisa (+1,0 %), Billing (+0,7 %) y Tax (+0,5 %), Stripe llega al 6,6 % + $0,30 — más caro que Paddle o Creem sin cubrir declaraciones fiscales.",
        "Los contracargos tienen una tarifa de $15.",
      ],
      bestFor:
        "Equipos SaaS consolidados con entidad fiscal propia que priorizan la menor tasa base en EE. UU.",
      faqs: [
        {
          question: "¿Cuál es la comisión real de Stripe en suscripciones SaaS internacionales?",
          answer:
            "Sumando 2,9 % + $0,30 base, +1,5 % internacional y +0,7 % de Stripe Billing llegas al 5,1 % + $0,30 (y +1,0 % adicional si hay conversión de divisa).",
        },
        {
          question: "¿Cuánto cobrar en Stripe para recibir $100 netos?",
          answer:
            "Con tarjeta local de EE. UU. (2,9 % + $0,30), cobra $103,30 para recibir exactamente $100,00 netos tras $3,30 de comisión.",
        },
        {
          question: "¿Se encarga Stripe del IVA europeo o impuestos como Paddle?",
          answer:
            "No por defecto. Stripe Tax (+0,5 %) solo calcula el impuesto; seguirás siendo legalmente responsable de registrarte y presentar las declaraciones.",
        },
      ],
    },
    paypal: {
      category: "Pasarela de Pago",
      headlineRate: "3,49 % + $0,49 (Checkout) / 2,89 %+$0,29",
      seoTitle: "Calculadora de Comisiones PayPal: Comercial, Tarjeta, Intl e Inverso",
      seoDescription:
        "Calcula comisiones comerciales de PayPal en PayPal Checkout (3,49 % + $0,49), Tarjeta estándar (2,99 % + $0,49) y Advanced (2,89 % + $0,29), +1,5 % transfronterizo y FX.",
      heroSummary:
        "Calcula las comisiones comerciales de PayPal entre Checkout (3,49 % + $0,49), Tarjeta estándar (2,99 % + $0,49) y Advanced (2,89 % + $0,29), más recargo transfronterizo.",
      feeHighlights: [
        "PayPal Checkout comercial en EE. UU. es 3,49 % + $0,49; tarjeta estándar 2,99 % + $0,49.",
        "Empresas aprobadas con PayPal Expanded / Advanced Card Checkout bajan al 2,89 % + $0,29 en EE. UU.",
        "Pagos comerciales transfronterizos añaden +1,50 % y los cambios de divisa suelen aplicar un margen FX de 3 %–4 %.",
      ],
      formulaSummary: [
        "PayPal Checkout (EE. UU.) = Precio × 3,49 % + $0,49",
        "PayPal Checkout internacional = Precio × (3,49 % + 1,50 %) + $0,49 = 4,99 % + $0,49",
        "Advanced Card Checkout (EE. UU.) = Precio × 2,89 % + $0,29",
      ],
      hiddenFeeWarnings: [
        "El diferencial cambiario de PayPal (3 %–4 % sobre el tipo interbancario) es uno de los costes ocultos más altos en cobros internacionales.",
        "PayPal no devuelve la comisión original al emitir un reembolso y cobra $15 por disputas.",
      ],
      bestFor:
        "Freelancers, agencias digitales y tiendas internacionales cuyos clientes prefieren pagar con saldo PayPal.",
      faqs: [
        {
          question: "¿Cuánto cobra PayPal en un pago comercial de $100?",
          answer:
            "En PayPal Checkout nacional de EE. UU. (3,49 % + $0,49), descuenta $3,98 y conservas $96,02. Si es internacional (+1,5 %), descuenta $5,48.",
        },
        {
          question: "¿Cómo acceder a la tarifa reducida de 2,89 % + $0,29 en PayPal?",
          answer:
            "Solicita Advanced Credit and Debit Card Payments en tu cuenta PayPal Business: supera incluso la tarifa estándar 2,9 % + $0,30 de Stripe.",
        },
        {
          question: "¿Cuánto facturar en PayPal para recibir $100 netos?",
          answer:
            "Para un cobro comercial nacional de EE. UU. (3,49 % + $0,49), factura $104,13 para recibir exactamente $100,00 netos.",
        },
      ],
    },
  },
  comparisons: {
    "creem-vs-paddle": {
      title: "Comparativa Creem vs Paddle",
      seoTitle: "Creem vs Paddle: Calculadora MoR (3,9 % vs 5 %) y Beneficio Neto",
      seoDescription:
        "Compara Creem (3,9 % + $0,40 + retiros) frente a Paddle (5 % + $0,50 todo incluido) para saber qué Merchant of Record deja más ganancia neta anual.",
      heroSummary:
        "Ambos ofrecen tarifa plana MoR sin recargos por tarjeta internacional o suscripción: compara el 3,9 % + $0,40 de Creem (+ retiro) frente al 5 % + $0,50 de Paddle.",
      verdictSummary:
        "En checkout, Creem (3,9 % + $0,40) ahorra 1,1 % + $0,10 frente a Paddle (5 % + $0,50). Incluso tras sumar el 1 % (mín. $7) de retiro bancario de Creem, suele ganar a partir de ~$700/mes, mientras Paddle destaca en facturación B2B y PayPal.",
      keyDifferences: [
        { topic: "Tarifa Base MoR", left: "3,9 % + $0,40 todo incluido", right: "5,0 % + $0,50 todo incluido" },
        { topic: "Recargo Intl / Suscripción", left: "$0 extra (incluido)", right: "$0 extra (incluido)" },
        { topic: "Comisión Retiro Bancario", left: "1 % (mínimo $7)", right: "Gratis USD wire/ACH (FX 1,5–3 % no-USD)" },
        { topic: "Retiros Crypto / USDC", left: "Compatible (2 % Polygon USDC)", right: "No compatible" },
        { topic: "IVA / Impuestos Globales (MoR)", left: "Incluido", right: "Incluido" },
      ],
      whenToPickLeft: [
        "Tienes un SaaS indie o app de IA y buscas la tarifa MoR plana más baja (3,9 % + $0,40) con alta rápida.",
        "Quieres retiros en USDC o herramientas integradas de afiliación y reparto de ingresos.",
      ],
      whenToPickRight: [
        "Vendes SaaS B2B y necesitas PayPal, facturación empresarial y cumplimiento global consolidado.",
        "Retiras a una cuenta en USD (Wise/Mercury) sin pagar comisiones de retiro bancario.",
      ],
      faqs: [
        {
          question: "¿Sigue siendo Creem más barato que Paddle tras su 1 % de retiro?",
          answer:
            "Sí en la mayoría de volúmenes por encima de $700/mes. Su coste combinado (~4,86 % + $0,40) sigue venciendo por poco al 5,0 % + $0,50 de Paddle.",
        },
        {
          question: "¿Son ambos Merchant of Record completos?",
          answer: "Sí. Ambos recaudan y remiten IVA, GST e impuestos estadounidenses automáticamente.",
        },
      ],
    },
    "dodo-payments-vs-lemon-squeezy": {
      title: "Comparativa Dodo Payments vs Lemon Squeezy",
      seoTitle: "Dodo Payments vs Lemon Squeezy: Ahorro al Migrar antes de Marzo 2027",
      seoDescription:
        "Compara Dodo Payments (4 % + $0,40) frente al cierre de Lemon Squeezy el 31 de marzo de 2027 (5 % + $0,50 base) en tarjetas locales, internacionales, suscripciones y PayPal.",
      heroSummary:
        "Lemon Squeezy cierra el 31/03/2027: compara tu tarifa actual (5 % + $0,50 base) al migrar a Dodo Payments (4 % + $0,40 base).",
      verdictSummary:
        "Como Lemon Squeezy cerró registros el 16/11/2026 y cesará cobros y renovaciones el 31/03/2027 sin prórrogas, esta comparativa sirve a tiendas existentes que evalúan migrar a Dodo Payments: en pagos con tarjeta ahorras 1 % + $0,10 por venta, mientras que en PayPal Dodo suma +3,0 % frente al +1,5 % anterior.",
      keyDifferences: [
        { topic: "Estado (2027)", left: "MoR activo (abierto a migración)", right: "Cerrado a nuevos · Fin 2027-03-31" },
        { topic: "Tarifa Base MoR (Tarjeta EE. UU.)", left: "4,0 % + $0,40", right: "5,0 % + $0,50 (referencia salida)" },
        { topic: "Recargo Tarjeta Internacional", left: "+1,5 % (5,5 % + $0,40)", right: "+1,5 % (6,5 % + $0,50)" },
        { topic: "Recargo Suscripción", left: "+0,5 %", right: "+0,5 %" },
        { topic: "Recargo PayPal", left: "+3,0 %", right: "+1,5 %" },
        { topic: "Comisiones de Retiro", left: "Gratis ≥ $1.000 ($5 si < $1k)", right: "Variable (~1,5 % FX no-USD)" },
      ],
      whenToPickLeft: [
        "Migras una tienda existente de Lemon Squeezy antes del 31/03/2027 y buscas ahorrar 1 % + $0,10 por venta con tarjeta.",
        "Buscas un MoR activo con alta rápida y métodos locales como India UPI.",
      ],
      whenToPickRight: [
        "No disponible para nuevas tiendas (cerró el 16/11/2026); todos los cobros y renovaciones cesan el 31/03/2027 sin prórrogas.",
        "Se conserva únicamente como referencia de salida mientras migras a Dodo Payments, Paddle, Polar, Creem o Stripe Managed Payments.",
      ],
      faqs: [
        {
          question: "¿Cuándo dejará Lemon Squeezy de procesar pagos y renovaciones?",
          answer:
            "Según docs.lemonsqueezy.com/migration, los nuevos registros cerraron el 16/11/2026, la herramienta a Stripe Managed Payments salió el 02/12/2026, se recomienda empezar a mediados de enero de 2027 (~8 semanas) y el 31/03/2027 cesan todos los cobros y renovaciones sin prórrogas.",
        },
        {
          question: "¿Cuánto ahorro al migrar de Lemon Squeezy a Dodo Payments antes del 31/03/2027?",
          answer:
            "En 100 suscripciones de $29/mes ($2.900/mes) con tarjeta, Dodo Payments ahorra $39/mes ($468/año) tanto en EE. UU. como internacional. Si PayPal pesa mucho, compara también con Paddle (5 % + $0,50 plano).",
        },
        {
          question: "¿Es más caro PayPal en Dodo Payments que antes en Lemon Squeezy?",
          answer:
            "Sí: Dodo suma +3,0 % (7,0 % + $0,40) frente al +1,5 % histórico de Lemon Squeezy (6,5 % + $0,50). Para alto volumen en PayPal, Paddle (5 % + $0,50) suele convenir más.",
        },
        {
          question: "¿Puedo elegir Lemon Squeezy para un SaaS nuevo?",
          answer: "No, cerró registros el 16/11/2026. Compara opciones activas como Dodo Payments, Paddle, Polar.sh o Creem.",
        },
      ],
    },
    "lemon-squeezy-vs-paddle": {
      title: "Comparativa Lemon Squeezy vs Paddle",
      seoTitle: "Lemon Squeezy vs Paddle: Ahorro al Migrar antes de Marzo 2027",
      seoDescription:
        "Compara Lemon Squeezy (cierre 31 de marzo de 2027) frente a la tarifa plana 5 % + $0,50 de Paddle en tarjetas internacionales, PayPal y suscripciones.",
      heroSummary:
        "Lemon Squeezy cierra el 31/03/2027: mide cuánto ahorras al migrar tu tienda actual a la tarifa plana 5 % + $0,50 de Paddle.",
      verdictSummary:
        "Lemon Squeezy cerró nuevos registros el 16/11/2026 y detendrá todos los cobros y renovaciones el 31/03/2027 sin prórrogas. Al migrar a Paddle, los pagos únicos con tarjeta de EE. UU. mantienen el mismo 5 % + $0,50, mientras que suscripciones, tarjetas internacionales y PayPal suelen ahorrar entre 2 % y 3,5 % del bruto.",
      keyDifferences: [
        { topic: "Estado (2027)", left: "Cerrado a nuevos · Fin 2027-03-31", right: "MoR activo (abierto a migración)" },
        { topic: "Tarifa Base MoR", left: "5 % + $0,50 (referencia salida)", right: "5 % + $0,50" },
        { topic: "Tarjeta Internacional", left: "+1,5 % recargo", right: "$0 extra (incluido)" },
        { topic: "Checkout PayPal", left: "+1,5 % recargo", right: "$0 extra (incluido)" },
        { topic: "Renovación Suscripción", left: "+0,5 % recargo", right: "$0 extra (incluido)" },
        { topic: "Cambio Divisa Retiro", left: "Variable (~1,5 %)", right: "1,5 %–3 % si no es USD" },
        { topic: "Impuestos / IVA (MoR)", left: "Solo hasta 2027-03-31", right: "Incluido (activo)" },
      ],
      whenToPickLeft: [
        "No disponible para nuevas tiendas (cerró el 16/11/2026); todos los pagos y renovaciones terminan el 31/03/2027 sin prórrogas.",
        "Úsalo solo como referencia de costes actuales mientras planificas tu migración antes de mediados de enero de 2027 hacia Paddle o Stripe Managed Payments.",
      ],
      whenToPickRight: [
        "Migras una tienda existente de Lemon Squeezy antes del 31/03/2027 con suscripciones, compradores internacionales o PayPal.",
        "Quieres un MoR activo con tarifa fija del 5 % + $0,50 en USD y cero recargos por renovación o tarjetas extranjeras.",
      ],
      faqs: [
        {
          question: "¿Cuándo dejará Lemon Squeezy de procesar pagos y renovaciones?",
          answer:
            "Según docs.lemonsqueezy.com/migration, los registros cerraron el 16/11/2026, la herramienta a Stripe Managed Payments salió el 02/12/2026, se recomienda iniciar a mediados de enero de 2027 (~8 semanas) y el 31/03/2027 cesan todos los cobros y renovaciones sin prórrogas.",
        },
        {
          question: "¿Cuánto ahorras migrando de Lemon Squeezy a Paddle antes del 31/03/2027?",
          answer:
            "En compra única en EE. UU. ambos cuestan 5 % + $0,50. En suscripciones internacionales con tarjeta pasas de 7,0 % + $0,50 a 5 % + $0,50 (2 % de ahorro, o $1.200/año en $5.000/mes), y en PayPal internacional ahorras 3,5 %.",
        },
        {
          question: "¿Mantiene Paddle la misma cobertura MoR de IVA e impuestos?",
          answer: "Sí. Paddle gestiona IVA UE/UK, GST y Sales Tax de EE. UU. de forma continua tras el cierre de Lemon Squeezy el 31/03/2027.",
        },
        {
          question: "¿Elegir Paddle o la herramienta oficial de Stripe Managed Payments?",
          answer:
            "Stripe Managed Payments (app.lemonsqueezy.com/migration) solo aplica a regiones y negocios elegibles. Si no eres elegible o prefieres 5 % + $0,50 todo incluido con PayPal y facturación B2B, Paddle es una alternativa directa excelente.",
        },
      ],
    },
    "polar-vs-paddle": {
      title: "Comparativa Polar.sh vs Paddle",
      seoTitle: "Polar.sh vs Paddle: Tarifas MoR y Punto de Equilibrio",
      seoDescription:
        "Compara los planes escalonados de Polar.sh (Starter, Pro, Growth, Scale) frente a la tarifa fija de Paddle (5 % + $0,50) en EE. UU. e internacional.",
      heroSummary:
        "Compara los planes por tramos de Polar.sh frente al 5 % + $0,50 todo incluido de Paddle, contando recargos internacionales y puntos de equilibrio.",
      verdictSummary:
        "Para SaaS enfocado en EE. UU. con más de ~$1.500/mes, Polar Pro ($20/mes + 3,8 % + $0,40) supera a Paddle (5 % + $0,50). Pero si predominan tarjetas internacionales (+1,5 % en Polar), Paddle mantiene ventaja.",
      keyDifferences: [
        { topic: "Plan $0 / Entrada", left: "5,0 % + $0,50 (Starter)", right: "5,0 % + $0,50" },
        { topic: "Planes por Volumen", left: "Pro 3,8 % · Growth 3,6 % · Scale 3,4 %", right: "A medida enterprise" },
        { topic: "Tarjeta Internacional", left: "+1,5 % recargo", right: "$0 extra (incluido)" },
        { topic: "Recargo Suscripción", left: "0 % (incluido)", right: "0 % (incluido)" },
        { topic: "Merchant of Record", left: "MoR completo", right: "MoR completo" },
      ],
      whenToPickLeft: [
        "Vendes devtools, apps IA u open-source con mayoría de tarjetas en EE. UU. y más de $1.500/mes.",
        "Quieres tramos públicos hasta 3,4 % + $0,30 sin negociar con ventas.",
      ],
      whenToPickRight: [
        "Gran parte de tus clientes están fuera de EE. UU. o pagan con PayPal.",
        "Prefieres una tarifa única del 5 % + $0,50 sin recargos internacionales.",
      ],
      faqs: [
        {
          question: "¿A partir de qué facturación Polar Pro supera a Paddle?",
          answer:
            "En tarjetas de EE. UU., Polar Pro ($20/mes + 3,8 % + $0,40) supera al 5 % + $0,50 de Paddle desde ~$1.379–$1.650/mes.",
        },
        {
          question: "¿Cobra Polar extra por compradores internacionales?",
          answer:
            "Sí, Polar añade +1,5 % a tarjetas de fuera de EE. UU., mientras que Paddle ya lo incluye en el 5 % + $0,50.",
        },
      ],
    },
    "gumroad-vs-lemon-squeezy": {
      title: "Comparativa Gumroad vs Lemon Squeezy",
      seoTitle: "Gumroad vs Lemon Squeezy: Coste de Migración antes de Marzo 2027",
      seoDescription:
        "Compara Gumroad (12,9 % + $0,80 directo / 30 % Discover) con Lemon Squeezy (cierre 31 de marzo de 2027) y mide el impacto real en tus comisiones.",
      heroSummary:
        "Lemon Squeezy cierra el 31/03/2027: calcula cuánto sube tu comisión si migras a Gumroad frente a alternativas activas más económicas.",
      verdictSummary:
        "Aunque históricamente Lemon Squeezy era 5,9 %–7,9 % más barato que Gumroad directo, Lemon Squeezy cerró nuevos registros el 16/11/2026 y dejará de operar el 31/03/2027 sin prórrogas. Mudarse a Gumroad eleva notablemente el coste directo salvo que necesites Discover; compara también Paddle, Dodo Payments, Payhip, Creem o Polar.",
      keyDifferences: [
        { topic: "Estado (2027)", left: "Tienda MoR activa", right: "Cerrado a nuevos · Fin 2027-03-31" },
        { topic: "Venta Directa Tarjeta EE. UU.", left: "12,9 % + $0,80 (10 %+$0,50 + tarj.)", right: "5,0 % + $0,50 (referencia salida)" },
        { topic: "Tarjeta Internacional", left: "~14,4 % + $0,80", right: "6,5 % + $0,50" },
        { topic: "Tráfico Marketplace", left: "Discover integrado (30 %)", right: "Sin marketplace (tráfico propio)" },
        { topic: "Descuento Volumen", left: "Baja a 5 %+$0,50 sobre $20k/mes", right: "Finaliza el 2027-03-31" },
        { topic: "IVA / Impuestos (MoR)", left: "Incluido (activo)", right: "Solo hasta 2027-03-31" },
      ],
      whenToPickLeft: [
        "Buscas una tienda MoR activa sin fricción técnica y aprovechas el tráfico orgánico de Gumroad Discover.",
        "Migras un catálogo pequeño priorizando rapidez sobre comisiones mínimas.",
      ],
      whenToPickRight: [
        "Cerrado a nuevas tiendas desde el 16/11/2026; todos los pagos y renovaciones cesan el 31/03/2027 sin prórrogas.",
        "Úsalo solo como referencia de salida: para pagar menos que en Gumroad, compara Paddle, Dodo, Payhip, Creem o Polar.",
      ],
      faqs: [
        {
          question: "¿Cuándo dejará Lemon Squeezy de procesar pagos y renovaciones?",
          answer:
            "Según docs.lemonsqueezy.com/migration, los registros cerraron el 16/11/2026, la herramienta a Stripe Managed Payments salió el 02/12/2026, se recomienda iniciar a mediados de enero de 2027 (~8 semanas) y el 31/03/2027 cesan todos los cobros y renovaciones sin prórrogas.",
        },
        {
          question: "¿Cuánto más cuesta mover una tienda de Lemon Squeezy a Gumroad?",
          answer:
            "Con 70 ventas directas de $29 ($2.030/mes), Gumroad deduce $317,87/mes frente a los $136,50/mes previos en Lemon Squeezy: $181,37/mes ($2.176/año) adicionales. Compara Paddle (5 % + $0,50), Dodo (4 % + $0,40) o Payhip (Free 5 % + tarjeta / Plus $29 + 2 % + tarjeta).",
        },
        {
          question: "¿Pueden todavía los creadores de Gumroad cambiarse a Lemon Squeezy?",
          answer: "No, Lemon Squeezy cerró registros el 16/11/2026 y cierra el 31/03/2027. Evalúa Payhip, Paddle, Dodo Payments, Polar.sh o Creem.",
        },
        {
          question: "¿Gestionan ambos el IVA de la UE automáticamente?",
          answer: "Ambos operan como MoR, pero Lemon Squeezy cierra el 31/03/2027; Gumroad sigue activo y Paddle, Dodo, Polar o Creem ofrecen MoR a menor comisión.",
        },
      ],
    },
    "stan-store-vs-gumroad": {
      title: "Comparativa Stan Store vs Gumroad",
      seoTitle: "Stan Store vs Gumroad: Calculadora y Punto de Equilibrio ($29/mes)",
      seoDescription:
        "Compara Stan Store ($29/mes + 0 % + Stripe) frente a Gumroad (10 % + $0,50 + Stripe) para ver desde qué ingresos mensuales Stan Store ahorra miles de dólares.",
      heroSummary:
        "Cuota fija de $29/mes + 0 % de comisión frente a $0/mes + 10 % + $0,50 por venta: calcula tu punto exacto de equilibrio.",
      verdictSummary:
        "Por debajo de ~$250–$290/mes gana el $0 mensual de Gumroad. En cuanto superas ~$300/mes, el 0 % de comisión de Stan Store toma ventaja y ahorra más de $1.100/año con $1.200/mes.",
      keyDifferences: [
        { topic: "Plan Mensual Fijo", left: "$29/mes Creator ($99 Pro)", right: "$0/mes" },
        { topic: "Comisión Plataforma", left: "0 % en todos los planes", right: "10 % + $0,50 directo (30 % Discover)" },
        { topic: "Procesamiento Pago", left: "Stripe 2,9 % + $0,30 / PayPal", right: "Tarjeta 2,9 % + $0,30 / PayPal" },
        { topic: "Impuestos (MoR)", left: "Autogestionado", right: "Incluido (MoR)" },
        { topic: "Mejor Canal", left: "Link-in-bio TikTok / IG + embudos", right: "Lanzamiento coste $0 + Discover" },
      ],
      whenToPickLeft: [
        "Ya vendes más de $300/mes desde Instagram, TikTok o YouTube y quieres 0 % comisión.",
        "Quieres checkout móvil, reservas de calendario y upsells en el mismo enlace.",
      ],
      whenToPickRight: [
        "Estás validando un producto bajo $250/mes sin querer pagar cuota fija.",
        "Prefieres que Gumroad liquide automáticamente el IVA europeo e impuestos.",
      ],
      faqs: [
        {
          question: "¿A partir de qué ventas Stan Store sale más barato que Gumroad?",
          answer:
            "Alrededor de $250–$290/mes brutos. Por ejemplo, en diez ventas de $29 ($290/mes), el 10 % + $0,50 de Gumroad cuesta $34, superando ya los $29/mes de Stan.",
        },
        {
          question: "¿Gestiona Stan Store el IVA como Gumroad?",
          answer:
            "No. Gumroad es Merchant of Record y remite impuestos automáticamente; Stan se conecta a tu propio Stripe o PayPal.",
        },
      ],
    },
    "gumroad-vs-payhip": {
      title: "Comparativa Gumroad vs Payhip",
      seoTitle: "Gumroad vs Payhip: Calculadora Free vs Plus vs Pro",
      seoDescription:
        "Compara Gumroad frente a Payhip Free (5 %), Plus ($29/mes + 2 %) y Pro ($99/mes + 0 %) más Stripe/PayPal para elegir la tienda más rentable.",
      heroSummary:
        "Comprueba cuánto aumentan tus ganancias al pasar de Gumroad Directo a Payhip Free, Plus ($29/mes) o Pro ($99/mes) con tu volumen actual.",
      verdictSummary:
        "Payhip gana en precio en todos los niveles de ingresos cuando traes tu propio tráfico: Payhip Free ya ahorra un 5 % + $0,50 desde el día 1, y Plus ($29/mes) recorta aún más desde $967/mes.",
      keyDifferences: [
        { topic: "Tasa Plan Gratuito (Tarjeta EE. UU.)", left: "12,9 % + $0,80", right: "7,9 % + $0,30 (5 % + Stripe)" },
        { topic: "Planes de Pago para Ahorrar", left: "Ninguno (baja a $20k/mes)", right: "Plus $29/mes (2 %) · Pro $99/mes (0 %)" },
        { topic: "Velocidad de Cobro", left: "Pagos semanales / programados", right: "Inmediato vía Stripe/PayPal" },
        { topic: "Tráfico Marketplace", left: "Gumroad Discover (30 %)", right: "Sin marketplace" },
      ],
      whenToPickLeft: [
        "Consigues ventas orgánicas constantes gracias a Gumroad Discover.",
        "Quieres cobertura MoR total sin conectar tu propia cuenta de Stripe o PayPal.",
      ],
      whenToPickRight: [
        "Traes tus propios compradores y prefieres cobros instantáneos con comisiones mucho más bajas.",
        "Vendes más de $1.000/mes y prefieres una cuota fija predecible (Plus o Pro).",
      ],
      faqs: [
        {
          question: "¿Es Payhip realmente más barato que Gumroad incluso en el plan gratis?",
          answer:
            "Sí. Payhip Free cobra 5 % + Stripe (2,9 % + $0,30) = 7,9 % + $0,30. Gumroad Directo cobra 10 % + $0,50 + Stripe = 12,9 % + $0,80.",
        },
        {
          question: "¿Exige Payhip tener cuenta en Stripe o PayPal?",
          answer:
            "Sí. A diferencia de Gumroad, Payhip se conecta directamente a tu Stripe o PayPal para que recibas el dinero al instante.",
        },
      ],
    },
    "buy-me-a-coffee-vs-kofi": {
      title: "Comparativa Buy Me a Coffee vs Ko-fi",
      seoTitle: "Buy Me a Coffee vs Ko-fi: Propinas, Gold y PayPal",
      seoDescription:
        "Compara Buy Me a Coffee (5 % + Stripe + 0,5 % retiro, sin PayPal) frente a Ko-fi (0 % propinas, 5 % tienda, $12 Gold, Stripe y PayPal).",
      heroSummary:
        "Compara el 8,4 % + $0,30 exclusivo de Stripe en Buy Me a Coffee frente al 0 % en propinas puntuales de Ko-fi, su soporte PayPal y Ko-fi Gold.",
      verdictSummary:
        "Ko-fi gana en comisiones en casi todos los escenarios: 0 % de plataforma en propinas puntuales (desactivando Standard), tope de $12/mes con Gold sobre $240/mes y compatibilidad con PayPal. BMAC solo empata si trasladas la tarifa de tarjeta al seguidor.",
      keyDifferences: [
        { topic: "Comisión Propinas Puntuales", left: "5 % fijo", right: "0 % (modo Standard desactivado)" },
        { topic: "Comisión Tienda / Membresías", left: "5 % fijo", right: "5 % Free · 0 % en Gold ($12/mes)" },
        { topic: "Recargo Retiro Stripe", left: "+0,5 % comisión retiro", right: "$0 extra" },
        { topic: "Soporte PayPal", left: "No compatible (solo Stripe)", right: "Compatible (Stripe + PayPal)" },
        { topic: "Seguidor Paga Tarjeta", left: "Selector integrado", right: "No integrado" },
      ],
      whenToPickLeft: [
        "Prefieres una página minimalista y activas que el seguidor cubra las comisiones.",
        "Tu audiencia paga con Apple Pay / tarjeta y no necesitas PayPal.",
      ],
      whenToPickRight: [
        "Quieres 0 % comisión en donaciones puntuales o vendes más de $240/mes en tienda/membresías.",
        "Tus seguidores prefieren pagar con PayPal o vives en un país sin Stripe.",
      ],
      faqs: [
        {
          question: "¿Por qué Ko-fi supera a Buy Me a Coffee en comisiones por defecto?",
          answer:
            "BMAC cobra 5 % + 2,9 % + $0,30 Stripe + 0,5 % retiro (8,4 % + $0,30). Ko-fi cobra 0 % en propinas (2,9 % + $0,30) y topa el resto en $12/mes con Gold.",
        },
        {
          question: "¿Cuál de los dos admite PayPal?",
          answer: "Solo Ko-fi admite cobros por PayPal. Buy Me a Coffee opera únicamente vía Stripe.",
        },
      ],
    },
    "substack-vs-patreon": {
      title: "Comparativa Substack vs Patreon",
      seoTitle: "Substack vs Patreon: Calculadora de Ingresos Netos (13,6 % vs 12,9 %)",
      seoDescription:
        "Compara Substack (13,6 % + $0,30 en web) frente a Patreon (12,9 % + $0,30 Standard o Legacy 5 %–8 %) en pagos mensuales, anuales e iOS.",
      heroSummary:
        "Ambos parten de un 10 % para nuevos creadores: compara cómo afectan Stripe Billing (+0,7 %), los planes antiguos de Patreon y Apple iOS a tu beneficio real.",
      verdictSummary:
        "En pagos web con tarjeta para creadores nuevos, Patreon Standard (12,9 % + $0,30) ahorra un 0,7 % frente a Substack (13,6 % + $0,30) porque Substack repercute el 0,7 % de Stripe Billing. Cuentas antiguas de Patreon (5 %–8 %) ahorran aún más.",
      keyDifferences: [
        { topic: "Comisión Plataforma (Nuevos)", left: "10 %", right: "10 % Standard (post-ago 2025)" },
        { topic: "Procesamiento Web Tarjeta", left: "2,9 % + $0,30 + 0,7 % Billing", right: "2,9 % + $0,30 (Legacy 5 %+$0,10 si ≤$3)" },
        { topic: "Tasa Efectiva Total Web EE. UU.", left: "13,6 % + $0,30", right: "12,9 % + $0,30" },
        { topic: "Motor de Crecimiento", left: "Notes y red de recomendaciones", right: "Niveles de membresía, podcasts y comunidad" },
      ],
      whenToPickLeft: [
        "Tu producto central es una newsletter escrita y quieres aprovechar el sistema de recomendaciones de Substack.",
        "Buscas envío de correos y muro de pago integrados sin configurar nada.",
      ],
      whenToPickRight: [
        "Tienes un podcast, canal de YouTube o comunidad artística con distintos niveles.",
        "Conservas una cuenta Legacy de Patreon al 5 % u 8 %.",
      ],
      faqs: [
        {
          question: "¿Por qué cuesta Substack un 0,7 % más que Patreon en web?",
          answer:
            "Substack repercute el 0,7 % de Stripe Billing además del 2,9 % + $0,30 habitual, sumando 13,6 % + $0,30 frente al 12,9 % + $0,30 de Patreon.",
        },
        {
          question: "¿Cómo reducir comisiones tanto en Substack como en Patreon?",
          answer:
            "Promociona planes anuales (ahorras 11 veces los $0,30 fijos por cobro) e invita a suscribirse desde navegador web en lugar de la app iOS.",
        },
      ],
    },
    "stripe-vs-paypal": {
      title: "Comparativa Stripe vs PayPal",
      seoTitle: "Stripe vs PayPal: Calculadora de Comisiones, Tarjeta y FX",
      seoDescription:
        "Compara Stripe (2,9 % + $0,30 y ACH al 0,8 % con tope de $5) frente a PayPal (3,49 % + $0,49 Checkout o 2,89 % + $0,29 Advanced) en cobros locales e internacionales.",
      heroSummary:
        "Compara la tarifa base de Stripe (2,9 % + $0,30 y ACH con tope de $5) frente a PayPal Checkout (3,49 % + $0,49), PayPal Advanced Card (2,89 % + $0,29) y sus márgenes de divisa.",
      verdictSummary:
        "En pagos estándar, Stripe (2,9 % + $0,30) ahorra un 0,59 % + $0,19 por venta frente a PayPal Checkout (3,49 % + $0,49), además de cobrar ~1 % por cambio de divisa frente al 3 %–4 % de PayPal. Solo PayPal Advanced Card (2,89 % + $0,29) supera por poco a Stripe en tarjetas locales de EE. UU.",
      keyDifferences: [
        { topic: "Tarifa Online Estándar EE. UU.", left: "2,9 % + $0,30 (Tarjetas)", right: "3,49 % + $0,49 (PayPal Checkout)" },
        { topic: "Pago Directo con Tarjeta", left: "2,9 % + $0,30", right: "2,99 % + $0,49 Estándar / 2,89 % + $0,29 Advanced" },
        { topic: "Recargo Internacional", left: "+1,5 % tarjeta internacional", right: "+1,5 % comercial transfronterizo" },
        { topic: "Conversión de Divisa (FX)", left: "+1,0 % conversión", right: "~3,0 %–4,0 % margen cambiario" },
        { topic: "Transferencia Bancaria ACH", left: "0,8 % con tope de $5,00", right: "No estándar en checkout comercial" },
      ],
      whenToPickLeft: [
        "Tus clientes pagan con tarjeta, Apple Pay o ACH en EE. UU. y buscas menores costes fijos y 1 % en FX.",
        "Operas suscripciones SaaS o facturas de alto importe donde el tope de $5 en ACH ahorra cientos de dólares.",
      ],
      whenToPickRight: [
        "Tu audiencia prefiere pagar con saldo PayPal, Pay Later o sin introducir tarjeta.",
        "Tu empresa accede a PayPal Advanced Card (2,89 % + $0,29) en cobros locales en dólares.",
      ],
      faqs: [
        {
          question: "¿Cuánto más barato es Stripe que PayPal en una venta de $50 en EE. UU.?",
          answer:
            "En una venta nacional de $50, Stripe cobra $1,75 (2,9 % + $0,30) frente a $2,24 en PayPal Checkout (3,49 % + $0,49): ahorras $0,49 por pedido ($294/año con 50 pedidos al mes).",
        },
        {
          question: "¿Cuándo resulta PayPal más económico que Stripe?",
          answer:
            "Con cuentas comerciales aprobadas en PayPal Advanced Card (2,89 % + $0,29), la tarifa en tarjetas locales de EE. UU. es 0,01 % y $0,01 menor que Stripe, siempre sin cambio de divisa.",
        },
      ],
    },
    "stripe-vs-paddle": {
      title: "Comparativa Stripe vs Paddle",
      seoTitle: "Stripe vs Paddle: Pasarela Directa vs Merchant of Record Todo Incluido",
      seoDescription:
        "Compara Stripe (2,9 % + $0,30 más recargos de internacional, Billing y Tax) frente a Paddle (5 % + $0,50 MoR todo incluido) en beneficio neto y gestión de IVA.",
      heroSummary:
        "Stripe arranca más bajo (2,9 % + $0,30), pero sumar tarjetas internacionales, Billing (+0,7 %) y Tax (+0,5 %) reduce el margen: calcula cuándo compensa el 5 % + $0,50 de Paddle.",
      verdictSummary:
        "En pagos únicos nacionales en EE. UU., Stripe directo (2,9 % + $0,30) retiene un 2,1 % + $0,20 más que Paddle (5 % + $0,50). Al vender suscripciones SaaS internacionales con Stripe Billing (+0,7 %) y Stripe Tax (+0,5 %), Stripe sube al 5,6 % + $0,30 (6,6 % con FX), superando a Paddle sin presentar tus impuestos.",
      keyDifferences: [
        { topic: "Tarjeta Nacional EE. UU.", left: "2,9 % + $0,30", right: "5,0 % + $0,50 todo incluido" },
        { topic: "Intl + Suscripción + Impuestos", left: "5,6 % + $0,30 (+1,5 % intl, +0,7 % Billing, +0,5 % Tax)", right: "5,0 % + $0,50 todo incluido" },
        { topic: "Declaración Global IVA / Ventas", left: "A cargo del vendedor (Stripe Tax solo calcula)", right: "Incluido — Merchant of Record completo" },
        { topic: "Checkout PayPal", left: "No nativo (integración aparte)", right: "Integrado al 5 % + $0,50 sin recargo" },
        { topic: "Cambio de Divisa en Retiros", left: "+1,0 % conversión", right: "Gratis en USD (~1,5 %–3 % otras divisas)" },
      ],
      whenToPickLeft: [
        "Más del 70 % de tus ingresos proviene de tarjetas de EE. UU. o ACH de alto ticket y ya gestionas impuestos internamente.",
        "Necesitas lógica de facturación a medida, pagos divididos con Connect o control total del procesador.",
      ],
      whenToPickRight: [
        "Vendes SaaS a clientes globales y quieres delegar IVA europeo, UK VAT, GST e impuestos estatales en EE. UU.",
        "Tus ventas internacionales y por PayPal empujan a Stripe cerca o por encima del 5 % + $0,50 de Paddle.",
      ],
      faqs: [
        {
          question: "¿Puede salir más caro Stripe directo que Paddle?",
          answer:
            "Sí. En suscripciones internacionales con Stripe Billing (+0,7 %) y Stripe Tax (+0,5 %), Stripe llega al 5,6 % + $0,30 (6,6 % con 1 % de FX), por encima del 5 % + $0,50 de Paddle en USD y sin cubrir tus declaraciones fiscales.",
        },
        {
          question: "¿Stripe Tax convierte a Stripe en Merchant of Record como Paddle?",
          answer:
            "No. Stripe Tax (+0,5 %) calcula el impuesto y vigila umbrales, pero sigues siendo legalmente responsable de registrarte, presentar y abonar los impuestos.",
        },
      ],
    },
    "whop-vs-gumroad": {
      title: "Comparativa Whop vs Gumroad",
      seoTitle: "Whop vs Gumroad: 2,7 % Base Frente al 12,9 % Directo",
      seoDescription:
        "Compara Whop (2,7 % + $0,30 base más módulos opcionales de Radar, Billing y Tax) frente a Gumroad (12,9 % + $0,80 directo / 30 % Discover) en productos digitales.",
      heroSummary:
        "Compara la tarifa inicial de Whop (2,7 % + $0,30 con módulos opcionales) frente al 10 % + $0,50 (+ tarjeta) directo de Gumroad y el 30 % de Discover.",
      verdictSummary:
        "Con tráfico propio, Whop supera con holgura a Gumroad Direct: incluso activando Radar/3DS ($0,10), Billing (+0,5 %) y Tax Remittance (+2,0 %) —5,2 % + $0,40 en total—, Whop ahorra más de un 7,7 % + $0,40 por venta frente al 12,9 % + $0,80 de Gumroad.",
      keyDifferences: [
        { topic: "Tarjeta Directa EE. UU.", left: "2,7 % + $0,30 (+ $0,10 Radar/3DS)", right: "12,9 % + $0,80 (10 %+$0,50 + tarjeta)" },
        { topic: "Módulos Opcionales", left: "+0,5 % Billing · +2 % Tax · +3 % app legacy", right: "Incluido en el 10 %+$0,50" },
        { topic: "Descubrimiento en Marketplace", left: "Whop Marketplace (opcional)", right: "Gumroad Discover (30 % todo incluido)" },
        { topic: "Cumplimiento Fiscal Global", left: "Módulo opcional de remisión +2 %", right: "Merchant of Record incluido" },
        { topic: "Soporte PayPal y ACH", left: "ACH EE. UU. (0,8 % tope $5), sin PayPal", right: "Soporta PayPal, sin ACH" },
      ],
      whenToPickLeft: [
        "Traes tus propios compradores a cursos, comunidades de pago o software y quieres comisiones desde 2,7 % + $0,30.",
        "Gestionas membresías en Discord/Telegram o cohortes y buscas retener mucho más margen que en Gumroad.",
      ],
      whenToPickRight: [
        "Vendes descargas digitales simples y prefieres MoR automático desde la primera venta sin configuración fiscal.",
        "Aceptas pagos con PayPal o aprovechas el tráfico orgánico de Gumroad Discover.",
      ],
      faqs: [
        {
          question: "¿Cuánto ahorro pasando $2.000/mes de Gumroad a Whop?",
          answer:
            "Con 70 ventas locales de $29 ($2.030/mes), Gumroad retiene $317,87/mes mientras Whop con Radar/3DS cobra $82,81/mes: ahorras $235/mes ($2.820/año), e incluso con +2 % Tax y +0,5 % Billing ahorras más de $2.200/año.",
        },
        {
          question: "¿Admite Whop pagos con PayPal como Gumroad?",
          answer:
            "No. Whop procesa tarjetas, Apple Pay, Google Pay y ACH en EE. UU., mientras que Gumroad sí admite tarjetas y PayPal.",
        },
      ],
    },
    "whop-vs-stan-store": {
      title: "Comparativa Whop vs Stan Store",
      seoTitle: "Whop vs Stan Store: $0/mes Frente a $29/mes en Tienda para Creadores",
      seoDescription:
        "Compara Whop ($0/mes + 2,7 % + $0,30 base + extras) frente a Stan Store ($29–$299/mes + 0 % comisión + Stripe 2,9 % + $0,30) según tu volumen mensual.",
      heroSummary:
        "Cuota mensual de $0 con complementos modulares en Whop frente a $29–$299/mes con 0 % comisión + Stripe en Stan Store: descubre cuál deja mayor ingreso neto.",
      verdictSummary:
        "Si solo usas el checkout base (2,7 % + $0,40 con Radar/3DS), Whop vence a Stan Store Creator ($29/mes + 2,9 % + $0,30) en casi cualquier volumen al evitar la cuota mensual y cobrar un 0,2 % menos. Stan Store solo adelanta si activas los extras de +2 % Tax o +3 % app en Whop con ventas altas, o si necesitas su link-in-bio y PayPal.",
      keyDifferences: [
        { topic: "Cuota Mensual Fija", left: "$0/mes", right: "$29/mes Creator · $99 Pro · $299 Max" },
        { topic: "Tarifa Base Tarjeta EE. UU.", left: "2,7 % + $0,30 (+ $0,10 Radar/3DS)", right: "0 % Stan + Stripe 2,9 % + $0,30" },
        { topic: "Funciones Avanzadas", left: "+0,5 % Billing · +2 % Tax · +3 % app legacy", right: "Embudos y upsells incluidos en $99 Pro" },
        { topic: "Checkout con PayPal", left: "No disponible (Tarjetas + ACH)", right: "Disponible (3,49 % + $0,49)" },
        { topic: "Mejor Encaje de Canal", left: "Comunidades de pago, cohortes y productos", right: "Link-in-bio móvil en TikTok/IG y reservas" },
      ],
      whenToPickLeft: [
        "Quieres $0 de coste fijo mensual mientras lanzas ofertas, cursos o comunidades de pago.",
        "Cobras mentorías de ticket alto vía ACH EE. UU. (0,8 % con tope de $5) sin necesitar PayPal.",
      ],
      whenToPickRight: [
        "Vendes desde la bio de TikTok o Instagram y buscas checkout móvil rápido, agenda de citas y correos incluidos.",
        "Tus clientes usan PayPal o tu facturación hace que $29/mes fijos salgan mejor que los módulos +2 %/+3 % de Whop.",
      ],
      faqs: [
        {
          question: "¿Es Whop más barato que Stan Store?",
          answer:
            "En cobros básicos con tarjeta en EE. UU., sí: Whop ($0/mes + 2,7 % + $0,40 con Radar/3DS) ahorra los $29/mes fijos y 0,2 % por venta frente a Stan Store ($29/mes + 2,9 % + $0,30). Si activas +2 % Tax o +3 % app en Whop, Stan Store alcanza el equilibrio entre $1.000 y $1.500/mes.",
        },
        {
          question: "¿Alguno de los dos actúa como Merchant of Record completo?",
          answer:
            "Ninguno lo es por defecto. Stan Store deja la gestión fiscal al creador, y Whop ofrece un complemento opcional de remisión fiscal por +2 %.",
        },
      ],
    },
  },
};
