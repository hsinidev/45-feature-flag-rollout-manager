use crate::db::DatabaseState;
use serde_json::Value;
use tauri::State;

#[tauri::command]
pub async fn fetch_flags_data(
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_flags_overview(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn update_flag_rollout(
    flag_id: String,
    is_enabled: bool,
    rollout_pct: i32,
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::update_flag_state(&conn, &flag_id, is_enabled, rollout_pct)
        .map_err(|e| e.to_string())?;
    crate::db::queries::get_flags_overview(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn trigger_emergency_master_kill(
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::trigger_master_kill(&conn).map_err(|e| e.to_string())?;
    crate::db::queries::get_flags_overview(&conn).map_err(|e| e.to_string())
}
