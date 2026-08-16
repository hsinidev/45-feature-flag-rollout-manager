pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS feature_flags (
    id TEXT PRIMARY KEY,
    flag_key TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    is_enabled INTEGER DEFAULT 0,
    rollout_percentage INTEGER DEFAULT 0,
    target_environment TEXT DEFAULT 'production',
    target_segment TEXT DEFAULT 'All Users',
    canary_error_rate REAL DEFAULT 0.01,
    status TEXT CHECK(status IN ('healthy', 'canary_active', 'tripped_circuit_breaker', 'stale')) DEFAULT 'healthy',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS circuit_breaker_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    flag_id TEXT NOT NULL REFERENCES feature_flags(id) ON DELETE CASCADE,
    triggered_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    measured_error_rate REAL NOT NULL,
    action_taken TEXT NOT NULL
);
"#;
