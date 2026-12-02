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
