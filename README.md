# CreatorFeeCalc

Static-exported Next.js 15 fee intelligence & calculator suite covering **15 creator & SaaS payment platforms**, **13 head-to-head comparisons**, **forward & reverse target pricing**, **live FX & global VAT/sales tax modeling**, and **7 languages** (`en`, `zh`, `es`, `ja`, `de`, `fr`, `pt` — 238 pre-rendered static content pages).

- Live site: https://www.creatorfeecalc.com
- Product Requirements Document: [docs/PRD.md](docs/PRD.md) (and [Day 1 MVP PRD](docs/day1-creator-fee-calc-prd.md))

## Commands
- `npm test` — Run fee engine, reverse-pricing, 7-locale, deploy, and Cloudflare Pages unit tests
- `./node_modules/.bin/tsc --noEmit` — TypeScript check
- `npm run dev` — Local development server
- `npm run build` — Generate 100% static export in `out/`
- `npm run deploy:cf-pages` — Build, verify static export, and deploy `out/` + `functions/` to Cloudflare Pages project `obf-creatorfeecalc`

## Cloudflare Pages Deployment
- Manual / CI workflow: `.github/workflows/deploy-cf-pages.yml` (`workflow_dispatch`, ready for automatic `push` trigger after DNS cutover)
- Required GitHub Actions secrets: `CLOUDFLARE_API_TOKEN` (Cloudflare Pages Edit permission) and `CLOUDFLARE_ACCOUNT_ID`
- Edge configuration: `public/_redirects`, `public/_headers`, and `functions/` (`_middleware.ts` adds `X-Robots-Tag: noindex, nofollow` on `*.pages.dev` only; `api/event.ts` & `api/waitlist.ts` replicate the stateless 204 endpoints)

## Architecture
- `src/lib/fees.ts` — 15-platform fee engine, mixed Card/PayPal blending, US ACH, inclusive/exclusive buyer tax, reverse pricing solver, and break-even crossover solver
- `src/data/platforms.ts` & `src/data/comparisons.ts` — Canonical platform schedules and head-to-head comparison metadata
- `src/data/locales/` — Full 7-language UI, fee breakdown notes, formatters, SEO metadata, and trust docs
- `public/rates.json` & `public/tracking.json` — Live fee-rate overrides and affiliate link slots
- `src/components/` — Hub comparator, platform calculators, comparison calculators, FX converter, and tax/rate sync modules
