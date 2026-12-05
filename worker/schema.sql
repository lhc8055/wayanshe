CREATE TABLE IF NOT EXISTS subs (
  id TEXT PRIMARY KEY,
  uid TEXT NOT NULL,
  uname TEXT,
  map TEXT NOT NULL,
  agent TEXT NOT NULL,
  side TEXT DEFAULT '',
  title TEXT NOT NULL,
  descr TEXT DEFAULT '',
  files TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  reason TEXT DEFAULT '',
  created_at INTEGER NOT NULL,
  reviewed_at INTEGER
);
CREATE INDEX IF NOT EXISTS idx_subs_uid ON subs(uid, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_subs_status ON subs(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_subs_map_agent ON subs(status, map, agent);

CREATE TABLE IF NOT EXISTS apps (
  id TEXT PRIMARY KEY,
  uid TEXT NOT NULL,
  uname TEXT,
  name TEXT NOT NULL,
  dy TEXT NOT NULL,
  home TEXT NOT NULL,
  bio TEXT DEFAULT '',
  contact TEXT NOT NULL,
  tags TEXT DEFAULT '[]',
  files TEXT DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'pending',
  reason TEXT DEFAULT '',
  created_at INTEGER NOT NULL,
  reviewed_at INTEGER
);
CREATE INDEX IF NOT EXISTS idx_apps_uid ON apps(uid, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_apps_status ON apps(status, created_at DESC);

CREATE TABLE IF NOT EXISTS msgs (
  id TEXT PRIMARY KEY,
  uid TEXT NOT NULL,
  ok INTEGER NOT NULL DEFAULT 0,
  text TEXT NOT NULL,
  to_link TEXT DEFAULT '',
  read INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_msgs_uid ON msgs(uid, created_at DESC);

CREATE TABLE IF NOT EXISTS uploads (
  id TEXT PRIMARY KEY,
  uid TEXT NOT NULL,
  key TEXT NOT NULL UNIQUE,
  type TEXT NOT NULL,
  size INTEGER NOT NULL,
  mime TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_uploads_uid ON uploads(uid, created_at DESC);

-- 静态内容：站点初始化数据（特工/地图/武器/皮肤排名/博主/海报等），支持后台热更新，不用每次改 HTML 就重新部署
CREATE TABLE IF NOT EXISTS static_content (
  key TEXT PRIMARY KEY,        -- 唯一键：agents / maps / weapons / skinrank / bloggers / minimaps / hero_images / poster_imgs / poster_hrefs / hero / utils / eco / articles / ag30 / agimg
  data TEXT NOT NULL,          -- JSON 字符串
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_static_content ON static_content(key);

-- 用户等级 / 经验：按账号持久化，换设备不丢；xp / level 只升不降
CREATE TABLE IF NOT EXISTS profiles (
  uid TEXT PRIMARY KEY,
  favs TEXT DEFAULT '[]',      -- 收藏列表 JSON（用于计算经验）
  dones TEXT DEFAULT '[]',     -- 标记已学列表 JSON
  days TEXT DEFAULT '[]',      -- 每日访问日期 JSON（北京时间）
  xp INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
