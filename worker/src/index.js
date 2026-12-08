import { MAP_CN, AGENT_CN, MAP_IDS, AGENT_IDS } from './data.js';
import { SEED } from './seed.js';

const LIMITS = {
  img: 9,
  vid: 1,
  imgMB: 10,
  vidMB: 50,
  title: [4, 30],
  desc: [10, 500],
  uploadsPerHour: 20,
  pendingPerUser: 1,
  subsPerDay: 5
};

const JSON_HEADERS = { 'Content-Type': 'application/json; charset=utf-8' };
const AUTH_CACHE = new Map(); // tokenHash -> { user, exp }

// 等级：经验门槛逐级递增，越往后越难升（与前端 XP_T / XP_NAME 保持一致）
const XP_T = [0, 40, 100, 200, 350, 550, 800, 1100, 1500];
const XP_NAME = ['新兵', '列兵', '突击手', '先锋', '战术家', '精英', '指挥官', '传奇', '源能至尊'];
let XP_TABLE_READY = false;

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return withCors(req, env, new Response(null, { status: 204 }));
    const url = new URL(req.url);
    const path = url.pathname.replace(/^\/api/, '') || '/';
    try {
      const res = await route(req, env, url, path);
      return withCors(req, env, res);
    } catch (e) {
      console.error('worker error', e && e.stack || e);
      return withCors(req, env, json({ ok: false, msg: '服务器错误' }, 500));
    }
  }
};

async function route(req, env, url, path) {
  const m = req.method;

  if (path === '/health' && m === 'GET') return json({ ok: true, ts: Date.now() });

  // ---------- 媒体代理（防盗链） ----------
  if (path.startsWith('/media/') && (m === 'GET' || m === 'HEAD')) {
    return serveMedia(req, env, path.slice('/media/'.length));
  }

  // ---------- 公开数据 ----------
  if (path === '/public/spots' && m === 'GET') {
    const { results } = await env.DB.prepare(
      `SELECT id, map, agent, side, title, descr, files, uname, created_at, views, likes, favs, av FROM subs WHERE status='ok' ORDER BY created_at DESC`
    ).all();
    const items = (results || []).map(r => {
      const files = safeParse(r.files, []).map(f => fixFile(env, f));
      const cover = (files.find(f => f && f.type === 'image') || {}).url || '';
      return {
        id: r.id, map: r.map, agent: r.agent, side: r.side || '', title: r.title,
        desc: r.descr || '', media: files, cover, by: r.uname || '玩家', at: r.created_at,
        avatar: r.av || '',
        views: r.views | 0, likes: r.likes | 0, favs: r.favs | 0
      };
    });
    return json({ ok: true, items });
  }

  if (path === '/public/bloggers' && m === 'GET') {
    const { results } = await env.DB.prepare(
      `SELECT id, name, dy, home, bio, tags, files, created_at FROM apps WHERE status='ok' ORDER BY created_at DESC`
    ).all();
    const items = (results || []).map(r => {
      const files = safeParse(r.files, []).map(f => fixFile(env, f));
      const av = files[0], bg = files[1];
      return {
        id: r.id, name: r.name, dy: r.dy, home: r.home, bio: r.bio || '',
        tags: safeParse(r.tags, []), avatar: av ? av.url : '', bg: bg ? bg.url : '', at: r.created_at
      };
    });
    return json({ ok: true, items });
  }

  // ---------- 点位互动（浏览/点赞/收藏/评论） ----------
  // 前端失败会静默退化到 localStorage，所以这里必须稳：除登录态外一律 2xx。
  if (path.startsWith('/spots/')) {
    const sm = /^\/spots\/([^/]+)\/(view|like|fav|comments)$/.exec(path);
    if (sm) {
      let spotId = sm[1];
      try { spotId = decodeURIComponent(spotId); } catch (e) {}
      const act = sm[2];
      if (act === 'view' && m === 'POST') return spotView(env, spotId);
      if (act === 'comments' && m === 'GET') return spotComments(env, spotId);
      if (act === 'comments' && m === 'POST') return spotAddComment(req, env, spotId);
      if ((act === 'like' || act === 'fav') && m === 'POST') return spotMark(req, env, spotId, act);
    }
  }

  // ---------- 实名认证（评论前置条件） ----------
  if (path === '/realname/status' && m === 'GET') {
    const auth = await authUser(req, env);
    if (!auth.ok) return json({ ok: false, msg: '请先登录' }, 401);
    const rn = await env.DB.prepare(`SELECT name_masked, verified_at FROM realname WHERE uid=?`).bind(auth.user.id).first();
    return json({ ok: true, verified: !!rn, name: rn ? (rn.name_masked || '') : '', at: rn ? rn.verified_at : 0 });
  }
  if (path === '/realname/verify' && m === 'POST') {
    return realnameVerify(req, env);
  }

  // ---------- 静态内容（数据库驱动，前端启动时拉取一次） ----------
  if (path === '/public/content' && m === 'GET') {
    // 支持 ?keys=agents,maps,weapons 按需拉；不传就拉全部
    const want = (url.searchParams.get('keys') || '').split(',').map(s => s.trim()).filter(Boolean);
    const { results } = await env.DB.prepare(`SELECT key, data, updated_at FROM static_content`).all();
    const out = { ok: true, ts: Date.now(), items: {} };
    for (const r of (results || [])) {
      if (want.length && !want.includes(r.key)) continue;
      try { out.items[r.key] = JSON.parse(r.data); } catch (e) { /* ignore broken */ }
    }
    // 注意：这里不返回 bloggers。博主列表由 /public/bloggers 单独提供，
    // 前端的合并逻辑是「官方博主 + 审核通过的入驻博主」，混进 content 会被整体覆盖。
    return json(out);
  }

  // ---------- 管理端 ----------
  if (path.startsWith('/admin/')) {
    if (!safeEqual(req.headers.get('X-Admin-Token'), env.ADMIN_TOKEN)) return json({ ok: false, msg: '无权限' }, 401);
    if (path === '/admin/ping' && m === 'GET') return json({ ok: true });
    if (path === '/admin/pending' && m === 'GET') {
      const type = url.searchParams.get('type') === 'apps' ? 'apps' : 'subs';
      const status = url.searchParams.get('status') || 'pending';
      if (type === 'apps') {
        const { results } = await env.DB.prepare(
          `SELECT * FROM apps WHERE status=? ORDER BY created_at DESC LIMIT 200`
        ).bind(status).all();
        return json({ ok: true, items: (results || []).map(r => appOut(r, env)) });
      }
      const { results } = await env.DB.prepare(
        `SELECT * FROM subs WHERE status=? ORDER BY created_at DESC LIMIT 200`
      ).bind(status).all();
      return json({ ok: true, items: (results || []).map(r => subOut(r, env)) });
    }
    if (path === '/admin/review' && m === 'POST') {
      const b = await readJson(req);
      const type = b.type === 'apps' ? 'apps' : 'subs';
      const ok = !!b.ok;
      const reason = String(b.reason || '').trim();
      if (!b.id) return json({ ok: false, msg: '缺少 id' }, 400);
      if (!ok && (reason.length < 2 || reason.length > 200)) return json({ ok: false, msg: '驳回原因需 2–200 字' }, 400);
      const table = type === 'apps' ? 'apps' : 'subs';
      const { results } = await env.DB.prepare(`SELECT * FROM ${table} WHERE id=?`).bind(b.id).all();
      const row = results && results[0];
      if (!row) return json({ ok: false, msg: '记录不存在' }, 404);
      if (row.status !== 'pending') return json({ ok: false, msg: '该记录已处理' }, 409);

      const now = Date.now();
      await env.DB.prepare(
        `UPDATE ${table} SET status=?, reason=?, reviewed_at=? WHERE id=? AND status='pending'`
      ).bind(ok ? 'ok' : 'no', ok ? '' : reason, now, b.id).run();

      let text, to;
      if (type === 'subs') {
        const mapCn = MAP_CN[row.map] || row.map;
        const agCn = AGENT_CN[row.agent] || row.agent;
        text = ok
          ? `你投稿的「${row.title}」已通过审核，已展示在 ${mapCn} · ${agCn} 的点位里。`
          : `你投稿的「${row.title}」未通过审核：${reason}`;
        to = ok ? 'map:' + row.map : 'mysubs';
      } else {
        text = ok
          ? '恭喜，你的博主入驻申请已通过，已展示在点位库「博主专区」。'
          : `你的博主入驻申请未通过：${reason}`;
        to = ok ? 'bloggers' : 'apply';
      }
      await env.DB.prepare(
        `INSERT INTO msgs (id, uid, ok, text, to_link, read, created_at) VALUES (?,?,?,?,?,0,?)`
      ).bind(crypto.randomUUID(), row.uid, ok ? 1 : 0, text, to, now).run();

      return json({ ok: true });
    }
    if (path === '/admin/entry' && m === 'DELETE') {
      const type = url.searchParams.get('type') === 'apps' ? 'apps' : 'subs';
      const id = url.searchParams.get('id');
      if (!id) return json({ ok: false, msg: '缺少 id' }, 400);
      const table = type === 'apps' ? 'apps' : 'subs';
      const { results } = await env.DB.prepare(`SELECT * FROM ${table} WHERE id=?`).bind(id).all();
      const row = results && results[0];
      if (!row) return json({ ok: false, msg: '记录不存在' }, 404);
      const files = safeParse(row.files, []);
      for (const f of files) {
        if (f && f.key) { try { await env.MEDIA.delete(f.key); } catch (e) {} }
      }
      await env.DB.prepare(`DELETE FROM ${table} WHERE id=?`).bind(id).run();
      return json({ ok: true });
    }

    // 静态内容管理：查看/覆盖（方便后台直接推送新数据，不用再动 HTML）
    if (path === '/admin/content' && m === 'GET') {
      const key = url.searchParams.get('key');
      if (key) {
        const { results } = await env.DB.prepare(`SELECT key, data, updated_at FROM static_content WHERE key=?`).bind(key).all();
        const r = results && results[0];
        if (!r) return json({ ok: false, msg: '不存在' }, 404);
        try { return json({ ok: true, key: r.key, data: JSON.parse(r.data), updated_at: r.updated_at }); }
        catch (e) { return json({ ok: true, key: r.key, raw: r.data, updated_at: r.updated_at }); }
      }
      const { results } = await env.DB.prepare(`SELECT key, length(data) AS size, updated_at FROM static_content ORDER BY key`).all();
      return json({ ok: true, items: results || [] });
    }
    if (path === '/admin/content' && m === 'POST') {
      const b = await readJson(req);
      if (!b.key || typeof b.key !== 'string') return json({ ok: false, msg: '缺少 key' }, 400);
      let dataStr;
      if (typeof b.data === 'string') {
        // 允许直接传字符串，也允许传对象
        dataStr = b.data;
        try { JSON.parse(dataStr); } catch (e) { return json({ ok: false, msg: 'data 不是合法 JSON' }, 400); }
      } else {
        dataStr = JSON.stringify(b.data);
      }
      const now = Date.now();
      await env.DB.prepare(
        `INSERT INTO static_content (key, data, updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at`
      ).bind(b.key, dataStr, now).run();
      return json({ ok: true, key: b.key, updated_at: now });
    }
    if (path === '/admin/content' && m === 'DELETE') {
      const key = url.searchParams.get('key');
      if (!key) return json({ ok: false, msg: '缺少 key' }, 400);
      await env.DB.prepare(`DELETE FROM static_content WHERE key=?`).bind(key).run();
      return json({ ok: true });
    }
    if (path === '/admin/content/seed' && m === 'POST') {
      // 用 POST body 的 keys 数组决定要重写哪些；没传就全写
      const b = await readJson(req);
      const keys = Array.isArray(b.keys) && b.keys.length ? b.keys : Object.keys(SEED);
      const now = Date.now();
      let count = 0;
      for (const k of keys) {
        if (!(k in SEED)) continue;
        await env.DB.prepare(
          `INSERT INTO static_content (key, data, updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at`
        ).bind(k, JSON.stringify(SEED[k]), now).run();
        count++;
      }
      return json({ ok: true, count, keys });
    }
    return json({ ok: false, msg: 'not found' }, 404);
  }

  // ---------- 需要登录 ----------
  const auth = await authUser(req, env);
  if (!auth.ok) return json({ ok: false, msg: auth.code === 503 ? '登录服务繁忙，请稍后重试' : '请先登录' }, auth.code);
  const user = auth.user;

  if (path === '/upload' && m === 'POST') return upload(req, env, user);
  if (path === '/subs' && m === 'POST') return createSub(req, env, user);
  if (path === '/subs/mine' && m === 'GET') {
    const { results } = await env.DB.prepare(
      `SELECT * FROM subs WHERE uid=? ORDER BY created_at DESC LIMIT 100`
    ).bind(user.id).all();
    return json({ ok: true, items: (results || []).map(r => subOut(r, env)) });
  }
  if (path === '/subs/withdraw' && m === 'POST') {
    const b = await readJson(req);
    if (!b.id) return json({ ok: false, msg: '缺少 id' }, 400);
    const r = await env.DB.prepare(
      `UPDATE subs SET status='withdrawn' WHERE id=? AND uid=? AND status='pending'`
    ).bind(b.id, user.id).run();
    return json({ ok: !!(r.meta && r.meta.changes) });
  }
  if (path === '/apps' && m === 'POST') return createApp(req, env, user);
  if (path === '/apps/mine' && m === 'GET') {
    const { results } = await env.DB.prepare(
      `SELECT * FROM apps WHERE uid=? ORDER BY created_at DESC LIMIT 20`
    ).bind(user.id).all();
    return json({ ok: true, items: (results || []).map(r => appOut(r, env)) });
  }
  if (path === '/apps/withdraw' && m === 'POST') {
    const b = await readJson(req);
    if (!b.id) return json({ ok: false, msg: '缺少 id' }, 400);
    const r = await env.DB.prepare(
      `UPDATE apps SET status='withdrawn' WHERE id=? AND uid=? AND status='pending'`
    ).bind(b.id, user.id).run();
    return json({ ok: !!(r.meta && r.meta.changes) });
  }
  if (path === '/msgs' && m === 'GET') {
    const { results } = await env.DB.prepare(
      `SELECT * FROM msgs WHERE uid=? ORDER BY created_at DESC LIMIT 100`
    ).bind(user.id).all();
    const items = (results || []).map(r => ({
      id: r.id, ok: !!r.ok, text: r.text, to: r.to_link, read: !!r.read, t: r.created_at
    }));
    return json({ ok: true, items, unread: items.filter(x => !x.read).length });
  }
  if (path === '/msgs/read' && m === 'POST') {
    const b = await readJson(req).catch(() => ({}));
    if (b.id) await env.DB.prepare(`UPDATE msgs SET read=1 WHERE id=? AND uid=?`).bind(b.id, user.id).run();
    else await env.DB.prepare(`UPDATE msgs SET read=1 WHERE uid=?`).bind(user.id).run();
    return json({ ok: true });
  }

  // ---------- 等级 / 经验（按账号持久化） ----------
  if (path === '/xp/me' && m === 'GET') return xpProfile(env, user, false, null);
  if (path === '/xp/sync' && m === 'POST') return xpProfile(env, user, true, await readJson(req));

  return json({ ok: false, msg: 'not found' }, 404);
}

/* ---------------- 登录校验 ---------------- */
async function authUser(req, env) {
  const h = req.headers.get('Authorization') || '';
  const m = h.match(/^Bearer\s+(.+)$/i);
  if (!m) return { ok: false, code: 401 };
  const token = m[1].trim();
  if (!token) return { ok: false, code: 401 };

  const ck = await sha256(token);
  const hit = AUTH_CACHE.get(ck);
  if (hit && hit.exp > Date.now()) return { ok: true, user: hit.user };

  const base = env.AUTH_BASE || 'https://api.wayanshe.xyz';
  for (const method of ['POST', 'GET']) {
    let r;
    try {
      r = await fetch(base + '/auth/me', {
        method,
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: method === 'POST' ? '{}' : undefined,
        signal: AbortSignal.timeout(8000)
      });
    } catch (e) { continue; }
    if (r.status === 404 || r.status === 405) continue;
    if (r.status === 401 || r.status === 403) return { ok: false, code: 401 };
    if (!r.ok) return { ok: false, code: 503 };
    let b;
    try { b = await r.json(); } catch (e) { continue; }
    const cand = b.user || (b.data && (b.data.user || b.data)) || (b.result && (b.result.user || b.result)) || b;
    const id = cand && (cand.id || cand.user_id || cand.uid || cand.openid || cand.openId);
    if (id) {
      const user = {
        id: String(id),
        name: cand.nickname || cand.name || cand.nick || '玩家',
        avatar: pickAvatar(cand)
      };
      AUTH_CACHE.set(ck, { user, exp: Date.now() + 60000 });
      return { ok: true, user };
    }
  }

  const p = decodeJwt(token);
  if (p && (p.sub || p.uid || p.id)) {
    const user = { id: String(p.sub || p.uid || p.id), name: p.nickname || p.name || '玩家', avatar: pickAvatar(p) };
    AUTH_CACHE.set(ck, { user, exp: Date.now() + 60000 });
    return { ok: true, user };
  }
  return { ok: false, code: 401 };
}

function decodeJwt(t) {
  const parts = t.split('.');
  if (parts.length !== 3) return null;
  try {
    const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const s = decodeURIComponent(escape(atob(b64)));
    return JSON.parse(s);
  } catch (e) { return null; }
}

/* 上游登录服务的头像字段名不统一，这里做一次兜底归一：
 * 只接受 http(s) 开头的绝对地址，避免把奇怪的值塞进 <img src>。 */
function pickAvatar(o) {
  if (!o) return '';
  const v = o.avatar || o.avatarUrl || o.avatar_url || o.headimgurl || o.headimg
    || o.headImgUrl || o.picture || o.pic || o.portrait || '';
  const s = String(v || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s.slice(0, 500);
  if (/^\/\//.test(s)) return ('https:' + s).slice(0, 500);
  return '';
}

/* ---------------- 上传 ---------------- */
async function upload(req, env, user) {
  const ctype = (req.headers.get('Content-Type') || '').split(';')[0].trim().toLowerCase();
  const kind = ctype.startsWith('video/') ? 'video' : ctype.startsWith('image/') ? 'image' : '';
  if (!kind) return json({ ok: false, msg: '只支持图片或视频' }, 415);

  const max = (kind === 'video' ? LIMITS.vidMB : LIMITS.imgMB) * 1048576;
  const cl = parseInt(req.headers.get('Content-Length') || '0', 10);
  if (!cl) return json({ ok: false, msg: '缺少文件长度' }, 411);
  if (cl > max) return json({ ok: false, msg: `文件超过 ${kind === 'video' ? LIMITS.vidMB : LIMITS.imgMB}MB` }, 413);
  if (!req.body) return json({ ok: false, msg: '空文件' }, 400);

  let name = 'file';
  try { name = decodeURIComponent(req.headers.get('X-File-Name') || 'file'); } catch (e) {}
  const ext0 = (name.match(/\.([a-z0-9]{2,5})$/i) || [])[1] || '';
  const ext = ext0.toLowerCase() || (kind === 'video' ? 'mp4' : 'jpg');

  // 每小时上传次数限制
  const since = Date.now() - 3600e3;
  const cnt = await env.DB.prepare(`SELECT COUNT(*) AS c FROM uploads WHERE uid=? AND created_at>=?`).bind(user.id, since).first();
  if (cnt && cnt.c >= LIMITS.uploadsPerHour) return json({ ok: false, msg: '上传过于频繁，请稍后再试' }, 429);

  const d = new Date();
  const ym = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
  const key = `u/${user.id}/${ym}/${crypto.randomUUID()}.${ext}`;

  const reader = req.body.getReader();
  const first = await reader.read();
  if (first.done) return json({ ok: false, msg: '空文件' }, 400);
  const head = first.value.slice(0, 16);
  const sniffed = sniffMime(head);
  if (!sniffed || !sniffed.startsWith(kind + '/')) {
    try { await reader.cancel(); } catch (e) {}
    return json({ ok: false, msg: '文件格式不支持' }, 415);
  }

  let sent = first.value.length;
  const stream = new ReadableStream({
    start(c) { c.enqueue(first.value); },
    async pull(c) {
      try {
        const r = await reader.read();
        if (r.done) { c.close(); return; }
        sent += r.value.length;
        if (sent > max) { c.error(new Error('TOO_LARGE')); try { await reader.cancel(); } catch (e) {} return; }
        c.enqueue(r.value);
      } catch (e) { c.error(e); }
    },
    cancel(reason) { reader.cancel(reason).catch(() => {}); }
  });

  // R2.put 需要已知长度的流：用 FixedLengthStream 包一层
  const fl = new FixedLengthStream(cl);
  let pipeErr = null;
  const piped = stream.pipeTo(fl.writable).catch(e => { pipeErr = e; });
  try {
    await env.MEDIA.put(key, fl.readable, {
      httpMetadata: { contentType: sniffed, cacheControl: 'public, max-age=31536000, immutable' }
    });
    await piped;
  } catch (e) {
    try { await reader.cancel(); } catch (x) {}
    if (String((e && e.message) || e).includes('TOO_LARGE') || String((pipeErr && pipeErr.message) || '').includes('TOO_LARGE')) {
      return json({ ok: false, msg: '文件过大' }, 413);
    }
    throw e;
  }
  if (pipeErr) throw pipeErr;

  const id = crypto.randomUUID();
  await env.DB.prepare(
    `INSERT INTO uploads (id, uid, key, type, size, mime, created_at) VALUES (?,?,?,?,?,?,?)`
  ).bind(id, user.id, key, kind, sent, sniffed, Date.now()).run();

  return json({
    ok: true,
    key,
    url: mediaUrl(env, key),
    type: kind,
    size: sent,
    mime: sniffed,
    name
  });
}

function sniffMime(b) {
  if (!b || b.length < 4) return '';
  const u = new Uint8Array(b);
  if (u[0] === 0xff && u[1] === 0xd8 && u[2] === 0xff) return 'image/jpeg';
  if (u[0] === 0x89 && u[1] === 0x50 && u[2] === 0x4e && u[3] === 0x47) return 'image/png';
  if (u[0] === 0x47 && u[1] === 0x49 && u[2] === 0x46) return 'image/gif';
  if (u[0] === 0x52 && u[1] === 0x49 && u[2] === 0x46 && u[3] === 0x46 && u[8] === 0x57 && u[9] === 0x45 && u[10] === 0x42 && u[11] === 0x50) return 'image/webp';
  if (u[4] === 0x66 && u[5] === 0x74 && u[6] === 0x79 && u[7] === 0x70) return 'video/mp4';
  if (u[0] === 0x1a && u[1] === 0x45 && u[2] === 0xdf && u[3] === 0xa3) return 'video/webm';
  return '';
}

/* ---------------- 投稿 ---------------- */
async function createSub(req, env, user) {
  const b = await readJson(req);
  const map = String(b.map || '').trim();
  const agent = String(b.agent || '').trim();
  const side = String(b.side || '').trim();
  const title = String(b.title || '').trim();
  const desc = String(b.desc || '').trim();
  const files = Array.isArray(b.files) ? b.files : [];

  if (!MAP_IDS.has(map)) return json({ ok: false, msg: '请选择地图' }, 400);
  if (!AGENT_IDS.has(agent)) return json({ ok: false, msg: '请选择特工' }, 400);
  if (title.length < LIMITS.title[0] || title.length > LIMITS.title[1]) return json({ ok: false, msg: '标题需 4–30 字' }, 400);
  if (desc.length < LIMITS.desc[0] || desc.length > LIMITS.desc[1]) return json({ ok: false, msg: '说明需 10–500 字' }, 400);
  if (side && !['进攻', '防守', '通用'].includes(side)) return json({ ok: false, msg: '点位类型不正确' }, 400);

  const imgs = files.filter(f => f && f.type === 'image');
  const vids = files.filter(f => f && f.type === 'video');
  if (!files.length) return json({ ok: false, msg: '请上传图片或视频' }, 400);
  if (imgs.length > LIMITS.img) return json({ ok: false, msg: `图片最多 ${LIMITS.img} 张` }, 400);
  if (vids.length > LIMITS.vid) return json({ ok: false, msg: `视频最多 ${LIMITS.vid} 个` }, 400);

  const clean = [];
  for (const f of files) {
    const key = String((f && f.key) || '');
    if (!key.startsWith(`u/${user.id}/`)) return json({ ok: false, msg: '文件归属不正确' }, 400);
    const row = await env.DB.prepare(`SELECT * FROM uploads WHERE key=? AND uid=?`).bind(key, user.id).first();
    if (!row) return json({ ok: false, msg: '文件不存在，请重新上传' }, 400);
    clean.push({
      key, type: row.type, size: row.size, mime: row.mime,
      url: mediaUrl(env, key),
      name: String((f && f.name) || '')
    });
  }

  const pend = await env.DB.prepare(`SELECT COUNT(*) AS c FROM subs WHERE uid=? AND status='pending'`).bind(user.id).first();
  if (pend && pend.c >= LIMITS.pendingPerUser) return json({ ok: false, msg: '你有投稿正在审核中，请等待审核完成' }, 429);

  const dayStart = new Date(); dayStart.setUTCHours(0, 0, 0, 0);
  const today = await env.DB.prepare(`SELECT COUNT(*) AS c FROM subs WHERE uid=? AND created_at>=?`).bind(user.id, dayStart.getTime()).first();
  if (today && today.c >= LIMITS.subsPerDay) return json({ ok: false, msg: '今日投稿次数已达上限' }, 429);

  const id = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const now = Date.now();
  await env.DB.prepare(
    `INSERT INTO subs (id, uid, uname, map, agent, side, title, descr, files, status, reason, created_at, av)
     VALUES (?,?,?,?,?,?,?,?,?,'pending','',?,?)`
  ).bind(id, user.id, user.name, map, agent, side, title, desc, JSON.stringify(clean), now, user.avatar || '').run();

  return json({ ok: true, item: { id, uid: user.id, uname: user.name, map, agent, side, title, desc, files: clean, status: 'pending', reason: '', created_at: now } });
}

/* ---------------- 入驻 ---------------- */
async function createApp(req, env, user) {
  const b = await readJson(req);
  const name = String(b.name || '').trim();
  const dy = String(b.dy || '').trim();
  const home = String(b.home || '').trim();
  const bio = String(b.bio || '').trim();
  const contact = String(b.contact || '').trim();
  const tags = Array.isArray(b.tags) ? b.tags.slice(0, 5).map(x => String(x).slice(0, 20)) : [];
  const files = Array.isArray(b.files) ? b.files.slice(0, 2) : [];

  if (name.length < 2 || name.length > 20) return json({ ok: false, msg: '博主名称需 2–20 字' }, 400);
  if (dy.length < 3 || dy.length > 30) return json({ ok: false, msg: '抖音号不正确' }, 400);
  if (!/douyin\.com|iesdouyin\.com/i.test(home)) return json({ ok: false, msg: '请填写抖音主页链接' }, 400);
  if (contact.length < 5) return json({ ok: false, msg: '请填写联系方式' }, 400);

  const clean = [];
  for (const f of files) {
    if (!f || !f.key) { clean.push(null); continue; }
    const key = String(f.key);
    if (!key.startsWith(`u/${user.id}/`)) return json({ ok: false, msg: '文件归属不正确' }, 400);
    const row = await env.DB.prepare(`SELECT * FROM uploads WHERE key=? AND uid=?`).bind(key, user.id).first();
    if (!row) return json({ ok: false, msg: '文件不存在，请重新上传' }, 400);
    clean.push({ key, type: row.type, size: row.size, mime: row.mime, url: mediaUrl(env, key) });
  }

  const exist = await env.DB.prepare(
    `SELECT COUNT(*) AS c FROM apps WHERE uid=? AND status IN ('pending','ok')`
  ).bind(user.id).first();
  if (exist && exist.c > 0) return json({ ok: false, msg: '你已有申请正在审核或已入驻' }, 409);

  const id = 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const now = Date.now();
  await env.DB.prepare(
    `INSERT INTO apps (id, uid, uname, name, dy, home, bio, contact, tags, files, status, reason, created_at)
     VALUES (?,?,?,?,?,?,?,?,?,?,'pending','',?)`
  ).bind(id, user.id, user.name, name, dy, home, bio, contact, JSON.stringify(tags), JSON.stringify(clean), now).run();

  return json({ ok: true, item: { id, uid: user.id, name, dy, home, bio, contact, tags, files: clean, status: 'pending', created_at: now } });
}

/* ---------------- 输出整形 ---------------- */
function subOut(r, env) {
  return {
    id: r.id, uid: r.uid, uname: r.uname || '玩家', map: r.map, agent: r.agent,
    side: r.side || '', title: r.title, desc: r.descr || '',
    avatar: r.av || '',
    files: safeParse(r.files, []).map(f => fixFile(env, f)),
    status: r.status, reason: r.reason || '', t: r.created_at, rt: r.reviewed_at || 0
  };
}
function appOut(r, env) {
  return {
    id: r.id, uid: r.uid, uname: r.uname || '', name: r.name, dy: r.dy, home: r.home,
    bio: r.bio || '', contact: r.contact || '', tags: safeParse(r.tags, []),
    files: safeParse(r.files, []).map(f => fixFile(env, f)), status: r.status, reason: r.reason || '',
    t: r.created_at, rt: r.reviewed_at || 0
  };
}

/* ---------------- 等级 / 经验 ---------------- */
async function ensureXpTable(env) {
  if (XP_TABLE_READY) return;
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS profiles (
       uid TEXT PRIMARY KEY,
       favs TEXT DEFAULT '[]',
       dones TEXT DEFAULT '[]',
       days TEXT DEFAULT '[]',
       xp INTEGER NOT NULL DEFAULT 0,
       level INTEGER NOT NULL DEFAULT 1,
       created_at INTEGER NOT NULL,
       updated_at INTEGER NOT NULL
     )`
  ).run();
  XP_TABLE_READY = true;
}

// 以北京时间切日，避免 UTC 0 点（中国 8 点）才刷新“每日访问”
function dayKeyCN() {
  const d = new Date(Date.now() + 8 * 3600e3);
  return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
}

function levelInfo(xp) {
  let level = 1;
  XP_T.forEach((t, i) => { if (xp >= t) level = i + 1; });
  level = Math.min(XP_T.length, Math.max(1, level));
  const max = level >= XP_T.length;
  const lo = XP_T[level - 1];
  const hi = max ? lo : XP_T[level];
  return {
    level, max, lo, hi,
    name: XP_NAME[level - 1],
    pct: max ? 1 : Math.min(1, (xp - lo) / Math.max(1, hi - lo)),
    tier: level >= 9 ? 'g' : level >= 7 ? 'p' : level >= 4 ? 'b' : 'r'
  };
}

async function xpProfile(env, user, sync, body) {
  await ensureXpTable(env);
  const now = Date.now();
  const row = await env.DB.prepare(`SELECT * FROM profiles WHERE uid=?`).bind(user.id).first();

  let favs = row ? safeParse(row.favs, []) : [];
  let dones = row ? safeParse(row.dones, []) : [];
  let days = row ? safeParse(row.days, []) : [];
  if (!Array.isArray(favs)) favs = [];
  if (!Array.isArray(dones)) dones = [];
  if (!Array.isArray(days)) days = [];

  // /xp/sync 时用前端最新数据覆盖（收藏、已学），并顺带记一次当日访问
  if (sync && body) {
    if (Array.isArray(body.favs)) favs = body.favs.slice(0, 500).map(String);
    if (Array.isArray(body.dones)) dones = body.dones.slice(0, 500).map(String);
  }
  const t = dayKeyCN();
  if (!days.includes(t)) { days.push(t); if (days.length > 400) days = days.slice(-400); }

  // 投稿数 / 通过数由服务端统计，前端无法伪造
  const subsRow = await env.DB.prepare(`SELECT COUNT(*) AS c FROM subs WHERE uid=? AND status!='withdrawn'`).bind(user.id).first();
  const okRow = await env.DB.prepare(`SELECT COUNT(*) AS c FROM subs WHERE uid=? AND status='ok'`).bind(user.id).first();
  const subs = (subsRow && subsRow.c) || 0;
  const okCount = (okRow && okRow.c) || 0;

  const rows = [
    ['dy', '每日访问', 5, days.length],
    ['f', '收藏内容', 10, favs.length],
    ['d', '标记已学', 15, dones.length],
    ['n', '投稿点位', 20, subs],
    ['ok', '投稿通过', 80, okCount]
  ];
  const raw = rows.reduce((a, r) => a + r[2] * r[3], 0);
  // 等级只升不降：取历史最高经验
  const xp = Math.max(raw, row ? (+row.xp || 0) : 0);
  const info = levelInfo(xp);

  const payload = {
    ok: true,
    xp,
    level: info.level,
    name: info.name,
    max: info.max,
    lo: info.lo,
    hi: info.hi,
    pct: info.pct,
    tier: info.tier,
    rows,
    days: days.length,
    favs: favs.length,
    dones: dones.length,
    subs,
    okCount
  };

  const favsStr = JSON.stringify(favs), donesStr = JSON.stringify(dones), daysStr = JSON.stringify(days);
  if (row) {
    await env.DB.prepare(
      `UPDATE profiles SET favs=?, dones=?, days=?, xp=?, level=?, updated_at=? WHERE uid=?`
    ).bind(favsStr, donesStr, daysStr, xp, info.level, now, user.id).run();
  } else {
    await env.DB.prepare(
      `INSERT INTO profiles (uid, favs, dones, days, xp, level, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?)`
    ).bind(user.id, favsStr, donesStr, daysStr, xp, info.level, now, now).run();
  }
  return json(payload);
}

/* ---------------- 工具 ---------------- */
function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: JSON_HEADERS });
}
async function readJson(req) {
  try { return await req.json(); } catch (e) { return {}; }
}
function safeParse(s, d) {
  try { const v = JSON.parse(s); return v == null ? d : v; } catch (e) { return d; }
}
async function sha256(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function safeEqual(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
function withCors(req, env, res) {
  const origin = req.headers.get('Origin') || '';
  const allow = String(env.ALLOW_ORIGIN || 'https://wayanshe.xyz').split(',').map(s => s.trim());
  const ok = allow.includes(origin) || /^http:\/\/localhost(:\d+)?$/.test(origin) || /^http:\/\/127\.0\.0\.1(:\d+)?$/.test(origin);
  const h = new Headers(res.headers);
  if (ok) {
    h.set('Access-Control-Allow-Origin', origin);
    h.set('Vary', 'Origin');
    h.set('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
    h.set('Access-Control-Allow-Headers', 'Authorization,Content-Type,X-File-Name,X-Admin-Token');
    h.set('Access-Control-Max-Age', '86400');
  }
  return new Response(res.body, { status: res.status, headers: h });
}

/* ---------------- 点位互动 ---------------- */
const CM_MIN = 1, CM_MAX = 200, CM_PAGE = 100;

async function spotExists(env, id) {
  const r = await env.DB.prepare(`SELECT id FROM subs WHERE id=? AND status='ok'`).bind(id).first();
  return !!(r && r.id);
}

async function spotView(env, id) {
  // 浏览量不要求登录；只统计审核通过的点位
  const r = await env.DB.prepare(
    `UPDATE subs SET views=COALESCE(views,0)+1 WHERE id=? AND status='ok'`
  ).bind(id).run();
  const changed = r && r.meta ? r.meta.changes : 0;
  if (!changed) return json({ ok: false, msg: 'not found' }, 404);
  const row = await env.DB.prepare(`SELECT views FROM subs WHERE id=?`).bind(id).first();
  return json({ ok: true, views: (row && row.views) | 0 });
}

async function spotMark(req, env, id, kind) {
  const auth = await authUser(req, env);
  if (!auth.ok) return json({ ok: false, msg: '请先登录' }, 401);
  const b = await readJson(req);
  const on = b.on === true || b.on === 1 || b.on === '1' || b.on === 'true';
  if (!(await spotExists(env, id))) return json({ ok: false, msg: 'not found' }, 404);

  await env.DB.prepare(
    `INSERT INTO spot_marks (uid, spot_id, kind, "on", updated_at) VALUES (?,?,?,?,?)
     ON CONFLICT(uid, spot_id, kind) DO UPDATE SET "on"=excluded."on", updated_at=excluded.updated_at`
  ).bind(auth.user.id, id, kind, on ? 1 : 0, Date.now()).run();

  const cnt = await env.DB.prepare(
    `SELECT COUNT(*) AS c FROM spot_marks WHERE spot_id=? AND kind=? AND "on"=1`
  ).bind(id, kind).first();
  const n = (cnt && cnt.c) | 0;
  const col = kind === 'like' ? 'likes' : 'favs';
  await env.DB.prepare(`UPDATE subs SET ${col}=? WHERE id=?`).bind(n, id).run();
  return json({ ok: true, [col]: n, on });
}

async function spotComments(env, id) {
  const { results } = await env.DB.prepare(
    `SELECT id, uid, name, av, text, likes, t FROM spot_comments WHERE spot_id=? ORDER BY t DESC LIMIT ?`
  ).bind(id, CM_PAGE).all();
  const items = (results || []).map(c => ({
    id: c.id, name: c.name || '玩家', av: c.av || '', text: c.text,
    likes: c.likes | 0, t: c.t
  }));
  return json({ ok: true, items });
}

async function spotAddComment(req, env, id) {
  const auth = await authUser(req, env);
  if (!auth.ok) return json({ ok: false, msg: '请先登录' }, 401);
  // 评论必须先实名，一次核验长期有效
  const rn = await env.DB.prepare(`SELECT uid FROM realname WHERE uid=?`).bind(auth.user.id).first();
  if (!rn) return json({ ok: false, code: 'NEED_REALNAME', msg: '评论需要先完成实名认证' }, 403);
  const b = await readJson(req);
  const text = String(b.text == null ? '' : b.text).trim();
  const n = [...text].length;
  if (n < CM_MIN || n > CM_MAX) return json({ ok: false, msg: `评论需 ${CM_MIN}–${CM_MAX} 字` }, 400);
  if (!(await spotExists(env, id))) return json({ ok: false, msg: '点位不存在' }, 404);

  const now = Date.now();
  const cid = 'c' + now.toString(36) + Math.random().toString(36).slice(2, 8);
  const name = String(auth.user.name || '玩家').slice(0, 24);
  const av = String(auth.user.avatar || '');
  await env.DB.prepare(
    `INSERT INTO spot_comments (id, spot_id, uid, name, av, text, likes, t) VALUES (?,?,?,?,?,?,0,?)`
  ).bind(cid, id, auth.user.id, name, av, text, now).run();
  return json({ ok: true, item: { id: cid, name, av, text, likes: 0, t: now, mine: 1 } });
}

/* ---------------- 实名认证 ----------------
 * 上游只做「格式 + 三要素可能一致」判定，真正拦乱填靠三层：
 *   1) 本地严格校验：身份证 18 位 + GB11643 校验位 + 生日合法；手机号 11 位
 *   2) 上游接口返回 🟢 才通过
 *   3) 一个账号只核一次，核过永久有效，落库只存掩码和哈希，不存明文 */
const RN_API = 'https://xiaowunb.top/3ys.php';
const ID_W = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
const ID_C = '10X98765432';

function idChecksumOK(s) {
  const c = s.split('');
  let sum = 0;
  for (let i = 0; i < 17; i++) {
    const d = c[i].charCodeAt(0) - 48;
    if (d < 0 || d > 9) return false;
    sum += d * ID_W[i];
  }
  return ID_C[sum % 11] === c[17].toUpperCase();
}
function idBirthOK(s) {
  const y = +s.slice(6, 10), mo = +s.slice(10, 12), d = +s.slice(12, 14);
  if (y < 1900 || y > new Date().getFullYear()) return false;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}
function maskName(s) {
  const a = [...s];
  if (a.length <= 1) return s;
  return a[0] + '*'.repeat(Math.max(1, a.length - 1));
}
function maskTail(s, head, tail) {
  if (s.length <= head + tail) return s;
  return s.slice(0, head) + '*'.repeat(s.length - head - tail) + s.slice(-tail);
}

async function realnameVerify(req, env) {
  const auth = await authUser(req, env);
  if (!auth.ok) return json({ ok: false, msg: '请先登录' }, 401);

  const done = await env.DB.prepare(`SELECT name_masked FROM realname WHERE uid=?`).bind(auth.user.id).first();
  if (done) return json({ ok: true, verified: true, already: 1, name: done.name_masked || '' });

  const b = await readJson(req);
  const name = String(b.name == null ? '' : b.name).trim().replace(/\s+/g, '');
  const id = String(b.id == null ? '' : b.id).trim().toUpperCase();
  const phone = String(b.phone == null ? '' : b.phone).replace(/\D/g, '');

  if (!/^[\u4e00-\u9fa5·]{2,20}$/.test(name) && !/^[A-Za-z][A-Za-z\s.]{1,30}$/.test(name)) {
    return json({ ok: false, msg: '姓名格式不正确' }, 400);
  }
  if (!/^\d{17}[\dX]$/.test(id)) return json({ ok: false, msg: '身份证号需 18 位' }, 400);
  if (!idBirthOK(id)) return json({ ok: false, msg: '身份证出生日期不合法' }, 400);
  if (!idChecksumOK(id)) return json({ ok: false, msg: '身份证校验位不正确，请检查' }, 400);
  if (!/^1[3-9]\d{9}$/.test(phone)) return json({ ok: false, msg: '手机号格式不正确' }, 400);

  // 上游：/3ys.php 参数 name / sfz / sjh，返回纯文本
  //   通过: "核验结果：三要素一致🟢"
  //   不通过: "核验结果：三要素不一致🔴"
  //   参数错: "错误：xxx"
  //   太频繁: "错误信息：请不要频繁进行操作"（可能和结果同时出现，有结果就以结果为准）
  const RN_TRIES = 3;
  let verdict = '';       // pass | fail | badparam | busy | err
  let badMsg = '';
  for (let i = 0; i < RN_TRIES; i++) {
    let txt = '';
    try {
      const u = new URL(RN_API);
      u.searchParams.set('name', name);
      u.searchParams.set('sfz', id);
      u.searchParams.set('sjh', phone);
      const r = await fetch(u.toString(), {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; wayanshe/1.0)' },
        signal: AbortSignal.timeout(12000)
      });
      txt = await r.text();
    } catch (e) {
      verdict = 'err';
      await new Promise(res => setTimeout(res, 600));
      continue;
    }

    // 注意「三要素不一致」包含「三要素一致」，必须先判不一致
    if (/三要素不一致/.test(txt)) { verdict = 'fail'; break; }
    if (/三要素一致/.test(txt)) { verdict = 'pass'; break; }

    const m = /错误[：:]\s*([^\n\r]+)/.exec(txt);
    if (m) {
      badMsg = m[1].trim();
      verdict = /频繁/.test(badMsg) ? 'busy' : 'badparam';
      if (verdict === 'badparam') break;
    } else {
      verdict = 'busy';
    }
    if (i < RN_TRIES - 1) await new Promise(res => setTimeout(res, 1200));
  }

  if (verdict !== 'pass') {
    if (verdict === 'fail') {
      return json({
        ok: false,
        msg: '三要素不一致：姓名、身份证号与手机号必须属于同一人，且手机号须为该身份证本人实名办理'
      }, 400);
    }
    if (verdict === 'badparam') {
      return json({ ok: false, msg: badMsg || '实名信息有误' }, 400);
    }
    return json({ ok: false, msg: '实名核验服务繁忙，请稍后重试' }, 503);
  }

  const idHash = await sha256(id + '|' + (env.REALNAME_SALT || 'wys'));
  await env.DB.prepare(
    `INSERT INTO realname (uid, name_masked, id_hash, id_masked, phone_masked, provider, verified_at)
     VALUES (?,?,?,?,?,'xiaowunb',?)
     ON CONFLICT(uid) DO NOTHING`
  ).bind(auth.user.id, maskName(name), idHash, maskTail(id, 6, 4), maskTail(phone, 3, 4), Date.now()).run();

  return json({ ok: true, verified: true, name: maskName(name) });
}

/* ---------------- 媒体代理（防盗链） ----------------
 * 所有投稿图片/视频统一走 /media/<key>，不再暴露 R2 公共域名。
 * 白名单是精确域名列表（env.MEDIA_REFERER_ALLOW），不做后缀通配、不整站放行：
 * 移动端 WebView / 微信内打开常常不带 Referer，空 Referer 必须放行，否则白屏。
 * 白名单只对「回源请求」有效，所以响应必须是 private，让边缘不缓存、每个请求都过校验。 */
function mediaUrl(env, key) {
  return (env.MEDIA_BASE || '') + '/media/' + key;
}
function fixFile(env, f) {
  return f && f.key ? Object.assign({}, f, { url: mediaUrl(env, f.key) }) : f;
}
const REFERER_DEFAULT = 'wayanshe.xyz,www.wayanshe.xyz,88sss.top,www.88sss.top';
function refererAllowed(env, ref) {
  try {
    const h = new URL(ref).hostname.toLowerCase();
    const list = String(env.MEDIA_REFERER_ALLOW || REFERER_DEFAULT)
      .split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
    if (list.includes(h)) return true;
    // 本地开发与后台预览
    return h === 'localhost' || h === '127.0.0.1';
  } catch (e) { return false; }
}
function parseRange(header, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(String(header || '').trim());
  if (!m || (!m[1] && !m[2])) return null;
  let start, end;
  if (!m[1]) { // bytes=-500 最后 500 字节
    const n = parseInt(m[2], 10);
    if (!n) return null;
    start = Math.max(0, size - n); end = size - 1;
  } else {
    start = parseInt(m[1], 10);
    end = m[2] ? Math.min(size - 1, parseInt(m[2], 10)) : size - 1;
  }
  if (start > end || start >= size) return 'unsatisfiable';
  return { offset: start, length: end - start + 1, end };
}
async function serveMedia(req, env, key) {
  key = decodeURIComponent(key).replace(/^\/+/, '');
  if (!key || key.includes('..')) return json({ ok: false, msg: 'not found' }, 404);

  const ref = req.headers.get('Referer') || '';
  if (ref && !refererAllowed(env, ref)) return json({ ok: false, msg: '禁止外链访问' }, 403);

  const meta = await env.MEDIA.head(key);
  if (!meta) return json({ ok: false, msg: 'not found' }, 404);

  const size = meta.size;
  const h = new Headers();
  h.set('Content-Type', (meta.httpMetadata && meta.httpMetadata.contentType) || 'application/octet-stream');
  // 必须 private：R2 元数据里的 public/immutable 会让边缘缓存命中后跳过 Referer 校验，
  // 等于白名单形同虚设。private 只允许浏览器缓存，回源每次都会过上面的判断。
  h.set('Cache-Control', 'private, max-age=86400');
  h.set('Accept-Ranges', 'bytes');
  if (meta.httpEtag) h.set('ETag', meta.httpEtag);

  let status = 200, opts, len = size;
  const range = req.headers.get('Range');
  if (range) {
    const r = parseRange(range, size);
    if (r === 'unsatisfiable') {
      h.set('Content-Range', `bytes */${size}`);
      return new Response(null, { status: 416, headers: h });
    }
    if (r) {
      opts = { range: { offset: r.offset, length: r.length } };
      len = r.length; status = 206;
      h.set('Content-Range', `bytes ${r.offset}-${r.end}/${size}`);
    }
  }
  h.set('Content-Length', String(len));
  if (req.method === 'HEAD') return new Response(null, { status, headers: h });

  const obj = await env.MEDIA.get(key, opts);
  if (!obj) return json({ ok: false, msg: 'not found' }, 404);
  return new Response(obj.body, { status, headers: h });
}
