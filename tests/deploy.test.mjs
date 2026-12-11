import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";

function resolveBashBin() {
  if (process.platform !== "win32") {
    return "bash";
  }
  const candidates = [];
  try {
    const gitExec = execFileSync("git", ["--exec-path"], { encoding: "utf8" }).trim();
    candidates.push(path.resolve(gitExec, "../../../bin/bash.exe"));
  } catch {
    // Ignore if git is unavailable
  }
  candidates.push(
    "C:\\Program Files\\Git\\bin\\bash.exe",
    "C:\\Program Files (x86)\\Git\\bin\\bash.exe"
  );
  const found = candidates.find((p) => fs.existsSync(p));
  assert.ok(found, "Git Bash executable not found");
  return found;
}

const toPosix = (p) => (process.platform === "win32" ? p.replace(/\\/g, "/") : p);

function toBashPath(bashBin, hostPath) {
  if (process.platform !== "win32") {
    return hostPath;
  }
  return execFileSync(bashBin, ["-c", 'cygpath -u "$1"', "_", hostPath], {
    encoding: "utf8",
  }).trim();
}

function resolveRealPython3() {
  const candidates = [];
  if (process.platform === "win32") {
    try {
      const pyLauncherOut = execFileSync(
        "py",
        ["-3", "-c", "import sys; print(sys.executable)"],
        { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
      ).trim();
      if (pyLauncherOut) candidates.push(pyLauncherOut);
    } catch {
      // py launcher may not be installed
    }
    try {
      const whereOut = execFileSync("where.exe", ["python3", "python"], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      });
      for (const line of whereOut.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (trimmed && !trimmed.toLowerCase().includes("\\windowsapps\\")) {
          candidates.push(trimmed);
        }
      }
    } catch {
      // Ignore where.exe non-zero if one name is missing
    }
    candidates.push("python", "python3");
  } else {
    candidates.push("/usr/bin/python3", "/usr/local/bin/python3", "python3");
  }

  for (const candidate of candidates) {
    try {
      const verified = execFileSync(
        candidate,
        [
          "-c",
          "import ipaddress, sys; assert sys.version_info[0] >= 3; print(sys.executable)",
        ],
        { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
      ).trim();
      if (verified && !verified.toLowerCase().includes("\\windowsapps\\")) {
        return verified;
      }
    } catch {
      // Skip uninstalled WindowsApps stub or missing binary
    }
  }
  assert.fail("No working Python 3 runtime found for cfc-sync-nginx tests");
}

function runBashScript(bashBin, scriptPath, args, env) {
  return new Promise((resolve) => {
    const child = spawn(bashBin, [toPosix(scriptPath), ...args], {
      env,
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => (stdout += d.toString()));
    child.stderr.on("data", (d) => (stderr += d.toString()));
    child.on("close", (code) => resolve({ code, stdout, stderr }));
  });
}

test("All deploy/*.sh scripts use strict LF line endings, pass bash -n, and uphold provisioning/workflow security contracts", () => {
  const root = process.cwd();
  const bashBin = resolveBashBin();
  const deployDir = path.join(root, "deploy");
  const shFiles = fs
    .readdirSync(deployDir)
    .filter((f) => f.endsWith(".sh"))
    .map((f) => path.join(deployDir, f));

  assert.ok(shFiles.length >= 3, "Expected bootstrap-site.sh, atomic-release.sh, provision-deploy-user.sh");

  for (const shPath of shFiles) {
    const raw = fs.readFileSync(shPath);
    assert.equal(
      raw.includes(0x0d),
      false,
      `${path.basename(shPath)} must have 0 CR bytes (strict LF)`
    );
  }

  execFileSync(bashBin, ["-n", ...shFiles], { stdio: "pipe" });

  const gitattributes = fs.readFileSync(path.join(root, ".gitattributes"), "utf8");
  assert.ok(gitattributes.includes("*.sh text eol=lf"));
  assert.ok(gitattributes.includes("*.conf text eol=lf"));

  const nginxRaw = fs.readFileSync(path.join(root, "deploy/nginx/creatorfeecalc.conf"));
  assert.equal(nginxRaw.includes(0x0d), false, "creatorfeecalc.conf must have 0 CR bytes (strict LF)");

  const provisionSrc = fs.readFileSync(path.join(root, "deploy/provision-deploy-user.sh"), "utf8");
  assert.ok(provisionSrc.includes("/usr/local/sbin/cfc-sync-nginx"));
  assert.ok(provisionSrc.includes("/etc/sudoers.d/creatorfeecalc-deploy"));
  assert.ok(provisionSrc.includes("visudo -cf"));
  assert.ok(provisionSrc.includes("NOPASSWD: ${WRAPPER_PATH}"));
  assert.ok(provisionSrc.includes("ssh-keygen -t ed25519"));
  assert.ok(provisionSrc.includes("usermod -p '*'"));
  assert.equal(provisionSrc.includes("passwd -l"), false, "Must use usermod -p '*' instead of passwd -l");
  assert.ok(provisionSrc.includes("--show-key"));
  assert.ok(provisionSrc.includes(".creatorfeecalc-deploy.tmp.XXXXXX"));
  assert.ok(provisionSrc.includes("Refusing symlink source config"));
  assert.equal(
    provisionSrc.includes("CFC_TEST_PATH"),
    false,
    "Production cfc-sync-nginx must never expose CFC_TEST_PATH override backdoor"
  );
  assert.equal(
    provisionSrc.includes("CFC_TEST_PYTHON"),
    false,
    "Production cfc-sync-nginx must never expose CFC_TEST_PYTHON override backdoor"
  );
  assert.equal(
    provisionSrc.includes("fallback validator"),
    false,
    "Fragile Bash fallback validator must be completely removed (fail-closed without python3)"
  );
  assert.ok(provisionSrc.includes("DEPLOY_HOST"));
  assert.ok(provisionSrc.includes("DEPLOY_USER"));
  assert.ok(provisionSrc.includes("DEPLOY_SSH_KEY"));

  const atomicSrc = fs.readFileSync(path.join(root, "deploy/atomic-release.sh"), "utf8");
  const atomicCodeLines = atomicSrc
    .split("\n")
    .filter((line) => !line.trimStart().startsWith("#"))
    .join("\n");
  assert.equal(
    /\bsudo\s+-n\s+(\/usr\/bin\/)?true\b/.test(atomicCodeLines),
    false,
    "atomic-release.sh must never execute `sudo -n true`"
  );
  assert.equal(
    atomicCodeLines.includes("${conf_file}.bak."),
    false,
    "atomic-release.sh must never place .bak files inside sites-enabled/ or conf.d/"
  );

  const deployWorkflowSrc = fs.readFileSync(
    path.join(root, ".github/workflows/deploy.yml"),
    "utf8"
  );
  assert.ok(deployWorkflowSrc.includes("CF_ZONE_ID"));
  assert.ok(deployWorkflowSrc.includes("CF_CACHE_PURGE_TOKEN"));
  assert.ok(deployWorkflowSrc.includes("/purge_cache"));
  assert.ok(deployWorkflowSrc.includes("Skipping Cloudflare edge cache purge"));
  assert.ok(deployWorkflowSrc.includes("mktemp -d /tmp/creatorfeecalc-release-XXXXXX"));
  assert.ok(deployWorkflowSrc.includes("trap 'rm -rf \"${REMOTE_TMP}\"' EXIT"));
  assert.ok(deployWorkflowSrc.includes('HTTP_CODE="${HTTP_CODE:-000}"'));
});

test("bootstrap-site.sh exits 0 cleanly as non-root without /var/log/nginx write permission", async () => {
  const root = process.cwd();
  const bashBin = resolveBashBin();
  const bootstrapScript = path.join(root, "deploy/bootstrap-site.sh");
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "cfc-bootstrap-nonroot-"));

  try {
    const siteRoot = path.join(tmpRoot, "site");
    const logDirExisting = path.join(tmpRoot, "nginx-logs-existing");
    const logDirReadOnly = path.join(tmpRoot, "nginx-logs-readonly");
    const mockBin = path.join(tmpRoot, "bin");
    fs.mkdirSync(siteRoot, { recursive: true });
    fs.mkdirSync(logDirExisting, { recursive: true });
    fs.mkdirSync(logDirReadOnly, { recursive: true });
    fs.mkdirSync(mockBin, { recursive: true });

    // Pre-create all 4 log files in logDirExisting
    for (const name of [
      "creatorfeecalc-access.log",
      "creatorfeecalc-error.log",
      "creatorfeecalc-events.log",
      "creatorfeecalc-waitlist.log",
    ]) {
      fs.writeFileSync(path.join(logDirExisting, name), "", "utf8");
    }

    // Put a `touch` shim that fails if bootstrap-site.sh attempts to touch logDirExisting
    const touchShimPath = path.join(mockBin, "touch");
    fs.writeFileSync(
      touchShimPath,
      [
        "#!/usr/bin/env bash",
        "for arg in \"$@\"; do",
        `  case "$arg" in`,
        `    "${toPosix(logDirExisting)}"/*) echo "touch: cannot touch '$arg': Permission denied" >&2; exit 1 ;;`,
        "  esac",
        "done",
        "exec /usr/bin/touch \"$@\"",
        "",
      ].join("\n"),
      "utf8"
    );
    fs.chmodSync(touchShimPath, 0o755);

    if (process.platform !== "win32") {
      fs.chmodSync(logDirExisting, 0o555);
      fs.chmodSync(logDirReadOnly, 0o555);
    }

    const pathSep = process.platform === "win32" ? ";" : ":";
    const envWithMockBin = {
      ...process.env,
      PATH: `${mockBin}${pathSep}${process.env.PATH || ""}`,
      SITE_ROOT: toPosix(siteRoot),
      LOG_DIR: toPosix(logDirExisting),
    };

    // Case 1: Existing log files under unwritable LOG_DIR -> must skip touch and exit 0
    const resExisting = await runBashScript(bashBin, bootstrapScript, [], envWithMockBin);
    assert.equal(
      resExisting.code,
      0,
      `bootstrap-site.sh should exit 0 when log files already exist.\nSTDOUT:\n${resExisting.stdout}\nSTDERR:\n${resExisting.stderr}`
    );

    // Case 2: Missing log files under unwritable/absent LOG_DIR -> must warn & exit 0 (never crash)
    const unwritableTarget =
      process.platform !== "win32"
        ? logDirReadOnly
        : path.join(tmpRoot, "nonexistent-nginx-logs");

    const resUnwritable = await runBashScript(bashBin, bootstrapScript, [], {
      ...process.env,
      SITE_ROOT: toPosix(siteRoot),
      LOG_DIR: toPosix(unwritableTarget),
    });
    assert.equal(
      resUnwritable.code,
      0,
      `bootstrap-site.sh should exit 0 when LOG_DIR is not writable.\nSTDOUT:\n${resUnwritable.stdout}\nSTDERR:\n${resUnwritable.stderr}`
    );
    assert.ok(
      resUnwritable.stdout.includes("WARN:") && resUnwritable.stdout.includes("skipping safely"),
      `Expected non-fatal warning in stdout, got:\n${resUnwritable.stdout}`
    );
  } finally {
    if (process.platform !== "win32") {
      try {
        fs.chmodSync(path.join(tmpRoot, "nginx-logs-existing"), 0o755);
        fs.chmodSync(path.join(tmpRoot, "nginx-logs-readonly"), 0o755);
      } catch {
        // Ignore cleanup chmod errors
      }
    }
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test("atomic-release.sh upgrades legacy Nginx via cfc-sync-nginx under restricted sudo (denies sudo -n true) and passes 7 smoke checks", async () => {
  const root = process.cwd();
  const bashBin = resolveBashBin();
  const releaseScript = path.join(root, "deploy/atomic-release.sh");
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "cfc-restricted-sudo-"));

  const siteRoot = path.join(tmpRoot, "site");
  const artifactDir = path.join(tmpRoot, "artifact");
  const mockBin = path.join(tmpRoot, "bin");
  const mockNginxConf = path.join(tmpRoot, "creatorfeecalc.conf");
  const mockSourceConf = path.join(tmpRoot, "new-creatorfeecalc.conf");
  const mockWrapper = path.join(tmpRoot, "cfc-sync-nginx");
  const wrapperLog = path.join(tmpRoot, "wrapper.log");
  const sudoLog = path.join(tmpRoot, "sudo.log");
  const switchedFlag = path.join(tmpRoot, "nginx-switched.flag");

  fs.mkdirSync(siteRoot, { recursive: true });
  fs.mkdirSync(artifactDir, { recursive: true });
  fs.mkdirSync(mockBin, { recursive: true });

  // Legacy flat site files
  fs.writeFileSync(
    path.join(siteRoot, "index.html"),
    '<!doctype html><html lang="en"><body>legacy-flat</body></html>',
    "utf8"
  );
  fs.writeFileSync(
    path.join(siteRoot, "tracking.json"),
    JSON.stringify({ version: "v1.3", affiliateUrls: { creem: "https://creem.io/?ref=kept" } }),
    "utf8"
  );

  // Fresh release artifact
  fs.writeFileSync(
    path.join(artifactDir, "index.html"),
    '<!doctype html><html lang="en"><body>v2-new</body></html>',
    "utf8"
  );
  fs.writeFileSync(
    path.join(artifactDir, "zh.html"),
    '<!doctype html><html lang="zh-Hans"><body>v2-zh</body></html>',
    "utf8"
  );
  fs.copyFileSync(path.join(root, "public/tracking.json"), path.join(artifactDir, "tracking.json"));
  fs.copyFileSync(path.join(root, "public/ads.txt"), path.join(artifactDir, "ads.txt"));
  fs.writeFileSync(path.join(artifactDir, "rates.json"), JSON.stringify({ verifiedAt: "2026-12-08" }), "utf8");
  fs.writeFileSync(path.join(artifactDir, "sitemap.xml"), "<urlset></urlset>", "utf8");
  fs.writeFileSync(path.join(artifactDir, "robots.txt"), "User-agent: *\nAllow: /\n", "utf8");

  // Legacy Nginx config pointing to flat siteRoot, and new Nginx config pointing to siteRoot/current
  fs.writeFileSync(mockNginxConf, `server {\n    root ${toPosix(siteRoot)};\n}\n`, "utf8");
  fs.writeFileSync(mockSourceConf, `server {\n    root ${toPosix(siteRoot)}/current;\n}\n`, "utf8");

  // Controlled wrapper mock: installs source conf into mockNginxConf and flips switchedFlag
  fs.writeFileSync(
    mockWrapper,
    [
      "#!/usr/bin/env bash",
      "set -euo pipefail",
      `printf '%s\\n' "$*" >> "${toPosix(wrapperLog)}"`,
      'case "${1:-}" in',
      "  --reload|--reload-only)",
      "    exit 0",
      "    ;;",
      "  --install)",
      '    src="$2"',
      '    [ -f "$src" ] && [ ! -L "$src" ]',
      `    cp "$src" "${toPosix(mockNginxConf)}"`,
      `    printf 'switched\\n' > "${toPosix(switchedFlag)}"`,
      "    exit 0",
      "    ;;",
      "  *)",
      "    exit 2",
      "    ;;",
      "esac",
      "",
    ].join("\n"),
    "utf8"
  );
  fs.chmodSync(mockWrapper, 0o755);

  // Restricted sudo mock: explicitly FORBIDS `sudo -n true`, allows ONLY mockWrapper
  const sudoShim = path.join(mockBin, "sudo");
  fs.writeFileSync(
    sudoShim,
    [
      "#!/usr/bin/env bash",
      "set -euo pipefail",
      `printf '%s\\n' "$*" >> "${toPosix(sudoLog)}"`,
      'if [ "${1:-}" = "-n" ]; then shift; fi',
      'if [ "${1:-}" = "true" ] || [ "${1:-}" = "/usr/bin/true" ]; then',
      '  echo "sudo: a password is required (true is forbidden)" >&2',
      "  exit 1",
      "fi",
      `if [ "\${1:-}" = "${toPosix(mockWrapper)}" ]; then`,
      '  exec "$@"',
      "fi",
      'echo "sudo: sorry, user deploy is not allowed to execute \'$*\' as root" >&2',
      "exit 1",
      "",
    ].join("\n"),
    "utf8"
  );
  fs.chmodSync(sudoShim, 0o755);

  // Mock HTTP server switches docRoot from flat siteRoot to siteRoot/current once wrapper runs
  const server = http.createServer((req, res) => {
    const activeDocRoot = fs.existsSync(switchedFlag) ? path.join(siteRoot, "current") : siteRoot;
    const reqPath = (req.url || "/").split("?")[0];
    if (reqPath === "/zh/") {
      res.writeHead(301, { Location: "/zh" });
      res.end();
      return;
    }
    let filePath;
    if (reqPath === "/") {
      filePath = path.join(activeDocRoot, "index.html");
    } else if (reqPath === "/zh") {
      filePath = path.join(activeDocRoot, "zh.html");
    } else {
      filePath = path.join(activeDocRoot, reqPath.replace(/^\/+/, ""));
    }
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
      res.end(fs.readFileSync(filePath));
    } else {
      res.writeHead(404);
      res.end("Not Found");
    }
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;

  try {
    const pathSep = process.platform === "win32" ? ";" : ":";
    const res = await runBashScript(
      bashBin,
      releaseScript,
      [toPosix(artifactDir), "sha-restricted-001"],
      {
        ...process.env,
        MSYS: "winsymlinks:native",
        PATH: `${mockBin}${pathSep}${process.env.PATH || ""}`,
        SITE_ROOT: toPosix(siteRoot),
        SITE_HOST: "www.creatorfeecalc.com",
        SMOKE_SCHEME: "http",
        SMOKE_HOST: "127.0.0.1",
        SMOKE_PORT: String(port),
        NGINX_CONF_PATH: toPosix(mockNginxConf),
        NGINX_CONF_SOURCE: toPosix(mockSourceConf),
        NGINX_SYNC_WRAPPER: toPosix(mockWrapper),
        NEEDSRADAR_API: toPosix(path.join(tmpRoot, "no-radar.py")),
        NEEDSRADAR_DB: toPosix(path.join(tmpRoot, "no-radar.db")),
      }
    );

    assert.equal(
      res.code,
      0,
      `Expected atomic-release.sh to succeed under restricted sudo.\nSTDOUT:\n${res.stdout}\nSTDERR:\n${res.stderr}`
    );

    // Wrapper was invoked via restricted sudo --install and upgraded mockNginxConf
    assert.ok(fs.existsSync(wrapperLog), "Expected cfc-sync-nginx wrapper to be invoked");
    const wrapperCalls = fs.readFileSync(wrapperLog, "utf8");
    assert.ok(wrapperCalls.includes("--install"), `Expected --install call, got: ${wrapperCalls}`);

    if (fs.existsSync(sudoLog)) {
      const sudoCalls = fs.readFileSync(sudoLog, "utf8");
      assert.equal(sudoCalls.includes("-n true"), false, "Must never invoke `sudo -n true`");
    }

    const upgradedConf = fs.readFileSync(mockNginxConf, "utf8");
    assert.ok(upgradedConf.includes(`${toPosix(siteRoot)}/current;`));

    // All 7 smoke checks passed & legacy flat index.html cleaned up
    assert.ok(res.stdout.includes("[7/7] PASS GET /ads.txt -> 200"));
    assert.equal(fs.existsSync(path.join(siteRoot, "index.html")), false);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test("deploy/nginx/creatorfeecalc.conf verifies Cloudflare IP ranges, avoids duplicate Cache-Control, caches static media, and preserves security headers", () => {
  const root = process.cwd();
  const conf = fs.readFileSync(path.join(root, "deploy/nginx/creatorfeecalc.conf"), "utf8");

  // 1. Anti-spoof Cloudflare geo + CF-Connecting-IP mapping for rate limits and structured logs
  assert.match(conf, /geo\s+\$is_cloudflare_ip\s*\{[\s\S]*?default\s+0;[\s\S]*?173\.245\.48\.0\/20\s+1;[\s\S]*?2606:4700::\/32\s+1;[\s\S]*?\}/);
  assert.match(
    conf,
    /map\s+"\$is_cloudflare_ip:\$http_cf_connecting_ip"\s+\$cfc_limit_key\s*\{[\s\S]*?~\^1:\(\.\+\)\$\s+\$1;[\s\S]*?default\s+\$binary_remote_addr;[\s\S]*?\}/
  );
  assert.match(
    conf,
    /map\s+"\$is_cloudflare_ip:\$http_cf_connecting_ip"\s+\$cfc_client_ip\s*\{[\s\S]*?~\^1:\(\.\+\)\$\s+\$1;[\s\S]*?default\s+\$remote_addr;[\s\S]*?\}/
  );
  assert.ok(conf.includes("limit_req_zone $cfc_limit_key zone=cfc_waitlist_limit:10m rate=5r/m;"));
  assert.ok(conf.includes("limit_req_zone $cfc_limit_key zone=cfc_event_limit:10m rate=60r/m;"));
  assert.equal(conf.includes("limit_req_zone $binary_remote_addr"), false);
  assert.ok(conf.includes("log_format cfc_event_log '$time_iso8601\\t$cfc_client_ip\\t"));
  assert.ok(conf.includes('log_format cfc_waitlist_log escape=json \'{"time":"$time_iso8601","ip":"$cfc_client_ip"'));

  // 2. No duplicate expires 1y + Cache-Control in /_next/static/; static media/fonts cached for 1d
  assert.equal(conf.includes("expires 1y;"), false, "Remove duplicate expires 1y alongside Cache-Control");
  assert.match(
    conf,
    /location\s+~\*\s+\\\.\(\?:ico\|png\|jpe\?g\|webp\|avif\|gif\|svg\|woff2\?\)\$\s*\{[\s\S]*?add_header\s+Cache-Control\s+"public, max-age=86400"\s+always;/
  );

  // 3. HTML root location enforces immediate revalidation under Cloudflare Orange-Cloud
  assert.match(
    conf,
    /location\s+\/\s*\{[\s\S]*?add_header\s+Cache-Control\s+"public, max-age=0, must-revalidate"\s+always;/
  );

  // 4. Parse every `location ... { ... }` block (and any nested `if (...) { ... }` block) that uses `add_header`
  //    and assert none of them drop the 3 baseline security headers.
  const requiredHeaders = [
    'add_header X-Content-Type-Options "nosniff" always;',
    'add_header Referrer-Policy "strict-origin-when-cross-origin" always;',
    'add_header X-Frame-Options "SAMEORIGIN" always;',
  ];

  const extractBlocks = (text, keywordRegex) => {
    const blocks = [];
    let match;
    while ((match = keywordRegex.exec(text)) !== null) {
      const headerLine = match[0];
      const startBrace = match.index + match[0].length - 1;
      let depth = 0;
      let endIdx = -1;
      for (let i = startBrace; i < text.length; i++) {
        if (text[i] === "{") depth++;
        else if (text[i] === "}") {
          depth--;
          if (depth === 0) {
            endIdx = i;
            break;
          }
        }
      }
      assert.notEqual(endIdx, -1, `Unclosed block for: ${headerLine}`);
      blocks.push({
        header: headerLine.trim(),
        body: text.slice(startBrace + 1, endIdx),
      });
    }
    return blocks;
  };

  const locationBlocks = extractBlocks(conf, /location\s+[^{]+\{/g);
  assert.ok(locationBlocks.length >= 9, "Expected at least 9 location blocks in creatorfeecalc.conf");

  let checkedLocationCount = 0;
  for (const loc of locationBlocks) {
    if (loc.body.includes("add_header")) {
      checkedLocationCount++;
      for (const reqHdr of requiredHeaders) {
        assert.ok(
          loc.body.includes(reqHdr),
          `Location "${loc.header}" defines add_header but is missing required security header: ${reqHdr}`
        );
      }

      // Also verify nested `if (...) { ... }` blocks that define add_header
      const nestedIfs = extractBlocks(loc.body, /if\s*\([^)]+\)\s*\{/g);
      for (const ifBlk of nestedIfs) {
        if (ifBlk.body.includes("add_header")) {
          for (const reqHdr of requiredHeaders) {
            assert.ok(
              ifBlk.body.includes(reqHdr),
              `Nested "${ifBlk.header}" inside "${loc.header}" defines add_header but is missing: ${reqHdr}`
            );
          }
        }
      }
    }
  }

  assert.ok(checkedLocationCount >= 9, `Expected >= 9 locations with add_header, checked ${checkedLocationCount}`);

  // 5. Nginx 1.24 compatibility (`listen 443 ssl http2;` without `http2 on;`) & Certbot webroot (/var/www/certbot)
  assert.equal(/^\s*http2\s+on;/m.test(conf), false, "Must not use Nginx 1.25.1+ `http2 on;` directive");
  assert.equal(
    (conf.match(/^\s*listen\s+443\s+ssl\s+http2;/gm) || []).length,
    2,
    "Expected 2 `listen 443 ssl http2;` directives across apex and www HTTPS server blocks"
  );
  assert.equal(
    (conf.match(/^\s*listen\s+\[::\]:443\s+ssl\s+http2;/gm) || []).length,
    2,
    "Expected 2 `listen [::]:443 ssl http2;` directives across apex and www HTTPS server blocks"
  );

  const acmeMatches = conf.match(
    /location\s+\^~\s+\/\.well-known\/acme-challenge\/\s*\{[^}]*root\s+\/var\/www\/certbot;[^}]*default_type\s+text\/plain;[^}]*try_files\s+\$uri\s+=404;[^}]*\}/g
  );
  assert.equal(
    acmeMatches ? acmeMatches.length : 0,
    3,
    "Expected 3 `location ^~ /.well-known/acme-challenge/` blocks with `root /var/www/certbot;` across 80 and both 443 server blocks"
  );

  const serverBlocks = extractBlocks(conf, /server\s*\{/g);
  const apex443Block = serverBlocks.find(
    (blk) => blk.body.includes("listen 443 ssl http2;") && blk.body.includes("server_name creatorfeecalc.com;")
  );
  assert.ok(apex443Block, "Expected apex 443 server block");
  assert.match(
    apex443Block.body,
    /location\s+\/\s*\{\s*return\s+301\s+https:\/\/www\.creatorfeecalc\.com\$request_uri;\s*\}/,
    "Apex 443 server block must wrap redirect in `location /` so top-level return 301 does not hijack ACME challenges"
  );
});

test("cfc-sync-nginx --install enforces ngx_conf_read_token lexical parity, context-aware allowlist, dir_fd symlink defense, fail-closed python3 check, and clean 0644/symlink rollback", async () => {
  const root = process.cwd();
  const bashBin = resolveBashBin();
  const realPython3 = resolveRealPython3();
  const provisionSrc = fs.readFileSync(path.join(root, "deploy/provision-deploy-user.sh"), "utf8");

  // Extract the exact embedded cfc-sync-nginx body from deploy/provision-deploy-user.sh
  const bodyMatch = provisionSrc.match(/cat <<'WRAPPER_EOF'\n([\s\S]*?)\nWRAPPER_EOF/);
  assert.ok(bodyMatch, "Could not extract embedded cfc-sync-nginx script from provision-deploy-user.sh");

  const pinnedPathLine = 'export PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"';
  assert.ok(
    bodyMatch[1].includes(pinnedPathLine),
    "cfc-sync-nginx must hardcode fixed root PATH without env overrides"
  );

  // Use /tmp on POSIX so paths reside under /tmp without symlinked TMPDIR surprises;
  // on Windows os.tmpdir() maps directly to Git Bash's /tmp mount.
  const baseTmpDir = process.platform === "win32" ? os.tmpdir() : "/tmp";
  const tmpRoot = fs.mkdtempSync(path.join(baseTmpDir, "cfc-sync-security-"));

  try {
    const etcNginx = path.join(tmpRoot, "etc-nginx");
    const sitesAvailable = path.join(etcNginx, "sites-available");
    const sitesEnabled = path.join(etcNginx, "sites-enabled");
    const backupDir = path.join(tmpRoot, "backups");
    const allowedReleaseDir = path.join(tmpRoot, "release-test123");
    const outsideDir = path.join(tmpRoot, "outside-dir");
    const tmpBin = path.join(tmpRoot, "tmp-bin");
    const noPyBin = path.join(tmpRoot, "no-py-bin");

    fs.mkdirSync(sitesEnabled, { recursive: true });
    fs.mkdirSync(backupDir, { recursive: true });
    fs.mkdirSync(allowedReleaseDir, { recursive: true });
    fs.mkdirSync(outsideDir, { recursive: true });
    fs.mkdirSync(tmpBin, { recursive: true });
    fs.mkdirSync(noPyBin, { recursive: true });

    const posixTmpBin = toBashPath(bashBin, tmpBin);
    const posixNoPyBin = toBashPath(bashBin, noPyBin);
    const posixEtcNginx = toBashPath(bashBin, etcNginx);
    const posixBackupDir = toBashPath(bashBin, backupDir);
    const posixRealPython = toBashPath(bashBin, realPython3);

    // Create real python3 shim in tmpBin (disables MSYS2 arg mangling on Windows so
    // '/var/www/creatorfeecalc' and '/tmp/...' reach Python intact).
    const pyShim = path.join(tmpBin, "python3");
    fs.writeFileSync(
      pyShim,
      [
        "#!/usr/bin/env bash",
        'export MSYS2_ARG_CONV_EXCL="*"',
        `exec "${posixRealPython}" "$@"`,
        "",
      ].join("\n"),
      "utf8"
    );
    fs.chmodSync(pyShim, 0o755);

    const nginxFailFlag = path.join(tmpRoot, "nginx-fail.flag");
    const posixNginxFailFlag = toBashPath(bashBin, nginxFailFlag);
    const modeAuditLog = path.join(tmpRoot, "mode-audit.log");
    const posixModeAuditLog = toBashPath(bashBin, modeAuditLog);

    for (const dir of [tmpBin, noPyBin]) {
      const nginxMock = path.join(dir, "nginx");
      fs.writeFileSync(
        nginxMock,
        [
          "#!/usr/bin/env bash",
          `if [ "\${1:-}" = "-t" ] && [ -f "${posixNginxFailFlag}" ]; then`,
          '  echo "nginx: configuration file test failed" >&2',
          "  exit 1",
          "fi",
          "exit 0",
          "",
        ].join("\n"),
        "utf8"
      );
      fs.chmodSync(nginxMock, 0o755);

      const systemctlMock = path.join(dir, "systemctl");
      fs.writeFileSync(systemctlMock, "#!/usr/bin/env bash\nexit 0\n", "utf8");
      fs.chmodSync(systemctlMock, 0o755);
    }

    // Wrap chmod in tmpBin to record exact permission modes applied (enables deterministic
    // 0644 vs 0600 verification on Windows NTFS as well as POSIX inode checks on Linux).
    const chmodShim = path.join(tmpBin, "chmod");
    fs.writeFileSync(
      chmodShim,
      [
        "#!/usr/bin/env bash",
        `printf '%s\\n' "$*" >> "${posixModeAuditLog}"`,
        'REAL_CHMOD="$(PATH=/usr/bin:/bin command -v chmod)"',
        'exec "${REAL_CHMOD}" "$@"',
        "",
      ].join("\n"),
      "utf8"
    );
    fs.chmodSync(chmodShim, 0o755);

    const buildTestWrapper = (fileName, replacementPathValue) => {
      const outPath = path.join(tmpRoot, fileName);
      const patchedBody = bodyMatch[1].replace(
        pinnedPathLine,
        `export PATH="${replacementPathValue}"`
      );
      const src = [
        "#!/usr/bin/env bash",
        "set -euo pipefail",
        'SITE_ROOT="/var/www/creatorfeecalc"',
        `BACKUP_DIR="${posixBackupDir}"`,
        `NGINX_ETC_DIR="${posixEtcNginx}"`,
        'ALLOWED_TMP_DIR="/tmp"',
        patchedBody,
        "",
      ].join("\n");
      fs.writeFileSync(outPath, src, "utf8");
      fs.chmodSync(outPath, 0o755);
      execFileSync(bashBin, ["-n", outPath], { stdio: "pipe" });
      return outPath;
    };

    const wrapperScript = buildTestWrapper(
      "cfc-sync-nginx",
      `${posixTmpBin}:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin`
    );
    const wrapperNoPython = buildTestWrapper("cfc-sync-nginx-nopy", posixNoPyBin);

    const targetConf = path.join(sitesEnabled, "creatorfeecalc.conf");
    const originalContent = "# original-sentinel-config\nserver {\n    root /var/www/creatorfeecalc;\n}\n";
    fs.writeFileSync(targetConf, originalContent, "utf8");
    fs.chmodSync(targetConf, 0o644);

    const wrapperEnv = {
      ...process.env,
      MSYS: "winsymlinks:native",
    };

    const prodConfContent = fs.readFileSync(path.join(root, "deploy/nginx/creatorfeecalc.conf"), "utf8");
    const validSrc = path.join(allowedReleaseDir, "creatorfeecalc.conf");
    fs.writeFileSync(validSrc, prodConfContent, "utf8");
    const posixValidSrc = toBashPath(bashBin, validSrc);

    // 1. Fail-Closed when python3 is absent from PATH
    const noPyRes = await runBashScript(bashBin, wrapperNoPython, ["--install", posixValidSrc], wrapperEnv);
    assert.notEqual(
      noPyRes.code,
      0,
      `Expected cfc-sync-nginx --install without python3 to fail-closed!\nSTDOUT:\n${noPyRes.stdout}\nSTDERR:\n${noPyRes.stderr}`
    );
    assert.ok(
      noPyRes.stderr.includes("python3 is required"),
      `Expected fail-closed python3 error message, got:\n${noPyRes.stderr}`
    );
    assert.equal(fs.readFileSync(targetConf, "utf8"), originalContent);

    // 2. Red-team PoCs & privilege-escalation payloads MUST ALL be REJECTED (exit != 0)
    const maliciousPayloads = [
      // Classic forbidden directives & out-of-whitelist paths
      { name: "access_log_cron", content: "server {\n    access_log /etc/cron.d/pwn pwn;\n}\n" },
      { name: "error_log_ssh", content: "server {\n    error_log /root/.ssh/authorized_keys warn;\n}\n" },
      { name: "include_shadow", content: "include /etc/shadow;\n" },
      { name: "load_module", content: "load_module /tmp/evil.so;\n" },
      { name: "user_root", content: "user root;\n" },
      { name: "root_etc", content: "server {\n    root /etc;\n}\n" },
      { name: "proxy_pass_evil", content: "server {\n    location / { proxy_pass http://evil.com; }\n}\n" },
      { name: "ssl_cert_escape", content: "server {\n    ssl_certificate /etc/letsencrypt/live/../../etc/shadow;\n}\n" },
      { name: "ssl_cert_other_domain", content: "server {\n    ssl_certificate /etc/letsencrypt/live/evil.com/fullchain.pem;\n}\n" },
      { name: "listen_unix_socket", content: "server {\n    listen unix:/etc/cron.d/pwn.sock;\n}\n" },

      // [P0-1-A] Lexer differential PoCs: mid-token quotes, escaped unquoted quotes, empty-quote shift, control-char escapes
      {
        name: "poc_1a_mid_token_dquote_smuggle",
        content:
          'server {\n    add_header X-A a"b;\n    user root;\n    access_log /etc/cron.d/pwn;\n    add_header X-B c"d;\n}\n',
      },
      {
        name: "poc_1a_mid_token_squote_smuggle",
        content:
          "server {\n    add_header X-A a'b;\n    user root;\n    load_module /tmp/evil.so;\n    include /etc/shadow;\n    access_log /etc/cron.d/pwn;\n    error_log /root/.ssh/authorized_keys;\n    root /etc;\n    location /x { proxy_pass http://evil; }\n    add_header X-B c'd;\n}\n",
      },
      {
        name: "poc_1c_unquoted_backslash_dquote_smuggle",
        content:
          'server {\n    add_header X-A \\"foo;\n    include /etc/shadow;\n    add_header X-B \\"bar;\n}\n',
      },
      {
        name: "poc_1c_unquoted_backslash_squote_smuggle",
        content:
          "server {\n    add_header X-A \\'foo;\n    access_log /etc/cron.d/pwn;\n    add_header X-B \\'bar;\n}\n",
      },
      {
        name: "empty_quote_arg_shift",
        content: 'server {\n    access_log "" off;\n}\n',
      },
      {
        name: "escaped_newline_in_log_path",
        content: 'server {\n    access_log "/var/log/nginx/creatorfeecalc-\\n.log";\n}\n',
      },
      {
        name: "escaped_cr_in_log_path",
        content: 'server {\n    access_log "/var/log/nginx/creatorfeecalc-\\r.log";\n}\n',
      },
      {
        name: "escaped_tab_in_log_path",
        content: 'server {\n    access_log "/var/log/nginx/creatorfeecalc-\\t.log";\n}\n',
      },
      {
        name: "escaped_nul_in_log_path",
        content: 'server {\n    access_log "/var/log/nginx/creatorfeecalc-\\0.log";\n}\n',
      },
      {
        name: "need_space_violation_after_quote",
        content: 'server {\n    add_header X-Test "foo"bar always;\n}\n',
      },
      {
        name: "adjacent_quotes_violation",
        content: 'server {\n    add_header X-Test "foo""bar" always;\n}\n',
      },
      {
        name: "unclosed_quote_eof",
        content: 'server {\n    add_header X-Test "unclosed;\n}\n',
      },
      {
        name: "unbalanced_open_brace",
        content: "server {\n    listen 80;\n",
      },
      {
        name: "unbalanced_close_brace",
        content: "server {\n    listen 80;\n}\n}\n",
      },

      // [P0-1-B] Default-deny high-risk write/mkdir/secret-read directives & non-Nginx shadow text
      {
        name: "proxy_cache_path_mkdir",
        content: "proxy_cache_path /etc/cron.d keys_zone=pwn:1m;\n",
      },
      {
        name: "fastcgi_cache_path_mkdir",
        content: "fastcgi_cache_path /etc/cron.d keys_zone=pwn:1m;\n",
      },
      {
        name: "proxy_store_write",
        content: "server {\n    location / {\n        proxy_store /etc/cron.d;\n    }\n}\n",
      },
      {
        name: "proxy_ssl_password_file_read",
        content: "server {\n    location / {\n        proxy_ssl_password_file /etc/shadow;\n    }\n}\n",
      },
      {
        name: "google_perftools_profiles",
        content: "google_perftools_profiles /etc/cron.d/pwn;\n",
      },
      {
        name: "etc_shadow_raw_text",
        content: "root:$6$xyz:19000:0:99999:7:::\n",
      },
      {
        name: "geo_include_smuggle",
        content: "geo $flag {\n    default 0;\n    include /etc/shadow;\n}\n",
      },
      {
        name: "geo_invalid_cidr",
        content: "geo $flag {\n    default 0;\n    999.999.999.999/32 1;\n}\n",
      },
      {
        name: "map_include_smuggle",
        content: "map $uri $out {\n    include /etc/shadow;\n}\n",
      },
      {
        name: "map_quoted_include_smuggle",
        content: 'map $uri $out {\n    "include" "/etc/shadow";\n}\n',
      },
      {
        name: "map_volatile_modifier",
        content: "map $uri $out {\n    volatile;\n    default 1;\n}\n",
      },
      {
        name: "nested_server_in_location",
        content: "server {\n    location / {\n        server {\n            listen 80;\n        }\n    }\n}\n",
      },

      // [P0-1-C] Quoted directive names
      {
        name: "quoted_user_root",
        content: '"user" "root";\n',
      },
      {
        name: "quoted_access_log_pwn",
        content: 'server {\n    "access_log" "/etc/cron.d/pwn";\n}\n',
      },

      // [Certbot webroot scope] /var/www/certbot is ONLY allowed directly inside `location ^~ /.well-known/acme-challenge/`
      {
        name: "root_certbot_server_toplevel",
        content: "server {\n    root /var/www/certbot;\n}\n",
      },
      {
        name: "root_certbot_location_slash",
        content: "server {\n    location / {\n        root /var/www/certbot;\n    }\n}\n",
      },
      {
        name: "root_certbot_location_no_modifier",
        content: "server {\n    location /.well-known/acme-challenge/ {\n        root /var/www/certbot;\n    }\n}\n",
      },
      {
        name: "root_certbot_location_exact_modifier",
        content: "server {\n    location = /.well-known/acme-challenge/ {\n        root /var/www/certbot;\n    }\n}\n",
      },
      {
        name: "root_certbot_nested_if",
        content:
          "server {\n    location ^~ /.well-known/acme-challenge/ {\n        if ($request_method = GET) {\n            root /var/www/certbot;\n        }\n    }\n}\n",
      },
    ];

    for (const payload of maliciousPayloads) {
      const badFile = path.join(allowedReleaseDir, `${payload.name}.conf`);
      fs.writeFileSync(badFile, payload.content, "utf8");
      const res = await runBashScript(
        bashBin,
        wrapperScript,
        ["--install", toBashPath(bashBin, badFile)],
        wrapperEnv
      );
      assert.notEqual(
        res.code,
        0,
        `Expected malicious payload '${payload.name}' to be REJECTED, but exited 0!\nSTDOUT:\n${res.stdout}\nSTDERR:\n${res.stderr}`
      );
      assert.ok(
        res.stderr.includes("[cfc-sync-nginx][REJECTED]"),
        `Expected PYVALIDATE [REJECTED] diagnostic for '${payload.name}', got:\n${res.stderr}`
      );
      assert.equal(
        fs.readFileSync(targetConf, "utf8"),
        originalContent,
        `Target config was mutated on rejected payload '${payload.name}'!`
      );
    }

    // 3. [P0-1-D] Leaf symlink, intermediate directory symlink, and '..' traversal MUST be REJECTED
    const leafSymlink = path.join(allowedReleaseDir, "leaf-symlink.conf");
    execFileSync(
      bashBin,
      ["-c", 'ln -sfn "$1" "$2"', "_", posixValidSrc, toBashPath(bashBin, leafSymlink)],
      { env: wrapperEnv }
    );
    if (fs.lstatSync(leafSymlink).isSymbolicLink()) {
      const symLeafRes = await runBashScript(
        bashBin,
        wrapperScript,
        ["--install", toBashPath(bashBin, leafSymlink)],
        wrapperEnv
      );
      assert.notEqual(symLeafRes.code, 0, "Expected leaf symlink source config to be REJECTED");
      assert.ok(symLeafRes.stderr.includes("Refusing symlink source config"));
    }

    const realSubDir = path.join(outsideDir, "real-sub");
    fs.mkdirSync(realSubDir, { recursive: true });
    fs.writeFileSync(path.join(realSubDir, "creatorfeecalc.conf"), prodConfContent, "utf8");
    const intermediateSymlinkDir = path.join(allowedReleaseDir, "sym-subdir");
    execFileSync(
      bashBin,
      [
        "-c",
        'ln -sfn "$1" "$2"',
        "_",
        toBashPath(bashBin, realSubDir),
        toBashPath(bashBin, intermediateSymlinkDir),
      ],
      { env: wrapperEnv }
    );
    if (fs.lstatSync(intermediateSymlinkDir).isSymbolicLink()) {
      const viaSymDirPath = `${toBashPath(bashBin, intermediateSymlinkDir)}/creatorfeecalc.conf`;
      const symDirRes = await runBashScript(
        bashBin,
        wrapperScript,
        ["--install", viaSymDirPath],
        wrapperEnv
      );
      assert.notEqual(
        symDirRes.code,
        0,
        `Expected intermediate symlink directory source to be REJECTED!\nSTDERR:\n${symDirRes.stderr}`
      );
      assert.ok(symDirRes.stderr.includes("Refusing symlink source config"));
    }

    const dotDotRes = await runBashScript(
      bashBin,
      wrapperScript,
      ["--install", `${toBashPath(bashBin, allowedReleaseDir)}/../release-test123/creatorfeecalc.conf`],
      wrapperEnv
    );
    assert.notEqual(dotDotRes.code, 0, "Expected '..' path segment to be REJECTED");

    // 4. Valid production deploy/nginx/creatorfeecalc.conf MUST succeed, keep sites-enabled/ clean (0 .bak files),
    //    and store the backup exclusively inside BACKUP_DIR.
    assert.ok(prodConfContent.includes("listen 443 ssl http2;"));
    assert.equal(
      (prodConfContent.match(/location \^~ \/\.well-known\/acme-challenge\/ \{\s*root \/var\/www\/certbot;/g) || [])
        .length,
      3
    );
    const okRes = await runBashScript(bashBin, wrapperScript, ["--install", posixValidSrc], wrapperEnv);
    assert.equal(
      okRes.code,
      0,
      `Expected valid creatorfeecalc.conf install to succeed.\nSTDOUT:\n${okRes.stdout}\nSTDERR:\n${okRes.stderr}`
    );

    const enabledEntries = fs.readdirSync(sitesEnabled);
    assert.deepEqual(
      enabledEntries,
      ["creatorfeecalc.conf"],
      `sites-enabled/ must contain ONLY creatorfeecalc.conf (0 .bak files), found: ${enabledEntries.join(", ")}`
    );
    assert.equal(fs.readFileSync(targetConf, "utf8"), prodConfContent);

    const backupEntries = fs
      .readdirSync(backupDir)
      .filter((name) => name.startsWith("creatorfeecalc.conf.bak."));
    assert.equal(backupEntries.length, 1, `Expected 1 backup in ${backupDir}, found: ${backupEntries.join(", ")}`);
    assert.equal(fs.readFileSync(path.join(backupDir, backupEntries[0]), "utf8"), originalContent);

    // 5. [P0-2 Rollback #2] Upgrade of existing 0644 config encountering `nginx -t` failure MUST restore
    //    content AND preserve 0644 permissions (NEVER clobbering targetConf to 0600!).
    const upgradedValidContent = prodConfContent.replace("gzip_comp_level 5;", "gzip_comp_level 6;");
    const upgradedSrc = path.join(allowedReleaseDir, "upgraded-valid.conf");
    fs.writeFileSync(upgradedSrc, upgradedValidContent, "utf8");
    fs.chmodSync(targetConf, 0o644);
    if (fs.existsSync(modeAuditLog)) fs.unlinkSync(modeAuditLog);
    fs.writeFileSync(nginxFailFlag, "fail\n", "utf8");

    const failUpgradeRes = await runBashScript(
      bashBin,
      wrapperScript,
      ["--install", toBashPath(bashBin, upgradedSrc)],
      wrapperEnv
    );
    fs.unlinkSync(nginxFailFlag);

    assert.notEqual(failUpgradeRes.code, 0, "Expected --install to fail when nginx -t fails");
    assert.equal(
      fs.readFileSync(targetConf, "utf8"),
      prodConfContent,
      "Expected previous targetConf content to be restored after nginx -t failure"
    );

    const bashModeAfterRollback = execFileSync(
      bashBin,
      ["-c", 'stat -c "%a" "$1"', "_", toBashPath(bashBin, targetConf)],
      { encoding: "utf8" }
    ).trim();
    assert.equal(
      bashModeAfterRollback,
      "644",
      `Expected rolled-back targetConf mode to be 644, got ${bashModeAfterRollback}`
    );
    if (process.platform !== "win32") {
      assert.equal(
        fs.statSync(targetConf).mode & 0o777,
        0o644,
        `Expected POSIX inode mode 0644 after rollback, got 0${(fs.statSync(targetConf).mode & 0o777).toString(8)}`
      );
    }
    const posixTargetConf = toBashPath(bashBin, targetConf);
    const targetChmodLines = fs
      .readFileSync(modeAuditLog, "utf8")
      .split(/\r?\n/)
      .filter((line) => line.includes(posixTargetConf));
    assert.ok(targetChmodLines.length >= 2, "Expected chmod audit entries for install and rollback");
    assert.ok(
      targetChmodLines[targetChmodLines.length - 1].startsWith("0644 "),
      `Expected final rollback chmod on targetConf to be 0644, got: ${targetChmodLines[targetChmodLines.length - 1]}`
    );

    // 6. [P0-2 Rollback #1] First-time install (both sites-available/ and sites-enabled/ empty) encountering
    //    `nginx -t` failure MUST leave ZERO leftover files and ZERO dangling symlinks in both directories!
    fs.rmSync(targetConf, { force: true });
    fs.mkdirSync(sitesAvailable, { recursive: true });
    assert.deepEqual(fs.readdirSync(sitesAvailable), []);
    assert.deepEqual(fs.readdirSync(sitesEnabled), []);

    fs.writeFileSync(nginxFailFlag, "fail\n", "utf8");
    const firstInstallFailRes = await runBashScript(
      bashBin,
      wrapperScript,
      ["--install", posixValidSrc],
      wrapperEnv
    );
    fs.unlinkSync(nginxFailFlag);

    assert.notEqual(firstInstallFailRes.code, 0, "Expected first-time --install to fail when nginx -t fails");
    assert.deepEqual(
      fs.readdirSync(sitesAvailable),
      [],
      `sites-available/ must have 0 leftover files after first-install rollback, found: ${fs.readdirSync(sitesAvailable).join(", ")}`
    );
    assert.deepEqual(
      fs.readdirSync(sitesEnabled),
      [],
      `sites-enabled/ must have 0 dangling symlinks/files after first-install rollback, found: ${fs.readdirSync(sitesEnabled).join(", ")}`
    );
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});
