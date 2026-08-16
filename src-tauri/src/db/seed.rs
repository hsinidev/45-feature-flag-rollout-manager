use rusqlite::{params, Connection, Result};

pub fn seed_initial_flags(conn: &Connection) -> Result<()> {
    let mut count_stmt = conn.prepare("SELECT COUNT(*) FROM feature_flags")?;
    let count: i64 = count_stmt.query_row([], |r| r.get(0))?;
    if count > 0 {
        return Ok(());
    }

    let flags = vec![
        ("flag_checkout_v2", "checkout_v2_instant_pay", "One-click checkout flow powered by local Rust payment worker", 1, 25, "production", "Enterprise Beta", 0.018, "canary_active"),
        ("flag_ai_search", "semantic_vector_search", "Hybrid dense vector and full-text PostgreSQL search", 1, 50, "production", "All Users", 0.012, "canary_active"),
        ("flag_dark_mode", "ultra_dark_mode_v3", "OLED pitch black theme for battery conservation", 1, 100, "production", "All Users", 0.002, "stale"),
        ("flag_new_pricing", "tiered_seat_pricing_2026", "Dynamic per-seat tiered pricing algorithm", 0, 0, "staging", "Internal Staff", 0.000, "healthy"),
        ("flag_webhooks_v2", "realtime_websocket_webhooks", "Rust Tokio SSE/WebSocket event streaming hub", 0, 0, "production", "Beta Orgs", 1.840, "tripped_circuit_breaker"),
    ];

    for f in flags {
        conn.execute(
            "INSERT INTO feature_flags (id, flag_key, description, is_enabled, rollout_percentage, target_environment, target_segment, canary_error_rate, status) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)",
            params![f.0, f.1, f.2, f.3, f.4, f.5, f.6, f.7, f.8],
        )?;
    }

    conn.execute(
        "INSERT INTO circuit_breaker_events (flag_id, measured_error_rate, action_taken) VALUES ('flag_webhooks_v2', 1.84, 'AUTO_DISABLED_FLAG_CIRCUIT_TRIPPED')",
        [],
    )?;

    Ok(())
}
