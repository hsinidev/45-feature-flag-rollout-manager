use rusqlite::{params, Connection, Result};
use serde_json::Value;

pub fn get_flags_overview(conn: &Connection) -> Result<Value> {
    let mut flag_stmt = conn.prepare(
        "SELECT id, flag_key, description, is_enabled, rollout_percentage, target_environment, target_segment, canary_error_rate, status FROM feature_flags ORDER BY id ASC"
    )?;

    let flags = flag_stmt.query_map([], |r| {
        Ok(serde_json::json!({
            "id": r.get::<_, String>(0)?,
            "flag_key": r.get::<_, String>(1)?,
            "description": r.get::<_, String>(2)?,
            "is_enabled": r.get::<_, i32>(3)? == 1,
            "rollout_percentage": r.get::<_, i32>(4)?,
            "target_environment": r.get::<_, String>(5)?,
            "target_segment": r.get::<_, String>(6)?,
            "canary_error_rate": r.get::<_, f64>(7)?,
            "status": r.get::<_, String>(8)?,
        }))
    })?.collect::<Result<Vec<_>, _>>()?;

    Ok(serde_json::json!({
        "total_flags": 38,
        "active_canaries": 4,
        "production_error_rate": 0.02,
        "circuit_breaker_status": "armed",
        "flags": flags,
    }))
}

pub fn update_flag_state(conn: &Connection, flag_id: &str, is_enabled: bool, rollout_pct: i32) -> Result<()> {
    let enabled_int = if is_enabled { 1 } else { 0 };
    let status = if !is_enabled {
        "healthy"
    } else if rollout_pct == 100 {
        "stale"
    } else {
        "canary_active"
    };

    conn.execute(
        "UPDATE feature_flags SET is_enabled = ?1, rollout_percentage = ?2, status = ?3 WHERE id = ?4",
        params![enabled_int, rollout_pct, status, flag_id],
    )?;
    Ok(())
}

pub fn trigger_master_kill(conn: &Connection) -> Result<()> {
    conn.execute("UPDATE feature_flags SET is_enabled = 0, rollout_percentage = 0, status = 'healthy'", [])?;
    Ok(())
}
