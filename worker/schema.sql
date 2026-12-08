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

-- 点位互动统计：浏览 / 点赞 / 收藏（计数冗余在 subs 上，/public/spots 直接带出）
ALTER TABLE subs ADD COLUMN views INTEGER NOT NULL DEFAULT 0;
ALTER TABLE subs ADD COLUMN likes INTEGER NOT NULL DEFAULT 0;
ALTER TABLE subs ADD COLUMN favs INTEGER NOT NULL DEFAULT 0;

-- 点位点赞/收藏去重：同一用户同一类型只留一行，"on" 表示当前是否有效
CREATE TABLE IF NOT EXISTS spot_marks (
  uid TEXT NOT NULL,
  spot_id TEXT NOT NULL,
  kind TEXT NOT NULL,          -- like | fav
  "on" INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (uid, spot_id, kind)
);
CREATE INDEX IF NOT EXISTS idx_spot_marks_spot ON spot_marks(spot_id, kind, "on");

-- 点位评论：name/av 在写入时快照，避免用户改名后历史评论跟着变
CREATE TABLE IF NOT EXISTS spot_comments (
  id TEXT PRIMARY KEY,
  spot_id TEXT NOT NULL,
  uid TEXT NOT NULL,
  name TEXT,
  av TEXT,
  text TEXT NOT NULL,
  likes INTEGER NOT NULL DEFAULT 0,
  t INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_spot_comments_spot ON spot_comments(spot_id, t DESC);

-- 实名校验：一个账号只核一次，核过永久有效。
-- 只存掩码与哈希，不存姓名/身份证/手机号明文。
CREATE TABLE IF NOT EXISTS realname (
  uid TEXT PRIMARY KEY,
  name_masked TEXT,
  id_hash TEXT,
  id_masked TEXT,
  phone_masked TEXT,
  provider TEXT,
  verified_at INTEGER NOT NULL
);

-- 点位作者头像（投稿时从登录服务快照，/public/spots 带出 avatar）
ALTER TABLE subs ADD COLUMN av TEXT DEFAULT '';
