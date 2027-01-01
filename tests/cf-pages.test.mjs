import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { onRequest as middlewareOnRequest } from "../functions/_middleware.ts";
import { onRequest as eventOnRequest } from "../functions/api/event.ts";
import { onRequest as waitlistOnRequest } from "../functions/api/waitlist.ts";

const ROOT = process.cwd();

function assertSecurityHeaders(res) {
  assert.equal(res.headers.get("x-content-type-options"), "nosniff");
  assert.equal(res.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.equal(res.headers.get("x-frame-options"), "SAMEORIGIN");
  assert.equal(res.headers.get("cache-control"), "no-store");
}

test("functions/api/event.ts accepts GET/POST/OPTIONS with 204 + security headers and rejects other methods with 405", async () => {
  for (const method of ["GET", "POST", "OPTIONS"]) {
    const req = new Request("https://obf-creatorfeecalc.pages.dev/api/event", {
      method,
      body: method === "POST" ? JSON.stringify({ event: "calc_run" }) : undefined,
    });
    const res = await eventOnRequest({ request: req });
    assert.equal(res.status, 204, `Expected 204 for ${method} /api/event`);
    assertSecurityHeaders(res);
    if (method === "OPTIONS") {
      assert.equal(res.headers.get("allow"), "GET, POST, OPTIONS");
    }
  }

  for (const method of ["PUT", "DELETE", "PATCH"]) {
    const req = new Request("https://obf-creatorfeecalc.pages.dev/api/event", { method });
    const res = await eventOnRequest({ request: req });
    assert.equal(res.status, 405, `Expected 405 for ${method} /api/event`);
    assertSecurityHeaders(res);
    assert.equal(res.headers.get("allow"), "GET, POST, OPTIONS");
  }
});

test("functions/api/waitlist.ts accepts POST <= 4KB and OPTIONS with 204, rejects > 4KB with 413 and other methods with 405", async () => {
  const optRes = await waitlistOnRequest({
    request: new Request("https://obf-creatorfeecalc.pages.dev/api/waitlist", {
      method: "OPTIONS",
    }),
  });
  assert.equal(optRes.status, 204);
  assertSecurityHeaders(optRes);
  assert.equal(optRes.headers.get("allow"), "POST, OPTIONS");

  const okPayload = JSON.stringify({ email: "creator@example.com", source: "pro_report" });
  const okRes = await waitlistOnRequest({
    request: new Request("https://obf-creatorfeecalc.pages.dev/api/waitlist", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: okPayload,
    }),
  });
  assert.equal(okRes.status, 204);
  assertSecurityHeaders(okRes);

  // Exact 4096-byte boundary must succeed
  const exact4kRes = await waitlistOnRequest({
    request: new Request("https://obf-creatorfeecalc.pages.dev/api/waitlist", {
      method: "POST",
      body: "a".repeat(4096),
    }),
  });
  assert.equal(exact4kRes.status, 204);
  assertSecurityHeaders(exact4kRes);

  // 4097 bytes (declared Content-Length) must return 413
  const overHeaderRes = await waitlistOnRequest({
    request: new Request("https://obf-creatorfeecalc.pages.dev/api/waitlist", {
      method: "POST",
      headers: { "content-length": "4097" },
      body: "a".repeat(4097),
    }),
  });
  assert.equal(overHeaderRes.status, 413);
  assertSecurityHeaders(overHeaderRes);

  // 4097 bytes (streamed without Content-Length header) must return 413
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(new Uint8Array(2048));
      controller.enqueue(new Uint8Array(2049));
      controller.close();
    },
  });
  const overStreamRes = await waitlistOnRequest({
    request: new Request("https://obf-creatorfeecalc.pages.dev/api/waitlist", {
      method: "POST",
      body: stream,
      duplex: "half",
    }),
  });
  assert.equal(overStreamRes.status, 413);
  assertSecurityHeaders(overStreamRes);

  for (const method of ["GET", "PUT", "DELETE"]) {
    const res = await waitlistOnRequest({
      request: new Request("https://obf-creatorfeecalc.pages.dev/api/waitlist", { method }),
    });
    assert.equal(res.status, 405, `Expected 405 for ${method} /api/waitlist`);
    assertSecurityHeaders(res);
    assert.equal(res.headers.get("allow"), "POST, OPTIONS");
  }
});

test("functions/_middleware.ts sets X-Robots-Tag: noindex, nofollow on *.pages.dev only and never on production domain", async () => {
  for (const host of ["obf-creatorfeecalc.pages.dev", "abc123.obf-creatorfeecalc.pages.dev"]) {
    const res200 = await middlewareOnRequest({
      request: new Request(`https://${host}/zh`),
      next: async () => new Response("<html>ok</html>", { status: 200 }),
    });
    assert.equal(res200.status, 200);
    assert.equal(res200.headers.get("x-robots-tag"), "noindex, nofollow");

    // 204 responses must also be handled cleanly without null-body TypeError
    const res204 = await middlewareOnRequest({
      request: new Request(`https://${host}/api/event`, { method: "POST" }),
      next: async () => new Response(null, { status: 204 }),
    });
    assert.equal(res204.status, 204);
    assert.equal(res204.headers.get("x-robots-tag"), "noindex, nofollow");
  }

  for (const host of ["www.creatorfeecalc.com", "creatorfeecalc.com"]) {
    const res = await middlewareOnRequest({
      request: new Request(`https://${host}/`),
      next: async () => new Response("<html>ok</html>", { status: 200 }),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("x-robots-tag"), null);
  }
});

test("public/_redirects mirrors all 14 Nginx /compare 301 rules and public/_headers mirrors security + cache policies", () => {
  const redirects = fs.readFileSync(path.join(ROOT, "public/_redirects"), "utf8");
  const expectedRules = [
    "/compare /#comparisons 301",
    "/compare/ /#comparisons 301",
    "/zh/compare /zh#comparisons 301",
    "/zh/compare/ /zh#comparisons 301",
    "/es/compare /es#comparisons 301",
    "/es/compare/ /es#comparisons 301",
    "/ja/compare /ja#comparisons 301",
    "/ja/compare/ /ja#comparisons 301",
    "/de/compare /de#comparisons 301",
    "/de/compare/ /de#comparisons 301",
    "/fr/compare /fr#comparisons 301",
    "/fr/compare/ /fr#comparisons 301",
    "/pt/compare /pt#comparisons 301",
    "/pt/compare/ /pt#comparisons 301",
  ];
  for (const rule of expectedRules) {
    assert.ok(redirects.includes(rule), `Missing redirect rule in public/_redirects: ${rule}`);
  }

  const headers = fs.readFileSync(path.join(ROOT, "public/_headers"), "utf8");
  assert.ok(headers.includes("X-Content-Type-Options: nosniff"));
  assert.ok(headers.includes("Referrer-Policy: strict-origin-when-cross-origin"));
  assert.ok(headers.includes("X-Frame-Options: SAMEORIGIN"));
  for (const noStorePath of [
    "/tracking.json",
    "/rates.json",
    "/ads.txt",
    "/.well-known/atomic-release.txt",
  ]) {
    assert.match(
      headers,
      new RegExp(`${noStorePath.replace(/\./g, "\\.")}\\r?\\n\\s+Cache-Control: no-store, no-cache, must-revalidate`)
    );
  }
  assert.match(
    headers,
    /\/_next\/static\/\*\r?\n\s+Cache-Control: public, max-age=31536000, immutable/
  );
});

test("public/ads.txt and public/tracking.json preserve live AdSense, GA4, Clarity, GTM, and external CMP config", () => {
  const adsTxt = fs.readFileSync(path.join(ROOT, "public/ads.txt"), "utf8");
  assert.ok(
    adsTxt.includes("google.com, pub-3136870535380142, DIRECT, f08c47fec0942fa0"),
    "public/ads.txt must include Google AdSense publisher entry"
  );

  const tracking = JSON.parse(fs.readFileSync(path.join(ROOT, "public/tracking.json"), "utf8"));
  assert.equal(tracking.useExternalCmp, true);
  assert.equal(tracking.analytics.beaconEnabled, true);
  assert.equal(tracking.analytics.beaconEndpoint, "/api/event");
  assert.equal(tracking.analytics.gaMeasurementId, "G-PKD1TY5QPK");
  assert.equal(tracking.analytics.clarityProjectId, "zk2gm6iqg0");
  assert.equal(tracking.analytics.gtmContainerId, "GTM-M73RT934");
  assert.equal(tracking.ads.enabled, true);
  assert.equal(tracking.ads.adsenseClientId, "ca-pub-3136870535380142");
});
