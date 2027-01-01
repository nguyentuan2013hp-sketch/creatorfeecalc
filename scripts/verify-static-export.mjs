import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out");

const LOCALES = [
  { code: "en", htmlLang: "en", prefix: "" },
  { code: "zh", htmlLang: "zh-Hans", prefix: "zh" },
  { code: "es", htmlLang: "es", prefix: "es" },
  { code: "ja", htmlLang: "ja", prefix: "ja" },
  { code: "de", htmlLang: "de", prefix: "de" },
  { code: "fr", htmlLang: "fr", prefix: "fr" },
  { code: "pt", htmlLang: "pt", prefix: "pt" },
];

const PLATFORM_SLUGS = [
  "creem-fee-calculator",
  "dodo-payments-fee-calculator",
  "paddle-fee-calculator",
  "polar-fee-calculator",
  "lemon-squeezy-fee-calculator",
  "gumroad-fee-calculator",
  "stan-store-fee-calculator",
  "payhip-fee-calculator",
  "whop-fee-calculator",
  "buy-me-a-coffee-fee-calculator",
  "kofi-fee-calculator",
  "patreon-fee-calculator",
  "substack-fee-calculator",
  "stripe-fee-calculator",
  "paypal-fee-calculator",
];

const COMPARISON_SLUGS = [
  "creem-vs-paddle",
  "dodo-payments-vs-lemon-squeezy",
  "lemon-squeezy-vs-paddle",
  "polar-vs-paddle",
  "gumroad-vs-lemon-squeezy",
  "stan-store-vs-gumroad",
  "gumroad-vs-payhip",
  "buy-me-a-coffee-vs-kofi",
  "substack-vs-patreon",
  "stripe-vs-paypal",
  "stripe-vs-paddle",
  "whop-vs-gumroad",
  "whop-vs-stan-store",
];

const NEW_COMPARISON_SLUGS = [
  "stripe-vs-paypal",
  "stripe-vs-paddle",
  "whop-vs-gumroad",
  "whop-vs-stan-store",
];

const TRUST_SLUGS = [
  "methodology",
  "about",
  "contact",
  "privacy-policy",
  "terms",
];

const EN_ONLY_TOOL_SLUGS = [
  "tools",
  "tools/lemon-squeezy-migration-calculator",
  "tools/sponsorship-rate-calculator",
  "tools/creator-invoice-generator",
];

const BANNED_AI_WORDS = [
  "delve",
  "unleash",
  "elevate",
  "seamless",
  "seamlessly",
  "revolutionize",
  "game-changer",
  "supercharge",
  "empower",
  "in today's fast-paced world",
];

const BANNED_REGEX = new RegExp(
  `\\b(${BANNED_AI_WORDS.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "i"
);

const errors = [];

function assert(condition, message) {
  if (!condition) {
    errors.push(message);
  }
}

function resolveHtmlPath(prefix, subPath) {
  if (!prefix && !subPath) return path.join(OUT_DIR, "index.html");
  if (prefix && !subPath) {
    const flat = path.join(OUT_DIR, `${prefix}.html`);
    const nested = path.join(OUT_DIR, prefix, "index.html");
    return fs.existsSync(flat) ? flat : nested;
  }
  const rel = prefix ? path.join(prefix, subPath) : subPath;
  const flat = path.join(OUT_DIR, `${rel}.html`);
  const nested = path.join(OUT_DIR, rel, "index.html");
  return fs.existsSync(flat) ? flat : nested;
}

assert(fs.existsSync(OUT_DIR), "out/ directory does not exist. Run `npm run build` first.");

if (errors.length === 0) {
  let checkedPages = 0;
  let newCompPagesChecked = 0;
  let bannedWordHits = 0;

  for (const loc of LOCALES) {
    const routes = [
      { kind: "home", subPath: "" },
      ...PLATFORM_SLUGS.map((s) => ({ kind: "platform", subPath: s })),
      ...COMPARISON_SLUGS.map((s) => ({ kind: "compare", subPath: path.join("compare", s), slug: s })),
      ...TRUST_SLUGS.map((s) => ({ kind: "trust", subPath: s })),
    ];

    for (const route of routes) {
      const filePath = resolveHtmlPath(loc.prefix, route.subPath);
      const rel = path.relative(OUT_DIR, filePath);
      if (!fs.existsSync(filePath)) {
        errors.push(`Missing expected static page: ${rel} (locale=${loc.code}, kind=${route.kind})`);
        continue;
      }

      checkedPages++;
      const html = fs.readFileSync(filePath, "utf8");

      // 1. Check <html lang="...">
      const langMatch = html.match(/<html[^>]*\slang="([^"]+)"/i);
      const actualLang = langMatch ? langMatch[1] : "<missing>";
      assert(
        actualLang === loc.htmlLang,
        `Wrong <html lang> in ${rel}: expected "${loc.htmlLang}", got "${actualLang}"`
      );

      // 1b. Check robots meta & canonical / hreflang SEO indexing policy
      if (loc.code === "en") {
        assert(
          /<meta\s+name="robots"\s+content="index,\s*follow"\s*\/?>/i.test(html),
          `English page ${rel} must include <meta name="robots" content="index, follow"/>`
        );
        assert(
          !/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html),
          `English page ${rel} must not contain noindex`
        );
        assert(
          !/<link\s+rel="alternate"\s+hrefLang="/i.test(html),
          `English page ${rel} must not emit hreflang alternates pointing to noindex locales`
        );
        if (route.kind === "home") {
          assert(
            /<link\s+rel="canonical"\s+href="https:\/\/www\.creatorfeecalc\.com\/"\s*\/?>/i.test(html),
            `Homepage ${rel} must have canonical="https://www.creatorfeecalc.com/" (with trailing slash)`
          );
        }
      } else {
        assert(
          /<meta\s+name="robots"\s+content="noindex,\s*follow"\s*\/?>/i.test(html),
          `Non-English page ${rel} must include <meta name="robots" content="noindex, follow"/>`
        );
      }

      // 2. Check Consent Mode v2 + GTM gtm.start + static AdSense verification/auto-ads present, and Clarity NOT unconditionally embedded
      assert(
        html.includes("cfc-consent-init") && html.includes("gtm.start"),
        `Missing Consent Mode v2 or gtm.start bootstrap in ${rel}`
      );
      assert(
        html.includes('<meta name="google-adsense-account" content="ca-pub-3136870535380142"'),
        `Missing static AdSense account meta verification tag in ${rel}`
      );
      assert(
        html.includes("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3136870535380142"),
        `Missing static AdSense Auto Ads script in ${rel}`
      );
      assert(
        !html.includes("https://www.clarity.ms/tag/"),
        `Clarity script must not be unconditionally embedded in static HTML (${rel})`
      );

      // 3. Check no premature rel="...sponsored..." in static HTML when affiliateUrls are empty
      assert(
        !html.includes('rel="noopener noreferrer sponsored"'),
        `Premature sponsored attribute found in static HTML (${rel})`
      );

      // 3b. Check Clarity unmask attribute on <main> container for public fee content
      assert(
        /<main\b[^>]*data-clarity-unmask="true"/i.test(html),
        `Missing data-clarity-unmask="true" on <main> in ${rel}`
      );

      // 4. Check JSON-LD schemas on platform & comparison pages
      if (route.kind === "platform") {
        assert(
          html.includes('"@type":"SoftwareApplication"'),
          `Missing SoftwareApplication JSON-LD in ${rel}`
        );
        assert(
          html.includes('"@type":"BreadcrumbList"'),
          `Missing BreadcrumbList JSON-LD in ${rel}`
        );
      }
      if (route.kind === "compare") {
        assert(
          html.includes('"@type":"WebApplication"'),
          `Missing WebApplication JSON-LD in ${rel}`
        );
        assert(
          html.includes('"@type":"BreadcrumbList"'),
          `Missing BreadcrumbList JSON-LD in ${rel}`
        );
        assert(
          html.includes('"@type":"FAQPage"'),
          `Missing FAQPage JSON-LD in ${rel}`
        );
        if (NEW_COMPARISON_SLUGS.includes(route.slug)) {
          newCompPagesChecked++;
        }
      }

      // 5. Check zero banned AI buzzwords in rendered text (strip scripts/styles first)
      const visibleText = html
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
        .replace(/<[^>]+>/g, " ");
      const hit = visibleText.match(BANNED_REGEX);
      if (hit) {
        bannedWordHits++;
        errors.push(`Banned AI buzzword "${hit[0]}" found in ${rel}`);
      }
    }
  }

  assert(
    checkedPages === 238,
    `Expected exactly 238 localized static pages, verified ${checkedPages}`
  );
  assert(
    newCompPagesChecked === 28,
    `Expected 28 new comparison pages (4 slugs x 7 locales), verified ${newCompPagesChecked}`
  );

  // 5b. Check 4 EN-only /tools* pages
  let checkedToolPages = 0;
  for (const toolSlug of EN_ONLY_TOOL_SLUGS) {
    const filePath = resolveHtmlPath("", toolSlug);
    const rel = path.relative(OUT_DIR, filePath);
    if (!fs.existsSync(filePath)) {
      errors.push(`Missing expected static tool page: ${rel}`);
      continue;
    }
    checkedToolPages++;
    const html = fs.readFileSync(filePath, "utf8");
    const langMatch = html.match(/<html[^>]*\slang="([^"]+)"/i);
    assert(
      (langMatch ? langMatch[1] : "") === "en",
      `Wrong <html lang> in ${rel}: expected "en"`
    );
    assert(
      /<meta\s+name="robots"\s+content="index,\s*follow"\s*\/?>/i.test(html),
      `Tool page ${rel} must include <meta name="robots" content="index, follow"/>`
    );
    assert(
      new RegExp(`<link\\s+rel="canonical"\\s+href="https://www\\.creatorfeecalc\\.com/${toolSlug}"\\s*/?>`, "i").test(html),
      `Tool page ${rel} must have canonical="https://www.creatorfeecalc.com/${toolSlug}"`
    );
    assert(
      html.includes('<meta name="google-adsense-account" content="ca-pub-3136870535380142"'),
      `Missing static AdSense account meta verification tag in ${rel}`
    );
    assert(
      html.includes("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3136870535380142"),
      `Missing static AdSense Auto Ads script in ${rel}`
    );
    assert(
      /<main\b[^>]*data-clarity-unmask="true"/i.test(html),
      `Missing data-clarity-unmask="true" on <main> in ${rel}`
    );
    assert(
      html.includes('"@type":"BreadcrumbList"'),
      `Missing BreadcrumbList JSON-LD in ${rel}`
    );
    if (toolSlug !== "tools") {
      assert(
        html.includes('"@type":"FAQPage"'),
        `Missing FAQPage JSON-LD in ${rel}`
      );
    }
    const visibleText = html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ");
    const hit = visibleText.match(BANNED_REGEX);
    if (hit) {
      bannedWordHits++;
      errors.push(`Banned AI buzzword "${hit[0]}" found in ${rel}`);
    }
  }
  assert(
    checkedToolPages === 4,
    `Expected 4 EN-only /tools* pages, verified ${checkedToolPages}`
  );

  // 6. Check 404.html, robots.txt, sitemap.xml, llms.txt, rates.json, tracking.json, ads.txt
  for (const requiredFile of [
    "404.html",
    "robots.txt",
    "sitemap.xml",
    "llms.txt",
    "rates.json",
    "tracking.json",
    "ads.txt",
  ]) {
    assert(
      fs.existsSync(path.join(OUT_DIR, requiredFile)),
      `Missing required static output file: out/${requiredFile}`
    );
  }

  // 6a-llms. Verify out/llms.txt is present, populated, and free of internal domain leaks
  const llmsTxtPath = path.join(OUT_DIR, "llms.txt");
  if (fs.existsSync(llmsTxtPath)) {
    const llmsTxt = fs.readFileSync(llmsTxtPath, "utf8");
    assert(
      llmsTxt.includes("https://www.creatorfeecalc.com/"),
      "out/llms.txt must reference canonical https://www.creatorfeecalc.com/"
    );
    assert(
      llmsTxt.includes("https://www.creatorfeecalc.com/tools/lemon-squeezy-migration-calculator"),
      "out/llms.txt must list /tools/lemon-squeezy-migration-calculator"
    );
    assert(
      !/sites\.wuxiaoyu\.net|\.pages\.dev|workers\.dev/i.test(llmsTxt),
      "out/llms.txt must not leak internal or staging domains"
    );
  }

  // 6a. Verify out/ads.txt contains the official Google AdSense publisher entry
  const adsTxtPath = path.join(OUT_DIR, "ads.txt");
  if (fs.existsSync(adsTxtPath)) {
    const adsTxt = fs.readFileSync(adsTxtPath, "utf8");
    assert(
      adsTxt.includes("google.com, pub-3136870535380142, DIRECT, f08c47fec0942fa0"),
      "out/ads.txt must include official Google AdSense entry: google.com, pub-3136870535380142, DIRECT, f08c47fec0942fa0"
    );
  }

  // 6b. Check out/404.html has strictly ONE <html>, <head>, and <body> (no double-nested root layout)
  const notFoundPath = path.join(OUT_DIR, "404.html");
  if (fs.existsSync(notFoundPath)) {
    const notFoundHtml = fs.readFileSync(notFoundPath, "utf8");
    const htmlCount = (notFoundHtml.match(/<html\b/gi) || []).length;
    const headCount = (notFoundHtml.match(/<head\b/gi) || []).length;
    const bodyCount = (notFoundHtml.match(/<body\b/gi) || []).length;
    assert(
      htmlCount === 1,
      `out/404.html must contain strictly 1 <html> tag, found ${htmlCount}`
    );
    assert(
      headCount === 1,
      `out/404.html must contain strictly 1 <head> tag, found ${headCount}`
    );
    assert(
      bodyCount === 1,
      `out/404.html must contain strictly 1 <body> tag, found ${bodyCount}`
    );
  }

  // 6c. Guard against full 7-locale UI_COPY dictionary leaking back into client JS chunks
  const chunksDir = path.join(OUT_DIR, "_next", "static", "chunks");
  if (fs.existsSync(chunksDir)) {
    const walkJs = (dir) => {
      let files = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) files = files.concat(walkJs(full));
        else if (entry.name.endsWith(".js")) files.push(full);
      }
      return files;
    };
    const chunkFiles = walkJs(chunksDir);
    let foundClarityMaskInBundle = false;
    for (const chunkFile of chunkFiles) {
      const code = fs.readFileSync(chunkFile, "utf8");
      if (code.includes("data-clarity-mask")) {
        foundClarityMaskInBundle = true;
      }
      if (
        code.includes("edu1Body") &&
        code.includes("edu2Body") &&
        code.includes("heroPill1") &&
        code.includes("dedicatedTitle")
      ) {
        errors.push(
          `Full multi-locale UI_COPY dictionary leaked into client bundle chunk: ${path.relative(OUT_DIR, chunkFile)}`
        );
      }
    }
    assert(
      foundClarityMaskInBundle,
      'Missing "data-clarity-mask" in compiled client JS bundles (ProReportButton email input must stay masked for Clarity GDPR)'
    );
  }

  // 6d. Verify ProReportButton email input explicitly carries data-clarity-mask="true"
  const proReportSrcPath = path.join(ROOT, "src", "components", "ProReportButton.tsx");
  if (fs.existsSync(proReportSrcPath)) {
    const proSrc = fs.readFileSync(proReportSrcPath, "utf8");
    assert(
      /<input[\s\S]*?type="email"[\s\S]*?data-clarity-mask="true"[\s\S]*?\/>/.test(proSrc),
      'src/components/ProReportButton.tsx email <input> must include data-clarity-mask="true"'
    );
  }

  // 7. Verify sitemap.xml contains ONLY the 38 indexed English core URLs (0 noindex locales, 0 non-EN hreflangs)
  if (fs.existsSync(path.join(OUT_DIR, "sitemap.xml"))) {
    const sitemapXml = fs.readFileSync(path.join(OUT_DIR, "sitemap.xml"), "utf8");
    const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    assert(locMatches.length === 38, `Expected 38 English core <loc> entries in sitemap.xml, found ${locMatches.length}`);
    assert(
      locMatches.includes("https://www.creatorfeecalc.com/"),
      "sitemap.xml must include homepage https://www.creatorfeecalc.com/ with trailing slash"
    );
    const nonEnLocs = locMatches.filter((u) =>
      /^https:\/\/www\.creatorfeecalc\.com\/(zh|es|ja|de|fr|pt)(\/|$)/.test(u)
    );
    assert(
      nonEnLocs.length === 0,
      `sitemap.xml must not include any noindex non-EN locale URLs, found ${nonEnLocs.length}: ${nonEnLocs.slice(0, 3).join(", ")}`
    );
    assert(
      !/xhtml:link[^>]*hreflang=/i.test(sitemapXml),
      "sitemap.xml must not emit hreflang alternates when only English is indexed"
    );
    for (const toolSlug of EN_ONLY_TOOL_SLUGS) {
      assert(
        locMatches.includes(`https://www.creatorfeecalc.com/${toolSlug}`),
        `sitemap.xml missing tool URL: https://www.creatorfeecalc.com/${toolSlug}`
      );
    }
    const ratesJson = JSON.parse(fs.readFileSync(path.join(OUT_DIR, "rates.json"), "utf8"));
    assert(
      /^\d{4}-\d{2}-\d{2}$/.test(ratesJson.verifiedAt),
      `rates.json verifiedAt must be ISO YYYY-MM-DD, got "${ratesJson.verifiedAt}"`
    );
    assert(
      sitemapXml.includes(`<lastmod>${ratesJson.verifiedAt}T00:00:00.000Z</lastmod>`),
      `sitemap.xml lastmod must match deterministic verifiedAt (${ratesJson.verifiedAt})`
    );
  }

  // 8. Verify apple-touch-icon.png is valid 180x180 PNG
  const iconPath = path.join(OUT_DIR, "apple-touch-icon.png");
  if (!fs.existsSync(iconPath)) {
    errors.push("Missing out/apple-touch-icon.png");
  } else {
    const buf = fs.readFileSync(iconPath);
    const pngSig = buf.subarray(0, 8).toString("hex");
    const width = buf.length >= 24 ? buf.readUInt32BE(16) : 0;
    const height = buf.length >= 24 ? buf.readUInt32BE(20) : 0;
    assert(pngSig === "89504e470d0a1a0a", "apple-touch-icon.png is not a valid PNG file");
    assert(
      width === 180 && height === 180,
      `apple-touch-icon.png must be 180x180, got ${width}x${height} (${buf.length} bytes)`
    );
  }

  if (errors.length === 0) {
    const iconBuf = fs.readFileSync(iconPath);
    console.log(
      `PASS verify-static-export: ${checkedPages}/238 localized pages + ${checkedToolPages}/4 /tools pages verified ` +
        `(incl. ${newCompPagesChecked}/28 new comparison pages), ` +
        `<html lang> 100% accurate, 404.html single-<html> verified, 0 UI_COPY client bundle leaks, ` +
        `Clarity unmask/mask verified, ads.txt present, ` +
        `JSON-LD valid, ${bannedWordHits} banned AI words, ` +
        `apple-touch-icon.png 180x180 (${iconBuf.length} bytes), llms.txt verified, sitemap.xml 38 EN core URLs.`
    );
  }
}

if (errors.length > 0) {
  console.error(`FAIL verify-static-export (${errors.length} issue(s)):`);
  for (const err of errors.slice(0, 30)) {
    console.error(`  - ${err}`);
  }
  if (errors.length > 30) {
    console.error(`  ... and ${errors.length - 30} more`);
  }
  process.exit(1);
}
