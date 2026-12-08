# CreatorFeeCalc 腾讯服务器 4 阶段标准化原子上线指南

本目录提供面向腾讯云服务器（`/var/www/creatorfeecalc`）的**标准化原子发布 + 零停机旧站迁移 + 7 道冒烟拨测（含版本哨兵）1 秒自动回滚 + IndexNow / NeedsRadar 自动接线**运维套件，无需运行任何 Node.js 后端进程即可稳定托管全站 238 页静态站点、301 SEO 重定向、匿名事件日志与 `$9 Pro Report` 留资落盘。

## 1. 原子目录架构与配置持久化策略

```text
/var/www/creatorfeecalc/
├── current -> /var/www/creatorfeecalc/releases/<git-sha>   # Nginx root 唯一指向软链（ln -sfn 原子切换）
├── releases/
│   ├── <git-sha-latest>/                                   # 不可变构建产物（自动保留最近 5 个版本）
│   │   ├── .well-known/atomic-release.txt                  # 版本哨兵文件（Stage 3 强校验当前 Nginx 真实生效版本）
│   │   ├── tracking.json -> ../../shared/tracking.json     # 持久化软链：线上既有键值 100% 保留 + 自动补齐新默认键
│   │   ├── ads.txt       -> ../../shared/ads.txt           # 持久化软链：线上 ads.txt 永不被冲掉
│   │   └── rates.json                                      # 默认随发版同步最新费率与 verifiedAt（可选叠加 shared/rates.override.json）
│   └── legacy-pre-atomic-<ts>/                             # 首次从旧平铺目录无损拷贝归档的回滚锚点
└── shared/                                                 # 持久化线上配置（永不被发版冲掉）
    ├── tracking.json                                       # 真实联盟链接、GA4/Clarity、双模广告与 CMP 开关
    ├── ads.txt                                             # Google AdSense ads.txt
    └── rates.override.json                                 # （可选）仅当运维显式创建时才叠加覆写发版自带的 rates.json
```

> [!IMPORTANT]
> **`tracking.json` 与 `rates.json` 持久化差异说明**：
> - `shared/tracking.json`：线上既有键值（如已填 `affiliateUrls`、广告 ID、`useExternalCmp`）100% 优先保留，新版本新增字段自动向前兼容补齐；
> - `rates.json`：**默认直接使用每次新版本构建产物的最新 `rates.json`**，杜绝旧 `shared/rates.json` 锁死未来 Git 费率更新与 `verifiedAt`；若需要临时线上热覆写个别费率，显式创建 `/var/www/creatorfeecalc/shared/rates.override.json` 即可在发版时自动深合并叠加。

### 核心 Nginx 路由与能力清单

| 路径 / 规则 | 行为 | 说明 |
| --- | --- | --- |
| `root` | `/var/www/creatorfeecalc/current;` | 唯一指向原子软链，切版与回滚毫秒级生效 |
| `http://creatorfeecalc.com/*` 与 `http://www.creatorfeecalc.com/*` | `301` → `https://www.creatorfeecalc.com$request_uri` | 单跳 HTTPS + 规范 `www` 域名重定向 |
| `https://creatorfeecalc.com/*` | `301` → `https://www.creatorfeecalc.com$request_uri` | 消除裸域与 `www` 重复收录 |
| `/{zh,es,ja,de,fr,pt}/` 及任意非根尾斜杠 | `301` → 去尾斜杠规范路径（如 `/zh`） | 匹配无尾斜杠 `canonical`，杜绝 `out/zh/` 目录报 `403 Forbidden` |
| `/compare` 与 `/{zh,es,ja,de,fr,pt}/compare` | `301` → `/#comparisons` 或 `/{locale}#comparisons` | 避免空目录 404 |
| `/api/event` | 记录 `/var/log/nginx/creatorfeecalc-events.log` 并返回 `204` | 第一方无 Cookie 匿名事件统计（Cloudflare `CF-Connecting-IP` 真实访客 IP 限流与日志） |
| `POST /api/waitlist` | 记录 `/var/log/nginx/creatorfeecalc-waitlist.log` 并返回 `204` | 零 Node 后端接住早鸟留资邮箱（按真实访客 IP 限流 `5r/m` + 4KB 上限 + JSON 转义落盘） |
| `/tracking.json`、`/rates.json`、`/ads.txt`、`/.well-known/atomic-release.txt` | `Cache-Control: no-store` | 支持 0 构建热更新及实时版本哨兵校验 |
| `/_next/static/*` | `max-age=31536000, immutable` | 静态哈希资源强缓存 |
| `/` 与所有 HTML 路由 | `Cache-Control: public, max-age=0, must-revalidate` | Cloudflare 橙云代理下强制即时回源校验，杜绝旧 HTML 指向已淘汰 JS chunk |

> [!NOTE]
> - 请按服务器上实际的 SSL 证书路径检查 `deploy/nginx/creatorfeecalc.conf` 中的 `ssl_certificate` 与 `ssl_certificate_key`。
> - **CentOS / OpenCloudOS / RHEL 兼容说明**：默认配置目录通常为 `/etc/nginx/conf.d/creatorfeecalc.conf`（进程用户为 `nginx:nginx`），若 Nginx 版本低于 `1.25.1`，将 `http2 on;` 改回 `listen 443 ssl http2;`。

---

## 2. 腾讯服务器一键建号与零停机首次开站

### A. 首次在腾讯服务器执行一次一键建号脚本（严禁使用 `root` 私钥）

在腾讯服务器上以 `root`（或管理员 `sudo`）执行一次幂等脚本：

```bash
sudo bash deploy/provision-deploy-user.sh
```

脚本会自动且幂等地完成以下初始化（**100% 保留 `/var/www/creatorfeecalc` 线上已有旧平铺文件不丢失**）：
1. 创建受限专用部署账号 `deploy`（禁用密码登录，保留 `/bin/bash` 供 SSH 非交互部署执行）；
2. 将 `/var/www/creatorfeecalc` 及子目录属主设为 `deploy:www-data`（目录 `755`、文件 `644`），并初始化 `/var/log/nginx/creatorfeecalc-{access,error,events,waitlist}.log`（属主 `www-data:adm` `640`）；
3. 安装 `root:root` `0755` 受控辅助脚本 `/usr/local/sbin/cfc-sync-nginx`（仅允许 `--reload` 与 `--install <source_conf>`，强校验来源路径且拒绝软链注入，`nginx -t` 失败自动还原备份）；
4. 写入经 `visudo -cf` 强校验的 `/etc/sudoers.d/creatorfeecalc-deploy`（`0440`），仅放行 `deploy ALL=(root) NOPASSWD: /usr/local/sbin/cfc-sync-nginx`；
5. 自动生成 `~deploy/.ssh/github_actions_creatorfeecalc`（ed25519）密钥对并写入 `authorized_keys`，在终端打印可直接复制填入 GitHub Secrets 的 3 项值（`DEPLOY_HOST`、`DEPLOY_USER=deploy`、`DEPLOY_SSH_KEY`）。

### B. 从旧平铺目录 `/var/www/creatorfeecalc` 零停机升级到原子结构

完成上方一次性建号后，旧站点（Nginx `root /var/www/creatorfeecalc;` 且顶层平铺 `index.html`）直接由 `deploy` 执行发版即可，**完全消除“先移文件还是先切 Nginx”的 404 死锁**：

1. **Stage 1（只拷贝，不动顶层文件）**：`atomic-release.sh` 使用 `cp -a` 无损抢救 `tracking.json`（及 `ads.txt`）至 `shared/`，并用 `cp -a` 备份旧平铺站点至 `releases/legacy-pre-atomic-<ts>/` 并初始化 `current` 软链。此时顶层 `index.html` 原封不动，旧 Nginx 流量 0 中断；
2. **Stage 2（写入哨兵 + 受控 wrapper 平滑升级 Nginx）**：解压新版本并写入 `.well-known/atomic-release.txt` → 切换 `current` → 若探测到宿主 Nginx 配置仍为 `root /var/www/creatorfeecalc;`，优先通过 `sudo -n /usr/local/sbin/cfc-sync-nginx --install <conf>` 备份旧配置、写入新版 `creatorfeecalc.conf` 并执行 `nginx -t && systemctl reload nginx`（任一步失败立即还原旧配置并回滚）；
3. **Stage 3（7 道冒烟含版本哨兵校验）**：强校验 `GET /.well-known/atomic-release.txt` 返回 `200` 且内容严格等于本次 `RELEASE_ID`，杜绝“旧 Nginx 仍指在顶层目录造成的假 200”。若宿主未自动切 Nginx，脚本会安全回滚 `current` 且**保留顶层平铺文件完好无损（旧站仍返回 200，绝不 404 断服）**；
4. **后置清理**：**仅当全部 7 道冒烟通过后**，才自动清理 `/var/www/creatorfeecalc` 顶层遗留的旧平铺文件。

若服务器需要手动调整自定义 SSL 证书路径后再切 Nginx，按以下零停机顺序执行即可：

```bash
# 1. （如尚未执行过）一次性以 root 初始化 deploy 账号、受控 wrapper 与日志权限
sudo bash deploy/provision-deploy-user.sh

# 2. 确认新版 Nginx 配置中的 SSL 证书路径（若与默认 Let's Encrypt 路径不同，先本地编辑好）
#    然后以 deploy 账号执行一次 atomic-release.sh（自动备份旧平铺站、建立 current 软链、通过受控 wrapper 平滑切换 Nginx 并完成冒烟与后置清理）：
sudo -u deploy NGINX_CONF_SOURCE=deploy/nginx/creatorfeecalc.conf \
  bash deploy/atomic-release.sh /tmp/release.tar.gz "$(git rev-parse --short HEAD)"
```

### C. 在 GitHub 仓库配置 Secrets 激活全自动上线（含可选 Cloudflare 清缓存）

打开 **GitHub Repo → Settings → Secrets and variables → Actions → New repository secret**，粘贴 `provision-deploy-user.sh` 输出的 3 个必填项（严禁填 `root` 私钥），并按需配置 Cloudflare 可选项：

| Secret 名称 | 必填 | 示例 / 说明 |
| --- | --- | --- |
| `DEPLOY_HOST` | 是 | 腾讯云服务器公网 IP 或域名（如 `43.x.x.x`） |
| `DEPLOY_USER` | 是 | 固定填受限专用账号 `deploy`（**严禁使用 `root`**） |
| `DEPLOY_SSH_KEY` | 是 | `provision-deploy-user.sh` 生成的 `github_actions_creatorfeecalc` 私钥全文 |
| `DEPLOY_PORT` | 否 | SSH 端口，默认 `22` |
| `CF_ZONE_ID` | 否 | Cloudflare Zone ID；与 `CF_CACHE_PURGE_TOKEN` 同时配置时，发版冒烟后自动清理 Cloudflare 边缘缓存 |
| `CF_CACHE_PURGE_TOKEN` | 否 | 仅具备 `Zone -> Cache Purge` 最小权限的 Cloudflare API Token |

配置完成后，每次合并至 `main` 或手动触发 `Deploy to Production` 工作流将自动执行：
1. **Verify Gate**：`tsc --noEmit` → `npm test` → `bash -n` → `npm run build` → `verify-static-export.mjs` → `submit-indexnow.mjs --dry-run`
2. **原子发版**：以受限 `deploy` 账号上传 `out/`、`deploy/` 与 `deploy/nginx/creatorfeecalc.conf` → 远端执行 `bootstrap-site.sh` + `atomic-release.sh`
3. **7 道真机冒烟 + 1 秒回滚**：校验 `/.well-known/atomic-release.txt`（严格匹配 `RELEASE_ID`）、`/`（`lang="en"`）、`/zh`（`lang="zh-Hans"`）、`/zh/`（`301` 非 `403`）、`/tracking.json`（合法 JSON）、`/sitemap.xml` & `/robots.txt`（`200`）、`/ads.txt`（`200`）；任一项失败立即回滚（含 Nginx 备份还原）并保持旧站 `200` 在线
4. **增长、缓存与监控接线**：后置清理旧平铺文件 → 保留最近 5 份版本 → 同机存在 NeedsRadar 时自动幂等 `sites --action upsert` → 若已配置 `CF_ZONE_ID` & `CF_CACHE_PURGE_TOKEN` 自动触发 Cloudflare 边缘清缓存（未配置则优雅跳过） → 批量推送 238 个 URL 至 IndexNow

> 未配齐前 3 个必填 Secrets 前，工作流会完整跑完 Verify Gate 并优雅跳过 SSH 步骤，不会无故标红。

---

## 3. 手动发版与本机冒烟参数

```bash
# 本地构建并打包
npm ci && npx tsc --noEmit && npm test && npm run build && node scripts/verify-static-export.mjs
tar -czf release.tar.gz out deploy

# 在服务器上执行原子发版（默认通过 https://127.0.0.1:443 + Host: www.creatorfeecalc.com 拨测）
sudo bash deploy/atomic-release.sh /tmp/release.tar.gz "$(git rev-parse --short HEAD)"

# 若 Nginx 位于 Cloudflare 反代后且本机仅监听 HTTP 80/8080，可按需覆写冒烟协议与端口：
sudo SMOKE_SCHEME=http SMOKE_PORT=80 bash deploy/atomic-release.sh /tmp/release.tar.gz "$(git rev-parse --short HEAD)"

# 手动触发 IndexNow（支持 --dry-run 演练）
node scripts/submit-indexnow.mjs --dry-run
node scripts/submit-indexnow.mjs
```

---

## 4. 一键热更新线上 `shared/tracking.json`、`shared/ads.txt` 与可选 `shared/rates.override.json`

### A. 一键更新联盟链接 / 广告位 / Google TCF CMP 开关（`shared/tracking.json`）

```bash
# 1. 备份当前线上配置
sudo cp /var/www/creatorfeecalc/shared/tracking.json /var/www/creatorfeecalc/shared/tracking.json.bak.$(date +%F-%H%M)

# 2. 示例：热开启 Google AdSense（同时开启 useExternalCmp 避免欧盟双隐私弹窗冲突）
sudo python3 - <<'PY'
import json
path = "/var/www/creatorfeecalc/shared/tracking.json"
with open(path, "r", encoding="utf-8") as f:
    cfg = json.load(f)
cfg["useExternalCmp"] = True
cfg["ads"]["enabled"] = True
cfg["ads"]["adsenseClientId"] = "ca-pub-XXXXXXXXXXXXXXXX"
cfg["ads"]["slots"]["belowWorkbench"] = "1111111111"
cfg["ads"]["slots"]["belowComparison"] = "2222222222"
with open(path, "w", encoding="utf-8") as f:
    json.dump(cfg, f, indent=2, ensure_ascii=False)
    f.write("\n")
PY

# 3. 校验 JSON 语法并立即抽检线上响应
python3 -m json.tool /var/www/creatorfeecalc/shared/tracking.json >/dev/null
curl -s https://www.creatorfeecalc.com/tracking.json | head -n 30
```

### B. 一键开启直客赞助位（无需改代码）

```bash
sudo python3 - <<'PY'
import json
path = "/var/www/creatorfeecalc/shared/tracking.json"
with open(path, "r", encoding="utf-8") as f:
    cfg = json.load(f)
cfg["ads"]["directSponsor"] = {
    "enabled": True,
    "badge": "Sponsored Partner",
    "name": "ExampleMoR",
    "headline": "Flat 3.5% MoR pricing with global VAT handled automatically.",
    "ctaText": "Try ExampleMoR",
    "url": "https://example.com/?ref=creatorfeecalc"
}
with open(path, "w", encoding="utf-8") as f:
    json.dump(cfg, f, indent=2, ensure_ascii=False)
    f.write("\n")
PY
```

### C. 一键更新线上 `shared/ads.txt`

```bash
echo "google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0" | sudo tee /var/www/creatorfeecalc/shared/ads.txt >/dev/null
curl -s https://www.creatorfeecalc.com/ads.txt
```

### D. 可选：线上临时覆写个别平台费率（`shared/rates.override.json`）

正常费率更新建议直接改 Git 仓库 `public/rates.json` 走标准发版（发版自动生效、不被旧缓存锁死）。如遇紧急费率调整需临时覆写，可创建 `shared/rates.override.json`，发版时会自动叠加到新版本 `rates.json` 上；删除该文件并在下次发版即可恢复 Git 默认值：

```bash
sudo tee /var/www/creatorfeecalc/shared/rates.override.json >/dev/null <<'EOF'
{
  "platformRates": {
    "paddle": {
      "basePct": 0.045
    }
  }
}
EOF
```

### E. 查看早鸟留资名单

```bash
sudo tail -n 50 /var/log/nginx/creatorfeecalc-waitlist.log
```
