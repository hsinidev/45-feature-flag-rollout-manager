import { FlagsOverviewData, FeatureFlag } from '../types/ipc';

export const INITIAL_FLAGS_DATA: FlagsOverviewData = {
  total_flags: 38,
  active_canaries: 4,
  production_error_rate: 0.02,
  circuit_breaker_status: 'armed',
  flags: [
    {
      id: 'flag_checkout_v2',
      flag_key: 'checkout_v2_instant_pay',
      description: 'One-click checkout flow powered by local Rust payment worker',
      is_enabled: true,
      rollout_percentage: 25,
      target_environment: 'production',
      target_segment: 'Enterprise Beta',
      canary_error_rate: 0.018,
      status: 'canary_active',
    },
    {
      id: 'flag_ai_search',
      flag_key: 'semantic_vector_search',
      description: 'Hybrid dense vector and full-text PostgreSQL search',
      is_enabled: true,
      rollout_percentage: 50,
      target_environment: 'production',
      target_segment: 'All Users',
      canary_error_rate: 0.012,
      status: 'canary_active',
    },
    {
      id: 'flag_dark_mode',
      flag_key: 'ultra_dark_mode_v3',
      description: 'OLED pitch black theme for battery conservation',
      is_enabled: true,
      rollout_percentage: 100,
      target_environment: 'production',
      target_segment: 'All Users',
      canary_error_rate: 0.002,
      status: 'stale',
    },
    {
      id: 'flag_new_pricing',
      flag_key: 'tiered_seat_pricing_2026',
      description: 'Dynamic per-seat tiered pricing algorithm',
      is_enabled: false,
      rollout_percentage: 0,
      target_environment: 'staging',
      target_segment: 'Internal Staff',
      canary_error_rate: 0.000,
      status: 'healthy',
    },
    {
      id: 'flag_webhooks_v2',
      flag_key: 'realtime_websocket_webhooks',
      description: 'Rust Tokio SSE/WebSocket event streaming hub',
      is_enabled: false,
      rollout_percentage: 0,
      target_environment: 'production',
      target_segment: 'Beta Orgs',
      canary_error_rate: 1.840,
      status: 'tripped_circuit_breaker',
    },
  ],
};

export async function fetchFlagsData(): Promise<FlagsOverviewData> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<FlagsOverviewData>('fetch_flags_data');
    } catch (e) {
      console.warn('Tauri invoke fetch_flags_data fallback:', e);
    }
  }
  return INITIAL_FLAGS_DATA;
}

export async function updateFlagRollout(
  flag_id: string,
  is_enabled: boolean,
  rollout_pct: number
): Promise<FlagsOverviewData> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<FlagsOverviewData>('update_flag_rollout', {
        flag_id,
        is_enabled,
        rollout_pct,
      });
    } catch (e) {
      console.warn('Tauri invoke update_flag_rollout fallback:', e);
    }
  }
  return {
    ...INITIAL_FLAGS_DATA,
    flags: INITIAL_FLAGS_DATA.flags.map((f) =>
      f.id === flag_id
        ? {
            ...f,
            is_enabled,
            rollout_percentage: rollout_pct,
            status: !is_enabled
              ? 'healthy'
              : rollout_pct === 100
              ? 'stale'
              : 'canary_active',
          }
        : f
    ),
  };
}

export async function triggerEmergencyMasterKill(): Promise<FlagsOverviewData> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<FlagsOverviewData>('trigger_emergency_master_kill');
    } catch (e) {
      console.warn('Tauri invoke trigger_emergency_master_kill fallback:', e);
    }
  }
  return {
    ...INITIAL_FLAGS_DATA,
    flags: INITIAL_FLAGS_DATA.flags.map((f) => ({
      ...f,
      is_enabled: false,
      rollout_percentage: 0,
      status: 'healthy',
    })),
  };
}
