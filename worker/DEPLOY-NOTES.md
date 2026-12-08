# 后端部署须知

## 1. 真源在哪

线上 `wys-subs` 的部署可能**比仓库新**（历史上多次 `wrangler pages deploy` 直传，没有 git commit）。
`deployment_trigger` 是 `ad_hoc`、`commit_hash` 为空时，说明那次部署的源码没进仓库。

改后端前按这个顺序：

1. 看当前生产部署 ID 与时间：
   `GET /accounts/{acc}/pages/projects/wys-subs/deployments`
2. 用仓库源码部署到**预览分支**（`--branch=xxx`，不是 `main`），拿到 `https://<hash>.wys-subs.pages.dev`
3. 跑对撞：
   `python3 tools/parity.py https://wys-subs.pages.dev https://<hash>.wys-subs.pages.dev`
4. 只有差异都是「本次有意改动」时，才 `--branch=main` 推生产

## 2. 环境变量

`wrangler.toml` 的 `[vars]` 在**每次部署时**覆盖对应环境（production / preview 各自一份）。
`ADMIN_TOKEN` 是面板里设置的 secret，不在 toml 里，部署后仍在（已实测）。
想改 env，改 toml 再部署，不要只在面板改——会被下次部署盖回去。

## 3. 媒体反链

`/media/<key>` 走白名单 `MEDIA_REFERER_ALLOW`（精确域名，逗号分隔）+ 空 Referer 放行。
响应必须是 `Cache-Control: private`，否则边缘缓存命中会跳过 Referer 校验，白名单失效。
改了反链规则要 purge 一次缓存：

```bash
POST /zones/{zone}/purge_cache  {"files":["https://media.wayanshe.xyz/media/<key>"]}
```

## 4. 点位互动表

`subs` 有 `views / likes / favs` 计数列；`spot_marks` 存点赞收藏去重（`"on"` 为当前状态）；
`spot_comments` 存评论（`name/av` 写入时快照）。DDL 见 `schema.sql` 末尾。

前端接口约定（失败会静默退化到 localStorage，所以必须用 curl 自验）：

```
POST /spots/:id/view              -> {ok,views}
POST /spots/:id/like  {on}        -> {ok,likes,on}     需登录
POST /spots/:id/fav   {on}        -> {ok,favs,on}      需登录
GET  /spots/:id/comments          -> {items:[{id,name,av,text,likes,t}]}  t 毫秒，倒序 100
POST /spots/:id/comments {text}   -> {item:{...mine:1}} 1–200 字，需登录
```

## 5. 实名认证（评论前置）

上游 `https://xiaowunb.top/z3.php?name=&id=&phone=` 返回纯文本，含 `🟢` 视为通过、`🔴` 视为不通过。

**重要：这个上游对同一组输入会随机返回结果**（实测同一组输入连打 10 次：6 次 🟢、4 次 🔴），
它只校验格式，不做真实三要素比对，并且会把传入的 name/id/phone 原样回显。
因此：

- 真正拦「乱填」的是**本地严格校验**：身份证 18 位 + GB11643 校验位 + 出生日期合法 + 手机号 `1[3-9]\d{9}`；
- 上游判定最多重试 `RN_TRIES = 4` 次，任意一次 🟢 即通过（单次通过率约 60%，4 次后约 97%）；
- 一个账号只核一次，`realname` 表落库**只有掩码和哈希**（`测**` / `110101********1237` / `138****8000` + sha256(id|salt)），不存明文，也不打日志；
- 评论接口 `POST /spots/:id/comments` 在未实名时返回 `403 {ok:false,code:'NEED_REALNAME'}`，前端据此弹实名窗并在通过后自动重发。

换 `REALNAME_SALT` 会让已存的 `id_hash` 全部失效（掩码不受影响）。

接口：

```
GET  /realname/status   -> {ok,verified,name,at}          需登录
POST /realname/verify   -> {ok,verified,name}             需登录，body {name,id,phone}
```
