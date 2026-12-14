PRAGMA foreign_keys=ON;

CREATE TABLE IF NOT EXISTS services (
 id INTEGER PRIMARY KEY,
 name TEXT UNIQUE NOT NULL,
 status TEXT NOT NULL,
 updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS workers (
 id INTEGER PRIMARY KEY,
 name TEXT UNIQUE NOT NULL,
 status TEXT NOT NULL,
 measured_hashrate REAL,
 last_seen TEXT
);

CREATE TABLE IF NOT EXISTS shares (
 id INTEGER PRIMARY KEY,
 worker_id INTEGER,
 difficulty REAL NOT NULL,
 result TEXT NOT NULL,
 created_at TEXT NOT NULL,
 FOREIGN KEY(worker_id) REFERENCES workers(id)
);

CREATE TABLE IF NOT EXISTS transactions (
 id INTEGER PRIMARY KEY,
 txid TEXT UNIQUE,
 address TEXT NOT NULL,
 amount_sats INTEGER NOT NULL,
 status TEXT NOT NULL,
 created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_log (
 id INTEGER PRIMARY KEY,
 event TEXT NOT NULL,
 details TEXT,
 created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS update_history (
 id INTEGER PRIMARY KEY,
 version TEXT NOT NULL,
 checksum TEXT NOT NULL,
 status TEXT NOT NULL,
 created_at TEXT NOT NULL
);
