import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_SITEMAP = path.join(process.cwd(), "out", "sitemap.xml");
const DEFAULT_KEY_FILE = path.join(
  process.cwd(),
  "public",
  "c7f4a9e2b81d4f63a5e092c17d8b3e46.txt"
);
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

export function extractUrlsFromSitemap(xml) {
  const urls = [];
  const locRe = /<loc>\s*([^<\s]+)\s*<\/loc>/gi;
  let match;
  while ((match = locRe.exec(xml)) !== null) {
    const raw = match[1]
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .trim();
    if (raw) urls.push(raw);
  }
  return Array.from(new Set(urls));
}

export function buildIndexNowPayload({ sitemapPath = DEFAULT_SITEMAP, keyFilePath = DEFAULT_KEY_FILE } = {}) {
  if (!fs.existsSync(sitemapPath)) {
    throw new Error(`Sitemap not found at ${sitemapPath}. Run "npm run build" first.`);
  }
  if (!fs.existsSync(keyFilePath)) {
    throw new Error(`IndexNow key file not found at ${keyFilePath}.`);
  }

  const xml = fs.readFileSync(sitemapPath, "utf8");
  const urlList = extractUrlsFromSitemap(xml);
  if (urlList.length === 0) {
    throw new Error(`No <loc> URLs found in ${sitemapPath}.`);
  }

  const key = fs.readFileSync(keyFilePath, "utf8").trim();
  if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) {
    throw new Error(`Invalid IndexNow key format in ${keyFilePath}.`);
  }

  const keyFileName = path.basename(keyFilePath);
  const firstUrl = new URL(urlList[0]);
  const host = firstUrl.host;
  const origin = firstUrl.origin;

  for (const u of urlList) {
    const parsed = new URL(u);
    if (parsed.host !== host) {
      throw new Error(`URL host mismatch in sitemap: expected ${host}, got ${parsed.host} (${u})`);
    }
  }

  return {
    host,
    key,
    keyLocation: `${origin}/${keyFileName}`,
    urlList,
  };
}

function parseCliArgs(argv) {
  const opts = {
    dryRun: false,
    strict: false,
    sitemapPath: DEFAULT_SITEMAP,
    keyFilePath: DEFAULT_KEY_FILE,
    timeoutMs: 15000,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--strict") {
      opts.strict = true;
    } else if (arg === "--sitemap" && argv[i + 1]) {
      opts.sitemapPath = path.resolve(argv[++i]);
    } else if (arg === "--key-file" && argv[i + 1]) {
      opts.keyFilePath = path.resolve(argv[++i]);
    } else if (arg === "--timeout-ms" && argv[i + 1]) {
      opts.timeoutMs = Math.max(1000, Number(argv[++i]) || 15000);
    }
  }
  return opts;
}

export async function runSubmitIndexNow(argv = process.argv.slice(2)) {
  const opts = parseCliArgs(argv);
  const payload = buildIndexNowPayload({
    sitemapPath: opts.sitemapPath,
    keyFilePath: opts.keyFilePath,
  });

  if (opts.dryRun) {
    console.log(
      `PASS submit-indexnow --dry-run: host=${payload.host}, urls=${payload.urlList.length}, ` +
        `keyLocation=${payload.keyLocation}, sample=${payload.urlList[0]}`
    );
    return { status: "dry-run", payload };
  }

  try {
    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(opts.timeoutMs),
    });

    if (res.ok || res.status === 202) {
      console.log(
        `PASS submit-indexnow: submitted ${payload.urlList.length} URLs for ${payload.host} (HTTP ${res.status})`
      );
      return { status: "submitted", httpStatus: res.status, count: payload.urlList.length };
    }

    const body = await res.text().catch(() => "");
    const msg = `WARN submit-indexnow: IndexNow returned HTTP ${res.status} (${body.slice(0, 200)}). Release stays live.`;
    console.warn(msg);
    if (opts.strict) {
      process.exitCode = 1;
    }
    return { status: "warn", httpStatus: res.status };
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    console.warn(`WARN submit-indexnow: network/timeout error (${detail}). Release stays live.`);
    if (opts.strict) {
      process.exitCode = 1;
    }
    return { status: "warn", error: detail };
  }
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectRun) {
  runSubmitIndexNow().catch((err) => {
    console.error(`FAIL submit-indexnow: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  });
}
