# wayanshe

瓦研社（wayanshe.xyz）· 无畏契约手游攻略站

## 目录

| 路径 | 说明 |
|---|---|
| `index.html` | 前端单文件 SPA（**与线上逐字节一致**，429KB，5 段内联脚本） |
| `404.html` | 与 `index.html` 同内容 |
| `skins/w1.json` … `w21.json` | 各武器皮肤排名，按需加载；`w15` 为 `[]` |
| `worker/` | 后端 Pages Functions（唯一需要日常维护的代码） |
| `tools/adapt.py` | 新版 HTML 适配体检：四补丁 + 常量 + 语法 |
| `tools/parity.py` | 两次部署的行为对撞器 |

## 部署前端

```bash
CLOUDFLARE_API_TOKEN=... npx wrangler pages deploy <dist> \
  --project-name=lhc8055 --branch=main --commit-dirty=true
```

`<dist>` 必须包含：

```
index.html  404.html  ai.html  sdk.js
pet-icon.webp  spritesheet.webp
privacy.html  terms.html  robots.txt
skins/w1.json … w21.json
```

**不要放 `admin.html`**：`/admin` 由 worker 直接返回 HTML，静态文件会把它覆盖成旧版。

## 部署后端

```bash
cd worker
CLOUDFLARE_API_TOKEN=... npx wrangler pages deploy . \
  --project-name=wys-subs --branch=main --commit-dirty=true
```

## 必看

- 新版 HTML 进来，先跑 `python3 tools/adapt.py 新版.html`，退出码非 0 不许部署。
- 改后端前先读 `worker/DEPLOY-NOTES.md`：**线上可能比仓库新**。
- `.html` 请求会被 Pages 规范化为 308 去掉后缀（`/404.html` → `/404`），验活用 clean URL。
