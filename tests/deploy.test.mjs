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
});

test("cfc-sync-nginx --install blocks malicious Nginx directives and never pollutes sites-enabled/ with .bak files", async () => {
  const root = process.cwd();
  const bashBin = resolveBashBin();
  const provisionSrc = fs.readFileSync(path.join(root, "deploy/provision-deploy-user.sh"), "utf8");

  // Extract the exact embedded cfc-sync-nginx body from deploy/provision-deploy-user.sh
  const bodyMatch = provisionSrc.match(/cat <<'WRAPPER_EOF'\n([\s\S]*?)\nWRAPPER_EOF/);
  assert.ok(bodyMatch, "Could not extract embedded cfc-sync-nginx script from provision-deploy-user.sh");

  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "cfc-sync-security-"));
  const etcNginx = path.join(tmpRoot, "etc-nginx");
  const sitesEnabled = path.join(etcNginx, "sites-enabled");
  const backupDir = path.join(tmpRoot, "backups");
  const allowedReleaseDir = path.join(tmpRoot, "release-test123");
  const mockBin = path.join(tmpRoot, "mock-bin");
  const wrapperScript = path.join(tmpRoot, "cfc-sync-nginx");

  fs.mkdirSync(sitesEnabled, { recursive: true });
  fs.mkdirSync(backupDir, { recursive: true });
  fs.mkdirSync(allowedReleaseDir, { recursive: true });
  fs.mkdirSync(mockBin, { recursive: true });

  const fullWrapper = [
    "#!/usr/bin/env bash",
    "set -euo pipefail",
    'DEFAULT_SITE_ROOT="/var/www/creatorfeecalc"',
    `DEFAULT_BACKUP_DIR="${toPosix(backupDir)}"`,
    bodyMatch[1],
    "",
  ].join("\n");
  fs.writeFileSync(wrapperScript, fullWrapper, "utf8");
  fs.chmodSync(wrapperScript, 0o755);

  // Verify extracted wrapper passes bash -n
  execFileSync(bashBin, ["-n", wrapperScript], { stdio: "pipe" });

  // Mock nginx & systemctl in mockBin
  for (const binName of ["nginx", "systemctl"]) {
    const p = path.join(mockBin, binName);
    fs.writeFileSync(p, "#!/usr/bin/env bash\nexit 0\n", "utf8");
    fs.chmodSync(p, 0o755);
  }

  const targetConf = path.join(sitesEnabled, "creatorfeecalc.conf");
  const originalContent = "# original-sentinel-config\nserver { root /var/www/creatorfeecalc; }\n";
  fs.writeFileSync(targetConf, originalContent, "utf8");

  const wrapperEnv = {
    ...process.env,
    CFC_SITE_ROOT: "/var/www/creatorfeecalc",
    CFC_NGINX_ETC_DIR: toPosix(etcNginx),
    CFC_NGINX_BACKUP_DIR: toPosix(backupDir),
    CFC_ALLOWED_TMP_PREFIX: toPosix(path.join(tmpRoot, "release-")),
    CFC_TEST_PATH: toPosix(mockBin),
  };

  try {
    // 1. Every malicious privilege-escalation config MUST be rejected without modifying targetConf
    const maliciousPayloads = [
      { name: "access_log_cron", content: "server {\n    access_log /etc/cron.d/pwn pwn;\n}\n" },
      { name: "error_log_ssh", content: "server {\n    error_log /root/.ssh/authorized_keys warn;\n}\n" },
      { name: "include_shadow", content: "include /etc/shadow;\n" },
      { name: "load_module", content: "load_module /tmp/evil.so;\n" },
      { name: "user_root", content: "user root;\n" },
      { name: "root_etc", content: "server {\n    root /etc;\n}\n" },
      { name: "proxy_pass_evil", content: "server {\n    location / { proxy_pass http://evil.com; }\n}\n" },
      { name: "ssl_cert_escape", content: "server {\n    ssl_certificate /etc/letsencrypt/live/../../etc/shadow;\n}\n" },
    ];

    for (const payload of maliciousPayloads) {
      const badFile = path.join(allowedReleaseDir, `${payload.name}.conf`);
      fs.writeFileSync(badFile, payload.content, "utf8");
      const res = await runBashScript(bashBin, wrapperScript, ["--install", toPosix(badFile)], wrapperEnv);
      assert.notEqual(
        res.code,
        0,
        `Expected malicious payload '${payload.name}' to be REJECTED, but exited 0!\nSTDOUT:\n${res.stdout}\nSTDERR:\n${res.stderr}`
      );
      assert.equal(
        fs.readFileSync(targetConf, "utf8"),
        originalContent,
        `Target config was mutated on rejected payload '${payload.name}'!`
      );
    }

    // 2. Valid production deploy/nginx/creatorfeecalc.conf MUST succeed, keep sites-enabled/ clean (0 .bak files),
    //    and store the backup exclusively inside CFC_NGINX_BACKUP_DIR.
    const validSrc = path.join(allowedReleaseDir, "creatorfeecalc.conf");
    const prodConfContent = fs.readFileSync(path.join(root, "deploy/nginx/creatorfeecalc.conf"), "utf8");
    fs.writeFileSync(validSrc, prodConfContent, "utf8");

    const okRes = await runBashScript(bashBin, wrapperScript, ["--install", toPosix(validSrc)], wrapperEnv);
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
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});
