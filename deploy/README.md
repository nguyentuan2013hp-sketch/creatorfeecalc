# CreatorFeeCalc 腾讯服务器（Nginx 静态托管）部署指南

本目录提供面向腾讯云服务器（静态目录 `/var/www/creatorfeecalc`）的生产级 Nginx 配置，**无需运行任何 Node.js 后端进程**即可完成全站 238 页静态托管、SEO 301 重定向、匿名埋点日志以及 `$9 Pro Report` 早鸟留资落盘。

## 1. 核心路由与能力清单

| 路径 / 规则 | 行为 | 说明 |
| --- | --- | --- |
| `http://creatorfeecalc.com/*` 与 `http://www.creatorfeecalc.com/*` | `301` → `https://www.creatorfeecalc.com$request_uri` | 单跳 HTTPS + 规范 `www` 域名重定向 |
| `https://creatorfeecalc.com/*` | `301` → `https://www.creatorfeecalc.com$request_uri` | 消除裸域与 `www` 重复收录 |
| `/{zh,es,ja,de,fr,pt}/` 及任意非根尾斜杠 | `301` → 去尾斜杠规范路径（如 `/zh`） | 匹配无尾斜杠 `canonical`，杜绝 `out/zh/` 目录报 `403 Forbidden` |
| `/compare` 与 `/{zh,es,ja,de,fr,pt}/compare` | `301` → `/#comparisons` 或 `/{locale}#comparisons` | 避免空目录 404 |
| `/api/event` | 记录 `/var/log/nginx/creatorfeecalc-events.log` 并返回 `204` | 第一方无 Cookie 匿名事件统计（含 IP 限流） |
| `POST /api/waitlist` | 记录 `/var/log/nginx/creatorfeecalc-waitlist.log` 并返回 `204` | 零 Node 后端接住早鸟留资邮箱（IP 限流 `5r/m` + 4KB 体积上限 + JSON 转义落盘） |
| `/tracking.json`、`/rates.json` | `Cache-Control: no-store` | 支持 0 构建热更新联盟链接、结账链接与费率快照 |
| `/_next/static/*` | `max-age=31536000, immutable` | 静态哈希资源强缓存 |

> [!NOTE]
> - 请按服务器上实际的 SSL 证书路径检查 `ssl_certificate` 与 `ssl_certificate_key` 两行（如使用腾讯云 SSL 证书目录而非 Let's Encrypt，直接替换为实际 `.crt/.pem` 与 `.key` 路径即可）。
> - **CentOS / OpenCloudOS / RHEL 兼容说明**：腾讯云默认 CentOS/OpenCloudOS 镜像通常使用 `/etc/nginx/conf.d/creatorfeecalc.conf`（无 `sites-available` / `sites-enabled` 目录）且 Nginx 进程用户为 `nginx:nginx`（非 Ubuntu/Debian 的 `www-data:adm`），复制配置与 `chown` 日志时按系统路径调整即可；若 Nginx 版本低于 `1.25.1`，将 `http2 on;` 改回 `listen 443 ssl http2;`。

## 2. 上线与日常发布命令清单

### A. 首次配置或更新 Nginx 配置

```bash
# 1. 备份线上旧配置
sudo cp /etc/nginx/sites-available/creatorfeecalc.conf /etc/nginx/sites-available/creatorfeecalc.conf.bak.$(date +%F) 2>/dev/null || true

# 2. 部署新配置（确认 SSL 证书路径与线上一致）
sudo cp deploy/nginx/creatorfeecalc.conf /etc/nginx/sites-available/creatorfeecalc.conf
sudo ln -sf /etc/nginx/sites-available/creatorfeecalc.conf /etc/nginx/sites-enabled/creatorfeecalc.conf

# 3. 预创建日志文件并确保 Nginx 进程可写
sudo touch /var/log/nginx/creatorfeecalc-events.log /var/log/nginx/creatorfeecalc-waitlist.log
sudo chown www-data:adm /var/log/nginx/creatorfeecalc-events.log /var/log/nginx/creatorfeecalc-waitlist.log 2>/dev/null || true

# 4. 校验语法并平滑重载（零停机）
sudo nginx -t && sudo systemctl reload nginx
```

### B. 构建并同步静态产物到 `/var/www/creatorfeecalc`

```bash
# 1. 本地或构建机执行全量检查与构建
npm ci
./node_modules/.bin/tsc --noEmit
npm test
npm run build
node scripts/verify-static-export.mjs

# 2. 增量同步静态产物到腾讯服务器（自动清理废弃旧文件）
rsync -avz --delete out/ <user>@<tencent-server-ip>:/var/www/creatorfeecalc/
```

### C. 上线后冒烟验收（Curl）

```bash
# 1. 验证裸域与 HTTP 单跳 301
curl -sI http://creatorfeecalc.com/ | grep -iE 'HTTP/|location:'
curl -sI https://creatorfeecalc.com/ | grep -iE 'HTTP/|location:'

# 2. 验证 /compare 与多语言尾斜杠 301（杜绝 /zh/ 报 403）
curl -sI https://www.creatorfeecalc.com/compare | grep -iE 'HTTP/|location:'
curl -sI https://www.creatorfeecalc.com/zh/ | grep -iE 'HTTP/|location:'

# 3. 验证多语言首屏 <html lang>
curl -s https://www.creatorfeecalc.com/zh | grep -o '<html[^>]*>'
curl -s https://www.creatorfeecalc.com/ja | grep -o '<html[^>]*>'

# 4. 验证 /api/waitlist 真实落盘与 204 返回
curl -i -X POST https://www.creatorfeecalc.com/api/waitlist \
  -H 'Content-Type: application/json' \
  -d '{"email":"smoke-test@example.com","locale":"en","page":"/","timestamp":"2026-12-07T00:00:00Z"}'
sudo tail -n 5 /var/log/nginx/creatorfeecalc-waitlist.log
```

## 3. 查看早鸟留资名单

```bash
sudo tail -n 50 /var/log/nginx/creatorfeecalc-waitlist.log
```
