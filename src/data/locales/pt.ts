import type { LocaleDataBundle } from "./types.ts";

export const PT_DATA: LocaleDataBundle = {
  locale: "pt",
  platforms: {
    creem: {
      category: "Merchant of Record",
      headlineRate: "3,9% + $0,40 tudo incluso (MoR)",
      seoTitle: "Calculadora de Taxas Creem: 3,9% + $0,40 MoR e Saques",
      seoDescription:
        "Calcule seu repasse líquido exato na Creem.io com taxa fixa MoR de 3,9% + $0,40 sem adicionais internacionais ou de assinatura, mais saques bancários e USDC.",
      heroSummary:
        "Taxa fixa MoR de 3,9% + $0,40 sem acréscimos para cartão internacional ou assinatura — com simulação de saque bancário (1%, mín. $7) e USDC (2%).",
      feeHighlights: [
        "Preço padrão Merchant of Record fixo em 3,9% + $0,40 por venda sem mensalidade e com impostos globais incluídos.",
        "Compras avulsas, assinaturas e cartões internacionais mantêm 3,9% + $0,40 sem taxas empilhadas.",
        "Atenção ao saque: transferência bancária custa 1% (mínimo $7, dias 1 e 15) e Polygon USDC custa 2%.",
      ],
      formulaSummary: [
        "Taxa no checkout (qualquer cartão / assinatura / global) = Preço × 3,9% + $0,40",
        "Com saque bancário = Taxa checkout + max($7, Líquido × 1,0%)",
        "Com saque USDC (Polygon) = Taxa checkout + Líquido × 2,0%",
      ],
      hiddenFeeWarnings: [
        "Mais barata que a Paddle no checkout (3,9% vs 5%), mas o saque bancário de 1% (mín. $7) reduz a vantagem em volumes baixos.",
        "Recursos opcionais adicionam percentual: Afiliados (+2%), Divisão de receita (+2%) e Recuperação de carrinho (+5%).",
      ],
      bestFor:
        "SaaS independentes, apps de IA e criadores globais que querem MoR ágil abaixo dos 5% da Paddle.",
      faqs: [
        {
          question: "Qual é a taxa exata da Creem?",
          answer:
            "A Creem cobra 3,9% + $0,40 fixo por transação com mensalidade $0 e impostos globais inclusos como MoR. Saques somam 1% via banco (mín. $7) ou 2% em USDC.",
        },
        {
          question: "A Creem continua mais barata que a Paddle após o saque?",
          answer:
            "Sim acima de cerca de $700/mês (~4,86% + $0,40 efetivo contra 5% + $0,50 da Paddle em USD).",
        },
        {
          question: "A Creem cobra extra por cartões internacionais ou assinaturas?",
          answer:
            "Não. A Creem mantém 3,9% + $0,40 tanto para compradores internacionais quanto para assinaturas recorrentes.",
        },
      ],
    },
    dodo: {
      category: "Merchant of Record",
      headlineRate: "4,0% + $0,40 (+ intl / assin. / PayPal)",
      seoTitle: "Calculadora Dodo Payments: Taxa MoR 4% + $0,40 e Adicionais",
      seoDescription:
        "Calcule seu repasse líquido real na Dodo Payments após 4% + $0,40 base MoR, +1,5% internacional, +0,5% assinatura e +3% de PayPal.",
      heroSummary:
        "Simule a taxa base MoR da Dodo Payments (4% + $0,40) junto com cartões internacionais (+1,5%), assinaturas (+0,5%) e PayPal/BNPL (+3%).",
      feeHighlights: [
        "MoR sob demanda a partir de 4,0% + $0,40 para cartões dos EUA, mensalidade $0 e conformidade fiscal global.",
        "Adicionais se acumulam: +1,5% internacional, +0,5% assinaturas/uso e +3,0% para PayPal ou BNPL.",
        "Saques padrão ≥ $1.000 são gratuitos ($5 abaixo de $1.000; $25 via SWIFT USD para bancos fora dos EUA).",
      ],
      formulaSummary: [
        "Cartão EUA avulso = Preço × 4,0% + $0,40",
        "Assinatura cartão internacional = Preço × (4,0% + 1,5% + 0,5%) + $0,40 = 6,0% + $0,40",
        "Checkout PayPal / BNPL = Base + 3,0% adicional",
      ],
      hiddenFeeWarnings: [
        "Em assinaturas internacionais com cartão, os extras levam a Dodo a 6,0% + $0,40 — acima do plano fixo de 5% + $0,50 da Paddle.",
        "PayPal adiciona +3,0% e reembolsos têm taxa de $1,00 ($30 por chargeback).",
      ],
      bestFor:
        "Times de SaaS globais e devs de IA fora dos EUA focados em pagamentos por cartão e métodos locais.",
      faqs: [
        {
          question: "Quanto a Dodo Payments cobra na prática?",
          answer:
            "Base de 4% + $0,40 para compras avulsas nos EUA, +1,5% internacional, +0,5% assinaturas e +3,0% PayPal/BNPL, sem mensalidade.",
        },
        {
          question: "A Dodo Payments é mais barata que a Lemon Squeezy?",
          answer:
            "No cartão sim (1% + $0,10 mais barata no doméstico e internacional). Já no PayPal, a Lemon Squeezy (+1,5%) vence a Dodo (+3,0%).",
        },
        {
          question: "A Dodo Payments cobra taxa de saque?",
          answer:
            "Saques padrão de $1.000+ são grátis; abaixo disso custam $5 e remessas SWIFT USD fora dos EUA custam $25.",
        },
      ],
    },
    paddle: {
      category: "Merchant of Record",
      headlineRate: "5% + $0,50 tudo incluso (MoR)",
      seoTitle: "Calculadora de Taxas Paddle: Repasse MoR e Spread Cambial",
      seoDescription:
        "Calcule seu lucro líquido exato na Paddle com tarifa fixa MoR de 5% + $0,50 sem adicionais internacionais ou PayPal e simulação de câmbio FX.",
      heroSummary:
        "Tarifa fixa MoR de 5% + $0,50 sem acréscimos para cartões internacionais, PayPal ou assinaturas — fique atento apenas ao câmbio fora de USD.",
      feeHighlights: [
        "Taxa única MoR transparente de 5% + $0,50 para compras nacionais, internacionais, PayPal e assinaturas.",
        "Zero adicionais ocultos no checkout tornam a Paddle previsível para SaaS B2B global.",
        "Principal custo extra: sacar fora de USD costuma incluir spread cambial de 1,5%–3%.",
      ],
      formulaSummary: [
        "Liquidação em USD (qualquer cartão / PayPal / assinatura) = Preço × 5% + $0,50",
        "Saque fora de USD (estimado) = Preço × 5% + $0,50 + ~2,0% câmbio FX",
      ],
      hiddenFeeWarnings: [
        "Configure seu recebimento em USD (ex.: Wise Business ou Mercury) para evitar o spread automático de 1,5%–3%.",
        "Em tickets abaixo de $10, a taxa fixa de $0,50 eleva a alíquota efetiva acima de 10%.",
      ],
      bestFor:
        "SaaS B2B globais e softwares por assinatura com alta proporção de clientes internacionais e PayPal.",
      faqs: [
        {
          question: "A Paddle cobra mais caro por cartões internacionais ou PayPal?",
          answer:
            "Não. Os 5% + $0,50 já cobrem cartões internacionais, PayPal, Apple Pay e assinaturas recorrentes.",
        },
        {
          question: "Como evitar a taxa de câmbio da Paddle?",
          answer:
            "Mantenha a moeda de saque em USD e transfira para uma conta americana multimoeda como Wise Business ou Mercury.",
        },
        {
          question: "A Paddle cuida de IVA europeu e impostos dos EUA?",
          answer:
            "Sim. Como Merchant of Record, a Paddle calcula, cobra e recolhe IVA, GST e impostos estaduais globalmente.",
        },
      ],
    },
    polar: {
      category: "Merchant of Record",
      headlineRate: "De 5%+$0,50 até 3,4%+$0,30",
      seoTitle: "Calculadora Polar.sh: Planos Escalonados e Ponto de Equilíbrio",
      seoDescription:
        "Calcule seu repasse líquido na Polar.sh em Starter ($0), Pro ($20), Growth ($100) e Scale ($400) e veja o volume exato para migrar de plano.",
      heroSummary:
        "Compare os 4 planos MoR escalonados da Polar.sh (Starter a Scale) e descubra automaticamente o faturamento mensal onde o upgrade compensa.",
      feeHighlights: [
        "Quatro planos públicos: Starter ($0/mês, 5%+$0,50), Pro ($20/mês, 3,8%+$0,40), Growth ($100/mês, 3,6%+$0,35) e Scale ($400/mês, 3,4%+$0,30).",
        "0% de adicional por assinatura em todos os planos.",
        "Cartões fora dos EUA pagam +1,5% e saques repassam a taxa de transferência da Stripe Connect.",
      ],
      formulaSummary: [
        "Starter ($0/mês) = Preço × 5,0% + $0,50",
        "Pro ($20/mês) = $20/mês + Preço × 3,8% + $0,40 (vence Starter acima de ~$1.379/mês)",
        "Growth ($100/mês) = $100/mês + Preço × 3,6% + $0,35 (vence Pro acima de ~$5.634/mês)",
        "Scale ($400/mês) = $400/mês + Preço × 3,4% + $0,30 (vence Growth acima de ~$19.048/mês)",
      ],
      hiddenFeeWarnings: [
        "Cartões internacionais ainda somam +1,5% na Polar.sh — ative compradores internacionais ao comparar com Paddle ou Creem.",
        "Os saques repassam a tarifa da Stripe ($2/mês ativo + 0,25% + $0,25).",
      ],
      bestFor:
        "Ferramentas dev, SaaS de IA e open-source acima de $1.500/mês com maioria de cartões dos EUA.",
      faqs: [
        {
          question: "Quando o Polar.sh Pro ($20/mês) fica mais barato que o Starter ($0)?",
          answer:
            "Como reduz a taxa de 5%+$0,50 para 3,8%+$0,40, costuma empatar e vencer a partir de ~$1.379–$1.650/mês.",
        },
        {
          question: "A Polar.sh cobra extra em assinaturas?",
          answer: "Não. A Polar zerou o adicional de 0,5% em assinaturas em seus planos.",
        },
        {
          question: "A Polar.sh é mais barata que a Paddle?",
          answer:
            "Para SaaS com maioria de cartões dos EUA acima de ~$1.500/mês, sim. Se predominam compradores fora dos EUA, a Paddle costuma seguir competitiva.",
        },
      ],
    },
    "lemon-squeezy": {
      category: "Merchant of Record",
      headlineRate: "5% + $0,50 (+ até 3,5% adicionais)",
      seoTitle: "Calculadora Lemon Squeezy: Encerramento Março 2027 e Custo de Migração",
      seoDescription:
        "Use a taxa atual da Lemon Squeezy (5% + $0,50 até 8,5% + $0,50) como referência antes do encerramento em 31 de março de 2027 frente a Paddle, Dodo, Polar, Creem, Payhip e Gumroad.",
      heroSummary:
        "A Lemon Squeezy encerra em 31/03/2027 — mantenha sua taxa atual (5%–8,5% + $0,50) como referência para comparar a migração para alternativas ativas.",
      feeHighlights: [
        "A taxa base MoR de 5% + $0,50 é mantida aqui exclusivamente como referência de saída antes do encerramento em 31/03/2027.",
        "Adicionais somam-se por venda: +1,5% fora dos EUA, +1,5% PayPal e +0,5% assinaturas (até 8,5% + $0,50).",
        "Novos cadastros encerraram em 16/11/2026 e a ferramenta para Stripe Managed Payments foi lançada em 02/12/2026 (regiões elegíveis); compare também Paddle, Dodo Payments, Polar.sh, Creem, Payhip e Gumroad.",
      ],
      formulaSummary: [
        "Compra única cartão EUA = Preço × 5% + $0,50",
        "Assinatura cartão internacional = Preço × (5% + 1,5% + 0,5%) + $0,50 = 7,0% + $0,50",
        "Assinatura PayPal internacional = Preço × (5% + 1,5% + 1,5% + 0,5%) + $0,50 = 8,5% + $0,50",
      ],
      hiddenFeeWarnings: [
        "Prazo oficial: em 31/03/2027 a Lemon Squeezy encerra todas as cobranças e renovações de assinaturas sem prorrogação (início recomendado até meados de janeiro de 2027, ~8 semanas).",
        "Em SaaS global por assinatura sua taxa atual chega a 7,0%–8,5% + $0,50; migrar para Paddle ou Creem costuma recuperar 2%–3,5% do faturamento bruto.",
      ],
      bestFor:
        "Lojas existentes na Lemon Squeezy comparando custos de saída antes do encerramento em 31/03/2027 (novos cadastros fechados desde 16/11/2026).",
      faqs: [
        {
          question: "Quando a Lemon Squeezy para de processar transações e renovações de assinaturas?",
          answer:
            "Conforme docs.lemonsqueezy.com/migration, a Lemon Squeezy encerrou novos usuários e lojas em 16/11/2026, lançou a ferramenta oficial para o Stripe Managed Payments em 02/12/2026, recomenda iniciar a migração até meados de janeiro de 2027 (~8 semanas) e encerra todas as cobranças e renovações em 31/03/2027 sem prorrogação.",
        },
        {
          question: "Quanto mudam as taxas ao migrar uma loja da Lemon Squeezy antes de 31/03/2027?",
          answer:
            "Frente à base de 5% + $0,50 da Lemon Squeezy (7,0%–8,5% + $0,50 com adicionais): Paddle (5% + $0,50 fixo USD) economiza 2%–3,5% em assinaturas globais; Dodo Payments (4% + $0,40 base) economiza 1% + $0,10 em cartões; Creem (3,9% + $0,40 + saque) reduz ainda mais o checkout; Payhip (Free 5% + cartão / Plus $29 + 2% + cartão) sai mais barato em tráfego próprio sem MoR global; Gumroad direto (10% + $0,50 + cartão) custa ~5,9%–7,9% a mais.",
        },
        {
          question: "Por que a Lemon Squeezy cobrava mais que 5% + $0,50?",
          answer:
            "Porque adiciona +1,5% para cartões fora dos EUA, +1,5% para PayPal e +0,5% para renovações, podendo chegar a 8,5% + $0,50.",
        },
        {
          question: "Devo migrar com o Stripe Managed Payments ou ir para a Paddle?",
          answer:
            "Se seu negócio e país forem elegíveis ao Stripe Managed Payments (app.lemonsqueezy.com/migration), a ferramenta oficial facilita transferir assinaturas. Caso contrário — ou se preferir MoR fixo de 5% + $0,50 sem adicionais internacionais ou de PayPal — a Paddle é uma ótima alternativa direta.",
        },
        {
          question: "Novos vendedores ainda podem criar conta na Lemon Squeezy?",
          answer:
            "Não. Os cadastros fecharam em 16/11/2026 e o serviço encerra em 31/03/2027. Escolha uma plataforma ativa como Paddle, Dodo Payments, Polar.sh, Creem, Payhip, Gumroad ou Stripe.",
        },
      ],
    },
    gumroad: {
      category: "Merchant of Record",
      headlineRate: "10% + $0,50 (+ cartão) / 30% Discover",
      seoTitle: "Calculadora de Taxas Gumroad: Direto vs Discover e Preço Reverso",
      seoDescription:
        "Calcule seu repasse exato no Gumroad após 10% + $0,50 direto mais cartão/PayPal, queda para 5% acima de $20k ou taxa de 30% do Discover.",
      heroSummary:
        "Simule vendas diretas no Gumroad (12,9% + $0,80 real nos EUA), pedidos do Discover (30%) e o desconto automático para 5% acima de $20.000/mês.",
      feeHighlights: [
        "Vendas diretas cobram 10% + $0,50 da plataforma mais processamento de cartão (2,9% + $0,30) ou PayPal (3,49% + $0,49).",
        "Acima de $20.000 no mês em vendas diretas, a taxa da plataforma cai de 10% para 5% + $0,50 sobre o excedente.",
        "Pedidos gerados pelo marketplace Gumroad Discover custam 30% tudo incluso.",
      ],
      formulaSummary: [
        "Venda direta cartão EUA = Preço × 10% + $0,50 + Preço × 2,9% + $0,30 = 12,9% + $0,80",
        "Venda direta PayPal = Preço × 10% + $0,50 + Preço × 3,49% + $0,49 = 13,49% + $0,99",
        "Gumroad Discover = Preço × 30% (tudo incluso)",
      ],
      hiddenFeeWarnings: [
        "O processamento de cartão NÃO está incluso nos 10% divulgados — você já parte de 12,9% + $0,80.",
        "Em um ebook de $9, os $0,80 fixos consomem sozinhos 8,9%, levando a taxa real acima de 21,7%.",
      ],
      bestFor:
        "Criadores validando o primeiro produto digital com zero mensalidade fixa ou buscando tráfego orgânico do Discover.",
      faqs: [
        {
          question: "Quanto o Gumroad desconta realmente?",
          answer:
            "Em venda direta EUA até $20.000/mês, cobra 10% + $0,50 mais 2,9% + $0,30 = 12,9% + $0,80. Em $29 você fica com $24,46.",
        },
        {
          question: "O Gumroad ainda cobra 30% no Discover?",
          answer:
            "Sim, vendas atribuídas ao Discover têm taxa única de 30%. Se você traz 100% do tráfego, pode desligar o Discover.",
        },
        {
          question: "Quando a taxa do Gumroad cai de 10% para 5%?",
          answer:
            "Na parcela de vendas diretas que ultrapassar $20.000 dentro de um mesmo mês calendário (taxas do cartão continuam à parte).",
        },
        {
          question: "O Gumroad recolhe IVA europeu e impostos dos EUA?",
          answer:
            "Sim, atua como Merchant of Record recolhendo e repassando IVA, GST e impostos aplicáveis automaticamente.",
        },
      ],
    },
    "stan-store": {
      category: "Loja para Criadores",
      headlineRate: "0% taxa ($29–$299/mês + cartão)",
      seoTitle: "Calculadora Stan Store: 0% Comissão + Stripe e Ponto de Equilíbrio",
      seoDescription:
        "Calcule seu repasse na Stan Store em Creator ($29/mês), Pro ($99/mês) e Max ($299/mês) com 0% de comissão mais Stripe/PayPal.",
      heroSummary:
        "Zero comissão de plataforma em todos os planos — apenas mensalidade ($29–$299/mês) mais Stripe ou PayPal. Descubra quando supera o Gumroad.",
      feeHighlights: [
        "0% de taxa de transação em todos os planos: Creator ($29/mês), Creator Pro ($99/mês) e Max ($299/mês).",
        "Aplicam-se taxas de processamento terceiras: Stripe (2,9% + $0,30 EUA, +1,5% intl) ou PayPal (3,49% + $0,49).",
        "Contra o Gumroad Direto (10% + $0,50 extras), o plano Creator ($29/mês) compensa acima de ~$250–$290/mês.",
      ],
      formulaSummary: [
        "Creator ($29/mês) = $29/mês + 0% Stan + Stripe (2,9% + $0,30)",
        "Creator Pro ($99/mês) = $99/mês + 0% Stan + Stripe (2,9% + $0,30)",
        "Saque bancário Stripe = 0,25% + $0,25 por transferência (mín. $1,00)",
      ],
      hiddenFeeWarnings: [
        "Abaixo de ~$290/mês em vendas, a mensalidade de $29 custa mais que plataformas sem taxa fixa como Payhip Free ou Gumroad.",
        "A Stan Store não é MoR — obrigações de impostos e IVA ficam por conta do vendedor.",
      ],
      bestFor:
        "Criadores no TikTok, Instagram e YouTube vendendo guias, mentorias e cursos acima de $500/mês via link na bio.",
      faqs: [
        {
          question: "A Stan Store realmente cobra 0% por transação?",
          answer:
            "Sim, 0% da Stan em todos os planos. Porém Stripe (2,9% + $0,30) ou PayPal (3,49% + $0,49) cobram processamento normal.",
        },
        {
          question: "Quando a Stan Store ($29/mês) fica mais barata que o Gumroad?",
          answer:
            "Por economizar os 10% + $0,50 extras do Gumroad, paga-se a partir de cerca de $250–$290 mensais.",
        },
        {
          question: "Qual a diferença entre Stan Creator ($29) e Creator Pro ($99)?",
          answer:
            "Ambos têm 0% de comissão; o Pro adiciona e-mail marketing, upsells, order bumps, parcelamento, Klarna/Afterpay e afiliados.",
        },
      ],
    },
    payhip: {
      category: "Loja para Criadores",
      headlineRate: "5% Free / 2% Plus / 0% Pro (+ cartão)",
      seoTitle: "Calculadora Payhip: Ponto de Equilíbrio Free vs Plus vs Pro",
      seoDescription:
        "Calcule seu repasse líquido na Payhip com Free (5%), Plus ($29/mês + 2%) e Pro ($99/mês + 0%) mais Stripe/PayPal e encontre o plano ideal.",
      heroSummary:
        "Calcule ganhos líquidos na Payhip após plataforma + Stripe/PayPal e identifique automaticamente se Free, Plus ($29/mês) ou Pro ($99/mês) rende mais.",
      feeHighlights: [
        "Os 3 planos liberam os mesmos recursos — você sobe de plano apenas para cortar a comissão por venda.",
        "Pontos exatos: Plus ($29/mês, 2%) vence Free (5%) em $967/mês; Pro ($99/mês, 0%) vence Plus em $3.500/mês.",
        "Stripe (2,9% + $0,30) ou PayPal (3,49% + $0,49) incidem em qualquer plano.",
      ],
      formulaSummary: [
        "Free Forever = Preço × 5% + Stripe (2,9% + $0,30) = 7,9% + $0,30",
        "Plus ($29/mês) = $29/mês + Preço × 2% + Stripe (2,9% + $0,30)",
        "Pro ($99/mês) = $99/mês + 0% Payhip + Stripe (2,9% + $0,30)",
      ],
      hiddenFeeWarnings: [
        "Nunca fique no plano Free acima de $1.000/mês — migrar para o Plus ($29/mês) gera economia imediata.",
        "Mesmo no plano Pro (0% Payhip), há taxas de cartão do Stripe ou PayPal (~2,9% + $0,30).",
      ],
      bestFor:
        "Vendedores de ebooks, cursos e templates migrando do Gumroad para cortar taxas de 12,9% para 3%–7,9%.",
      faqs: [
        {
          question: "Quando devo subir do Payhip Free para Plus ou Pro?",
          answer:
            "Mude para Plus ($29/mês) ao passar de $967/mês e para Pro ($99/mês) ao passar de $3.500/mês.",
        },
        {
          question: "Quanto a Payhip é mais barata que o Gumroad?",
          answer:
            "Mesmo no Payhip Free (7,9% + $0,30), você economiza 5% + $0,50 por venda frente ao Gumroad Direto (12,9% + $0,80).",
        },
        {
          question: "A Payhip cuida de IVA da UE e Reino Unido?",
          answer:
            "Sim, automatiza cobrança e repasse de IVA UE/UK em produtos digitais conectando-se direto ao seu Stripe ou PayPal.",
        },
      ],
    },
    whop: {
      category: "Loja para Criadores",
      headlineRate: "2,7% + $0,30 (+ opcionais)",
      seoTitle: "Calculadora Whop: Base 2,7% + $0,30 e Adicionais Ocultos",
      seoDescription:
        "Calcule seu repasse real no Whop incluindo 2,7% + $0,30 base, Radar/3DS, cartão internacional, Billing (+0,5%), Tax (+2%) e apps (+3%).",
      heroSummary:
        "O Whop parte de 2,7% + $0,30, mas Radar/3DS, cobrança recorrente, gestão fiscal e apps de comunidade somam rápido. Ative cada opção ao vivo.",
      feeHighlights: [
        "Processamento base doméstico nos EUA a partir de 2,7% + $0,30 sem mensalidade.",
        "Adicionais comuns: $0,07 Radar + $0,03 3DS, +1,5% internacional, +1% FX, +0,5% Billing e +2% gestão fiscal opcional.",
        "Apps de comunidade legados ou opcionais (Discord, Telegram, TradingView) ainda podem cobrar +3% quando ativados.",
      ],
      formulaSummary: [
        "Cartão direto base = Preço × 2,7% + $0,30 (+ $0,10 Radar/3DS)",
        "Com Billing + Gestão Fiscal = Preço × (2,7% + 0,5% + 2,0%) + $0,40 = 5,2% + $0,40",
        "Com App + Internacional = +3,0% (app) + 1,5% (intl)",
      ],
      hiddenFeeWarnings: [
        "Confira se usa Billing (+0,5%), Tax (+2%) ou apps (+3%) antes de comparar o Whop a Stripe ou Paddle.",
        "Disputas (chargebacks) cobram $15 por ocorrência.",
      ],
      bestFor:
        "Comunidades pagas no Discord/Telegram, turmas de mentoria e vendedores de infoprodutos.",
      faqs: [
        {
          question: "Qual é a taxa real do Whop?",
          answer:
            "Vendas avulsas nos EUA custam 2,7% + $0,30 (+ ~$0,10 Radar/3DS). Com Billing (0,5%), Tax (2%) e internacional (1,5%) chega a 6,7% + $0,40.",
        },
        {
          question: "O Whop atua como Merchant of Record?",
          answer:
            "Oferece módulo opcional de +2% (Tax & Remittance) para EUA/UE/UK, ou permite gerenciar impostos por conta própria pagando menos.",
        },
      ],
    },
    buymeacoffee: {
      category: "Newsletters e Assinaturas",
      headlineRate: "5% + Stripe (8,4% + $0,30 real EUA)",
      seoTitle: "Calculadora Buy Me a Coffee: 8,4% + $0,30 e Repasse ao Apoiador",
      seoDescription:
        "Calcule seu líquido no Buy Me a Coffee após 5% plataforma, Stripe 2,9% + $0,30, 0,5% saque, +1% internacional e opção de taxa paga pelo apoiador.",
      heroSummary:
        "Simule a taxa real de 8,4% + $0,30 do Buy Me a Coffee (5% + Stripe + 0,5% saque), adicional internacional (+1%) e opção de repassar a taxa ao apoiador.",
      feeHighlights: [
        "Mensalidade $0 com taxa fixa de 5% em gorjetas avulsas, assinaturas e loja.",
        "A Stripe soma 2,9% + $0,30 por cartão + 0,5% de saque (+1,0% fora dos EUA, +0,5% recorrência), totalizando 8,4% + $0,30 nos EUA.",
        "NÃO aceita saques via PayPal — tudo é processado exclusivamente pela Stripe.",
      ],
      formulaSummary: [
        "Gorjeta/venda EUA = 5% (BMAC) + 2,9% + $0,30 (Stripe) + 0,5% (Saque) = 8,4% + $0,30",
        "Assinatura internacional = 8,4% + 1,0% (Intl) + 0,5% (Assin.) + $0,30 = 9,9% + $0,30",
        "Apoiador cobre cartão ATIVADO = 5,0% fixo para o criador",
      ],
      hiddenFeeWarnings: [
        "Entre 0,5% de saque e +1% internacional, uma gorjeta de $5 perde mais de 15% se o apoiador não cobrir a taxa.",
        "Desativar 'Cover credit card fee' transfere a tarifa da Stripe para o apoiador, deixando 95% limpos para você.",
      ],
      bestFor:
        "Criadores, blogueiros e autores open-source que querem página simples de apoio via Stripe.",
      faqs: [
        {
          question: "Quanto o Buy Me a Coffee desconta de fato?",
          answer:
            "Por padrão nos EUA são 8,4% + $0,30. Em $5 ficam cerca de $4,28; em $25 ficam ~$22,60.",
        },
        {
          question: "O Buy Me a Coffee aceita PayPal?",
          answer:
            "Não, repasses via PayPal foram encerrados e tudo roda via Stripe. Para PayPal, prefira Ko-fi ou Patreon.",
        },
        {
          question: "Os apoiadores podem pagar a taxa do cartão?",
          answer:
            "Sim, nas configurações é possível repassar a tarifa da Stripe no checkout e pagar apenas os 5% da plataforma.",
        },
      ],
    },
    kofi: {
      category: "Newsletters e Assinaturas",
      headlineRate: "0%–5% (+ cartão) / $12 Gold",
      seoTitle: "Calculadora Ko-fi: Armadilha dos 5% e Equilíbrio do Gold ($240)",
      seoDescription:
        "Calcule seu repasse exato no Ko-fi entre Standard (5%), modo gratuito (0% gorjetas / 5% loja) e Ko-fi Gold ($12/mês, 0%) mais Stripe/PayPal.",
      heroSummary:
        "Evite o modo Standard de 5% ativado por padrão no Ko-fi e encontre exatamente nos $240/mês onde o Ko-fi Gold ($12/mês) passa a compensar.",
      feeHighlights: [
        "Contas novas vêm com o modo Standard/Contributor (5% em tudo) ativado até que você o desligue nas configurações.",
        "Com Standard desligado: 0% de taxa Ko-fi em doações avulsas; 5% em loja, comissões e assinaturas.",
        "Ko-fi Gold ($12/mês) zera todas as taxas de plataforma — empata exatamente em $240/mês.",
      ],
      formulaSummary: [
        "Gorjeta avulsa (Modo Free) = 0% Ko-fi + Stripe (2,9% + $0,30)",
        "Modo Standard ou Loja/Assinatura = 5% Ko-fi + Stripe (2,9% + $0,30) = 7,9% + $0,30",
        "Ko-fi Gold = $12/mês + 0% Ko-fi + Stripe (2,9% + $0,30)",
      ],
      hiddenFeeWarnings: [
        "Assinar Ko-fi Gold não remove retroativamente os 5% de assinaturas antigas na Stripe criadas antes do upgrade.",
        "Se recebe só gorjetas avulsas, desligue o modo Standard em vez de pagar $12/mês pelo Gold.",
      ],
      bestFor:
        "Artistas, devs indie, escritores e streamers recebendo apoios e vendas via Stripe e PayPal.",
      faqs: [
        {
          question: "Quando vale a pena assinar o Ko-fi Gold ($12/mês)?",
          answer:
            "Quando vendas tributadas em 5% (loja, comissões, assinaturas) superam $240/mês ($240 × 5% = $12).",
        },
        {
          question: "Por que o Ko-fi cobra 5% nas minhas doações avulsas?",
          answer:
            "Contas novas ativam o modo Standard por padrão — basta desligá-lo nas configurações de pagamento para voltar a 0%.",
        },
      ],
    },
    patreon: {
      category: "Newsletters e Assinaturas",
      headlineRate: "10% Standard (+ 2,9% + $0,30)",
      seoTitle: "Calculadora Patreon: Plano 10% Standard, Legacy e Taxa iOS",
      seoDescription:
        "Calcule seus pagamentos no Patreon no plano 10% Standard, planos antigos (5%/8%/11%), micropagamentos (≤$3) e cortes da Apple no app iOS.",
      heroSummary:
        "Simule ganhos líquidos no plano Standard 10% do Patreon (ou planos Legacy 5%/8%/11% com micropagamento ≤$3) e compras no app iOS.",
      feeHighlights: [
        "Criadores publicados após 4 de agosto de 2025 entram no plano único Standard de 10%.",
        "Contas antigas publicadas continuamente preservam taxas Legacy (Founders 5%, Pro 8%, Pro + Merch 11%).",
        "Apenas planos Legacy: apoios ≤ $3 usam micropagamento (5% + $0,10); o plano Standard 10% aplica 2,9% + $0,30 mesmo até $3.",
      ],
      formulaSummary: [
        "Plano Standard (>$3, cartão EUA) = Preço × 10% + Preço × 2,9% + $0,30 = 12,9% + $0,30",
        "Standard (≤$3) = 12,9% + $0,30 · Micropagamento Legacy (≤$3) = % Legacy + 5% + $0,10",
      ],
      hiddenFeeWarnings: [
        "Assinaturas dentro do app iOS perdem 30% para a Apple salvo ajuste de preço iOS ou redirecionamento web.",
        "Tarifas de saque (PayPal, Payoneer, transferência) variam conforme o país.",
      ],
      bestFor:
        "Podcasters, YouTubers, artistas e comunidades de fãs com vários níveis de assinatura.",
      faqs: [
        {
          question: "Qual a taxa do Patreon para novos criadores?",
          answer:
            "No plano Standard de 10%, aplicam-se 10% mais processamento padrão (2,9% + $0,30 na web EUA). Apenas planos Legacy mantêm 5% + $0,10 até $3.",
        },
        {
          question: "Contas antigas do Patreon continuam pagando 5% ou 8%?",
          answer:
            "Sim, criadores publicados continuamente antes de 4 de agosto de 2025 mantêm Legacy Founders (5%), Pro (8%) ou Pro + Merch (11%).",
        },
        {
          question: "O Patreon é mais barato que o Substack?",
          answer:
            "Na web por cartão, Patreon Standard (12,9% + $0,30) é 0,7% menor que Substack (13,6% + $0,30).",
        },
      ],
    },
    substack: {
      category: "Newsletters e Assinaturas",
      headlineRate: "13,6% + $0,30 (web) / até 40% iOS",
      seoTitle: "Calculadora Substack: Taxa Real Web 13,6% + $0,30 e App iOS",
      seoDescription:
        "Calcule seu repasse exato no Substack após 10% Substack, Stripe 2,9% + $0,30, Stripe Billing 0,7% e taxas opcionais Apple iOS (15%–30%).",
      heroSummary:
        "Revele a retenção real web do Substack (13,6% + $0,30 com Stripe Billing) e compare planos mensais, anuais e assinaturas via app iOS.",
      feeHighlights: [
        "Na web cobram-se 10% (Substack) + 2,9% + $0,30 (Stripe) + 0,7% (Stripe Billing) = 13,6% + $0,30 nos EUA.",
        "Assinaturas dentro do app iOS sofrem corte de 15% (Small Business) ou 30% da Apple se não fecharem na web.",
        "Converter leitores de $5/mês para $50/ano reduz em 12× o peso da taxa fixa de $0,30.",
      ],
      formulaSummary: [
        "Assinatura Web EUA = Preço × (10% + 2,9% + 0,7%) + $0,30 = 13,6% + $0,30",
        "Web Internacional = 15,1% + $0,30",
        "Compra no App Apple iOS = Corte Apple (15% ou 30%) + 10% Substack",
      ],
      hiddenFeeWarnings: [
        "Muitos esquecem os 0,7% do Stripe Billing — o custo web real é 13,6% + $0,30 e não 12,9% + $0,30.",
        "Em $5/mês, só os $0,30 fixos consomem 6% (19,6% total). Planos anuais elevam sua margem imediatamente.",
      ],
      bestFor:
        "Autores de newsletters que usam Substack Notes e recomendações para conquistar os primeiros 1.000 pagantes.",
      faqs: [
        {
          question: "Qual é a porcentagem exata cobrada pelo Substack?",
          answer:
            "Em cartões web nos EUA, soma 13,6% + $0,30: 10% Substack + 2,9% + $0,30 Stripe + 0,7% Stripe Billing.",
        },
        {
          question: "Quanto sobra de uma assinatura de $5/mês no Substack?",
          answer:
            "Num pagamento de $5 ficam $4,02 após $0,98 (19,6%) de taxas. No plano anual de $50/ano as taxas somam $7,10 (14,2%), salvando $4,66/ano por leitor.",
        },
        {
          question: "O Substack cobra por newsletters gratuitas?",
          answer: "Não. Newsletters gratuitas são 100% grátis sem limite de assinantes.",
        },
      ],
    },
    stripe: {
      category: "Gateway de Pagamento",
      headlineRate: "2,9% + $0,30 (+ Billing / Tax / Intl)",
      seoTitle: "Calculadora de Taxas Stripe: Nacional, Intl, Billing e Reverso",
      seoDescription:
        "Calcule repasses líquidos e preço reverso na Stripe com 2,9% + $0,30 base, +1,5% internacional, +1,0% FX, +0,7% Billing e +0,5% Stripe Tax.",
      heroSummary:
        "Referência em processamento direto a 2,9% + $0,30 com opções para cartões internacionais, câmbio, Stripe Billing, Stripe Tax e ACH EUA.",
      feeHighlights: [
        "Cartão doméstico online nos EUA continua em 2,9% + $0,30 sem mensalidade.",
        "Opcionais acumuláveis: +1,5% internacional, +1,0% conversão cambial, +0,7% Stripe Billing e +0,5% Stripe Tax Basic.",
        "Stripe direta NÃO é MoR — registro e declaração de IVA/impostos continuam sendo sua obrigação.",
      ],
      formulaSummary: [
        "Cartão EUA = Preço × 2,9% + $0,30",
        "SaaS Internacional (Billing + Tax) = Preço × (2,9% + 1,5% + 0,7% + 0,5%) + $0,30 = 5,6% + $0,30",
      ],
      hiddenFeeWarnings: [
        "Somando internacional (+1,5%), câmbio (+1,0%), Billing (+0,7%) e Tax (+0,5%), chega-se a 6,6% + $0,30 — acima de Paddle/Creem e sem declaração MoR.",
        "Contestações cobram taxa de $15.",
      ],
      bestFor:
        "Empresas SaaS consolidadas com estrutura jurídica e contábil própria buscando a menor taxa nos EUA.",
      faqs: [
        {
          question: "Qual a taxa real da Stripe em assinaturas SaaS internacionais?",
          answer:
            "2,9% + $0,30 + 1,5% internacional + 0,7% Stripe Billing totalizam 5,1% + $0,30 (mais +1,0% se houver câmbio).",
        },
        {
          question: "Quanto cobrar na Stripe para receber $100 líquidos?",
          answer:
            "Em cartão doméstico EUA (2,9% + $0,30), cobre $103,30 para receber exatos $100,00.",
        },
        {
          question: "A Stripe recolhe IVA europeu como a Paddle?",
          answer:
            "Não por padrão. O Stripe Tax (+0,5%) calcula o tributo, mas a responsabilidade de registro e pagamento segue sendo sua.",
        },
      ],
    },
    paypal: {
      category: "Gateway de Pagamento",
      headlineRate: "3,49% + $0,49 (Checkout) / 2,89%+$0,29",
      seoTitle: "Calculadora de Taxas PayPal: Comercial, Cartão, Intl e Reverso",
      seoDescription:
        "Calcule taxas comerciais do PayPal entre Checkout (3,49% + $0,49), Cartão padrão (2,99% + $0,49) e Advanced (2,89% + $0,29), +1,5% internacional e FX.",
      heroSummary:
        "Calcule taxas de lojista no PayPal entre Checkout (3,49% + $0,49), Cartão padrão (2,99% + $0,49) e Advanced (2,89% + $0,29), mais +1,5% internacional.",
      feeHighlights: [
        "PayPal Checkout comercial nos EUA é 3,49% + $0,49; cartão padrão é 2,99% + $0,49.",
        "Contas aprovadas no PayPal Advanced Card Checkout pagam 2,89% + $0,29 nos EUA.",
        "Pagamentos internacionais adicionam +1,50% e conversões de moeda costumam cobrar 3%–4% de spread.",
      ],
      formulaSummary: [
        "PayPal Checkout (EUA) = Preço × 3,49% + $0,49",
        "PayPal Checkout Internacional = Preço × (3,49% + 1,50%) + $0,49 = 4,99% + $0,49",
        "Advanced Card Checkout (EUA) = Preço × 2,89% + $0,29",
      ],
      hiddenFeeWarnings: [
        "O spread cambial do PayPal (3%–4% sobre a cotação) é um dos custos ocultos mais pesados em recebimentos internacionais.",
        "As tarifas iniciais não são devolvidas em reembolsos e disputas custam $15.",
      ],
      bestFor:
        "Freelancers, agências digitais e lojas internacionais cujo público prefere pagar com saldo PayPal.",
      faqs: [
        {
          question: "Quanto o PayPal cobra em um pagamento comercial de $100?",
          answer:
            "No PayPal Checkout EUA (3,49% + $0,49), retém $3,98 e você recebe $96,02 (ou $5,48 se internacional).",
        },
        {
          question: "Como conseguir a taxa menor de 2,89% + $0,29 no PayPal?",
          answer:
            "Solicite o Advanced Credit and Debit Card Payments na conta PayPal Business — mais barata que os 2,9% + $0,30 da Stripe.",
        },
        {
          question: "Quanto faturar no PayPal para receber $100 líquidos?",
          answer:
            "No PayPal Checkout nacional dos EUA (3,49% + $0,49), fature $104,13 para ficar com $100,00 líquidos.",
        },
      ],
    },
  },
  comparisons: {
    "creem-vs-paddle": {
      title: "Comparativo Creem vs Paddle",
      seoTitle: "Creem vs Paddle: Calculadora MoR (3,9% vs 5%) e Lucro Líquido",
      seoDescription:
        "Compare Creem (3,9% + $0,40 + saque) com Paddle (5% + $0,50 tudo incluso) e descubra qual MoR rende mais lucro anual.",
      heroSummary:
        "Ambos oferecem taxa fixa MoR sem acréscimos internacionais ou de assinatura — compare 3,9% + $0,40 (+ saque) da Creem contra 5% + $0,50 da Paddle.",
      verdictSummary:
        "No checkout, a Creem (3,9% + $0,40) vence a Paddle (5% + $0,50) por 1,1% + $0,10. Mesmo incluindo 1% (mín. $7) de saque bancário, a Creem costuma vencer acima de ~$700/mês, enquanto a Paddle segue líder em faturamento B2B e PayPal.",
      keyDifferences: [
        { topic: "Taxa Base MoR", left: "3,9% + $0,40 tudo incluso", right: "5,0% + $0,50 tudo incluso" },
        { topic: "Adicional Intl / Assinatura", left: "$0 extra (incluso)", right: "$0 extra (incluso)" },
        { topic: "Taxa Saque Bancário", left: "1% (mínimo $7)", right: "Grátis USD (FX 1,5–3%)" },
        { topic: "Saques Cripto / USDC", left: "Suportado (2% Polygon USDC)", right: "Não suportado" },
        { topic: "Impostos Globais (MoR)", left: "Incluso", right: "Incluso" },
      ],
      whenToPickLeft: [
        "SaaS indie ou app de IA buscando a menor taxa fixa MoR (3,9% + $0,40) e aprovação rápida.",
        "Interesse em saques em USDC ou ferramentas nativas de afiliados.",
      ],
      whenToPickRight: [
        "SaaS B2B exigindo checkout PayPal, faturas corporativas e compliance consolidado.",
        "Recebimento em conta USD (Wise/Mercury) com zero taxa de saque.",
      ],
      faqs: [
        {
          question: "A Creem ainda é mais barata que a Paddle após o 1% de saque?",
          answer:
            "Sim acima de $700/mês (~4,86% + $0,40 efetivo contra 5,0% + $0,50 da Paddle).",
        },
        {
          question: "Ambas atuam como Merchant of Record?",
          answer: "Sim, ambas recolhem IVA, GST e impostos dos EUA automaticamente.",
        },
      ],
    },
    "dodo-payments-vs-lemon-squeezy": {
      title: "Comparativo Dodo Payments vs Lemon Squeezy",
      seoTitle: "Dodo Payments vs Lemon Squeezy: Economia na Migração antes de Março 2027",
      seoDescription:
        "Compare Dodo Payments (4% + $0,40) frente ao encerramento da Lemon Squeezy em 31 de março de 2027 (5% + $0,50 base) em cartões, internacional, assinaturas e PayPal.",
      heroSummary:
        "A Lemon Squeezy encerra em 31/03/2027 — compare sua base atual (5% + $0,50) ao migrar para a Dodo Payments (4% + $0,40).",
      verdictSummary:
        "Como a Lemon Squeezy fechou novos cadastros em 16/11/2026 e encerra cobranças e renovações em 31/03/2027 sem prorrogação, este comparativo ajuda lojas existentes a avaliar a Dodo Payments: em cartões, a Dodo economiza 1% + $0,10 por venda; apenas o PayPal tem adicional maior (+3,0% contra +1,5% antes).",
      keyDifferences: [
        { topic: "Status (2027)", left: "MoR ativo (aberto à migração)", right: "Fechado a novos · Encerra 2027-03-31" },
        { topic: "Base MoR (Cartão EUA)", left: "4,0% + $0,40", right: "5,0% + $0,50 (referência de saída)" },
        { topic: "Cartão Internacional", left: "+1,5% (5,5% + $0,40)", right: "+1,5% (6,5% + $0,50)" },
        { topic: "Assinatura", left: "+0,5%", right: "+0,5%" },
        { topic: "PayPal", left: "+3,0%", right: "+1,5%" },
        { topic: "Taxas de Saque", left: "Grátis ≥ $1.000 ($5 abaixo)", right: "Variável (~1,5% FX)" },
      ],
      whenToPickLeft: [
        "Você migra uma loja Lemon Squeezy antes de 31/03/2027 e quer economizar 1% + $0,10 por pedido no cartão.",
        "Busca um MoR ativo com onboarding ágil e métodos locais.",
      ],
      whenToPickRight: [
        "Fechada para novas lojas desde 16/11/2026; todos os pagamentos e renovações terminam em 31/03/2027 sem prorrogação.",
        "Mantida apenas como referência de saída ao migrar para Dodo Payments, Paddle, Polar, Creem ou Stripe Managed Payments.",
      ],
      faqs: [
        {
          question: "Quando a Lemon Squeezy para de processar transações e renovações?",
          answer:
            "Segundo docs.lemonsqueezy.com/migration, os cadastros fecharam em 16/11/2026, a ferramenta para Stripe Managed Payments saiu em 02/12/2026, recomenda-se iniciar em meados de janeiro de 2027 (~8 semanas) e tudo encerra em 31/03/2027 sem extensão.",
        },
        {
          question: "Quanto economizo migrando da Lemon Squeezy para a Dodo Payments antes de 31/03/2027?",
          answer:
            "Em 100 assinaturas de $29/mês ($2.900/mês) no cartão, a Dodo economiza $39/mês ($468/ano) em cartões locais e internacionais. Se PayPal for alto, compare também a Paddle (5% + $0,50 fixo).",
        },
        {
          question: "O PayPal na Dodo Payments fica mais caro do que na Lemon Squeezy?",
          answer: "Sim, a Dodo soma +3,0% (7,0% + $0,40) ante +1,5% antes; para muito volume em PayPal, a Paddle (5% + $0,50) costuma ser melhor.",
        },
        {
          question: "Novas lojas ainda podem escolher a Lemon Squeezy?",
          answer: "Não, os registros fecharam em 16/11/2026. Avalie Dodo Payments, Paddle, Polar.sh ou Creem.",
        },
      ],
    },
    "lemon-squeezy-vs-paddle": {
      title: "Comparativo Lemon Squeezy vs Paddle",
      seoTitle: "Lemon Squeezy vs Paddle: Economia na Migração antes de Março 2027",
      seoDescription:
        "Compare Lemon Squeezy (encerra em 31 de março de 2027) frente à tarifa fixa de 5% + $0,50 da Paddle em cartões internacionais, PayPal e assinaturas.",
      heroSummary:
        "A Lemon Squeezy encerra em 31/03/2027 — calcule quanto economiza ao migrar sua loja atual para a taxa fixa de 5% + $0,50 da Paddle.",
      verdictSummary:
        "A Lemon Squeezy fechou novos cadastros em 16/11/2026 e encerra todas as cobranças e renovações em 31/03/2027 sem prorrogação. Ao migrar para a Paddle, compras avulsas nos EUA mantêm 5% + $0,50, enquanto assinaturas, cartões internacionais e PayPal economizam em geral 2% a 3,5% do bruto.",
      keyDifferences: [
        { topic: "Status (2027)", left: "Fechado a novos · Encerra 2027-03-31", right: "MoR ativo (aberto à migração)" },
        { topic: "Taxa Base MoR", left: "5% + $0,50 (referência de saída)", right: "5% + $0,50" },
        { topic: "Cartão Internacional", left: "+1,5% adicional", right: "$0 extra (incluso)" },
        { topic: "Checkout PayPal", left: "+1,5% adicional", right: "$0 extra (incluso)" },
        { topic: "Renovação Assinatura", left: "+0,5% adicional", right: "$0 extra (incluso)" },
        { topic: "Câmbio não-USD", left: "Variável (~1,5%)", right: "1,5%–3% se não for USD" },
        { topic: "Impostos Globais (MoR)", left: "Somente até 2027-03-31", right: "Incluso (ativo)" },
      ],
      whenToPickLeft: [
        "Fechada para novos cadastros desde 16/11/2026; todas as cobranças e renovações encerram em 31/03/2027 sem prorrogação.",
        "Use apenas como referência de custo atual enquanto planeja a migração (início recomendado até meados de janeiro de 2027) para Paddle ou Stripe Managed Payments.",
      ],
      whenToPickRight: [
        "Você migra uma loja Lemon Squeezy antes de 31/03/2027 com assinaturas, clientes internacionais ou PayPal.",
        "Quer um MoR ativo de 5% + $0,50 fixo em USD sem adicionais internacionais ou de renovação.",
      ],
      faqs: [
        {
          question: "Quando a Lemon Squeezy encerra transações e renovações?",
          answer:
            "Segundo docs.lemonsqueezy.com/migration, novos cadastros encerraram em 16/11/2026, a ferramenta Stripe Managed Payments saiu em 02/12/2026, o prazo recomendado de início é meados de janeiro de 2027 (~8 semanas) e tudo encerra em 31/03/2027 sem extensão.",
        },
        {
          question: "Quanto economizo migrando da Lemon Squeezy para a Paddle antes de 31/03/2027?",
          answer:
            "Em venda avulsa nos EUA o custo é idêntico (5% + $0,50). Em assinaturas internacionais no cartão você cai de 7,0% + $0,50 para 5% + $0,50 (2% de economia, ou $1.200/ano em $5k/mês), e 3,5% em PayPal internacional.",
        },
        {
          question: "A Paddle mantém cobertura total de IVA e impostos como MoR?",
          answer: "Sim, a Paddle continua cuidando de IVA UE/UK, GST e Sales Tax dos EUA após o encerramento da Lemon Squeezy em 31/03/2027.",
        },
        {
          question: "Escolher Paddle ou a ferramenta oficial Stripe Managed Payments?",
          answer:
            "O Stripe Managed Payments (app.lemonsqueezy.com/migration) é restrito a regiões e negócios elegíveis. Se você não for elegível ou preferir 5% + $0,50 tudo incluso com PayPal e faturamento B2B, a Paddle é uma das melhores opções diretas.",
        },
      ],
    },
    "polar-vs-paddle": {
      title: "Comparativo Polar.sh vs Paddle",
      seoTitle: "Polar.sh vs Paddle: Planos MoR e Ponto de Equilíbrio",
      seoDescription:
        "Compare planos escalonados da Polar.sh (Starter, Pro, Growth, Scale) vs tarifa fixa de 5% + $0,50 da Paddle.",
      heroSummary:
        "Compare os planos por volume da Polar.sh à taxa fixa de 5% + $0,50 da Paddle incluindo adicional internacional e ponto de equilíbrio.",
      verdictSummary:
        "Para SaaS focado nos EUA acima de ~$1.500/mês, Polar Pro ($20 + 3,8% + $0,40) supera a Paddle (5% + $0,50). Com maioria internacional (+1,5% na Polar), a Paddle segue competitiva.",
      keyDifferences: [
        { topic: "Plano Inicial ($0)", left: "5,0% + $0,50 (Starter)", right: "5,0% + $0,50" },
        { topic: "Faixas Pagas", left: "Pro 3,8% · Growth 3,6% · Scale 3,4%", right: "Cotação enterprise" },
        { topic: "Cartão Internacional", left: "+1,5% adicional", right: "$0 extra (incluso)" },
        { topic: "Adicional Assinatura", left: "0% (incluso)", right: "0% (incluso)" },
        { topic: "Merchant of Record", left: "MoR completo", right: "MoR completo" },
      ],
      whenToPickLeft: [
        "DevTools, apps de IA ou open-source acima de $1.500/mês com foco nos EUA.",
        "Descontos públicos até 3,4% + $0,30 sem negociação comercial.",
      ],
      whenToPickRight: [
        "Alta parcela de clientes internacionais ou usuários de PayPal.",
        "Taxa única previsível de 5% + $0,50 sem adicional estrangeiro.",
      ],
      faqs: [
        {
          question: "Em qual faturamento o Polar Pro vence a Paddle?",
          answer: "Em cartões dos EUA, a partir de ~$1.379–$1.650/mês.",
        },
        {
          question: "A Polar cobra extra para compradores internacionais?",
          answer: "Sim, +1,5% fora dos EUA; na Paddle já está incluso nos 5% + $0,50.",
        },
      ],
    },
    "gumroad-vs-lemon-squeezy": {
      title: "Comparativo Gumroad vs Lemon Squeezy",
      seoTitle: "Gumroad vs Lemon Squeezy: Custo de Migração antes de Março 2027",
      seoDescription:
        "Compare Gumroad (12,9% + $0,80 direto / 30% Discover) contra Lemon Squeezy (encerra em 31 de março de 2027) e calcule o impacto real nas taxas.",
      heroSummary:
        "A Lemon Squeezy encerra em 31/03/2027 — calcule o acréscimo de taxas ao migrar para o Gumroad frente a alternativas ativas mais econômicas.",
      verdictSummary:
        "Embora historicamente a Lemon Squeezy custasse 5,9%–7,9% menos que o Gumroad direto, novos cadastros fecharam em 16/11/2026 e o serviço encerra em 31/03/2027 sem prorrogação. Migrar para o Gumroad eleva bastante as taxas diretas salvo se você depender do Discover — compare também Paddle, Dodo Payments, Payhip, Creem e Polar.",
      keyDifferences: [
        { topic: "Status (2027)", left: "Loja MoR ativa", right: "Fechado a novos · Encerra 2027-03-31" },
        { topic: "Venda Direta Cartão EUA", left: "12,9% + $0,80", right: "5,0% + $0,50 (referência de saída)" },
        { topic: "Cartão Internacional", left: "~14,4% + $0,80", right: "6,5% + $0,50" },
        { topic: "Marketplace", left: "Discover integrado (30%)", right: "Sem marketplace (tráfego próprio)" },
        { topic: "Desconto por Volume", left: "Cai para 5%+$0,50 >$20k/mês", right: "Serviço encerra em 2027-03-31" },
        { topic: "Impostos / IVA (MoR)", left: "Incluso (ativo)", right: "Somente até 2027-03-31" },
      ],
      whenToPickLeft: [
        "Você quer uma loja MoR ativa com setup mínimo e tráfego orgânico do Gumroad Discover.",
        "Está migrando um catálogo pequeno priorizando agilidade sobre taxas mínimas.",
      ],
      whenToPickRight: [
        "Fechada para novas lojas desde 16/11/2026; todos os pagamentos e renovações encerram em 31/03/2027 sem prorrogação.",
        "Apenas referência de saída — para pagar menos que no Gumroad, compare Paddle, Dodo, Payhip, Creem ou Polar.",
      ],
      faqs: [
        {
          question: "Quando a Lemon Squeezy encerra transações e renovações?",
          answer:
            "Conforme docs.lemonsqueezy.com/migration, cadastros fecharam em 16/11/2026, a ferramenta Stripe Managed Payments saiu em 02/12/2026, recomenda-se começar em meados de janeiro de 2027 (~8 semanas) e tudo encerra em 31/03/2027 sem extensão.",
        },
        {
          question: "Quanto a mais custa migrar da Lemon Squeezy para o Gumroad?",
          answer:
            "Em 70 vendas diretas de $29 ($2.030/mês), o Gumroad retém $317,87 ante $136,50 na base Lemon Squeezy — $181,37/mês ($2.176/ano) extras. Compare Paddle (5% + $0,50), Dodo (4% + $0,40) ou Payhip (Free 5% + cartão / Plus $29 + 2% + cartão).",
        },
        {
          question: "Ainda dá para migrar do Gumroad para a Lemon Squeezy?",
          answer: "Não, novos cadastros fecharam em 16/11/2026 e o encerramento é em 31/03/2027. Avalie Payhip, Paddle, Dodo Payments, Polar.sh ou Creem.",
        },
        {
          question: "Ambas recolhem o IVA europeu automaticamente?",
          answer: "Ambas atuam como MoR, mas a Lemon Squeezy encerra em 31/03/2027; Gumroad segue ativo e Paddle, Dodo, Polar e Creem oferecem MoR com taxas menores.",
        },
      ],
    },
    "stan-store-vs-gumroad": {
      title: "Comparativo Stan Store vs Gumroad",
      seoTitle: "Stan Store vs Gumroad: Ponto de Equilíbrio ($29/mês)",
      seoDescription:
        "Compare Stan Store ($29/mês + 0% + Stripe) vs Gumroad (10% + $0,50 + Stripe) e descubra onde a Stan Store economiza milhares.",
      heroSummary:
        "Mensalidade fixa de $29 + 0% comissão contra $0/mês + 10% + $0,50 por pedido: descubra seu ponto exato de virada.",
      verdictSummary:
        "Abaixo de ~$250–$290/mês vence o plano sem mensalidade do Gumroad. Passando de ~$300/mês, os 0% da Stan Store disparam e economizam mais de $1.100/ano em $1.200/mês.",
      keyDifferences: [
        { topic: "Mensalidade Fixa", left: "$29/mês Creator ($99 Pro)", right: "$0/mês" },
        { topic: "Comissão da Plataforma", left: "0% em todos os planos", right: "10% + $0,50 direto (30% Discover)" },
        { topic: "Processamento", left: "Stripe 2,9% + $0,30 / PayPal", right: "Cartão 2,9% + $0,30 / PayPal" },
        { topic: "Impostos (MoR)", left: "Por conta do vendedor", right: "Incluso (MoR)" },
        { topic: "Melhor Canal", left: "Link na bio TikTok / IG + funis", right: "Início custo $0 + Discover" },
      ],
      whenToPickLeft: [
        "Já vende mais de $300/mês pelo Instagram, TikTok ou YouTube e quer 0% de comissão.",
        "Checkout móvel, agendamentos e upsells no mesmo lugar.",
      ],
      whenToPickRight: [
        "Validação abaixo de $250/mês com custo fixo zero.",
        "Recolhimento automático de IVA e impostos como MoR.",
      ],
      faqs: [
        {
          question: "Com qual faturamento a Stan Store fica mais barata que o Gumroad?",
          answer:
            "Por volta de $250–$290/mês. Em dez vendas de $29 ($290), os 10% + $0,50 do Gumroad custam $34 — já acima dos $29 da Stan.",
        },
        {
          question: "A Stan Store cuida de impostos como o Gumroad?",
          answer:
            "Não, o Gumroad é MoR; a Stan conecta-se ao seu Stripe/PayPal e deixa tributos por sua conta.",
        },
      ],
    },
    "gumroad-vs-payhip": {
      title: "Comparativo Gumroad vs Payhip",
      seoTitle: "Gumroad vs Payhip: Calculadora Free vs Plus vs Pro",
      seoDescription:
        "Compare Gumroad contra Payhip Free (5%), Plus ($29 + 2%) e Pro ($99 + 0%) mais Stripe/PayPal.",
      heroSummary:
        "Veja o quanto seu lucro líquido cresce ao trocar o Gumroad Direto pelo Payhip Free, Plus ($29/mês) ou Pro ($99/mês).",
      verdictSummary:
        "Com tráfego próprio, o Payhip vence em todas as faixas: o Free economiza 5% + $0,50 desde o 1º dia, e o Plus ($29/mês) amplia a vantagem acima de $967/mês.",
      keyDifferences: [
        { topic: "Plano Grátis (Cartão EUA)", left: "12,9% + $0,80", right: "7,9% + $0,30 (5% + Stripe)" },
        { topic: "Planos Pagos", left: "Nenhum (cai em $20k)", right: "Plus $29 (2%) · Pro $99 (0%)" },
        { topic: "Velocidade de Repasse", left: "Semanal / agendado", right: "Instantâneo via Stripe/PayPal" },
        { topic: "Marketplace", left: "Gumroad Discover (30%)", right: "Sem marketplace" },
      ],
      whenToPickLeft: [
        "Gera vendas orgânicas relevantes via Gumroad Discover.",
        "Quer cobertura MoR completa sem conectar Stripe/PayPal próprio.",
      ],
      whenToPickRight: [
        "Atrai compradores próprios e quer saques imediatos com taxa bem menor.",
        "Vende acima de $1.000/mês buscando previsibilidade no Plus ou Pro.",
      ],
      faqs: [
        {
          question: "O Payhip é mais barato que o Gumroad até no plano gratuito?",
          answer:
            "Sim: Payhip Free (7,9% + $0,30) contra Gumroad Direto (12,9% + $0,80).",
        },
        {
          question: "O Payhip exige conta na Stripe ou PayPal?",
          answer: "Sim, conecta diretamente à sua conta para receber na hora.",
        },
      ],
    },
    "buy-me-a-coffee-vs-kofi": {
      title: "Comparativo Buy Me a Coffee vs Ko-fi",
      seoTitle: "Buy Me a Coffee vs Ko-fi: Gorjetas, Gold e PayPal",
      seoDescription:
        "Compare Buy Me a Coffee (5% + Stripe + 0,5%, sem PayPal) vs Ko-fi (0% gorjetas, 5% loja, $12 Gold, Stripe e PayPal).",
      heroSummary:
        "Compare os 8,4% + $0,30 exclusivos da Stripe no Buy Me a Coffee contra 0% em gorjetas, PayPal e teto de $12 Gold no Ko-fi.",
      verdictSummary:
        "O Ko-fi vence em quase todos os cenários: 0% de taxa em doações avulsas (Standard desligado), teto de $12/mês no Gold acima de $240/mês e suporte ao PayPal.",
      keyDifferences: [
        { topic: "Taxa em Gorjetas Avulsas", left: "5% fixo", right: "0% (Standard DESLIGADO)" },
        { topic: "Loja / Assinaturas", left: "5% fixo", right: "5% Free · 0% Gold ($12)" },
        { topic: "Adicional Saque Stripe", left: "+0,5% saque", right: "$0 extra" },
        { topic: "Suporte ao PayPal", left: "Não aceita", right: "Aceita (Stripe + PayPal)" },
        { topic: "Apoiador paga cartão", left: "Chave integrada", right: "Não integrada" },
      ],
      whenToPickLeft: [
        "Quer página minimalista deixando apoiadores cobrirem a taxa do cartão.",
        "Público usa Apple Pay / cartão e dispensa PayPal.",
      ],
      whenToPickRight: [
        "Quer 0% em doações avulsas ou vende mais de $240/mês em loja/assinaturas.",
        "Seguidores preferem PayPal ou você está fora da área da Stripe.",
      ],
      faqs: [
        {
          question: "Por que o Ko-fi vence o Buy Me a Coffee nas taxas padrão?",
          answer:
            "BMAC cobra 8,4% + $0,30; o Ko-fi cobra 0% em gorjetas avulsas e limita o resto a $12/mês com o Gold.",
        },
        {
          question: "Qual deles aceita PayPal?",
          answer: "Apenas o Ko-fi aceita PayPal; o Buy Me a Coffee opera só via Stripe.",
        },
      ],
    },
    "substack-vs-patreon": {
      title: "Comparativo Substack vs Patreon",
      seoTitle: "Substack vs Patreon: Repasse Líquido Real (13,6% vs 12,9%)",
      seoDescription:
        "Compare Substack (13,6% + $0,30 web) contra Patreon (12,9% + $0,30 Standard ou 5%–8% Legacy) em planos mensais, anuais e iOS.",
      heroSummary:
        "Ambos cobram 10% de novos criadores — veja como os 0,7% do Stripe Billing, planos antigos do Patreon e cortes iOS mudam seu lucro.",
      verdictSummary:
        "Na web para novos criadores, o Patreon Standard (12,9% + $0,30) economiza 0,7% frente ao Substack (13,6% + $0,30), pois o Substack repassa o Stripe Billing. Contas Legacy do Patreon (5%–8%) poupam ainda mais.",
      keyDifferences: [
        { topic: "Taxa Plataforma (Novos)", left: "10%", right: "10% Standard (pós-ago 2025)" },
        { topic: "Cartão na Web", left: "2,9% + $0,30 + 0,7% Billing", right: "2,9% + $0,30 (Legacy 5%+$0,10 ≤$3)" },
        { topic: "Alíquota Total Web EUA", left: "13,6% + $0,30", right: "12,9% + $0,30" },
        { topic: "Motor de Crescimento", left: "Notes e rede de recomendações", right: "Níveis de benefícios, podcasts e comunidade" },
      ],
      whenToPickLeft: [
        "Seu produto principal é newsletter escrita e busca crescimento pela rede Substack.",
        "Disparo de e-mail e paywall integrados sem configuração.",
      ],
      whenToPickRight: [
        "Podcast, canal de YouTube ou comunidade artística com vários níveis.",
        "Conta Patreon Legacy mantida a 5% ou 8%.",
      ],
      faqs: [
        {
          question: "Por que o Substack é 0,7% mais caro que o Patreon na web?",
          answer:
            "O Substack repassa os 0,7% de recorrência do Stripe Billing além dos 2,9% + $0,30 (13,6% vs 12,9%).",
        },
        {
          question: "Como cortar taxas tanto no Substack quanto no Patreon?",
          answer:
            "Priorize assinaturas anuais (economiza 11× a taxa fixa de $0,30) e direcione leitores para assinar pelo navegador web fora do app iOS.",
        },
      ],
    },
    "stripe-vs-paypal": {
      title: "Comparativo Stripe vs PayPal",
      seoTitle: "Stripe vs PayPal: Calculadora de Taxas, Cartão, Internacional e FX",
      seoDescription:
        "Compare Stripe (2,9% + $0,30 e ACH 0,8% teto de $5) contra PayPal (3,49% + $0,49 Checkout ou 2,89% + $0,29 Advanced) em vendas locais e câmbio.",
      heroSummary:
        "Compare a taxa base da Stripe (2,9% + $0,30 e ACH limitado a $5) contra PayPal Checkout (3,49% + $0,49), PayPal Advanced Card (2,89% + $0,29) e spreads cambiais.",
      verdictSummary:
        "Em pagamentos padrão, a Stripe (2,9% + $0,30) economiza 0,59% + $0,19 por pedido frente ao PayPal Checkout (3,49% + $0,49) e cobra ~1% de câmbio contra 3%–4% no PayPal. Apenas o PayPal Advanced Card (2,89% + $0,29) supera levemente a Stripe em cartões domésticos dos EUA sem conversão.",
      keyDifferences: [
        { topic: "Taxa Online Padrão EUA", left: "2,9% + $0,30 (Cartões)", right: "3,49% + $0,49 (PayPal Checkout)" },
        { topic: "Checkout Direto Cartão", left: "2,9% + $0,30", right: "2,99% + $0,49 Padrão / 2,89% + $0,29 Advanced" },
        { topic: "Adicional Internacional", left: "+1,5% cartão internacional", right: "+1,5% comercial transfronteiriço" },
        { topic: "Conversão de Moeda (FX)", left: "+1,0% conversão", right: "~3,0%–4,0% spread cambial" },
        { topic: "Débito Bancário EUA (ACH)", left: "0,8% com teto de $5,00", right: "Não padrão no checkout comercial" },
      ],
      whenToPickLeft: [
        "Seus clientes pagam com cartão, Apple Pay ou ACH dos EUA e você quer taxas fixas menores e 1% de FX.",
        "Opera assinaturas SaaS ou faturas altas onde o teto de $5 no ACH gera grande economia.",
      ],
      whenToPickRight: [
        "Seu público prefere saldo PayPal, parcelamento Pay Later ou comprar sem cartão.",
        "Sua conta comercial nos EUA tem aprovação no PayPal Advanced Card (2,89% + $0,29) em USD.",
      ],
      faqs: [
        {
          question: "Quanto a Stripe é mais barata que o PayPal em uma venda de $50 nos EUA?",
          answer:
            "Em uma compra doméstica de $50, a Stripe cobra $1,75 (2,9% + $0,30) enquanto o PayPal Checkout cobra $2,24 (3,49% + $0,49): economia de $0,49 por venda ($294/ano com 50 vendas/mês).",
        },
        {
          question: "Quando o PayPal sai mais barato que a Stripe?",
          answer:
            "Com o PayPal Advanced Credit and Debit Card Payments (2,89% + $0,29), vendas em cartão doméstico dos EUA sem câmbio ficam ligeiramente abaixo dos 2,9% + $0,30 da Stripe.",
        },
      ],
    },
    "stripe-vs-paddle": {
      title: "Comparativo Stripe vs Paddle",
      seoTitle: "Stripe vs Paddle: Gateway Direto vs Merchant of Record Completo",
      seoDescription:
        "Compare Stripe (2,9% + $0,30 mais internacional, Billing e Tax) contra Paddle (5% + $0,50 MoR completo) em lucro líquido SaaS e gestão de IVA.",
      heroSummary:
        "A Stripe começa menor em 2,9% + $0,30, mas somar cartões internacionais, Billing (+0,7%) e Tax (+0,5%) encurta a margem — veja quando o 5% + $0,50 da Paddle compensa.",
      verdictSummary:
        "Em vendas únicas nacionais nos EUA, a Stripe direta (2,9% + $0,30) retém cerca de 2,1% + $0,20 a mais que a Paddle (5% + $0,50). Porém, em assinaturas SaaS internacionais com Stripe Billing (+0,7%) e Stripe Tax (+0,5%), a Stripe sobe para 5,6% + $0,30 (6,6% com FX) — mais cara que a Paddle e ainda deixando o recolhimento de impostos com você.",
      keyDifferences: [
        { topic: "Cartão Doméstico EUA", left: "2,9% + $0,30", right: "5,0% + $0,50 tudo incluso" },
        { topic: "Intl + Assinatura + Tax", left: "5,6% + $0,30 (+1,5% intl, +0,7% Billing, +0,5% Tax)", right: "5,0% + $0,50 tudo incluso" },
        { topic: "Declaração Global IVA / Tax", left: "Por conta do vendedor (Stripe Tax só calcula)", right: "Incluso — Merchant of Record completo" },
        { topic: "Checkout PayPal", left: "Não nativo (integração separada)", right: "Nativo nos 5% + $0,50 sem extra" },
        { topic: "Câmbio em Saques", left: "+1,0% conversão", right: "Saque USD grátis (~1,5%–3% fora USD)" },
      ],
      whenToPickLeft: [
        "Mais de 70% da receita vem de cartões dos EUA ou ACH de ticket alto ($5 teto) e você já possui estrutura fiscal.",
        "Precisa de cobrança customizada, divisões via Connect ou controle direto do gateway.",
      ],
      whenToPickRight: [
        "Vende SaaS globalmente e quer delegar IVA europeu, UK VAT, GST e impostos estaduais dos EUA à Paddle.",
        "Alta parcela de cartões internacionais e PayPal aproxima ou ultrapassa os 5% + $0,50 da Paddle.",
      ],
      faqs: [
        {
          question: "A Stripe direta pode custar mais caro que a Paddle?",
          answer:
            "Sim. Em assinaturas internacionais usando Stripe Billing (+0,7%) e Stripe Tax (+0,5%), a Stripe chega a 5,6% + $0,30 (6,6% com 1% de FX), superando os 5% + $0,50 da Paddle em USD antes mesmo de custos contábeis de IVA.",
        },
        {
          question: "O Stripe Tax torna a Stripe um Merchant of Record como a Paddle?",
          answer:
            "Não. O Stripe Tax (+0,5%) calcula impostos e monitora limites, mas registro, declarações e recolhimento continuam sob sua responsabilidade legal.",
        },
      ],
    },
    "whop-vs-gumroad": {
      title: "Comparativo Whop vs Gumroad",
      seoTitle: "Whop vs Gumroad: 2,7% Base Contra 12,9% Direto",
      seoDescription:
        "Compare Whop (2,7% + $0,30 base mais módulos opcionais de Radar, Billing e Tax) contra Gumroad (12,9% + $0,80 direto / 30% Discover).",
      heroSummary:
        "Compare a taxa inicial de 2,7% + $0,30 da Whop (com módulos opcionais) contra os 10% + $0,50 (+ cartão) diretos da Gumroad e os 30% do Discover.",
      verdictSummary:
        "Com tráfego próprio, a Whop vence a Gumroad Direct com folga: mesmo ativando Radar/3DS ($0,10), Billing (+0,5%) e Tax Remittance (+2,0%) — 5,2% + $0,40 no total — a Whop economiza mais de 7,7% + $0,40 por venda frente aos 12,9% + $0,80 da Gumroad.",
      keyDifferences: [
        { topic: "Cartão Direto EUA", left: "2,7% + $0,30 (+ $0,10 Radar/3DS)", right: "12,9% + $0,80 (10%+$0,50 + cartão)" },
        { topic: "Módulos Opcionais", left: "+0,5% Billing · +2% Tax · +3% app legado", right: "Incluso nos 10%+$0,50" },
        { topic: "Descoberta em Marketplace", left: "Whop Marketplace (opcional)", right: "Gumroad Discover (30% tudo incluso)" },
        { topic: "Conformidade Fiscal Global", left: "Módulo opcional de remessa +2%", right: "Merchant of Record nativo" },
        { topic: "PayPal e ACH", left: "ACH EUA (0,8% teto $5), sem PayPal", right: "Aceita PayPal, sem ACH" },
      ],
      whenToPickLeft: [
        "Você gera seu próprio tráfego para cursos, comunidades pagas ou software e quer taxas a partir de 2,7% + $0,30.",
        "Gerencia acessos no Discord/Telegram ou turmas e quer evitar a fatia de 12,9%+ da Gumroad.",
      ],
      whenToPickRight: [
        "Vende downloads digitais simples e quer MoR automático de IVA/sales tax desde a primeira venda.",
        "Aceita PayPal ou depende da vitrine orgânica do Gumroad Discover.",
      ],
      faqs: [
        {
          question: "Quanto economizo mudando $2.000/mês da Gumroad para a Whop?",
          answer:
            "Em 70 vendas domésticas de $29 ($2.030/mês), a Gumroad Direct cobra $317,87/mês enquanto a Whop com Radar/3DS cobra $82,81/mês — economia de $235/mês ($2.820/ano), mantendo mais de $2.200/ano mesmo com +2% Tax e +0,5% Billing.",
        },
        {
          question: "A Whop aceita PayPal como a Gumroad?",
          answer:
            "Não. A Whop processa cartões, Apple/Google Pay e ACH dos EUA, enquanto a Gumroad aceita cartões e PayPal.",
        },
      ],
    },
    "whop-vs-stan-store": {
      title: "Comparativo Whop vs Stan Store",
      seoTitle: "Whop vs Stan Store: $0/mês vs $29/mês em Loja para Criadores",
      seoDescription:
        "Compare Whop ($0/mês + 2,7% + $0,30 base + extras) contra Stan Store ($29–$299/mês + 0% comissão + Stripe 2,9% + $0,30) para ver qual paga mais.",
      heroSummary:
        "Mensalidade $0 com extras modulares na Whop contra $29–$299/mês com 0% comissão + Stripe na Stan Store: calcule qual opção deixa mais lucro.",
      verdictSummary:
        "Usando apenas o checkout padrão (2,7% + $0,40 com Radar/3DS), a Whop supera a Stan Store Creator ($29/mês + 2,9% + $0,30) em quase todo volume, eliminando a mensalidade e cobrando 0,2% menos. A Stan Store só compensa se você ativar +2% Tax ou +3% app na Whop em volumes altos, ou se precisar de link-in-bio móvel e PayPal.",
      keyDifferences: [
        { topic: "Mensalidade Fixa", left: "$0/mês", right: "$29/mês Creator · $99 Pro · $299 Max" },
        { topic: "Taxa Base Cartão EUA", left: "2,7% + $0,30 (+ $0,10 Radar/3DS)", right: "0% Stan + Stripe 2,9% + $0,30" },
        { topic: "Recursos Opcionais", left: "+0,5% Billing · +2% Tax · +3% app legado", right: "Funis e upsells inclusos no $99 Pro" },
        { topic: "Checkout PayPal", left: "Não suportado (Cartões + ACH EUA)", right: "Suportado (3,49% + $0,49)" },
        { topic: "Melhor Canal", left: "Comunidades pagas, turmas e produtos digitais", right: "Link-in-bio no TikTok/IG e agendamentos" },
      ],
      whenToPickLeft: [
        "Quer custo fixo mensal de $0 para validar ofertas, cursos ou comunidades pagas.",
        "Vende mentorias de ticket alto via ACH EUA (0,8%, teto $5) sem precisar de PayPal.",
      ],
      whenToPickRight: [
        "Converte pela bio do TikTok/Instagram e quer checkout móvel rápido, agenda e fluxos de e-mail prontos.",
        "Seus clientes pagam via PayPal ou seu volume torna $29/mês fixos mais baratos que os extras +2%/+3% da Whop.",
      ],
      faqs: [
        {
          question: "A Whop é mais barata que a Stan Store?",
          answer:
            "Em vendas básicas por cartão nos EUA sem adicionais, sim: a Whop ($0/mês + 2,7% + $0,40) economiza os $29/mês fixos e 0,2% por venda frente à Stan Store ($29/mês + 2,9% + $0,30). Com +2% Tax ou +3% app na Whop, a Stan Store empata por volta de $1.000–$1.500/mês.",
        },
        {
          question: "Whop ou Stan Store funcionam como Merchant of Record completo?",
          answer:
            "Nenhuma delas por padrão. A Stan Store deixa os impostos com o criador, enquanto a Whop oferece um módulo fiscal opcional de +2%.",
        },
      ],
    },
  },
};
